export const SITE_CONFIG = {
  brandName: "MyFirstGolf",
  domain: "https://myfirstgolf.com",
  email: "myfirstgolf@outlook.com",
  githubAccount: "TerenceSG",
  defaultUnit: "meters"
};

export const CLUBS = [
  {
    id: "driver",
    name: "High-Loft Driver (12°–14°)",
    nameZh: "高倾角一号木 Driver (12°–14°)",
    category: "Woods & Hybrids",
    categoryZh: "木杆与混合杆",
    loft: "12° – 14°",
    metersRange: "125 – 165 m",
    yardsRange: "135 – 180 yds",
    difficulty: "Moderate",
    difficultyZh: "中等",
    starterEssential: true,
    tip: "Choose 12°–14° loft with a Ladies (L) or Senior (A) graphite shaft to help get the ball airborne easily.",
    tipZh: "选择 12°–14° 倾角配合女士（L）或高龄（A）轻量化碳素杆身，更容易把球击高起飞。"
  },
  {
    id: "5wood",
    name: "5-Wood / 7-Wood",
    nameZh: "5 号 / 7 号球道木杆",
    category: "Woods & Hybrids",
    categoryZh: "木杆与混合杆",
    loft: "18° – 21°",
    metersRange: "110 – 145 m",
    yardsRange: "120 – 160 yds",
    difficulty: "Beginner Friendly",
    difficultyZh: "新手友好",
    starterEssential: true,
    tip: "Many beginners hit a 5-Wood or 7-Wood straighter off the tee than a Driver during their first 3 months.",
    tipZh: "许多新手在入门前三个月，用 5 号或 7 号球道木开球比一号木更稳定笔直。"
  },
  {
    id: "hybrid",
    name: "5-Hybrid (Rescue Club)",
    nameZh: "5 号混合杆 / 小鸡腿 (Hybrid)",
    category: "Woods & Hybrids",
    categoryZh: "木杆与混合杆",
    loft: "24° – 26°",
    metersRange: "95 – 125 m",
    yardsRange: "105 – 135 yds",
    difficulty: "Very Forgiving",
    difficultyZh: "容错极高",
    starterEssential: true,
    tip: "Replaces hard-to-hit long irons (3, 4, 5 irons). Glides smoothly through tropical rough and fairway grass.",
    tipZh: "替代难打的 3/4/5 号长铁杆，在热带长草区和球道上也能顺畅扫过。"
  },
  {
    id: "7iron",
    name: "7-Iron (Your Practice Anchor)",
    nameZh: "7 号铁杆（练习场核心主杆）",
    category: "Irons",
    categoryZh: "铁杆",
    loft: "32° – 34°",
    metersRange: "80 – 110 m",
    yardsRange: "88 – 120 yds",
    difficulty: "Very Forgiving",
    difficultyZh: "容错极高",
    starterEssential: true,
    tip: "The best single club to rent for your first driving range visit—balanced shaft length and easy launch.",
    tipZh: "第一次去练习场租借单支球杆的首选——长度适中、最容易建立稳定击球手感。"
  },
  {
    id: "9iron",
    name: "9-Iron",
    nameZh: "9 号铁杆",
    category: "Irons",
    categoryZh: "铁杆",
    loft: "40° – 42°",
    metersRange: "65 – 90 m",
    yardsRange: "70 – 98 yds",
    difficulty: "Very Forgiving",
    difficultyZh: "容错极高",
    starterEssential: false,
    tip: "Ideal for short approach shots onto the green and gentle bump-and-run chips.",
    tipZh: "适合短距离攻果岭以及果岭边的低滚切击（Bump-and-Run）。"
  },
  {
    id: "pw",
    name: "Pitching Wedge (PW)",
    nameZh: "劈起挖起杆 (PW)",
    category: "Wedges",
    categoryZh: "挖起杆",
    loft: "44° – 48°",
    metersRange: "55 – 80 m",
    yardsRange: "60 – 88 yds",
    difficulty: "Very Forgiving",
    difficultyZh: "容错极高",
    starterEssential: true,
    tip: "Your go-to scoring club inside 80 meters—use half-swings to control distance around the green.",
    tipZh: "80 米内最实用的得分杆——用半挥杆就能精准控制果岭周边落点。"
  },
  {
    id: "sw",
    name: "Sand Wedge (SW)",
    nameZh: "沙坑挖起杆 (SW)",
    category: "Wedges",
    categoryZh: "挖起杆",
    loft: "54° – 56°",
    metersRange: "35 – 60 m",
    yardsRange: "38 – 65 yds",
    difficulty: "Beginner Friendly",
    difficultyZh: "新手友好",
    starterEssential: true,
    tip: "Wide sole 'bounce' helps glide through bunkers and soft tropical lies without digging.",
    tipZh: "较宽的杆底反弹角（Bounce）能帮你在沙坑和松软草皮上顺滑救球，不易啃地。"
  },
  {
    id: "putter",
    name: "Mallet Putter",
    nameZh: "槌型推杆 (Mallet Putter)",
    category: "Putter",
    categoryZh: "推杆",
    loft: "3° – 4°",
    metersRange: "On the Green",
    metersRangeZh: "果岭推击",
    yardsRange: "On the Green",
    yardsRangeZh: "果岭推击",
    difficulty: "Essential",
    difficultyZh: "必备",
    starterEssential: true,
    tip: "Mallet shapes with clear alignment lines resist twisting on off-center putts—great for new golfers.",
    tipZh: "带有清晰瞄准线的槌型推杆抗扭转性强，即使偏离甜点也能推得稳，最适合新手。"
  }
];

