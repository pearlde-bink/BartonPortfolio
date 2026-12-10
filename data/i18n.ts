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
      'PTIT情報技術学士号、Web・ブロックチェーン開発の基礎実務、そして日本・米国・シンガポール・香港・インドネシア・UAE・豪州など多国籍市場における商流・プロジェクト調整力を融合しています。',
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
      'Kết hợp bằng Kĩ sư Công nghệ Thông tin tại PTIT, kinh nghiệm thực tế về phát triển web và blockchain, cùng năng lực điều phối thương mại xuyên biên giới tại Nhật Bản, Mỹ, Singapore, Hồng Kông, Indonesia, UAE và Úc.',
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
  'Idle Game AI & gaming engagement coordinated through delivery and expansion.':
    {
      ja: 'Idle GameのAI・ゲーム案件を、納品から拡張フェーズまで調整。',
      vi: 'Điều phối dự án AI & game của Idle Game từ triển khai đến mở rộng.',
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
    ja: 'PTIT エンジニア',
    vi: 'Kĩ sư PTIT',
  },
  'Bachelor of Engineering in Information Technology (3.07/4.0 GPA) plus web & blockchain dev.':
    {
      ja: '情報技術の学士号（GPA 3.07/4.0）と、Web・ブロックチェーン開発の経験。',
      vi: 'Kĩ sư Công nghệ Thông tin (GPA 3.07/4.0), cùng kinh nghiệm phát triển web & blockchain.',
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
    vi: 'Bằng Kĩ sư CNTT, kinh nghiệm lập trình & AI',
  },
  'Grounded in a PTIT Information Technology degree, foundational web and blockchain development at Bytesoft, and practical AI tooling.':
    {
      ja: 'PTITの情報技術学位、Bytesoftでの基礎的なWeb・ブロックチェーン開発、実践的なAI活用が基盤。',
      vi: 'Nền tảng từ bằng Công nghệ Thông tin tại PTIT, công việc phát triển web và blockchain cơ bản tại Bytesoft và ứng dụng công cụ AI thực tế.',
    },
  'B.Eng in Information Technology (PTIT, 2021–2026)': {
    ja: ' 情報技術エンジニア（PTIT、2021～2026年）',
    vi: 'Kỹ sư Công nghệ Thông tin (PTIT, 2021–2026)',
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
  'Sep 2025 – Dec 2026': {
    ja: '2025年9月～2026年12月',
    vi: '09/2025 – 12/2026',
  },
  'International Client & Idle Game': {
    ja: '海外顧客とIdle Game',
    vi: 'Khách hàng quốc tế & Idle Game',
  },
  'Managed client relationships across the US, Japan, Singapore, Hong Kong, Indonesia, UAE, and Australia. Served as primary account and project coordination contact for **Idle Game (Japan, $147,000+)**, aligning client expectations with delivery teams and supporting follow-on phases.':
    {
      ja: '米国、日本、シンガポール、香港、インドネシア、UAE、豪州の顧客対応を担当。**Idle Game（日本、147,000米ドル以上）**ではアカウント管理・プロジェクト調整の主担当として、顧客の期待と開発チームを調整し、後続フェーズを支援。',
      vi: 'Quản lý quan hệ khách hàng tại Mỹ, Nhật Bản, Singapore, Hồng Kông, Indonesia, UAE và Úc. Là đầu mối chính về tài khoản và điều phối dự án cho **Idle Game (Nhật Bản, hơn 147.000 USD)**, thống nhất kỳ vọng của khách hàng với đội triển khai và hỗ trợ các giai đoạn tiếp theo.',
    },
  'Fragrance Brand Contracts, Ops & Internal AI Bot': {
    ja: 'Fragrance Brandの契約・業務と社内AIボット',
    vi: 'Hợp đồng Fragrance Brand, vận hành & bot AI nội bộ',
  },
  'Coordinated commercial terms, Singapore law/SIAC arbitration, and Indonesian COR tax documentation for **Fragrance Brand (~$10,000)**. Supported feasibility, proposals, and NDAs, and built an **internal AI chatbot** to retrieve service offerings and case studies faster.':
    {
      ja: '**Fragrance Brand（約10,000米ドル）**の商務条件、シンガポール法・SIAC仲裁、インドネシアのCOR税務書類を調整。実現可能性の検討、提案書、NDAを支援し、サービス内容と事例を素早く検索できる**社内AIチャットボット**を構築。',
      vi: 'Điều phối điều khoản thương mại, luật Singapore/trọng tài SIAC và hồ sơ thuế COR của Indonesia cho **Hãng nước hoa (~10.000 USD)**. Hỗ trợ đánh giá khả thi, đề xuất và NDA; xây dựng **chatbot AI nội bộ** giúp tra cứu dịch vụ và case study nhanh hơn.',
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
  'May 2025 – Sep 2025': {
    ja: '2025年5月～9月',
    vi: '05/2025 – 09/2025',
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
  'Feb 2022 – Apr 2025': {
    ja: '2022年2月～4月',
    vi: '02/2022 – 04/2025',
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
  'Engagement within the Solana hub ecosystem around Web3 builders, projects, and community initiatives.':
    {
      ja: 'Solana hubエコシステムにおける、Web3ビルダー、プロジェクト、コミュニティ活動への参加。',
      vi: 'Tham gia hệ sinh thái Solana hub cùng các builder, dự án và hoạt động cộng đồng Web3.',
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
  'Idle Game and Fragrance Brand are highlighted below as featured case studies, alongside Fintech Company, Pokemon Website, Tourism Platform, Solana hub, and Web3 Cybersecurity. Select any project to open its dedicated subpage.':
    {
      ja: 'Idle GameとFragrance Brandを注目事例として紹介し、Fintech Company、Pokemon Website、Tourism Platform、Solana hub、Web3 Cybersecurityも掲載しています。各プロジェクトを選ぶと詳細ページが開きます。',
      vi: 'Idle Game và Fragrance Brand là hai case study tiêu biểu, bên cạnh Công ty Fintech, Pokemon Website, Tourism Platform, Solana hub và Web3 Cybersecurity. Chọn một dự án để mở trang chi tiết.',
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
  'Bachelor of Engineering in Information Technology • GPA: 3.07 / 4.0': {
    ja: '情報技術学士 • GPA 3.07 / 4.0',
    vi: 'Cử nhân Công nghệ Thông tin • GPA: 3.07 / 4.0',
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
};
