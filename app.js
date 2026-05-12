const REMOTE_LOGO =
  "https://agent-shared-workspace-online.bj.bcebos.com/prod/user-bdu273maiigw/tmp/c74f6f100bb9c7ec1414d80e2d380a24.png?authorization=bce-auth-v1%2FALTAKfC4m4Wgd5CkntOMBgUKjS%2F2026-05-12T13%3A35%3A13Z%2F-1%2F%2F98d27df2140d56beb2cb9ce6b8e5de41a9063c92040694df8b79d3ff5182be22";

const fallbackImage = "assets/three-halls.jpg";
let carouselTimer = null;
let carouselIndex = 0;
let toastTimer = null;

const hallBanners = [
  {
    id: "yangzu",
    title: "仰祖堂",
    mark: "民族 / 先祖",
    intro: "溯源追远，筑牢文化认同与民族根脉，一厅纳百祠，一脉承万家。",
    image: "assets/three-halls.jpg",
  },
  {
    id: "sien",
    title: "思恩堂",
    mark: "国家 / 党恩",
    intro: "铭记来路，传承红色基因，以家国情怀滋养时代精神。",
    image: "assets/lantern-case.jpg",
  },
  {
    id: "jiahe",
    title: "家和堂",
    mark: "家庭 / 个人",
    intro: "回归当下，聚焦家庭教育、青少年成长与时代群体好家风。",
    image: "assets/activity-case.jpg",
  },
];

const contentTabs = [
  { id: "ancient", label: "先贤家风" },
  { id: "red", label: "红色家风" },
  { id: "modern", label: "现代家风" },
  { id: "youth", label: "青少年家风" },
];

