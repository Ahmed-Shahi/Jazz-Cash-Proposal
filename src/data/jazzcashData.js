export const HERO_DATA = {
  badge: "PAKISTAN'S LEADING DIGITAL MICROFINANCE BANK",
  titleHeadline: "Banking for the 60 million+ who were told \"not for you.\"",
  subtitle: "A VEON / Jazz Company • Licensed by the State Bank of Pakistan",
  stats: [
    { value: "60M+", label: "Registered Customers", desc: "Digital wallet accounts across Pakistan" },
    { value: "~300K", label: "Agent Network", desc: "Nationwide physical access points" },
    { value: "~600K", label: "Merchants", desc: "Accepting JazzCash QR & digital payments" },
    { value: "114", label: "Branches Nationwide", desc: "MMBL physical banking network" }
  ]
};

export const AWARDS_DATA = [
  {
    title: "Best Microfinance Bank",
    subtitle: "Pakistan Banking Awards 2024",
    iconName: "Trophy"
  },
  {
    title: "Best Digital Banking Services",
    subtitle: "CFA Society Pakistan Excellence Awards",
    iconName: "Award"
  }
];

export const ABOUT_DATA = {
  headerTag: "COMPANY OVERVIEW",
  title: "Pakistan's Most Trusted Digital Bank",
  description: "Mobilink Microfinance Bank Limited (MMBL) operating under the brand name JazzCash is a subsidiary of VEON Ltd. Regulated by the State Bank of Pakistan, we empower millions of unbanked individuals, female entrepreneurs, and small businesses with seamless financial solutions.",
  keyFacts: [
    { label: "Incorporated", value: "November 2010", detail: "Licensed for nationwide microfinance operations" },
    { label: "Regulator", value: "State Bank of Pakistan", detail: "Compliant with Microfinance Institutions Ordinance 2001" },
    { label: "Parent Company", value: "VEON Ltd. (NASDAQ)", detail: "Global digital operator serving 160M+ subscribers" },
    { label: "Headquarters", value: "F-8 Markaz, Islamabad", detail: "Executive management & core operations" },
    { label: "President & CEO", value: "Haaris Chaudhary", detail: "Leading digital microfinance innovation" },
    { label: "Sister Company", value: "Jazz (PMCL)", detail: "Pakistan's #1 mobile operator (75M+ mobile subscribers)" }
  ],
  hierarchy: {
    parent: "VEON Ltd. (NASDAQ: VEON)",
    holding: "VEON Microfinance Holdings B.V. (~99.99%)",
    subsidiary: "Mobilink Microfinance Bank Limited (MMBL)",
    brand: "JazzCash Digital Ecosystem & Banking Network",
    revenueHighlight: "MMBL contributed ~4.5% of total VEON global group revenues in H1 2024."
  }
};

