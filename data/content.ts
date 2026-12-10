// Nội dung trang chủ. Sửa chữ ở đây. Dùng **...** để in đậm trong phần Experience.

export const metrics = [
  {
    badge: 'Japan Account',
    tone: 'bg-mist',
    value: '$147,000+',
    text: 'NEM Game AI & gaming engagement coordinated through delivery and expansion.',
  },
  {
    badge: 'Global Markets',
    tone: 'bg-sand',
    value: '8+ Markets',
    text: 'International client, contract, and market coordination across APAC, US, and EMEA.',
  },
  {
    badge: 'AI Productivity',
    tone: 'bg-sage',
    value: '~70% Faster',
    text: 'Research and knowledge workflows streamlined via AI tools and internal RAG chatbot.',
  },
  {
    badge: 'IT Foundation',
    tone: 'bg-mist',
    value: 'PTIT B.Eng.',
    text: 'B.Eng. in Information Technology (3.07/4.0 GPA) plus web & blockchain dev.',
  },
];

export const pillars = [
  {
    badge: 'Business',
    tone: 'bg-mist',
    title: 'Commercial & Market Understanding',
    text: 'Understanding client business models, cross-border commercial terms, international market dynamics, and proposal structuring.',
    points: [
      'Multi-market research across Japan, US, SG, HK, ID & UAE',
      'Contract coordination (Singapore law, SIAC arbitration, COR tax)',
      'Translating business needs into clear project scopes',
    ],
  },
  {
    badge: 'Technology',
    tone: 'bg-sage',
    title: 'IT Degree, Dev Exposure & AI',
    text: 'Grounded in a PTIT Information Technology degree, foundational web and blockchain development at Bytesoft, and practical AI tooling.',
    points: [
      'B.Eng. in Information Technology (PTIT, 2021–2025)',
      'Foundational website & blockchain development at Bytesoft',
      'Internal AI chatbot for knowledge retrieval & research speed',
    ],
  },
  {
    badge: 'Operations',
    tone: 'bg-sand',
    title: 'Project & Stakeholder Execution',
    text: 'Coordinating schedules, follow-ups, documentation, and communication across international clients, engineering, and business teams.',
    points: [
      'End-to-end project follow-up & client relationship care',
      'Cross-functional alignment across technical & marketing units',
      'Structured reporting, SOPs & operational continuity',
    ],
  },
];

export const experiences = [
  {
    company: 'SotaTek',
    note: {
      text: '1,500+ Engineers • SotaTek & SotaMedia',
      tone: 'bg-mist',
    },
    role: 'Business Development Executive',
    period: 'Sep 2025 – Nov 2026',
    items: [
      {
        areas: ['project', 'commercial'],
        title: 'International Client & NEM Game',
        tone: 'bg-mist',
        body: 'Managed client relationships across the US, Japan, Singapore, Hong Kong, Indonesia, UAE, and Australia. Served as primary account and project coordination contact for **NEM Game (Japan, $147,000+)**, aligning client expectations with delivery teams and supporting follow-on phases.',
      },
      {
        areas: ['commercial', 'tech'],
        title: 'HMNS Contracts, Ops & Internal AI Bot',
        tone: 'bg-sand',
        body: 'Coordinated commercial terms, Singapore law/SIAC arbitration, and Indonesian COR tax documentation for **HMNS (~$10,000)**. Supported feasibility, proposals, and NDAs, and built an **internal AI chatbot** to retrieve service offerings and case studies faster.',
      },
      {
        areas: ['commercial'],
        title: 'Global Market Research & Outreach',
        tone: 'bg-sage',
        body: 'Segmented ~413 US companies across healthcare, legaltech, fintech, YC startups, and RWA/stablecoins. Researched Singapore/APAC ecosystems, Hong Kong MBIS/construction inspection contexts, Indonesia BFSI partner-led approaches, and UAE healthcare messaging.',
      },
      {
        areas: ['project'],
        title: 'Industry Forums & Stakeholder Ops',
        tone: 'bg-mist',
        body: 'Supported stakeholder research, planning, and meeting coordination for senior representatives at TOKEN2049 Singapore, Sui Basecamp, Fireblocks Executive Forum, Vietnam RWA Summit, and Road to Colosseum Hanoi.',
      },
    ],
  },
  {
    company: 'AHT Tech',
    note: null,
    role: 'Business Development Specialist',
    period: 'May 2025 – Aug 2025',
    items: [
      {
        areas: ['tech', 'commercial'],
        title: 'AI Enrichment & Research Speed',
        tone: 'bg-sage',
        body: 'Generated and enriched 1,500+ international leads in three months using Apollo and AI-assisted workflows, cutting manual research time by roughly 70%.',
      },
      {
        areas: ['commercial', 'project'],
        title: 'Lead Magnets & Pipeline Support',
        tone: 'bg-mist',
        body: 'Created an AI Cost Estimator, Global Dev Compass, and Rate Card (+40% engagement), improved email open rates by 30–50%, and supported commercial discussions across 5+ pipeline opportunities.',
      },
    ],
  },
  {
    company: 'Bytesoft',
    note: {
      text: 'Web & Blockchain Dev + BD',
      tone: 'bg-sage',
    },
    role: 'Junior Business Development & Web / Blockchain Developer',
    period: 'Aug 2024 – Sep 2024',
    items: [
      {
        areas: ['tech'],
        title: 'Foundational Web & Blockchain Development',
        tone: 'bg-sage',
        body: 'Worked on foundational website and blockchain development tasks (building practical familiarity rather than deep specialization), strengthening how I communicate technical concepts with developers and clients.',
      },
      {
        areas: ['project', 'commercial'],
        title: 'ABS Taiwan & TOKEN2049 Singapore',
        tone: 'bg-sand',
        body: 'Represented Bytesoft at ABS Taiwan and TOKEN2049 Singapore, delivering GameFi demos and Q&A, supporting booth operations, and connecting with 100+ organizations including Animoca Brands and TonX.',
      },
    ],
  },
];

