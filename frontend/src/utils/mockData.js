import {
    TrendingUp, Users, BookOpen, MessageSquare, User,
    Home, FileText, Video,
    
    Shield, 
    Briefcase, BadgePercent,
    PlusCircle, 
    Banknote, 
    UserPlus} from 'lucide-react';

export const dummyData = {
    banks: [
        { id: 'bank1', name: 'AWN Bank', name_ar: 'بنك عون', logo: 'https://placehold.co/40x40/1d4ed8/FFFFFF?text=A' },
        { id: 'bank2', name: 'Future Bank', name_ar: 'بنك المستقبل', logo: 'https://placehold.co/40x40/3b82f6/FFFFFF?text=F' },
        { id: 'bank3', name: 'Capital Bank', name_ar: 'بنك العاصمة', logo: 'https://placehold.co/40x40/8b5cf6/FFFFFF?text=C' },
    ],
    user: {
        name: "Alia Hassan",
        email: "alia.hassan@example.com",
        phone: "+966 55 **** 567",
        nationalId: "10********89",
        address: "1234 King Fahd Branch Rd, Riyadh",
        memberSince: "2023-01-15",
        avatar: "https://i.pravatar.cc/100?u=aliahassan",
        biometricsEnabled: true,
        twoFactorEnabled: true,
        referralCode: "AWN-A7B3C9",
        loginHistory: [
            { date: "2025-09-09", device: "Chrome on Windows", ip: "192.168.1.1", current: true },
            { date: "2025-09-08", device: "Safari on iPhone", ip: "10.0.0.5", current: false },
            { date: "2025-09-06", device: "Firefox on macOS", ip: "172.16.0.10", current: false }
        ]
    },
    assessment: { 
        healthScore: 78, 
        dtiRatio: 35, 
        creditRisk: 'Low',
    },
    wallet: { 
        balance: 12540.75, 
        kpis: { income: 15500, expenses: -5584.75, savingsRate: 64 },
        transactions: [ 
            { id: 't1', type: 'in', description: 'Salary Deposit', description_ar: 'إيداع راتب', amount: 15000, date: '2025-09-01' }, 
            { id: 't2', type: 'out', description: 'Rent Payment', description_ar: 'دفع الإيجار', amount: -2500, date: '2025-09-02' },
            { id: 't3', type: 'out', description: 'Hypermarket', description_ar: 'هايبر ماركت', amount: -750.50, date: '2025-09-02' },
            { id: 't4', type: 'in', description: 'Freelance Project', description_ar: 'مشروع مستقل', amount: 500, date: '2025-08-30' },
            { id: 't5', type: 'out', description: 'Electricity Bill', description_ar: 'فاتورة الكهرباء', amount: -320, date: '2025-08-28' },
        ],
        monthlySummary: [
            { month: 'Jul', income: 15200, expenses: 4800 },
            { month: 'Aug', income: 15500, expenses: 5100 },
            { month: 'Sep', income: 15000, expenses: 3570.50 },
        ],
        recipients: [
            { id: 'r1', name: 'Mohammed Ali', avatar: 'https://i.pravatar.cc/40?u=mohammed' },
            { id: 'r2', name: 'Fatima Khan', avatar: 'https://i.pravatar.cc/40?u=fatima' },
            { id: 'r3', name: 'Yusuf Ahmed', avatar: 'https://i.pravatar.cc/40?u=yusuf' },
        ],
        billers: [
            { id: 'bill1', name: 'Saudi Electricity Co.', logo: 'https://placehold.co/40x40/FDB813/000000?text=SEC' },
            { id: 'bill2', name: 'National Water Co.', logo: 'https://placehold.co/40x40/00AEEF/FFFFFF?text=NWC' },
            { id: 'bill3', name: 'STC', logo: 'https://placehold.co/40x40/800000/FFFFFF?text=S' },
        ]
    },
    bankAccounts: [ 
        { 
            id: 'b1', 
            name: 'Al Rajhi Bank', 
            name_ar: 'مصرف الراجحي', 
            number: 'SA45 8000 0123 4567 8901 2345', 
            balance: 54321.90, 
            logo: 'https://placehold.co/40x40/00A99D/FFFFFF?text=AR',
            cards: [
                { id: 'c1', type: 'Visa', number: '4123 **** **** 5678', expiry: '12/28', isVirtual: false, isFrozen: false },
                { id: 'c2', type: 'Mastercard', number: '5543 **** **** 9012', expiry: '06/27', isVirtual: true, isFrozen: true },
            ]
        }, 
        { 
            id: 'b2', 
            name: 'SNB', 
            name_ar: 'البنك الأهلي السعودي', 
            number: 'SA50 1000 0098 7654 3210 9876', 
            balance: 120500.00, 
            logo: 'https://placehold.co/40x40/F7B500/000000?text=SNB',
            cards: [
                { id: 'c3', type: 'Visa Infinite', number: '4987 **** **** 3456', expiry: '09/29', isVirtual: false, isFrozen: false },
            ]
        } 
    ],
    investments: { totalValue: 78450.00, allTimeReturn: 5450, allTimeReturnPercent: 7.46, holdings: [ { id: 'h1', name: 'Saudi Aramco', value: 25000, change: 1.2, logo: 'https://placehold.co/40x40/00A551/FFFFFF?text=A' }, { id: 'h2', name: 'Apple Inc.', value: 18500, change: -0.8, logo: 'https://placehold.co/40x40/333333/FFFFFF?text=AAPL' }, { id: 'h3', name: 'STC', value: 12000, change: 0.5, logo: 'https://placehold.co/40x40/800000/FFFFFF?text=S' } ] },
    products: [
        { id: 'p1', bankId: 'bank1', type: 'personal', name: 'Debt Consolidation Loan', name_ar: 'تمويل توحيد الديون', rate: 4.2, termYears: 5, feesSAR: 250, features: ['Sharia Compliant', 'Instant Approval'], features_ar: ['متوافق مع الشريعة', 'موافقة فورية'], icon: User },
        { id: 'p2', bankId: 'bank2', type: 'personal', name: 'Personal Growth Loan', name_ar: 'تمويل النمو الشخصي', rate: 4.5, termYears: 7, feesSAR: 300, features: ['Flexible terms', 'Top-up available'], features_ar: ['شروط مرنة', 'إمكانية التمويل الإضافي'], icon: User },
        { id: 'p3', bankId: 'bank1', type: 'mortgage', name: 'MyHome Mortgage Plan', name_ar: 'برنامج تمويل بيتي', rate: 3.2, termYears: 25, features: ['Subsidized Profit Rate', 'Up to 30 years'], features_ar: ['هامش ربح مدعوم', 'تمويل حتى 30 سنة'], icon: Home },
        { id: 'c1', bankId: 'bank1', type: 'credit_card', name: 'Cashback Plus Card', name_ar: 'بطاقة كاش باك بلس', annualFee: 0, features: ['5% cashback on dining', 'Airport lounge access'], features_ar: ['استرداد نقدي 5% للمطاعم', 'دخول صالات المطار'], icon: BadgePercent },
        { id: 'c2', bankId: 'bank3', type: 'credit_card', name: 'Global Travel Card', name_ar: 'بطاقة السفر العالمية', annualFee: 750, features: ['Multi-currency support', 'No foreign exchange fees'], features_ar: ['دعم عملات متعددة', 'بدون رسوم تحويل عملة'], icon: Briefcase },
        { id: 'cs1', bankId: 'bank1', type: 'savings', name: 'Collaborative Savings Wallet', name_ar: 'محفظة إدخارية تشاركية', rate: 2.5, features: ['Invite up to 10 members', 'Automated Contributions'], features_ar: ['دعوة حتى 10 أعضاء', 'مساهمات آلية'], icon: Users }
    ],
    education: { points: 1250, level: 'Intermediate', badges: ['Budgeting Pro', 'Savings Starter'], courses: [ { id: 'e1', title: 'The Basics of Budgeting', title_ar: 'أساسيات الميزانية', icon: FileText, completed: true }, { id: 'e2', title: 'Understanding Investment Risks', title_ar: 'فهم مخاطر الاستثمار', icon: Video, completed: true }, { id: 'e3', title: 'Introduction to Tadawul', title_ar: 'مقدمة في تداول', icon: FileText, completed: false } ], rewards: [ { id: 'r1', title: '50 SAR Cashback', cost: 1000, icon: Banknote }, { id: 'r2', title: 'Financial Consultation', cost: 5000, icon: MessageSquare }, { id: 'r3', title: 'Investment Course', cost: 2500, icon: BookOpen } ]},
    faqs: [ { topic: "fees", en: "Our standard account has no monthly fees.", ar: "حسابنا العادي بدون رسوم شهرية.", fr: "Notre compte standard n'a pas de frais mensuels.", ur: "ہمارے معیاری اکاؤنٹ پر کوئی ماہانہ فیس نہیں ہے۔" }, { topic: "security", en: "We use multi-factor authentication and end-to-end encryption.", ar: "نحن نستخدم المصادقة متعددة العوامل والتشفير.", fr: "Nous utilisons l'authentification multifacteur et le chiffrement.", ur: "ہم ملٹی فیکٹر توثیق اور اینڈ ٹو اینڈ انکرپشن کا استعمال کرتے ہیں۔" } ],
    savingsGoals: [ { id: 'sg1', type: 'personal', name: 'New Laptop', name_ar: 'لابتوب جديد', current: 3450, target: 7000 }, { id: 'sg2', type: 'collaborative', name: 'Family Vacation', name_ar: 'إجازة عائلية', current: 12500, target: 25000, members: ['https://i.pravatar.cc/32?u=aliahassan', 'https://i.pravatar.cc/32?u=father', 'https://i.pravatar.cc/32?u=mother'] }, ],
    collaborativeGroups: [
        {
            id: 'cg1',
            name: 'Family Vacation to Japan',
            name_ar: 'إجازة عائلية إلى اليابان',
            goal: 35000,
            currentAmount: 18750,
            members: [
                { id: 'u1', name: 'Alia Hassan', avatar: 'https://i.pravatar.cc/40?u=aliahassan', role: 'Admin', contribution: 750, status: 'Paid' },
                { id: 'u2', name: 'Omar Hassan', avatar: 'https://i.pravatar.cc/40?u=omar', role: 'Member', contribution: 500, status: 'Paid' },
                { id: 'u3', name: 'Layla Hassan', avatar: 'https://i.pravatar.cc/40?u=layla', role: 'Member', contribution: 500, status: 'Pending' },
            ],
            activity: [
                { id: 'a1', text: 'Alia created the group.', text_ar: 'أنشأت علياء المجموعة.', date: '2025-08-15', icon: PlusCircle },
                { id: 'a2', text: 'Layla joined the group.', text_ar: 'انضمت ليلى إلى المجموعة.', date: '2025-08-20', icon: UserPlus },
                { id: 'a3', text: 'Omar contributed 500 SAR.', text_ar: 'ساهم عمر بمبلغ 500 ريال.', date: '2025-09-01', icon: Banknote },
                { id: 'a4', text: 'Alia contributed 750 SAR.', text_ar: 'ساهمت علياء بمبلغ 750 ريال.', date: '2025-09-01', icon: Banknote },
            ],
            contributionType: 'monthly'
        },
        {
            id: 'cg2',
            name: 'Startup Investment Fund',
            name_ar: 'صندوق استثمار شركة ناشئة',
            goal: 100000,
            currentAmount: 45000,
            members: [
                { id: 'u1', name: 'Alia Hassan', avatar: 'https://i.pravatar.cc/40?u=aliahassan', role: 'Admin', contribution: 2000, status: 'Paid' },
                { id: 'u4', name: 'Khalid Ahmed', avatar: 'https://i.pravatar.cc/40?u=khalid', role: 'Member', contribution: 1500, status: 'Paid' },
            ],
             activity: [
                { id: 'b1', text: 'Alia created the investment group.', text_ar: 'أنشأت علياء المجموعة الاستثمارية.', date: '2025-07-10', icon: PlusCircle },
                { id: 'b2', text: 'Khalid joined the group.', text_ar: 'انضم خالد إلى المجموعة.', date: '2025-07-12', icon: UserPlus },
            ],
            contributionType: 'monthly'
        }
    ],
    notifications: [ { id: 'n1', text: 'Your electricity bill is due tomorrow.', text_ar: 'فاتورة الكهرباء تستحق غداً.', icon: FileText }, { id: 'n2', text: 'Market Opportunity: Aramco is up 1.2%.', text_ar: 'فرصة في السوق: سهم أرامكو مرتفع.', icon: TrendingUp }, { id: 'n3', text: 'Security Alert: New login from Chrome on Windows.', text_ar: 'تنبيه أمني: تسجيل دخول جديد من ويندوز.', icon: Shield } ],
    futureOutlook: { base: Array.from({length: 21}, (_, i) => ({ year: 2025 + i, value: 250000 + i * 35000 + Math.random() * 10000 })), scenarios: [ { id: 'marriage', label: 'Get Married', label_ar: 'الزواج', effect: 1.15, cost: -50000 }, { id: 'children', label: 'Have Children', label_ar: 'إنجاب أطفال', effect: 0.9, cost: -20000 }, { id: 'house', label: 'Buy a House', label_ar: 'شراء منزل', effect: 1.05, cost: -250000 }, { id: 'retire', label: 'Retire Early', label_ar: 'تقاعد مبكر', effect: 0.8, cost: 0 }, ] }
};