const contents = [
  {
    id: "yanshi",
    category: "ancient",
    title: "颜氏家训",
    intro: "以德立身、以学传家，被视为中国家训文献的集大成之作。",
    image: "assets/three-halls.jpg",
    body: [
      "《颜氏家训》以修身、治学、处世、持家为核心，将个人品格与家族门风连接起来，强调长幼有序、勤学守正、谨言慎行。",
      "它提醒后人，真正能传给子孙的不是一时财富，而是面对世事的判断力、克己能力与向善之心。",
      "在华夏家风馆的叙事中，它代表着家风由口耳相传走向典籍化、体系化的重要阶段。",
    ],
  },
  {
    id: "yuemu",
    category: "ancient",
    title: "岳母刺字",
    intro: "忠孝并举的经典故事，折射家教与家国担当的深层关系。",
    image: "assets/founder-hall.jpg",
    body: [
      "岳母刺字的故事凝结了中国传统家庭教育中最朴素也最有力量的价值：立身先立志，爱家亦爱国。",
      "母亲以严慈并重的方式将家训刻进孩子心中，使个人生命与民族危难、社会责任发生连接。",
      "今天重读这一故事，不是复制古代形式，而是理解家庭如何塑造担当、节义与坚定的精神底色。",
    ],
  },
  {
    id: "zengguofan",
    category: "ancient",
    title: "曾国藩家书",
    intro: "从勤俭、读书、修身到持家，展现士人家风的日用功夫。",
    image: "assets/fushun.jpg",
    body: [
      "《曾国藩家书》反复谈到勤、俭、谦、敬，也谈读书与做人的基本功。",
      "它并不只关心功名成就，更关心一个家庭能否在日常细节里养成稳定的德性：不奢、不怠、不欺、不躁。",
      "这种家风观对现代家庭仍有启发：好的教育往往不在宏大说教，而在每天可持续的秩序和榜样。",
    ],
  },
  {
    id: "wangyangming",
    category: "ancient",
    title: "王阳明传习录",
    intro: "知行合一、致良知，为家风实践提供内在修养路径。",
    image: "assets/three-halls.jpg",
    body: [
      "王阳明心学强调人人心中皆有良知，关键在于不断省察并落实到行动之中。",
      "把它放回家风语境，便是父母与子女都要在日常选择里练习知行合一：知道善，也真的去做善。",
      "家风不是挂在墙上的格言，而是家庭成员彼此看见、彼此成就的生活实践。",
    ],
  },
  {
    id: "maozedong",
    category: "red",
    title: "毛泽东家风",
    intro: "艰苦朴素、公私分明，将革命理想延伸进家庭生活。",
    image: "assets/lantern-case.jpg",
    body: [
      "红色家风强调理想信念、艰苦奋斗与人民立场。毛泽东家风中的朴素和严格，体现出共产党人把公共责任置于个人利益之上的精神选择。",
      "这种家风不是对家人的疏离，而是以更高的标准要求亲属不搞特殊、不越边界。",
      "它提醒今天的家庭，真正的爱也包含原则、清白和对社会的责任。",
    ],
  },
  {
    id: "zhouenlai",
    category: "red",
    title: "周恩来家训",
    intro: "廉洁自持、严以律亲，是红色家风中的清风典范。",
    image: "assets/tianfu.jpg",
    body: [
      "周恩来对亲属要求严格，强调不因亲缘关系谋取便利，形成清白、克己、奉公的家风。",
      "这种家训把廉洁从工作纪律延伸到家庭伦理，让家成为守住公心的第一道关口。",
      "在新时代家风建设中，它仍是领导干部、企业家与普通家庭共同可学的精神资源。",
    ],
  },
  {
    id: "revolution",
    category: "red",
    title: "革命先辈家国情怀",
    intro: "把小家融入大家，在苦难与奋斗中锻造信仰传承。",
    image: "assets/lantern-case.jpg",
    body: [
      "革命先辈的家风往往诞生于艰难岁月：离别、牺牲、守信、清贫，都成为家庭记忆的一部分。",
      "他们将家国命运相连，以行动告诉后人，家庭幸福离不开国家安定，个人前途离不开民族复兴。",
      "红色家风的当代表达，是在平凡岗位里守住责任、信念和对人民的朴素深情。",
    ],
  },
  {
    id: "yuanlongping",
    category: "modern",
    title: "袁隆平家风故事",
    intro: "把一粒种子的事业做成一生的志业，朴素勤勉、胸怀天下。",
    image: "assets/fushun.jpg",
    body: [
      "袁隆平的家风故事里，有科学家的严谨，也有劳动者的朴实。他把论文写在大地上，把饭碗端牢视为毕生使命。",
      "这种家风给予青少年的启发，是把个人兴趣、专业能力与国家需要连接起来。",
      "现代家风并不远离时代，它常常就在一个人长期坚持的工作、诚实和热爱之中。",
    ],
  },
  {
    id: "zhongnanshan",
    category: "modern",
    title: "钟南山家风故事",
    intro: "医者仁心、实事求是，展现专业精神与家庭教养的合力。",
    image: "assets/kejia.jpg",
    body: [
      "钟南山的家风故事体现了专业、担当与实事求是。面对公共危机，科学判断和社会责任成为最有力量的家风表达。",
      "家庭教育对一个人的影响，常体现在关键时刻能否说真话、担重任、守底线。",
      "在华夏家风馆的现代叙事中，时代楷模家风连接了职业精神、公共伦理与家庭传承。",
    ],
  },
  {
    id: "scientists",
    category: "modern",
    title: "科学家家风",
    intro: "求真、耐心、协作，让家庭成为尊重知识与探索的土壤。",
    image: "assets/dehong.jpg",
    body: [
      "科学家家风看重求真与长期主义。它鼓励孩子尊重事实、保持好奇，也让家庭成员理解失败与等待的意义。",
      "这种家风不是只培养成绩，而是培养面对未知时仍愿意学习、试验和承担的人。",
      "当知识、诚信与家国需要相遇，家风便能转化为推动社会进步的内在力量。",
    ],
  },
  {
    id: "kongrong",
    category: "youth",
    title: "孔融让梨",
    intro: "从一个梨开始，理解谦让、秩序与关爱他人的能力。",
    image: "assets/activity-case.jpg",
    body: [
      "孔融让梨是孩子最容易理解的家风故事之一。它把抽象的礼让，放进一个具体而温暖的生活场景。",
      "青少年家风教育需要这样的故事：小、近、可模仿，让孩子在日常中学会看见他人。",
      "谦让不是怯弱，而是知道自己与家人、朋友、社会之间存在相互成全的关系。",
    ],
  },
  {
    id: "chengmen",
    category: "youth",
    title: "程门立雪",
    intro: "尊师重道、求学有恒，培养青少年对知识的敬畏心。",
    image: "assets/activity-case.jpg",
    body: [
      "程门立雪讲的是求学的诚意，也讲人与人之间的敬重。它让孩子理解，知识值得等待，老师值得尊重。",
      "在今天，这个故事可以转化为学习态度：认真听、守时间、懂感恩、能坚持。",
      "好的家风会把学习从压力变成修养，让孩子既增长知识，也长出待人接物的分寸。",
    ],
  },
  {
    id: "little-master",
    category: "youth",
    title: "家庭小主人",
    intro: "从整理、分担、表达开始，让好家风变成孩子能参与的实践。",
    image: "assets/activity-case.jpg",
    body: [
      "青少年好家风不只靠听故事，也需要在家庭事务中真实参与。",
      "当孩子学会整理自己的物品、分担家务、表达感谢、照顾老人，家风便从口号变成能力。",
      "华夏家风馆的研学体验，正是希望把传统故事、礼仪训练与现实生活连接起来。",
    ],
  },
];