export const PRODUCTS_DATA = [
  {
    id: "wallet",
    title: "Digital Wallet",
    tagline: "Mobile Financial Services for Everyone",
    description: "Send money instantly, pay utility bills, recharge mobile, purchase tickets, and make contactless QR payments directly from your phone. Compatible with both smartphones and basic feature phones via USSD *786#.",
    isNew: false,
    iconName: "Smartphone",
    features: [
      "Instant P2P & IBFT Fund Transfers across all Pakistani banks",
      "Bill payments for Electricity, Gas, Water, Internet, & Education",
      "Debit Card issuance (Mastercard & PayPak)",
      "Daily merchant discounts & cashback rewards"
    ],
    stats: "60M+ Accounts Active"
  },
  {
    id: "savings",
    title: "Savings & Deposits",
    tagline: "High Yield & Secure Regulated Savings",
    description: "Grow your wealth with high-return digital savings products. Account opening requires no paperwork and offers attractive annual returns paid directly into your JazzCash wallet or deposit account.",
    isNew: false,
    iconName: "PiggyBank",
    features: [
      "Competitive annual yield rates up to 15.5% per annum",
      "Flexible withdrawal with zero lock-in penalty options",
      "Deposit insurance protection under SBP regulatory guidelines",
      "Automatic daily interest calculation"
    ],
    stats: "PKR 155.0B Customer Deposits"
  },
  {
    id: "loans",
    title: "MSME & Agri Loans",
    tagline: "Financial Inclusion for Micro-Entrepreneurs",
    description: "Tailored micro-credit and agricultural financing solutions aimed at empowering small enterprise owners, female micro-entrepreneurs, and rural farmers to expand their livelihoods.",
    isNew: false,
    iconName: "Landmark",
    features: [
      "Nano-loans approved in seconds via AI credit scoring",
      "Solar & Machinery financing for agricultural sector",
      "Special micro-business loan packages for women",
      "Flexible installment repayment schedules"
    ],
    stats: "PKR 74.9B Gross Advances"
  },
  {
    id: "payments",
    title: "Merchant & P2P Payments",
    tagline: "Pakistan's Largest Payment Gateway Network",
    description: "Enabling over 600,000 retail merchants and online e-commerce platforms to accept digital payments seamlessly via Raast QR, POS terminals, and online checkout APIs.",
    isNew: false,
    iconName: "CreditCard",
    features: [
      "Raast instant payment integration with zero transaction fee",
      "Merchant QR standees for physical shops",
      "E-commerce API plugins for Shopify, WooCommerce & custom sites",
      "Real-time merchant settlement dashboard"
    ],
    stats: "PKR 16.8T Annual Transaction Volume"
  },
  {
    id: "g2p",
    title: "G2P Disbursements",
    tagline: "Social Protection & Government Subsidy Payouts",
    description: "Supporting national social safety net programs by delivering transparent biometric-verified cash transfers directly to millions of eligible beneficiaries across Pakistan.",
    isNew: false,
    iconName: "Building2",
    features: [
      "Biometric verification integration (BISP / Ehsaas)",
      "Instant distribution through 300,000+ doorstep agents",
      "Transparent audit trail and real-time portal for government bodies",
      "Zero leakage biometric cash collection"
    ],
    stats: "Millions Benefited Annually"
  },
  {
    id: "insurance",
    title: "Bancassurance",
    tagline: "Affordable Micro-Insurance Protection",
    description: "Protect your family's future with micro-health and life insurance plans available for as low as PKR 2 per day, subscribing directly via the JazzCash mobile app.",
    isNew: false,
    iconName: "ShieldCheck",
    features: [
      "Health & hospitalization daily hospital cash benefits",
      "Accidental death & disability protection coverage",
      "Instant paperless subscription & claim settlement",
      "Partnership with premier insurance underwriters"
    ],
    stats: "Covering 5M+ Families"
  },
  {
    id: "tbills",
    title: "Treasury Bills (T-Bills)",
    tagline: "Government Sovereign Investment Tool",
    description: "Invest in State Bank of Pakistan Treasury Bills directly through JazzCash and MMBL starting from just PKR 5,000. Access risk-free government yields without needing complex broker accounts.",
    isNew: true,
    iconName: "TrendingUp",
    features: [
      "Direct investment backed by Government of Pakistan sovereign guarantee",
      "Low minimum entry barrier of PKR 5,000 (previously PKR 100K+)",
      "Tenors of 3-month, 6-month, and 12-month fixed yields",
      "Digital paperless onboarding and automatic maturity payout"
    ],
    stats: "Government Guaranteed Yields"
  }
];

