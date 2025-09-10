import React, {  } from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard, Wallet, Landmark, TrendingUp, Users, BookOpen, MessageSquare, User,
    CheckCircle,Target, Telescope,  AlertTriangle, Sun, Moon, LogIn, GitMerge} from 'lucide-react';
import {useTranslation} from '../utils/constants';
import {dummyData} from '../utils/mockData'
export const Sidebar = ({ lang, setActiveView, activeView }) => {
    const t = useTranslation(lang);
    const navItems = [ 
        { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') }, 
        { id: 'future_outlook', icon: Telescope, label: t('future_outlook') }, 
        { id: 'wallet', icon: Wallet, label: t('my_wallet') }, 
        { id: 'bank_accounts', icon: Landmark, label: t('bank_accounts') }, 
        { id: 'investments', icon: TrendingUp, label: t('investments') }, 
        { id: 'savings', icon: Target, label: t('savings_goals') }, 
        { id: 'collaboration', icon: GitMerge, label: t('collaboration') }, 
        { id: 'comparison', icon: Users, label: t('product_comparison') }, 
        { id: 'education', icon: BookOpen, label: t('financial_education') }, 
        { id: 'assistant', icon: MessageSquare, label: t('virtual_assistant') }, 
        { id: 'profile', icon: User, label: t('profile') } 
    ];
    return (<aside className="bg-sidebar text-sidebar-foreground w-64 p-6 flex flex-col justify-between h-screen fixed"><div><div className="flex items-center gap-3 mb-10"><svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><h1 className="text-2xl font-bold tracking-tighter">AWN AI</h1></div><nav className="flex flex-col gap-1">{navItems.map(item => (<a href="#" key={item.id} onClick={() => setActiveView(item.id)} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all  hover:bg-sidebar-hover ${activeView === item.id ? 'bg-primary/10 text-primary' : ''}`}><item.icon className="w-5 h-5" /><span className="font-medium text-sm">{item.label}</span></a>))}</nav></div></aside>);};
export const Header = ({ lang, setLang, activeView, setActiveView, theme, setTheme, onLogout }) => {
    const t = useTranslation(lang);
    const viewTitles = { dashboard: t('dashboard'), future_outlook: t('future_outlook'), wallet: t('my_wallet'), bank_accounts: t('bank_accounts'), investments: t('investments'), savings: t('savings_goals'), collaboration: t('collaboration'), comparison: t('product_comparison'), education: t('financial_education'), assistant: t('virtual_assistant'), profile: t('profile') };
    return ( <header className="flex items-center justify-between p-6 bg-background border-b border-border sticky top-0 z-20"><h2 className="text-2xl font-bold text-foreground">{viewTitles[activeView]}</h2><div className="flex items-center gap-4"><button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="text-muted-foreground hover:text-foreground transition-colors">{theme === 'dark' ? <Sun/> : <Moon/>}</button><button onClick={onLogout} className="text-muted-foreground hover:text-foreground transition-colors"><LogIn/></button><a href="#" onClick={() => setActiveView('profile')} className="flex items-center gap-3"><img src={dummyData.user.avatar} alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-primary" /></a></div></header> );
};
export const Notification = ({ message, type }) => { const Icon = type === 'success' ? CheckCircle : AlertTriangle; const colorClass = type === 'success' ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'; return ( <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 100 }} className={`fixed top-5 right-5 z-50 p-4 rounded-lg shadow-xl flex items-center gap-3 ${colorClass}`}><Icon className="w-5 h-5"/><span>{message}</span></motion.div> ); };
