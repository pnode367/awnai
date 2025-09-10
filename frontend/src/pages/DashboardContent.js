import React, { useState, useMemo } from 'react';
import {
    Users, 
    ArrowRight, 
    DollarSign, Send, Plus, ArrowUpRight, ArrowDownLeft,
    Lightbulb, Target, 
    Sparkles,
    ReceiptText
    } from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts';
import {useTranslation} from '../utils/constants';
import {dummyData} from '../utils/mockData';
export const DashboardContent = ({ lang, setModal, setActiveView }) => {
    const t = useTranslation(lang);
    const recentTransactions = dummyData.wallet.transactions.slice(0, 3);
    const kpis = [ { label: t('income'), value: dummyData.wallet.kpis.income.toFixed(2), icon: ArrowUpRight, color: 'text-primary' }, { label: t('expenses'), value: dummyData.wallet.kpis.expenses.toFixed(2), icon: ArrowDownLeft, color: 'text-destructive' }, { label: t('savings_rate'), value: `${dummyData.wallet.kpis.savingsRate}%`, icon: DollarSign, color: 'text-yellow-500' }, ];
    const quickActions = [
        { label: t('send_money'), icon: Send, modal: 'sendMoney' },
        { label: t('pay_bill'), icon: ReceiptText, modal: 'payBill' },
        { label: t('create_new_goal'), icon: Target, modal: 'addGoal' },
        { label: t('product_comparison'), icon: Users, view: 'comparison' },
    ];
    return (
        <main className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card p-8 rounded-2xl shadow-sm border border-border flex items-center justify-between"><div dir={lang === 'ar' ? 'rtl' : 'ltr'}><h3 className="text-3xl font-bold text-foreground mb-1">{t('welcome')}, {dummyData.user.name.split(' ')[0]}!</h3><p className="text-muted-foreground">Your financial overview at a glance.</p></div><img src={dummyData.user.avatar} alt="User Avatar" className="w-20 h-20 rounded-full border-4 border-primary"/></div>
            <div className="lg:col-span-1 bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between">
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('ai_analysis')}</h4>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between"><span className="text-sm font-medium text-muted-foreground">{t('financial_health_score')}</span><div className="flex items-center gap-2"><Lightbulb className="w-5 h-5 text-yellow-500" /><span className="text-xl font-bold text-foreground">{dummyData.assessment.healthScore}</span></div></div>
                        <div className="w-full h-2 bg-primary/20 rounded-full overflow-hidden"><div className="h-full bg-primary" style={{ width: `${dummyData.assessment.healthScore}%` }}></div></div>
                        <div className="flex items-center justify-between"><span className="text-sm font-medium text-muted-foreground">{t('credit_risk')}</span><span className={`text-sm font-semibold ${dummyData.assessment.creditRisk === 'Low' ? 'text-primary' : 'text-destructive'}`}>{dummyData.assessment.creditRisk}</span></div>
                    </div>
                </div>
                <button onClick={() => setModal({isOpen: true, type: 'aiDashboardSummary'})} className="mt-4 w-full bg-primary/10 text-primary font-semibold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors">
                    <Sparkles size={16}/>{t('ai_summary')}
                </button>
            </div>
            <div className="lg:col-span-3 bg-card p-6 rounded-2xl shadow-sm border border-border">
                <h4 className="font-bold text-lg mb-4">{t('quick_actions')}</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map(action => {
                        const ActionIcon = action.icon;
                        return (
                        <button key={action.label} onClick={() => action.modal ? setModal({ isOpen: true, type: action.modal }) : setActiveView(action.view)} className="flex flex-col items-center justify-center p-4 bg-background rounded-xl border border-border hover:bg-muted/50 hover:border-primary/50 transition-colors">
                            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2"><ActionIcon className="w-6 h-6"/></div>
                            <span className="font-semibold text-sm">{action.label}</span>
                        </button>
                        )
                    })}
                </div>
            </div>
            <div className="lg:col-span-1 bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-lg mb-4">{t('total_balance')}</h4><p className="text-3xl font-bold text-foreground mb-4">{dummyData.wallet.balance.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p><div className="grid grid-cols-3 gap-4">{kpis.map((kpi, i) => (<div key={i} className="bg-card p-4 rounded-xl border border-border"><kpi.icon className={`w-6 h-6 mb-2 ${kpi.color}`}/><p className="text-sm text-muted-foreground">{kpi.label}</p><span className="text-lg font-bold text-foreground">{kpi.value}</span></div>))}</div></div>
            <div className="lg:col-span-2 bg-card p-6 rounded-2xl shadow-sm border border-border"><div className="flex justify-between items-center mb-4"><h4 className="font-bold text-lg">{t('recent_activity')}</h4><button onClick={() => setActiveView('wallet')} className="text-primary text-sm font-medium flex items-center gap-1">{t('all_transactions')} <ArrowRight className="w-4 h-4" /></button></div><ul className="space-y-3">{recentTransactions.map(t => (<li key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-background hover:bg-muted/50"><div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'in' ? 'bg-primary/20' : 'bg-destructive/20'}`}>{t.type === 'in' ? <ArrowDownLeft className="w-5 h-5 text-primary" /> : <ArrowUpRight className="w-5 h-5 text-destructive" />}</div>
                <div><p className="font-medium text-foreground">{lang === 'ar' ? t.description_ar : t.description}</p><span className="text-sm text-muted-foreground">{t.date}</span></div></div><span className={`font-semibold ${t.type === 'in' ? 'text-primary' : 'text-destructive'}`}>{t.amount.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span></li>))}</ul></div>
        </main>
    );
}
export const FutureOutlookContent = ({ lang }) => {
    const t = useTranslation(lang);
    const [activeScenarios, setActiveScenarios] = useState([]);
    const toggleScenario = (id) => setActiveScenarios(prev => prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]);
    const futureData = useMemo(() => { let cumulativeCost = 0; let effectMultiplier = 1; dummyData.futureOutlook.scenarios.forEach(scenario => { if (activeScenarios.includes(scenario.id)) { cumulativeCost += scenario.cost; effectMultiplier *= scenario.effect; } }); return dummyData.futureOutlook.base.map((item, index) => ({ ...item, scenario: (item.value + (index === 0 ? cumulativeCost : 0)) * effectMultiplier })); }, [activeScenarios]);
    return (
        <main className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-lg mb-4">{t('future_outlook')}</h4><div className="h-96"><ResponsiveContainer width="100%" height="100%"><AreaChart data={futureData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}><defs><linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.4}/><stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0}/></linearGradient><linearGradient id="colorScenario" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/><stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="var(--border)"/><XAxis dataKey="year" stroke="var(--muted-foreground)"/><YAxis stroke="var(--muted-foreground)" tickFormatter={(value) => `${(value/1000).toFixed(0)}k`} /><Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)'}} formatter={(value) => [`${value.toLocaleString('en-US', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 })}`, null]}/><Area type="monotone" dataKey="value" stroke="hsl(var(--muted-foreground))" fillOpacity={1} fill="url(#colorBase)" name="Base Scenario" strokeWidth={2}/><Area type="monotone" dataKey="scenario" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScenario)" name="Your Scenario" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></div>
            <div className="lg:col-span-1 bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-lg mb-4">Life Scenarios</h4><p className="text-sm text-muted-foreground mb-4">Select potential life events to see how they might impact your financial future.</p><div className="space-y-3">{dummyData.futureOutlook.scenarios.map(scenario => (<label key={scenario.id} className="flex items-center justify-between p-3 bg-background rounded-lg cursor-pointer"><span className="font-medium">{lang === 'ar' ? scenario.label_ar : scenario.label}</span><input type="checkbox" checked={activeScenarios.includes(scenario.id)} onChange={() => toggleScenario(scenario.id)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"/></label>))}</div></div>
        </main>
    );
};

export const WalletContent = ({ lang, setModal }) => {
    const t = useTranslation(lang);
    const transactions = dummyData.wallet.transactions;
    return (
        <main className="p-8"><div className="bg-card p-6 rounded-2xl shadow-sm border border-border mb-6"><div className="flex items-center justify-between mb-4"><div><p className="text-sm text-muted-foreground">{t('total_balance')}</p><h4 className="text-4xl font-bold text-foreground">{dummyData.wallet.balance.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</h4></div><div className="flex items-center gap-2"><button onClick={() => setModal({ isOpen: true, type: 'addFunds' })} className="bg-muted text-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-muted/80 transition-colors"><Plus className="w-4 h-4"/> Add Funds</button><button onClick={() => setModal({ isOpen: true, type: 'sendMoney' })} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"><Send className="w-4 h-4"/> {t('send_money')}</button></div></div><div className="mt-6 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={dummyData.wallet.monthlySummary}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="month" stroke="var(--muted-foreground)"/><YAxis stroke="var(--muted-foreground)" tickFormatter={(value) => `${(value/1000).toFixed(0)}k`}/><Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)'}} formatter={(value) => [`${value.toLocaleString('en-US', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 })}`, null]}/><Legend /><Bar dataKey="income" fill="hsl(var(--primary))" name={t('income')} radius={[4, 4, 0, 0]} /><Bar dataKey="expenses" fill="hsl(var(--destructive))" name={t('expenses')} radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border"><div className="flex justify-between items-center mb-4"><h4 className="font-bold text-lg">{t('all_transactions')}</h4><button onClick={() => setModal({isOpen: true, type: 'spendingAnalysis'})} className="bg-primary/10 text-primary font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors text-sm"><Sparkles size={16}/> Analyze Spending</button></div><div className="overflow-x-auto"><table className="w-full table-auto"><thead><tr className="text-sm font-semibold text-muted-foreground text-left border-b border-border"><th className="py-2 px-4">{t('type')}</th><th className="py-2 px-4">{t('date')}</th><th className="py-2 px-4">Description</th><th className="py-2 px-4 text-right">Amount</th></tr></thead><tbody>{transactions.map(tx => (<tr key={tx.id} className="border-b border-border last:border-b-0"><td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${tx.type === 'in' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}>{tx.type === 'in' ? t('income') : t('expenses')}</span></td><td className="py-3 px-4 text-muted-foreground text-sm">{tx.date}</td><td className="py-3 px-4 text-foreground font-medium">{lang === 'ar' ? tx.description_ar : tx.description}</td><td className={`py-3 px-4 font-semibold text-right ${tx.type === 'in' ? 'text-primary' : 'text-destructive'}`}>{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</td></tr>))}</tbody></table></div></div></main>
    );
};