export const FINANCIALS_DATA = {
  headerTag: "INVESTOR RELATIONS",
  title: "Financial Highlights — FY2024",
  subtitle: "Audited financial performance of Mobilink Microfinance Bank Limited (MMBL)",
  metrics: [
    { label: "Total Assets", value: "PKR 185.4B", change: "+12.4% YoY", trend: "up", isPositive: true },
    { label: "Customer Deposits", value: "PKR 155.0B", change: "+14.1% YoY", trend: "up", isPositive: true },
    { label: "Total Income", value: "PKR 54.9B", change: "+18.2% YoY", trend: "up", isPositive: true },
    { label: "Pre-Tax Profit / (Loss)", value: "(PKR 3.09B)", change: "Credit Provisioning Impact", trend: "down", isPositive: false }
  ],
  charts: {
    assetsHistory: [
      { year: "2020", assets: 68.4, deposits: 52.1 },
      { year: "2021", assets: 96.2, deposits: 76.5 },
      { year: "2022", assets: 132.8, deposits: 108.9 },
      { year: "2023", assets: 164.9, deposits: 135.8 },
      { year: "2024", assets: 185.4, deposits: 155.0 }
    ],
    assetComposition: [
      { name: "Net Advances", value: 38.6, color: "#D11919" },
      { name: "Investments (Govt)", value: 33.1, color: "#E61C24" },
      { name: "Cash & Bank Balances", value: 12.3, color: "#10B981" },
      { name: "Other Assets", value: 7.9, color: "#F59E0B" },
      { name: "Lendings to FIs", value: 6.3, color: "#6366F1" },
      { name: "Non-Performing Assets", value: 1.8, color: "#EF4444" }
    ],
    incomeVsExpense: [
      { year: "2020", markUpIncome: 14.2, totalIncome: 16.5, operatingExp: 11.8 },
      { year: "2021", markUpIncome: 21.0, totalIncome: 24.8, operatingExp: 16.2 },
      { year: "2022", markUpIncome: 30.5, totalIncome: 35.1, operatingExp: 24.5 },
      { year: "2023", markUpIncome: 41.2, totalIncome: 46.4, operatingExp: 33.1 },
      { year: "2024", markUpIncome: 48.6, totalIncome: 54.9, operatingExp: 42.3 }
    ]
  },
  disclosureNotice: "Note: FY2024 results reflect elevated credit impairment provisioning of PKR 20.18 Billion as MMBL proactive risk management aligns with State Bank of Pakistan Prudential Regulations."
};

export const IMPACT_DATA = {
  headerTag: "IMPACT",
  title: "The Problems We Solve",
  subtitle: "Driving financial empowerment and micro-economic growth across Pakistan",
  items: [
    {
      challengeTitle: "40% Unbanked Population",
      challengeDesc: "Millions of citizens lack access to traditional physical bank branches due to documentation & geographical barriers.",
      solutionTitle: "60M+ Mobile Onboarded",
      solutionDesc: "Instant paperless digital account opening on any SIM network in under 2 minutes via CNIC & OTP verification.",
      iconName: "Users"
    },
    {
      challengeTitle: "MSME Credit Lockout",
      challengeDesc: "Micro-entrepreneurs face strict collateral requirements from legacy commercial banks.",
      solutionTitle: "PKR 74.9B Collateral-Free Credit",
      solutionDesc: "AI-driven algorithmic credit scoring providing fast nano and micro loans without complex property paperwork.",
      iconName: "Briefcase"
    },
    {
      challengeTitle: "Cash-Dependent G2P Transfers",
      challengeDesc: "Government welfare disbursements historically suffered from middleman leakage and delays.",
      solutionTitle: "300K+ Biometric Agent Network",
      solutionDesc: "Direct biometric verification cash collection points in virtually every union council in Pakistan.",
      iconName: "ShieldCheck"
    },
    {
      challengeTitle: "Institutional T-Bills Barrier",
      challengeDesc: "High minimum investment limits (PKR 100K+) restricted sovereign bond yields to elite institutions.",
      solutionTitle: "PKR 5,000 Retail T-Bills",
      solutionDesc: "Democratic sovereign investment access for retail citizens directly through the mobile app.",
      iconName: "TrendingUp"
    }
  ]
};

