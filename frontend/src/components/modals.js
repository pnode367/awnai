import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, 
    UserCheck, ShieldCheck, 
    Gift, Snowflake, Link as LinkIcon,
    UserPlus} from 'lucide-react';
import {
    ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {useTranslation,translations} from '../utils/constants';
import {dummyData} from '../utils/mockData'
export const ModalContainer = ({ modal, closeModal, showNotification, lang, setModal }) => {
    const components = { 
        addFunds: <GenericFormModal title="Add Funds" fields={[{ name: 'amount', placeholder: 'Amount (SAR)', type: 'number' }]} onSubmit={() => showNotification('Funds added successfully!')} closeModal={closeModal}/>, 
        addBankAccount: <GenericFormModal title="Add Bank Account" fields={[{ name: 'bankName', placeholder: 'Bank Name' }, { name: 'iban', placeholder: 'IBAN' }]} onSubmit={() => showNotification('Bank account added!')} closeModal={closeModal}/>, 
        addInvestment: <GenericFormModal title="Add Investment" fields={[{ name: 'stockSymbol', placeholder: 'Stock Symbol (e.g., AAPL)' }, { name: 'amount', placeholder: 'Amount (SAR)', type: 'number' }]} onSubmit={() => showNotification('Investment added!')} closeModal={closeModal}/>, 
        addGoal: <GenericFormModal title="Create New Goal" fields={[{ name: 'goalName', placeholder: 'Goal Name' }, { name: 'targetAmount', placeholder: 'Target Amount (SAR)', type: 'number' }]} onSubmit={() => showNotification('New savings goal created!')} closeModal={closeModal}/>, 
        redeemReward: <RedeemRewardModal data={modal.data} showNotification={showNotification} closeModal={closeModal} />, 
        sendMoney: <SendMoneyModal showNotification={showNotification} closeModal={closeModal} />, 
        payBill: <PayBillModal showNotification={showNotification} closeModal={closeModal} />, 
        viewCards: <ViewCardsModal data={modal.data} showNotification={showNotification} closeModal={closeModal} />, 
        addCard: <GenericFormModal title="Add New Card" fields={[{ name: 'cardNumber', placeholder: 'Card Number' }, { name: 'expiryDate', placeholder: 'MM/YY' }, { name: 'cvv', placeholder: 'CVV' }]} onSubmit={() => showNotification('Card added successfully!')} closeModal={closeModal}/>,
        aiDashboardSummary: <AIModal title="✨ AI Financial Summary" closeModal={closeModal} lang={lang} generationTask='dashboardSummary' />,
        spendingAnalysis: <AIModal title="✨ AI Spending Analysis" closeModal={closeModal} lang={lang} generationTask='spendingAnalysis' />,
        investmentNews: <AIModal title={`✨ Latest News for ${modal.data?.name}`} closeModal={closeModal} lang={lang} generationTask='investmentNews' data={modal.data} />,
        savingsCoach: <AIModal title={`✨ Savings Coach for ${modal.data?.name}`} closeModal={closeModal} lang={lang} generationTask='savingsCoach' data={modal.data} />,
        viewGroup: <ViewGroupModal lang={lang} group={modal.data} closeModal={closeModal} setModal={setModal} />,
        createGroup: <GenericFormModal title={translations[lang].create_new_group} fields={[{ name: 'groupName', placeholder: 'Group Name' }, { name: 'goalAmount', placeholder: 'Goal Amount (SAR)', type: 'number' }]} onSubmit={() => showNotification('New group created!')} closeModal={closeModal}/>,
        inviteMember: <GenericFormModal title={translations[lang].invite_member} fields={[{ name: 'email', placeholder: 'Member Email', type: 'email' }]} onSubmit={() => showNotification('Invitation sent!')} closeModal={closeModal} />,
    };
    const ModalComponent = components[modal.type];
    const wideModal = modal.type === 'viewGroup';
    return ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"><motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className={`bg-card rounded-2xl w-full ${wideModal ? 'max-w-3xl' : 'max-w-md'} border border-border shadow-xl relative`}><button onClick={closeModal} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground z-10"><X /></button>{ModalComponent}</motion.div></motion.div> )
};