const branches = [
  {
    id: "founder-chengdu",
    province: "四川",
    city: "成都",
    name: "华夏家风馆创始馆（四川·成都馆）",
    date: "2014年",
    area: "约1000㎡",
    location: "成都牧马山",
    image: "assets/founder-hall.jpg",
    feature: "全国首个民营公益家风馆，由企业家牟德彬个人独资建设并创办。",
    overview: "历经1.0至3.0版本持续升级，形成集展陈、教育、研学、交流于一体的家风文化空间。",
  },
  {
    id: "tianfu",
    province: "四川",
    city: "成都",
    name: "天府家风馆（成都·天府）",
    date: "2021年7月26日",
    area: "建筑5792㎡ / 展陈4886㎡",
    location: "成都市新都区斑竹园街道",
    image: "assets/tianfu.jpg",
    feature: "四川省纪委监委、成都市纪委监委、成都市新都区委三级联建，总投资1.48亿元。",
    overview: "占地约50亩，是新时代家风实体化建设的重要标杆，兼具廉洁教育、家风展示与公共文化服务功能。",
  },
  {
    id: "kejia",
    province: "四川",
    city: "成都",
    name: "客家家风馆（成都·洛带）",
    date: "2019年3月",
    area: "约957㎡",
    location: "龙泉驿区洛带古镇博客楼三楼",
    image: "assets/kejia.jpg",
    feature: "融合客家文化、古镇文旅与家风教育，由多方联合打造。",
    overview: "以客家族群迁徙、耕读传家、邻里互助为线索，呈现地域民风与优良家教的结合。",
  },
  {
    id: "fushun",
    province: "四川",
    city: "自贡",
    name: "华夏家风馆（四川·富顺馆）",
    date: "2014年",
    area: "首馆空间",
    location: "富顺县兜山镇三桥村",
    image: "assets/fushun.jpg",
    feature: "华夏家风馆首馆，扎根乡土场景探索家风实体展示。",
    overview: "以乡贤文化、家训传承和地方民风为基础，承载华夏家风馆早期探索记忆。",
  },
  {
    id: "zigong",
    province: "四川",
    city: "自贡",
    name: "华夏家风馆（四川·自贡馆）",
    date: "2023年",
    area: "约200㎡",
    location: "自贡中华彩灯大世界内",
    image: "assets/zigong.jpg",
    feature: "与自贡彩灯文旅场景结合，Mini馆模型代表。",
    overview: "通过家风文创、主题展陈和灯会流量链接，让传统家风文化进入大众游览动线。",
  },
  {
    id: "dehong",
    province: "云南",
    city: "德宏",
    name: "华夏家风馆（云南·德宏馆）",
    date: "2024年",
    area: "建筑面积2000㎡",
    location: "德宏州陇川县陇把镇龙安村",
    image: "assets/dehong.jpg",
    feature: "由陇川县政府投资建成，设展览区、教育区、体验区、文创区、主题厅及影视厅。",
    overview: "以地方民族文化和家风教育融合为特色，是政企合作建馆模式的重要实践。",
  },
  {
    id: "hangzhou",
    province: "浙江",
    city: "杭州",
    name: "华夏家风馆（浙江·杭州馆）",
    date: "2021年签约筹建",
    area: "筹建中",
    location: "浙江杭州",
    image: "assets/hangzhou.jpg",
    feature: "由牟德彬牵头建设，属全国华夏家风馆连锁场馆之一。",
    overview: "计划以城市文化、江南家风和现代公共文化服务结合，拓展华夏家风馆全国网络。",
  },
  {
    id: "xiamen",
    province: "福建",
    city: "厦门",
    name: "华夏家风馆（福建·厦门馆）",
    date: "2022年前进入装修阶段",
    area: "融合型空间",
    location: "厦门海沧区华邑酒店内",
    image: "assets/xiamen.jpg",
    feature: "创新融合于五星级酒店空间，探索家风文化与城市旅居场景结合。",
    overview: "通过酒店公共空间承接文化展示、会务交流和文创体验，形成轻量化传播触点。",
  },
];

const eventTabs = [
  { id: "study", label: "研学体验" },
  { id: "lecture", label: "家风讲堂" },
  { id: "ceremony", label: "祭祀先贤" },
  { id: "community", label: "社区活动" },
];

const events = [
  {
    id: "dragon-study",
    category: "study",
    title: "小龙人·寻龙记",
    time: "周末及节假日",
    place: "华夏家风馆研学空间",
    image: "assets/activity-case.jpg",
    intro: "以姓氏源流、礼仪体验、任务打卡串联青少年家风研学。",
    detail: "孩子们在导览老师带领下完成寻根问祖、礼仪互动、家训书写与文创体验，把传统文化学习变成可参与的探索。",
  },
  {
    id: "family-master",
    category: "study",
    title: "主题研学·培养家庭小主人",
    time: "每月第二个周六",
    place: "家和堂",
    image: "assets/activity-case.jpg",
    intro: "从整理、分担、表达、感恩入手，培养孩子家庭责任感。",
    detail: "课程设置家庭任务剧场、亲子协作挑战和家风承诺卡，引导孩子把好习惯带回家。",
  },
  {
    id: "good-story",
    category: "lecture",
    title: "家风讲堂·好家风故事分享",
    time: "每周三 19:30",
    place: "线上直播 / 各地分馆",
    image: "assets/festival-case.jpg",
    intro: "邀请学者、乡贤、家庭代表讲述身边好家风。",
    detail: "讲堂围绕传家训、立家规、扬家风展开，既有经典解读，也有普通家庭的真实故事。",
  },
  {
    id: "clean-family",
    category: "lecture",
    title: "廉洁齐家主题讲座",
    time: "预约制",
    place: "思恩堂",
    image: "assets/tianfu.jpg",
    intro: "面向党政机关、企事业单位开展廉洁家风教育。",
    detail: "通过红色家风案例、廉洁文化解读和家庭助廉倡议，推动家风建设与清廉建设互促。",
  },
  {
    id: "ancestor-ceremony",
    category: "ceremony",
    title: "首届祭祀先贤大典",
    time: "清明主题档期",
    place: "联动全国多地分馆",
    image: "assets/festival-case.jpg",
    intro: "线上线下总影响超50万人次，联动十余家地方分馆和二十余宗亲组织。",
    detail: "活动以礼敬先贤为主题，通过礼仪展演、家训诵读、线上直播和地方联动，让慎终追远转化为当代文化行动。",
  },
  {
    id: "sansuci",
    category: "ceremony",
    title: "礼敬先贤·清明家风礼",
    time: "2025年清明",
    place: "眉山三苏祠及联动场地",
    image: "assets/three-halls.jpg",
    intro: "联合地方政府、宗亲会与院校，推动家风文化公共传播。",
    detail: "活动将地方先贤故事、家训传承、青少年礼仪教育结合，形成可复制的家风节令活动模型。",
  },
  {
    id: "huangshui",
    category: "community",
    title: "黄水家风传承季",
    time: "近期活动",
    place: "黄水社区、学校、养老中心",
    image: "assets/festival-case.jpg",
    intro: "以“家风润万家，慈善共同行”为主题，覆盖超1600人。",
    detail: "活动联动社区、学校、养老中心，探索“家风+慈善+治理”模式，让家风文化成为基层治理的温和力量。",
  },
  {
    id: "tea-talk",
    category: "community",
    title: "家风茶话会",
    time: "社区预约",
    place: "家风小院 / 社区空间",
    image: "assets/kejia.jpg",
    intro: "围绕邻里互助、亲子沟通、孝老爱亲展开轻量交流。",
    detail: "以茶会、家宴、故事分享的形式，把家风讨论从展馆带到居民身边。",
  },
];