export const COURSES = [
  // SINGAPORE
  {
    id: "mandai-exec",
    region: "Singapore",
    regionZh: "新加坡",
    type: "9-Hole Public",
    typeZh: "9 洞公共球场",
    name: "Mandai Executive Golf Course",
    nameZh: "万礼行政高尔夫球场 (Mandai Executive)",
    image: "assets/images/courses/mandai-exec.svg",
    website: "https://www.mandaigolf.com",
    location: "Upper Seletar Reservoir, Singapore",
    locationZh: "新加坡实里达蓄水池上段",
    beginnerLevel: "Best for First Course Round",
    beginnerLevelZh: "首次下场首选",
    pcNote: "Beginner-friendly 9-hole Par 29 course; check club for current booking/PC rules.",
    pcNoteZh: "新手友好的 9 洞 Par 29 短球场；出行前请向球场确认最新订场与 PC 规定。",
    highlights: [
      "Short, forgiving par-3 and par-4 holes (ideal step up from the driving range)",
      "On-site driving range and practice putting green",
      "Relaxed pace compared to full 18-hole championship layouts"
    ],
    highlightsZh: [
      "以短三杆洞与四杆洞为主，非常适合从练习场过渡到实战",
      "场内配有练习场与练习果岭",
      "相比 18 洞锦标赛大场，打球节奏更轻松自在"
    ]
  },
  {
    id: "orchid-cc",
    region: "Singapore",
    regionZh: "新加坡",
    type: "Driving Range & 27-Hole",
    typeZh: "练习场与 27 洞球场",
    name: "Orchid Country Club (Driving Range & Courses)",
    nameZh: "胡姬乡村俱乐部 (Orchid CC)",
    image: "assets/images/courses/orchid-cc.svg",
    website: "https://www.orchidclub.com",
    location: "Yishun, North Singapore",
    locationZh: "新加坡北部义顺",
    beginnerLevel: "Great Range + Visitor 18-Hole",
    beginnerLevelZh: "优质练习场 + 访客 18 洞",
    pcNote: "Driving range open to public; Proficiency Certificate (PC) / handicap needed for course play.",
    pcNoteZh: "练习场对外开放；下场打球需持有合格证（PC）或差点证明。",
    highlights: [
      "Large multi-bay driving range with night lighting for after-work practice",
      "On-site golf academies offering beginner & ladies group lessons",
      "27 scenic holes overlooking Seletar Reservoir once you earn your PC"
    ],
    highlightsZh: [
      "大型多层灯光练习场，方便下班后夜间练球",
      "设有高尔夫学院，提供新手及女士小组课程",
      "考取 PC 后可下场体验面向蓄水池的 27 洞美景"
    ]
  },
  {
    id: "bukit-batok-range",
    region: "Singapore",
    regionZh: "新加坡",
    type: "Driving Range",
    typeZh: "公共练习场",
    name: "Bukit Batok Golf Range (My Golf Kaki)",
    nameZh: "武吉巴督高尔夫练习场 (My Golf Kaki)",
    image: "assets/images/courses/bukit-batok-range.svg",
    website: "https://www.mygolfkaki.com",
    location: "Bukit Batok West, Singapore",
    locationZh: "新加坡西部武吉巴督西",
    beginnerLevel: "Ideal Day-1 Range",
    beginnerLevelZh: "第一天练球理想去处",
    pcNote: "No PC needed—walk-in public range bays and coaching.",
    pcNoteZh: "无需 PC 即可直接入场练球及预约教练。",
    highlights: [
      "Accessible West-side public range with covered bays for rain or sun",
      "Structured beginner & junior coaching programs available",
      "Easy parking and affordable practice ball buckets"
    ],
    highlightsZh: [
      "西部交通便利的公共练习场，配有遮阳挡雨打位",
      "提供系统化的成人新手与青少年教练课程",
      "停车方便，练习球价格亲民"
    ]
  },
  {
    id: "warren-gcc",
    region: "Singapore",
    regionZh: "新加坡",
    type: "Driving Range & 18-Hole",
    typeZh: "练习场与 18 洞球场",
    name: "Warren Golf & Country Club",
    nameZh: "华伦高尔夫乡村俱乐部 (Warren GCC)",
    image: "assets/images/courses/warren-gcc.svg",
    website: "https://www.warren.org.sg",
    location: "Choa Chu Kang, Singapore",
    locationZh: "新加坡蔡厝港",
    beginnerLevel: "Welcoming Practice & Clinics",
    beginnerLevelZh: "热门练习场与新手班",
    pcNote: "Public access to driving range & academies; course requires member guest/handicap.",
    pcNoteZh: "练习场与学院对公众开放；18 洞球场需会员带客及差点证明。",
    highlights: [
      "Spacious practice range, short-game chipping area, and putting green",
      "Popular weekend junior and ladies beginner clinics",
      "Pro shop on site for quick glove/ball refills"
    ],
    highlightsZh: [
      "宽敞的练习场，配有短杆切球区与练习果岭",
      "周末青少年及女士初级培训班口碑极佳",
      "场内设有球具店，方便补买手套与高尔夫球"
    ]
  },

  // JOHOR BAHRU (JB), MALAYSIA
  {
    id: "ponderosa-jb",
    region: "Johor Bahru",
    regionZh: "新山",
    type: "18-Hole Public/Visitor",
    typeZh: "18 洞访客球场",
    name: "Ponderosa Golf & Country Club",
    nameZh: "Ponderosa 高尔夫乡村俱乐部",
    image: "assets/images/courses/ponderosa-jb.svg",
    website: "https://www.ponderosagolf.com",
    location: "Taman Molek, Johor Bahru",
    locationZh: "柔佛新山 Taman Molek",
    beginnerLevel: "Beginner Friendly + Night Golf",
    beginnerLevelZh: "新手友好 + 夜场灯光",
    pcNote: "Welcomes Singapore & Malaysian visitors; weekday mornings are calmest for beginners.",
    pcNoteZh: "欢迎新加坡与马来西亚访客；平日上午人流较静，最适合新手。",
    highlights: [
      "20–25 minutes from Woodlands Checkpoint",
      "Night golfing option lets beginners escape midday tropical heat",
      "Large driving range and friendly caddie support"
    ],
    highlightsZh: [
      "距离兀兰关卡约 20–25 分钟车程",
      "提供夜场灯光高尔夫，轻松避开白天暴晒",
      "配有大型练习场及友善球童服务"
    ]
  },
  {
    id: "horizon-hills-jb",
    region: "Johor Bahru",
    regionZh: "新山",
    type: "18-Hole Resort",
    typeZh: "18 洞度假球场",
    name: "Horizon Hills Golf & Country Club",
    nameZh: "浩然山庄高尔夫乡村俱乐部 (Horizon Hills)",
    image: "assets/images/courses/horizon-hills-jb.svg",
    website: "https://hhgcc.com.my",
    location: "Iskandar Puteri, Johor Bahru",
    locationZh: "柔佛新山依斯干达公主城",
    beginnerLevel: "Scenic Resort Experience",
    beginnerLevelZh: "风景优美度假体验",
    pcNote: "Visitor tee times open; play from forward tees to keep rounds enjoyable.",
    pcNoteZh: "开放访客订场；建议新手从前发球台开球以保持愉快体验。",
    highlights: [
      "15 minutes from Tuas Second Link—convenient for SG day trips",
      "Modern clubhouse facilities and well-kept greens",
      "Great venue for milestone first 18-hole celebrations"
    ],
    highlightsZh: [
      "距大士第二通道仅约 15 分钟，适合新加坡当日往返",
      "现代化会所设施完善，果岭保养优良",
      "非常适合纪念首次完成 18 洞的里程碑球局"
    ]
  },
  {
    id: "starhill-jb",
    region: "Johor Bahru",
    regionZh: "新山",
    type: "18-Hole Public/Visitor",
    typeZh: "36 洞访客球场",
    name: "Starhill Golf & Country Club",
    nameZh: "星山高尔夫乡村俱乐部 (Starhill)",
    image: "assets/images/courses/starhill-jb.svg",
    website: "http://www.starhill-golf.com",
    location: "Kempas, Johor Bahru",
    locationZh: "柔佛新山 Kempas",
    beginnerLevel: "High Value & Relaxed",
    beginnerLevelZh: "高性价比 · 节奏轻松",
    pcNote: "36 holes (Bukit & Bintang courses) open to visitors; very popular with beginner groups.",
    pcNoteZh: "拥有 Bukit 与 Bintang 两个 18 洞球场并向访客开放，极受新手团欢迎。",
    highlights: [
      "Budget-friendly green fees compared to Singapore",
      "Wide layout options with buggies included in most visitor packages",
      "Good choice for practicing course management with friends"
    ],
    highlightsZh: [
      "果岭费比新加坡实惠得多",
      "大多数访客套餐已含球车，球道选择宽阔",
      "适合约上好友一起练习下场策略"
    ]
  },
  {
    id: "palm-resort-jb",
    region: "Johor Bahru",
    regionZh: "新山",
    type: "18-Hole Resort",
    typeZh: "54 洞度假村",
    name: "Palm Resort Golf & Country Club",
    nameZh: "棕榈度假高尔夫乡村俱乐部 (Palm Resort)",
    image: "assets/images/courses/palm-resort-jb.svg",
    website: "https://www.palmresort.com",
    location: "Senai, Johor Bahru",
    locationZh: "柔佛新山士乃 (Senai)",
    beginnerLevel: "Wide Fairways (54 Holes)",
    beginnerLevelZh: "宽阔球道 · 54 洞度假村",
    pcNote: "3 distinct 18-hole courses (Cempaka, Melati, Allamanda) open to visitors.",
    pcNoteZh: "旗下 3 个 18 洞球场（Cempaka、Melati、Allamanda）均向访客开放。",
    highlights: [
      "Forgiving resort-style fairways especially on the Melati layout",
      "Integrated resort stay option for relaxed family/junior golf weekends",
      "Practice range available for warm-ups before tee-off"
    ],
    highlightsZh: [
      "其中 Melati 球场球道宽敞，对新手容错率高",
      "附设度假酒店，适合周末亲子与家庭高尔夫之旅",
      "设有开球前热身练习场"
    ]
  },

  // KUALA LUMPUR (KL), MALAYSIA
  {
    id: "kinrara-kl",
    region: "Kuala Lumpur",
    regionZh: "吉隆坡",
    type: "18-Hole Public/Visitor",
    typeZh: "18 洞公共球场",
    name: "Kinrara Golf Club",
    nameZh: "金銮高尔夫俱乐部 (Kinrara)",
    image: "assets/images/courses/kinrara-kl.svg",
    website: "https://kinraragolfclub.com.my",
    location: "Puchong, Greater Kuala Lumpur",
    locationZh: "大吉隆坡蒲种 (Puchong)",
    beginnerLevel: "Top Value Public Course",
    beginnerLevelZh: "高性价比公共球场",
    pcNote: "Fully open to public walk-ins and bookings; casual, beginner-welcoming atmosphere.",
    pcNoteZh: "全面开放公众预订与现场报名，氛围轻松亲民。",
    highlights: [
      "One of Klang Valley's most accessible public-friendly 18-hole courses",
      "Shorter total yardage makes it less intimidating for ladies and juniors",
      "Reasonable green fees and lively beginner community"
    ],
    highlightsZh: [
      "巴生谷最平易近人的公共 18 洞球场之一",
      "总码数适中，对女士与青少年球友非常友好",
      "果岭费合理，新手球友氛围浓厚"
    ]
  },
  {
    id: "kgpa-kl",
    region: "Kuala Lumpur",
    regionZh: "吉隆坡",
    type: "Driving Range & 27-Hole",
    typeZh: "练习场与 27 洞",
    name: "Kelab Golf Perkhidmatan Awam (KGPA)",
    nameZh: "公共服务高尔夫俱乐部 (KGPA)",
    image: "assets/images/courses/kgpa-kl.svg",
    website: "https://www.kgpagolf.com",
    location: "Bukit Kiara, Kuala Lumpur",
    locationZh: "吉隆坡武吉加拉 (Bukit Kiara)",
    beginnerLevel: "Central Public Range & Course",
    beginnerLevelZh: "市区中心公共球场",
    pcNote: "Public visitors welcome on designated days; driving range open daily.",
    pcNoteZh: "指定日期欢迎公众访客下场；练习场每日开放。",
    highlights: [
      "Convenient central KL location near Taman Tun Dr Ismail",
      "27-hole parkland layout plus a dedicated 9-hole option",
      "Great practice range and affordable coaching options"
    ],
    highlightsZh: [
      "位于吉隆坡市中心附近（近 TTDI），交通极便利",
      "27 洞园林球场，同时提供 9 洞短打选项",
      "练习场设施齐全，教练课程选择丰富"
    ]
  },
  {
    id: "bukit-jalil-kl",
    region: "Kuala Lumpur",
    regionZh: "吉隆坡",
    type: "Driving Range & 18-Hole",
    typeZh: "练习场与 18 洞",
    name: "Bukit Jalil Golf & Country Resort",
    nameZh: "武吉加里尔高尔夫乡村度假村",
    image: "assets/images/courses/bukit-jalil-kl.svg",
    website: "http://www.berjayaclubs.com/jalil",
    location: "Bukit Jalil, Kuala Lumpur",
    locationZh: "吉隆坡武吉加里尔",
    beginnerLevel: "Great Range & Ladies Clinics",
    beginnerLevelZh: "优质练习场与女士课程",
    pcNote: "Visitors can book tee times and access the driving range.",
    pcNoteZh: "访客可预订开球时间并使用练习场设施。",
    highlights: [
      "Spacious driving range popular with KL beginners after work",
      "Well-positioned forward tee boxes for lady and junior players",
      "Easy highway connectivity across southern KL"
    ],
    highlightsZh: [
      "宽敞练习场深受吉隆坡上班族新手欢迎",
      "为女士及青少年设有位置合理的红/金前发球台",
      "连接吉隆坡南部高速路网，往返方便"
    ]
  },
  {
    id: "monterez-kl",
    region: "Kuala Lumpur",
    regionZh: "吉隆坡",
    type: "18-Hole Public/Visitor",
    typeZh: "18 洞访客球场",
    name: "Monterez Golf & Country Club",
    nameZh: "Monterez 高尔夫乡村俱乐部",
    image: "assets/images/courses/monterez-kl.svg",
    website: "https://gogolf.com.my",
    websiteIsPortal: true,
    location: "Shah Alam, Greater Kuala Lumpur",
    locationZh: "大吉隆坡莎阿南 (Shah Alam)",
    beginnerLevel: "Social & Beginner Friendly",
    beginnerLevelZh: "社交休闲 · 新手友好",
    pcNote: "Visitor tee times widely available; relaxed weekend atmosphere.",
    pcNoteZh: "访客开球时段充足，周末社交打球氛围轻松。",
    highlights: [
      "Fun parkland layout with manageable hole lengths",
      "On-site driving range and friendly clubhouse dining",
      "Popular spot for social beginner flights"
    ],
    highlightsZh: [
      "趣味园林布局，各洞距离适中易上手",
      "配设练习场与温馨会所餐厅",
      "非常适合新手朋友组团切磋"
    ]
  },

  // BATAM, INDONESIA
  {
    id: "palm-springs-batam",
    region: "Batam",
    regionZh: "巴淡岛",
    type: "18-Hole Resort",
    typeZh: "27 洞海滨度假村",
    name: "Palm Springs Golf & Beach Resort",
    nameZh: "棕榈泉海滨高尔夫度假村 (Palm Springs)",
    image: "assets/images/courses/palm-springs-batam.svg",
    website: "https://batam.palmspringsgolf.co/",
    location: "Nongsa, Batam (via Tanah Merah Ferry)",
    locationZh: "印尼巴淡岛农沙（丹那美拉渡轮约 45 分钟）",
    beginnerLevel: "Top First-Trip Resort",
    beginnerLevelZh: "海外首场热门度假村",
    pcNote: "Very welcoming to beginners; dedicated caddies help read greens and locate balls!",
    pcNoteZh: "对新手非常热情；专属球童会协助看果岭线并帮你找球！",
    highlights: [
      "Just ~45 minutes by ferry from Tanah Merah Terminal",
      "27 holes across Palm, Resort, and Island loops with ocean views",
      "Experienced caddies make your first 18-hole trip stress-free"
    ],
    highlightsZh: [
      "从新加坡丹那美拉渡轮码头出发仅约 45 分钟船程",
      "拥有海景 Palm、Resort 与 Island 共 27 洞球道",
      "经验丰富的球童全程协助，首次 18 洞之旅毫无压力"
    ]
  },
  {
    id: "southlinks-batam",
    region: "Batam",
    regionZh: "巴淡岛",
    type: "Driving Range & 18-Hole",
    typeZh: "水上练习场与 18 洞",
    name: "Southlinks Country Club",
    nameZh: "南岭高尔夫乡村俱乐部 (Southlinks)",
    image: "assets/images/courses/southlinks-batam.svg",
    website: "https://www.southlinks.golf/",
    location: "Sekupang, Batam (via HarbourFront Ferry)",
    locationZh: "巴淡岛瑟古邦（港湾渡轮码头直达）",
    beginnerLevel: "Closest to Ferry + Practice Range",
    beginnerLevelZh: "离码头最近 + 配有练习场",
    pcNote: "Ideal 1-day or weekend trip from HarbourFront; caddies included.",
    pcNoteZh: "从 HarbourFront 出发一日游或周末游皆宜，含球童服务。",
    highlights: [
      "10-minute transfer from Sekupang Ferry Terminal",
      "Includes a scenic driving range over water for pre-round warm-up",
      "Forgiving resort fairways and great post-round Indonesian lunch"
    ],
    highlightsZh: [
      "距瑟古邦（Sekupang）渡轮码头仅约 10 分钟车程",
      "设有风景别致的水上练习场，开球前可先热身",
      "球道容错度佳，打完还可享用特色印尼美食"
    ]
  },
  {
    id: "tering-bay-batam",
    region: "Batam",
    regionZh: "巴淡岛",
    type: "18-Hole Resort",
    typeZh: "18 洞海景度假村",
    name: "Tering Bay Golf & Country Club",
    nameZh: "特林湾高尔夫乡村俱乐部 (Tering Bay)",
    image: "assets/images/courses/tering-bay-batam.svg",
    website: "https://www.iacworldwide.com/club/tering-bay-golf-and-country-club",
    websiteIsPortal: true,
    location: "Nongsa, Batam",
    locationZh: "印尼巴淡岛农沙区 (Nongsa)",
    beginnerLevel: "Scenic & Peaceful Pace",
    beginnerLevelZh: "风景静谧 · 节奏悠闲",
    pcNote: "Visitor friendly with caddie assistance; play forward tees for maximum enjoyment.",
    pcNoteZh: "欢迎访客且配球童辅助；建议从前发球台开球，体验更尽兴。",
    highlights: [
      "Quiet Nongsa coastline setting with unhurried weekend flights",
      "Well-maintained greens and helpful caddie guidance for newcomers",
      "Easy ferry + resort shuttle packages from Singapore"
    ],
    highlightsZh: [
      "坐落农沙宁静海岸线，周末球场节奏从容不迫",
      "果岭养护精致，球童对新手引导贴心",
      "新加坡出发渡轮+接驳套餐预订便捷"
    ]
  },
  {
    id: "sukajadi-batam",
    region: "Batam",
    regionZh: "巴淡岛",
    type: "18-Hole Resort",
    typeZh: "18 洞都市度假场",
    name: "Padang Golf Sukajadi",
    nameZh: "苏卡加迪高尔夫球场 (Padang Golf Sukajadi)",
    image: "assets/images/courses/sukajadi-batam.svg",
    website: "https://www.padanggolfsukajadi.com/",
    location: "Central Batam",
    locationZh: "巴淡岛市中心区",
    beginnerLevel: "City Convenience",
    beginnerLevelZh: "市区便利 · 平缓易走",
    pcNote: "Open to visitors daily; great mix of resort golf and Batam shopping/dining.",
    pcNoteZh: "每日向访客开放；可轻松结合巴淡岛酒店、按摩与美食行程。",
    highlights: [
      "15–20 minutes from Batam Centre Ferry Terminal",
      "Relatively flat, walkable layout ideal for beginners and families",
      "Right next to hotels, spas, and restaurants for non-golfing family members"
    ],
    highlightsZh: [
      "距离巴淡中心渡轮码头仅 15–20 分钟",
      "地势相对平缓，适合初学者与家庭休闲组队",
      "毗邻酒店、Spa 与商圈，同行不打球的家人也能轻松逛街"
    ]
  }
];

