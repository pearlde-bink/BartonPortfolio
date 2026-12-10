// Chữ theo từng ngôn ngữ. Thêm khóa mới thì thêm ở cả en, ja, vi.
const en = {
  navAbout: 'About',
  navExperience: 'Experience',
  navProjects: 'Projects',
  navTech: 'Tech & PTIT',
  navContact: 'Contact',
  btnCopyEmail: 'Copy Email',
  btnPrintBrief: 'Print Brief',
  heroLoc: 'Hanoi, Vietnam',
  heroFocus: 'International & Japanese Enterprise Focus',
  heroLang: 'English (C1)',
  heroTitle:
    'Business & Technology Professional with International Project and Client Management Experience.',
  heroDesc:
    'Bringing together an Information Technology degree from PTIT, hands-on web and blockchain development exposure, and cross-border commercial coordination across global markets including Japan, the US, Singapore, Hong Kong, Indonesia, the UAE, and Australia.',
  heroCtaPrimary: 'Explore Selected Projects',
  heroCtaSecondary: 'Get in Touch',
  portraitRole: 'Hanoi, Vietnam',
  aboutTag: 'About & Positioning',
  aboutTitle:
    'Bridging business clarity, technical literacy, and structured operations.',
  aboutDesc:
    'I am Barton Nguyen (Nguyen Ngoc Tuan Binh), an Information Technology graduate with practical experience in international project coordination, client and account management, commercial contracts, and AI-enabled workflows. I enjoy learning unfamiliar industries and helping cross-functional teams execute reliably.',
  expTag: 'Experience',
  expTitle: 'International coordination, commercial ops, and technical work.',
  projTag: 'Selected Projects',
  projTitle: 'Featured case studies and project initiatives.',
  techTag: 'Tech & PTIT',
  techTitle:
    'Information Technology education at PTIT paired with applied tech familiarity.',
  contactTag: 'Contact',
  contactTitle: 'Connect with Barton Nguyen',
};

export type Lang = 'en' | 'ja' | 'vi';
export type TextKey = keyof typeof en;

export const dictionaries: Record<Lang, Record<TextKey, string>> = {
  en,
  ja: {
    navAbout: '自己紹介',
    navExperience: '職務経歴',
    navProjects: 'プロジェクト',
    navTech: '技術・PTIT',
    navContact: '連絡先',
    btnCopyEmail: 'メールをコピー',
    btnPrintBrief: '印刷・PDF',
    heroLoc: 'ベトナム・ハノイ',
    heroFocus: '日系・グローバル企業向け',
    heroLang: '英語 (C1) / 日本語学習中',
    heroTitle:
      '国際プロジェクト・クライアント管理経験を持つビジネス＆テクノロジー人材。',
    heroDesc:
      'PTIT情報技術の工学士号、Web・ブロックチェーン開発の基礎実務、そして日本・米国・シンガポール・香港・インドネシア・UAE・豪州など多国籍市場における商流・プロジェクト調整力を融合しています。',
    heroCtaPrimary: '主要プロジェクトを見る',
    heroCtaSecondary: 'お問い合わせ',
    portraitRole: 'ベトナム・ハノイ',
    aboutTag: 'ポジショニング・強み',
    aboutTitle:
      'ビジネスの明確さ、技術理解、そして確実なオペレーションの架け橋へ。',
    aboutDesc:
      'Barton Nguyen（Nguyen Ngoc Tuan Binh）は、情報技術（IT）の学位を基盤に、国際プロジェクト調整、クライアント・アカウント管理、契約実務、AI活用による業務改善の経験を有しています。未知の業界を学ぶことを楽しみ、部門横断チームの確実な実行を支えます。',
    expTag: '職務経歴',
    expTitle: '国際プロジェクト調整、商務オペレーション、技術実務の経験。',
    projTag: '主要プロジェクト',
    projTitle: '代表的なケーススタディおよびプロジェクト実績。',
    techTag: '技術・PTIT学歴',
    techTitle: 'PTITでの情報技術教育と実践的なテクノロジー理解。',
    contactTag: 'お問い合わせ',
    contactTitle: 'Barton Nguyen へのご連絡',
  },
  vi: {
    navAbout: 'Giới thiệu',
    navExperience: 'Kinh nghiệm',
    navProjects: 'Dự án',
    navTech: 'Công nghệ & PTIT',
    navContact: 'Liên hệ',
    btnCopyEmail: 'Sao chép Email',
    btnPrintBrief: 'In hồ sơ',
    heroLoc: 'Hà Nội, Việt Nam',
    heroFocus: 'Định hướng Doanh nghiệp Quốc tế & Nhật Bản',
    heroLang: 'Tiếng Anh (C1)',
    heroTitle:
      'Chuyên gia Kinh doanh & Công nghệ với Kinh nghiệm Quản lý Dự án và Khách hàng Quốc tế.',
    heroDesc:
      'Kết hợp bằng Kỹ sư Công nghệ Thông tin tại PTIT, kinh nghiệm thực tế về phát triển web và blockchain, cùng năng lực điều phối thương mại xuyên biên giới tại Nhật Bản, Mỹ, Singapore, Hồng Kông, Indonesia, UAE và Úc.',
    heroCtaPrimary: 'Xem Dự án Tiêu biểu',
    heroCtaSecondary: 'Liên hệ ngay',
    portraitRole: 'Hà Nội, Việt Nam',
    aboutTag: 'Giới thiệu & Định vị',
    aboutTitle:
      'Kết nối tư duy kinh doanh, nền tảng công nghệ và vận hành bài bản.',
    aboutDesc:
      'Tôi là Barton Nguyen (Nguyễn Ngọc Tuấn Bình), tốt nghiệp ngành Công nghệ Thông tin tại PTIT với kinh nghiệm điều phối dự án quốc tế, quản lý khách hàng, đàm phán hợp đồng thương mại và tối ưu quy trình bằng AI. Tôi thích tìm hiểu những ngành mới và giúp các đội liên chức năng triển khai ổn định.',
    expTag: 'Kinh nghiệm làm việc',
    expTitle: 'Điều phối quốc tế, vận hành thương mại và nền tảng kỹ thuật.',
    projTag: 'Dự án tiêu biểu',
    projTitle: 'Các dự án trọng điểm và sáng kiến công nghệ.',
    techTag: 'Công nghệ & PTIT',
    techTitle:
      'Nền tảng Công nghệ Thông tin tại PTIT kết hợp tư duy ứng dụng thực tế.',
    contactTag: 'Liên hệ',
    contactTitle: 'Kết nối với Barton Nguyen',
  },
};