export const projectCards = [
  {
    slug: 'idle-game',
    image: '/images/game.webp',
    alt: 'Gaming and digital technology workspace',
    title: 'Idle Game',
    badge: 'Featured Case Study • Japan',
    tone: 'bg-mist',
    featured: true,
    value: 'Over US$147,000',
    subtitle: 'AI & Gaming • Account Management & Upselling',
    text: 'Owned the Japanese client relationship from kickoff to follow-on phases: aligned client and delivery teams, followed up on payments, and secured agreement for additional project phases through upselling.',
    footer: 'Account ownership, delivery coordination & upselling',
  },
  {
    slug: 'fragrance-brand',
    image: '/images/fragrance.jpg',
    alt: 'Commercial contract review and international business coordination',
    title: 'Fragrance Brand',
    badge: 'Featured Case Study • Indonesia',
    tone: 'bg-sage',
    featured: true,
    value: '~US$10,000 Pilot',
    subtitle: 'Fragrance Brand • Cross-Border Commercial Lead',
    text: 'Developed the opportunity independently and carried it through to signed agreements: negotiated Singapore law and SIAC terms, coordinated Indonesian COR tax documentation, and kept the relationship steady through three changes of client contact.',
    footer: 'Full-cycle sales, contracts & cross-border tax',
  },
  {
    slug: 'fintech-company',
    image: '/images/dkatalis.webp',
    alt: 'Financial technology and digital banking analytics',
    title: 'Fintech Company',
    badge: 'Fintech • Indonesia',
    tone: 'bg-mist',
    featured: false,
    text: 'Opened a CEO-level conversation, uncovered three technology needs, and coordinated candidate screening for the engineering requirement; the two AI needs remain in solution exploration.',
  },
  {
    slug: 'tcg-platform',
    image: '/images/pkm.webp',
    alt: 'Trading card data and portfolio platform',
    title: 'TCG Data & Portfolio Platform',
    badge: 'US Market • Product Discovery',
    tone: 'bg-sand',
    featured: false,
    text: 'Clarified a data and portfolio platform for TCG collectors, coordinated technical presales, and managed proposal rounds across PoC, MVP, and full scope.',
  },
  {
    slug: 'tourism-platform',
    image: '/images/travl.jpg',
    alt: 'Travel planning and social travel platform',
    title: 'Tourism & Social Travel Platform',
    badge: 'US Client • Travel Tech',
    tone: 'bg-sage',
    featured: false,
    text: 'Organized a broad social travel vision (messaging, trip planning, XMAP, gamification, rewards) into structured modules for technical assessment, proposal, and estimation.',
  },
  {
    slug: 'solana-ecosystem',
    image: '/images/superteam.jpg',
    alt: 'Builder community and technology collaboration',
    title: 'Solana Ecosystem Partnership',
    badge: 'Web3 • Vietnam',
    tone: 'bg-mist',
    featured: false,
    text: 'Built a partnership direction with a Solana ecosystem community, linking event support and developer engagement with potential referrals for technology delivery.',
  },
  {
    slug: 'web3-cybersecurity',
    image: '/images/certik.jpg',
    alt: 'Blockchain security and infrastructure systems',
    title: 'Web3 Cybersecurity Expansion',
    badge: 'Web3 • Cybersecurity',
    tone: 'bg-sand',
    featured: false,
    text: 'Turned a senior BD relationship into market-entry discussions that extended from software services to talent and local operations for a potential Vietnam expansion.',
  },
];

export const caseReferences = [
  {
    title: 'K-Line',
    tone: 'bg-mist',
    text: 'RAG solution with approximately 90% accuracy.',
  },
  {
    title: 'Vietnam Airlines',
    tone: 'bg-mist',
    text: 'Enterprise AI agent suite reference.',
  },
  {
    title: 'ChartX Japan',
    tone: 'bg-sage',
    text: 'Healthcare charting solution serving over 2,000 clinics.',
  },
  {
    title: 'MoneyLion',
    tone: 'bg-mist',
    text: 'Neobank platform with approximately 8.7 million users.',
  },
  {
    title: 'Healthcare Migration',
    tone: 'bg-sand',
    text: 'Healthcare data migration involving 22 million records.',
  },
  {
    title: 'RWA & Blockchain',
    tone: 'bg-sage',
    text: 'Ovenue, Libeara, Husmates, Hyperledger, Kaia, Cardano, Algorand, Parity, Mina.',
  },
];

export const solutions = [
  {
    title: 'SotaAgents & ViGPTQA',
    tone: 'bg-sage',
    text: 'AI agent and AI-powered question-answering solutions.',
  },
  {
    title: 'PACS-AI & ChartX',
    tone: 'bg-mist',
    text: 'AI medical imaging and healthcare charting applications.',
  },
  {
    title: 'SotaShield, Saydi, NoteX & BaSao',
    tone: 'bg-sand',
    text: 'Security and enterprise technology portfolio solutions.',
  },
];