export const JUNIOR_SIZING = [
  {
    minCm: 100,
    maxCm: 115,
    ageLabel: "Ages 4 – 6",
    ageLabelZh: "4 – 6 岁",
    tierName: "Size 1 · Explorer Kit",
    tierNameZh: "1 号尺码 · 探索入门组 (Explorer)",
    driverLoft: "16° – 18° Fairway Driver",
    driverLoftZh: "16° – 18° 高倾角球道开球木",
    recommendedClubs: "3–4 Clubs (Driver/Wood, 7-Iron, Wedge, Putter)",
    recommendedClubsZh: "3–4 支杆（木杆、7 号铁、挖起杆、推杆）",
    putterLength: "23\" – 25\"",
    shaftSpec: "Ultra-light Junior Flex Graphite (matched to 100–115 cm)",
    shaftSpecZh: "超轻儿童高弹性碳素杆身（适配 100–115 cm 身高）",
    safetyTip: "Keep sessions to 20–30 minutes with soft practice balls and plenty of water breaks.",
    safetyTipZh: "每次练习保持 20–30 分钟即可，配合软质练习球并记得及时补水休息。"
  },
  {
    minCm: 116,
    maxCm: 132,
    ageLabel: "Ages 7 – 9",
    ageLabelZh: "7 – 9 岁",
    tierName: "Size 2 · Riser Kit",
    tierNameZh: "2 号尺码 · 进阶成长组 (Riser)",
    driverLoft: "15° Junior Driver",
    driverLoftZh: "15° 青少年一号木",
    recommendedClubs: "5 Clubs (Driver, Hybrid, 7-Iron, SW, Putter)",
    recommendedClubsZh: "5 支杆（一号木、混合杆、7 号铁、沙坑杆、推杆）",
    putterLength: "26\" – 28\"",
    shaftSpec: "Flexible Junior Graphite (matched to 116–132 cm)",
    shaftSpecZh: "柔韧儿童碳素杆身（适配 116–132 cm 身高）",
    safetyTip: "Teach safety zones behind the hitting mat early and focus on fun target games.",
    safetyTipZh: "尽早教孩子站在打击垫后方的安全线外，并用打靶小游戏保持练球乐趣。"
  },
  {
    minCm: 133,
    maxCm: 150,
    ageLabel: "Ages 10 – 12",
    ageLabelZh: "10 – 12 岁",
    tierName: "Size 3 · Academy Kit",
    tierNameZh: "3 号尺码 · 学院升级组 (Academy)",
    driverLoft: "14° Junior Driver",
    driverLoftZh: "14° 青少年一号木",
    recommendedClubs: "6–7 Clubs (Driver, Wood, Hybrid, 7i, 9i, SW, Putter)",
    recommendedClubsZh: "6–7 支杆（一号木、球道木、混合杆、7铁、9铁、沙坑杆、推杆）",
    putterLength: "29\" – 31\"",
    shaftSpec: "Junior Academy Graphite with junior-tour grip diameter",
    shaftSpecZh: "青少年学院碳素杆身配青少年标准细握把",
    safetyTip: "Great stage to start 9-hole executive rounds like Mandai or short-tee family games.",
    safetyTipZh: "这个身高阶段很适合开始尝试万礼（Mandai）等 9 洞短球场或亲子短发球台下场。"
  },
  {
    minCm: 151,
    maxCm: 185,
    ageLabel: "Ages 13+ (Teens)",
    ageLabelZh: "13 岁及以上（青少年）",
    tierName: "Teen / Ladies Lite Transition",
    tierNameZh: "青少年过渡组 / 女士轻量碳素版",
    driverLoft: "12° – 13° Ladies/Lite Driver",
    driverLoftZh: "12° – 13° 女士/轻量一号木",
    recommendedClubs: "6–10 Clubs (Ladies/Adult Lite Flex Graphite)",
    recommendedClubsZh: "6–10 支杆（女士或成人轻量级碳素杆身）",
    putterLength: "32\" – 34\"",
    shaftSpec: "Ladies (L) or Adult Lite Flex Graphite (never stiff steel)",
    shaftSpecZh: "女士（L）或成人轻量碳素杆身（切勿直接用硬钢杆身）",
    safetyTip: "Once past 150 cm, transition to ultra-light graphite Ladies (L) or Teen-Lite shafts rather than stiff steel.",
    safetyTipZh: "身高超过 150 cm 后，可自然过渡到女士 L-Flex 或青少年轻量化碳素球杆。"
  }
];