const caseCards = [
  {
    title: "华夏家风馆 X 自贡国际灯会",
    intro: "2024年春节专场展出，每天接待上万人次，“家风戒尺”成为游客打卡爆款，文创收益约2万/天。",
    image: "assets/lantern-case.jpg",
  },
  {
    title: "黄水家风传承季",
    intro: "联动社区、学校、养老中心，覆盖超1600人，实现“家风+慈善+治理”模式落地。",
    image: "assets/festival-case.jpg",
  },
  {
    title: "首届祭祀先贤大典",
    intro: "单场活动线上线下总影响超50万人次，联动全国十余家地方分馆、二十余宗亲组织及多所院校。",
    image: "assets/activity-case.jpg",
  },
];

const productTabs = [
  { id: "ruler", label: "姓氏戒尺" },
  { id: "books", label: "家风书籍" },
  { id: "crafts", label: "传统工艺品" },
];

const products = [
  {
    id: "surname-ruler",
    category: "ruler",
    name: "姓氏戒尺",
    price: "¥168起",
    image: "assets/three-halls.jpg",
    intro: "刻姓氏、家训、祖训，可作家风礼、开学礼、成人礼。",
    detail: "家风戒尺是华夏家风馆文创爆款，适合家庭教育、研学纪念和宗亲活动定制。可根据姓氏、家训、礼赠场景进行内容设计。",
  },
  {
    id: "ruler-box",
    category: "ruler",
    name: "家风戒尺礼盒",
    price: "¥298起",
    image: "assets/lantern-case.jpg",
    intro: "木质戒尺搭配家训卡、礼盒包装，适合作为文化伴手礼。",
    detail: "礼盒包含戒尺、家训卡、礼赠说明和定制外盒，适合学校、企业、宗亲会和分馆活动批量定制。",
  },
  {
    id: "custom-ruler",
    category: "ruler",
    name: "吾家·有礼定制戒尺",
    price: "咨询定制",
    image: "assets/founder-hall.jpg",
    intro: "围绕家庭故事、族谱、家规设计专属文创。",
    detail: "面向家庭、家族和企业客户，提供文案梳理、图案设计、工艺打样与批量生产服务。",
  },
  {
    id: "family-book",
    category: "books",
    name: "华夏家风故事集",
    price: "¥68",
    image: "assets/fushun.jpg",
    intro: "精选先贤家训、红色家风、时代楷模故事。",
    detail: "适合家庭共读、研学课堂和讲堂配套使用，以短篇故事和导读问题帮助读者理解家风价值。",
  },
  {
    id: "manual",
    category: "books",
    name: "家庭家教家风手册",
    price: "¥38",
    image: "assets/tianfu.jpg",
    intro: "面向亲子家庭的日常实践手册。",
    detail: "围绕家庭会议、家务分担、礼仪表达、孝老爱亲等主题，提供可执行的小任务与记录页。",
  },
  {
    id: "picture-book",
    category: "books",
    name: "青少年家风绘本",
    price: "¥49",
    image: "assets/activity-case.jpg",
    intro: "用孩子能读懂的图文讲述经典家风故事。",
    detail: "选取孔融让梨、程门立雪等故事，配套亲子讨论问题，适合小学阶段阅读。",
  },
  {
    id: "gaiwan",
    category: "crafts",
    name: "家风盖碗茶",
    price: "¥128",
    image: "assets/kejia.jpg",
    intro: "以茶会友，把家风茶话会带回家。",
    detail: "茶具与茶礼卡结合，适合家风小院、社区活动和家庭聚会使用。",
  },
  {
    id: "sachet",
    category: "crafts",
    name: "传统香囊",
    price: "¥39",
    image: "assets/festival-case.jpg",
    intro: "传统纹样布艺香囊，适合作为节令活动伴手礼。",
    detail: "可搭配端午、重阳、开学礼等主题活动，支持图案与祝福语定制。",
  },
  {
    id: "wood-carving",
    category: "crafts",
    name: "家训木刻摆件",
    price: "¥198起",
    image: "assets/dehong.jpg",
    intro: "将家训、姓氏和传统纹样做成桌面陈设。",
    detail: "适合书房、客厅、企业文化空间和分馆文创区，可定制尺寸、木材和文字。",
  },
];

