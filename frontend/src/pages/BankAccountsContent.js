import React, {  } from 'react';
import {
    Landmark, TrendingUp, Users, 
    CheckCircle, CreditCard, 
    X, 
    Target, 
    Award, 
    PlusCircle, Sparkles,
    GitMerge} from 'lucide-react';
import {useTranslation} from '../utils/constants';
import {dummyData} from '../utils/mockData';
export const BankAccountsContent = ({ lang, setModal }) => {
    const t = useTranslation(lang);
    return (
        <main className="p-8"><div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold text-foreground">{t('bank_accounts')}</h3><div className="flex items-center gap-2"><button onClick={() => setModal({ isOpen: true, type: 'addBankAccount' })} className="bg-muted text-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-muted/80 transition-colors"><Landmark className="w-4 h-4"/>{t('add_bank_account')}</button><button onClick={() => setModal({ isOpen: true, type: 'addCard' })} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"><PlusCircle className="w-4 h-4"/>{t('add_card')}</button></div></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{dummyData.bankAccounts.map(account => (<div key={account.id} className="bg-card p-6 rounded-2xl shadow-sm border border-border"><div className="flex items-center justify-between mb-4"><div className="flex items-center gap-3"><img src={account.logo} alt={account.name} className="w-10 h-10 rounded-full border-2 border-border"/><h4 className="text-lg font-bold text-foreground">{lang === 'ar' ? account.name_ar : account.name}</h4></div><button onClick={() => setModal({ isOpen: true, type: 'viewCards', data: account })} className="text-muted-foreground hover:text-primary transition-colors"><CreditCard className="w-6 h-6"/></button></div><p className="text-sm text-muted-foreground mb-2">IBAN</p><p className="text-lg font-mono text-foreground">{account.number}</p><p className="mt-4 text-sm text-muted-foreground">{t('current_balance')}</p><span className="text-3xl font-bold text-primary">{account.balance.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span></div>))}</div></main>
    );
};
export const InvestmentContent = ({ lang, setModal }) => {
    const t = useTranslation(lang);
    return (
        <main className="p-8"><div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold text-foreground">{t('investments')}</h3><button onClick={() => setModal({ isOpen: true, type: 'addInvestment' })} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"><PlusCircle className="w-4 h-4"/> Add Investment</button></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><div className="bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-lg text-muted-foreground mb-2">{t('total_investments')}</h4><p className="text-4xl font-bold text-primary mb-4">{dummyData.investments.totalValue.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p><div className="flex items-center gap-2 text-sm text-muted-foreground"><TrendingUp className="w-4 h-4 text-primary"/><span>{t('all_time_return')}: <span className="text-primary font-semibold">{dummyData.investments.allTimeReturn.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span> ({dummyData.investments.allTimeReturnPercent}%)</span></div></div><div className="lg:col-span-2 bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-lg mb-4">{t('holdings')}</h4><ul className="space-y-3">{dummyData.investments.holdings.map(holding => (<li key={holding.id} className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-muted/50"><div className="flex items-center gap-3"><img src={holding.logo} alt={holding.name} className="w-10 h-10 rounded-full border-2 border-border"/><h5 className="font-semibold text-foreground">{holding.name}</h5></div><div className="flex items-center gap-4"><div className="text-right"><span className="block font-bold text-foreground">{holding.value.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span><span className={`block text-sm ${holding.change > 0 ? 'text-primary' : 'text-destructive'}`}>{holding.change > 0 ? '+' : ''}{holding.change}%</span></div><button onClick={() => setModal({isOpen: true, type: 'investmentNews', data: holding})} className="bg-primary/10 text-primary p-2 rounded-full hover:bg-primary/20"><Sparkles size={16}/></button></div></li>))}</ul></div></div></main>
    );
};
export const SavingsContent = ({ lang, setModal }) => {
    const t = useTranslation(lang);
    return (
        <main className="p-8"><div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold text-foreground">{t('my_goals')}</h3><button onClick={() => setModal({ isOpen: true, type: 'addGoal' })} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"><PlusCircle className="w-4 h-4"/>{t('create_new_goal')}</button></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{dummyData.savingsGoals.map(goal => { const progress = Math.min((goal.current / goal.target) * 100, 100); return ( <div key={goal.id} className="bg-card p-6 rounded-2xl shadow-sm border border-border"><div className="flex items-center gap-3 mb-4"><Target className="w-6 h-6 text-primary" /><h4 className="text-lg font-bold text-foreground">{lang === 'ar' ? goal.name_ar : goal.name}</h4></div><div className="space-y-2 mb-4"><div className="flex justify-between text-sm text-muted-foreground"><span>{t('current')}: <span className="font-semibold text-foreground">{goal.current.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span></span><span>{t('target')}: <span className="font-semibold text-foreground">{goal.target.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span></span></div><div className="w-full h-3 bg-primary/20 rounded-full overflow-hidden"><div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }}></div></div></div>{goal.type === 'collaborative' && (<div className="flex items-center gap-2 mt-4"><Users className="w-5 h-5 text-muted-foreground"/><span className="text-sm text-muted-foreground">Collaborators:</span><div className="flex -space-x-2">{goal.members.map((member, i) => (<img key={i} src={member} alt={`Member ${i+1}`} className="w-8 h-8 rounded-full border-2 border-background"/>))}</div></div>)}<button onClick={() => setModal({isOpen: true, type: 'savingsCoach', data: goal})} className="mt-4 w-full bg-primary/10 text-primary font-semibold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors text-sm"><Sparkles size={16}/> Get Savings Tips</button></div> ); })}</div></main>
    );
};
export const CollaborationContent = ({ lang, setModal }) => {
    const t = useTranslation(lang);
    return (
        <main className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-foreground">{t('collaborative_wallets')}</h3>
                <button onClick={() => setModal({ isOpen: true, type: 'createGroup' })} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors">
                    <PlusCircle className="w-4 h-4"/>{t('create_new_group')}
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dummyData.collaborativeGroups.map(group => {
                    const progress = Math.min((group.currentAmount / group.goal) * 100, 100);
                    return (
                        <div key={group.id} className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center"><GitMerge className="w-6 h-6 text-primary"/></div>
                                    <h4 className="text-lg font-bold text-foreground">{lang === 'ar' ? group.name_ar : group.name}</h4>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm text-muted-foreground">
                                        <span>{group.currentAmount.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span>
                                        <span className="font-semibold">{group.goal.toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</span>
                                    </div>
                                    <div className="w-full h-3 bg-primary/20 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }}></div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex -space-x-2">
                                        {group.members.map(member => (
                                            <img key={member.id} src={member.avatar} alt={member.name} title={member.name} className="w-8 h-8 rounded-full border-2 border-background"/>
                                        ))}
                                    </div>
                                    <span className="text-sm font-medium text-muted-foreground">{group.members.length} {t('members')}</span>
                                </div>
                            </div>
                            <button onClick={() => setModal({ isOpen: true, type: 'viewGroup', data: group })} className="w-full mt-6 bg-muted text-foreground py-2 rounded-lg font-medium hover:bg-muted/80 transition-colors">
                                View Details
                            </button>
                        </div>
                    );
                })}
            </div>
        </main>
    );
};
export const FinancialEducationContent = ({ lang, setModal }) => {
    const t = useTranslation(lang); const completedCourses = dummyData.education.courses.filter(c => c.completed).length; const totalCourses = dummyData.education.courses.length; const progress = (completedCourses / totalCourses) * 100;
    return (
        <main className="p-8"><div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className="lg:col-span-2 bg-card p-6 rounded-2xl shadow-sm border border-border"><h4 className="font-bold text-2xl mb-4">{t('financial_education')}</h4><div className="mt-6"><div className="flex justify-between items-center mb-2"><h5 className="font-semibold">{t('progress')}</h5><span className="text-sm text-muted-foreground">{completedCourses}/{totalCourses} {t('completed_courses')}</span></div><div className="w-full h-3 bg-muted/50 rounded-full overflow-hidden"><div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }}></div></div></div><div className="mt-6 space-y-4"><h5 className="font-semibold">{t('courses')}</h5><ul className="space-y-3">{dummyData.education.courses.map(course => { const Icon = course.icon; return (<li key={course.id} className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-muted/50"><div className="flex items-center gap-3"><div className={`w-10 h-10 rounded-full flex items-center justify-center ${course.completed ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}><Icon className="w-5 h-5"/></div><span className="font-medium">{lang === 'ar' ? course.title_ar : course.title}</span></div>{course.completed ? <CheckCircle className="w-5 h-5 text-primary"/> : <X className="w-5 h-5 text-destructive"/>}</li> ); })}</ul></div></div><div className="lg:col-span-1 bg-card p-6 rounded-2xl shadow-sm border border-border"><div className="text-center mb-6"><Award className="w-12 h-12 text-yellow-500 mx-auto mb-2"/><span className="block text-4xl font-bold text-primary">{dummyData.education.points}</span><p className="text-sm font-medium text-muted-foreground">{t('total_points')}</p></div><h4 className="font-bold text-lg mb-4">Rewards Store</h4><div className="space-y-3">{dummyData.education.rewards.map(reward => { const canAfford = dummyData.education.points >= reward.cost; return (<div key={reward.id} className="flex items-center justify-between p-3 bg-background rounded-lg"><div className="flex items-center gap-3"><reward.icon className="w-6 h-6 text-primary"/><div><p className="font-medium">{reward.title}</p><p className="text-sm text-muted-foreground">{reward.cost} Points</p></div></div><button onClick={() => canAfford && setModal({ isOpen: true, type: 'redeemReward', data: reward })} disabled={!canAfford} className="text-xs font-bold py-1 px-3 rounded-full bg-primary/20 text-primary disabled:bg-muted disabled:text-muted-foreground hover:bg-primary/30 transition-colors">Redeem</button></div>)})}</div></div></div></main>
    );
};