// Phần nội dung: khóa là câu tiếng Anh đúng như trong trang. Sửa câu tiếng Anh thì sửa cả khóa ở đây.
export const content: Record<string, { ja: string; vi: string }> = {
  'Japan Account': {
    ja: '日本の顧客',
    vi: 'Khách hàng Nhật Bản',
  },
  'NEM Game AI & gaming engagement coordinated through delivery and expansion.':
    {
      ja: 'NEM GameのAI・ゲーム案件を、納品から拡張フェーズまで調整。',
      vi: 'Điều phối dự án AI & game của NEM Game từ triển khai đến mở rộng.',
    },
  'Global Markets': {
    ja: 'グローバル市場',
    vi: 'Thị trường quốc tế',
  },
  '8+ Markets': {
    ja: '8市場以上',
    vi: 'Hơn 8 thị trường',
  },
  'International client, contract, and market coordination across APAC, US, and EMEA.':
    {
      ja: 'APAC・米国・EMEAにわたる国際的な顧客・契約・市場の調整。',
      vi: 'Điều phối khách hàng, hợp đồng và thị trường quốc tế tại APAC, Mỹ và EMEA.',
    },
  'AI Productivity': {
    ja: 'AIによる生産性向上',
    vi: 'Năng suất nhờ AI',
  },
  '~70% Faster': {
    ja: '約70%高速化',
    vi: 'Nhanh hơn ~70%',
  },
  'Research and knowledge workflows streamlined via AI tools and internal RAG chatbot.':
    {
      ja: 'AIツールと社内RAGチャットボットで、調査・ナレッジ業務を効率化。',
      vi: 'Tinh gọn quy trình nghiên cứu và tra cứu tri thức bằng công cụ AI và chatbot RAG nội bộ.',
    },
  'IT Foundation': {
    ja: 'ITの基礎',
    vi: 'Nền tảng CNTT',
  },
  'PTIT B.Eng.': {
    ja: 'PTIT 工学士',
    vi: 'Kỹ sư PTIT',
  },
  'B.Eng. in Information Technology (3.07/4.0 GPA) plus web & blockchain dev.':
    {
      ja: '情報技術の工学士号（GPA 3.07/4.0）と、Web・ブロックチェーン開発の経験。',
      vi: 'Kỹ sư Công nghệ Thông tin (GPA 3.07/4.0), cùng kinh nghiệm phát triển web & blockchain.',
    },
  Business: {
    ja: 'ビジネス',
    vi: 'Kinh doanh',
  },
  'Commercial & Market Understanding': {
    ja: '商務と市場の理解',
    vi: 'Hiểu biết thương mại & thị trường',
  },
  'Understanding client business models, cross-border commercial terms, international market dynamics, and proposal structuring.':
    {
      ja: '顧客のビジネスモデル、国際取引の条件、海外市場の動向、提案書の構成を理解。',
      vi: 'Nắm bắt mô hình kinh doanh của khách hàng, điều khoản thương mại xuyên biên giới, động lực thị trường quốc tế và cách xây dựng đề xuất.',
    },
  'Multi-market research across Japan, US, SG, HK, ID & UAE': {
    ja: '日本・米国・シンガポール・香港・インドネシア・UAEの市場調査',
    vi: 'Nghiên cứu đa thị trường: Nhật Bản, Mỹ, Singapore, Hồng Kông, Indonesia & UAE',
  },
  'Contract coordination (Singapore law, SIAC arbitration, COR tax)': {
    ja: '契約調整（シンガポール法、SIAC仲裁、COR税務書類）',
    vi: 'Điều phối hợp đồng (luật Singapore, trọng tài SIAC, thuế COR)',
  },
  'Translating business needs into clear project scopes': {
    ja: 'ビジネス要件を明確なプロジェクト範囲へ落とし込む',
    vi: 'Chuyển nhu cầu kinh doanh thành phạm vi dự án rõ ràng',
  },
  Technology: {
    ja: 'テクノロジー',
    vi: 'Công nghệ',
  },
  'IT Degree, Dev Exposure & AI': {
    ja: 'IT学位、開発経験、AI',
    vi: 'Bằng CNTT, kinh nghiệm lập trình & AI',
  },
  'Grounded in a PTIT Information Technology degree, foundational web and blockchain development at Bytesoft, and practical AI tooling.':
    {
      ja: 'PTITの情報技術学位、Bytesoftでの基礎的なWeb・ブロックチェーン開発、実践的なAI活用が基盤。',
      vi: 'Nền tảng từ bằng Công nghệ Thông tin tại PTIT, công việc phát triển web và blockchain cơ bản tại Bytesoft và ứng dụng công cụ AI thực tế.',
    },
  'B.Eng. in Information Technology (PTIT, 2021–2025)': {
    ja: '情報技術工学士（PTIT、2021～2025年）',
    vi: 'Kỹ sư Công nghệ Thông tin (PTIT, 2021–2025)',
  },
  'Foundational website & blockchain development at Bytesoft': {
    ja: 'BytesoftでのWebサイト・ブロックチェーン開発の基礎実務',
    vi: 'Phát triển website & blockchain cơ bản tại Bytesoft',
  },
  'Internal AI chatbot for knowledge retrieval & research speed': {
    ja: 'ナレッジ検索と調査を高速化する社内AIチャットボット',
    vi: 'Chatbot AI nội bộ giúp tra cứu tri thức & nghiên cứu nhanh hơn',
  },
  Operations: {
    ja: 'オペレーション',
    vi: 'Vận hành',
  },
  'Project & Stakeholder Execution': {
    ja: 'プロジェクト・関係者調整の実行力',
    vi: 'Triển khai dự án & phối hợp các bên',
  },
  'Coordinating schedules, follow-ups, documentation, and communication across international clients, engineering, and business teams.':
    {
      ja: '海外顧客、エンジニア、ビジネス部門の間で、日程・フォローアップ・文書・連絡を調整。',
      vi: 'Điều phối tiến độ, theo dõi công việc, tài liệu và trao đổi giữa khách hàng quốc tế, đội kỹ thuật và đội kinh doanh.',
    },
  'End-to-end project follow-up & client relationship care': {
    ja: 'プロジェクトの一貫したフォローと顧客関係の維持',
    vi: 'Theo sát dự án từ đầu đến cuối & chăm sóc quan hệ khách hàng',
  },
  'Cross-functional alignment across technical & marketing units': {
    ja: '技術部門とマーケティング部門の横断的な連携',
    vi: 'Phối hợp liên phòng ban giữa khối kỹ thuật & marketing',
  },
  'Structured reporting, SOPs & operational continuity': {
    ja: '体系的な報告、SOP、業務の継続性',
    vi: 'Báo cáo có cấu trúc, SOP & duy trì vận hành liên tục',
  },
  '1,500+ Engineers • SotaTek & SotaMedia': {
    ja: 'エンジニア1,500名以上 • SotaTek & SotaMedia',
    vi: 'Hơn 1.500 kỹ sư • SotaTek & SotaMedia',
  },
  'Business Development Executive': {
    ja: '事業開発担当',
    vi: 'Chuyên viên Phát triển Kinh doanh',
  },
  'Sep 2025 – Nov 2026': {
    ja: '2025年9月～2026年11月',
    vi: '09/2025 – 11/2026',
  },
  'International Client & NEM Game': {
    ja: '海外顧客とNEM Game',
    vi: 'Khách hàng quốc tế & NEM Game',
  },
  'Managed client relationships across the US, Japan, Singapore, Hong Kong, Indonesia, UAE, and Australia. Served as primary account and project coordination contact for **NEM Game (Japan, $147,000+)**, aligning client expectations with delivery teams and supporting follow-on phases.':
    {
      ja: '米国、日本、シンガポール、香港、インドネシア、UAE、豪州の顧客対応を担当。**NEM Game（日本、147,000米ドル以上）**ではアカウント管理・プロジェクト調整の主担当として、顧客の期待と開発チームを調整し、後続フェーズを支援。',
      vi: 'Quản lý quan hệ khách hàng tại Mỹ, Nhật Bản, Singapore, Hồng Kông, Indonesia, UAE và Úc. Là đầu mối chính về tài khoản và điều phối dự án cho **NEM Game (Nhật Bản, hơn 147.000 USD)**, thống nhất kỳ vọng của khách hàng với đội triển khai và hỗ trợ các giai đoạn tiếp theo.',
    },
  'HMNS Contracts, Ops & Internal AI Bot': {
    ja: 'HMNSの契約・業務と社内AIボット',
    vi: 'Hợp đồng HMNS, vận hành & bot AI nội bộ',
  },
  'Coordinated commercial terms, Singapore law/SIAC arbitration, and Indonesian COR tax documentation for **HMNS (~$10,000)**. Supported feasibility, proposals, and NDAs, and built an **internal AI chatbot** to retrieve service offerings and case studies faster.':
    {
      ja: '**HMNS（約10,000米ドル）**の商務条件、シンガポール法・SIAC仲裁、インドネシアのCOR税務書類を調整。実現可能性の検討、提案書、NDAを支援し、サービス内容と事例を素早く検索できる**社内AIチャットボット**を構築。',
      vi: 'Điều phối điều khoản thương mại, luật Singapore/trọng tài SIAC và hồ sơ thuế COR của Indonesia cho **HMNS (~10.000 USD)**. Hỗ trợ đánh giá khả thi, đề xuất và NDA; xây dựng **chatbot AI nội bộ** giúp tra cứu dịch vụ và case study nhanh hơn.',
    },
  'Global Market Research & Outreach': {
    ja: '海外市場調査とアウトリーチ',
    vi: 'Nghiên cứu thị trường quốc tế & tiếp cận khách hàng',
  },
  'Segmented ~413 US companies across healthcare, legaltech, fintech, YC startups, and RWA/stablecoins. Researched Singapore/APAC ecosystems, Hong Kong MBIS/construction inspection contexts, Indonesia BFSI partner-led approaches, and UAE healthcare messaging.':
    {
      ja: '医療、リーガルテック、フィンテック、YCスタートアップ、RWA・ステーブルコイン分野の米国企業約413社を分類。シンガポール・APACのエコシステム、香港のMBIS・建物検査、インドネシアBFSIのパートナー経由アプローチ、UAEの医療向け訴求を調査。',
      vi: 'Phân nhóm ~413 công ty Mỹ trong các lĩnh vực y tế, legaltech, fintech, startup YC và RWA/stablecoin. Nghiên cứu hệ sinh thái Singapore/APAC, bối cảnh kiểm định công trình MBIS tại Hồng Kông, cách tiếp cận BFSI qua đối tác tại Indonesia và thông điệp cho ngành y tế tại UAE.',
    },
  'Industry Forums & Stakeholder Ops': {
    ja: '業界フォーラムと関係者対応',
    vi: 'Diễn đàn ngành & phối hợp các bên',
  },
  'Supported stakeholder research, planning, and meeting coordination for senior representatives at TOKEN2049 Singapore, Sui Basecamp, Fireblocks Executive Forum, Vietnam RWA Summit, and Road to Colosseum Hanoi.':
    {
      ja: 'TOKEN2049 Singapore、Sui Basecamp、Fireblocks Executive Forum、Vietnam RWA Summit、Road to Colosseum Hanoiに参加する経営層向けに、関係者調査、計画、面談調整を支援。',
      vi: 'Hỗ trợ nghiên cứu đối tượng, lên kế hoạch và sắp xếp lịch họp cho đại diện cấp cao tại TOKEN2049 Singapore, Sui Basecamp, Fireblocks Executive Forum, Vietnam RWA Summit và Road to Colosseum Hanoi.',
    },
  'Business Development Specialist': {
    ja: '事業開発スペシャリスト',
    vi: 'Chuyên viên Phát triển Kinh doanh',
  },
  'May 2025 – Aug 2025': {
    ja: '2025年5月～8月',
    vi: '05/2025 – 08/2025',
  },
  'AI Enrichment & Research Speed': {
    ja: 'AIによる情報拡充と調査の高速化',
    vi: 'Làm giàu dữ liệu bằng AI & tăng tốc nghiên cứu',
  },
  'Generated and enriched 1,500+ international leads in three months using Apollo and AI-assisted workflows, cutting manual research time by roughly 70%.':
    {
      ja: 'ApolloとAI活用ワークフローにより、3か月で海外リード1,500件以上を獲得・情報拡充し、手作業の調査時間を約70%削減。',
      vi: 'Tạo và làm giàu hơn 1.500 lead quốc tế trong ba tháng bằng Apollo và quy trình có AI hỗ trợ, giảm khoảng 70% thời gian nghiên cứu thủ công.',
    },
  'Lead Magnets & Pipeline Support': {
    ja: 'リードマグネットとパイプライン支援',
    vi: 'Lead magnet & hỗ trợ pipeline',
  },
  'Created an AI Cost Estimator, Global Dev Compass, and Rate Card (+40% engagement), improved email open rates by 30–50%, and supported commercial discussions across 5+ pipeline opportunities.':
    {
      ja: 'AI Cost Estimator、Global Dev Compass、Rate Cardを作成（エンゲージメント40%増）。メール開封率を30～50%改善し、5件以上の商談を支援。',
      vi: 'Xây dựng AI Cost Estimator, Global Dev Compass và Rate Card (tăng 40% tương tác), cải thiện tỷ lệ mở email 30–50% và hỗ trợ trao đổi thương mại cho hơn 5 cơ hội trong pipeline.',
    },
  'Web & Blockchain Dev + BD': {
    ja: 'Web・ブロックチェーン開発＋事業開発',
    vi: 'Phát triển Web & Blockchain + BD',
  },
  'Junior Business Development & Web / Blockchain Developer': {
    ja: 'ジュニア事業開発兼Web・ブロックチェーン開発者',
    vi: 'Junior Business Development & Lập trình viên Web / Blockchain',
  },
  'Aug 2024 – Sep 2024': {
    ja: '2024年8月～9月',
    vi: '08/2024 – 09/2024',
  },
  'Foundational Web & Blockchain Development': {
    ja: 'Web・ブロックチェーン開発の基礎',
    vi: 'Phát triển Web & Blockchain cơ bản',
  },
  'Worked on foundational website and blockchain development tasks (building practical familiarity rather than deep specialization), strengthening how I communicate technical concepts with developers and clients.':
    {
      ja: 'Webサイトとブロックチェーンの基礎的な開発業務を担当（深い専門性ではなく実務の理解を習得）。開発者や顧客に技術的な内容を伝える力を強化。',
      vi: 'Thực hiện các tác vụ phát triển website và blockchain cơ bản (nhằm làm quen thực tế hơn là chuyên sâu), qua đó trao đổi vấn đề kỹ thuật với lập trình viên và khách hàng tốt hơn.',
    },
  'ABS Taiwan & TOKEN2049 Singapore': {
    ja: 'ABS TaiwanとTOKEN2049 Singapore',
    vi: 'ABS Taiwan & TOKEN2049 Singapore',
  },
  'Represented Bytesoft at ABS Taiwan and TOKEN2049 Singapore, delivering GameFi demos and Q&A, supporting booth operations, and connecting with 100+ organizations including Animoca Brands and TonX.':
    {
      ja: 'ABS TaiwanとTOKEN2049 SingaporeにBytesoft代表として参加。GameFiのデモと質疑応答、ブース運営を担当し、Animoca BrandsやTonXを含む100以上の組織と交流。',
      vi: 'Đại diện Bytesoft tại ABS Taiwan và TOKEN2049 Singapore, trình diễn demo GameFi và hỏi đáp, hỗ trợ vận hành gian hàng, kết nối hơn 100 tổ chức trong đó có Animoca Brands và TonX.',
    },
  'Featured Case Study • Japan': {
    ja: '注目事例 • 日本',
    vi: 'Case study tiêu biểu • Nhật Bản',
  },
  'Over US$147,000': {
    ja: '147,000米ドル超',
    vi: 'Hơn 147.000 USD',
  },
  'AI & Gaming • Primary Account & Project Coordination': {
    ja: 'AI・ゲーム • アカウント管理・プロジェクト調整の主担当',
    vi: 'AI & Game • Đầu mối chính về tài khoản & điều phối dự án',
  },
  'Managed client communication, milestone follow-up, and issue resolution for a Japanese AI and gaming client across the project lifecycle, maintaining strong stakeholder trust and supporting follow-on project discussions.':
    {
      ja: '日本のAI・ゲーム企業に対し、プロジェクト全体を通じて顧客連絡、マイルストーン管理、課題解決を担当。関係者との信頼を維持し、後続案件の協議を支援。',
      vi: 'Phụ trách trao đổi với khách hàng, theo dõi cột mốc và xử lý vấn đề cho khách hàng AI & game Nhật Bản trong suốt vòng đời dự án, giữ vững niềm tin của các bên và hỗ trợ trao đổi giai đoạn tiếp theo.',
    },
  'Account & Delivery Coordination': {
    ja: 'アカウント・納品調整',
    vi: 'Điều phối tài khoản & triển khai',
  },
  'Featured Case Study • Indonesia': {
    ja: '注目事例 • インドネシア',
    vi: 'Case study tiêu biểu • Indonesia',
  },
  '~US$10,000 Pilot': {
    ja: '約10,000米ドルのパイロット',
    vi: 'Dự án thí điểm ~10.000 USD',
  },
  'Fragrance Brand • Commercial & Cross-Border Contract Coordination': {
    ja: '香水ブランド • 商務・国際契約の調整',
    vi: 'Thương hiệu nước hoa • Điều phối thương mại & hợp đồng xuyên biên giới',
  },
  'Coordinated a three-month marketing pilot from outreach to signing, negotiating Singapore law and SIAC arbitration terms, handling Indonesian COR withholding tax documentation, and maintaining continuity across POC changes.':
    {
      ja: '3か月のマーケティング試験案件をアウトリーチから締結まで調整。シンガポール法・SIAC仲裁条項の交渉、インドネシアのCOR源泉税書類の対応、担当者交代時の継続性確保を実施。',
      vi: 'Điều phối dự án marketing thí điểm ba tháng từ tiếp cận đến ký kết, đàm phán điều khoản luật Singapore và trọng tài SIAC, xử lý hồ sơ thuế khấu trừ COR của Indonesia và duy trì liên tục khi đầu mối thay đổi.',
    },
  'Contracts, Tax & Client Continuity': {
    ja: '契約・税務・顧客対応の継続',
    vi: 'Hợp đồng, thuế & duy trì quan hệ khách hàng',
  },
  'Fintech • Indonesia': {
    ja: 'フィンテック • インドネシア',
    vi: 'Fintech • Indonesia',
  },
  'Explored banking technology, fintech software delivery, and candidate-based collaboration opportunities.':
    {
      ja: '銀行テクノロジー、フィンテック開発、人材ベースの協業機会を調査。',
      vi: 'Tìm hiểu cơ hội về công nghệ ngân hàng, phát triển phần mềm fintech và hợp tác theo mô hình cung cấp nhân sự.',
    },
  'Web Development': {
    ja: 'Web開発',
    vi: 'Phát triển Web',
  },
  'Interactive web project showcasing frontend structure, API integration, and responsive interface design.':
    {
      ja: 'フロントエンド構成、API連携、レスポンシブUIを示すインタラクティブなWebプロジェクト。',
      vi: 'Dự án web tương tác thể hiện cấu trúc frontend, tích hợp API và giao diện responsive.',
    },
  'Product • Travel': {
    ja: 'プロダクト • 旅行',
    vi: 'Sản phẩm • Du lịch',
  },
  'Travel product initiative focused on user journey workflows, itinerary organization, and operational structure.':
    {
      ja: 'ユーザージャーニー、旅程整理、運用設計に焦点を当てた旅行プロダクトの取り組み。',
      vi: 'Sáng kiến sản phẩm du lịch tập trung vào hành trình người dùng, sắp xếp lịch trình và cấu trúc vận hành.',
    },
  'Web3 • Vietnam': {
    ja: 'Web3 • ベトナム',
    vi: 'Web3 • Việt Nam',
  },
  'Builder ecosystem participation, decentralized product exploration, and community collaboration in Vietnam.':
    {
      ja: 'ベトナムでのビルダーエコシステム参加、分散型プロダクトの探求、コミュニティ協業。',
      vi: 'Tham gia hệ sinh thái builder, tìm hiểu sản phẩm phi tập trung và hợp tác cộng đồng tại Việt Nam.',
    },
  'Blockchain Security': {
    ja: 'ブロックチェーンセキュリティ',
    vi: 'Bảo mật Blockchain',
  },
  'Smart contract audit ecosystem awareness, blockchain security standards, and Web3 risk research.':
    {
      ja: 'スマートコントラクト監査の分野、ブロックチェーンのセキュリティ基準、Web3のリスク調査。',
      vi: 'Tìm hiểu hệ sinh thái kiểm toán smart contract, tiêu chuẩn bảo mật blockchain và nghiên cứu rủi ro Web3.',
    },
  'RAG solution with approximately 90% accuracy.': {
    ja: '精度約90%のRAGソリューション。',
    vi: 'Giải pháp RAG với độ chính xác khoảng 90%.',
  },
  'Enterprise AI agent suite reference.': {
    ja: '企業向けAIエージェント群の事例。',
    vi: 'Case tham khảo về bộ AI agent cho doanh nghiệp.',
  },
  'Healthcare charting solution serving over 2,000 clinics.': {
    ja: '2,000以上のクリニックで利用される医療カルテソリューション。',
    vi: 'Giải pháp bệnh án y tế phục vụ hơn 2.000 phòng khám.',
  },
  'Neobank platform with approximately 8.7 million users.': {
    ja: '利用者約870万人のネオバンクプラットフォーム。',
    vi: 'Nền tảng neobank với khoảng 8,7 triệu người dùng.',
  },
  'Healthcare Migration': {
    ja: '医療データ移行',
    vi: 'Di chuyển dữ liệu y tế',
  },
  'Healthcare data migration involving 22 million records.': {
    ja: '2,200万件の医療データ移行。',
    vi: 'Di chuyển 22 triệu bản ghi dữ liệu y tế.',
  },
  'RWA & Blockchain': {
    ja: 'RWA・ブロックチェーン',
    vi: 'RWA & Blockchain',
  },
  'AI agent and AI-powered question-answering solutions.': {
    ja: 'AIエージェントとAI質問応答ソリューション。',
    vi: 'Giải pháp AI agent và hỏi đáp bằng AI.',
  },
  'AI medical imaging and healthcare charting applications.': {
    ja: 'AI医用画像と医療カルテのアプリケーション。',
    vi: 'Ứng dụng AI chẩn đoán hình ảnh và bệnh án y tế.',
  },
  'Security and enterprise technology portfolio solutions.': {
    ja: 'セキュリティと企業向け技術ソリューション群。',
    vi: 'Danh mục giải pháp bảo mật và công nghệ doanh nghiệp.',
  },
  'AI & Gaming': {
    ja: 'AI・ゲーム',
    vi: 'AI & Game',
  },
  'Primary Account & Project Coordination Lead': {
    ja: 'アカウント管理・プロジェクト調整の主担当',
    vi: 'Đầu mối chính về tài khoản & điều phối dự án',
  },
  'Japan Client • SotaTek': {
    ja: '日本の顧客 • SotaTek',
    vi: 'Khách hàng Nhật Bản • SotaTek',
  },
  'Client Alignment, Delivery Follow-Up & Expansion': {
    ja: '顧客との認識合わせ、納品フォロー、案件拡張',
    vi: 'Thống nhất với khách hàng, theo dõi triển khai & mở rộng',
  },
  'Account management and project coordination for a Japanese AI and gaming engagement valued at over US$147,000.':
    {
      ja: '147,000米ドル超の日本向けAI・ゲーム案件におけるアカウント管理とプロジェクト調整。',
      vi: 'Quản lý tài khoản và điều phối dự án AI & game cho khách hàng Nhật Bản, giá trị hơn 147.000 USD.',
    },
  'Served as the primary Account Management contact across the project lifecycle, coordinating between the Japanese client and internal delivery teams so requirements, priorities, and timelines stayed aligned.':
    {
      ja: 'アカウント管理の主担当として、日本の顧客と社内開発チームの間を調整し、要件・優先順位・スケジュールの認識を一致させた。',
      vi: 'Là đầu mối quản lý tài khoản chính trong suốt dự án, điều phối giữa khách hàng Nhật Bản và đội triển khai nội bộ để thống nhất yêu cầu, ưu tiên và tiến độ.',
    },
  'Coordinated communication, followed up on project progress, and helped resolve execution issues promptly.':
    {
      ja: '連絡調整と進捗確認を行い、実行上の課題の早期解決を支援。',
      vi: 'Điều phối trao đổi, theo dõi tiến độ và hỗ trợ xử lý kịp thời các vướng mắc.',
    },
  'Supported delivery alignment so milestones met client expectations and agreed schedules.':
    {
      ja: '顧客の期待と合意した日程に沿ってマイルストーンを達成できるよう調整。',
      vi: 'Hỗ trợ triển khai để các cột mốc đúng kỳ vọng của khách hàng và lịch đã thống nhất.',
    },
  'Maintained strong client rapport and participated in discussions and upselling for subsequent project phases.':
    {
      ja: '良好な顧客関係を維持し、後続フェーズの協議とアップセルに参加。',
      vi: 'Duy trì quan hệ tốt với khách hàng, tham gia trao đổi và upsell cho các giai đoạn tiếp theo.',
    },
  'Built lasting client trust, positive feedback, and ongoing collaboration scope beyond the initial engagement.':
    {
      ja: '顧客の信頼と高い評価を得て、初回案件以降の継続的な協業につなげた。',
      vi: 'Tạo dựng niềm tin lâu dài, nhận phản hồi tích cực và mở rộng phạm vi hợp tác sau hợp đồng đầu tiên.',
    },
  'Japan Client': {
    ja: '日本の顧客',
    vi: 'Khách hàng Nhật Bản',
  },
  'Account Management': {
    ja: 'アカウント管理',
    vi: 'Quản lý tài khoản',
  },
  'Project Coordination': {
    ja: 'プロジェクト調整',
    vi: 'Điều phối dự án',
  },
  'Fragrance & Marketing': {
    ja: '香水・マーケティング',
    vi: 'Nước hoa & Marketing',
  },
  '3-Month Pilot (~US$10,000)': {
    ja: '3か月のパイロット（約10,000米ドル）',
    vi: 'Thí điểm 3 tháng (~10.000 USD)',
  },
  'Commercial & Contract Coordinator': {
    ja: '商務・契約調整担当',
    vi: 'Điều phối thương mại & hợp đồng',
  },
  'Indonesia Client • SotaMedia': {
    ja: 'インドネシアの顧客 • SotaMedia',
    vi: 'Khách hàng Indonesia • SotaMedia',
  },
  'Contracts, Singapore Law / SIAC & COR Tax': {
    ja: '契約、シンガポール法・SIAC、COR税務',
    vi: 'Hợp đồng, luật Singapore / SIAC & thuế COR',
  },
  'Three-month KOL/KOC and social media marketing pilot for an Indonesian fragrance brand, covering commercial negotiation, legal terms, and cross-border tax compliance.':
    {
      ja: 'インドネシアの香水ブランド向け、3か月のKOL/KOC・SNSマーケティング試験案件。商務交渉、法務条項、国際税務対応を含む。',
      vi: 'Dự án thí điểm ba tháng về KOL/KOC và marketing mạng xã hội cho một thương hiệu nước hoa Indonesia, gồm đàm phán thương mại, điều khoản pháp lý và tuân thủ thuế xuyên biên giới.',
    },
  'Managed the engagement from prospecting and early discussions through agreement execution and post-signing coordination.':
    {
      ja: '開拓と初期協議から契約締結、締結後の調整まで案件を担当。',
      vi: 'Phụ trách dự án từ tìm kiếm khách hàng, trao đổi ban đầu đến ký hợp đồng và điều phối sau ký.',
    },
  'Negotiated commercial and contractual terms including Singapore governing law, SIAC arbitration, limitation of liability, confidentiality, IP ownership, and data protection.':
    {
      ja: 'シンガポール準拠法、SIAC仲裁、責任制限、秘密保持、知的財産権、データ保護を含む商務・契約条件を交渉。',
      vi: 'Đàm phán điều khoản thương mại và hợp đồng, gồm luật điều chỉnh Singapore, trọng tài SIAC, giới hạn trách nhiệm, bảo mật, sở hữu trí tuệ và bảo vệ dữ liệu.',
    },
  'Coordinated Certificate of Residence (COR) documentation for Indonesian cross-border withholding tax requirements and adjusted project start dates accordingly.':
    {
      ja: 'インドネシアの国際源泉税要件に対応する居住者証明書（COR）の書類を調整し、開始日を調整。',
      vi: 'Điều phối hồ sơ Giấy chứng nhận cư trú (COR) theo yêu cầu thuế khấu trừ xuyên biên giới của Indonesia và điều chỉnh ngày bắt đầu dự án tương ứng.',
    },
  'Maintained communication and continuity across multiple changes in client points of contact while building relationships with senior stakeholders including the CEO.':
    {
      ja: '顧客担当者の複数回の交代にも対応して連絡と継続性を維持し、CEOを含む経営層と関係を構築。',
      vi: 'Duy trì liên lạc và tính liên tục qua nhiều lần thay đổi đầu mối, đồng thời xây dựng quan hệ với lãnh đạo cấp cao, gồm CEO.',
    },
  'Completed cross-border contracting and tax readiness smoothly while opening future marketing and technology collaboration discussions.':
    {
      ja: '国際契約と税務準備を円滑に完了し、今後のマーケティング・技術協業の協議につなげた。',
      vi: 'Hoàn tất ký kết xuyên biên giới và chuẩn bị thuế suôn sẻ, mở ra trao đổi hợp tác marketing và công nghệ tiếp theo.',
    },
  Indonesia: {
    ja: 'インドネシア',
    vi: 'Indonesia',
  },
  'Contract Negotiation': {
    ja: '契約交渉',
    vi: 'Đàm phán hợp đồng',
  },
  'SIAC Arbitration': {
    ja: 'SIAC仲裁',
    vi: 'Trọng tài SIAC',
  },
  'COR Tax': {
    ja: 'COR税務',
    vi: 'Thuế COR',
  },
  'Client Continuity': {
    ja: '顧客対応の継続',
    vi: 'Duy trì khách hàng',
  },
  'Banking & Fintech': {
    ja: '銀行・フィンテック',
    vi: 'Ngân hàng & Fintech',
  },
  'Ecosystem Scoping': {
    ja: 'エコシステム調査',
    vi: 'Khảo sát hệ sinh thái',
  },
  'Business & Solution Discovery': {
    ja: 'ビジネス・ソリューション調査',
    vi: 'Khảo sát kinh doanh & giải pháp',
  },
  'Indonesia • Digital Banking': {
    ja: 'インドネシア • デジタルバンキング',
    vi: 'Indonesia • Ngân hàng số',
  },
  'Fintech & Candidate-Based Collaboration': {
    ja: 'フィンテックと人材ベースの協業',
    vi: 'Fintech & hợp tác cung cấp nhân sự',
  },
  'Researched collaboration opportunities in banking technology, fintech, and software development in Indonesia.':
    {
      ja: 'インドネシアの銀行テクノロジー、フィンテック、ソフトウェア開発における協業機会を調査。',
      vi: 'Nghiên cứu cơ hội hợp tác về công nghệ ngân hàng, fintech và phát triển phần mềm tại Indonesia.',
    },
  'Explored potential engagement models including candidate-based collaboration and engineering alignment for financial technology initiatives.':
    {
      ja: '人材ベースの協業やフィンテック向け開発体制など、想定される協業モデルを検討。',
      vi: 'Tìm hiểu các mô hình hợp tác tiềm năng, gồm cung cấp nhân sự và phối hợp kỹ thuật cho các dự án công nghệ tài chính.',
    },
  'Mapped digital banking and fintech context across Indonesia.': {
    ja: 'インドネシアのデジタルバンキングとフィンテックの状況を整理。',
    vi: 'Lập bản đồ bối cảnh ngân hàng số và fintech tại Indonesia.',
  },
  'Evaluated software development and candidate-based collaboration approaches.':
    {
      ja: 'ソフトウェア開発と人材ベースの協業手法を評価。',
      vi: 'Đánh giá các phương án phát triển phần mềm và hợp tác cung cấp nhân sự.',
    },
  'Prepared structured discovery notes for fintech and banking engineering collaboration.':
    {
      ja: 'フィンテック・銀行向け開発協業の調査メモを体系的に作成。',
      vi: 'Chuẩn bị ghi chú khảo sát có cấu trúc cho hợp tác kỹ thuật fintech và ngân hàng.',
    },
  Fintech: {
    ja: 'フィンテック',
    vi: 'Fintech',
  },
  'Digital Banking': {
    ja: 'デジタルバンキング',
    vi: 'Ngân hàng số',
  },
  'Collaboration Scoping': {
    ja: '協業の検討',
    vi: 'Khảo sát hợp tác',
  },
  'Web Application': {
    ja: 'Webアプリケーション',
    vi: 'Ứng dụng web',
  },
  'Web Developer': {
    ja: 'Web開発者',
    vi: 'Lập trình viên Web',
  },
  'Frontend & API Project': {
    ja: 'フロントエンド・APIプロジェクト',
    vi: 'Dự án Frontend & API',
  },
  'Interactive UI, Data Display & Web Structure': {
    ja: 'インタラクティブUI、データ表示、Web構成',
    vi: 'Giao diện tương tác, hiển thị dữ liệu & cấu trúc web',
  },
  'Web development project focused on interactive interface design, structured data rendering, and responsive layout.':
    {
      ja: 'インタラクティブなUI設計、構造化データの表示、レスポンシブ対応に焦点を当てたWeb開発プロジェクト。',
      vi: 'Dự án phát triển web tập trung vào giao diện tương tác, hiển thị dữ liệu có cấu trúc và bố cục responsive.',
    },
  'Built a web interface to browse and explore Pokemon data cleanly, drawing on my Information Technology background.':
    {
      ja: '情報技術の知識を活かし、ポケモンのデータを見やすく閲覧できるWeb画面を構築。',
      vi: 'Xây dựng giao diện web để duyệt và khám phá dữ liệu Pokemon rõ ràng, dựa trên nền tảng Công nghệ Thông tin.',
    },
  'Structured responsive layouts and interactive browsing components.': {
    ja: 'レスポンシブなレイアウトとインタラクティブな閲覧コンポーネントを構成。',
    vi: 'Thiết kế bố cục responsive và các thành phần duyệt tương tác.',
  },
  'Integrated structured character data and clean visual hierarchy.': {
    ja: 'キャラクターの構造化データと明快な視覚階層を統合。',
    vi: 'Tích hợp dữ liệu nhân vật có cấu trúc và phân cấp thị giác rõ ràng.',
  },
  'Additional project notes, features, and links can be added directly here.': {
    ja: 'プロジェクトの補足、機能、リンクはここに追加できます。',
    vi: 'Ghi chú, tính năng và liên kết của dự án có thể bổ sung tại đây.',
  },
  Frontend: {
    ja: 'フロントエンド',
    vi: 'Frontend',
  },
  'UI Design': {
    ja: 'UIデザイン',
    vi: 'Thiết kế UI',
  },
  'IT Background': {
    ja: 'ITのバックグラウンド',
    vi: 'Nền tảng CNTT',
  },
  'Travel & Product': {
    ja: '旅行・プロダクト',
    vi: 'Du lịch & Sản phẩm',
  },
  'Platform Concept': {
    ja: 'プラットフォーム構想',
    vi: 'Ý tưởng nền tảng',
  },
  'Product & Workflow Contributor': {
    ja: 'プロダクト・業務フロー担当',
    vi: 'Đóng góp về sản phẩm & quy trình',
  },
  'Travel Technology': {
    ja: '旅行テクノロジー',
    vi: 'Công nghệ du lịch',
  },
  'User Journeys & Itinerary Coordination': {
    ja: 'ユーザージャーニーと旅程調整',
    vi: 'Hành trình người dùng & điều phối lịch trình',
  },
  'Travel-focused digital initiative centered on trip planning workflows, user experience, and operational coordination.':
    {
      ja: '旅行計画の流れ、ユーザー体験、運用調整を中心としたデジタルの取り組み。',
      vi: 'Sáng kiến số về du lịch, tập trung vào quy trình lên kế hoạch chuyến đi, trải nghiệm người dùng và điều phối vận hành.',
    },
  'Structured product flows and user-facing features designed to make travel planning and coordination simpler.':
    {
      ja: '旅行の計画と調整を簡単にするためのプロダクトフローと機能を構成。',
      vi: 'Cấu trúc luồng sản phẩm và tính năng để việc lên kế hoạch và điều phối chuyến đi đơn giản hơn.',
    },
  'Outlined key user journeys and itinerary organization flows.': {
    ja: '主要なユーザージャーニーと旅程整理の流れを整理。',
    vi: 'Phác thảo các hành trình người dùng chính và luồng sắp xếp lịch trình.',
  },
  'Aligned product usability with practical operational steps.': {
    ja: 'プロダクトの使いやすさを実際の運用手順に合わせた。',
    vi: 'Gắn tính dễ dùng của sản phẩm với các bước vận hành thực tế.',
  },
  'Additional product details and milestones can be expanded here.': {
    ja: 'プロダクトの詳細とマイルストーンはここに追加できます。',
    vi: 'Chi tiết sản phẩm và các cột mốc có thể bổ sung tại đây.',
  },
  'Travel Tech': {
    ja: '旅行テック',
    vi: 'Công nghệ du lịch',
  },
  'Product Workflows': {
    ja: 'プロダクトフロー',
    vi: 'Quy trình sản phẩm',
  },
  'User Experience': {
    ja: 'ユーザー体験',
    vi: 'Trải nghiệm người dùng',
  },
  'Web3 Ecosystem': {
    ja: 'Web3エコシステム',
    vi: 'Hệ sinh thái Web3',
  },
  'Builder Network': {
    ja: 'ビルダーネットワーク',
    vi: 'Mạng lưới builder',
  },
  'Ecosystem & Web3 Participant': {
    ja: 'エコシステム・Web3参加者',
    vi: 'Thành viên hệ sinh thái Web3',
  },
  'Vietnam • Blockchain & Web3': {
    ja: 'ベトナム • ブロックチェーン・Web3',
    vi: 'Việt Nam • Blockchain & Web3',
  },
  'Ecosystem Collaboration & Builder Initiatives': {
    ja: 'エコシステム協業とビルダー活動',
    vi: 'Hợp tác hệ sinh thái & sáng kiến builder',
  },
  'Engagement within the Superteam Vietnam ecosystem around Web3 builders, projects, and community initiatives.':
    {
      ja: 'Superteam Vietnamエコシステムにおける、Web3ビルダー、プロジェクト、コミュニティ活動への参加。',
      vi: 'Tham gia hệ sinh thái Superteam Vietnam cùng các builder, dự án và hoạt động cộng đồng Web3.',
    },
  'Connected with builders, ecosystem initiatives, and Web3 product ideas across Vietnam.':
    {
      ja: 'ベトナム各地のビルダー、エコシステム活動、Web3プロダクト構想と交流。',
      vi: 'Kết nối với các builder, sáng kiến hệ sinh thái và ý tưởng sản phẩm Web3 tại Việt Nam.',
    },
  'Engaged with Web3 builder initiatives and ecosystem discussions.': {
    ja: 'Web3ビルダーの活動やエコシステムの議論に参加。',
    vi: 'Tham gia các sáng kiến builder Web3 và thảo luận hệ sinh thái.',
  },
  'Connected technical and commercial perspectives within decentralized projects.':
    {
      ja: '分散型プロジェクトで技術と商務の視点をつないだ。',
      vi: 'Kết nối góc nhìn kỹ thuật và thương mại trong các dự án phi tập trung.',
    },
  'Further initiative details and contributions can be added in this section.':
    {
      ja: '活動の詳細と貢献内容はここに追加できます。',
      vi: 'Chi tiết sáng kiến và đóng góp có thể bổ sung tại đây.',
    },
  Web3: {
    ja: 'Web3',
    vi: 'Web3',
  },
  Ecosystem: {
    ja: 'エコシステム',
    vi: 'Hệ sinh thái',
  },
  Blockchain: {
    ja: 'ブロックチェーン',
    vi: 'Blockchain',
  },
  'Web3 Security & Audits': {
    ja: 'Web3セキュリティと監査',
    vi: 'Bảo mật & kiểm toán Web3',
  },
  'Ecosystem & Security Research': {
    ja: 'エコシステム・セキュリティ調査',
    vi: 'Nghiên cứu hệ sinh thái & bảo mật',
  },
  'Blockchain & Smart Contracts': {
    ja: 'ブロックチェーン・スマートコントラクト',
    vi: 'Blockchain & Smart Contract',
  },
  'Security Standards & Audit Awareness': {
    ja: 'セキュリティ基準と監査の理解',
    vi: 'Tiêu chuẩn bảo mật & hiểu biết về kiểm toán',
  },
  'Exploration of blockchain security, smart contract auditing concepts, and trust standards in Web3.':
    {
      ja: 'ブロックチェーンのセキュリティ、スマートコントラクト監査の考え方、Web3の信頼基準を探求。',
      vi: 'Tìm hiểu bảo mật blockchain, khái niệm kiểm toán smart contract và chuẩn mực tin cậy trong Web3.',
    },
  'Studied how security audits and verification support safer blockchain and Web3 product adoption.':
    {
      ja: 'セキュリティ監査と検証が、安全なWeb3プロダクトの普及をどう支えるかを学習。',
      vi: 'Nghiên cứu cách kiểm toán và xác minh bảo mật giúp sản phẩm blockchain và Web3 được áp dụng an toàn hơn.',
    },
  'Reviewed smart contract security and audit concepts relevant to Web3 projects.':
    {
      ja: 'Web3プロジェクトに関わるスマートコントラクトのセキュリティと監査の概念を確認。',
      vi: 'Rà soát các khái niệm bảo mật và kiểm toán smart contract liên quan đến dự án Web3.',
    },
  'Incorporated security and risk awareness into blockchain ecosystem discussions.':
    {
      ja: 'ブロックチェーンの議論にセキュリティとリスクの視点を取り入れた。',
      vi: 'Đưa nhận thức về bảo mật và rủi ro vào các thảo luận hệ sinh thái blockchain.',
    },
  'Additional notes and project details can be appended here.': {
    ja: '補足とプロジェクト詳細はここに追加できます。',
    vi: 'Ghi chú và chi tiết dự án có thể bổ sung tại đây.',
  },
  'Smart Contracts': {
    ja: 'スマートコントラクト',
    vi: 'Smart Contract',
  },
  Language: {
    ja: '言語',
    vi: 'Ngôn ngữ',
  },
  'Curious by Nature. Practical in Execution.': {
    ja: '好奇心を持ち、実行は現実的に。',
    vi: 'Ham học hỏi. Thực tế khi triển khai.',
  },
  'I value clear accountability, structured problem-solving, mutual trust across cultures, and practical workflow automation over unnecessary complexity.':
    {
      ja: '明確な責任、体系的な問題解決、文化を越えた相互信頼を大切にし、不要な複雑さより実用的な業務自動化を重視しています。',
      vi: 'Tôi coi trọng trách nhiệm rõ ràng, giải quyết vấn đề có cấu trúc, sự tin cậy giữa các nền văn hóa và tự động hóa thực tế thay vì phức tạp không cần thiết.',
    },
  'Clear Communication': {
    ja: '明確なコミュニケーション',
    vi: 'Giao tiếp rõ ràng',
  },
  Accountability: {
    ja: '責任感',
    vi: 'Tinh thần trách nhiệm',
  },
  'Structured Execution': {
    ja: '体系的な実行',
    vi: 'Triển khai bài bản',
  },
  'All Areas': {
    ja: 'すべて',
    vi: 'Tất cả',
  },
  'Project & Client': {
    ja: 'プロジェクト・顧客',
    vi: 'Dự án & khách hàng',
  },
  'Commercial & Ops': {
    ja: '商務・運営',
    vi: 'Thương mại & vận hành',
  },
  'Tech & AI': {
    ja: '技術・AI',
    vi: 'Công nghệ & AI',
  },
  'Select a track below to highlight relevant workstreams across SotaTek, AHT Tech, and Bytesoft.':
    {
      ja: '下の分野を選ぶと、SotaTek・AHT Tech・Bytesoftでの関連業務が強調表示されます。',
      vi: 'Chọn một mảng bên dưới để làm nổi bật công việc liên quan tại SotaTek, AHT Tech và Bytesoft.',
    },
  'NEM Game and HMNS are highlighted below as featured case studies, alongside DKatalis, Pokemon Website, TRAVL, Superteam Vietnam, and CertiK. Select any project to open its dedicated subpage.':
    {
      ja: 'NEM GameとHMNSを注目事例として紹介し、DKatalis、Pokemon Website、TRAVL、Superteam Vietnam、CertiKも掲載しています。各プロジェクトを選ぶと詳細ページが開きます。',
      vi: 'NEM Game và HMNS là hai case study tiêu biểu, bên cạnh DKatalis, Pokemon Website, TRAVL, Superteam Vietnam và CertiK. Chọn một dự án để mở trang chi tiết.',
    },
  'Open Project Page': {
    ja: '詳細を見る',
    vi: 'Xem chi tiết',
  },
  'Project Subpage': {
    ja: '詳細ページ',
    vi: 'Trang dự án',
  },
  'View →': {
    ja: '見る →',
    vi: 'Xem →',
  },
  'My academic training in Information Technology gives me a practical grasp of software concepts, system workflows, and technical terminology when working alongside engineers and product leads.':
    {
      ja: '情報技術を学んだことで、エンジニアやプロダクト責任者と働く際に、ソフトウェアの概念、システムの流れ、技術用語を実務的に理解できます。',
      vi: 'Chương trình đào tạo Công nghệ Thông tin giúp tôi nắm được khái niệm phần mềm, luồng hệ thống và thuật ngữ kỹ thuật khi làm việc cùng kỹ sư và trưởng nhóm sản phẩm.',
    },
  'Education • 2021 – 2025': {
    ja: '学歴 • 2021～2025年',
    vi: 'Học vấn • 2021 – 2025',
  },
  'Posts and Telecommunications Institute of Technology (PTIT)': {
    ja: 'ベトナム郵政通信技術学院（PTIT）',
    vi: 'Học viện Công nghệ Bưu chính Viễn thông (PTIT)',
  },
  'B.Eng. in Information Technology • GPA: 3.07 / 4.0': {
    ja: '情報技術工学士（B.Eng.） • GPA 3.07 / 4.0',
    vi: 'Kỹ sư Công nghệ Thông tin (B.Eng.) • GPA: 3.07 / 4.0',
  },
  'Built a structured foundation in software development, programming concepts, and technical problem-solving at PTIT, reinforced by foundational web and blockchain work at Bytesoft and internal AI knowledge tooling at SotaTek.':
    {
      ja: 'PTITでソフトウェア開発、プログラミングの概念、技術的な問題解決の基礎を体系的に習得し、Bytesoftでの基礎的なWeb・ブロックチェーン業務とSotaTekでの社内AIナレッジツールで強化しました。',
      vi: 'Xây dựng nền tảng bài bản về phát triển phần mềm, khái niệm lập trình và giải quyết vấn đề kỹ thuật tại PTIT, được củng cố qua công việc web và blockchain cơ bản tại Bytesoft và công cụ tri thức AI nội bộ tại SotaTek.',
    },
  'Software Fundamentals': {
    ja: 'ソフトウェアの基礎',
    vi: 'Nền tảng phần mềm',
  },
  'Web & Blockchain Exposure': {
    ja: 'Web・ブロックチェーン経験',
    vi: 'Tiếp cận Web & Blockchain',
  },
  'RAG & AI Workflows': {
    ja: 'RAG・AIワークフロー',
    vi: 'RAG & quy trình AI',
  },
  'Technical Scoping': {
    ja: '技術要件の整理',
    vi: 'Xác định phạm vi kỹ thuật',
  },
  'Practical Value': {
    ja: '実務上の強み',
    vi: 'Giá trị thực tế',
  },
  'Helps bridge commercial expectations and engineering realities without losing technical nuance.':
    {
      ja: '技術的なニュアンスを損なわずに、ビジネス側の期待と開発の現実をつなぎます。',
      vi: 'Giúp kết nối kỳ vọng thương mại với thực tế kỹ thuật mà không làm mất sắc thái chuyên môn.',
    },
  'Enables practical use of AI assistants and internal chatbots to speed up research and preparation.':
    {
      ja: 'AIアシスタントや社内チャットボットを実務で活用し、調査と準備を高速化できます。',
      vi: 'Ứng dụng trợ lý AI và chatbot nội bộ để đẩy nhanh nghiên cứu và chuẩn bị.',
    },
  'Enterprise Case References & Solution Familiarity': {
    ja: '企業事例と把握しているソリューション',
    vi: 'Case doanh nghiệp tham khảo & giải pháp đã tìm hiểu',
  },
  'Case studies and technology solutions navigated during client discovery and solution research at SotaTek.':
    {
      ja: 'SotaTekでの顧客ヒアリングとソリューション調査で扱った事例と技術。',
      vi: 'Các case study và giải pháp công nghệ đã tiếp cận khi tìm hiểu khách hàng và nghiên cứu giải pháp tại SotaTek.',
    },
  'Case References': {
    ja: '事例',
    vi: 'Case tham khảo',
  },
  'AI & Tech Solutions': {
    ja: 'AI・技術ソリューション',
    vi: 'Giải pháp AI & công nghệ',
  },
  'Note: These examples reflect solutions and case studies I became familiar with through organizational work rather than projects I independently built or owned.':
    {
      ja: '注：これらは所属組織の業務を通じて把握した事例であり、私が単独で開発・担当したプロジェクトではありません。',
      vi: 'Lưu ý: Đây là các giải pháp và case study tôi biết đến qua công việc tại công ty, không phải dự án do tôi tự xây dựng hay sở hữu.',
    },
  'Core Capabilities & Tools': {
    ja: '主なスキルとツール',
    vi: 'Năng lực cốt lõi & công cụ',
  },
  'Project coordination, cross-functional alignment, international client & account management, contract/proposal support, market & ICP research, AI workflow optimization.':
    {
      ja: 'プロジェクト調整、部門間連携、海外顧客・アカウント管理、契約・提案支援、市場・ICP調査、AIによる業務改善。',
      vi: 'Điều phối dự án, phối hợp liên phòng ban, quản lý khách hàng quốc tế, hỗ trợ hợp đồng/đề xuất, nghiên cứu thị trường & ICP, tối ưu quy trình bằng AI.',
    },
  Languages: {
    ja: '語学',
    vi: 'Ngôn ngữ',
  },
  English: {
    ja: '英語',
    vi: 'Tiếng Anh',
  },
  Japanese: {
    ja: '日本語',
    vi: 'Tiếng Nhật',
  },
  Korean: {
    ja: '韓国語',
    vi: 'Tiếng Hàn',
  },
  'Advanced — C1': {
    ja: '上級（C1）',
    vi: 'Nâng cao — C1',
  },
  'Upper Beginner': {
    ja: '初級（後半）',
    vi: 'Sơ cấp bậc cao',
  },
  Beginner: {
    ja: '初級',
    vi: 'Sơ cấp',
  },
  'Target Roles & Environments': {
    ja: '希望職種・環境',
    vi: 'Vị trí & môi trường mong muốn',
  },
  'Seeking international and Japanese companies for roles in Business Operations, Project Coordination, PMO, International Account Management, Client Success, and Implementation Coordination.':
    {
      ja: '外資系・日系企業で、事業運営、プロジェクト調整、PMO、海外アカウント管理、カスタマーサクセス、導入調整の職種を希望しています。',
      vi: 'Tìm kiếm cơ hội tại công ty quốc tế và Nhật Bản ở các vị trí Vận hành Kinh doanh, Điều phối Dự án, PMO, Quản lý Khách hàng Quốc tế, Client Success và Điều phối Triển khai.',
    },
  'English-Speaking & Global Teams': {
    ja: '英語を使うグローバルチーム',
    vi: 'Môi trường quốc tế dùng tiếng Anh',
  },
  'Hanoi, Vietnam': {
    ja: 'ベトナム・ハノイ',
    vi: 'Hà Nội, Việt Nam',
  },
  'Copy Email Address': {
    ja: 'メールアドレスをコピー',
    vi: 'Sao chép địa chỉ email',
  },
  Email: {
    ja: 'メール',
    vi: 'Email',
  },
  'Back to Top': {
    ja: 'ページ上部へ',
    vi: 'Về đầu trang',
  },
  'Copied {email} to clipboard': {
    ja: '{email} をコピーしました',
    vi: 'Đã sao chép {email}',
  },
  'Back to Projects': {
    ja: 'プロジェクト一覧へ',
    vi: 'Quay lại dự án',
  },
  'Previous Project': {
    ja: '前のプロジェクト',
    vi: 'Dự án trước',
  },
  'Next Project': {
    ja: '次のプロジェクト',
    vi: 'Dự án tiếp theo',
  },
  Role: {
    ja: '役割',
    vi: 'Vai trò',
  },
  'Market & Context': {
    ja: '市場・背景',
    vi: 'Thị trường & bối cảnh',
  },
  'Primary Focus': {
    ja: '主な注力点',
    vi: 'Trọng tâm chính',
  },
  'Overview & Context': {
    ja: '概要と背景',
    vi: 'Tổng quan & bối cảnh',
  },
  'Key Responsibilities & Execution': {
    ja: '主な担当業務',
    vi: 'Trách nhiệm & triển khai chính',
  },
  'Outcomes & Additional Notes': {
    ja: '成果と補足',
    vi: 'Kết quả & ghi chú thêm',
  },
  'Ready for Expansion': {
    ja: '追記予定',
    vi: 'Sẽ bổ sung',
  },
  'Detailed project metrics, deliverables, architecture notes, and additional updates can be added directly into this section as your project archive grows.':
    {
      ja: '詳細な指標、成果物、構成メモ、追加情報は、今後この欄に追記できます。',
      vi: 'Số liệu chi tiết, sản phẩm bàn giao, ghi chú kiến trúc và cập nhật khác có thể bổ sung vào mục này khi hồ sơ dự án phát triển.',
    },
  'Focus Areas': {
    ja: '注力分野',
    vi: 'Lĩnh vực trọng tâm',
  },
  'All Selected Projects': {
    ja: 'すべてのプロジェクト',
    vi: 'Tất cả dự án',
  },
  Viewing: {
    ja: '表示中',
    vi: 'Đang xem',
  },
  'AI & Game Development': {
    ja: 'AI・ゲーム開発',
    vi: 'Phát triển AI & Game',
  },
  'Project value: US$147K+': {
    ja: 'プロジェクト規模：147,000米ドル以上',
    vi: 'Giá trị dự án: 147K+ USD',
  },
  'Led end-to-end account management and commercial expansion for a Japanese AI and gaming project, coordinating client requirements, delivery priorities, payment follow-ups, and cross-functional execution while securing customer agreement for subsequent project phases.':
    {
      ja: '日本のAI・ゲームプロジェクトにおいて、アカウント管理から商務拡大までを一貫して主導。顧客要件、開発の優先順位、入金フォローアップ、部門横断の実行を調整し、後続フェーズに対する顧客の合意を獲得しました。',
      vi: 'Dẫn dắt toàn bộ quản lý tài khoản và mở rộng thương mại cho một dự án AI & game của khách hàng Nhật Bản, điều phối yêu cầu khách hàng, ưu tiên triển khai, theo dõi thanh toán và thực thi liên phòng ban, đồng thời đạt được sự đồng ý của khách hàng cho các giai đoạn tiếp theo.',
    },
  'Account Manager & Business Development': {
    ja: 'アカウントマネージャー兼事業開発',
    vi: 'Quản lý tài khoản & Phát triển kinh doanh',
  },
  'Japanese Client • Technology Services': {
    ja: '日本の顧客 • テクノロジーサービス',
    vi: 'Khách hàng Nhật Bản • Dịch vụ công nghệ',
  },
  'Account ownership, delivery coordination & upselling': {
    ja: 'アカウント責任、納品調整、アップセル',
    vi: 'Chịu trách nhiệm tài khoản, điều phối triển khai & upselling',
  },
  "Served as the primary point of contact for a Japanese client throughout the project lifecycle, taking responsibility for both account management and commercial development. My role extended beyond routine client communication: I worked to maintain alignment between the client's expectations and the development team's delivery capacity, while identifying opportunities to extend the engagement into subsequent phases.\n\nI acted as the bridge between the client and internal delivery teams, translating business expectations into actionable requirements, clarifying priorities, monitoring progress, and helping resolve issues before they affected the relationship or delivery plan. I also followed up on payment matters and commercial milestones to support continuity throughout the engagement.\n\nAs the relationship developed, I took on an active sales role by identifying and presenting proposals for additional phases of work. These proposals were accepted by the client, contributing to an overall project value exceeding US$147,000.":
    {
      ja: 'プロジェクト全体を通じて日本の顧客の主担当窓口を務め、アカウント管理と商務開発の両方に責任を持ちました。通常の顧客対応にとどまらず、顧客の期待と開発チームの対応力との整合を保ちながら、契約を後続フェーズへ拡大する機会を探りました。\n\n顧客と社内開発チームの橋渡し役として、ビジネス上の期待を実行可能な要件に落とし込み、優先順位を明確にし、進捗を管理し、関係や開発計画に影響する前に課題の解決を支援しました。入金や商務上のマイルストーンのフォローも行い、案件の継続性を支えました。\n\n関係が深まるにつれて、追加フェーズの提案を特定・提示する営業の役割も積極的に担いました。これらの提案は顧客に受け入れられ、プロジェクト全体の価値は147,000米ドルを超えました。',
      vi: 'Là đầu mối chính của khách hàng Nhật Bản trong suốt vòng đời dự án, tôi chịu trách nhiệm cả về quản lý tài khoản lẫn phát triển thương mại. Vai trò không dừng ở trao đổi thường xuyên với khách hàng: tôi giữ sự thống nhất giữa kỳ vọng của khách hàng và năng lực triển khai của đội phát triển, đồng thời tìm cơ hội mở rộng hợp tác sang các giai đoạn tiếp theo.\n\nTôi là cầu nối giữa khách hàng và các đội triển khai nội bộ: chuyển kỳ vọng kinh doanh thành yêu cầu có thể thực thi, làm rõ ưu tiên, theo dõi tiến độ và giúp xử lý vấn đề trước khi ảnh hưởng đến mối quan hệ hoặc kế hoạch triển khai. Tôi cũng theo dõi các khoản thanh toán và cột mốc thương mại để giữ sự liên tục của dự án.\n\nKhi quan hệ phát triển, tôi chủ động đảm nhận vai trò bán hàng bằng cách xác định và trình bày đề xuất cho các giai đoạn bổ sung. Khách hàng đã chấp thuận các đề xuất này, nâng tổng giá trị dự án vượt 147.000 USD.',
    },
  'Contributed to an engagement with a total project value exceeding US$147,000. Successfully maintained the client relationship from project initiation through subsequent phases, with responsibility spanning account management, delivery coordination, commercial follow-up, and upselling.\n\nThe engagement strengthened my ability to manage international technology accounts, align business and technical stakeholders, protect delivery relationships, and develop existing customers into longer-term commercial opportunities.':
    {
      ja: '総額147,000米ドルを超える案件に貢献。プロジェクトの立ち上げから後続フェーズまで顧客との関係を良好に維持し、アカウント管理、納品調整、商務フォローアップ、アップセルまで責任を担いました。\n\nこの案件を通じて、海外のテクノロジー案件を管理し、ビジネス側と技術側の関係者を調整し、納品に関わる関係を守り、既存顧客をより長期的な商機へ育てる力を高めました。',
      vi: 'Đóng góp vào một dự án có tổng giá trị vượt 147.000 USD. Duy trì thành công quan hệ với khách hàng từ khi khởi động đến các giai đoạn tiếp theo, chịu trách nhiệm xuyên suốt về quản lý tài khoản, điều phối triển khai, theo dõi thương mại và upselling.\n\nDự án giúp tôi nâng cao khả năng quản lý tài khoản công nghệ quốc tế, thống nhất các bên kinh doanh và kỹ thuật, bảo vệ quan hệ triển khai và phát triển khách hàng hiện có thành cơ hội thương mại dài hạn hơn.',
    },
  'Owned day-to-day account communication and served as the primary coordination point between the Japanese client and internal development teams.':
    {
      ja: '日本の顧客との日常的なやり取りを担い、顧客と社内開発チームの主要な調整窓口を務めた。',
      vi: 'Phụ trách trao đổi hằng ngày về tài khoản và là đầu mối điều phối chính giữa khách hàng Nhật Bản và các đội phát triển nội bộ.',
    },
  'Facilitated requirement-gathering sessions to understand business objectives, clarify feature expectations, and establish implementation priorities.':
    {
      ja: '要件ヒアリングの場を設け、事業目標の把握、機能への期待の明確化、実装の優先順位づけを行った。',
      vi: 'Tổ chức các buổi thu thập yêu cầu để hiểu mục tiêu kinh doanh, làm rõ kỳ vọng về tính năng và xác lập ưu tiên triển khai.',
    },
  'Translated client feedback and changing requests into clear discussions with developers, helping both sides reach practical agreements on scope, priorities, and delivery expectations.':
    {
      ja: '顧客からのフィードバックや要望の変更を開発者との明確な議論に置き換え、スコープ・優先順位・納品への期待について双方が現実的に合意できるよう支援した。',
      vi: 'Chuyển phản hồi và các thay đổi yêu cầu của khách hàng thành những trao đổi rõ ràng với lập trình viên, giúp hai bên đạt thỏa thuận thực tế về phạm vi, ưu tiên và kỳ vọng bàn giao.',
    },
  'Monitored project progress, coordinated follow-ups, and escalated delivery concerns to maintain alignment with agreed milestones.':
    {
      ja: 'プロジェクトの進捗を管理し、フォローアップを調整し、納品上の懸念をエスカレーションして合意済みのマイルストーンとの整合を保った。',
      vi: 'Theo dõi tiến độ dự án, điều phối việc theo sát và báo cáo lên cấp trên các vấn đề triển khai để giữ đúng các cột mốc đã thống nhất.',
    },
  "Balanced client expectations with the development team's technical assessment and capacity, helping manage scope discussions and avoid misalignment.":
    {
      ja: '顧客の期待と開発チームの技術的な見立て・対応力のバランスをとり、スコープに関する議論を管理して認識のずれを防いだ。',
      vi: 'Cân bằng kỳ vọng của khách hàng với đánh giá kỹ thuật và năng lực của đội phát triển, giúp quản lý các trao đổi về phạm vi và tránh lệch kỳ vọng.',
    },
  'Followed up on commercial and payment matters to support timely payments and maintain the financial continuity of the engagement.':
    {
      ja: '商務・入金に関する事項をフォローし、適時の入金と案件の財務面での継続性を支えた。',
      vi: 'Theo dõi các vấn đề thương mại và thanh toán để đảm bảo thanh toán đúng hạn và duy trì sự liên tục về tài chính của dự án.',
    },
  'Maintained client satisfaction through consistent communication, expectation management, and proactive handling of issues throughout the project.':
    {
      ja: '一貫したコミュニケーション、期待値の管理、課題への先回りした対応により、プロジェクト全体を通じて顧客満足を維持した。',
      vi: 'Giữ sự hài lòng của khách hàng nhờ giao tiếp nhất quán, quản lý kỳ vọng và chủ động xử lý vấn đề trong suốt dự án.',
    },
  "Identified opportunities for subsequent project phases and actively participated in upselling by presenting additional proposals aligned with the client's evolving needs.":
    {
      ja: '後続フェーズの機会を見出し、顧客のニーズの変化に合わせた追加提案を提示してアップセルに積極的に取り組んだ。',
      vi: 'Nhận diện cơ hội cho các giai đoạn tiếp theo và chủ động upsell bằng các đề xuất bổ sung phù hợp với nhu cầu đang thay đổi của khách hàng.',
    },
  'Secured client agreement on proposals for further phases, expanding the engagement beyond the initial scope.':
    {
      ja: '後続フェーズの提案について顧客の合意を獲得し、当初のスコープを超えて契約を拡大した。',
      vi: 'Đạt được sự đồng ý của khách hàng với các đề xuất cho giai đoạn tiếp theo, mở rộng hợp tác vượt ngoài phạm vi ban đầu.',
    },
  'Business Development': {
    ja: '事業開発',
    vi: 'Phát triển kinh doanh',
  },
  Upselling: {
    ja: 'アップセル',
    vi: 'Upselling',
  },
  'Japanese Client': {
    ja: '日本の顧客',
    vi: 'Khách hàng Nhật Bản',
  },
  'Requirement Gathering': {
    ja: '要件ヒアリング',
    vi: 'Thu thập yêu cầu',
  },
  'Payment Follow-up': {
    ja: '入金フォロー',
    vi: 'Theo dõi thanh toán',
  },
  'Client Relationship': {
    ja: '顧客関係',
    vi: 'Quan hệ khách hàng',
  },
  'Fragrance Brand': {
    ja: '香水ブランド',
    vi: 'Thương hiệu nước hoa',
  },
  'Digital Marketing & Consumer Brands': {
    ja: 'デジタルマーケティング・消費財ブランド',
    vi: 'Digital Marketing & Thương hiệu tiêu dùng',
  },
  '3-month pilot • Approx. US$10K': {
    ja: '3か月のパイロット • 約10,000米ドル',
    vi: 'Thí điểm 3 tháng • khoảng 10K USD',
  },
  'Sourced and developed an Indonesian fragrance-brand opportunity, led commercial discussions, negotiated cross-border contractual terms, coordinated tax documentation, and facilitated a three-month KOL/KOC and social media marketing pilot.':
    {
      ja: 'インドネシアの香水ブランドとの商機を自ら開拓し、商務協議を主導。国際契約条件を交渉し、税務書類を調整して、3か月のKOL/KOC・SNSマーケティングのパイロットを実現しました。',
      vi: 'Tự tìm kiếm và phát triển cơ hội với một thương hiệu nước hoa Indonesia, dẫn dắt trao đổi thương mại, đàm phán điều khoản hợp đồng xuyên biên giới, điều phối hồ sơ thuế và thúc đẩy dự án thí điểm marketing KOL/KOC và mạng xã hội kéo dài ba tháng.',
    },
  'Business Development & Commercial Lead': {
    ja: '事業開発・商務リード',
    vi: 'Phát triển kinh doanh & Phụ trách thương mại',
  },
  'Indonesian Brand • SotaMedia': {
    ja: 'インドネシアのブランド • SotaMedia',
    vi: 'Thương hiệu Indonesia • SotaMedia',
  },
  'Full-cycle sales, contract negotiation & cross-border coordination': {
    ja: '一貫した営業、契約交渉、国際調整',
    vi: 'Bán hàng trọn chu trình, đàm phán hợp đồng & điều phối xuyên biên giới',
  },
  "Identified and developed an international business opportunity for SotaMedia with an Indonesian fragrance brand seeking to strengthen its digital presence through influencer-led marketing and social media activities.\n\nI managed the opportunity from initial outreach and discovery through commercial discussions, agreement preparation, negotiation, and post-signing coordination. I worked closely with the client to understand its marketing objectives and expectations, while coordinating internally to shape a suitable pilot engagement.\n\nBeyond commercial discussions, I took an active role in reviewing and negotiating contractual provisions. The engagement involved cross-border considerations, including governing law, dispute resolution, liability, confidentiality, intellectual property, personal data protection, and Indonesian withholding tax documentation.\n\nI also maintained relationship continuity despite several changes in the client's primary points of contact, keeping discussions moving and maintaining access to senior stakeholders.":
    {
      ja: 'インフルエンサー主導のマーケティングとSNS活動でデジタルでの存在感を高めたいインドネシアの香水ブランドとの国際的なビジネス機会を、SotaMediaのために発掘・開発しました。\n\n最初のアウトリーチとヒアリングから、商務協議、契約書の準備、交渉、締結後の調整まで案件を一貫して管理しました。顧客のマーケティング目標と期待を理解するために密に連携しつつ、社内で適切なパイロット案件の形を調整しました。\n\n商務協議にとどまらず、契約条項の確認と交渉にも積極的に関わりました。準拠法、紛争解決、責任、秘密保持、知的財産、個人データ保護、インドネシアの源泉税書類など、国際取引ならではの論点を扱いました。\n\n顧客側の主担当者が何度か交代する中でも関係の継続性を保ち、協議を前に進め、経営層へのアクセスを維持しました。',
      vi: 'Tìm kiếm và phát triển cơ hội kinh doanh quốc tế cho SotaMedia với một thương hiệu nước hoa Indonesia muốn tăng sự hiện diện số thông qua marketing do influencer dẫn dắt và các hoạt động mạng xã hội.\n\nQuản lý cơ hội từ khâu tiếp cận và khám phá nhu cầu ban đầu, qua trao đổi thương mại, soạn thảo hợp đồng, đàm phán đến điều phối sau ký. Tôi làm việc chặt chẽ với khách hàng để hiểu mục tiêu và kỳ vọng marketing, đồng thời phối hợp nội bộ để xây dựng một gói thí điểm phù hợp.\n\nNgoài trao đổi thương mại, tôi chủ động rà soát và đàm phán các điều khoản hợp đồng. Dự án có nhiều vấn đề xuyên biên giới như luật điều chỉnh, giải quyết tranh chấp, trách nhiệm pháp lý, bảo mật, sở hữu trí tuệ, bảo vệ dữ liệu cá nhân và hồ sơ thuế khấu trừ của Indonesia.\n\nTôi cũng giữ sự liên tục của mối quan hệ dù đầu mối chính phía khách hàng thay đổi nhiều lần, duy trì tiến độ trao đổi và quyền tiếp cận lãnh đạo cấp cao.',
    },
  'Successfully progressed the opportunity to signed commercial agreements, including an MOU and project agreement, for a three-month pilot valued at approximately US$10,000.\n\nThe engagement demonstrated my ability to manage a cross-border sales process beyond lead generation: from client discovery and proposal coordination to contract negotiation, tax-documentation follow-up, stakeholder management, and preparation for project execution.\n\nThe relationship also created a foundation for potential follow-on discussions across marketing and technology services.':
    {
      ja: '商談を前進させ、MOUとプロジェクト契約を含む商務契約を締結。約10,000米ドル相当の3か月のパイロットを実現しました。\n\nこの案件を通じ、リード獲得にとどまらない国際営業プロセス（顧客ヒアリング、提案調整、契約交渉、税務書類のフォロー、関係者管理、プロジェクト開始の準備）を管理できることを示しました。\n\nこの関係は、マーケティングとテクノロジーサービスにわたる今後の協議の土台にもなりました。',
      vi: 'Đưa cơ hội đến khi ký kết thành công các thỏa thuận thương mại, gồm MOU và hợp đồng dự án, cho dự án thí điểm ba tháng trị giá khoảng 10.000 USD.\n\nDự án cho thấy khả năng quản lý quy trình bán hàng xuyên biên giới vượt ngoài tạo lead: từ khám phá nhu cầu và điều phối đề xuất đến đàm phán hợp đồng, theo dõi hồ sơ thuế, quản lý các bên liên quan và chuẩn bị triển khai.\n\nMối quan hệ này cũng tạo nền tảng cho các trao đổi tiếp theo về dịch vụ marketing và công nghệ.',
    },
  'Identified and initiated the business opportunity, then managed the client relationship through discovery, commercial alignment, and agreement signing.':
    {
      ja: '商機を自ら特定して開始し、ヒアリング、商務面の調整、契約締結まで顧客関係を管理した。',
      vi: 'Tự xác định và khởi xướng cơ hội, sau đó quản lý quan hệ khách hàng qua các bước khám phá nhu cầu, thống nhất thương mại và ký hợp đồng.',
    },
  "Conducted discussions to understand the brand's marketing objectives and translate them into a proposed KOL/KOC and social media marketing pilot.":
    {
      ja: 'ブランドのマーケティング目標を把握するための協議を行い、KOL/KOCとSNSマーケティングのパイロット案に落とし込んだ。',
      vi: 'Trao đổi để hiểu mục tiêu marketing của thương hiệu và chuyển thành đề xuất thí điểm marketing KOL/KOC và mạng xã hội.',
    },
  'Coordinated with SotaMedia to align campaign expectations, service scope, commercial terms, and the proposed three-month engagement.':
    {
      ja: 'SotaMediaと連携し、キャンペーンへの期待、サービス範囲、商務条件、3か月の提案内容を調整した。',
      vi: 'Phối hợp với SotaMedia để thống nhất kỳ vọng chiến dịch, phạm vi dịch vụ, điều khoản thương mại và đề xuất hợp tác ba tháng.',
    },
  'Led commercial and contractual discussions covering Singapore governing law, SIAC arbitration, limitation of liability, non-disclosure obligations, intellectual property, and personal data protection.':
    {
      ja: 'シンガポール準拠法、SIAC仲裁、責任制限、秘密保持義務、知的財産、個人データ保護にわたる商務・契約協議を主導した。',
      vi: 'Dẫn dắt trao đổi thương mại và hợp đồng về luật điều chỉnh Singapore, trọng tài SIAC, giới hạn trách nhiệm, nghĩa vụ bảo mật, sở hữu trí tuệ và bảo vệ dữ liệu cá nhân.',
    },
  "Coordinated internal and external reviews of contractual revisions to address the client's concerns and move the agreement toward execution.":
    {
      ja: '顧客の懸念に対応するため、契約修正案の社内外レビューを調整し、契約締結に向けて前進させた。',
      vi: 'Điều phối việc rà soát nội bộ và bên ngoài các chỉnh sửa hợp đồng để giải quyết mối quan ngại của khách hàng và thúc đẩy ký kết.',
    },
  "Worked through cross-border tax documentation requirements, including the Certificate of Residence (COR), in response to the client's concerns regarding Indonesian withholding tax.":
    {
      ja: 'インドネシアの源泉税に関する顧客の懸念を受け、居住者証明書（COR）を含む国際税務書類の要件に対応した。',
      vi: 'Xử lý các yêu cầu hồ sơ thuế xuyên biên giới, gồm Giấy chứng nhận cư trú (COR), nhằm giải đáp mối quan ngại của khách hàng về thuế khấu trừ Indonesia.',
    },
  'Coordinated adjustments to the project kickoff timeline to accommodate the required documentation and administrative process.':
    {
      ja: '必要な書類や事務手続きに合わせて、プロジェクト開始時期の調整を取りまとめた。',
      vi: 'Điều phối việc điều chỉnh thời gian khởi động dự án để phù hợp với hồ sơ và thủ tục hành chính cần thiết.',
    },
  "Maintained communication and relationship continuity through three changes of the client's primary point of contact.":
    {
      ja: '顧客側の主担当者が3回交代する間も、連絡と関係の継続性を維持した。',
      vi: 'Duy trì liên lạc và tính liên tục của quan hệ qua ba lần thay đổi đầu mối chính của khách hàng.',
    },
  "Built and maintained relationships with senior client stakeholders, including discussions involving the company's CEO.":
    {
      ja: 'CEOとの協議を含め、顧客の経営層との関係を構築・維持した。',
      vi: 'Xây dựng và duy trì quan hệ với lãnh đạo cấp cao của khách hàng, gồm các cuộc trao đổi với CEO của công ty.',
    },
  'Explored potential follow-on opportunities involving additional marketing activities and technology services.':
    {
      ja: '追加のマーケティング活動やテクノロジーサービスなど、後続案件の可能性を探った。',
      vi: 'Tìm hiểu các cơ hội tiếp theo liên quan đến hoạt động marketing bổ sung và dịch vụ công nghệ.',
    },
  'Full-cycle Sales': {
    ja: '一貫営業',
    vi: 'Bán hàng trọn chu trình',
  },
  'Indonesian Market': {
    ja: 'インドネシア市場',
    vi: 'Thị trường Indonesia',
  },
  'KOL & KOC Marketing': {
    ja: 'KOL・KOCマーケティング',
    vi: 'Marketing KOL & KOC',
  },
  'Singapore Law': {
    ja: 'シンガポール法',
    vi: 'Luật Singapore',
  },
  'Cross-border Tax': {
    ja: '国際税務',
    vi: 'Thuế xuyên biên giới',
  },
  'COR Documentation': {
    ja: 'COR書類',
    vi: 'Hồ sơ COR',
  },
  'Fintech Company': {
    ja: 'フィンテック企業',
    vi: 'Công ty Fintech',
  },
  'Fintech & Financial Technology': {
    ja: 'フィンテック・金融テクノロジー',
    vi: 'Fintech & Công nghệ tài chính',
  },
  'Strategic opportunity development': {
    ja: '戦略的商機の開発',
    vi: 'Phát triển cơ hội chiến lược',
  },
  'Independently identified and developed a strategic fintech opportunity, engaged senior stakeholders through to CEO-level discussions, uncovered three technology needs, and coordinated candidate sourcing and technical screening for a highly demanding engineering requirement.':
    {
      ja: '戦略的なフィンテックの商機を自ら特定・開発し、CEOレベルまで経営層と協議。3つの技術ニーズを引き出し、要求水準の高いエンジニア採用要件に対する候補者の発掘と技術スクリーニングを調整しました。',
      vi: 'Tự xác định và phát triển một cơ hội fintech chiến lược, làm việc với lãnh đạo cấp cao đến cấp CEO, khai thác ba nhu cầu công nghệ và điều phối tìm kiếm ứng viên cùng sàng lọc kỹ thuật cho một yêu cầu kỹ sư rất khắt khe.',
    },
  'Business Development & Account Development': {
    ja: '事業開発・アカウント開発',
    vi: 'Phát triển kinh doanh & Phát triển tài khoản',
  },
  'Indonesian Fintech • Banking Technology': {
    ja: 'インドネシアのフィンテック • 銀行テクノロジー',
    vi: 'Fintech Indonesia • Công nghệ ngân hàng',
  },
  'Executive discovery, solution exploration & talent sourcing': {
    ja: '経営層へのヒアリング、ソリューション探索、人材発掘',
    vi: 'Khám phá nhu cầu cấp lãnh đạo, tìm hiểu giải pháp & tìm kiếm nhân sự',
  },
  "Independently researched and identified a potential fintech client, initiated contact with a senior stakeholder, and developed the relationship into a direct discussion with the company's CEO.\n\nDuring the discovery process, I focused on understanding the company's business direction, technical challenges, and potential areas for collaboration rather than simply presenting a generic service offering. Through these discussions, I uncovered three distinct needs: software engineering talent, AI-powered fraud and risk detection, and credit scoring approaches informed by money-laundering-related data.\n\nI translated these findings into potential engagement areas and coordinated internal follow-up to assess where our capabilities could provide value. The engineering requirement progressed into candidate sourcing and screening, while the two AI-related needs required further solution discovery and capability alignment.":
    {
      ja: 'フィンテック企業の見込み客を自ら調査・特定し、責任者に連絡を取り、同社のCEOとの直接協議にまで関係を発展させました。\n\nヒアリングでは、汎用的なサービスを紹介するのではなく、同社の事業の方向性、技術的課題、協業の余地の理解に注力しました。その結果、ソフトウェアエンジニアの人材、AIによる不正・リスク検知、マネーロンダリング関連データを踏まえたクレジットスコアリングという3つの異なるニーズを引き出しました。\n\nこれらの発見を協業の可能性として整理し、自社の強みが価値を提供できる領域を評価するため社内のフォローアップを調整しました。エンジニア要件は候補者の発掘とスクリーニングへ進み、2つのAI関連ニーズはさらなるソリューション検討と対応力のすり合わせが必要な段階です。',
      vi: 'Tự nghiên cứu và xác định một khách hàng fintech tiềm năng, liên hệ với một lãnh đạo cấp cao và phát triển mối quan hệ thành cuộc trao đổi trực tiếp với CEO của công ty.\n\nTrong quá trình khám phá nhu cầu, tôi tập trung tìm hiểu định hướng kinh doanh, thách thức kỹ thuật và các hướng hợp tác thay vì chỉ giới thiệu dịch vụ chung chung. Từ đó tôi khai thác được ba nhu cầu riêng biệt: nhân sự kỹ sư phần mềm, phát hiện gian lận và rủi ro bằng AI, và phương pháp chấm điểm tín dụng dựa trên dữ liệu liên quan đến rửa tiền.\n\nTôi chuyển các phát hiện này thành những hướng hợp tác tiềm năng và điều phối nội bộ để đánh giá năng lực của công ty có thể tạo giá trị ở đâu. Nhu cầu kỹ sư đã tiến tới tìm kiếm và sàng lọc ứng viên, còn hai nhu cầu liên quan đến AI cần tiếp tục tìm hiểu giải pháp và đối chiếu năng lực.',
    },
  "Established a direct business relationship with senior decision-makers and uncovered three concrete technology needs, turning an initially sourced lead into a qualified strategic opportunity.\n\nThe engineering workstream progressed to candidate submissions, technical interviews, and coding assessments. Although no candidate had passed the client's requirements at the time of this portfolio update, sourcing and engagement remained ongoing.\n\nThe AI fraud/risk detection and money-laundering-informed credit-scoring opportunities had been identified and discussed, but had not yet reached a mutually agreed solution. These workstreams therefore remained under exploration rather than being presented as completed engagements.":
    {
      ja: '意思決定層との直接的なビジネス関係を築き、3つの具体的な技術ニーズを引き出して、最初はリードだった案件を有望な戦略的商機へと発展させました。\n\nエンジニア関連の取り組みは、候補者の提出、技術面接、コーディング試験まで進みました。このポートフォリオの更新時点では、顧客の要件を満たした候補者はまだいませんが、人材発掘とやり取りは継続中です。\n\nAIによる不正・リスク検知と、マネーロンダリング関連データを踏まえたクレジットスコアリングの商機は、特定と協議までは進みましたが、双方が合意したソリューションにはまだ至っていません。そのため、これらは完了した案件としてではなく、検討中の取り組みとして位置づけています。',
      vi: 'Thiết lập quan hệ kinh doanh trực tiếp với những người ra quyết định cấp cao và khai thác ba nhu cầu công nghệ cụ thể, biến một lead ban đầu thành cơ hội chiến lược đã được thẩm định.\n\nMảng kỹ sư đã đi đến nộp ứng viên, phỏng vấn kỹ thuật và bài kiểm tra lập trình. Tại thời điểm cập nhật portfolio này chưa có ứng viên nào đạt yêu cầu của khách hàng, nhưng việc tìm kiếm và trao đổi vẫn đang tiếp tục.\n\nHai cơ hội phát hiện gian lận/rủi ro bằng AI và chấm điểm tín dụng dựa trên dữ liệu liên quan đến rửa tiền đã được xác định và trao đổi, nhưng chưa đạt được giải pháp thống nhất giữa hai bên. Vì vậy các mảng này vẫn đang ở giai đoạn tìm hiểu, không được trình bày như những dự án đã hoàn tất.',
    },
  'Independently identified the target company through market research and initiated contact with a senior stakeholder.':
    {
      ja: '市場調査により対象企業を自ら特定し、責任者に連絡を取った。',
      vi: 'Tự xác định công ty mục tiêu qua nghiên cứu thị trường và liên hệ với một lãnh đạo cấp cao.',
    },
  "Developed the initial connection into direct business discussions with the company's CEO.":
    {
      ja: '最初のつながりを、同社のCEOとの直接のビジネス協議へ発展させた。',
      vi: 'Phát triển mối liên hệ ban đầu thành các cuộc trao đổi kinh doanh trực tiếp với CEO của công ty.',
    },
  "Led discovery conversations to understand the company's business model, operational challenges, technical priorities, and expectations from an external technology partner.":
    {
      ja: '同社のビジネスモデル、運営上の課題、技術的な優先事項、外部の技術パートナーへの期待を理解するヒアリングを主導した。',
      vi: 'Dẫn dắt các cuộc trao đổi khám phá để hiểu mô hình kinh doanh, thách thức vận hành, ưu tiên kỹ thuật và kỳ vọng của công ty đối với một đối tác công nghệ bên ngoài.',
    },
  'Identified and structured three potential collaboration areas: software engineering resources, AI-based fraud and risk detection, and credit scoring using money-laundering-related data.':
    {
      ja: '3つの協業分野（ソフトウェアエンジニアのリソース、AIによる不正・リスク検知、マネーロンダリング関連データを用いたクレジットスコアリング）を特定し、整理した。',
      vi: 'Xác định và cấu trúc ba hướng hợp tác tiềm năng: nguồn lực kỹ sư phần mềm, phát hiện gian lận và rủi ro bằng AI, và chấm điểm tín dụng dựa trên dữ liệu liên quan đến rửa tiền.',
    },
  'Converted the discovery findings into actionable opportunity areas for internal assessment and follow-up.':
    {
      ja: 'ヒアリングの結果を、社内で評価・フォローできる具体的な商機の領域へ変換した。',
      vi: 'Chuyển kết quả khám phá thành các nhóm cơ hội cụ thể để đánh giá và theo dõi nội bộ.',
    },
  "Coordinated the engineering recruitment requirement with internal teams, translating the client's expectations into candidate profiles and screening criteria.":
    {
      ja: 'エンジニア採用要件を社内チームと調整し、顧客の期待を候補者プロファイルとスクリーニング基準へ落とし込んだ。',
      vi: 'Điều phối yêu cầu tuyển dụng kỹ sư với các đội nội bộ, chuyển kỳ vọng của khách hàng thành hồ sơ ứng viên và tiêu chí sàng lọc.',
    },
  'Organized candidate sourcing and CV submissions for client review, then coordinated subsequent screening stages.':
    {
      ja: '候補者の発掘と顧客レビュー向けのCV提出を取りまとめ、その後の選考段階を調整した。',
      vi: 'Tổ chức tìm kiếm ứng viên và gửi CV để khách hàng xem xét, sau đó điều phối các vòng sàng lọc tiếp theo.',
    },
  'Facilitated the interview process, including technical interviews and coding assessments conducted directly by the client.':
    {
      ja: '顧客が直接実施する技術面接やコーディング試験を含む面接プロセスを円滑に進めた。',
      vi: 'Hỗ trợ quy trình phỏng vấn, gồm phỏng vấn kỹ thuật và bài kiểm tra lập trình do chính khách hàng thực hiện.',
    },
  "Maintained communication and follow-up throughout a demanding selection process in which several candidates progressed to later stages but did not meet the client's exceptionally high technical bar.":
    {
      ja: '複数の候補者が後半の選考まで進んだものの、顧客の非常に高い技術基準には届かなかった厳しい選考の間も、連絡とフォローアップを続けた。',
      vi: 'Duy trì liên lạc và theo dõi trong suốt quá trình tuyển chọn khắt khe, khi nhiều ứng viên vào được các vòng sau nhưng chưa đạt mức yêu cầu kỹ thuật rất cao của khách hàng.',
    },
  'Continued talent sourcing for the engineering requirement while exploring potential approaches for the two AI-related opportunities with internal technical stakeholders.':
    {
      ja: 'エンジニア要件の人材発掘を継続しつつ、2つのAI関連の商機について社内の技術担当者と進め方を検討した。',
      vi: 'Tiếp tục tìm kiếm nhân sự cho yêu cầu kỹ sư, đồng thời cùng các bên kỹ thuật nội bộ tìm hướng tiếp cận cho hai cơ hội liên quan đến AI.',
    },
  'Executive Engagement': {
    ja: '経営層との関係構築',
    vi: 'Làm việc với lãnh đạo cấp cao',
  },
  'CEO-level Discovery': {
    ja: 'CEOレベルのヒアリング',
    vi: 'Khám phá nhu cầu cấp CEO',
  },
  'Lead Generation': {
    ja: 'リード獲得',
    vi: 'Tạo lead',
  },
  'IT Staffing': {
    ja: 'ITエンジニア人材',
    vi: 'Nhân sự IT',
  },
  'Candidate Sourcing': {
    ja: '候補者発掘',
    vi: 'Tìm kiếm ứng viên',
  },
  'Technical Screening': {
    ja: '技術スクリーニング',
    vi: 'Sàng lọc kỹ thuật',
  },
  'Fraud Detection': {
    ja: '不正検知',
    vi: 'Phát hiện gian lận',
  },
  'Risk Detection': {
    ja: 'リスク検知',
    vi: 'Phát hiện rủi ro',
  },
  'Credit Scoring': {
    ja: 'クレジットスコアリング',
    vi: 'Chấm điểm tín dụng',
  },
  'TCG Data & Portfolio Platform': {
    ja: 'TCGデータ・ポートフォリオプラットフォーム',
    vi: 'Nền tảng dữ liệu & portfolio TCG',
  },
  'Consumer Platforms & Data Analytics': {
    ja: 'コンシューマー向けプラットフォーム・データ分析',
    vi: 'Nền tảng người dùng & phân tích dữ liệu',
  },
  'PoC, MVP & full-scope proposals': {
    ja: 'PoC・MVP・フルスコープの提案',
    vi: 'Đề xuất PoC, MVP & toàn phạm vi',
  },
  'Sourced and developed a US-based product opportunity for a market-data and collectibles portfolio platform, coordinated product discovery and technical discussions, and managed proposal iterations from proof of concept to MVP and full scope.':
    {
      ja: '米国のマーケットデータ・コレクション管理プラットフォームの商機を自ら開拓し、プロダクトのヒアリングと技術協議を調整。PoCからMVP、フルスコープまでの提案の改訂を管理しました。',
      vi: 'Tự tìm kiếm và phát triển cơ hội sản phẩm tại Mỹ cho một nền tảng dữ liệu thị trường và quản lý danh mục sưu tầm, điều phối khám phá sản phẩm và trao đổi kỹ thuật, đồng thời quản lý các vòng chỉnh sửa đề xuất từ proof of concept đến MVP và toàn phạm vi.',
    },
  'Business Development & Client Coordination': {
    ja: '事業開発・顧客調整',
    vi: 'Phát triển kinh doanh & Điều phối khách hàng',
  },
  'US Entrepreneur • Collectible Card Market': {
    ja: '米国の起業家 • コレクタブルカード市場',
    vi: 'Doanh nhân Mỹ • Thị trường thẻ sưu tầm',
  },
  'Product discovery, solution scoping & proposal coordination': {
    ja: 'プロダクトのヒアリング、ソリューションの範囲設定、提案調整',
    vi: 'Khám phá sản phẩm, xác định phạm vi giải pháp & điều phối đề xuất',
  },
  "Identified a US-based entrepreneur seeking to build a data-driven platform for trading card game (TCG) collectors. The initial concept focused on bringing stock-market-style market intelligence to collectibles, allowing users to monitor card prices, analyze market movements, and track the value of their personal collections.\n\nI led the initial client discussions to clarify the product vision, target users, core functionality, and phased development priorities. An important part of the discovery process was distinguishing the platform's initial data and portfolio-management scope from a conventional buying-and-selling marketplace. The initial product direction centered on pricing intelligence, market analytics, and collection management rather than direct transactions.\n\nI coordinated between the client and internal development stakeholders, turning a broad product concept into structured requirements and supporting the preparation of proposals at different levels of investment and delivery scope. This included discussions around a proof of concept, a minimum viable product, and the broader full-scope product vision.":
    {
      ja: 'トレーディングカードゲーム（TCG）のコレクター向けに、データドリブンなプラットフォームを構築したい米国の起業家を発掘しました。当初の構想は、株式市場のような市場インテリジェンスをコレクタブルにもたらし、カード価格の監視、市場動向の分析、個人コレクションの価値の追跡を可能にするものでした。\n\n最初の顧客協議を主導し、プロダクトのビジョン、ターゲットユーザー、コア機能、段階的な開発の優先順位を明確にしました。ヒアリングで重要だったのは、プラットフォーム初期のデータ・ポートフォリオ管理の範囲を、一般的な売買マーケットプレイスと切り分けることでした。当初のプロダクトの方向性は、直接取引ではなく、価格インテリジェンス、市場分析、コレクション管理に置かれていました。\n\n顧客と社内の開発関係者の間を調整し、幅広いプロダクト構想を構造化された要件へ落とし込むとともに、投資規模と納品範囲の異なる提案の作成を支援しました。これには、プルーフ・オブ・コンセプト、MVP、そしてより広いフルスコープのプロダクトビジョンに関する協議が含まれます。',
      vi: 'Tìm thấy một doanh nhân tại Mỹ muốn xây dựng nền tảng dựa trên dữ liệu cho người sưu tầm thẻ trò chơi (TCG). Ý tưởng ban đầu là đưa thông tin thị trường kiểu chứng khoán vào đồ sưu tầm, cho phép người dùng theo dõi giá thẻ, phân tích biến động thị trường và theo dõi giá trị bộ sưu tập cá nhân.\n\nTôi dẫn dắt các cuộc trao đổi đầu tiên với khách hàng để làm rõ tầm nhìn sản phẩm, người dùng mục tiêu, chức năng cốt lõi và ưu tiên phát triển theo giai đoạn. Một phần quan trọng của quá trình khám phá là phân biệt phạm vi dữ liệu và quản lý portfolio ban đầu của nền tảng với một sàn mua bán thông thường. Định hướng sản phẩm ban đầu xoay quanh thông tin giá, phân tích thị trường và quản lý bộ sưu tập chứ không phải giao dịch trực tiếp.\n\nTôi điều phối giữa khách hàng và các bên phát triển nội bộ, chuyển một ý tưởng sản phẩm rộng thành các yêu cầu có cấu trúc và hỗ trợ chuẩn bị đề xuất ở nhiều mức đầu tư và phạm vi triển khai khác nhau, gồm các trao đổi về proof of concept, sản phẩm khả dụng tối thiểu (MVP) và tầm nhìn sản phẩm toàn phạm vi.',
    },
  "Developed the initial lead into a substantial product opportunity with a clarified product direction and multiple rounds of proposal development. The opportunity progressed through discussions and review of PoC, MVP, and full-scope approaches.\n\nThe next step was placed on hold due to the client's budget constraints. Although development had not proceeded into execution, the work demonstrated my ability to manage complex product discovery, coordinate technical presales, structure phased proposals, and maintain alignment between an international client and an engineering team.":
    {
      ja: '最初のリードを、プロダクトの方向性が明確になり、複数回の提案検討を経た大型の商機へと発展させました。商談は、PoC、MVP、フルスコープの各案の協議とレビューまで進みました。\n\n次のステップは、顧客の予算上の制約により保留となっています。開発の実行には至っていませんが、複雑なプロダクトのヒアリングを管理し、技術的なプリセールスを調整し、段階的な提案を構成し、海外の顧客とエンジニアリングチームの認識を合わせ続ける力を示しました。',
      vi: 'Phát triển lead ban đầu thành một cơ hội sản phẩm đáng kể, với định hướng sản phẩm rõ ràng và nhiều vòng phát triển đề xuất. Cơ hội đã tiến qua các trao đổi và rà soát về phương án PoC, MVP và toàn phạm vi.\n\nBước tiếp theo đang tạm dừng do hạn chế ngân sách của khách hàng. Dù việc phát triển chưa được triển khai, công việc này thể hiện khả năng quản lý khám phá sản phẩm phức tạp, điều phối technical presales, xây dựng đề xuất theo giai đoạn và giữ sự thống nhất giữa khách hàng quốc tế và đội kỹ thuật.',
    },
  'Independently sourced the US-based entrepreneur and initiated discussions around the proposed collectibles technology platform.':
    {
      ja: '米国の起業家を自ら発掘し、コレクタブル向けテクノロジープラットフォームに関する協議を開始した。',
      vi: 'Tự tìm ra doanh nhân tại Mỹ và khởi xướng trao đổi về nền tảng công nghệ cho đồ sưu tầm.',
    },
  'Conducted discovery sessions to understand the product vision, target audience, business objectives, and competitive references.':
    {
      ja: 'ヒアリングを通じて、プロダクトのビジョン、ターゲット層、事業目標、競合の参考事例を把握した。',
      vi: 'Tổ chức các buổi khám phá để hiểu tầm nhìn sản phẩm, đối tượng mục tiêu, mục tiêu kinh doanh và các đối thủ tham chiếu.',
    },
  'Helped clarify the core product direction: a centralized TCG market-data and portfolio platform, initially focused on Pokémon and One Piece cards, with potential expansion to other trading card games.':
    {
      ja: 'プロダクトの中核を、ポケモンとワンピースのカードを中心に、将来は他のTCGへ拡張し得る、TCGの市場データとポートフォリオを一元化したプラットフォームと整理した。',
      vi: 'Góp phần làm rõ định hướng cốt lõi: một nền tảng tập trung dữ liệu thị trường và portfolio TCG, ban đầu tập trung vào thẻ Pokémon và One Piece, có thể mở rộng sang các TCG khác.',
    },
  'Structured discussions around three core product layers: pricing data and price movements, collection and portfolio management, and market insights and analytics.':
    {
      ja: '価格データと価格推移、コレクション・ポートフォリオ管理、市場インサイトと分析という3つのコア層で議論を構造化した。',
      vi: 'Cấu trúc các trao đổi quanh ba lớp sản phẩm cốt lõi: dữ liệu giá và biến động giá, quản lý bộ sưu tập và portfolio, thông tin & phân tích thị trường.',
    },
  'Explored requirements for market rankings, historical price charts, graded-card pricing, price comparisons, top gainers and losers, market indicators, and collection performance tracking.':
    {
      ja: '市場ランキング、過去の価格チャート、鑑定済みカードの価格、価格比較、値上がり・値下がりランキング、市場指標、コレクションのパフォーマンス追跡の要件を検討した。',
      vi: 'Tìm hiểu yêu cầu về bảng xếp hạng thị trường, biểu đồ giá lịch sử, giá thẻ đã giám định, so sánh giá, thẻ tăng/giảm giá nhiều nhất, chỉ báo thị trường và theo dõi hiệu suất bộ sưu tập.',
    },
  'Clarified portfolio-management requirements, including owned-item tracking, total collection valuation, profit and loss, asset allocation, and price alerts.':
    {
      ja: '保有アイテムの追跡、コレクション全体の評価額、損益、資産配分、価格アラートなど、ポートフォリオ管理の要件を明確にした。',
      vi: 'Làm rõ yêu cầu quản lý portfolio, gồm theo dõi vật phẩm sở hữu, tổng giá trị bộ sưu tập, lãi lỗ, phân bổ tài sản và cảnh báo giá.',
    },
  "Discussed image-recognition capabilities for identifying cards and adding them to a user's collection, while distinguishing future AI features from the initial delivery scope.":
    {
      ja: 'カードを識別してユーザーのコレクションに追加する画像認識機能について議論し、将来のAI機能と初期の納品範囲を切り分けた。',
      vi: 'Trao đổi về khả năng nhận diện hình ảnh để nhận ra thẻ và thêm vào bộ sưu tập của người dùng, đồng thời phân biệt các tính năng AI tương lai với phạm vi triển khai ban đầu.',
    },
  'Coordinated client discussions with internal development stakeholders to validate technical questions, clarify requirements, and align expectations.':
    {
      ja: '顧客との協議を社内の開発関係者と連携させ、技術的な疑問の検証、要件の明確化、期待値の調整を行った。',
      vi: 'Điều phối trao đổi với khách hàng cùng các bên phát triển nội bộ để xác thực câu hỏi kỹ thuật, làm rõ yêu cầu và thống nhất kỳ vọng.',
    },
  'Requested and coordinated proposal and estimation preparation for multiple delivery approaches, including a proof of concept, an MVP, and the full product scope.':
    {
      ja: 'PoC、MVP、フルスコープを含む複数の納品方式について、提案と見積りの作成を依頼・調整した。',
      vi: 'Yêu cầu và điều phối việc chuẩn bị đề xuất và ước tính cho nhiều hướng triển khai, gồm proof of concept, MVP và toàn phạm vi sản phẩm.',
    },
  "Managed proposal review cycles, collected client feedback, and facilitated revisions to better reflect the client's expectations and budget considerations.":
    {
      ja: '提案のレビューサイクルを管理し、顧客のフィードバックを集め、顧客の期待と予算事情をより反映する改訂を進めた。',
      vi: 'Quản lý các vòng rà soát đề xuất, thu thập phản hồi của khách hàng và hỗ trợ chỉnh sửa để phản ánh tốt hơn kỳ vọng và cân nhắc ngân sách của khách.',
    },
  'Arranged direct client-development discussions to address product functionality, implementation questions, and scope-related concerns.':
    {
      ja: 'プロダクトの機能、実装上の疑問、スコープに関する懸念に対応するため、顧客と開発側が直接話す場を設けた。',
      vi: 'Sắp xếp các buổi trao đổi trực tiếp giữa khách hàng và đội phát triển để giải đáp về chức năng sản phẩm, câu hỏi triển khai và các vấn đề về phạm vi.',
    },
  'US Market': {
    ja: '米国市場',
    vi: 'Thị trường Mỹ',
  },
  'Product Discovery': {
    ja: 'プロダクトのヒアリング',
    vi: 'Khám phá sản phẩm',
  },
  'Requirements Analysis': {
    ja: '要件分析',
    vi: 'Phân tích yêu cầu',
  },
  'Technical Presales': {
    ja: '技術プリセールス',
    vi: 'Technical Presales',
  },
  'Proposal Management': {
    ja: '提案管理',
    vi: 'Quản lý đề xuất',
  },
  PoC: {
    ja: 'PoC',
    vi: 'PoC',
  },
  MVP: {
    ja: 'MVP',
    vi: 'MVP',
  },
  'Product Scoping': {
    ja: 'プロダクトの範囲設定',
    vi: 'Xác định phạm vi sản phẩm',
  },
  'Market Data': {
    ja: '市場データ',
    vi: 'Dữ liệu thị trường',
  },
  'Portfolio Analytics': {
    ja: 'ポートフォリオ分析',
    vi: 'Phân tích portfolio',
  },
  TCG: {
    ja: 'TCG',
    vi: 'TCG',
  },
  'Tourism & Social Travel Platform': {
    ja: '観光・ソーシャル旅行プラットフォーム',
    vi: 'Nền tảng du lịch & mạng xã hội du lịch',
  },
  'Travel Technology & Social Platforms': {
    ja: '旅行テクノロジー・ソーシャルプラットフォーム',
    vi: 'Công nghệ du lịch & nền tảng xã hội',
  },
  'Product discovery & solution proposal': {
    ja: 'プロダクトのヒアリングとソリューション提案',
    vi: 'Khám phá sản phẩm & đề xuất giải pháp',
  },
  'Sourced and developed a US-based travel-tech opportunity, translated a broad social travel product vision into structured requirements, and coordinated technical discussions, proposal preparation, and estimation with internal development teams.':
    {
      ja: '米国のトラベルテック案件を自ら開拓し、幅広いソーシャル旅行プロダクトの構想を構造化された要件へ整理。社内開発チームとの技術協議、提案書の作成、見積りを調整しました。',
      vi: 'Tự tìm kiếm và phát triển cơ hội travel-tech tại Mỹ, chuyển tầm nhìn sản phẩm du lịch xã hội rộng thành các yêu cầu có cấu trúc, đồng thời điều phối trao đổi kỹ thuật, chuẩn bị đề xuất và ước tính cùng các đội phát triển nội bộ.',
    },
  'Business Development & Product Coordination': {
    ja: '事業開発・プロダクト調整',
    vi: 'Phát triển kinh doanh & Điều phối sản phẩm',
  },
  'US Client • Global Travel Technology': {
    ja: '米国の顧客 • グローバル旅行テクノロジー',
    vi: 'Khách hàng Mỹ • Công nghệ du lịch toàn cầu',
  },
  'Product discovery, gamification & technical presales': {
    ja: 'プロダクトのヒアリング、ゲーミフィケーション、技術プリセールス',
    vi: 'Khám phá sản phẩm, gamification & technical presales',
  },
  'Identified and initiated a relationship with a US-based client developing a global social travel platform. The product vision was to combine traveler communication, social discovery, trip planning, location-based experiences, and gamification in a single privacy-conscious application.\n\nThe proposed platform covered a broad range of interconnected capabilities: encrypted and multilingual communication, nearby traveler discovery, location-aware social feeds, group itineraries, expense splitting, personal travel maps, achievement systems, quests, community rewards, and travel-related services.\n\nI led client discussions to understand the intended user experience, business priorities, and product expectations. Given the breadth of the concept, a key part of my role was helping clarify how the different modules fit together and coordinating with internal development stakeholders to assess the proposed functionality and prepare a suitable technical and commercial proposal.':
    {
      ja: 'グローバルなソーシャル旅行プラットフォームを開発する米国の顧客を発掘し、関係を築きました。プロダクトのビジョンは、旅行者同士のコミュニケーション、ソーシャルな発見、旅行計画、位置情報に基づく体験、ゲーミフィケーションを、プライバシーに配慮した一つのアプリに統合することでした。\n\n提案されたプラットフォームは、相互に関連する幅広い機能を含んでいました。暗号化された多言語コミュニケーション、近くの旅行者の発見、位置情報に応じたソーシャルフィード、グループ旅程、費用の割り勘、個人の旅行マップ、実績システム、クエスト、コミュニティ報酬、旅行関連サービスなどです。\n\n顧客との協議を主導し、想定するユーザー体験、事業の優先事項、プロダクトへの期待を把握しました。構想が幅広いため、各モジュールがどう組み合わさるかを整理し、社内の開発関係者と連携して機能を評価し、適切な技術・商務提案を準備することが私の役割の要でした。',
      vi: 'Tìm ra và bắt đầu quan hệ với một khách hàng tại Mỹ đang phát triển nền tảng du lịch xã hội toàn cầu. Tầm nhìn sản phẩm là kết hợp giao tiếp giữa du khách, khám phá mang tính xã hội, lên kế hoạch chuyến đi, trải nghiệm theo vị trí và gamification trong một ứng dụng chú trọng quyền riêng tư.\n\nNền tảng đề xuất gồm nhiều khả năng liên kết với nhau: giao tiếp mã hóa và đa ngôn ngữ, khám phá du khách ở gần, bảng tin xã hội theo vị trí, lịch trình nhóm, chia chi phí, bản đồ du lịch cá nhân, hệ thống thành tích, nhiệm vụ, phần thưởng cộng đồng và các dịch vụ liên quan đến du lịch.\n\nTôi dẫn dắt các cuộc trao đổi với khách hàng để hiểu trải nghiệm người dùng mong muốn, ưu tiên kinh doanh và kỳ vọng sản phẩm. Do ý tưởng rất rộng, một phần quan trọng trong vai trò của tôi là làm rõ các module khớp với nhau thế nào, đồng thời phối hợp với các bên phát triển nội bộ để đánh giá chức năng đề xuất và chuẩn bị đề xuất kỹ thuật và thương mại phù hợp.',
    },
  "Converted a broad and evolving product concept into a structured set of functional areas for technical assessment and proposal preparation. Coordinated client-development discussions and supported the preparation of a proposal and estimation based on the client's requirements.\n\nThe opportunity had not progressed to a confirmed implementation phase at the time of this update. Nevertheless, it provided experience in handling a complex, multi-module product discovery process and coordinating technical presales for an international travel-tech client.":
    {
      ja: '幅広く変化し続けるプロダクト構想を、技術評価と提案準備のための構造化された機能領域へ整理しました。顧客と開発側の協議を調整し、顧客の要件に基づく提案書と見積りの準備を支援しました。\n\nこの更新時点では、確定した実装フェーズには進んでいません。それでも、複雑で複数モジュールにわたるプロダクトのヒアリングを進め、海外のトラベルテック顧客向けに技術プリセールスを調整する経験となりました。',
      vi: 'Chuyển một ý tưởng sản phẩm rộng và liên tục thay đổi thành các nhóm chức năng có cấu trúc để đánh giá kỹ thuật và chuẩn bị đề xuất. Điều phối trao đổi giữa khách hàng và đội phát triển, hỗ trợ chuẩn bị đề xuất và ước tính dựa trên yêu cầu của khách hàng.\n\nTại thời điểm cập nhật này, cơ hội chưa tiến đến giai đoạn triển khai được xác nhận. Tuy vậy, đây là kinh nghiệm xử lý quá trình khám phá sản phẩm phức tạp nhiều module và điều phối technical presales cho một khách hàng travel-tech quốc tế.',
    },
  'Independently identified the US-based prospect and initiated discussions to explore a potential technology partnership.':
    {
      ja: '米国の見込み客を自ら特定し、技術パートナーシップの可能性を探る協議を開始した。',
      vi: 'Tự xác định khách hàng tiềm năng tại Mỹ và khởi xướng trao đổi để tìm hiểu khả năng hợp tác công nghệ.',
    },
  'Conducted client calls to understand the product vision, intended user groups, business objectives, and key differentiators.':
    {
      ja: '顧客との通話を通じて、プロダクトのビジョン、想定ユーザー層、事業目標、差別化要素を把握した。',
      vi: 'Thực hiện các cuộc gọi với khách hàng để hiểu tầm nhìn sản phẩm, nhóm người dùng mục tiêu, mục tiêu kinh doanh và điểm khác biệt chính.',
    },
  'Helped break down the broad product concept into major functional areas, including communication, social travel feeds, trip planning, travel profiles, world-map tracking, gamification, and rewards.':
    {
      ja: '幅広いプロダクト構想を、コミュニケーション、ソーシャル旅行フィード、旅行計画、旅行プロフィール、世界地図での記録、ゲーミフィケーション、報酬といった主要な機能領域に分解した。',
      vi: 'Giúp chia ý tưởng sản phẩm rộng thành các nhóm chức năng chính, gồm giao tiếp, bảng tin du lịch xã hội, lên kế hoạch chuyến đi, hồ sơ du lịch, theo dõi bản đồ thế giới, gamification và phần thưởng.',
    },
  'Clarified communication requirements such as one-to-one and group messaging, voice and video calls, automatic language translation, offline Bluetooth messaging, and privacy-focused encrypted communication.':
    {
      ja: '1対1・グループのメッセージ、音声・ビデオ通話、自動言語翻訳、Bluetoothによるオフラインメッセージ、プライバシー重視の暗号化通信といったコミュニケーション要件を明確にした。',
      vi: 'Làm rõ yêu cầu giao tiếp như nhắn tin 1-1 và nhóm, gọi thoại và video, tự động dịch ngôn ngữ, nhắn tin ngoại tuyến qua Bluetooth và liên lạc mã hóa chú trọng quyền riêng tư.',
    },
  'Explored social and community features, including location-aware feeds, public chat rooms, nearby traveler discovery, user-generated travel content, and local community contributions.':
    {
      ja: '位置情報に応じたフィード、公開チャットルーム、近くの旅行者の発見、ユーザー生成の旅行コンテンツ、地域コミュニティの貢献といったソーシャル・コミュニティ機能を検討した。',
      vi: 'Tìm hiểu các tính năng xã hội và cộng đồng, gồm bảng tin theo vị trí, phòng chat công khai, khám phá du khách ở gần, nội dung du lịch do người dùng tạo và đóng góp của cộng đồng địa phương.',
    },
  'Structured trip-planning requirements around shared itineraries, group coordination, booking organization, calendar synchronization, offline access, and AI-assisted recommendations.':
    {
      ja: '共有旅程、グループ調整、予約の整理、カレンダー同期、オフラインアクセス、AIによる提案を軸に、旅行計画の要件を構造化した。',
      vi: 'Cấu trúc yêu cầu lên kế hoạch chuyến đi quanh lịch trình chia sẻ, phối hợp nhóm, sắp xếp đặt chỗ, đồng bộ lịch, truy cập ngoại tuyến và gợi ý có AI hỗ trợ.',
    },
  'Discussed the proposed XMAP concept, including visited-country tracking, interactive location pins, travel statistics, achievements, leaderboards, and personal exploration goals.':
    {
      ja: '訪問国の記録、インタラクティブな位置ピン、旅行統計、実績、ランキング、個人の探索目標を含むXMAPのコンセプトを議論した。',
      vi: 'Trao đổi về khái niệm XMAP, gồm theo dõi các quốc gia đã đến, ghim vị trí tương tác, thống kê du lịch, thành tích, bảng xếp hạng và mục tiêu khám phá cá nhân.',
    },
  'Clarified gamification and engagement mechanics such as quests, city challenges, streaks, badges, points, rewards, and community contribution incentives.':
    {
      ja: 'クエスト、都市チャレンジ、連続記録、バッジ、ポイント、報酬、コミュニティ貢献のインセンティブといったゲーミフィケーションとエンゲージメントの仕組みを明確にした。',
      vi: 'Làm rõ cơ chế gamification và tương tác như nhiệm vụ, thử thách thành phố, chuỗi ngày liên tiếp, huy hiệu, điểm, phần thưởng và ưu đãi cho đóng góp cộng đồng.',
    },
  'Coordinated with internal development teams to review the requirements, assess implementation considerations, and prepare a technical proposal and project estimation.':
    {
      ja: '社内の開発チームと連携して要件をレビューし、実装上の留意点を評価し、技術提案とプロジェクト見積りを準備した。',
      vi: 'Phối hợp với các đội phát triển nội bộ để rà soát yêu cầu, đánh giá các vấn đề triển khai và chuẩn bị đề xuất kỹ thuật cùng ước tính dự án.',
    },
  'Arranged direct discussions between the client and development stakeholders so that functional questions, product assumptions, and technical concerns could be addressed efficiently.':
    {
      ja: '機能面の疑問、プロダクトの前提、技術的な懸念を効率よく解消できるよう、顧客と開発関係者が直接話す場を設けた。',
      vi: 'Sắp xếp trao đổi trực tiếp giữa khách hàng và các bên phát triển để câu hỏi về chức năng, giả định sản phẩm và vấn đề kỹ thuật được giải đáp hiệu quả.',
    },
  "Facilitated follow-up communication around the proposed solution and helped maintain alignment between the client's product expectations and the team's assessment.":
    {
      ja: '提案したソリューションに関するフォローアップを進め、顧客のプロダクトへの期待とチームの評価との認識を合わせ続けた。',
      vi: 'Hỗ trợ trao đổi theo dõi về giải pháp đề xuất và giúp giữ sự thống nhất giữa kỳ vọng sản phẩm của khách hàng và đánh giá của đội ngũ.',
    },
  'Proposal Coordination': {
    ja: '提案調整',
    vi: 'Điều phối đề xuất',
  },
  'Social Platform': {
    ja: 'ソーシャルプラットフォーム',
    vi: 'Nền tảng xã hội',
  },
  Gamification: {
    ja: 'ゲーミフィケーション',
    vi: 'Gamification',
  },
  'Mobile Application': {
    ja: 'モバイルアプリ',
    vi: 'Ứng dụng di động',
  },
  'Trip Planning': {
    ja: '旅行計画',
    vi: 'Lên kế hoạch chuyến đi',
  },
  'Community Features': {
    ja: 'コミュニティ機能',
    vi: 'Tính năng cộng đồng',
  },
  'Location-based Services': {
    ja: '位置情報サービス',
    vi: 'Dịch vụ theo vị trí',
  },
  'Solana Ecosystem Partnership': {
    ja: 'Solanaエコシステムとのパートナーシップ',
    vi: 'Hợp tác với hệ sinh thái Solana',
  },
  'Web3 & Ecosystem Development': {
    ja: 'Web3・エコシステム開発',
    vi: 'Web3 & Phát triển hệ sinh thái',
  },
  'Strategic ecosystem partnership': {
    ja: '戦略的なエコシステムパートナーシップ',
    vi: 'Hợp tác hệ sinh thái chiến lược',
  },
  'Built a strategic relationship with a Solana ecosystem community through industry networking, leading to a partnership initiative focused on event support, developer-community engagement, and potential referrals for technology implementation opportunities.':
    {
      ja: '業界ネットワーキングを通じてSolanaエコシステムのコミュニティとの戦略的な関係を構築し、イベント支援、開発者コミュニティとの連携、技術実装案件の紹介の可能性に焦点を当てたパートナーシップ構想につなげました。',
      vi: 'Xây dựng quan hệ chiến lược với một cộng đồng thuộc hệ sinh thái Solana thông qua networking trong ngành, dẫn đến một sáng kiến hợp tác tập trung vào hỗ trợ sự kiện, kết nối cộng đồng lập trình viên và khả năng giới thiệu các cơ hội triển khai công nghệ.',
    },
  'Partnership Development': {
    ja: 'パートナーシップ開発',
    vi: 'Phát triển quan hệ đối tác',
  },
  'Vietnam Web3 Ecosystem': {
    ja: 'ベトナムのWeb3エコシステム',
    vi: 'Hệ sinh thái Web3 Việt Nam',
  },
  'Strategic networking, ecosystem collaboration & referrals': {
    ja: '戦略的ネットワーキング、エコシステムでの協業、紹介',
    vi: 'Networking chiến lược, hợp tác hệ sinh thái & giới thiệu khách hàng',
  },
  'Developed a strategic connection with an operations lead from a Solana ecosystem community after meeting at an RWA industry event in Vietnam. Following the initial introduction, I continued discussions to explore areas where both organizations could create mutual value.\n\nThe resulting partnership direction focused on combining ecosystem access and community engagement with technology delivery capabilities. On our side, the proposed contribution was to support events and initiatives organized by the ecosystem community through communication, promotion, developer-network access, and potential direct participation in activities such as developer events, hackathons, and project initiatives.\n\nIn return, the ecosystem partner would consider introducing our company to relevant partners and early-stage teams that needed experienced development resources to turn product ideas into working solutions.':
    {
      ja: 'ベトナムで開かれたRWA業界イベントで知り合ったSolanaエコシステムのコミュニティのオペレーション責任者と、戦略的なつながりを築きました。最初の紹介の後も協議を続け、両者が相互に価値を生み出せる領域を探りました。\n\nその結果、エコシステムへのアクセスやコミュニティとの連携と、技術デリバリーの能力を組み合わせるパートナーシップの方向性が見えてきました。当社側の貢献として、コミュニケーション、プロモーション、開発者ネットワークへのアクセス、開発者イベントやハッカソン、プロジェクト活動への直接参加の可能性を通じて、エコシステムコミュニティが主催するイベントや取り組みを支援することを提案しました。\n\nその見返りとして、エコシステム側は、アイデアを動くソリューションにするため経験豊富な開発リソースを必要とする関連パートナーや初期段階のチームを、当社に紹介することを検討する形です。',
      vi: 'Xây dựng mối liên kết chiến lược với một lãnh đạo vận hành của cộng đồng thuộc hệ sinh thái Solana sau khi gặp tại một sự kiện ngành RWA ở Việt Nam. Sau lần giới thiệu đầu tiên, tôi tiếp tục trao đổi để tìm những điểm hai bên có thể tạo giá trị cho nhau.\n\nHướng hợp tác hình thành là kết hợp khả năng tiếp cận hệ sinh thái và kết nối cộng đồng với năng lực triển khai công nghệ. Về phía công ty, đóng góp đề xuất là hỗ trợ các sự kiện và sáng kiến do cộng đồng tổ chức thông qua truyền thông, quảng bá, tiếp cận mạng lưới lập trình viên và khả năng trực tiếp tham gia các hoạt động như sự kiện cho lập trình viên, hackathon và các sáng kiến dự án.\n\nĐổi lại, đối tác hệ sinh thái sẽ cân nhắc giới thiệu công ty cho các đối tác và đội ngũ giai đoạn đầu cần nguồn lực phát triển có kinh nghiệm để biến ý tưởng sản phẩm thành giải pháp hoạt động.',
    },
  'Established a partnership initiative with a Solana ecosystem community, creating a potential channel for event collaboration, developer-community engagement, and future business referrals.\n\nThe relationship positioned the company to participate more actively in the local Web3 ecosystem while creating opportunities to connect with early-stage teams that may require technology implementation support. Referral opportunities remained prospective and were not represented as closed sales.':
    {
      ja: 'Solanaエコシステムのコミュニティとのパートナーシップ構想を立ち上げ、イベントでの協業、開発者コミュニティとの連携、将来の事業紹介につながる可能性のあるチャネルを作りました。\n\nこの関係により、当社は現地のWeb3エコシステムにより積極的に関わる立場を得るとともに、技術実装の支援を必要とする初期段階のチームと接点を持つ機会が生まれました。紹介の機会はあくまで見込みであり、成約した案件としては示していません。',
      vi: 'Thiết lập một sáng kiến hợp tác với cộng đồng hệ sinh thái Solana, tạo kênh tiềm năng cho hợp tác sự kiện, kết nối cộng đồng lập trình viên và giới thiệu khách hàng trong tương lai.\n\nMối quan hệ giúp công ty tham gia tích cực hơn vào hệ sinh thái Web3 trong nước, đồng thời mở ra cơ hội kết nối với các đội giai đoạn đầu có thể cần hỗ trợ triển khai công nghệ. Các cơ hội giới thiệu vẫn mang tính tiềm năng và không được trình bày như những thương vụ đã chốt.',
    },
  'Established the initial relationship through in-person networking with an ecosystem operations lead at an RWA industry event in Vietnam.':
    {
      ja: 'ベトナムのRWA業界イベントで、エコシステムのオペレーション責任者と直接会い、最初の関係を築いた。',
      vi: 'Thiết lập quan hệ ban đầu qua gặp mặt trực tiếp với một lãnh đạo vận hành của hệ sinh thái tại sự kiện ngành RWA ở Việt Nam.',
    },
  "Initiated follow-up conversations to understand the community's ecosystem activities, partnership interests, and upcoming initiatives.":
    {
      ja: 'コミュニティのエコシステム活動、パートナーシップへの関心、今後の取り組みを把握するため、フォローアップの対話を始めた。',
      vi: 'Khởi xướng các cuộc trao đổi tiếp theo để hiểu hoạt động hệ sinh thái, mối quan tâm hợp tác và các sáng kiến sắp tới của cộng đồng.',
    },
  "Identified complementary strengths between the ecosystem community's network and event activities and our company's technology delivery capabilities.":
    {
      ja: 'エコシステムコミュニティのネットワークやイベント活動と、当社の技術デリバリー能力が補完し合う点を見出した。',
      vi: 'Nhận diện điểm bổ trợ giữa mạng lưới và hoạt động sự kiện của cộng đồng hệ sinh thái với năng lực triển khai công nghệ của công ty.',
    },
  'Discussed potential support for developer-focused events, hackathons, project showcases, community initiatives, and idea-stage startup activities.':
    {
      ja: '開発者向けイベント、ハッカソン、プロジェクトのショーケース、コミュニティの取り組み、アイデア段階のスタートアップ活動への支援の可能性を協議した。',
      vi: 'Trao đổi về khả năng hỗ trợ các sự kiện dành cho lập trình viên, hackathon, buổi giới thiệu dự án, sáng kiến cộng đồng và hoạt động của startup giai đoạn ý tưởng.',
    },
  'Proposed leveraging our developer network and talent pool to support event participation, community engagement, and promotional activities.':
    {
      ja: '当社の開発者ネットワークと人材プールを活用し、イベント参加、コミュニティとの連携、プロモーション活動を支援することを提案した。',
      vi: 'Đề xuất tận dụng mạng lưới lập trình viên và nguồn nhân tài của công ty để hỗ trợ tham gia sự kiện, kết nối cộng đồng và hoạt động quảng bá.',
    },
  'Explored opportunities to contribute directly to ecosystem events or provide communication and outreach support to increase visibility and participation.':
    {
      ja: 'エコシステムのイベントに直接貢献する、または認知と参加を高めるコミュニケーション・アウトリーチを支援する機会を探った。',
      vi: 'Tìm hiểu cơ hội đóng góp trực tiếp cho các sự kiện hệ sinh thái hoặc hỗ trợ truyền thông và tiếp cận để tăng độ nhận biết và mức độ tham gia.',
    },
  'Discussed a reciprocal referral arrangement in which the ecosystem partner could introduce our company to relevant partners and startup teams seeking experienced development resources.':
    {
      ja: 'エコシステム側が、経験豊富な開発リソースを求める関連パートナーやスタートアップのチームを当社に紹介する、相互紹介の仕組みを協議した。',
      vi: 'Trao đổi về cơ chế giới thiệu qua lại, trong đó đối tác hệ sinh thái có thể giới thiệu công ty cho các đối tác và đội startup cần nguồn lực phát triển có kinh nghiệm.',
    },
  'Helped establish a partnership direction centered on long-term ecosystem collaboration rather than a single transactional sales opportunity.':
    {
      ja: '単発の営業案件ではなく、長期的なエコシステムでの協業を軸としたパートナーシップの方向性づくりに貢献した。',
      vi: 'Góp phần định hình hướng hợp tác lấy quan hệ hệ sinh thái dài hạn làm trọng tâm thay vì một cơ hội bán hàng mang tính giao dịch đơn lẻ.',
    },
  'Solana Ecosystem': {
    ja: 'Solanaエコシステム',
    vi: 'Hệ sinh thái Solana',
  },
  'Strategic Partnerships': {
    ja: '戦略的パートナーシップ',
    vi: 'Hợp tác chiến lược',
  },
  'Ecosystem Development': {
    ja: 'エコシステム開発',
    vi: 'Phát triển hệ sinh thái',
  },
  'Community Engagement': {
    ja: 'コミュニティとの連携',
    vi: 'Kết nối cộng đồng',
  },
  'Event Collaboration': {
    ja: 'イベントでの協業',
    vi: 'Hợp tác sự kiện',
  },
  Hackathons: {
    ja: 'ハッカソン',
    vi: 'Hackathon',
  },
  'Developer Network': {
    ja: '開発者ネットワーク',
    vi: 'Mạng lưới lập trình viên',
  },
  'Startup Referrals': {
    ja: 'スタートアップの紹介',
    vi: 'Giới thiệu startup',
  },
  'Business Networking': {
    ja: 'ビジネスネットワーキング',
    vi: 'Networking kinh doanh',
  },
  'Web3 Cybersecurity Expansion': {
    ja: 'Web3サイバーセキュリティ企業の市場拡大',
    vi: 'Mở rộng thị trường của công ty an ninh mạng Web3',
  },
  'Web3 & Cybersecurity': {
    ja: 'Web3・サイバーセキュリティ',
    vi: 'Web3 & An ninh mạng',
  },
  'Market-entry advisory & business development': {
    ja: '市場参入の助言と事業開発',
    vi: 'Tư vấn gia nhập thị trường & phát triển kinh doanh',
  },
  'Developed a relationship with a senior business development stakeholder at an international Web3 cybersecurity company, contributing local market perspectives and exploring technology, talent, and operational support for a potential Vietnam expansion.':
    {
      ja: '国際的なWeb3サイバーセキュリティ企業の事業開発責任者との関係を築き、ベトナムでの事業拡大の可能性に向けて、現地市場の視点を提供するとともに、技術、人材、運営面の支援を検討しました。',
      vi: 'Phát triển quan hệ với một lãnh đạo phát triển kinh doanh cấp cao tại một công ty an ninh mạng Web3 quốc tế, đóng góp góc nhìn thị trường địa phương và tìm hiểu hỗ trợ về công nghệ, nhân sự và vận hành cho kế hoạch mở rộng sang Việt Nam.',
    },
  'Strategic Account Development': {
    ja: '戦略アカウント開発',
    vi: 'Phát triển tài khoản chiến lược',
  },
  'International Web3 Cybersecurity Company • Vietnam': {
    ja: '国際的なWeb3サイバーセキュリティ企業 • ベトナム',
    vi: 'Công ty an ninh mạng Web3 quốc tế • Việt Nam',
  },
  'Market-entry discussions, stakeholder engagement & service positioning': {
    ja: '市場参入の協議、関係者との関係構築、サービスの位置づけ',
    vi: 'Trao đổi gia nhập thị trường, làm việc với các bên liên quan & định vị dịch vụ',
  },
  "Built an ongoing professional relationship with a senior business development director from an international Web3 cybersecurity company through industry networking at Token2049, followed by further in-person discussions at an RWA event in Hanoi.\n\nDuring the follow-up discussions, the stakeholder shared the company's interest in potentially establishing an office in Vietnam and sought perspectives on the local technology market. I contributed observations and practical viewpoints on the local talent landscape, business environment, and considerations involved in setting up and expanding operations in Vietnam.\n\nThe discussions then developed into an exploration of how our company could potentially support the expansion. Beyond software development services, the conversation covered a broader range of possible needs, including talent solutions and coordination around documentation, taxation, legal matters, and other operational considerations associated with establishing a local presence.":
    {
      ja: 'Token2049での業界ネットワーキングを通じて、国際的なWeb3サイバーセキュリティ企業の事業開発ディレクターと継続的なビジネス関係を築き、その後ハノイで開かれたRWAイベントで改めて直接協議しました。\n\nフォローアップの協議で、先方はベトナムでのオフィス設立への関心を共有し、現地のテクノロジー市場についての見方を求めました。私は、現地の人材状況、ビジネス環境、ベトナムで拠点を設立・拡大する際の留意点について、所感と実務的な見解を伝えました。\n\n協議はその後、当社が事業拡大をどう支援できるかの検討へ発展しました。ソフトウェア開発サービスにとどまらず、人材ソリューションや、書類、税務、法務など現地拠点の設立に伴う運営面の調整まで、幅広い想定ニーズに話が及びました。',
      vi: 'Xây dựng mối quan hệ nghề nghiệp lâu dài với một giám đốc phát triển kinh doanh cấp cao của một công ty an ninh mạng Web3 quốc tế qua networking tại Token2049, sau đó tiếp tục trao đổi trực tiếp tại một sự kiện RWA ở Hà Nội.\n\nTrong các cuộc trao đổi tiếp theo, người này chia sẻ mối quan tâm của công ty về việc có thể thành lập văn phòng tại Việt Nam và hỏi góc nhìn về thị trường công nghệ địa phương. Tôi đóng góp những quan sát và quan điểm thực tế về thị trường nhân sự, môi trường kinh doanh và các cân nhắc khi thành lập, mở rộng hoạt động tại Việt Nam.\n\nCuộc trao đổi sau đó phát triển thành việc tìm hiểu công ty có thể hỗ trợ kế hoạch mở rộng như thế nào. Ngoài dịch vụ phát triển phần mềm, nội dung còn bao gồm nhiều nhu cầu tiềm năng khác như giải pháp nhân sự và phối hợp về hồ sơ, thuế, pháp lý cùng các vấn đề vận hành khi thiết lập hiện diện tại địa phương.',
    },
  'Developed a senior-level business relationship into an exploratory market-entry and service discussion concerning a potential Vietnam expansion.\n\nThe opportunity created a broader positioning for the company beyond conventional software outsourcing, introducing potential support across technology delivery, talent, and local operational coordination. Discussions remained at the exploration and qualification stage at the time of this update, with no confirmed office establishment or commercial engagement claimed.':
    {
      ja: '上級レベルのビジネス関係を、ベトナム進出の可能性に関する市場参入とサービスの探索的な協議へと発展させました。\n\nこの機会により、当社は従来のソフトウェアアウトソーシングにとどまらず、テクノロジーデリバリー、人材、現地の運営調整にわたる支援を提案できる、より幅広いポジションを得ました。この更新時点では協議は探索と見極めの段階にあり、オフィスの設立や商務契約の確定は主張していません。',
      vi: 'Phát triển quan hệ kinh doanh cấp cao thành các cuộc trao đổi thăm dò về gia nhập thị trường và dịch vụ cho kế hoạch mở rộng sang Việt Nam.\n\nCơ hội này giúp công ty có vị thế rộng hơn so với gia công phần mềm truyền thống, với khả năng hỗ trợ về triển khai công nghệ, nhân sự và điều phối vận hành địa phương. Tại thời điểm cập nhật, các trao đổi vẫn ở giai đoạn thăm dò và đánh giá, không khẳng định đã có việc thành lập văn phòng hay hợp tác thương mại được xác nhận.',
    },
  'Established the initial professional connection with a senior business development director at an international Web3 cybersecurity company through Token2049 networking.':
    {
      ja: 'Token2049でのネットワーキングを通じて、国際的なWeb3サイバーセキュリティ企業の事業開発ディレクターと最初のビジネス上のつながりを築いた。',
      vi: 'Thiết lập mối liên hệ nghề nghiệp đầu tiên với một giám đốc phát triển kinh doanh của công ty an ninh mạng Web3 quốc tế thông qua networking tại Token2049.',
    },
  'Maintained the relationship and reconnected through an RWA industry event in Hanoi.':
    {
      ja: '関係を維持し、ハノイで開かれたRWA業界イベントで再び接点を持った。',
      vi: 'Duy trì quan hệ và kết nối lại tại một sự kiện ngành RWA ở Hà Nội.',
    },
  "Engaged in discussions about the company's interest in establishing a Vietnam office and expanding its presence in the local market.":
    {
      ja: '同社のベトナムオフィス設立と現地市場での拠点拡大への関心について協議した。',
      vi: 'Trao đổi về mối quan tâm của công ty trong việc thành lập văn phòng tại Việt Nam và mở rộng hiện diện tại thị trường địa phương.',
    },
  "Shared local market perspectives and practical observations regarding Vietnam's technology talent pool, business environment, and potential operating considerations.":
    {
      ja: 'ベトナムのIT人材プール、ビジネス環境、事業運営上の留意点について、現地市場の視点と実務的な所感を共有した。',
      vi: 'Chia sẻ góc nhìn thị trường địa phương và quan sát thực tế về nguồn nhân lực công nghệ, môi trường kinh doanh và các cân nhắc vận hành tại Việt Nam.',
    },
  "Discussed the company's potential requirements and concerns when evaluating a Vietnam market-entry strategy.":
    {
      ja: 'ベトナム市場参入戦略を検討する際に同社が持ち得る要件や懸念について協議した。',
      vi: 'Trao đổi về các yêu cầu và mối quan ngại tiềm năng của công ty khi đánh giá chiến lược gia nhập thị trường Việt Nam.',
    },
  "Introduced the company's technology service capabilities and explored potential areas of collaboration.":
    {
      ja: '当社の技術サービスの能力を紹介し、協業の可能性がある領域を探った。',
      vi: 'Giới thiệu năng lực dịch vụ công nghệ của công ty và tìm hiểu các lĩnh vực có thể hợp tác.',
    },
  'Expanded the conversation beyond software development to include talent sourcing and workforce-related support.':
    {
      ja: 'ソフトウェア開発にとどまらず、人材の発掘や人員関連の支援へと協議の範囲を広げた。',
      vi: 'Mở rộng cuộc trao đổi vượt ngoài phát triển phần mềm sang tìm kiếm nhân sự và hỗ trợ liên quan đến lực lượng lao động.',
    },
  'Discussed potential coordination around documentation, tax, legal, and administrative considerations associated with setting up and operating a local office.':
    {
      ja: '現地オフィスの設立・運営に伴う書類、税務、法務、事務面の調整の可能性について協議した。',
      vi: 'Trao đổi về khả năng phối hợp hồ sơ, thuế, pháp lý và các vấn đề hành chính khi thiết lập và vận hành văn phòng địa phương.',
    },
  "Connected the client's market-entry questions with relevant internal capabilities and stakeholders for further discussion.":
    {
      ja: '顧客の市場参入に関する疑問を、社内の関連する能力と担当者へつなぎ、さらなる協議へ進めた。',
      vi: 'Kết nối các câu hỏi về gia nhập thị trường của khách hàng với năng lực và đầu mối nội bộ liên quan để tiếp tục trao đổi.',
    },
  'Web3 Cybersecurity': {
    ja: 'Web3サイバーセキュリティ',
    vi: 'An ninh mạng Web3',
  },
  'Market Entry': {
    ja: '市場参入',
    vi: 'Gia nhập thị trường',
  },
  'Vietnam Market': {
    ja: 'ベトナム市場',
    vi: 'Thị trường Việt Nam',
  },
  'Executive Networking': {
    ja: '経営層とのネットワーキング',
    vi: 'Networking cấp lãnh đạo',
  },
  'Talent Solutions': {
    ja: '人材ソリューション',
    vi: 'Giải pháp nhân sự',
  },
  'Software Services': {
    ja: 'ソフトウェアサービス',
    vi: 'Dịch vụ phần mềm',
  },
  'Tax & Legal Coordination': {
    ja: '税務・法務の調整',
    vi: 'Phối hợp thuế & pháp lý',
  },
  'International Expansion': {
    ja: '海外展開',
    vi: 'Mở rộng quốc tế',
  },
  'AI & Gaming • Account Management & Upselling': {
    ja: 'AI・ゲーム • アカウント管理・アップセル',
    vi: 'AI & Game • Quản lý tài khoản & Upselling',
  },
  'Owned the Japanese client relationship from kickoff to follow-on phases: aligned client and delivery teams, followed up on payments, and secured agreement for additional project phases through upselling.':
    {
      ja: 'キックオフから後続フェーズまで日本の顧客との関係を主導。顧客と開発チームの認識を合わせ、入金をフォローし、アップセルによって追加フェーズへの合意を獲得しました。',
      vi: 'Chịu trách nhiệm quan hệ với khách hàng Nhật Bản từ khởi động đến các giai đoạn tiếp theo: thống nhất khách hàng và đội triển khai, theo dõi thanh toán và đạt được đồng ý cho các giai đoạn bổ sung thông qua upselling.',
    },
  'Fragrance Brand • Cross-Border Commercial Lead': {
    ja: '香水ブランド • 国際商務リード',
    vi: 'Thương hiệu nước hoa • Phụ trách thương mại xuyên biên giới',
  },
  'Developed the opportunity independently and carried it through to signed agreements: negotiated Singapore law and SIAC terms, coordinated Indonesian COR tax documentation, and kept the relationship steady through three changes of client contact.':
    {
      ja: '商機を自ら開拓して契約締結まで推進。シンガポール法とSIAC条項を交渉し、インドネシアのCOR税務書類を調整し、顧客担当者が3回交代する中でも関係を維持しました。',
      vi: 'Tự phát triển cơ hội và đưa đến ký kết: đàm phán điều khoản luật Singapore và SIAC, điều phối hồ sơ thuế COR của Indonesia và giữ quan hệ ổn định qua ba lần thay đổi đầu mối phía khách hàng.',
    },
  'Full-cycle sales, contracts & cross-border tax': {
    ja: '一貫営業、契約、国際税務',
    vi: 'Bán hàng trọn chu trình, hợp đồng & thuế xuyên biên giới',
  },
  'Opened a CEO-level conversation, uncovered three technology needs, and coordinated candidate screening for the engineering requirement; the two AI needs remain in solution exploration.':
    {
      ja: 'CEOレベルの対話を開き、3つの技術ニーズを引き出して、エンジニア要件の候補者スクリーニングを調整。2つのAI関連ニーズはソリューション検討の段階です。',
      vi: 'Mở được cuộc trao đổi cấp CEO, khai thác ba nhu cầu công nghệ và điều phối sàng lọc ứng viên cho yêu cầu kỹ sư; hai nhu cầu AI vẫn đang ở giai đoạn tìm hiểu giải pháp.',
    },
  'US Market • Product Discovery': {
    ja: '米国市場 • プロダクトのヒアリング',
    vi: 'Thị trường Mỹ • Khám phá sản phẩm',
  },
  'Clarified a data and portfolio platform for TCG collectors, coordinated technical presales, and managed proposal rounds across PoC, MVP, and full scope.':
    {
      ja: 'TCGコレクター向けのデータ・ポートフォリオプラットフォームの要件を明確にし、技術プリセールスを調整。PoC、MVP、フルスコープにわたる提案の各ラウンドを管理しました。',
      vi: 'Làm rõ nền tảng dữ liệu và portfolio cho người sưu tầm TCG, điều phối technical presales và quản lý các vòng đề xuất cho PoC, MVP và toàn phạm vi.',
    },
  'US Client • Travel Tech': {
    ja: '米国の顧客 • 旅行テック',
    vi: 'Khách hàng Mỹ • Travel Tech',
  },
  'Organized a broad social travel vision (messaging, trip planning, XMAP, gamification, rewards) into structured modules for technical assessment, proposal, and estimation.':
    {
      ja: '幅広いソーシャル旅行の構想（メッセージ、旅行計画、XMAP、ゲーミフィケーション、報酬）を、技術評価・提案・見積りのための構造化されたモジュールへ整理しました。',
      vi: 'Sắp xếp tầm nhìn du lịch xã hội rộng (nhắn tin, lên kế hoạch chuyến đi, XMAP, gamification, phần thưởng) thành các module có cấu trúc để đánh giá kỹ thuật, đề xuất và ước tính.',
    },
  'Built a partnership direction with a Solana ecosystem community, linking event support and developer engagement with potential referrals for technology delivery.':
    {
      ja: 'Solanaエコシステムのコミュニティとのパートナーシップの方向性を築き、イベント支援や開発者コミュニティとの連携を、技術デリバリー案件の紹介の可能性につなげました。',
      vi: 'Xây dựng hướng hợp tác với một cộng đồng hệ sinh thái Solana, gắn hỗ trợ sự kiện và kết nối lập trình viên với khả năng giới thiệu cơ hội triển khai công nghệ.',
    },
  'Web3 • Cybersecurity': {
    ja: 'Web3 • サイバーセキュリティ',
    vi: 'Web3 • An ninh mạng',
  },
  'Turned a senior BD relationship into market-entry discussions that extended from software services to talent and local operations for a potential Vietnam expansion.':
    {
      ja: '事業開発責任者との関係を、市場参入の協議へ発展。ベトナム進出の可能性に向けて、ソフトウェアサービスから人材、現地の運営支援へと話が広がりました。',
      vi: 'Biến quan hệ với một lãnh đạo BD cấp cao thành các trao đổi gia nhập thị trường, mở rộng từ dịch vụ phần mềm sang nhân sự và vận hành tại địa phương cho kế hoạch mở rộng sang Việt Nam.',
    },
  'Idle Game and Fragrance Brand are highlighted below as featured case studies, alongside Fintech Company, TCG Data & Portfolio Platform, Tourism & Social Travel Platform, Solana Ecosystem Partnership, and Web3 Cybersecurity Expansion. Select any project to open its dedicated subpage.':
    {
      ja: 'Idle Gameと香水ブランドを注目事例として紹介し、フィンテック企業、TCGデータ・ポートフォリオプラットフォーム、観光・ソーシャル旅行プラットフォーム、Solanaエコシステムとのパートナーシップ、Web3サイバーセキュリティ企業の市場拡大も掲載しています。各プロジェクトを選ぶと詳細ページが開きます。',
      vi: 'Idle Game và Thương hiệu nước hoa là hai case study tiêu biểu, bên cạnh Công ty Fintech, Nền tảng dữ liệu & portfolio TCG, Nền tảng du lịch & mạng xã hội du lịch, Hợp tác với hệ sinh thái Solana và Mở rộng thị trường của công ty an ninh mạng Web3. Chọn một dự án để mở trang chi tiết.',
    },
};