const timeline = [
  ["2007年", "牟三爷家风馆雏形探索，推出家风纪录片《我的爷爷》。"],
  ["2014年", "全国首个民营公益家风馆“华夏家风馆”在成都牧马山正式成立。"],
  ["2019年", "启动全国联馆计划，在厦门、杭州、南京等20余城市建立传播网络。"],
  ["2021年7月", "参与策划的天府家风馆正式开馆，成为新时代家风实体化标杆。"],
  ["2022年", "创新“家风文化+乡村振兴”模式，在自贡富顺打造首个家风文化村。"],
  ["2023年", "升级至3.0版本，构建“家风+文旅”商业模型。"],
  ["2024年", "开启政企合作建馆模式，德宏、韶关、荆州等华夏家风馆落成。"],
  ["2025年", "推出家风小院、家风文创小店、青少年好家风与企业家家风主题馆。"],
];

const navItems = [
  { route: "home", label: "首页", icon: "home" },
  { route: "hall", label: "展厅", icon: "landmark" },
  { route: "branches", label: "分馆", icon: "map-pinned" },
  { route: "events", label: "活动", icon: "calendar-days" },
  { route: "about", label: "关于", icon: "scroll-text" },
];

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "") || "home";
  const [pathPart, queryString = ""] = raw.split("?");
  const params = Object.fromEntries(new URLSearchParams(queryString));
  const parts = pathPart.split("/").filter(Boolean);
  return {
    page: parts[0] || "home",
    id: parts[1] || "",
    params,
  };
}

function go(route) {
  location.hash = route.startsWith("#") ? route : `#/${route}`;
}

function img(src, alt, className = "") {
  return `<img class="${className}" src="${src}" alt="${alt}" data-fallback="${fallbackImage}" loading="lazy" />`;
}

function pageShell(title, body, options = {}) {
  const back = options.back
    ? `<button class="icon-btn" type="button" aria-label="返回" onclick="go('${options.back}')"><i data-lucide="chevron-left"></i></button>`
    : `<span></span>`;
  return `
    <section class="page">
      <header class="topbar">
        ${back}
        <h1>${title}</h1>
        <button class="share-btn" type="button" onclick="sharePage()" aria-label="分享">
          <i data-lucide="share-2"></i><span>分享</span>
        </button>
      </header>
      ${body}
    </section>
  `;
}

function intro(title, copy) {
  return `
    <div class="page-intro">
      <h2>${title}</h2>
      <p>${copy}</p>
    </div>
  `;
}

function renderTabs(tabs, activeId, routeBase, paramName = "cat") {
  return `
    <div class="pill-tabs" role="tablist">
      ${tabs
        .map(
          (tab) => `
          <button
            class="pill ${tab.id === activeId ? "active" : ""}"
            type="button"
            role="tab"
            aria-selected="${tab.id === activeId}"
            onclick="go('${routeBase}?${paramName}=${tab.id}')"
          >${tab.label}</button>
        `,
        )
        .join("")}
    </div>
  `;
}

function renderHome() {
  const featuredEvents = events.slice(0, 4);
  const featuredContents = ["yanshi", "maozedong", "yuanlongping", "kongrong"]
    .map((id) => contents.find((item) => item.id === id))
    .filter(Boolean);

  const body = `
    <section class="home-masthead">
      <div class="brand-panel">
        <img class="brand-logo" src="assets/logo.png" data-fallback="${REMOTE_LOGO}" alt="华夏家风馆" />
        <div class="slogan">积善之家 必有余庆</div>
        <p class="masthead-copy">复兴中国传统文化，共建华夏精神家园。以一馆三堂串联先贤、红色与当代家风，让好家风润泽千家万户。</p>
      </div>
    </section>
    <div class="content">
      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">展馆导览</h2>
            <p class="section-kicker">一馆三堂，由远及近</p>
          </div>
          <a class="text-link" href="#/about">了解体系</a>
        </div>
        <div class="banner" id="hallBanner">
          <div class="banner-track">
            ${hallBanners
              .map(
                (item) => `
                <article class="banner-slide">
                  ${img(item.image, item.title)}
                  <div class="banner-copy">
                    <span class="hall-mark">${item.mark}</span>
                    <h2>${item.title}</h2>
                    <p>${item.intro}</p>
                  </div>
                </article>
              `,
              )
              .join("")}
          </div>
          <div class="banner-dots">
            ${hallBanners
              .map(
                (_, index) =>
                  `<button type="button" aria-label="切换到第${index + 1}张" class="${index === 0 ? "active" : ""}" onclick="setCarousel(${index})"></button>`,
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="quick-grid">
          <button class="quick-card" type="button" onclick="go('hall')"><i data-lucide="landmark"></i><span>展厅</span></button>
          <button class="quick-card" type="button" onclick="go('branches')"><i data-lucide="map-pinned"></i><span>分馆</span></button>
          <button class="quick-card" type="button" onclick="go('events')"><i data-lucide="calendar-days"></i><span>活动</span></button>
          <button class="quick-card" type="button" onclick="go('shop')"><i data-lucide="shopping-bag"></i><span>文创</span></button>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">热门活动</h2>
            <p class="section-kicker">研学、讲堂、祭祀与社区实践</p>
          </div>
          <a class="text-link" href="#/events">全部活动</a>
        </div>
        <div class="card-list">
          ${featuredEvents.map(renderEventCard).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">家风精选</h2>
            <p class="section-kicker">从典籍故事到时代楷模</p>
          </div>
          <a class="text-link" href="#/hall">进入展厅</a>
        </div>
        <div class="card-list">
          ${featuredContents.map(renderContentCard).join("")}
        </div>
      </section>
    </div>
  `;
  return body;
}