export const AIModal = ({ title, closeModal, lang, generationTask, data }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const generateContent = async () => {
        setIsLoading(true);
        setError(null);
        console.log("process.env.REACT_APP_GEMINI_API_KEY",process.env.REACT_APP_GEMINI_API_KEY)
        const apiKey = process.env.REACT_APP_GEMINI_API_KEY || "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        
        let prompt = '';
        let useGrounding = false;
        
        switch (generationTask) {
            case 'dashboardSummary':
                prompt = `You are a financial analyst. Provide a concise, single-paragraph summary of the user's financial health based on this data:
                - Wallet Balance: ${dummyData.wallet.balance} SAR
                - Last Month's Income: ${dummyData.wallet.kpis.income} SAR
                - Last Month's Expenses: ${Math.abs(dummyData.wallet.kpis.expenses)} SAR
                - Savings Rate: ${dummyData.wallet.kpis.savingsRate}%
                - Financial Health Score: ${dummyData.assessment.healthScore}/100
                - Credit Risk: ${dummyData.assessment.creditRisk}
                The user's name is Alia. Address her directly and provide one actionable tip. Respond in ${lang}.`;
                break;
            case 'spendingAnalysis':
                const transactionList = dummyData.wallet.transactions.map(t => `- ${t.description}: ${Math.abs(t.amount)} SAR`).join('\n');
                prompt = `Analyze the following list of recent expenses for Alia. Categorize them (e.g., Food, Housing, Bills) and provide one key insight about her spending habits.
                Transactions:\n${transactionList}\nRespond in ${lang}.`;
                break;
            case 'investmentNews':
                prompt = `Provide a brief summary of the very latest news and financial outlook for the stock: ${data.name}. Include any major recent events or announcements. The current date is Tuesday, September 9, 2025. Respond in ${lang}.`;
                useGrounding = true;
                break;
            case 'savingsCoach':
                prompt = `Act as a friendly financial coach. Alia is saving for a "${data.name}" with a target of ${data.target} SAR. She currently has ${data.current} SAR saved. Provide 3 creative and actionable tips to help her reach this specific goal faster. Respond in ${lang}.`;
                break;
            default:
                setError("Invalid task.");
                setIsLoading(false);
                return;
        }

        const payload = {
            contents: [{ parts: [{ text: prompt }] }],
            ...(useGrounding && { tools: [{ "google_search": {} }] }),
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) { throw new Error("API request failed"); }
            const resData = await response.json();
            
            const candidate = resData.candidates?.[0];
            const text = candidate?.content?.parts?.[0]?.text;
            if (!text) { throw new Error("No content received from API."); }

            let sources = [];
            if (useGrounding && candidate.groundingMetadata?.groundingAttributions) {
                sources = candidate.groundingMetadata.groundingAttributions
                    .map(attr => ({ uri: attr.web?.uri, title: attr.web?.title }))
                    .filter(s => s.uri && s.title);
            }
            setResult({ text, sources });

        } catch (e) {
            console.error(e);
            setError("Sorry, something went wrong while generating the analysis.");
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        generateContent();
    }, []);

    return (
        <div className="p-8">
            <h3 className="text-xl font-bold mb-4 text-center">{title}</h3>
            <div className="min-h-[200px] bg-background p-4 rounded-lg border border-border">
                {isLoading && <div className="flex items-center justify-center h-full"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>}
                {error && <div className="text-destructive text-center">{error}</div>}
                {result && (
                    <div>
                        <p className="whitespace-pre-wrap text-foreground">{result.text}</p>
                        {result.sources.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-border">
                                <h4 className="font-semibold text-sm mb-2">Sources:</h4>
                                <ul className="space-y-1">
                                    {result.sources.map((source, i) => (
                                        <li key={i}>
                                            <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                                                <LinkIcon size={12}/> {source.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <button onClick={closeModal} className="w-full mt-6 bg-muted text-foreground py-2 rounded-lg font-semibold hover:bg-muted/80 transition-colors">Close</button>
        </div>
    );
};


export const GenericFormModal = ({ title, fields, onSubmit, closeModal }) => {
    const handleSubmit = (e) => { e.preventDefault(); onSubmit(); closeModal(); };
    return ( <form onSubmit={handleSubmit} className="p-8"><h3 className="text-xl font-bold mb-6 text-center">{title}</h3><div className="space-y-4">{fields.map(field => (<input key={field.name} type={field.type || 'text'} name={field.name} placeholder={field.placeholder} required className="w-full bg-background border border-border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/>))}</div><button type="submit" className="w-full mt-6 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">Submit</button></form> );
};
export const RedeemRewardModal = ({ data, closeModal, showNotification }) => {
    const handleRedeem = () => { showNotification(`Successfully redeemed "${data.title}"!`, 'success'); closeModal(); };
    return ( <div className="p-8 text-center"><Gift className="w-12 h-12 mx-auto text-primary mb-4"/><h3 className="text-xl font-bold mb-2">Confirm Redemption</h3><p className="text-muted-foreground mb-4">Redeem <span className="font-semibold text-foreground">{data.title}</span> for <span className="font-semibold text-primary">{data.cost} points</span>?</p><div className="flex justify-center gap-3"><button onClick={closeModal} className="px-6 py-2 rounded-lg font-medium bg-muted hover:bg-muted/80">Cancel</button><button onClick={handleRedeem} className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90">Confirm</button></div></div> );
};
export const SendMoneyModal = ({ closeModal, showNotification }) => {
    const [step, setStep] = useState(1); const [transaction, setTransaction] = useState({ recipient: null, amount: '' });
    const handleNext = () => setStep(s => s + 1); const handleBack = () => setStep(s => s - 1);
    const handleSend = () => { showNotification(`Sent ${transaction.amount} SAR to ${transaction.recipient.name}`, 'success'); closeModal(); };
    return ( <div className="p-8"><AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>{step === 1 && <div><h3 className="text-xl font-bold mb-4 text-center">Send Money</h3><p className="text-center text-muted-foreground mb-6">Choose a recipient</p><div className="space-y-3">{dummyData.wallet.recipients.map(r => (<button key={r.id} onClick={() => { setTransaction(t => ({...t, recipient: r})); handleNext(); }} className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors text-left"><img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full"/><span className="font-medium">{r.name}</span></button>))}</div></div>}{step === 2 && <div><h3 className="text-xl font-bold mb-4 text-center">Enter Amount</h3><div className="flex items-center gap-4 p-3 rounded-lg bg-background mb-6"><img src={transaction.recipient.avatar} alt={transaction.recipient.name} className="w-10 h-10 rounded-full"/><span className="font-medium">To: {transaction.recipient.name}</span></div><input type="number" placeholder="0.00 SAR" value={transaction.amount} onChange={(e) => setTransaction(t => ({ ...t, amount: e.target.value }))} className="w-full text-center text-4xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 mb-6" autoFocus/><div className="flex justify-center gap-3"><button onClick={handleBack} className="px-6 py-2 rounded-lg font-medium bg-muted hover:bg-muted/80">Back</button><button onClick={handleNext} disabled={!transaction.amount || transaction.amount <= 0} className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-primary/50">Next</button></div></div>}{step === 3 && <div className="text-center"><h3 className="text-xl font-bold mb-2">Confirm Transaction</h3><p className="text-muted-foreground mb-6">You are sending</p><p className="text-4xl font-bold text-primary mb-2">{parseFloat(transaction.amount).toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p><p className="text-muted-foreground mb-6">to <span className="font-semibold text-foreground">{transaction.recipient.name}</span></p><div className="flex justify-center gap-3"><button onClick={handleBack} className="px-6 py-2 rounded-lg font-medium bg-muted hover:bg-muted/80">Back</button><button onClick={handleSend} className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90">Confirm & Send</button></div></div>}</motion.div></AnimatePresence></div> );
};
export const PayBillModal = ({ closeModal, showNotification }) => {
    const [step, setStep] = useState(1); const [bill, setBill] = useState({ biller: null, amount: '' });
    const handleNext = () => setStep(s => s + 1); const handleBack = () => setStep(s => s - 1);
    const handlePay = () => { showNotification(`Paid ${bill.amount} SAR to ${bill.biller.name}`, 'success'); closeModal(); };
    return ( <div className="p-8"><AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>{step === 1 && <div><h3 className="text-xl font-bold mb-4 text-center">Pay a Bill</h3><p className="text-center text-muted-foreground mb-6">Choose a biller</p><div className="space-y-3">{dummyData.wallet.billers.map(b => (<button key={b.id} onClick={() => { setBill(t => ({...t, biller: b})); handleNext(); }} className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors text-left"><img src={b.logo} alt={b.name} className="w-10 h-10 rounded-full"/><span className="font-medium">{b.name}</span></button>))}</div></div>}{step === 2 && <div><h3 className="text-xl font-bold mb-4 text-center">Enter Amount</h3><div className="flex items-center gap-4 p-3 rounded-lg bg-background mb-6"><img src={bill.biller.logo} alt={bill.biller.name} className="w-10 h-10 rounded-full"/><span className="font-medium">To: {bill.biller.name}</span></div><input type="number" placeholder="0.00 SAR" value={bill.amount} onChange={(e) => setBill(t => ({ ...t, amount: e.target.value }))} className="w-full text-center text-4xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 mb-6" autoFocus/><div className="flex justify-center gap-3"><button onClick={handleBack} className="px-6 py-2 rounded-lg font-medium bg-muted hover:bg-muted/80">Back</button><button onClick={handleNext} disabled={!bill.amount || bill.amount <= 0} className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-primary/50">Next</button></div></div>}{step === 3 && <div className="text-center"><h3 className="text-xl font-bold mb-2">Confirm Payment</h3><p className="text-muted-foreground mb-6">You are paying</p><p className="text-4xl font-bold text-primary mb-2">{parseFloat(bill.amount).toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p><p className="text-muted-foreground mb-6">to <span className="font-semibold text-foreground">{bill.biller.name}</span></p><div className="flex justify-center gap-3"><button onClick={handleBack} className="px-6 py-2 rounded-lg font-medium bg-muted hover:bg-muted/80">Back</button><button onClick={handlePay} className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90">Confirm & Pay</button></div></div>}</motion.div></AnimatePresence></div> );
};
export const ViewCardsModal = ({ data: account, showNotification, closeModal }) => {
    const [cards, setCards] = useState(account.cards);
    const toggleFreeze = (cardId) => {
        setCards(currentCards => currentCards.map(c => c.id === cardId ? { ...c, isFrozen: !c.isFrozen } : c));
        const card = cards.find(c => c.id === cardId);
        showNotification(`Card ${card.isFrozen ? 'unfrozen' : 'frozen'} successfully.`, 'success');
    };
    return (
        <div className="p-8"><h3 className="text-xl font-bold mb-2 text-center">{account.name} Cards</h3><p className="text-center text-muted-foreground mb-6">Manage your associated cards</p><div className="space-y-4">{cards.map(card => (<div key={card.id} className={`p-4 rounded-xl ${card.isFrozen ? 'bg-blue-900/50' : 'bg-gradient-to-br from-primary to-blue-700'} text-white shadow-lg`}>{card.isFrozen && <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center font-bold text-xl tracking-widest">FROZEN</div>}<div className="flex justify-between items-start mb-4"><span>{card.type}</span><svg width="40" height="25" viewBox="0 0 51 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80"><rect x="0.5" y="0.5" width="50" height="31" rx="4.5" fill="white" fillOpacity="0.2" stroke="white" strokeOpacity="0.3"/><circle cx="16" cy="16" r="8" fill="#EB001B" fillOpacity="0.8"/><circle cx="35" cy="16" r="8" fill="#F79E1B" fillOpacity="0.8"/></svg></div><p className="font-mono text-lg tracking-wider mb-4">{card.number}</p><div className="flex justify-between items-end"><p className="text-sm">Expires: {card.expiry}</p><div className="flex items-center gap-2"><button onClick={() => toggleFreeze(card.id)} className="text-xs font-semibold flex items-center gap-1 bg-white/20 hover:bg-white/30 px-2 py-1 rounded-md"><Snowflake size={12}/>{card.isFrozen ? 'Unfreeze' : 'Freeze'}</button>{card.isVirtual && <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-md">VIRTUAL</span>}</div></div></div>))}</div></div>
    );
};
export const ViewGroupModal = ({ group, closeModal, lang, setModal }) => {
    const t = useTranslation(lang);
    const [activeTab, setActiveTab] = useState('members');
    const progress = Math.min((group.currentAmount / group.goal) * 100, 100);
    const chartData = [{ name: 'Saved', value: group.currentAmount }, { name: 'Remaining', value: group.goal - group.currentAmount }];
    const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];

    return (
        <div className="p-6">
            <h3 className="text-2xl font-bold mb-4 text-center">{lang === 'ar' ? group.name_ar : group.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col items-center bg-background p-4 rounded-lg border border-border">
                    <div className="w-48 h-48 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value" stroke="none">
                                    {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-primary">{`${Math.round(progress)}%`}</span>
                        </div>
                    </div>
                     <p className="text-lg font-semibold mt-4">{group.currentAmount.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })} / {group.goal.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p>
                     <p className="text-sm text-muted-foreground">{t('group_goal')}</p>
                     <button className="w-full mt-4 bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors">Contribute Now</button>
                </div>
                <div className="bg-background p-4 rounded-lg border border-border">
                     <div className="flex border-b border-border mb-4"><button onClick={() => setActiveTab('members')} className={`flex-1 py-2 text-sm font-medium ${activeTab==='members' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}>{t('members')}</button><button onClick={() => setActiveTab('activity')} className={`flex-1 py-2 text-sm font-medium ${activeTab==='activity' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}>{t('activity_feed')}</button></div>
                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            {activeTab === 'members' ? (
                                <div>
                                    <button onClick={() => setModal({ isOpen: true, type: 'inviteMember'})} className="w-full mb-4 bg-primary/10 text-primary py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors"><UserPlus size={16}/> {t('invite_member')}</button>
                                    <ul className="space-y-3">
                                        {group.members.map(member => (
                                            <li key={member.id} className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full"/>
                                                    <div>
                                                        <p className="font-semibold">{member.name}</p>
                                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                            {member.role === 'Admin' ? <ShieldCheck size={12} className="text-amber-500"/> : <UserCheck size={12}/>}
                                                            {t(member.role.toLowerCase())}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-bold">{member.contribution.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p>
                                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${member.status === 'Paid' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}>{t(member.status.toLowerCase())}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <ul className="space-y-4">
                                    {group.activity.map(item => {
                                        const Icon = item.icon;
                                        return (
                                        <li key={item.id} className="flex items-start gap-3">
                                            <Icon className="w-5 h-5 text-muted-foreground mt-1"/>
                                            <div>
                                                <p className="text-sm">{lang === 'ar' ? item.text_ar : item.text}</p>
                                                <p className="text-xs text-muted-foreground">{item.date}</p>
                                            </div>
                                        </li>
                                    )})}
                                </ul>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};