export const PRACTICE_WEEKS = [
  {
    week: 1,
    title: "Week 1: Grip, Posture & Relaxed Half-Swings",
    titleZh: "第 1 周：放松握杆、自然站姿与半挥杆",
    goal: "Build comfortable contact with just a 7-Iron or Pitching Wedge (50 balls max).",
    goalZh: "只用 7 号铁或 PW 练习轻松触球（每次最多 50 颗球，重质不重量）。",
    drills: [
      "Hold the club lightly—like holding a tube of toothpaste without squeezing it out.",
      "Stand tall and hinge slightly from the hips with knees relaxed, arms hanging naturally.",
      "Hit 30 smooth waist-high-to-waist-high swings (L-to-L drill) focusing on brushing the mat."
    ],
    drillsZh: [
      "轻握球杆——就像拿着牙膏管，稳稳握住但不把牙膏挤出来。",
      "挺直脊背从髋关节自然微倾，膝盖微曲放松，双臂自然下垂。",
      "练习 30 颗腰部到腰部高度的平稳半挥杆（L-to-L），专注轻刷打击垫。"
    ]
  },
  {
    week: 2,
    title: "Week 2: Full Iron Rhythm & Hybrid Launch",
    titleZh: "第 2 周：全挥杆铁杆节奏与混合杆起球",
    goal: "Add your 5-Hybrid and practice aiming at a specific colored flag on the range.",
    goalZh: "加入 5 号混合杆（小鸡腿），并在击球前养成瞄准具体旗杆目标的习惯。",
    drills: [
      "Pick a real target flag before every shot—never hit balls blindly into open space.",
      "Alternate 5 shots with your 7-Iron and 5 shots with your 5-Hybrid off a low rubber tee.",
      "Pause for 10 seconds between shots to catch your breath in SG/MY humidity."
    ],
    drillsZh: [
      "每一杆挥杆前先选定练习场上的具体旗杆目标——切忌盲目连发。",
      "交替打 5 颗 7 号铁与 5 颗低橡胶 Tee 上的 5 号混合杆。",
      "每打一杆停顿 10 秒调整呼吸，在湿热天气中保持稳定节奏。"
    ]
  },
  {
    week: 3,
    title: "Week 3: Putting & Chipping (Score Savers)",
    titleZh: "第 3 周：推杆与切杆（新手最易减杆的环节）",
    goal: "Spend 60% of your session on the practice green—where beginners drop strokes fastest.",
    goalZh: "把本阶段 60% 的时间花在练习果岭上——这是新手降低杆数最快的地方。",
    drills: [
      "Lag Putting: Hit 3 balls toward a tee 6 meters away, trying to stop within 1 club-length.",
      "Bump-and-Run Chip: Use a 9-Iron or PW with feet close together and a putting-style stroke.",
      "Practice 1-meter straight putts to build confidence hearing the ball drop into the cup."
    ],
    drillsZh: [
      "长推控制（Lag Putting）：向 6 米外的球 Tee 推 3 颗球，目标让球停在洞边 1 支杆长内。",
      "低滚切杆（Bump-and-Run）：双脚靠近站立，用 9 号铁或 PW 像推杆一样轻切滚向果岭。",
      "反复练习 1 米短直推，听见进洞声能极大建立果岭自信。"
    ]
  },
  {
    week: 4,
    title: "Week 4: Driver Tee-Height & First 9-Hole Prep",
    titleZh: "第 4 周：一号木架球高度与首个 9 洞模拟",
    goal: "Learn tee height with your Driver/5-Wood and practice simulated holes at the range.",
    goalZh: "掌握一号木/5 号木架 Tee 高度，并在练习场模拟真实下场节奏。",
    drills: [
      "Tee the Driver ball so half the ball sits above the top edge of the clubface.",
      "Play 'Range Golf': Hit 1 Driver/Wood, then 1 7-Iron, then 1 Wedge—just like a real hole.",
      "Book a beginner clinic, Par-3 course, or executive 9-hole round to experience real turf!"
    ],
    drillsZh: [
      "打一号木时，架高球 Tee 让球的一半高度高出杆面上沿。",
      "玩“模拟下场”：先打 1 杆木杆，换 1 杆 7 号铁，再打 1 杆挖起杆——模拟真实球洞顺序。",
      "预约新手陪打课、三杆洞短场或万礼 9 洞行政球场，正式体验真实草坪！"
    ]
  }
];

