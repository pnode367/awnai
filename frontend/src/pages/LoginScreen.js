import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import {useTranslation} from '../utils/constants';
export const LoginScreen = ({ onLogin, lang, setLang }) => {
    const [email, setEmail] = useState('alia.hassan@example.com');
    const [password, setPassword] = useState('************');
    const [showPassword, setShowPassword] = useState(false);
    const t = useTranslation(lang);
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-blue-900"><motion.div initial={{opacity: 0, scale: 0.9}} animate={{opacity: 1, scale: 1}} className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl border border-white/20 text-white w-full max-w-sm shadow-2xl"><div className="text-center mb-8"><div className="flex items-center justify-center gap-3 mb-4"><svg className="w-10 h-10 text-blue-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><h1 className="text-3xl font-bold tracking-tighter">AWN AI</h1></div><h2 className="text-xl opacity-80">{t('login_to_account')}</h2></div>
            <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6"><div><label className="block text-sm font-medium text-left mb-2">Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400" required /></div>
                <div><label className="block text-sm font-medium text-left mb-2">Password</label><div className="relative"><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400" required /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-white/70">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
                <div><label className="block text-sm font-medium text-left mb-2">Language</label><select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"><option className="text-black" value="en">English</option><option className="text-black" value="ar">العربية</option><option className="text-black" value="fr">Français</option><option className="text-black" value="ur">اردو</option></select></div>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors">Login</motion.button>
            </form></motion.div></div>
    );
};
