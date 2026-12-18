// 陕西高职单招择校通 —— 院校数据
// 分数线来源：2026年陕西省高职分类考试（单招）各校公示的预录取分数线整理（图片表格 + 公开信息交叉核对）。
// 分数为「文化素质+职业技能」综合分（满分600），普高生与三校生分别划线。仅供参考，以官方为准。
// majors 为该校代表性招生专业方向（非全量名单），以当年招生简章为准。

const CATS = [
  { id: "jixie",    name: "机械制造",   icon: "⚙️", desc: "数控、机电、模具、汽车等装备制造" },
  { id: "dianzi",   name: "电子信息",   icon: "💻", desc: "计算机、软件、通信、电子、大数据" },
  { id: "tielu",    name: "铁路城轨",   icon: "🚄", desc: "铁道工程、机车、供电、运营、城轨" },
  { id: "hangkong", name: "航空民航",   icon: "✈️", desc: "飞机维修、无人机、民航服务、发动机" },
  { id: "nengyuan", name: "电力能源",   icon: "⚡", desc: "电力系统、输配电、煤矿、化工、油气" },
  { id: "yiyao",    name: "医药卫生",   icon: "🏥", desc: "护理、临床、药学、口腔、医学检验" },
  { id: "jiaoyu",   name: "教育学前",   icon: "🧒", desc: "学前教育、小学教育、音乐教育" },
  { id: "caijing",  name: "财经商贸",   icon: "📊", desc: "会计、电商、物流、市场营销、金融" },
  { id: "jianzhu",  name: "土木建筑",   icon: "🏗️", desc: "建筑工程、造价、测量、市政、装饰" },
  { id: "nonglin",  name: "农林牧渔",   icon: "🌱", desc: "农林、园艺、畜牧兽医、食品加工" },
  { id: "yishu",    name: "艺术表演",   icon: "🎨", desc: "戏曲、舞蹈、音乐、美术、动漫设计" },
  { id: "shenghuo", name: "旅游烹饪",   icon: "🍜", desc: "旅游、酒店、烹饪、高速铁路客运" }
];