export const GOVERNANCE_DATA = {
  headerTag: "TRANSPARENCY & GOVERNANCE",
  title: "Risk Oversight & Regulatory Standing",
  subtitle: "Transparent disclosure of financial metrics, regulatory compliance, and governance frameworks",
  risks: [
    {
      id: "netloss",
      title: "FY2024 Net Loss Disclosure",
      riskLevel: "High Risk",
      levelColor: "bg-red-500/20 text-red-400 border-red-500/30",
      content: "MMBL recorded a pre-tax loss of PKR 3.09 Billion in FY2024 due to proactive credit loss provisioning amounting to PKR 20.18 Billion, aligned with State Bank of Pakistan updated NPL classification frameworks."
    },
    {
      id: "equity",
      title: "Thin Equity Base & Capital Adequacy",
      riskLevel: "High Risk",
      levelColor: "bg-red-500/20 text-red-400 border-red-500/30",
      content: "Total shareholder equity stood at PKR 9.4 Billion against Total Assets of PKR 185.4 Billion (5.1% Equity-to-Assets ratio). Parent company VEON Ltd. maintains ongoing commitment to capital injection as required by SBP CAR standards."
    },
    {
      id: "balance-sheet",
      title: "Deposit-Funded Balance Sheet Structure",
      riskLevel: "Medium Risk",
      levelColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      content: "Customer deposits represent 83.6% (PKR 155.0 Billion) of total balance sheet funding. MMBL manages liquidity through high maintenance of liquid cash and SBP T-Bill sovereign bond investments."
    },
    {
      id: "taxation",
      title: "Pending Tax Litigations & Appeals",
      riskLevel: "Low Risk",
      levelColor: "bg-slate-500/20 text-slate-300 border-slate-500/30",
      content: "Contingent liabilities include ongoing legal appeals regarding provincial sales tax input adjustments and income tax assessments with federal tax authorities."
    }
  ],
  regulatoryChecklist: [
    "Fully licensed Microfinance Institution under SBP MFI Ordinance 2001",
    "Compliant with SBP Anti-Money Laundering (AML) / CFT guidelines",
    "Audited annually by Big-4 international accounting firm",
    "Parent company VEON Ltd. compliant with US SEC & NASDAQ disclosures"
  ],
  equityRatio: "5.1%"
};

export const CONTACT_DATA = {
  headerTag: "GET IN TOUCH",
  title: "Connect with JazzCash & MMBL",
  subtitle: "Our dedicated support team and corporate network are ready to assist you 24/7",
  hq: {
    address: "Executive Heights, F-8 Markaz, Islamabad, Pakistan",
    helpline: "051-111-124-124 (or 4444 from Jazz SIM)",
    email: "info@jazzcash.com.pk",
    branches: "114 Operational Branches Nationwide"
  }
};

export const CHATBOT_KNOWLEDGE = {
  welcomeMessage: "Assalam-o-Alaikum! 👋 I'm Jazz — your JazzCash assistant. How can I help?",
  quickPrompts: [
    "What is JazzCash?",
    "Treasury Bills info",
    "Financials",
    "Contact Helpline"
  ],
  answers: {
    "what is jazzcash?": "JazzCash (operated by Mobilink Microfinance Bank Limited - MMBL) is Pakistan's leading digital microfinance bank with over 60 million registered users, 300,000+ agents, and 600,000+ merchants nationwide.",
    "treasury bills info": "JazzCash & MMBL offer direct access to State Bank of Pakistan Treasury Bills (T-Bills) starting from just PKR 5,000, bringing risk-free sovereign investment tools directly to your smartphone.",
    "financials": "In FY2024, MMBL held total assets of PKR 185.4 Billion and customer deposits of PKR 155.0 Billion, generating PKR 54.9 Billion in total income.",
    "contact helpline": "You can reach the JazzCash corporate helpline at 051-111-124-124 or dial 4444 directly from any Jazz SIM 24/7. Official email: info@jazzcash.com.pk.",
    "default": "Thank you for reaching out! For detailed inquiries regarding JazzCash services, digital wallet limits, or microfinance loans, please dial helpline 4444 or visit any of our 114 MMBL branches nationwide."
  }
};