export const GLOSSARY = [
  { term: "Proficiency Certificate (PC)", termZh: "高尔夫合格证 (PC)", cat: "Course", catZh: "场地与礼仪", def: "An entry assessment widely used in Singapore and Malaysia confirming a new golfer knows basic rules, etiquette, safety, and can keep pace on a full golf course.", defZh: "新加坡与马来西亚广泛使用的下场准入考核，确认新手掌握基本规则、安全礼仪并能跟上打球节奏。" },
  { term: "Handicap Index", termZh: "差点指数 (Handicap)", cat: "Scoring", catZh: "计分方式", def: "A numerical measure of a golfer's playing ability allowing beginners and experienced players to compete fairly together.", defZh: "衡量球员技术水平的数字指标，让新手和高手也能在同一场比赛中公平竞技。" },
  { term: "Ready Golf", termZh: "就绪即打 (Ready Golf)", cat: "Course", catZh: "场地与礼仪", def: "Playing when you are safely ready rather than strictly waiting by farthest-distance order—key to keeping rounds fun and under 4.5 hours.", defZh: "在确保安全的前提下，准备好即可先击球，无需死板等最远者先打，是保持 4.5 小时内顺畅打完的关键。" },
  { term: "Forward Tees (Red / Gold)", termZh: "前发球台 (红/金 Tee)", cat: "Course", catZh: "场地与礼仪", def: "The tee markers closest to the hole. Designed for beginners, lady golfers, seniors, and juniors based on carry distance—not gender.", defZh: "距离球洞最近的发球台，按击球距离而非仅按性别设置，适合新手、女士、青少年与长辈。" },
  { term: "Par", termZh: "标准杆 (Par)", cat: "Scoring", catZh: "计分方式", def: "The target number of strokes a skilled golfer should take on a hole (typically Par 3, Par 4, or Par 5).", defZh: "每一洞预设的目标杆数（常见为 3 杆洞、4 杆洞或 5 杆洞）。" },
  { term: "Birdie", termZh: "小鸟球 (Birdie)", cat: "Scoring", catZh: "计分方式", def: "Completing a hole in one stroke under par (e.g., scoring 3 on a Par 4).", defZh: "比该洞标准杆少一杆完成（例如在 Par 4 洞用 3 杆进洞）。" },
  { term: "Bogey", termZh: "柏忌 (Bogey)", cat: "Scoring", catZh: "计分方式", def: "Completing a hole in one stroke over par. For beginners, bogey golf is fantastic progress!", defZh: "比该洞标准杆多一杆完成。对新手而言，能打到柏忌已经非常出色！" },
  { term: "Double Par", termZh: "双倍标准杆 (Double Par)", cat: "Scoring", catZh: "计分方式", def: "Twice the par of a hole (e.g., 8 on a Par 4). Many friendly groups pick up at double par to keep pace stress-free.", defZh: "标准杆的两倍（如 Par 4 打到 8 杆）。休闲球局常以此封顶捡球，避免拖慢节奏。" },
  { term: "Gimme", termZh: "免推 / OK 球 (Gimme)", cat: "Scoring", catZh: "计分方式", def: "In casual social rounds, a very short putt conceded by your playing partners so you can pick up and keep moving.", defZh: "休闲球局中，球停在洞口极近处时同组球友口头算你推入（计 1 杆），直接捡球继续。" },
  { term: "Mulligan", termZh: "重打一球 (Mulligan)", cat: "Scoring", catZh: "计分方式", def: "An informal 'do-over' tee shot allowed among friends in casual practice rounds (not in official competitions).", defZh: "朋友间非正式练习局允许的“失误重开一球”（正式比赛不允许）。" },
  { term: "Scramble", termZh: "最佳球位赛 (Scramble)", cat: "Scoring", catZh: "计分方式", def: "A fun team format where everyone hits, the group picks the best shot, and everyone plays their next shot from there—ideal for beginners.", defZh: "趣味团队赛制：每人击球后选同组最佳落点，所有人都在该位置继续下一杆，最适合新手。" },
  { term: "Ladies Flex (L-Flex)", termZh: "女士硬度杆身 (L-Flex)", cat: "Equipment", catZh: "球杆装备", def: "A softer, lighter graphite shaft that bends easily at smoother swing speeds, helping the ball launch higher and farther.", defZh: "更轻更柔顺的碳素杆身，能在柔和挥杆速度下自然弯曲蓄力，把球打高打远。" },
  { term: "Loft", termZh: "杆面倾角 (Loft)", cat: "Equipment", catZh: "球杆装备", def: "The angle of the clubface relative to vertical. Higher loft (like a 13° driver or 56° wedge) lifts the ball higher in the air.", defZh: "杆面与垂直面的夹角。倾角越大（如 13° 一号木或 56° 沙坑杆），球飞得越高。" },
  { term: "Hybrid (Rescue Club)", termZh: "混合杆 / 小鸡腿 (Hybrid)", cat: "Equipment", catZh: "球杆装备", def: "A forgiving club blending iron length with a wood-shaped head—much easier to hit than traditional 3, 4, or 5 irons.", defZh: "结合铁杆长度与木杆外形的高容错球杆，比传统 3/4/5 号长铁杆容易打得多。" },
  { term: "Mallet Putter", termZh: "槌型推杆 (Mallet Putter)", cat: "Equipment", catZh: "球杆装备", def: "A larger, balanced putter head with clear alignment lines that resists twisting on off-center putts.", defZh: "杆头较大、重心稳定且通常带长瞄准线的推杆，不易因偏离甜点而偏斜。" },
  { term: "Carry Distance", termZh: "飞行距离 (Carry)", cat: "Swing & Ball Flight", catZh: "挥杆与弹道", def: "How far the golf ball flies through the air before first landing (excluding roll).", defZh: "高尔夫球在空中飞行的距离（第一落点之前，不含落地后的滚动距离）。" },
  { term: "Slice", termZh: "右曲球 / 切片球 (Slice)", cat: "Swing & Ball Flight", catZh: "挥杆与弹道", def: "A shot that curves sharply to the right (for a right-handed golfer), usually caused by an open clubface at impact.", defZh: "（右手球友）球在空中大幅向右拐弯飞出，通常因击球瞬间杆面打开所致。" },
  { term: "Hook", termZh: "左曲球 (Hook)", cat: "Swing & Ball Flight", catZh: "挥杆与弹道", def: "A shot that curves sharply to the left (for a right-handed golfer).", defZh: "（右手球友）球在空中大幅向左拐弯飞出。" },
  { term: "Topped Shot", termZh: "剃头球 / 打薄 (Top)", cat: "Swing & Ball Flight", catZh: "挥杆与弹道", def: "Striking the top half of the ball so it rolls along the ground—very common for beginners who lift up early.", defZh: "杆头打到球的上半部导致球贴着草地滚出，常因新手过早抬头起身造成。" },
  { term: "Fat Shot (Chunk)", termZh: "啃地 / 打厚 (Fat Shot)", cat: "Swing & Ball Flight", catZh: "挥杆与弹道", def: "Hitting the turf behind the ball before contacting the ball, resulting in a shorter shot.", defZh: "下杆时先打到球后方的草皮再触球，导致距离大打折扣。" },
  { term: "Divot", termZh: "草皮打痕 (Divot)", cat: "Course", catZh: "场地与礼仪", def: "A small patch of turf dislodged by an iron swing. Always replace it or fill it with the sand bottle provided.", defZh: "铁杆击球时带起的小块草皮。请务必放回原位并用球车沙瓶填平。" },
  { term: "Pitch Mark (Ball Mark)", termZh: "果岭球痕 (Pitch Mark)", cat: "Course", catZh: "场地与礼仪", def: "The small dent a high shot leaves when landing on the putting green. Repairing yours keeps greens smooth for everyone.", defZh: "高球落上果岭时砸出的小凹痕。随手用果岭叉修平是高尔夫最受尊重的礼仪。" },
  { term: "Fairway", termZh: "球道 (Fairway)", cat: "Course", catZh: "场地与礼仪", def: "The closely mowed strip of grass between the tee box and the green—the best place for your ball to sit.", defZh: "发球台与果岭之间修剪平整的短草区——最理想的落球位置。" },
  { term: "Rough", termZh: "长草区 (Rough)", cat: "Course", catZh: "场地与礼仪", def: "The taller grass bordering the fairway. Hybrids and lofted irons help escape it cleanly.", defZh: "球道两侧较深的长草区。用混合杆或高倾角铁杆更容易救回球道。" },
  { term: "Bunker", termZh: "沙坑 (Bunker)", cat: "Course", catZh: "场地与礼仪", def: "A sand-filled hazard guarding fairways or greens. Always rake your footprints smooth after playing out.", defZh: "球道或果岭旁的沙坑障碍。击球离开后请用沙耙把脚印和打痕耙平。" },
  { term: "Fringe / Apron", termZh: "果岭环 (Fringe)", cat: "Course", catZh: "场地与礼仪", def: "The slightly taller collar of grass surrounding the putting green where you can either putt or chip.", defZh: "紧贴果岭外缘一圈稍长一点的草皮，既可以直接推杆也可以用切杆。" },
  { term: "Fore!", termZh: "看球！注意安全！ (Fore!)", cat: "Course", catZh: "场地与礼仪", def: "The universal safety shout whenever a ball flies toward another group or person so they can shield their head.", defZh: "当球意外飞向其他球友或区域时必须大声喊出的国际通用安全警示语。" },
  { term: "Lie", termZh: "球位状态 (Lie)", cat: "Course", catZh: "场地与礼仪", def: "How the ball is resting on the grass, sand, or rough before your next stroke.", defZh: "球停留在草皮、沙坑或坡地上的具体状态（决定下一杆选杆）。" },
  { term: "Buggy / Cart", termZh: "高尔夫球车 (Buggy)", cat: "Course", catZh: "场地与礼仪", def: "Motorized golf cart widely used in Singapore, Malaysia, and Batam courses to handle tropical heat and hilly terrain.", defZh: "新加坡、马来西亚及巴淡岛球场普遍配备的电动球车，帮助应付热带气温与起伏地形。" },
  { term: "Caddie", termZh: "球童 (Caddie)", cat: "Course", catZh: "场地与礼仪", def: "A trained course assistant (standard at Batam and many Malaysian clubs) who carries/manages clubs, gives yardages, and reads greens.", defZh: "巴淡岛与许多马来西亚球场标配的专业球场助手，帮忙打理球杆、报距离并看果岭推线。" }
];