// 按身份取线：t=三校生 / p=普高生
const COLLEGES = [
  // ===== 有2026分数线的32所（按图片表格） =====
  {
    code: "8061", name: "陕西工业职业技术大学", nature: "国家示范 · 双高A档", tier: "公办", city: "咸阳",
    plan: 4000, sanXiao: 492.57, puGao: 519.93, hot: ["机械制造及自动化", "电气自动化技术", "数控技术"],
    majors: {
      jixie: ["机械制造及自动化", "数控技术", "模具设计与制造", "材料成型及控制技术", "工业机器人技术", "汽车检测与维修技术", "新能源汽车技术"],
      dianzi: ["电气自动化技术", "电子信息工程技术", "计算机网络技术", "软件技术", "大数据技术"],
      jianzhu: ["建筑工程技术", "工程造价"],
      nengyuan: ["光伏工程技术", "应用化工技术", "石油化工技术", "药品生产技术"],
      caijing: ["大数据与会计", "现代物流管理", "电子商务"]
    }
  },
  {
    code: "8060", name: "陕西农林职业技术大学", nature: "国家示范 · 双高（原杨凌职院）", tier: "公办", city: "杨凌",
    plan: 4800, sanXiao: 470, puGao: 506.67, hot: ["水利工程", "现代农业技术", "畜牧兽医"],
    majors: {
      nonglin: ["现代农业技术", "园艺技术", "畜牧兽医", "动物医学", "林业技术", "园林技术", "食品检验检测技术", "农业生物技术"],
      jianzhu: ["水利工程", "建筑工程技术", "工程造价", "智能建造技术"],
      tielu: ["城市轨道交通工程技术", "城市轨道交通运营管理", "道路与桥梁工程技术", "工程测量技术"],
      jixie: ["机电一体化技术", "机械制造及自动化", "工业机器人技术", "汽车制造与试验技术", "新能源汽车技术", "电力系统自动化技术"],
      dianzi: ["计算机应用技术", "大数据技术", "软件技术", "现代通信技术", "动漫制作技术"],
      caijing: ["大数据与会计", "大数据与财务管理", "电子商务", "现代物流管理"]
    }
  },
  {
    code: "8126", name: "西安航空职业技术学院", nature: "国家示范 · 双高", tier: "公办", city: "西安(阎良)",
    plan: 3500, sanXiao: 490.67, puGao: 506.33, hot: ["飞机机电设备维修", "无人机应用技术", "航空发动机装配调试"],
    majors: {
      hangkong: ["飞机机电设备维修", "航空发动机装配调试技术", "无人机应用技术", "飞机电子设备维修", "飞行器数字化制造技术", "民航运输服务", "空中乘务", "航空物流管理", "通用航空器维修"],
      jixie: ["机械制造及自动化", "数控技术", "模具设计与制造", "材料成型及控制技术", "智能焊接技术"],
      dianzi: ["电气自动化技术", "电子信息工程技术", "计算机网络技术", "软件技术", "大数据技术"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8128", name: "陕西铁路工程职业技术学院", nature: "国家示范 · 双高", tier: "公办", city: "渭南",
    plan: 2560, sanXiao: 489.3, puGao: 502, hot: ["铁道工程技术", "城市轨道交通工程技术", "盾构施工技术"],
    majors: {
      tielu: ["铁道工程技术", "高速铁路施工与维护", "城市轨道交通工程技术", "地下与隧道工程技术", "铁道供电技术", "铁道信号自动控制", "铁道交通运营管理", "铁道机车运用与维护", "动车组检修技术", "铁道养路机械应用技术"],
      jianzhu: ["道路与桥梁工程技术", "工程测量技术", "工程造价", "建设工程监理", "建筑工程技术"],
      jixie: ["机电一体化技术", "智能焊接技术"]
    }
  },
  {
    code: "8122", name: "陕西国防工业职业技术学院", nature: "国家示范 · 双高", tier: "公办", city: "西安(鄠邑)",
    plan: 3700, sanXiao: 495, puGao: 514.33, hot: ["机电一体化技术", "应用化工技术", "数控技术"],
    majors: {
      jixie: ["机电一体化技术", "数控技术", "数字化设计与制造技术", "机械制造及自动化", "模具设计与制造", "工业机器人技术", "智能焊接技术", "汽车检测与维修技术", "新能源汽车技术"],
      nengyuan: ["应用化工技术", "石油化工技术", "化工智能制造技术", "药品生产技术"],
      dianzi: ["电气自动化技术", "电子信息工程技术", "应用电子技术", "无人机应用技术", "无人机测绘技术", "大数据技术", "物联网应用技术", "现代移动通信技术"],
      jianzhu: ["建筑工程技术", "工程造价", "建筑消防技术", "工程测量技术"],
      caijing: ["大数据与会计", "电子商务", "网络营销与直播电商", "现代物流管理"],
      yishu: ["环境艺术设计", "室内艺术设计", "动漫制作技术"]
    }
  },
  {
    code: "8125", name: "陕西职业技术学院", nature: "国家示范 · 双高", tier: "公办", city: "西安",
    plan: 4850, sanXiao: 469, puGao: 496.33, hot: ["学前教育", "旅游管理", "网络营销与直播电商"],
    majors: {
      jiaoyu: ["学前教育", "早期教育", "音乐教育"],
      shenghuo: ["旅游管理", "酒店管理与数字化运营", "网络营销与直播电商", "智慧健康养老服务与管理"],
      caijing: ["大数据与会计", "电子商务", "现代物流管理", "人力资源管理", "大数据与财务管理"],
      dianzi: ["计算机应用技术", "电子信息工程技术", "动漫制作技术", "人工智能技术应用", "数字媒体技术"],
      jianzhu: ["建筑工程技术", "工程造价", "工程测量技术", "土木工程检测技术", "道路与桥梁工程技术"],
      jixie: ["机电一体化技术", "汽车检测与维修技术", "汽车制造与试验技术", "新能源汽车技术", "无人机应用技术"]
    }
  },
  {
    code: "8124", name: "陕西能源职业技术学院", nature: "省级示范 · 双高", tier: "公办", city: "咸阳",
    plan: 3900, sanXiao: 432.7, puGao: 472.7, hot: ["煤矿智能开采技术", "护理", "机电一体化技术"],
    examNote: "普高生职业适应性面试300；三校生专业能力笔试100+技术技能面试200，咸阳/临潼两考点",
    majors: {
      nengyuan: ["煤矿智能开采技术", "煤田地质勘查", "通风技术与安全管理", "煤化工技术", "电气自动化技术"],
      yiyao: ["护理", "药学", "医学检验技术", "口腔医学技术", "医学影像技术", "康复治疗技术"],
      jixie: ["机电一体化技术", "新能源汽车技术"],
      jianzhu: ["建筑工程技术", "工程造价"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8138", name: "咸阳职业技术学院", nature: "省级示范 · 双高", tier: "公办", city: "咸阳",
    plan: 4800, sanXiao: 486.87, puGao: 517.62, hot: ["护理", "学前教育", "新能源汽车技术"],
    majors: {
      yiyao: ["护理", "药学", "医学检验技术"],
      jiaoyu: ["学前教育", "小学教育"],
      jixie: ["机电一体化技术", "工业机器人技术", "汽车检测与维修技术", "新能源汽车技术", "电梯工程技术"],
      nonglin: ["动物医学", "宠物养护与驯导"],
      jianzhu: ["建筑工程技术", "工程造价", "工程测量技术"],
      dianzi: ["计算机应用技术", "大数据技术"],
      caijing: ["大数据与会计", "电子商务"]
    }
  },
  {
    code: "8119", name: "西安铁路职业技术学院", nature: "省级示范", tier: "公办", city: "西安",
    plan: 3500, sanXiao: 476, puGao: 488, hot: ["城市轨道交通运营管理", "动车组检修技术", "铁道机车运用与维护"],
    majors: {
      tielu: ["铁道机车运用与维护", "动车组检修技术", "城市轨道交通运营管理", "城市轨道车辆应用技术", "铁道供电技术", "铁道信号自动控制", "铁道交通运营管理", "高速铁路客运服务", "铁道通信与信息化技术", "城市轨道交通机电技术", "城市轨道交通供配电技术", "高速铁路综合维修技术"],
      dianzi: ["铁道通信与信息化技术", "大数据技术"],
      jixie: ["机电一体化技术", "数控技术"],
      caijing: ["铁路物流管理"]
    }
  },
  {
    code: "8110", name: "西安电力高等专科学校", nature: "省级示范（隶属国家电网）", tier: "公办", city: "西安",
    plan: 322, sanXiao: null, puGao: 447, note: "不招收三校生；普高生预录取线 447~483，递补 393", hot: ["发电厂及电力系统", "供用电技术", "高压输配电线路"],
    majors: {
      nengyuan: ["发电厂及电力系统", "供用电技术", "电力系统继电保护技术", "高压输配电线路施工运行与维护", "热能动力工程技术", "电气自动化技术"]
    }
  },
  {
    code: "8121", name: "陕西财经职业技术学院", nature: "省级示范", tier: "公办", city: "咸阳",
    plan: 4600, sanXiao: 432.7, puGao: 472.7, hot: ["大数据与会计", "财务管理", "市场营销"],
    majors: {
      caijing: ["大数据与会计", "财务管理", "市场营销", "电子商务", "现代物流管理", "金融科技应用", "跨境电子商务"],
      dianzi: ["计算机网络技术", "数字媒体技术", "大数据技术"],
      shenghuo: ["旅游管理", "酒店管理与数字化运营"]
    }
  },
  {
    code: "8123", name: "陕西交通职业技术学院", nature: "省级示范", tier: "公办", city: "西安",
    plan: 4650, sanXiao: 481, puGao: 505, hot: ["道路与桥梁工程技术", "汽车检测与维修技术", "智能交通技术"],
    majors: {
      jianzhu: ["道路与桥梁工程技术", "道路工程检测技术", "工程造价"],
      jixie: ["汽车检测与维修技术", "新能源汽车技术", "工程机械运用技术"],
      tielu: ["铁道工程技术", "城市轨道交通运营管理", "城市轨道交通机电技术"],
      dianzi: ["智能交通技术", "软件技术"],
      caijing: ["现代物流管理", "汽车技术服务与营销"]
    }
  },
  {
    code: "8133", name: "宝鸡职业技术学院", nature: "省级示范", tier: "公办", city: "宝鸡",
    plan: 4900, sanXiao: 472, puGao: 471, hot: ["护理", "学前教育", "临床医学"],
    majors: {
      yiyao: ["护理", "临床医学", "药学", "医学检验技术", "医学影像技术", "中药学", "中医学", "针灸推拿"],
      jiaoyu: ["学前教育", "小学教育"],
      nonglin: ["畜牧兽医", "动物医学"],
      jixie: ["机电一体化技术", "机械设计与制造", "汽车检测与维修技术"],
      caijing: ["大数据与会计", "电子商务"]
    }
  },
  {
    code: "8109", name: "陕西航空职业技术学院", nature: "省级示范", tier: "公办", city: "汉中",
    plan: 2500, sanXiao: 383, puGao: 439, hot: ["航空材料精密成型技术", "机械设计与制造", "模具设计与制造"],
    majors: {
      hangkong: ["航空材料精密成型技术", "航空发动机制造技术", "飞机机电设备维修", "无人机应用技术"],
      jixie: ["机械设计与制造", "模具设计与制造", "数控技术", "机电一体化技术"],
      dianzi: ["电气自动化技术", "电子信息工程技术", "计算机应用技术"]
    }
  },
  {
    code: "8141", name: "汉中职业技术学院", nature: "省级示范", tier: "公办", city: "汉中",
    plan: 2300, sanXiao: 439.2, puGao: 490.8, hot: ["护理", "口腔医学", "茶树栽培与茶叶加工"],
    majors: {
      yiyao: ["护理", "临床医学", "口腔医学", "药学", "医学检验技术"],
      jiaoyu: ["学前教育", "小学教育"],
      nonglin: ["茶树栽培与茶叶加工", "园林技术", "畜牧兽医"],
      jixie: ["机电一体化技术", "汽车检测与维修技术"],
      jianzhu: ["建筑工程技术"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8142", name: "延安职业技术学院", nature: "省级示范", tier: "公办", city: "延安",
    plan: 1800, sanXiao: 444.11, puGao: 473.67, hot: ["石油工程技术", "旅游管理(红色旅游)", "机电一体化技术"],
    majors: {
      nengyuan: ["石油工程技术", "油气储运技术", "石油化工技术"],
      shenghuo: ["旅游管理", "酒店管理与数字化运营", "航海技术", "轮机工程技术"],
      jixie: ["机电一体化技术", "汽车检测与维修技术", "机械制造及自动化"],
      jiaoyu: ["学前教育"],
      yiyao: ["护理", "药学"],
      jianzhu: ["建筑工程技术"],
      nonglin: ["园艺技术"]
    }
  },
  {
    code: "8143", name: "渭南职业技术学院", nature: "省级示范", tier: "公办", city: "渭南",
    plan: 2500, sanXiao: 434, puGao: 442, hot: ["临床医学", "中药学", "护理"],
    majors: {
      yiyao: ["临床医学", "护理", "中药学", "中医学", "药学", "医学检验技术", "针灸推拿"],
      jiaoyu: ["学前教育", "小学教育"],
      jixie: ["汽车检测与维修技术"],
      nonglin: ["园林技术", "食品检验检测技术"],
      dianzi: ["计算机应用技术"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8148", name: "西安医学高等专科学校", nature: "省级示范 · 民办", tier: "民办", city: "西安",
    plan: 3900, sanXiao: 376, puGao: 470, hot: ["临床医学", "护理", "口腔医学"],
    majors: {
      yiyao: ["临床医学", "口腔医学", "护理", "药学", "医学检验技术", "医学影像技术", "康复治疗技术"]
    }
  },
  {
    code: "8129", name: "陕西邮电职业技术学院", nature: "普通公办", tier: "公办", city: "咸阳",
    plan: 1200, sanXiao: 399.1, puGao: 446, hot: ["现代通信技术", "通信工程设计与监理", "大数据技术"],
    majors: {
      dianzi: ["现代通信技术", "通信工程设计与监理", "大数据技术", "软件技术", "物联网应用技术", "铁道通信与信息化技术"],
      caijing: ["电子商务", "市场营销", "现代物流管理"]
    }
  },
  {
    code: "8106", name: "陕西工商职业学院", nature: "普通公办", tier: "公办", city: "西安",
    plan: 3233, sanXiao: 551, puGao: 555, mark: 750, note: "综评满分750，已折算为百分制排名", hot: ["现代物流管理", "电子商务", "大数据与会计"],
    majors: {
      caijing: ["现代物流管理", "电子商务", "大数据与会计", "市场营销", "人力资源管理"],
      shenghuo: ["旅游管理", "酒店管理与数字化运营", "烹饪工艺与营养"],
      yiyao: ["护理"],
      dianzi: ["计算机应用技术", "大数据技术", "信息安全技术应用"],
      jiaoyu: ["学前教育"]
    }
  },
  {
    code: "8139", name: "西安职业技术学院", nature: "普通公办", tier: "公办", city: "西安",
    plan: 3000, sanXiao: 446, puGao: 429, hot: ["机电一体化技术", "动漫制作技术", "电气自动化技术"],
    majors: {
      jixie: ["机电一体化技术", "电气自动化技术", "数控技术", "汽车制造与试验技术"],
      dianzi: ["计算机应用技术", "软件技术", "动漫制作技术", "电子信息工程技术"],
      yishu: ["数字媒体技术", "建筑室内设计"],
      yiyao: ["护理"],
      jiaoyu: ["学前教育"],
      caijing: ["大数据与会计", "电子商务"],
      jianzhu: ["建筑工程技术"]
    }
  },
  {
    code: "8140", name: "商洛职业技术学院", nature: "普通公办", tier: "公办", city: "商洛",
    plan: 1400, sanXiao: 379.94, puGao: 413.67, hot: ["临床医学", "护理", "大数据与会计"],
    majors: {
      yiyao: ["临床医学", "护理", "医学检验技术", "药学", "中医学"],
      jianzhu: ["建设工程管理"],
      caijing: ["大数据与会计"],
      jiaoyu: ["学前教育", "小学教育"],
      jixie: ["机电一体化技术"]
    }
  },
  {
    code: "8144", name: "安康职业技术学院", nature: "普通公办", tier: "公办", city: "安康",
    plan: 2000, sanXiao: 361.8, puGao: 396.9, hot: ["学前教育", "护理", "建筑工程技术"],
    majors: {
      jiaoyu: ["学前教育", "小学教育"],
      yiyao: ["临床医学", "护理", "医学检验技术", "康复治疗技术"],
      jianzhu: ["建筑工程技术", "工程造价"],
      caijing: ["大数据与会计"],
      shenghuo: ["旅游管理"]
    }
  },
  {
    code: "8145", name: "铜川职业技术学院", nature: "普通公办", tier: "公办", city: "铜川",
    plan: 1500, sanXiao: 366, puGao: 405, hot: ["机电一体化技术", "陶瓷设计与工艺", "护理"],
    majors: {
      jixie: ["机电一体化技术", "数字化设计与制造技术", "汽车制造与试验技术"],
      yishu: ["陶瓷设计与工艺"],
      yiyao: ["护理", "药学"],
      jianzhu: ["建筑工程技术"],
      dianzi: ["计算机应用技术"],
      jiaoyu: ["学前教育"]
    }
  },
  {
    code: "8149", name: "榆林职业技术学院", nature: "普通公办", tier: "公办", city: "榆林",
    plan: 1200, sanXiao: 335, puGao: 367.5, hot: ["机电一体化技术", "应用化工技术", "煤矿智能开采技术"],
    majors: {
      nengyuan: ["应用化工技术", "煤矿智能开采技术", "矿山机电与智能装备", "化工自动化技术"],
      jixie: ["机电一体化技术", "电气自动化技术"],
      yiyao: ["护理", "药学"],
      jiaoyu: ["学前教育"],
      dianzi: ["云计算技术应用", "数字媒体技术"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8151", name: "陕西机电职业技术学院", nature: "普通公办", tier: "公办", city: "宝鸡",
    plan: 2600, sanXiao: 347, puGao: 359, hot: ["机电一体化技术", "电气自动化技术", "铁道交通运营管理"],
    majors: {
      jixie: ["机电一体化技术", "电气自动化技术", "机械制造及自动化", "汽车检测与维修技术", "数控技术"],
      tielu: ["铁道交通运营管理"],
      dianzi: ["计算机网络技术", "大数据技术", "电子信息工程技术", "物联网应用技术"],
      jianzhu: ["建筑工程技术"],
      caijing: ["网络营销与直播电商", "大数据与会计"]
    }
  },
  {
    code: "8152", name: "神木职业技术学院", nature: "普通公办", tier: "公办", city: "神木",
    plan: 1000, sanXiao: 339, puGao: 385, hot: ["机电一体化技术", "应用化工技术", "护理"],
    majors: {
      nengyuan: ["应用化工技术", "煤矿智能开采技术"],
      jixie: ["机电一体化技术"],
      yiyao: ["护理", "药学", "康复治疗技术"],
      jiaoyu: ["学前教育"],
      dianzi: ["计算机应用技术"],
      caijing: ["大数据与会计"]
    }
  },
  {
    code: "8137", name: "陕西省建筑职工大学", nature: "普通公办（成人高校）", tier: "公办", city: "西安",
    plan: 950, sanXiao: 228.1, puGao: 229.431, hot: ["建筑工程技术", "工程造价", "建设工程管理"],
    majors: {
      jianzhu: ["建筑工程技术", "工程造价", "建设工程管理", "市政工程技术", "建筑装饰工程技术"]
    }
  },
  {
    code: "8108", name: "陕西开放职工大学", nature: "普通公办（成人高校）", tier: "公办", city: "西安",
    plan: 500, sanXiao: 370.5, puGao: 431, hot: ["大数据与会计", "行政管理"],
    majors: {
      caijing: ["大数据与会计", "市场营销", "现代物流管理"]
    }
  },
  {
    code: "8150", name: "陕西艺术职业学院", nature: "普通公办", tier: "公办", city: "西安",
    plan: 500, sanXiao: 226.7, puGao: 253.28, hot: ["戏曲表演", "舞蹈表演", "音乐表演"],
    majors: {
      yishu: ["戏曲表演", "舞蹈表演", "音乐表演", "书画艺术", "工艺美术品设计", "播音与主持", "动漫设计", "数字媒体艺术设计"],
      jiaoyu: ["学前教育(艺术方向)"]
    }
  },
  {
    code: "8136", name: "西安电力机械制造公司机电学院", nature: "普通公办（西电集团办）", tier: "公办", city: "西安",
    plan: 730, sanXiao: 348, puGao: 470, hot: ["机电一体化技术", "电气自动化技术", "发电厂及电力系统"],
    majors: {
      jixie: ["机电一体化技术", "数控技术", "智能控制技术"],
      nengyuan: ["电气自动化技术", "发电厂及电力系统"]
    }
  },
  {
    code: "8127", name: "陕西青年职业学院", nature: "普通公办", tier: "公办", city: "西安",
    plan: 1700, sanXiao: null, puGao: 500.67, note: "招三校生但按专业划线：2026年递补线约374~459分", hot: ["广告艺术设计", "学前教育", "城市轨道交通运营管理"],
    examNote: "分文化教育类/交通服务类/数字经济类三类测试；三校生专业能力笔试100+技术技能面试200",
    majors: {
      jiaoyu: ["学前教育", "小学教育"],
      shenghuo: ["城市轨道交通运营管理", "高速铁路客运服务", "空中乘务", "智慧健康养老服务与管理", "现代物流管理"],
      caijing: ["大数据与会计", "大数据与财务管理", "电子商务", "网络营销与直播电商", "软件技术"],
      dianzi: ["新闻采编与制作", "大数据技术", "动漫制作技术", "人工智能技术应用"],
      yishu: ["广告艺术设计", "舞蹈表演", "播音与主持", "视觉传达设计", "室内艺术设计"]
    }
  },

  // ===== 参加高职分类考试、未收集到2026统一分数线的院校（作兜底/浏览参考） =====
  { code: "BX01", name: "西安信息职业大学", nature: "职业本科", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["软件技术", "大数据技术", "城市轨道交通运营管理"],
    majors: {
      dianzi: ["软件技术", "大数据技术", "计算机网络技术", "物联网应用技术", "现代通信技术", "电子信息工程技术", "人工智能技术应用", "云计算技术应用", "动漫制作技术"],
      jixie: ["机电一体化技术", "机械制造及自动化", "工业机器人技术", "智能控制技术", "无人机应用技术", "汽车智能技术"],
      tielu: ["城市轨道交通运营管理", "城市轨道交通机电技术", "城市轨道交通通信信号技术", "城市轨道交通工程技术"],
      jianzhu: ["建筑工程技术", "建筑经济信息化管理", "建筑电气工程技术"],
      caijing: ["大数据与会计", "大数据与财务管理", "电子商务", "现代物流管理", "金融科技应用"],
      yishu: ["数字媒体艺术设计"]
    } },
  { code: "BX02", name: "西安汽车职业大学", nature: "职业本科", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["汽车工程技术", "新能源汽车工程技术"],
    majors: { jixie: ["汽车工程技术", "新能源汽车工程技术", "汽车检测与维修技术", "汽车服务工程技术"], dianzi: ["智能网联汽车技术"] } },
  { code: "BX03", name: "陕西经济管理职业技术学院", nature: "普通公办", tier: "公办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, note: "未公布2026分类考试线", hot: ["大数据与会计", "大数据与财务管理"],
    majors: { caijing: ["大数据与会计", "大数据与财务管理", "市场营销", "电子商务", "现代物流管理", "人力资源管理", "旅游管理", "现代物业管理"] } },
  { code: "BX04", name: "西安高新科技职业学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["计算机网络技术", "机电一体化技术"],
    majors: { dianzi: ["计算机网络技术", "软件技术", "大数据技术", "电子信息工程技术"], jixie: ["机电一体化技术", "数控技术"], jianzhu: ["建筑工程技术", "工程造价"] } },
  { code: "BX05", name: "西安城市建设职业学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["建筑工程技术", "工程造价"],
    majors: { jianzhu: ["建筑工程技术", "工程造价", "建设工程管理", "建筑装饰工程技术"], dianzi: ["计算机应用技术"], caijing: ["大数据与会计", "电子商务"] } },
  { code: "BX06", name: "陕西电子信息职业技术学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["电子信息工程技术", "软件技术"],
    majors: { dianzi: ["电子信息工程技术", "软件技术", "计算机网络技术", "应用电子技术", "集成电路技术"], jixie: ["机电一体化技术"] } },
  { code: "BX07", name: "西安海棠职业学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["医学美容技术", "护理"],
    majors: { yiyao: ["医学美容技术", "护理", "康复治疗技术", "药学"], caijing: ["大数据与会计"] } },
  { code: "BX08", name: "西安健康工程职业学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["智慧健康养老", "护理"],
    majors: { yiyao: ["护理", "智慧健康养老服务与管理", "康复治疗技术", "药学"], jiaoyu: ["学前教育"] } },
  { code: "BX09", name: "陕西旅游烹饪职业学院", nature: "民办", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["烹饪工艺与营养", "中西面点工艺"],
    majors: { shenghuo: ["烹饪工艺与营养", "中西面点工艺", "旅游管理", "酒店管理与数字化运营", "餐饮智能管理"] } },
  { code: "BX10", name: "宝鸡三和职业学院", nature: "民办", tier: "民办", city: "宝鸡", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["高速铁路客运服务", "机电一体化技术"],
    majors: { tielu: ["高速铁路客运服务", "城市轨道交通运营管理"], jixie: ["机电一体化技术", "汽车检测与维修技术"], yiyao: ["护理"], jiaoyu: ["学前教育"] } },
  { code: "BX11", name: "榆林能源科技职业学院", nature: "民办", tier: "民办", city: "榆林", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["应用化工技术", "机电一体化技术"],
    majors: { nengyuan: ["应用化工技术", "煤矿智能开采技术"], jixie: ["机电一体化技术", "汽车检测与维修技术"], yiyao: ["护理"], dianzi: ["计算机应用技术"] } },
  { code: "BX12", name: "宝鸡中北职业学院", nature: "民办", tier: "民办", city: "宝鸡", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["铁道机车运用与维护", "城市轨道交通车辆技术"],
    majors: { tielu: ["铁道机车运用与维护", "城市轨道交通车辆技术", "铁道供电技术", "高速铁路客运服务"], jixie: ["机电一体化技术"] } },
  // ===== 民办本科院校的专科单招 + 航天职工大学（2026在陕单招，未收录统一分数线） =====
  { code: "BX13", name: "陕西航天职工大学", nature: "公办（航天六院·成人高校）", tier: "公办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, note: "未公布分类考试线；2025高考专科批379~383分可参考", hot: ["机电一体化技术", "数控技术"],
    majors: { jixie: ["机电一体化技术", "数控技术", "模具设计与制造", "汽车检测与维修技术"], nengyuan: ["电气自动化技术"], dianzi: ["电子信息工程技术"] } },
  { code: "BX14", name: "西安思源学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["机电一体化技术", "大数据与会计"],
    majors: { jixie: ["机电一体化技术", "数控技术", "工业机器人技术"], dianzi: ["计算机应用技术", "大数据技术", "软件技术"], caijing: ["大数据与会计", "电子商务", "现代物流管理"], jianzhu: ["建筑工程技术", "工程造价"] } },
  { code: "BX15", name: "陕西国际商贸学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["药学", "中药学"],
    majors: { yiyao: ["药学", "中药学", "护理", "康复治疗技术"], caijing: ["大数据与会计", "电子商务", "市场营销"], jiaoyu: ["学前教育"] } },
  { code: "BX16", name: "西安培华学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["护理", "大数据与会计"],
    majors: { yiyao: ["护理", "药学"], jiaoyu: ["学前教育"], caijing: ["大数据与会计", "电子商务"], dianzi: ["计算机应用技术"] } },
  { code: "BX17", name: "西安欧亚学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["大数据与会计", "现代物流管理"],
    majors: { caijing: ["大数据与会计", "电子商务", "现代物流管理", "市场营销"], dianzi: ["计算机网络技术", "大数据技术"], yishu: ["数字媒体艺术设计"] } },
  { code: "BX18", name: "西安翻译学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["应用英语", "商务英语"],
    majors: { dianzi: ["应用英语", "商务英语", "应用日语", "计算机应用技术"], shenghuo: ["旅游管理", "酒店管理与数字化运营", "高速铁路客运服务"], jiaoyu: ["学前教育"], caijing: ["国际经济与贸易", "电子商务"] } },
  { code: "BX19", name: "西安外事学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["护理", "学前教育"],
    majors: { yiyao: ["护理", "药学", "康复治疗技术"], jiaoyu: ["学前教育"], caijing: ["大数据与会计", "电子商务"], shenghuo: ["旅游管理"] } },
  { code: "BX20", name: "西安工商学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["大数据与会计", "机电一体化技术"],
    majors: { caijing: ["大数据与会计", "市场营销", "电子商务"], jixie: ["机电一体化技术", "电气自动化技术"], dianzi: ["计算机应用技术", "软件技术"], jianzhu: ["建筑工程技术"] } },
  { code: "BX21", name: "西安明德理工学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["空中乘务", "计算机应用技术"],
    majors: { hangkong: ["空中乘务", "民航运输"], dianzi: ["计算机应用技术", "大数据技术", "电子信息工程技术", "通信软件技术"], caijing: ["大数据与会计"] } },
  { code: "BX22", name: "西安科技大学高新学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["机电一体化技术", "电气自动化技术"],
    majors: { jixie: ["机电一体化技术", "汽车检测与维修技术"], nengyuan: ["电气自动化技术", "发电厂及电力系统"], dianzi: ["计算机应用技术", "大数据技术"], jianzhu: ["建筑工程技术", "工程造价"] } },
  { code: "BX23", name: "西安交通工程学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["铁道供电技术", "城市轨道交通运营管理"],
    majors: { tielu: ["铁道供电技术", "城市轨道交通运营管理", "城市轨道交通车辆技术", "高速铁路客运服务", "铁道信号自动控制"], jixie: ["机电一体化技术", "动车组检修技术"], dianzi: ["铁道通信与信息化技术"] } },
  { code: "BX24", name: "陕西服装工程学院", nature: "民办本科（单招为专科）", tier: "民办", city: "西安", plan: null, sanXiao: null, puGao: null, noLine: true, hot: ["服装与服饰设计", "视觉传达设计"],
    majors: { yishu: ["服装与服饰设计", "视觉传达设计", "环境艺术设计", "数字媒体艺术设计", "表演艺术"], dianzi: ["计算机应用技术"], caijing: ["大数据与会计"] } }
];

const CITIES = ["西安", "杨凌", "咸阳", "渭南", "宝鸡", "汉中", "安康", "商洛", "延安", "榆林", "神木", "铜川"];

// 城市归属区域
const REGION = {
  "西安": "西安", "杨凌": "关中", "咸阳": "关中", "渭南": "关中", "宝鸡": "关中", "铜川": "关中",
  "汉中": "陕南", "安康": "陕南", "商洛": "陕南",
  "延安": "陕北", "榆林": "陕北", "神木": "陕北"
};

function regionOf(city) {
  const key = (city || "").replace(/\(.*\)/, "");
  return REGION[key] || "其他";
}

function catName(id) {
  const c = CATS.find(c => c.id === id);
  return c ? c.name : id;
}

// 2025 年分类考试首轮预录取线（普高生, 三校生），用于同比参考；缺则以 2026 单年为准
const LINES25 = {
  "8061":[465.3,450.94], "8060":[430,399.67], "8126":[436,424], "8128":[401,382],
  "8138":[384.5,315], "8124":[436,425], "8110":[416,null], "8119":[402,385],
  "8133":[383,359], "8122":[436,424], "8125":[432.67,401.67], "8121":[436.9,390.33],
  "8123":[434,413.76], "8141":[436,383], "8142":[437.5,411.01], "8143":[414,394],
  "8109":[494,369], "8148":[405,362], "8129":[477,387.5], "8140":[465.82,466],
  "8106":[218,178], "8151":[424,363], "8149":[420,261], "8152":[415,373.5]
};
function line25(c, isSan){ const v = LINES25[c.code]; return v ? (isSan ? v[1] : v[0]) : null; }

function collegeCats(c) {
  return Object.keys(c.majors || {});
}

function majorsOf(c, catId) {
  return (c.majors && c.majors[catId]) || [];
}

// 院校官方信息（官网/招生电话/招生章程链接），联网核实于 2026-12。
// 章程链接部分为转载站全文（学校官网招生网均有同名栏目）；查不到或存疑留 null，标「待核实」。
const SCHOOL_INFO = {
  "8061":{web:"https://www.snpu.edu.cn/",tel:"029-33152020",zc:"http://www.sxjybk.com/sxflks/2026/0317/131760.html"},
  "8060":{web:"https://www.snaftu.edu.cn/",tel:"029-87083921",zc:"https://news.qq.com/rain/a/20260322A03PQF00"},
  "8126":{web:"http://www.xihang.com.cn/",tel:"029-86852309",zc:"https://www.gx211.cn/news/20260212/n17708853048670.html"},
  "8128":{web:"https://www.sxri.net/",tel:"0913-2221078",zc:"https://zsw.sxri.net/1639/list.htm"},
  "8122":{web:"https://www.gfxy.com/",tel:"029-81481111",zc:"https://zs.gfxy.com/bkzn/zszc.htm"},
  "8125":{web:"https://www.svtc.edu.cn/",tel:"029-83618125",zc:"https://zsxx.svtc.edu.cn/"},
  "8124":{web:"http://www.snein.edu.cn/",tel:"029-33665101",zc:"https://news.qq.com/rain/a/20260323A03LCN00"},
  "8138":{web:"https://www.xypi.edu.cn/",tel:"029-33681888",zc:"https://zs.xypi.edu.cn/info/1007/7371.htm"},
  "8119":{web:"https://www.xatzy.com/",tel:"029-81610011",zc:"https://www.gx211.cn/news/20260212/n17708880259561.html"},
  "8110":{web:"http://www.xaepi.edu.cn/",tel:"029-61842139",zc:"https://www.xaepi.edu.cn/Information/news/37022"},
  "8121":{web:"https://www.scy.cn/",tel:"029-33732000",zc:"https://zsw.scy.cn/"},
  "8123":{web:"http://www.scct.cn/",tel:"029-86405005",zc:"http://www.scct.cn/zsw/"},
  "8133":{web:"https://www.bjvtc.com/",tel:"0917-3568018",zc:"https://www.sohu.com/a/991763661_121246714/"},
  "8109":{web:"https://www.sxhkxy.com/",tel:"0916-2385535",zc:"https://www.sxhkxy.com/index.php?c=category&id=4851"},
  "8141":{web:"https://zs.hzvtc.cn/",tel:"0916-2890000",zc:"https://jcb.hzvtc.cn/info/1023/2745.htm"},
  "8142":{web:"http://zsw.yapt.edu.cn/",tel:"0911-8262812",zc:"https://zsw.yapt.edu.cn/info/1072/2622.htm"},
  "8143":{web:"https://zsb.wnzy.net/",tel:"0913-2362555",zc:"https://www.dxsbb.com/news/57673.html"},
  "8148":{web:"https://zsw.xagdyz.com/",tel:"029-81483333",zc:"http://zsw.xagdyz.com/info/1161/5192.htm"},
  "8129":{web:"https://www.sptc.sn.cn/",tel:"029-33733333",zc:"https://www.sptc.sn.cn/"},
  "8106":{web:"https://zsjy.snbc.edu.cn/",tel:"029-81896100",zc:"https://www.eol.cn/shaanxi/shxzy/202607/t20260722_2758606.shtml"},
  "8139":{web:"https://zs.xzyedu.com.cn/",tel:"029-88638139",zc:"https://www.gx211.cn/news/20260212/n17708882169471.html"},
  "8140":{web:"http://zsw.slzyjsxy.com/",tel:"0914-2998383",zc:"https://www.gx211.cn/news/20260623/n17821988457496.html"},
  "8144":{web:"http://www.akvtc.cn/zsc/",tel:"0915-8171111",zc:"https://www.gx211.cn/news/20260212/n17708879482590.html"},
  "8145":{web:"https://zsw.tczyxy.net/",tel:"0919-3589363",zc:"https://zsw.tczyxy.net/"},
  "8149":{web:"http://www.yulinvtc.edu.cn/zsw/",tel:"0912-3456004",zc:"https://www.yulinvtc.edu.cn/zsw/info/1081/3259.htm"},
  "8151":{web:"http://zsw.sxjdzy.cn/",tel:"0917-3633887",zc:"https://zsw.sxjdzy.cn/"},
  "8152":{web:"https://www.smzy.edu.cn/zsw/",tel:"0912-8513000",zc:"https://smzy.edu.cn/zsw/info/1311/5937.htm"},
  "8137":{web:"http://www.sjzdedu.com/",tel:"029-88498507",zc:"https://www.6617.com/yuanxiao/zhangcheng_2907_3031.html"},
  "8108":{web:null,tel:null,zc:null,note:"招生代码8108官方对应院校存疑（有来源指向陕西航天职工大学），待核实"},
  "8150":{web:"http://www.sxavc.edu.cn/",tel:"029-87894789",zc:"http://zsw.sxavc.edu.cn/info/1072/2384.htm"},
  "8136":{web:"http://www.xdpxedu.com/",tel:"029-33199988",zc:"https://app.gaokaozhitongche.com/newsguide/h/lXkMYyKG"},
  "8127":{web:"http://www.sxqzy.com/",tel:"029-61289555",zc:"https://www.gx211.cn/news/20260212/n17708873891338.html"},
  "BX01":{web:"http://www.xivuedu.com/",tel:"029-85610683",zc:"https://www.dxsbb.com/news/57678.html"},
  "BX02":{web:"http://www.xvua.edu.cn/",tel:"029-83430000",zc:"https://www.eol.cn/shaanxi/shxgd/202605/t20260527_2738080.shtml"},
  "BX03":{web:"http://www.sxjgy.com/",tel:"029-88427211",zc:null},
  "BX04":{web:"http://www.xhtu.com.cn/",tel:"029-38028999",zc:"https://www.dxsbb.com/news/95792.html"},
  "BX05":{web:"http://www.xacsjsedu.com/",tel:"029-89026666",zc:"https://mp.weixin.qq.com/s/_1g7-sLynx35-xMZzYFeZA"},
  "BX06":{web:"http://www.sxitu.com/",tel:"029-82619336",zc:"https://www.gx211.cn/news/20260213/n17709615042796.html"},
  "BX07":{web:"http://www.xahtxy.cn/",tel:"029-62283333",zc:"https://www.gx211.cn/news/20260618/n17817698608225.html"},
  "BX08":{web:"http://www.xajkgc.cn/",tel:"029-63696115",zc:"https://www.gaokao.cn/school/3440/newsdetail/68001/200599"},
  "BX09":{web:"http://www.sntcc.cn/",tel:"029-36398022",zc:"https://www.gx211.cn/news/20260623/n17821946158686.html"},
  "BX10":{web:"http://www.sxshxy.cn/",tel:"0917-3973600",zc:"https://www.sxshxy.cn/index.php?ie=2-1131-39490-1"},
  "BX11":{web:"https://zsw.ylnkxy.com/",tel:"0912-3501618",zc:"https://www.worlduc.com/gaozhidanzhao/26124.html"},
  "BX12":{web:"https://www.bjzbzyxy.com/",tel:"0917-8813666",zc:"https://www.gx211.cn/news/20260213/n17709610095146.html"},
  "BX13":{web:"http://www.htzd.xahtjx.com/",tel:"029-85206353",zc:"https://app.gaokaozhitongche.com/newsguide/h/Rg1K4zeN"},
  "BX14":{web:"http://zb.xasyu.cn/",tel:"029-82601888",zc:"https://www.dxsbb.com/news/133146.html"},
  "BX15":{web:"https://zs.csiic.edu.cn/",tel:"029-33814555",zc:"https://zs.csiic.edu.cn/2025/0220/c5226a115155/page.htm"},
  "BX16":{web:"https://www.peihua.edu.cn/zhaosheng/",tel:"029-85680000",zc:"https://app.gaokaozhitongche.com/newsguide/h/vgMlB2oX"},
  "BX17":{web:"https://zhaosheng.eurasia.edu/",tel:"400-8877-369",zc:"https://xxgk.eurasia.edu/info/1608/5239.htm"},
  "BX18":{web:"https://zs.xafu.edu.cn/",tel:"400-895-1999",zc:"https://app.gaokaozhitongche.com/newsguide/h/0g6dQbJN"},
  "BX19":{web:"http://zsw.xaiu.edu.cn/",tel:"400-0019-888",zc:"https://zsw.xaiu.edu.cn/info/1029/7343.htm"},
  "BX20":{web:"https://zs.bxait.cn/",tel:"029-63609818",zc:"https://app.gaokaozhitongche.com/newsguide/h/WXrDxrJG"},
  "BX21":{web:"https://zsw.mdit.edu.cn/",tel:"029-85603066",zc:"https://www.zsbjiao.cn/gaokao/381538.html"},
  "BX22":{web:"http://www.gxxyzs.com/",tel:"029-81552000",zc:"https://app.gaokaozhitongche.com/newsguide/h/lGQpqOZg"},
  "BX23":{web:"http://zhaoban.xjy.edu.cn/",tel:"029-89028888",zc:"https://zhaoban.xjy.edu.cn/ksfw/zsxx/2027183855510794242.html"},
  "BX24":{web:"https://zsb.sxfu.cn/",tel:"029-38114101",zc:"https://zsb.sxfu.cn/info/2041/26082.htm"}
};
function schoolInfo(code){ return SCHOOL_INFO[code] || null; }