function setCarousel(index) {
  carouselIndex = index;
  const track = document.querySelector(".banner-track");
  const dots = [...document.querySelectorAll(".banner-dots button")];
  if (!track) return;
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === carouselIndex));
}

function startCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    carouselIndex = (carouselIndex + 1) % hallBanners.length;
    setCarousel(carouselIndex);
  }, 3600);
}

function renderContentCard(item) {
  return `
    <a class="media-card" href="#/content/${item.id}">
      ${img(item.image, item.title)}
      <div>
        <h3>${item.title}</h3>
        <p>${item.intro}</p>
        <div class="meta-row">
          <span class="meta"><i data-lucide="book-open"></i>${contentTabs.find((tab) => tab.id === item.category)?.label || "家风故事"}</span>
        </div>
      </div>
    </a>
  `;
}

function renderHall() {
  const route = parseRoute();
  const active = route.params.cat || "ancient";
  const list = contents.filter((item) => item.category === active);
  const body = `
    ${intro("展厅", "仰祖堂、思恩堂、家和堂共同构成家风精神谱系。这里汇集先贤家风、红色家风、现代家风与青少年故事。")}
    <div class="content">
      ${renderTabs(contentTabs, active, "hall")}
      <div class="card-list">
        ${list.length ? list.map(renderContentCard).join("") : `<div class="empty">暂无相关内容</div>`}
      </div>
    </div>
  `;
  return pageShell("展厅", body);
}

function renderContentDetail(id) {
  const item = contents.find((entry) => entry.id === id) || contents[0];
  const body = `
    <div class="detail-hero">
      ${img(item.image, item.title)}
      <div class="detail-hero-copy">
        <span class="hall-mark">${contentTabs.find((tab) => tab.id === item.category)?.label || "家风内容"}</span>
        <h2>${item.title}</h2>
        <p>${item.intro}</p>
      </div>
    </div>
    <article class="prose">
      ${item.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </article>
  `;
  return pageShell(item.title, body, { back: `hall?cat=${item.category}` });
}

function renderBranchCard(item) {
  return `
    <a class="media-card branch-card" href="#/branch/${item.id}">
      ${img(item.image, item.name)}
      <div>
        <h3>${item.name}</h3>
        <p>${item.feature}</p>
        <div class="branch-stats">
          <div class="stat"><strong>${item.city}</strong><span>城市</span></div>
          <div class="stat"><strong>${item.area}</strong><span>面积</span></div>
          <div class="stat"><strong>${item.date}</strong><span>建成/进展</span></div>
          <div class="stat"><strong>${item.province}</strong><span>省份</span></div>
        </div>
      </div>
    </a>
  `;
}

function renderBranches() {
  const route = parseRoute();
  const filters = ["全部", "四川", "成都", "自贡", "云南", "浙江", "福建"];
  const active = route.params.filter || "全部";
  const list =
    active === "全部"
      ? branches
      : branches.filter((item) => item.province === active || item.city === active || item.name.includes(active));

  const body = `
    ${intro("全国分馆", "从成都牧马山创始馆到天府家风馆、德宏馆与厦门融合馆，华夏家风馆正在构建面向全国的家风文化传播网络。")}
    <div class="content">
      <div class="filter-chips" aria-label="省份或城市筛选">
        ${filters
          .map(
            (filter) => `
            <button class="filter-chip ${filter === active ? "active" : ""}" type="button" onclick="go('branches?filter=${encodeURIComponent(filter)}')">${filter}</button>
          `,
          )
          .join("")}
      </div>
      <div class="card-list">
        ${list.length ? list.map(renderBranchCard).join("") : `<div class="empty">暂无相关分馆</div>`}
      </div>
    </div>
  `;
  return pageShell("分馆", body);
}

function renderBranchDetail(id) {
  const item = branches.find((entry) => entry.id === id) || branches[0];
  const body = `
    <div class="detail-hero">
      ${img(item.image, item.name)}
      <div class="detail-hero-copy">
        <span class="hall-mark">${item.province} · ${item.city}</span>
        <h2>${item.name}</h2>
        <p>${item.feature}</p>
      </div>
    </div>
    <article class="prose">
      <div class="info-grid">
        <div class="info-cell"><span>位置</span><strong>${item.location}</strong></div>
        <div class="info-cell"><span>面积</span><strong>${item.area}</strong></div>
        <div class="info-cell"><span>建成时间</span><strong>${item.date}</strong></div>
        <div class="info-cell"><span>城市</span><strong>${item.province} · ${item.city}</strong></div>
      </div>
      <p>${item.overview}</p>
      <p>展陈内容围绕“一馆三堂”展开，结合在地人物、在地民风、地方文旅资源与家风教育场景，形成适合当地传播的家风文化空间。</p>
    </article>
  `;
  return pageShell("分馆详情", body, { back: "branches" });
}

