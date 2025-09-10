import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {Sidebar,Notification,Header} from './components/shared';
import {LoginScreen} from './pages/LoginScreen';
import {DashboardContent,FutureOutlookContent ,WalletContent } from './pages/DashboardContent';
import {BankAccountsContent,InvestmentContent,SavingsContent, CollaborationContent } from './pages/BankAccountsContent';
import {ProfileContent,VirtualAssistantContent,FinancialEducationContent,ProductComparisonContent} from './pages/GeneralPages';
import {ModalContainer } from './components/modals';
export default function App() {
  const [lang, setLang] = useState('ar');
  const [theme, setTheme] = useState('dark');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [notification, setNotification] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, type: null, data: null });

  useEffect(() => {
      document.documentElement.lang = lang;
      document.documentElement.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';
      document.documentElement.className = theme;
  }, [lang, theme]);

  const showNotification = (message, type = 'success') => { setNotification({ message, type }); setTimeout(() => setNotification(null), 3000); };
  const closeModal = () => setModal({ isOpen: false, type: null, data: null });
  const PortalLayout = () => {
      const props = { lang, setActiveView, showNotification, setModal };
      const renderContent = () => { switch (activeView) { case 'dashboard': return <DashboardContent {...props} />; case 'future_outlook': return <FutureOutlookContent {...props} />; case 'wallet': return <WalletContent {...props} />; case 'bank_accounts': return <BankAccountsContent {...props} />; case 'investments': return <InvestmentContent {...props} />;
       case 'savings': return <SavingsContent {...props} />; case 'collaboration': return <CollaborationContent 
      {...props} />;
       case 'comparison': return <ProductComparisonContent {...props} />; 
       case 'education': return <FinancialEducationContent {...props} />;
        case 'assistant': return <VirtualAssistantContent {...props} />; 
        case 'profile': return <ProfileContent {...props} />; 
        default: return <DashboardContent {...props} />; } };
      const marginClass = (lang === 'ar' || lang === 'ur') ? 'mr-64' : 'ml-64';
      return ( <><Sidebar lang={lang} activeView={activeView} setActiveView={setActiveView} />
        <div className={marginClass}><Header lang={lang} setLang={setLang} activeView={activeView} setActiveView={setActiveView} theme={theme} setTheme={setTheme} onLogout={() => setIsLoggedIn(false)} /><AnimatePresence mode="wait"><motion.div key={activeView} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}>{renderContent()}</motion.div></AnimatePresence></div></> );
  };
  return ( <div className={`bg-background text-foreground min-h-screen font-sans antialiased`}><style>{` @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'); @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap'); body { font-family: 'Inter', 'Cairo', sans-serif; } :root { --background: 0 0% 100%; --foreground: 224 71.4% 4.1%; --card: 0 0% 100%; --card-foreground: 224 71.4% 4.1%; --popover: 0 0% 100%; --popover-foreground: 224 71.4% 4.1%; --primary: 221.2 83.2% 53.3%; --primary-foreground: 210 20% 98%; --secondary: 220 14.3% 95.9%; --secondary-foreground: 220.9 39.3% 11%; --muted: 220 14.3% 95.9%; --muted-foreground: 220 8.9% 46.1%; --accent: 220 14.3% 95.9%; --accent-foreground: 220.9 39.3% 11%; --destructive: 0 84.2% 60.2%; --destructive-foreground: 210 20% 98%; --border: 220 13% 91%; --input: 220 13% 91%; --ring: 224 71.4% 4.1%; --sidebar: 224 71.4% 4.1%; --sidebar-foreground: 210 20% 98%; --sidebar-hover: 217.2 32.6% 17.5%; } .dark { --background: 224 71.4% 4.1%; --foreground: 210 20% 98%; --card: 224 71.4% 4.1%; --card-foreground: 210 20% 98%; --popover: 224 71.4% 4.1%; --popover-foreground: 210 20% 98%; --primary: 217.2 91.2% 59.8%; --primary-foreground: 210 20% 98%; --secondary: 215 27.9% 16.9%; --secondary-foreground: 210 20% 98%; --muted: 215 27.9% 16.9%; --muted-foreground: 217.9 10.6% 64.9%; --accent: 215 27.9% 16.9%; --accent-foreground: 210 20% 98%; --destructive: 0 62.8% 30.6%; --destructive-foreground: 0 85.7% 97.3%; --border: 215 27.9% 16.9%; --input: 215 27.9% 16.9%; --ring: 216 12.2% 83.9%; --sidebar: 224 71.4% 4.1%; --sidebar-foreground: 210 20% 98%; --sidebar-hover: 217.2 32.6% 17.5%; } body { background-color: hsl(var(--background)); color: hsl(var(--foreground)); } .bg-background { background-color: hsl(var(--background)); } .bg-card { background-color: hsl(var(--card)); } .bg-sidebar { background-color: hsl(var(--sidebar)); } .bg-sidebar-hover { background-color: hsl(var(--sidebar-hover)); } .bg-primary { background-color: hsl(var(--primary)); } .bg-primary\\/10 { background-color: hsla(var(--primary), 0.1); } .bg-primary\\/20 { background-color: hsla(var(--primary), 0.2); } .bg-destructive { background-color: hsl(var(--destructive)); } .bg-destructive\\/10 { background-color: hsla(var(--destructive), 0.1); } .bg-destructive\\/20 { background-color: hsla(var(--destructive), 0.2); } .bg-muted { background-color: hsl(var(--muted)); } .bg-muted\\/50 { background-color: hsla(var(--muted), 0.5); } .text-foreground { color: hsl(var(--foreground)); } .text-card-foreground { color: hsl(var(--card-foreground)); } .text-sidebar-foreground { color: hsl(var(--sidebar-foreground)); } .text-primary { color: hsl(var(--primary)); } .text-primary-foreground { color: hsl(var(--primary-foreground)); } .text-destructive { color: hsl(var(--destructive)); } .text-destructive-foreground { color: hsl(var(--destructive-foreground)); } .text-muted-foreground { color: hsl(var(--muted-foreground)); } .border-border { border-color: hsl(var(--border)); } .custom-scrollbar::-webkit-scrollbar { width: 8px; } .custom-scrollbar::-webkit-scrollbar-track { background: transparent; } .custom-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 4px; } `}</style>
       <AnimatePresence>{notification && <Notification message={notification.message} type={notification.type} />}</AnimatePresence><AnimatePresence>{modal.isOpen && <ModalContainer lang={lang} modal={modal} closeModal={closeModal} showNotification={showNotification} setModal={setModal} />}</AnimatePresence>
      {isLoggedIn ? <PortalLayout /> : <LoginScreen onLogin={() => setIsLoggedIn(true)} lang={lang} setLang={setLang} />}
  </div> );
}
