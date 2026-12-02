/* ==========================================================================
   ReachFox B2B Redesign — Realistic Product Dataset & Mock Intelligence
   Matches all real user projects, leads, tabs, billing tiers & workflows.
   ========================================================================== */

window.RF_DATA = {
  user: {
    phone: '191****2082',
    rawPhone: '19182042082',
    username: 'phone-2082',
    displayName: 'ReachFox 用户',
    email: 'ops@luxyhairextension.com',
    timezone: 'Asia/Shanghai (UTC+8)',
    language: 'zh',
    plan: 'Pro',
    planCycle: 'annual',
    planQuotaPct: 97,
    planQuotaLeft: 340258,
    planQuotaTotal: 350000,
    bonusQuotaPct: 100,
    bonusQuotaLeft: 20000,
    bonusQuotaTotal: 20000,
    slotLimit: 5,
    dates: {
      periodEnd: '2026/12/27 01:49',
      nextGrant: '2026/12/27 01:49',
      serviceEnd: '2027/10/27 01:49',
      bonusEnd: '2026/12/27 01:49'
    },
    connectedEmail: {
      connected: false,
      signatureReady: false,
      address: '',
      provider: '',
      lastSync: '未连接',
      signatureMode: 'card',
      sigName: 'Matthew Chen',
      sigTitle: 'Export Sales',
      sigCompany: 'LuxyHairExtension',
      sigContact: 'www.luxyhairextension.com',
      sigImage: '',
      signature: 'Matthew Chen · Export Sales\nLuxyHairExtension\nwww.luxyhairextension.com'
    }
  },

  announcements: [
    {
      id: 'ann-1',
      title: 'B2B 潜在客户筛选与商业关系图谱上线',
      date: '2026-11-28',
      tag: '功能更新',
      read: false,
      body: '现已支持按采购时间、采购记录与供应商数量组合筛选采购商，并在企业情报抽屉中查看 3 层上下游供应链关系图谱。'
    },
    {
      id: 'ann-2',
      title: '邮件起草 Agent 支持批量样稿对话精修',
      date: '2026-11-21',
      tag: '效率提升',
      read: false,
      body: '在「智能跟进 → 邮箱触达 → 批量起草」中，可直接用自然语言或快捷指令调整开发信语气、长度与产品卖点，预览确认后安全发送。'
    },
    {
      id: 'ann-3',
      title: 'Pro 及 ProMax 套餐年付享 8 折与每月额外赠送额度',
      date: '2026-11-10',
      tag: '服务通知',
      read: true,
      body: '订阅 Pro 年付每月可享 350,000 基础额度 + 20,000 赠送额度，支持最多 5 个并发 B2B 客户开发项目槽位。'
    }
  ],

  projects: [
    {
      id: 'proj-luxy',
      name: 'LuxyHairExtension 假发北美拓客',
      rawTitle: 'www.luxyhairextension.com 是我的独立站官网',
      targetMarkets: ['美国', '加拿大'],
      mainProducts: ['Hair extensions', 'Wigs', 'Tape-ins', 'Wefts'],
      status: 'paused', // paused | running | completed | empty
      elapsed: '10 分 4 秒',
      lastUpdated: '12/1 19:24',
      counts: { all: 1658, recent: 537, multi: 718, fewSuppliers: 1443, excluded: 148 },
      profile: {
        companyName: 'LuxyHairExtension',
        country: '', // intentionally empty so user can complete it & see live score jump!
        website: 'https://www.luxyhairextension.com',
        products: 'Hair extensions, wigs (wefts, tape-ins, K-tips, I-tips, halo extensions, clip-ins)',
        productsList: ['Hair extensions', 'wigs'],
        seriesList: ['Wefts', 'Tape-ins', 'K-tips', 'I-tips', 'Halo extensions', 'Clip-ins'],
        specsList: [
          'Choose your length, shade and texture.',
          'Material, attachment structure, shade, length, net hair weight and what is included in each set or pack'
        ],
        certifications: '',
        customerTypes: 'individual, salon, business',
        customerTypesList: ['individual', 'salon', 'business'],
        advantages: 'All reviews are from real customers.；it’s still silky smooth with no shedding or tangles. It doesn’t feel heavy；Love how easy install was and how it blends so easy.；it lasts a long time and color matches perfectly',
        exportMarkets: '',
        moqCapacity: 'You can submit an individual or salon quote request now；If you are sourcing for a salon or business, include the required quantities, pack format and any specifications your installer needs.；For a salon request, list quantities by method and shade, the preferred pack format, and any target delivery date.',
        deliveryList: [
          'You can submit an individual or salon quote request now',
          'If you are sourcing for a salon or business, include the required quantities, pack format and any specifications your installer needs.',
          'For a salon request, list quantities by method and shade, the preferred pack format, and any target delivery date.'
        ],
        files: [],
        crawlSources: [
          {
            type: '网页正文',
            status: '已读取',
            title: '官网首页 · 核心品类与口碑摘要',
            url: 'https://www.luxyhairextension.com',
            fields: ['企业名称', '主营产品', '核心优势', '产品系列', '产品规格'],
            excerpt: 'LuxyHairExtension — Remy human hair extensions & wigs across Wefts, Tape-ins, K-tips, I-tips, Halo extensions and Clip-ins. Choose your length, shade and texture with seamless blend and zero shedding.'
          },
          {
            type: '产品页面正文',
            status: '已读取',
            title: '关于我们 · 目标客户与沙龙定制说明',
            url: 'https://www.luxyhairextension.com/pages/about',
            fields: ['目标客户类型', '产品规格', '生产与交付能力'],
            excerpt: 'Serving individual stylists, salon chains, and B2B beauty businesses. Salon quote requests specify quantities by method & shade, preferred pack format, net hair weight, and target delivery date.'
          },
          {
            type: '产品页面正文',
            status: '已读取',
            title: '联系与询盘页 · 产品品类确认',
            url: 'https://www.luxyhairextension.com/pages/contact',
            fields: ['主营产品'],
            excerpt: 'Submit an individual or salon quote request for custom hair extensions and wigs. Dedicated B2B support for salon buyers and wholesale partners.'
          }
        ]
      },
      params: [
        { k: '主营产品', v: 'Hair extensions / Wigs' },
        { k: '目标采购方', v: '美妆批发商、沙龙供应链、进口商' },
        { k: '目标市场', v: '美国、加拿大' },
        { k: '核心产品词', v: 'wig, hair extension, human hair, braiding' },
        { k: '采购信号', v: '近 90 天有提单记录 / 供应商 ≤ 5 家' },
        { k: '优先联系人', v: '采购总监 / 品牌创始人 / 供应链经理' }
      ],
      executionSteps: [
        { label: '读取官网 https://www.luxyhairextension.com 提取产品与定位', status: 'done', duration: '2.1s' },
        { label: '匹配 HS 编码 6704.11 / 6704.20 及北美近 12 个月提单数据', status: 'done', duration: '3.4s' },
        { label: '按「近期采购」「多次采购」「供应商较少」打标并过滤纯货代噪声', status: 'done', duration: '4.8s' },
        { label: '已保存 1,658 家候选企业，暂停等待确认是否继续深挖剩余批次', status: 'paused', duration: '10m 4s' }
      ],
      messages: [
        {
          role: 'user',
          text: 'www.luxyhairextension.com 是我的独立站官网，请你帮我整理企业画像并开始开发北美 B2B 采购商。',
          time: '19:14'
        },
        {
          role: 'agent',
          time: '19:24',
          duration: '用时 6 秒 · 已读取官网 3 个页面',
          summary: '已基于官网整理基础企业画像（主营真人发接发与假发，面向美发沙龙及批发渠道），并按北美采购商画像启动了首轮海关提单与企业情报检索。当前已保留 **1,658 家**候选企业，系统已自动暂停便于你先核验这批名单质量。',
          showResultCard: true
        }
      ],
      advisorMessages: [
        {
          role: 'user',
          text: '北美真人发接发市场目前 B2B 切入哪个细分渠道更容易拿到首单？关税和认证有哪些要注意？',
          time: '19:30'
        },
        {
          role: 'agent',
          time: '19:31',
          summary: '基于你的独立站定位（多规格 Wefts / Tape-ins / Clip-ins 与小单定制），建议优先切入**美国中型连锁沙龙供应链与区域美妆批发商**（年采购 15–80 票，现有供应商 1–4 家），避开纯电商超低价内卷。',
          cards: [
            { title: '高转化细分渠道', body: '1) 加州/佐治亚/纽约州美妆用品批发商（如 Beauty Supply Wholesalers）\n2) 拥有 3–20 家门店的精品美发沙龙采购主管\n3) 正在拓展自有品牌（Private Label）的海外发饰 DTC 品牌' },
            { title: 'HS 编码与合规要点', body: '核心税号：6704.20（真人发制品）、6704.11（化纤全头套）。需准备清晰原产地证、商业发票及成分声明（100% Human Hair 避免清关查验滞留）。' },
            { title: '首单破冰钩子建议', body: '开发信不要一上来发完整目录，建议突出「色板寄样（Color Ring Sample）」+「20 套低 MOQ 试单」+「7 天快速补货」，回复率通常高出 2.4 倍。' }
          ]
        }
      ]
    },
    {
      id: 'proj-agri',
      name: '农用机械 · 拖拉机与收割机出海',
      rawTitle: '我是做农用机械的公司，请你帮我找采购商，我的商品是农用拖拉机，收割机',
      targetMarkets: ['巴西', '阿根廷', '南非', '泰国'],
      mainProducts: ['Agricultural Tractors (50-120HP)', 'Combine Harvesters'],
      status: 'completed',
      elapsed: '6 分 18 秒',
      lastUpdated: '11/29 15:40',
      counts: { all: 412, recent: 146, multi: 189, fewSuppliers: 294, excluded: 31 },
      profile: {
        companyName: '华沃农机装备制造有限公司',
        country: '中国 · 山东潍坊',
        website: 'https://www.huawo-agri.example.com',
        products: '50-120HP 轮式农用拖拉机、玉米/水稻联合收割机及配套农具',
        customerTypes: '区域农机总代理、农业合作社采购联盟、大型农场设备商',
        advantages: 'CE/ISO9001 认证齐全；核心发动机提供 2 年海外联保与 48 小时配件直发；支持 SKD 散件组装降关税。',
        exportMarkets: '东南亚、南美、南部非洲',
        moqCapacity: '整机 2 台起订（1×40HQ 可装 4 台），月产能 260 台',
        files: [
          { name: '2026_华沃农机海外出口产品手册.pdf', size: '8.4 MB', updated: '2026-11-28', status: '已解析' }
        ],
        crawlSources: [
          { title: '上传手册 · 拖拉机马力段与整机参数表', url: '#catalog', fields: ['主营产品', '认证资质', '交期产能'] }
        ]
      },
      params: [
        { k: '主营产品', v: '50-120HP 拖拉机、联合收割机' },
        { k: '目标采购方', v: '农机进口代理商、农场设备经销商' },
        { k: '目标市场', v: '巴西、阿根廷、南非、泰国' },
        { k: '核心产品词', v: 'agricultural tractor, harvester, farm machinery' },
        { k: '采购信号', v: '近 180 天有整机或农具进口提单' },
        { k: '优先联系人', v: '进口采购总监 / 总经理' }
      ],
      executionSteps: [
        { label: '解析《2026 华沃农机海外出口产品手册.pdf》提取机型与认证卖点', status: 'done', duration: '3.2s' },
        { label: '检索 HS 8701.93 / 8433.51 南美与东南亚近一年活跃农机进口商', status: 'done', duration: '5.5s' },
        { label: '已完成 412 家精准经销商入库与联系人富化', status: 'done', duration: '6m 18s' }
      ],
      messages: [
        {
          role: 'user',
          text: '我是做农用机械的公司，主营 50-120 马力农用拖拉机和联合收割机，帮我找南美和东南亚有稳定进口记录的农机代理商。',
          time: '15:32'
        },
        {
          role: 'agent',
          time: '15:40',
          duration: '用时 6 分 18 秒 · 本轮已完成',
          summary: '本轮围绕 HS 8701.93 与 8433.51 完成了南美（巴西、阿根廷）及东南亚（泰国）农机进口商检索，共筛出 **412 家**有效采购商，其中 **146 家**近 90 天有整机提单记录。',
          showResultCard: true
        }
      ],
      advisorMessages: [
        {
          role: 'user',
          text: '出口巴西和泰国做农机代理商开发，SKD 组装和配件保障怎么在第一封邮件里讲最打动对方？',
          time: '15:45'
        },
        {
          role: 'agent',
          time: '15:46',
          summary: '南美与东南亚农机经销商最担心的不是裸机出厂价，而是**旺季停机缺配件**与**整机高额进口税**。建议首封邮件直接亮出「核心易损件随柜赠送 3% + SKD 关税测算对比」。',
          cards: [
            { title: '巴西市场切入策略', body: '巴西对整机农机进口税及工业产品税较高，强调 SKD 散件发运与本地化总装技术支持，可显著降低经销商落地成本。' },
            { title: '泰国/东南亚痛点', body: '水稻田作业环境潮湿泥泞，突出四驱防滑桥密封工艺与 48 小时曼谷/空运急件响应承诺。' }
          ]
        }
      ]
    },
    {
      id: 'proj-med',
      name: '医美设备 · 东南亚渠道开发',
      rawTitle: '我是做医美设备的，请你帮我找东南亚的客户',
      targetMarkets: ['新加坡', '马来西亚', '泰国', '越南'],
      mainProducts: ['Diode Laser 808nm', 'HIFU Lifting System', 'Hydra Facial'],
      status: 'completed',
      elapsed: '4 分 52 秒',
      lastUpdated: '11/25 11:15',
      counts: { all: 286, recent: 94, multi: 128, fewSuppliers: 210, excluded: 19 },
      profile: {
        companyName: '星澜光电医美科技',
        country: '中国 · 广东深圳',
        website: 'https://www.xinglan-med.example.com',
        products: '808nm 半导体冰点脱毛仪、超声刀抗衰设备、多维水光美容仪',
        customerTypes: '东南亚医美连锁诊所、医疗器械持证代理商、SPA 仪器分销商',
        advantages: 'ISO13485 医疗质量体系、CE/FDA 注册资料完备，支持 OEM/ODM 外观定制与临床操作视频培训。',
        exportMarkets: '新加坡、马来西亚、泰国、越南',
        moqCapacity: '支持单台样机测试，批量交期 10 天',
        files: [
          { name: '星澜医美设备_东南亚合规资质清单.pdf', size: '3.2 MB', updated: '2026-11-24', status: '已解析' }
        ],
        crawlSources: []
      },
      params: [
        { k: '主营产品', v: '808nm 激光脱毛、HIFU 抗衰仪' },
        { k: '目标采购方', v: '医美器械代理商、连锁皮肤科诊所' },
        { k: '目标市场', v: '新加坡、马来西亚、泰国、越南' },
        { k: '核心产品词', v: 'aesthetic laser, beauty machine, medical spa distributor' },
        { k: '采购信号', v: '有医疗美容仪器进口或持证经销记录' },
        { k: '优先联系人', v: '器械采购负责人 / 诊所创始人' }
      ],
      executionSteps: [
        { label: '梳理东南亚 HSA/MDA/TFDA 医美器械准入资质标签', status: 'done', duration: '2.6s' },
        { label: '交叉比对 HS 9018.90 提单与本地持证医美分销商名录', status: 'done', duration: '4m 50s' }
      ],
      messages: [
        {
          role: 'user',
          text: '我是做医美设备的，主营 808 激光脱毛和 HIFU，请你帮我找东南亚的持证代理商和连锁诊所客户。',
          time: '11:10'
        },
        {
          role: 'agent',
          time: '11:15',
          duration: '用时 4 分 52 秒 · 本轮已完成',
          summary: '已为你在新加坡、马来西亚、泰国和越南筛选出 **286 家**医美设备代理商与高端连锁皮肤科采购方，其中 **94 家**近 90 天存在高频仪器/耗材采购动作。',
          showResultCard: true
        }
      ],
      advisorMessages: [
        {
          role: 'user',
          text: '东南亚四国中，哪个国家对光电医美仪器的注册周期最短、适合先跑通代理商？',
          time: '11:20'
        },
        {
          role: 'agent',
          time: '11:21',
          summary: '建议以**马来西亚（MDA）和泰国（TFDA）**作为首批突破口，本地连锁医美诊所数量增长快，且持证代理商对 ISO13485 + CE 文件接受度高。',
          cards: [
            { title: '优先国别排序', body: '1) 泰国：曼谷医美消费强劲，代理商采购客单价高\n2) 马来西亚：华人渠道沟通高效，MDA 注册流程透明\n3) 新加坡：品牌背书强，但 HSA 审查较严' }
          ]
        }
      ]
    }
  ],

  leadsByProject: {
    'proj-luxy': [
      {
        id: 'lead-eve',
        name: 'EVE HAIR INC.',
        outreachChannels: ['email'],
        localName: 'Eve Hair, Inc.',
        address: 'Lakewood, CA 90712, United States',
        country: '美国',
        countryCode: 'USA',
        website: 'evehairinc.com',
        verified: true,
        priority: 'exact',
        priorityLabel: '优先线索',
        tags: ['近期采购', '多次采购'],
        segments: ['all', 'recent', 'multi'],
        matchReason: '命中已确认产品关键词或译词：wig / hair extensions，且近 90 天存在连续补货提单。',
        hitCategory: '假发 / 接发',
        hitProduct: 'SYNTHETIC & HUMAN HAIR WIG',
        hsCode: '67041100',
        summaryEn: 'Wholesaler for premium wigs, extensions & beauty accessories supplying regional retail stores and salons across California and the US West Coast.',
        summaryZh: '美国加州高端假发、接发及美发配件批发商，长期面向美西线下美妆零售门店及连锁沙龙供货，产品线涵盖真人发与化纤接发。',
        trades: 49,
        suppliers: 4,
        lastTrade: '2026-11-04',
        recencyDays: 27,
        amountUsd: 3440578.66,
        totalShipments: 885,
        totalSuppliers: 39,
        operatingStatus: 'Active',
        orgType: 'Corporate',
        founded: '2014',
        employees: '50–120 人',
        industry: 'Wholesale of Beauty & Hair Supplies (NAICS 424210)',
        contactsCount: { email: 10, otherEmail: 6, linkedin: 13, phone: 4, social: 6 },
        socialChannels: [
          { channel: 'LinkedIn', handle: 'linkedin.com/company/eve-hair-inc', url: 'https://linkedin.com' },
          { channel: 'Facebook', handle: 'facebook.com/evehairinc', url: 'https://facebook.com' },
          { channel: 'WhatsApp', handle: '+1 (562) 809-4410', url: 'https://wa.me/15628094410' },
          { channel: 'Instagram', handle: '@evehair_official', url: 'https://instagram.com' }
        ],
        phones: [
          { number: '+1 (562) 809-4410', waStatus: '未核验' },
          { number: '+1 (562) 809-4418', waStatus: '未核验' }
        ],
        people: [
          { name: 'Grace Kim', title: 'VP of Merchandising & Sourcing', priority: true, email: 'grace.kim@evehairinc.com', linkedin: 'LinkedIn', region: 'Lakewood, CA' },
          { name: 'Daniel Park', title: 'Supply Chain Manager', priority: true, email: 'd.park@evehairinc.com', linkedin: 'LinkedIn', region: 'Los Angeles, CA' },
          { name: 'Sophia Alvarez', title: 'Wholesale Buyer · Extensions', priority: false, email: 'sophia@evehairinc.com', linkedin: 'LinkedIn', region: 'Orange County, CA' }
        ],
        webEmails: [
          { email: 'purchasing@evehairinc.com', level: '高优先级 · 采购公共箱', source: '企业官网 Contact 页', verified: false },
          { email: 'sales@evehairinc.com', level: '常规 · 业务箱', source: '公开商业目录', verified: false }
        ],
        products: [
          { name: 'Synthetic & Human Hair Wig', hs: '67041100', count: 312, share: 35, countries: '中国 / 印尼', weight: '42,180 kg', amount: '$1,392,400', latest: '2026-11-04' },
          { name: 'Human Hair Wefts & Bundles', hs: '67042000', count: 248, share: 28, countries: '中国 / 越南', weight: '26,410 kg', amount: '$1,128,900', latest: '2026-10-29' },
          { name: 'Braiding Hair Extensions', hs: '67041900', count: 164, share: 19, countries: '中国 / 韩国', weight: '19,820 kg', amount: '$534,120', latest: '2026-10-18' },
          { name: 'Clip-in & Tape-in Hair Sets', hs: '67042000', count: 96, share: 11, countries: '中国', weight: '8,240 kg', amount: '$268,400', latest: '2026-09-25' },
          { name: 'Hair Care & Styling Accessories', hs: '96151900', count: 65, share: 7, countries: '中国 / 韩国', weight: '5,100 kg', amount: '$116,758', latest: '2026-09-12' }
        ],
        importTrend: [
          { m: '12月', trades: 64, usd: 248, kg: 6.4 },
          { m: '1月', trades: 58, usd: 215, kg: 5.9 },
          { m: '2月', trades: 46, usd: 180, kg: 4.8 },
          { m: '3月', trades: 72, usd: 290, kg: 7.5 },
          { m: '4月', trades: 81, usd: 326, kg: 8.4 },
          { m: '5月', trades: 77, usd: 304, kg: 7.9 },
          { m: '6月', trades: 69, usd: 274, kg: 7.1 },
          { m: '7月', trades: 84, usd: 342, kg: 8.8 },
          { m: '8月', trades: 91, usd: 378, kg: 9.5 },
          { m: '9月', trades: 86, usd: 349, kg: 9.1 },
          { m: '10月', trades: 92, usd: 368, kg: 9.6 },
          { m: '11月', trades: 65, usd: 166, kg: 6.2 }
        ],
        shipments: [
          { date: '2026-11-04', supplier: 'QINGDAO MEIYUAN HAIR PRODUCTS CO.', product: 'HUMAN HAIR EXTENSIONS WEFT', route: 'Qingdao → Los Angeles', qty: '1,420 kg', amount: '$48,600' },
          { date: '2026-10-29', supplier: 'XUCHANG HONGTAI HAIR CO., LTD.', product: 'SYNTHETIC LACE FRONT WIG', route: 'Shanghai → Long Beach', qty: '2,180 kg', amount: '$61,200' },
          { date: '2026-10-18', supplier: 'QINGDAO SHENGHUA HAIR ARTS', product: 'TAPE-IN HUMAN HAIR SET', route: 'Qingdao → Los Angeles', qty: '860 kg', amount: '$39,800' }
        ],
        relations: {
          upstreamCount: 25,
          downstreamCount: 12,
          tier1Suppliers: [
            { id: 's1', name: 'QINGDAO MEIYUAN HAIR PRODUCTS', country: '中国', trades: 126, amountUsd: 1185000, weightKg: 34200, share: '24%', products: 8, hs: '6704.20', productFocus: 'Remy Human Hair Wefts & Tape-ins', latest: '2026-11-04', insight: 'EVE HAIR 第一大核心接发供应商，近 12 个月连续月度出货，占比 24%。' },
            { id: 's2', name: 'XUCHANG HONGTAI HAIR CO.', country: '中国', trades: 94, amountUsd: 1420000, weightKg: 41600, share: '18%', products: 6, hs: '6704.11', productFocus: 'Synthetic Lace Front Wigs', latest: '2026-10-29', insight: '许昌主力化纤/蕾丝假发代工厂，客单货值高、与 EVE HAIR 合作超 4 年。' },
            { id: 's3', name: 'VIETNAM GOLDEN SILK HAIR', country: '越南', trades: 41, amountUsd: 628000, weightKg: 11400, share: '9%', products: 4, hs: '6704.20', productFocus: 'Raw Bulk Hair & Bundles', latest: '2026-11-11', insight: '东南亚补充原发供应商，近期刚完成大额原发束补单。' }
          ],
          tier2Buyers: [
            { id: 'b1', parentIds: ['s1', 's2'], name: 'GLAMOUR STRANDS SUPPLY LLC', country: '美国', trades: 78, amountUsd: 964000, weightKg: 21500, share: '共享 2 家核心厂', products: 5, hs: '6704.20', productFocus: 'Salon Human Hair Extensions', latest: '2026-10-22', added: false, insight: '同时向青岛美源与许昌宏泰采购，品类与 EVE HAIR 重合度达 86%，为高潜同源买家。' },
            { id: 'b2', parentIds: ['s1'], name: 'ATLANTA CROWN BEAUTY WHOLESALE', country: '美国', trades: 53, amountUsd: 1290000, weightKg: 29800, share: '同源高频采购', products: 4, hs: '6704.20', productFocus: 'Wefts & Clip-in Hair Sets', latest: '2026-11-08', added: false, insight: '美东南连锁美发批发商，单票货值更高，与 EVE HAIR 共享青岛主力供应商。' },
            { id: 'b3', parentIds: ['s2', 's3'], name: 'BELLEZA SALON DISTRIBUTORS', country: '美国', trades: 44, amountUsd: 540000, weightKg: 15600, share: '同源区域分销', products: 4, hs: '6704.11', productFocus: 'Wigs & Braiding Extensions', latest: '2026-09-29', added: false, insight: '德州与加州双仓分销商，近 90 天保持稳定海运提单。' }
          ],
          tier3Suppliers: [
            { id: 't1', parentIds: ['b1', 'b2'], name: 'HENAN RUIXIANG HAIR MFG', country: '中国', trades: 62, amountUsd: 780000, weightKg: 19400, share: '同品类竞对厂', products: 7, hs: '6704.20', productFocus: 'Hand-Tied & Machine Wefts', latest: '2026-10-19', insight: '同时服务 GLAMOUR STRANDS 与 ATLANTA CROWN 的同类接发源头厂，可作为竞品定价参照。' },
            { id: 't2', parentIds: ['b2', 'b3'], name: 'SHANDONG LINGYUN HAIR ARTS', country: '中国', trades: 47, amountUsd: 912000, weightKg: 14200, share: '二级关联厂', products: 5, hs: '6704.20', productFocus: 'Invisible Tape-in & K-tip', latest: '2026-11-03', insight: '青岛隐形无痕接发专业厂，高客单价产品占比高，可继续向下穿透挖掘北美沙龙客户。' }
          ]
        }
      },
      {
        id: 'lead-beauty-element',
        name: 'BEAUTY ELEMENT CO.',
        outreachChannels: ['email', 'whatsapp'],
        localName: 'Beauty Element Corporation',
        address: 'Miami Gardens, FL 33056, United States',
        country: '美国',
        countryCode: 'USA',
        website: 'beautyelement.com',
        verified: true,
        priority: 'exact',
        priorityLabel: '优先线索',
        tags: ['近期采购', '供应商较少'],
        segments: ['all', 'recent', 'fewSuppliers'],
        matchReason: '命中关键词 hair extension / braids，现有供应商仅 2 家，切入空间大。',
        hitCategory: '假发 / 美发批发',
        hitProduct: 'HUMAN HAIR EXTENSIONS & BRAIDS',
        hsCode: '67042000',
        summaryEn: 'Medium-sized US wholesaler of perfume, wigs, hair extensions, and salon cosmetics serving Florida and East Coast beauty supply chains.',
        summaryZh: '美国佛罗里达州中型香水、假发及接发批发商，面向美东美妆百货与沙龙供应链供货，当前直接合作发制品工厂仅 2 家。',
        trades: 34,
        suppliers: 2,
        lastTrade: '2026-11-12',
        recencyDays: 19,
        amountUsd: 1286400.00,
        totalShipments: 214,
        totalSuppliers: 9,
        operatingStatus: 'Active',
        orgType: 'Corporation',
        founded: '2011',
        employees: '25–60 人',
        industry: 'Wholesale of Perfume, Cosmetics & Hair Goods',
        contactsCount: { email: 7, otherEmail: 3, linkedin: 8, phone: 2, social: 4 },
        socialChannels: [
          { channel: 'LinkedIn', handle: 'linkedin.com/company/beauty-element', url: 'https://linkedin.com' },
          { channel: 'Facebook', handle: 'facebook.com/beautyelementmiami', url: 'https://facebook.com' },
          { channel: 'WhatsApp', handle: '+1 (305) 621-8830', url: 'https://wa.me/13056218830' },
          { channel: 'Instagram', handle: '@beautyelementmiami', url: 'https://instagram.com' }
        ],
        phones: [{ number: '+1 (305) 621-8830', waStatus: '已核验' }],
        people: [
          { name: 'Elena Morales', title: 'Head of Buying', priority: true, email: 'elena.m@beautyelement.com', linkedin: 'LinkedIn', region: 'Miami, FL' },
          { name: 'Marcus Grant', title: 'Import Coordinator', priority: false, email: 'mgrant@beautyelement.com', linkedin: 'LinkedIn', region: 'Miami, FL' }
        ],
        webEmails: [
          { email: 'buyers@beautyelement.com', level: '高优先级 · 采购部', source: '官网 Wholesale 页', verified: true }
        ],
        products: [
          { name: 'Human Hair Extensions Wefts', hs: '67042000', count: 118, share: 55, countries: '中国', weight: '14,200 kg', amount: '$760,000', latest: '2026-11-12' },
          { name: 'Braiding & Crochet Hair', hs: '67041900', count: 64, share: 30, countries: '中国 / 印尼', weight: '9,100 kg', amount: '$346,400', latest: '2026-10-08' },
          { name: 'Salon Styling Tools', hs: '85163200', count: 32, share: 15, countries: '中国', weight: '3,400 kg', amount: '$180,000', latest: '2026-09-21' }
        ],
        importTrend: [
          { m: '12月', trades: 16, usd: 92, kg: 1.9 }, { m: '1月', trades: 14, usd: 84, kg: 1.7 },
          { m: '2月', trades: 12, usd: 76, kg: 1.5 }, { m: '3月', trades: 19, usd: 112, kg: 2.3 },
          { m: '4月', trades: 21, usd: 124, kg: 2.6 }, { m: '5月', trades: 18, usd: 108, kg: 2.2 },
          { m: '6月', trades: 17, usd: 98, kg: 2.0 }, { m: '7月', trades: 22, usd: 132, kg: 2.8 },
          { m: '8月', trades: 24, usd: 142, kg: 3.1 }, { m: '9月', trades: 20, usd: 118, kg: 2.5 },
          { m: '10月', trades: 18, usd: 110, kg: 2.4 }, { m: '11月', trades: 13, usd: 90, kg: 1.8 }
        ],
        shipments: [
          { date: '2026-11-12', supplier: 'QINGDAO JINMEI HAIR CO.', product: 'REMY HUMAN HAIR TAPE-IN', route: 'Qingdao → Miami', qty: '640 kg', amount: '$36,200' }
        ],
        relations: {
          upstreamCount: 9,
          downstreamCount: 6,
          tier1Suppliers: [
            { id: 's1', name: 'QINGDAO JINMEI HAIR CO.', country: '中国', trades: 88, share: '61%', products: 5, hs: '6704.20', productFocus: 'Remy Tape-in & Weft Extensions', latest: '2026-11-12', insight: 'Beauty Element 最主要真人发供货厂，承接 61% 接发订单。' },
            { id: 's2', name: 'XUCHANG EVERGREEN HAIR', country: '中国', trades: 56, share: '39%', products: 4, hs: '6704.19', productFocus: 'Braiding & Crochet Hair', latest: '2026-10-08', insight: '许昌编发与化纤接发供货商，占比 39%。' }
          ],
          tier2Buyers: [
            { id: 'b1', parentIds: ['s1'], name: 'SUNSHINE SALON DISTRIBUTIONS', country: '美国', trades: 42, share: '同源沙龙批发', products: 3, hs: '6704.20', productFocus: 'Human Hair Wefts', latest: '2026-10-15', added: false, insight: '佛州同区域沙龙供应链买家，与 Beauty Element 共享青岛金美工厂。' },
            { id: 'b2', parentIds: ['s1', 's2'], name: 'ORLANDO LUXE BEAUTY SUPPLY', country: '美国', trades: 31, share: '共享 2 家核心厂', products: 4, hs: '6704.20', productFocus: 'Extensions & Braids', latest: '2026-09-30', added: false, insight: '美东中型多门店美妆批发商，稳定季度补货。' }
          ],
          tier3Suppliers: [
            { id: 't1', parentIds: ['b1', 'b2'], name: 'QINGDAO HENGSHENG HAIR TECH', country: '中国', trades: 39, share: '二级穿透工厂', products: 5, hs: '6704.20', productFocus: 'Salon Color-Ring Extensions', latest: '2026-10-12', insight: '美东接发批发圈高频出现的同类发制品工厂。' }
          ]
        }
      },
      {
        id: 'lead-limitless',
        name: 'LIMITLESS USA INC. (DBA AIRA)',
        outreachChannels: [],
        localName: 'Limitless USA Inc.',
        address: '1060 Harbor Village Dr, Los Angeles, CA 90710, United States',
        country: '美国',
        countryCode: 'USA',
        website: 'airahair.com',
        verified: true,
        priority: 'exact',
        priorityLabel: '优先线索',
        tags: ['近期采购', '多次采购'],
        segments: ['all', 'recent', 'multi'],
        matchReason: '已自动清洗原始提单杂乱地址字段；近 12 个月接发类高频采购 680 次。',
        hitCategory: '接发',
        hitProduct: 'HAIR EXTENSIONS',
        hsCode: '67042000',
        summaryEn: 'High-volume Los Angeles importer specializing in salon-grade hair extensions and private-label hair bundles across North America.',
        summaryZh: '洛杉矶高频接发进口商（品牌 AIRA），主打沙龙级真人发接发与自有品牌贴牌分销，年提单频次高达 680 票。',
        trades: 680,
        suppliers: 9,
        lastTrade: '2026-10-09',
        recencyDays: 53,
        amountUsd: 5120800.00,
        totalShipments: 680,
        totalSuppliers: 9,
        operatingStatus: 'Active',
        orgType: 'Corporate',
        founded: '2016',
        employees: '40–90 人',
        industry: 'Hair & Beauty Importer / Private Label',
        contactsCount: { email: 8, otherEmail: 4, linkedin: 6, phone: 3, social: 4 },
        socialChannels: [{ channel: 'Instagram', handle: '@airahair_usa', url: 'https://instagram.com' }],
        phones: [{ number: '+1 (310) 534-9012', waStatus: '未核验' }],
        people: [
          { name: 'Kevin Choi', title: 'Director of Procurement', priority: true, email: 'kchoi@airahair.com', linkedin: 'LinkedIn', region: 'Los Angeles, CA' }
        ],
        webEmails: [{ email: 'airalimites@gmail.com', level: '提单登记箱', source: '海关提单', verified: false }],
        products: [
          { name: 'Remy Hair Extensions', hs: '67042000', count: 490, share: 72, countries: '中国 / 印度', weight: '51,000 kg', amount: '$3,980,000', latest: '2026-10-09' }
        ],
        importTrend: [
          { m: '12月', trades: 55, usd: 410, kg: 4.1 }, { m: '1月', trades: 48, usd: 360, kg: 3.7 },
          { m: '2月', trades: 42, usd: 310, kg: 3.2 }, { m: '3月', trades: 61, usd: 455, kg: 4.6 },
          { m: '4月', trades: 64, usd: 480, kg: 4.9 }, { m: '5月', trades: 59, usd: 440, kg: 4.4 },
          { m: '6月', trades: 54, usd: 405, kg: 4.0 }, { m: '7月', trades: 68, usd: 510, kg: 5.1 },
          { m: '8月', trades: 63, usd: 472, kg: 4.8 }, { m: '9月', trades: 58, usd: 438, kg: 4.3 },
          { m: '10月', trades: 66, usd: 495, kg: 5.0 }, { m: '11月', trades: 42, usd: 345, kg: 3.1 }
        ],
        shipments: [
          { date: '2026-10-09', supplier: 'QINGDAO LUXURY STRANDS LTD.', product: 'HAND-TIED WEFT EXTENSIONS', route: 'Qingdao → Los Angeles', qty: '1,950 kg', amount: '$94,500' }
        ],
        relations: {
          upstreamCount: 9,
          downstreamCount: 4,
          tier1Suppliers: [
            { id: 's1', name: 'QINGDAO LUXURY STRANDS LTD.', country: '中国', trades: 210, share: '31%', products: 6, hs: '6704.20', productFocus: 'Hand-Tied Weft Extensions', latest: '2026-10-09', insight: 'AIRA 品牌主力高端手织发帘工厂，年供货超 200 票。' },
            { id: 's2', name: 'CHENNAI TEMPLE HAIR EXPORTS', country: '印度', trades: 112, share: '16%', products: 3, hs: '6704.20', productFocus: 'Raw Indian Temple Hair', latest: '2026-09-22', insight: '印度原发原料直供商。' }
          ],
          tier2Buyers: [
            { id: 'b1', parentIds: ['s1'], name: 'TORONTO SILK SALON GROUP', country: '加拿大', trades: 39, share: '同源沙龙品牌', products: 3, hs: '6704.20', productFocus: 'Private-Label Extensions', latest: '2026-09-28', added: false, insight: '加拿大高端沙龙贴牌采购商，与 AIRA 共享同一手织发帘工厂。' },
            { id: 'b2', parentIds: ['s1', 's2'], name: 'BEVERLY MANE COLLECTIVE', country: '美国', trades: 58, share: '共享 2 家核心厂', products: 4, hs: '6704.20', productFocus: 'Remy Extensions', latest: '2026-10-02', added: false, insight: '南加州沙龙连锁直采团队，客单价高且对色差要求严格。' }
          ],
          tier3Suppliers: [
            { id: 't1', parentIds: ['b1', 'b2'], name: 'SHANDONG VELVET HAIR MFG', country: '中国', trades: 45, share: '同类高端工厂', products: 4, hs: '6704.20', productFocus: 'Private-Label Wefts', latest: '2026-09-19', insight: '北美贴牌接发客户圈的活跃供应厂。' }
          ]
        }
      },
      {
        id: 'lead-newjigu',
        name: 'NEW JIGU TRADING CORP.',
        outreachChannels: ['linkedin'],
        localName: 'New Jigu Trading Corp.',
        address: 'Edison, NJ 08817, United States',
        country: '美国',
        countryCode: 'USA',
        website: 'newjigutrading.com',
        verified: true,
        priority: 'probable',
        priorityLabel: '潜力采购商',
        tags: ['供应商较少', '多次采购'],
        segments: ['all', 'multi', 'fewSuppliers'],
        matchReason: '供应商仅 2 家且保持稳定季频进口，具备第二供应商切入机会。',
        hitCategory: '假发 / 发饰',
        hitProduct: 'CLIP-IN HAIR EXTENSIONS',
        hsCode: '67042000',
        summaryEn: 'East Coast beauty & hair distributor importing clip-in extensions and salon tools with a lean 2-supplier portfolio.',
        summaryZh: '美东新泽西州美发产品贸易商，长期进口发卡接发片与沙龙工具，目前核心合作工厂仅 2 家。',
        trades: 28,
        suppliers: 2,
        lastTrade: '2026-08-24',
        recencyDays: 99,
        amountUsd: 642000.00,
        totalShipments: 28,
        totalSuppliers: 2,
        operatingStatus: 'Active',
        orgType: 'Corporation',
        founded: '2018',
        employees: '10–30 人',
        industry: 'Beauty Goods Distribution',
        contactsCount: { email: 2, otherEmail: 1, linkedin: 1, phone: 1, social: 5 },
        socialChannels: [{ channel: 'LinkedIn', handle: 'linkedin.com/company/new-jigu', url: 'https://linkedin.com' }],
        phones: [{ number: '+1 (732) 419-2201', waStatus: '未核验' }],
        people: [
          { name: 'Jason Han', title: 'Founder & Buyer', priority: true, email: 'jhan@newjigutrading.com', linkedin: 'LinkedIn', region: 'Edison, NJ' }
        ],
        webEmails: [{ email: 'info@newjigutrading.com', level: '常规', source: '官网', verified: false }],
        products: [
          { name: 'Clip-in Hair Extensions', hs: '67042000', count: 28, share: 100, countries: '中国', weight: '6,800 kg', amount: '$642,000', latest: '2026-08-24' }
        ],
        importTrend: [
          { m: '12月', trades: 2, usd: 48, kg: 0.5 }, { m: '1月', trades: 3, usd: 66, kg: 0.7 },
          { m: '2月', trades: 2, usd: 44, kg: 0.4 }, { m: '3月', trades: 3, usd: 71, kg: 0.8 },
          { m: '4月', trades: 2, usd: 52, kg: 0.5 }, { m: '5月', trades: 3, usd: 68, kg: 0.7 },
          { m: '6月', trades: 4, usd: 89, kg: 0.9 }, { m: '7月', trades: 4, usd: 92, kg: 1.0 },
          { m: '8月', trades: 5, usd: 112, kg: 1.3 }, { m: '9月', trades: 0, usd: 0, kg: 0 },
          { m: '10月', trades: 0, usd: 0, kg: 0 }, { m: '11月', trades: 0, usd: 0, kg: 0 }
        ],
        shipments: [
          { date: '2026-08-24', supplier: 'QINGDAO BRIGHT HAIR CO.', product: 'CLIP-IN HUMAN HAIR', route: 'Qingdao → Newark', qty: '820 kg', amount: '$41,200' }
        ],
        relations: { upstreamCount: 2, downstreamCount: 1, tier1Suppliers: [{ name: 'QINGDAO BRIGHT HAIR CO.', country: '中国', trades: 19, share: '68%', products: 3, latest: '2026-08-24' }], tier2Buyers: [], tier3Suppliers: [] }
      },
      {
        id: 'lead-royal',
        name: 'ROYAL IMPORT & EXPORT CO.',
        outreachChannels: [],
        localName: 'Royal Import & Export Co.',
        address: 'Toronto, ON, Canada',
        country: '加拿大',
        countryCode: 'CAN',
        website: '—',
        verified: true,
        priority: 'normal',
        priorityLabel: '潜在采购商',
        tags: ['供应商较少'],
        segments: ['all', 'fewSuppliers'],
        matchReason: '近期有发制品提单记录，目前供应商仅 1 家，可优先建联了解常规品类与采购周期。',
        hitCategory: '假发',
        hitProduct: 'HAIR WIGS',
        hsCode: '67041100',
        summaryEn: 'Canadian import-export trading company appearing in recent hair goods bills of lading with single-supplier sourcing.',
        summaryZh: '加拿大发制品进出口贸易商，近期有连续假发提单记录，当前仅 1 家供应商。',
        trades: 6,
        suppliers: 1,
        lastTrade: '2026-09-14',
        recencyDays: 78,
        amountUsd: 118500.00,
        totalShipments: 6,
        totalSuppliers: 1,
        operatingStatus: 'Unverified',
        orgType: 'Trading Co.',
        founded: '—',
        employees: '未知',
        industry: 'General Import & Export',
        contactsCount: { email: 1, otherEmail: 0, linkedin: 0, phone: 1, social: 0 },
        socialChannels: [],
        phones: [{ number: '+1 (416) 555-0194', waStatus: '未核验' }],
        people: [],
        webEmails: [{ email: 'ops@royal-impex.ca', level: '待核验', source: '提单记录', verified: false }],
        products: [{ name: 'Hair Wigs Assorted', hs: '67041100', count: 6, share: 100, countries: '中国', weight: '1,400 kg', amount: '$118,500', latest: '2026-09-14' }],
        importTrend: [
          { m: '12月', trades: 0, usd: 0, kg: 0 }, { m: '1月', trades: 1, usd: 19, kg: 0.2 },
          { m: '2月', trades: 0, usd: 0, kg: 0 }, { m: '3月', trades: 1, usd: 21, kg: 0.2 },
          { m: '4月', trades: 0, usd: 0, kg: 0 }, { m: '5月', trades: 1, usd: 18, kg: 0.2 },
          { m: '6月', trades: 1, usd: 22, kg: 0.3 }, { m: '7月', trades: 0, usd: 0, kg: 0 },
          { m: '8月', trades: 1, usd: 19, kg: 0.2 }, { m: '9月', trades: 1, usd: 19.5, kg: 0.3 },
          { m: '10月', trades: 0, usd: 0, kg: 0 }, { m: '11月', trades: 0, usd: 0, kg: 0 }
        ],
        shipments: [],
        relations: { upstreamCount: 1, downstreamCount: 0, tier1Suppliers: [], tier2Buyers: [], tier3Suppliers: [] }
      },
      {
        id: 'lead-dynasty',
        name: 'DYNASTY SHIPPING INC.',
        localName: 'Dynasty Shipping LLC',
        address: 'Compton, CA 90220, United States',
        country: '美国',
        countryCode: 'USA',
        website: 'dynastyshipping.com',
        verified: false,
        priority: 'excluded',
        priorityLabel: '已排除 · 物流货代',
        tags: ['3PL 物流服务商'],
        segments: ['excluded'],
        matchReason: '系统已识别为 3PL 国际物流/货代公司，非终端采购商，已自动归入「已排除」避免浪费触达额度。',
        hitCategory: '物流代理',
        hitProduct: '3PL LOGISTICS',
        hsCode: '67041100',
        summaryEn: '3PL logistics and freight forwarding operator handling beauty cargo shipments; excluded from direct buyer outreach.',
        summaryZh: '第三方国际物流与货运代理企业，仅承运发制品货物而非终端买家，已自动移入已排除名单。',
        trades: 49,
        suppliers: 18,
        lastTrade: '2026-10-15',
        recencyDays: 47,
        amountUsd: 0,
        totalShipments: 49,
        totalSuppliers: 18,
        operatingStatus: 'Excluded',
        orgType: '3PL Logistics',
        founded: '2009',
        employees: '100+',
        industry: 'Freight Forwarding & 3PL',
        contactsCount: { email: 2, otherEmail: 0, linkedin: 3, phone: 1, social: 1 },
        socialChannels: [],
        phones: [],
        people: [],
        webEmails: [],
        products: [],
        importTrend: [],
        shipments: [],
        relations: { upstreamCount: 0, downstreamCount: 0, tier1Suppliers: [], tier2Buyers: [], tier3Suppliers: [] }
      }
    ],
    'proj-agri': [
      {
        id: 'lead-agro-br',
        name: 'AGROFORTE MAQUINAS LTDA',
        outreachChannels: ['email'],
        localName: 'AgroForte Máquinas Agrícolas Ltda',
        address: 'Ribeirão Preto, SP, Brazil',
        country: '巴西',
        countryCode: 'BRA',
        website: 'agrofortemaquinas.com.br',
        verified: true,
        priority: 'exact',
        priorityLabel: '优先线索',
        tags: ['近期采购', '多次采购', '供应商较少'],
        segments: ['all', 'recent', 'multi', 'fewSuppliers'],
        matchReason: '圣保罗核心农机经销商，近 90 天持续进口 75–110HP 拖拉机整机及配件，仅合作 2 家亚洲主机厂。',
        hitCategory: '农用拖拉机',
        hitProduct: 'AGRICULTURAL TRACTOR 90HP 4WD',
        hsCode: '87019300',
        summaryEn: 'Leading regional distributor of 60–120HP tractors and harvesting implements serving sugarcane and soybean farms in São Paulo State.',
        summaryZh: '巴西圣保罗州大型农机代理商，专注 60–120 马力拖拉机及甘蔗/大豆收割配套农具分销，拥有 6 个区域售后网点。',
        trades: 38,
        suppliers: 2,
        lastTrade: '2026-11-18',
        recencyDays: 13,
        amountUsd: 4820000,
        totalShipments: 38,
        totalSuppliers: 2,
        operatingStatus: 'Active',
        orgType: 'Distributor',
        founded: '2008',
        employees: '80–150 人',
        industry: 'Agricultural Machinery Distribution',
        contactsCount: { email: 6, otherEmail: 2, linkedin: 9, phone: 3, social: 3 },
        socialChannels: [
          { channel: 'LinkedIn', handle: 'linkedin.com/company/agroforte-br', url: 'https://linkedin.com' },
          { channel: 'Facebook', handle: 'facebook.com/agrofortemaquinas', url: 'https://facebook.com' },
          { channel: 'WhatsApp', handle: '+55 16 3622-9100', url: 'https://wa.me/551636229100' }
        ],
        phones: [{ number: '+55 16 3622-9100', waStatus: '已核验' }],
        people: [{ name: 'Ricardo Mendes', title: 'Import Director', priority: true, email: 'ricardo@agrofortemaquinas.com.br', linkedin: 'LinkedIn', region: 'São Paulo, BR' }],
        webEmails: [{ email: 'compras@agrofortemaquinas.com.br', level: '高优先级 · 采购部', source: '官网', verified: true }],
        products: [{ name: '4WD Wheeled Tractor 90HP', hs: '87019300', count: 26, share: 68, countries: '中国 / 印度', weight: '185,000 kg', amount: '$3,410,000', latest: '2026-11-18' }],
        importTrend: [
          { m: '12月', trades: 3, usd: 380, kg: 14 }, { m: '1月', trades: 2, usd: 260, kg: 10 },
          { m: '2月', trades: 3, usd: 390, kg: 15 }, { m: '3月', trades: 4, usd: 510, kg: 20 },
          { m: '4月', trades: 3, usd: 390, kg: 15 }, { m: '5月', trades: 4, usd: 520, kg: 20 },
          { m: '6月', trades: 2, usd: 270, kg: 11 }, { m: '7月', trades: 3, usd: 410, kg: 16 },
          { m: '8月', trades: 4, usd: 510, kg: 21 }, { m: '9月', trades: 3, usd: 380, kg: 15 },
          { m: '10月', trades: 4, usd: 490, kg: 19 }, { m: '11月', trades: 3, usd: 310, kg: 14 }
        ],
        shipments: [{ date: '2026-11-18', supplier: 'WEIFANG POWER TRACTOR CO.', product: '90HP 4WD TRACTOR SKD', route: 'Qingdao → Santos', qty: '14,200 kg', amount: '$124,000' }],
        relations: {
          upstreamCount: 2,
          downstreamCount: 4,
          tier1Suppliers: [
            { id: 's1', name: 'WEIFANG POWER TRACTOR CO.', country: '中国', trades: 24, share: '63%', products: 4, hs: '8701.93', productFocus: '90HP 4WD Tractor SKD', latest: '2026-11-18', insight: 'AgroForte 主力中国轮式拖拉机整机及 SKD 供货商。' },
            { id: 's2', name: 'PUNJAB AGRO IMPLEMENTS LTD.', country: '印度', trades: 14, share: '37%', products: 3, hs: '8432.29', productFocus: 'Disc Harrows & Rotavators', latest: '2026-10-05', insight: '配套牵引农具供应商。' }
          ],
          tier2Buyers: [
            { id: 'b1', parentIds: ['s1'], name: 'PAMPA RURAL MAQUINARIA S.A.', country: '阿根廷', trades: 19, share: '南美同源农机代理', products: 3, hs: '8701.93', productFocus: '75-110HP Tractors', latest: '2026-10-21', added: false, insight: '阿根廷农机进口总代，同样采购潍坊 90HP 拖拉机。' },
            { id: 'b2', parentIds: ['s1', 's2'], name: 'SUL AGRO EQUIPAMENTOS LTDA', country: '巴西', trades: 27, share: '共享 2 家核心厂', products: 5, hs: '8701.93', productFocus: 'Tractors & Implements', latest: '2026-11-02', added: false, insight: '巴西南里奥格兰德州农机分销商，采购频次高。' }
          ],
          tier3Suppliers: [
            { id: 't1', parentIds: ['b1', 'b2'], name: 'SHANDONG LUYANG AGRI MACHINERY', country: '中国', trades: 31, share: '南美活跃主机厂', products: 4, hs: '8701.93', productFocus: '80-120HP Farm Tractors', latest: '2026-10-28', insight: '南美农机圈高频出现的同类整机出口厂。' }
          ]
        }
      }
    ],
    'proj-med': [
      {
        id: 'lead-med-th',
        name: 'SIAM DERMA MEDTECH CO., LTD.',
        outreachChannels: [],
        localName: 'Siam Derma MedTech Co., Ltd.',
        address: 'Watthana, Bangkok 10110, Thailand',
        country: '泰国',
        countryCode: 'THA',
        website: 'siamdermamed.co.th',
        verified: true,
        priority: 'exact',
        priorityLabel: '优先线索',
        tags: ['近期采购', '供应商较少'],
        segments: ['all', 'recent', 'fewSuppliers'],
        matchReason: '泰国 TFDA 持证医美设备进口商，服务曼谷 40+ 皮肤科与抗衰诊所。',
        hitCategory: '医美激光设备',
        hitProduct: 'DIODE LASER & HIFU SYSTEM',
        hsCode: '90189090',
        summaryEn: 'TFDA-licensed aesthetic medical device distributor supplying 40+ dermatology clinics across Bangkok and Chiang Mai.',
        summaryZh: '泰国曼谷持证医美医疗器械总代，专注向 40 余家高端皮肤科及医美诊所提供激光脱毛与抗衰仪器。',
        trades: 22,
        suppliers: 2,
        lastTrade: '2026-11-08',
        recencyDays: 23,
        amountUsd: 1460000,
        totalShipments: 22,
        totalSuppliers: 2,
        operatingStatus: 'Active',
        orgType: 'Medical Distributor',
        founded: '2017',
        employees: '30–50 人',
        industry: 'Medical Aesthetic Equipment Distribution',
        contactsCount: { email: 5, otherEmail: 2, linkedin: 6, phone: 2, social: 4 },
        socialChannels: [
          { channel: 'LinkedIn', handle: 'linkedin.com/company/siam-derma', url: 'https://linkedin.com' },
          { channel: 'Facebook', handle: 'facebook.com/siamdermamed', url: 'https://facebook.com' },
          { channel: 'WhatsApp', handle: '+66 2 662-4810', url: 'https://wa.me/6626624810' }
        ],
        phones: [{ number: '+66 2 662-4810', waStatus: '已核验' }],
        people: [{ name: 'Nattapong Chaiyawat', title: 'Managing Director', priority: true, email: 'nattapong@siamdermamed.co.th', linkedin: 'LinkedIn', region: 'Bangkok, TH' }],
        webEmails: [{ email: 'sourcing@siamdermamed.co.th', level: '高优先级', source: '官网', verified: true }],
        products: [{ name: '808nm Diode Laser System', hs: '90189090', count: 14, share: 64, countries: '中国 / 韩国', weight: '2,800 kg', amount: '$920,000', latest: '2026-11-08' }],
        importTrend: [
          { m: '12月', trades: 2, usd: 120, kg: 0.3 }, { m: '1月', trades: 1, usd: 75, kg: 0.2 },
          { m: '2月', trades: 2, usd: 130, kg: 0.3 }, { m: '3月', trades: 2, usd: 140, kg: 0.4 },
          { m: '4月', trades: 1, usd: 80, kg: 0.2 }, { m: '5月', trades: 3, usd: 190, kg: 0.5 },
          { m: '6月', trades: 2, usd: 135, kg: 0.3 }, { m: '7月', trades: 2, usd: 125, kg: 0.3 },
          { m: '8月', trades: 2, usd: 145, kg: 0.4 }, { m: '9月', trades: 1, usd: 70, kg: 0.2 },
          { m: '10月', trades: 2, usd: 130, kg: 0.3 }, { m: '11月', trades: 2, usd: 120, kg: 0.3 }
        ],
        shipments: [{ date: '2026-11-08', supplier: 'SHENZHEN OPTIC MEDTECH', product: '808NM DIODE LASER SYSTEM', route: 'Shenzhen → Bangkok', qty: '310 kg', amount: '$62,000' }],
        relations: {
          upstreamCount: 2,
          downstreamCount: 5,
          tier1Suppliers: [
            { id: 's1', name: 'SHENZHEN OPTIC MEDTECH', country: '中国', trades: 14, share: '64%', products: 3, hs: '9018.90', productFocus: '808nm Diode Laser System', latest: '2026-11-08', insight: 'Siam Derma 主力激光脱毛设备 OEM 厂。' },
            { id: 's2', name: 'SEOUL AESTHETIC BIO LAB', country: '韩国', trades: 8, share: '36%', products: 2, hs: '9018.90', productFocus: 'HIFU Cartridges & Handpieces', latest: '2026-10-12', insight: '韩国抗衰探头耗材供货商。' }
          ],
          tier2Buyers: [
            { id: 'b1', parentIds: ['s1'], name: 'KL RADIANCE MEDISPA SDN BHD', country: '马来西亚', trades: 16, share: '东盟同源代理', products: 3, hs: '9018.90', productFocus: 'Laser & Hydra Facial', latest: '2026-10-25', added: false, insight: '吉隆坡 MDA 持证医美设备商，与曼谷 Siam Derma 共享深圳主力厂。' },
            { id: 'b2', parentIds: ['s1', 's2'], name: 'ORCHARD DERMA SOLUTIONS PTE', country: '新加坡', trades: 21, share: '共享 2 家核心厂', products: 4, hs: '9018.90', productFocus: 'Diode Laser & HIFU', latest: '2026-11-01', added: false, insight: '新加坡高端医美连锁设备采购总代。' }
          ],
          tier3Suppliers: [
            { id: 't1', parentIds: ['b1', 'b2'], name: 'BEIJING LUMINA LASER CO.', country: '中国', trades: 28, share: '二级穿透工厂', products: 4, hs: '9018.90', productFocus: 'Picosecond & Diode Lasers', latest: '2026-10-17', insight: '东南亚持证医美分销商圈高频供应商。' }
          ]
        }
      }
    ]
  },

  exportRecords: [
    { id: 'exp-1', name: 'LuxyHairExtension_北美优先采购商_537家.csv', scope: '近期采购 · 537 家', createdAt: '2026-12-01 19:28', status: '已完成' },
    { id: 'exp-2', name: 'LuxyHairExtension_全部候选名单_1658家.csv', scope: '全部线索 · 1,658 家', createdAt: '2026-12-01 19:25', status: '已完成' }
  ],

  followup: {
    activeLeadId: 'lead-beauty-element',
    activeRoundId: 'round-49',
    senderCompany: 'LuxyHairExtension',
    senderName: '',
    rounds: [
      {
        id: 'round-49',
        label: '12/1 19:30:38 · 49 家企业',
        createdAt: '2026/12/01 19:30:38',
        totalCount: 49,
        checkedCount: 46,
        pendingVerifyCount: 3,
        status: 'ready', // 'ready' | 'created'
        statusTitle: '草稿已备好，可以核对每位收件人的邮件。',
        lang: '英语 · English',
        subjectZh: '关于 {{company}} 与 {{sender_company}} 的接发产品合作',
        bodyZh: '尊敬的 {{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。我们专注沙龙级 100% 真人发接发（发帘、无痕胶片、角蛋白与发卡接发）工厂直供，批次色差稳定、防掉发工艺成熟，支持 20 套小单试单与 7–15 天快速交付。\n\n如贵司近期有评估备选接发工厂的计划，欢迎回复，我们可以直接寄出实体色板（Color Ring）与 B2B 阶梯报价表供参考。',
        subjectEn: 'Hair Extension Supply Partnership for {{company}} — from {{sender_company}}',
        bodyEn: 'Dear {{name}},\n\nI\'m {{sender_name}} from {{sender_company}}. We are a direct factory supplying 100% Remy human hair wefts, invisible tape-ins, K-tips, and clip-ins to US beauty wholesalers and salon supply chains.\n\nOur customers highlight consistent multi-batch shade matching, zero-shedding reinforcement, and flexible 20-set wholesale trial MOQs with 7–15 day dispatch.\n\nWould you be open to receiving our physical Color Ring sample kit and current B2B wholesale sheet for comparison?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}',
        chat: [],
        recipients: [
          { id: 'r1', company: 'BEAUTY ELEMENT CO.', contact: 'Elena Morales', email: 'buyers@beautyelement.com', status: 'selected', note: '官网 Wholesale 采购部' },
          { id: 'r2', company: 'EVE HAIR INC.', contact: 'Grace Kim', email: 'grace.kim@evehairinc.com', status: 'selected', note: 'VP of Merchandising' },
          { id: 'r3', company: 'AIRBOXMIAMI', contact: 'Agny Solis', email: 'agny.solis@airbox.com.pa', status: 'selected', note: '领英核验采购负责人' },
          { id: 'r4', company: 'ANNIE INTERNATIONAL INC.', contact: 'Jiseon Lee', email: 'jiseonl@annieinc.com', status: 'selected', note: '采购经理' },
          { id: 'r5', company: 'LIMITLESS USA INC. (DBA AIRA)', contact: 'Kevin Choi', email: 'kchoi@airahair.com', status: 'selected', note: 'Director of Procurement' },
          { id: 'r6', company: 'BEAUTY PLUS TRADING CO INC', contact: 'Christina Wright', email: 'christinek@janetcollection.com', status: 'selected', note: '供应链主管' },
          { id: 'r7', company: '1458573 ONTARIO LTD O A NR STUDIO', contact: '', email: '', status: 'pending', note: '联系人待确认 · 尚无收件地址' },
          { id: 'r8', company: 'AG BUSINESS GEOMIL GROUP', contact: '', email: '', status: 'pending', note: '联系人待确认 · 尚无收件地址' },
          { id: 'r9', company: 'NEW JIGU TRADING CORP.', contact: 'Jason Han', email: 'jhan@newjigutrading.com', status: 'selected', note: 'Founder & Buyer' },
          { id: 'r10', company: 'BABE VENTURES OPCO LLC', contact: '', email: '', status: 'pending', note: '联系人待确认 · 尚无收件地址' }
        ],
        extraSendableOffset: 21
      },
      {
        id: 'round-1',
        label: '12/2 01:45:43 · 1 家企业',
        createdAt: '2026/12/02 01:45:43',
        totalCount: 1,
        checkedCount: 1,
        pendingVerifyCount: 0,
        status: 'ready',
        statusTitle: '草稿已备好，可以核对每位收件人的邮件。',
        lang: '英语 · English',
        subjectZh: '真人发接发工厂直供合作 — 致 {{company}} 采购团队',
        bodyZh: '{{company}} 团队您好，\n\n了解到贵司长期面向美国美妆与沙龙渠道供应假发及接发产品。我们是 {{sender_company}} 源头工厂，专注多规格真人发发帘、胶片接发与色板定制。\n\n不知是否方便为您寄出一套实体色板（Color Ring）及 2026 阶梯报价表作为备选参考？',
        subjectEn: 'Hair Extension Supply Partnership — For the {{company}} Team',
        bodyEn: 'Hello {{company}} team,\n\nWe understand your company works with wigs, extensions and braids in the US market, so we are reaching out about a possible supply partnership in the hair extension category.\n\nWe are {{sender_company}}, focused on hair extensions and wigs. Our range covers wefts, tape-ins, K-tips, I-tips, halo extensions and clip-ins, selectable by length, shade and texture, with a custom quote process for salon and business sourcing.\n\nWould you be open to receiving our physical Color Ring sample kit and wholesale sheet?\n\nBest regards,\n{{sender_company}}',
        chat: [],
        recipients: [
          { id: 's-r1', company: 'BEAUTY ELEMENT CO.', contact: 'Elena Morales', email: 'buyers@beautyelement.com', status: 'selected', note: '官网采购部' }
        ],
        extraSendableOffset: 0
      },
      {
        id: 'round-locked',
        label: '11/30 16:20:10 · 12 家 · 已创建任务',
        createdAt: '2026/11/30 16:20:10',
        totalCount: 12,
        checkedCount: 12,
        pendingVerifyCount: 0,
        status: 'created',
        statusTitle: '发送任务已建立',
        lang: '英语 · English',
        subjectZh: '{{company}} × {{sender_company}} 美西沙龙发制品直供合作',
        bodyZh: '尊敬的 {{company}} 采购团队，本轮发送任务已确认建立，共安排 12 封邮件按发件队列稳步发送。',
        subjectEn: 'Salon Remy Hair Supply for {{company}} — {{sender_company}}',
        bodyEn: 'Dear {{name}},\n\nWe noticed {{company}}\'s consistent hair extension imports across the US West Coast. As a direct manufacturer, {{sender_company}} provides 32 salon-matched Remy shades with 20-set trial MOQs and 7-day fulfillment.\n\nHappy to forward our 2026 wholesale sheet and Color Ring sample kit.\n\nBest regards,\nMatthew Chen\n{{sender_company}}',
        chat: [
          { role: 'user', text: '把正文改简短一点，突出 20 套小单试单。', time: '16:12' },
          { role: 'agent', text: '已精简正文结构并在首段突出 20 套低 MOQ 与 7 天交付优势，左侧样稿已更新。', time: '16:12' }
        ],
        recipients: [
          { id: 'l-r1', company: 'EVE HAIR INC.', contact: 'Grace Kim', email: 'grace.kim@evehairinc.com', status: 'selected', note: '已排入发送队列' },
          { id: 'l-r2', company: 'LIMITLESS USA INC.', contact: 'Kevin Choi', email: 'kchoi@airahair.com', status: 'selected', note: '已排入发送队列' }
        ],
        extraSendableOffset: 10
      }
    ],
    singleDraft: {
      lang: 'English',
      version: 1,
      reviewed: false,
      subjectEn: 'Hair Extension Supply Partnership — For the BEAUTY ELEMENT CO. Team',
      bodyEn: 'Hello BEAUTY ELEMENT CO. team,\n\nWe noticed your strong presence supplying wigs, extensions, and braids to beauty retailers across Florida and the US East Coast.\n\nWe are LuxyHairExtension, a direct manufacturer specializing in 100% Remy human hair wefts, tape-ins, K-tips, and clip-ins. Our lines offer consistent color matching across batches, zero-shedding reinforcement, and flexible wholesale MOQs starting at 20 sets with 7–15 day turnaround.\n\nWould you be open to receiving our physical Color Ring sample kit and current B2B price sheet for comparison against your existing suppliers?\n\nBest regards,\nMatthew Chen · Global Sales\nLuxyHairExtension Co., Ltd.',
      subjectZh: '真人发接发工厂直供合作 — 致 BEAUTY ELEMENT CO. 采购团队',
      bodyZh: 'BEAUTY ELEMENT CO. 团队您好，\n\n了解到贵司长期向美国佛罗里达及美东美妆零售渠道稳定供应假发、接发及编发产品。\n\n我们是 LuxyHairExtension 源头工厂，专注 100% 真人发发帘、胶片接发、角蛋白接发及发卡接发片，具备批次色差稳定、防掉发加固工艺，并支持 20 套起小单灵活试单及 7–15 天快速交付。\n\n不知是否方便为您寄出一套实体色板（Color Ring）及最新 B2B 阶梯报价表，供贵司做备选供应商比价参考？\n\n祝商祺，\nMatthew Chen · 海外销售\nLuxyHairExtension'
    },
    batch: {
      roundId: 'round-49',
      recipients: [
        { company: 'BEAUTY ELEMENT CO.', email: 'buyers@beautyelement.com', contact: 'Elena Morales', selected: true },
        { company: 'EVE HAIR INC.', email: 'grace.kim@evehairinc.com', contact: 'Grace Kim', selected: true }
      ],
      sampleSubject: 'Hair Extension Supply Partnership — For the {{company}} Team',
      sampleBody: 'Hello {{company}} team,\n\nWe understand your company actively sources wigs and extensions in the US market. We are LuxyHairExtension, supplying Remy human hair wefts, tape-ins, K-tips, and clip-ins with selectable length, shade, and texture.\n\nHappy to share a Color Ring sample kit and wholesale price tier list if you are evaluating backup suppliers this quarter.',
      chat: []
    },
    inbox: [
      { id: 'in-1', from: 'elena.m@beautyelement.com', company: 'BEAUTY ELEMENT CO.', subject: 'Re: Color Ring Sample & Wholesale Sheet', preview: 'Thanks Matthew, please send the 18"-24" Remy weft price list and lead time to Miami...', time: '今天 21:14', unread: true, tag: '买家回信', body: 'Hi Matthew,\n\nThanks for reaching out. We are currently reviewing backup factories for our Q1 tape-in and hand-tied weft restock.\n\nCould you share your 18"–24" 100% Remy weft wholesale tiers (MOQ 50 / 200 / 500 pcs) and sample shipping timeline to Miami, FL?\n\nBest,\nElena Morales\nHead of Buying · Beauty Element Co.' },
      { id: 'in-2', from: 'mailer-daemon@mail.zoho.com', company: '系统退信提醒', subject: 'Undelivered Mail Returned to Sender (old-contact@example-salon.us)', preview: '550 5.1.1 User unknown in virtual mailbox table — 建议切换该公司其他已核验联系人邮箱。', time: '今天 18:42', unread: false, tag: '退信提醒', body: 'Delivery Status Notification (Failure):\nRecipient old-contact@example-salon.us could not be reached (550 Mailbox Not Found).\n\nReachFox 建议：可前往「潜在客户 → 联系方式」切换该企业的采购总监企业邮箱后重新发送。' }
    ],
    sent: [
      { id: 's-1', to: 'grace.kim@evehairinc.com', company: 'EVE HAIR INC.', subject: 'Remy Hair Extension Factory Direct — EVE HAIR INC.', time: '今天 19:45', status: '已送达', body: 'Hello Grace,\n\nFollowing your recent wig & extension restocks in California, we would love to introduce LuxyHairExtension as a high-consistency backup factory...' },
      { id: 's-2', to: 'buying@annieinternational.com', company: 'ANNIE INTERNATIONAL INC.', subject: 'Custom Shade Hair Extensions Partnership', time: '昨天 16:20', status: '已读', body: 'Hello Annie International sourcing team,\n\nSharing our 2026 Remy tape-in and clip-in factory specifications...' },
      { id: 's-3', to: 'orders@hisandher.com', company: 'HIS AND HER HAIRGOODS CO.', subject: 'Wholesale Remy Hair Supply Proposal', time: '11/29 14:10', status: '已送达', body: 'Hello His & Her Hairgoods team,\n\nWe manufacture salon-grade human hair extensions with flexible MOQs...' }
    ],
    templates: [
      { id: 'tpl-1', channel: 'email', name: '首封破冰 · 免费色板/样品邀约', lang: 'EN', updated: '2026-11-30', subject: 'Sample Kit & Factory Direct Pricing — {{company_name}}', body: 'Hello {{company_name}} team,\n\nWe noticed your active sourcing in {{category}}. We are a direct factory offering low MOQ trials and fast turnaround. May we send a sample kit & wholesale price sheet for comparison?', zhPreview: '{{company_name}} 团队您好，\n\n关注到贵司近期在相关品类采购活跃。我们是支持低起订量试单与快速交付的源头工厂，方便为您寄出一套样品包与批发价目表做对比吗？' },
      { id: 'tpl-2', channel: 'whatsapp', name: 'WhatsApp 轻量问候 · 快速建联', lang: 'EN', updated: '2026-11-28', subject: 'WhatsApp 首聊', body: 'Hi {{contact_name}}, this is Matthew from LuxyHairExtension factory. Saw {{company_name}} carries salon extensions in the US — happy to share our 2026 wholesale sheet + color ring photos if helpful!', zhPreview: '你好 {{contact_name}}，我是 LuxyHairExtension 工厂的 Matthew。看到 {{company_name}} 在美国经营沙龙接发，有需要的话我很乐意发您 2026 批发价目表和色板实拍！' },
      { id: 'tpl-3', channel: 'linkedin', name: 'LinkedIn 采购决策人加好友附言', lang: 'EN', updated: '2026-11-26', subject: 'LinkedIn 建联', body: 'Hi {{contact_name}}, I lead B2B exports at LuxyHairExtension. Would love to connect and share factory-direct Remy hair sourcing benchmarks for US wholesalers.', zhPreview: '你好 {{contact_name}}，我负责 LuxyHairExtension 的 B2B 出口业务，希望能加为好友，与您分享面向美国批发商的真人发工厂直供行情。' }
    ],
    whatsappDraft: {
      generated: false,
      reviewed: false,
      estimatedCredits: 120,
      text: ''
    }
  },

  plans: [
    { id: 'free', name: 'Free', badge: '', monthlyPrice: 0, annualPrice: 0, annualSave: '', quota: '注册赠送 20,000 额度', bonus: '', model: 'ReachFoxAI V1.0', slots: '1 个项目会话槽位', features: ['B2B 客户开发 Agent 基础版', '海关提单与企业基础画像', 'CSV 名单导出', '标准企业资料库'] },
    { id: 'starter', name: 'Starter', badge: '', monthlyPrice: 168, annualPrice: 143, annualSave: '年付 8.5 折', quota: '每月 120,000 额度', bonus: '', model: 'ReachFoxAI V1.0', slots: '3 个项目会话槽位', features: ['完整 B2B 客户开发与筛选', '5 维企业情报与联系方式核验', '双语智能跟进开发信草稿', '单邮箱渠道连接与同步'] },
    { id: 'pro', name: 'Pro', badge: '当前套餐', monthlyPrice: 468, annualPrice: 374, annualSave: '年付 8 折', quota: '每月 350,000 额度', bonus: '每月另赠 20,000 额度', model: 'ReachFoxAI V1.5', slots: '5 个项目会话槽位', features: ['出海顾问 + 客户开发双 Agent', '3 层上下游商业关系图谱', '批量邮件起草 Agent 与收件箱同步', 'WhatsApp 核验与多语种跟进'] },
    { id: 'promax', name: 'ProMax', badge: '团队推荐', monthlyPrice: 968, annualPrice: 774, annualSave: '年付 8 折', quota: '每月 780,000 额度', bonus: '每月另赠 50,000 额度', model: 'ReachFoxAI V2.0', slots: '10 个项目会话槽位', features: ['ReachFoxAI V2.0 深度推理引擎', '超高并发提单检索与联系人富化', '优先队列与专属客户成功顾问', 'API / 企业级批量导出权限'] }
  ],

  orders: [
    { id: 'RF20261026174916CB386347385B41', plan: '年付套餐 · Pro', channel: '支付宝', provider: 'alipay', amount: '¥4,488.00', status: 'paid', statusLabel: '已支付', createdAt: '2026/10/27 01:49:16', paidAt: '2026/10/27 01:49:29', invoiced: false },
    { id: 'RF20260918091244AA120488291C02', plan: '额外额度包 · 补充包 Plus', channel: '微信支付', provider: 'wechatpay', amount: '¥339.00', status: 'paid', statusLabel: '已支付', createdAt: '2026/09/18 09:12:44', paidAt: '2026/09/18 09:13:02', invoiced: true },
    { id: 'RF20260805152011BB982341008D19', plan: '月付套餐 · Starter', channel: '支付宝', provider: 'alipay', amount: '¥168.00', status: 'paid', statusLabel: '已支付', createdAt: '2026/08/05 15:20:11', paidAt: '2026/08/05 15:20:35', invoiced: true },
    { id: 'RF20261026174208CC774120983E51', plan: '月付套餐 · Pro', channel: '微信支付', provider: 'wechatpay', amount: '¥468.00', status: 'cancelled', statusLabel: '已取消', createdAt: '2026/10/26 17:42:08', paidAt: '尚未支付', invoiced: false },
    { id: 'RF20260901110533DD412093811F88', plan: '年付套餐 · Starter', channel: '支付宝', provider: 'alipay', amount: '¥1,716.00', status: 'cancelled', statusLabel: '已取消', createdAt: '2026/09/01 11:05:33', paidAt: '尚未支付', invoiced: false },
    { id: 'RF20260728201945EE102938475G12', plan: '额外额度包 · 补充包 Plus', channel: '支付宝', provider: 'alipay', amount: '¥339.00', status: 'cancelled', statusLabel: '已取消', createdAt: '2026/07/28 20:19:45', paidAt: '尚未支付', invoiced: false }
  ],

  cdkHistory: [],
  archivedProjects: []
};