function renderEventCard(item) {
  return `
    <a class="media-card" href="#/event/${item.id}">
      ${img(item.image, item.title)}
      <div>
        <h3>${item.title}</h3>
        <p>${item.intro}</p>
        <div class="meta-row">
          <span class="meta"><i data-lucide="clock"></i>${item.time}</span>
          <span class="meta"><i data-lucide="map-pin"></i>${item.place}</span>
        </div>
      </div>
    </a>
  `;
}

function renderEvents() {
  const route = parseRoute();
  const active = route.params.cat || "study";
  const list = events.filter((item) => item.category === active);
  const body = `
    ${intro("活动", "面向家庭、青少年、社区与政企单位，开展研学体验、家风讲堂、祭祀先贤和社区治理活动。")}
    <div class="content">
      ${renderTabs(eventTabs, active, "events")}
      <div class="card-list">
        ${list.length ? list.map(renderEventCard).join("") : `<div class="empty">暂无相关内容</div>`}
      </div>
      <section class="section case-section">
        <div class="section-head">
          <div>
            <h2 class="section-title">经典案例</h2>
            <p class="section-kicker">从灯会到社区，从线下到线上</p>
          </div>
        </div>
        <div class="card-list">
          ${caseCards
            .map(
              (item) => `
                <article class="media-card">
                  ${img(item.image, item.title)}
                  <div>
                    <h3>${item.title}</h3>
                    <p>${item.intro}</p>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
  return pageShell("活动", body);
}

function renderEventDetail(id) {
  const item = events.find((entry) => entry.id === id) || events[0];
  const body = `
    <div class="detail-hero">
      ${img(item.image, item.title)}
      <div class="detail-hero-copy">
        <span class="hall-mark">${eventTabs.find((tab) => tab.id === item.category)?.label || "活动"}</span>
        <h2>${item.title}</h2>
        <p>${item.intro}</p>
      </div>
    </div>
    <article class="prose">
      <div class="info-grid">
        <div class="info-cell"><span>时间</span><strong>${item.time}</strong></div>
        <div class="info-cell"><span>地点</span><strong>${item.place}</strong></div>
      </div>
      <p>${item.detail}</p>
      <p>报名咨询可联系华夏家风馆运营团队，工作人员将根据活动档期、城市分馆与参与人数提供具体安排。</p>
    </article>
    <div class="action-row">
      <button class="ghost-btn" type="button" onclick="go('events?cat=${item.category}')"><i data-lucide="list"></i>活动列表</button>
      <button class="primary-btn" type="button" onclick="showToast('报名咨询：请联系华夏家风馆运营团队或对应分馆客服，工作人员将为您确认活动名额。')"><i data-lucide="send"></i>报名</button>
    </div>
  `;
  return pageShell("活动详情", body, { back: `events?cat=${item.category}` });
}

function renderProductCard(item) {
  return `
    <a class="media-card" href="#/product/${item.id}">
      ${img(item.image, item.name)}
      <div>
        <h3>${item.name}</h3>
        <p>${item.intro}</p>
        <div class="meta-row">
          <span class="meta price"><i data-lucide="badge-yen"></i>${item.price}</span>
        </div>
      </div>
    </a>
  `;
}

function renderShop() {
  const route = parseRoute();
  const active = route.params.cat || "ruler";
  const list = products.filter((item) => item.category === active);
  const hot = products.find((item) => item.id === "surname-ruler");
  const body = `
    ${intro("文创商城", "从姓氏戒尺到家风书籍、传统工艺，把家风文化转化为可带走、可赠礼、可定制的生活美学。")}
    <div class="content">
      <section class="section">
        <div class="hot-product" onclick="go('product/surname-ruler')" role="button" tabindex="0">
          ${img(hot.image, hot.name)}
          <div>
            <span class="hall-mark">爆款推荐</span>
            <h2>${hot.name}</h2>
            <p>${hot.intro} 灯会期间成为爆款，文创收益约2万/天。</p>
          </div>
        </div>
      </section>
      ${renderTabs(productTabs, active, "shop")}
      <div class="card-list">
        ${list.length ? list.map(renderProductCard).join("") : `<div class="empty">暂无相关内容</div>`}
      </div>
    </div>
  `;
  return pageShell("文创商城", body, { back: "home" });
}

