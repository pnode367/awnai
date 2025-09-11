// server.cjs
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
// const { GoogleGenAI } = require('@google/genai');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

/* ---------- Config ---------- */
const PORT = process.env.PORT || 3001;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'; // or gemini-2.5-pro
const TEST_MODE = process.env.TEST_MODE === '1';

/* ---------- Supabase (server-only) ---------- */
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE,
  { auth: { persistSession: false } }
);

/* ---------- Gemini ---------- */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

/* ---------- Express ---------- */
const app = express();
app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:5173', // Vite
    'http://localhost:3000', // CRA
    'https://awnai-chi.vercel.app/'
  ]
}));

/* ---------- Tools (same as yours) ---------- */
const calculateLoanPayment = ({ amount, rate, term_years }) => ({ monthly_payment: 2083.33 });
const getAvailableProducts = ({ product_type }) => ({ products: [] });
const getQuoteForProduct = ({ product_name }) => ({ error: 'Product details not available via tool.' });
const getAvailableServices = () => ({ services: ['Personal Loans', 'Mortgages', 'Credit Cards'] });

const functionMap = {
  calculateLoanPayment,
  getAvailableProducts,
  getQuoteForProduct,
  getAvailableServices
};

const tools = [{
  function_declarations: [
    {
      name: 'getQuoteForProduct',
      description: "Provides details and rates for a specific financial product like 'Cashback Plus Card'.",
      parameters: { type: 'OBJECT', properties: { product_name: { type: 'STRING' } }, required: ['product_name'] }
    },
    {
      name: 'getAvailableServices',
      description: 'Lists all available financial services.',
      parameters: { type: 'OBJECT', properties: {} }
    },
    {
      name: 'calculateLoanPayment',
      description: 'Calculates loan payments.',
      parameters: {
        type: 'OBJECT',
        properties: { amount: { type: 'NUMBER' }, rate: { type: 'NUMBER' }, term_years: { type: 'NUMBER' } },
        required: ['amount', 'rate', 'term_years']
      }
    },
    {
      name: 'getAvailableProducts',
      description: 'Gets a list of products of a certain type.',
      parameters: { type: 'OBJECT', properties: { product_type: { type: 'STRING' } }, required: ['product_type'] }
    }
  ]
}];

/* ---------- Helpers ---------- */
function buildContextFromArticles(rows = [], maxChars = 1200) {
  if (!rows.length) return '';
  const chunks = rows.map(a => {
    const txt = (a.content || '').slice(0, 800); // trim long bodies
    return `Title: ${a.title}\nContent: ${txt}`;
  });
  let ctx = chunks.join('\n\n');
  if (ctx.length > maxChars) ctx = ctx.slice(0, maxChars);
  return ctx;
}

/* ---------- Debug: list models for your key ---------- */
app.get('/api/debug/models', async (_req, res) => {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await r.json();
    return res.json((data.models || []).map(m => m.name));
  } catch (e) {
    return res.status(500).json({ error: String(e?.message || e) });
  }
});

/* ---------- Chat endpoint ---------- */
app.post('/api/chat', async (req, res) => {
  const { message, chatHistory: clientChatHistory = [], lang = 'en' } = req.body;

  try {
    const msgLower = (message || '').toLowerCase().trim();

    // 1) FAQ fast path
    let faqAnswer = null;
    if (msgLower) {
      const { data: faqRows, error: faqErr } = await supabase
        .from('faqs')
        .select('answer')
        .contains('keywords', [msgLower])
        .limit(1);

      if (faqErr) throw faqErr;

      if (faqRows?.length) {
        const faq = faqRows[0];
        faqAnswer =
          (faq.answer && (faq.answer[lang] || faq.answer['en'])) ||
          faq.answer ||
          null;
      }
    }
    if (faqAnswer) return res.json({ reply: faqAnswer });

    // 2) Build retrieval context from articles (simple text search)
    let retrievedKnowledge = '';
    if (msgLower) {
      // OR title/content ilike
      const { data: articles, error: artErr } = await supabase
        .from('articles')
        .select('title, content')
        .or(`title.ilike.%${msgLower}%,content.ilike.%${msgLower}%`)
        .limit(3);

      if (artErr) {
        // non-fatal; just log and continue without context
        console.warn('[articles search] ', artErr.message);
      } else {
        retrievedKnowledge = buildContextFromArticles(articles || []);
      }
    }

    // 3) Optional testing: bypass model
    if (TEST_MODE || !process.env.GEMINI_API_KEY) {
      return res.json({
        reply: `Mock reply (no model). You said: "${message}".` + (retrievedKnowledge ? ' [context included]' : '')
      });
    }

    // 4) Prepare conversation for Gemini
    const systemInstruction = {
      parts: [{
        text:
          `You are a helpful banking assistant named AWN AI. ` +
          `Always respond in the language of the user's query. The user's current language is ${lang}. ` +
          (retrievedKnowledge ? `Use this context to answer:\n${retrievedKnowledge}` : '')
      }]
    };

    const geminiChatHistory = clientChatHistory
      .filter((m, i) => !(i === 0 && m.from === 'bot'))
      .map(m => ({
        role: m.from === 'bot' ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));

    const contents = [
      ...geminiChatHistory,
      { role: 'user', parts: [{ text: message }] }
    ];

    // 5) First call (may request a function)
    let responsePayload = { contents, systemInstruction, tools };
    let initialResult = await model.generateContent(responsePayload);
    let functionCall = initialResult.response?.candidates?.[0]?.content?.parts?.[0]?.functionCall;

    // 6) Handle tool call if requested
    let finalResult = initialResult;
    if (functionCall) {
      const fnName = functionCall.name;
      const fn = functionMap[fnName];

      if (fn) {
        const fnArgs = functionCall.args || {};
        const fnResponse = fn(fnArgs);

        responsePayload.contents.push(
          { role: 'model', parts: [{ functionCall }] },
          { role: 'function', parts: [{ functionResponse: { name: fnName, response: fnResponse } }] }
        );

        finalResult = await model.generateContent(responsePayload);
      } else {
        // unknown function name -> tell the user
        finalResult = await model.generateContent({
          contents: [...contents, { role: 'model', parts: [{ text: "I'm sorry, I don't know how to perform that action." }] }],
          systemInstruction
        });
      }
    }

    // 7) Reply
    const text = finalResult.text?.() ||
      finalResult.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      null;

    return res.json({ reply: text || "I couldn't generate a response for that." });

  } catch (error) {
    console.error('Error in /api/chat:', error);
    // Helpful error messaging for model not found / bad ID
    const msg = String(error?.message || '');
    if (msg.includes('models/') && msg.includes('not found')) {
      return res.status(500).json({
        error: "Model ID not found. Use 'gemini-2.5-flash' or 'gemini-2.5-pro'."
      });
    }
    return res.status(500).json({ error: 'Internal server error. Please try again.' });
  }
});
app.get('/health', (_req, res) => res.json({ ok: true }))

/* ---------- Start ---------- */
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