function renderProductDetail(id) {
  const item = products.find((entry) => entry.id === id) || products[0];
  const body = `
    <div class="detail-hero">
      ${img(item.image, item.name)}
      <div class="detail-hero-copy">
        <span class="hall-mark">${productTabs.find((tab) => tab.id === item.category)?.label || "文创"}</span>
        <h2>${item.name}</h2>
        <p>${item.intro}</p>
      </div>
    </div>
    <article class="prose">
      <div class="info-grid">
        <div class="info-cell"><span>价格</span><strong>${item.price}</strong></div>
        <div class="info-cell"><span>分类</span><strong>${productTabs.find((tab) => tab.id === item.category)?.label}</strong></div>
      </div>
      <p>${item.detail}</p>
      <p>本期不接入在线支付和订单管理，商品展示用于咨询与线下购买对接。</p>
    </article>
    <div class="action-row">
      <button class="ghost-btn" type="button" onclick="go('shop?cat=${item.category}')"><i data-lucide="shopping-bag"></i>商品列表</button>
      <button class="primary-btn" type="button" onclick="showToast('购买咨询：请联系华夏家风馆文创供应链中心，支持活动采购、分馆陈列与家庭定制。')"><i data-lucide="message-circle"></i>联系购买</button>
    </div>
  `;
  return pageShell("商品详情", body, { back: `shop?cat=${item.category}` });
}

function renderAbout() {
  const body = `
    ${intro("关于华夏家风馆", "华夏家风馆是敬仰祖宗先贤和革命先贤的圣地，是社会主义核心价值观传播基地，也是华夏儿女的精神家园。")}
    <div class="content">
      <section class="section">
        <article class="plain-card">
          <h3>使命与愿景</h3>
          <p>使命：弘扬华夏家风，传承华夏美德，立德树人，滋养时代新风。</p>
          <p>愿景：润泽千家万户，涵养文明正气，兴家报国，共筑精神家园。</p>
        </article>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">一馆三堂</h2>
            <p class="section-kicker">民族、国家、家庭与个人层层递进</p>
          </div>
        </div>
        <div class="feature-strip">
          ${hallBanners
            .map(
              (hall) => `
                <article class="plain-card">
                  <h3>${hall.title}</h3>
                  <p>${hall.mark}：${hall.intro}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">创始人故事</h2>
            <p class="section-kicker">从企业创业到公益建馆</p>
          </div>
        </div>
        <article class="media-card">
          ${img("assets/founder-hall.jpg", "华夏家风馆创始馆")}
          <div>
            <h3>牟德彬</h3>
            <p>1973年生，四川籍，“剑锋领带”和“红谷”皮具创始人，全国首个民营公益家风馆“华夏家风馆”创立者，推动家风文化在全国多座城市落地实践。</p>
          </div>
        </article>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">发展历程</h2>
            <p class="section-kicker">2007年至2025年关键节点</p>
          </div>
        </div>
        <div class="timeline">
          ${timeline.map(([year, text]) => `<div class="timeline-item"><strong>${year}</strong><span>${text}</span></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">组织架构</h2>
            <p class="section-kicker">一阁一会二院四中心</p>
          </div>
        </div>
        <div class="org-grid">
          ${["群贤阁", "华夏家风联盟会", "家风馆规划设计院", "家风文化研究院", "家风文创供应链中心", "家风建设中心", "社会治理中心", "运营支撑中心"]
            .map((item) => `<div class="org-item">${item}</div>`)
            .join("")}
        </div>
      </section>
    </div>
  `;
  return pageShell("关于", body);
}

function renderNav(activePage) {
  const nav = document.querySelector("#bottomNav");
  const current = activePage === "content" ? "hall" : activePage === "branch" ? "branches" : activePage === "event" ? "events" : activePage;
  nav.innerHTML = navItems
    .map(
      (item) => `
      <button class="nav-item ${item.route === current ? "active" : ""}" type="button" onclick="go('${item.route}')" aria-label="${item.label}">
        <i data-lucide="${item.icon}"></i>
        <span>${item.label}</span>
      </button>
    `,
    )
    .join("");
}

function bindImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        const fallback = image.getAttribute("data-fallback") || fallbackImage;
        if (image.src.includes(fallback)) return;
        image.src = fallback;
      },
      { once: true },
    );
  });
}

async function sharePage() {
  const title = document.title;
  const text = "华夏家风馆线上展示平台";
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast("链接已复制，可通过微信或浏览器分享给好友。");
  } catch (error) {
    showToast("请使用浏览器自带分享功能，或手动复制当前页面链接。");
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

function render() {
  clearInterval(carouselTimer);
  carouselTimer = null;
  const toast = document.querySelector("#toast");
  if (toast) toast.classList.remove("show");
  const route = parseRoute();
  const app = document.querySelector("#app");

  if (route.page === "home") app.innerHTML = renderHome();
  else if (route.page === "hall") app.innerHTML = renderHall();
  else if (route.page === "content") app.innerHTML = renderContentDetail(route.id);
  else if (route.page === "branches") app.innerHTML = renderBranches();
  else if (route.page === "branch") app.innerHTML = renderBranchDetail(route.id);
  else if (route.page === "events") app.innerHTML = renderEvents();
  else if (route.page === "event") app.innerHTML = renderEventDetail(route.id);
  else if (route.page === "shop") app.innerHTML = renderShop();
  else if (route.page === "product") app.innerHTML = renderProductDetail(route.id);
  else if (route.page === "about") app.innerHTML = renderAbout();
  else {
    go("home");
    return;
  }

  renderNav(route.page);
  bindImageFallbacks();
  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  window.scrollTo(0, 0);
  if (route.page === "home") {
    carouselIndex = 0;
    setCarousel(0);
    startCarousel();
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);

window.go = go;
window.setCarousel = setCarousel;
window.sharePage = sharePage;
window.showToast = showToast;
