// ============================================================================
// 1. 多专业保研计入科目清单与 23 级往届参考数据
// ============================================================================
const MAJOR_PRESETS = {
  iot: {
    name: "物联网工程",
    refLabel: "23级物联网 78 人",
    totalStudents: 78,
    selectionLine: 3.29050,
    selectionRank: 19,
    topGpa: 3.81765,
    refHighlights: [
      { label: "第 1 名", val: "3.81765" },
      { label: "第 5 名", val: "3.72670" },
      { label: "第 10 名", val: "3.54118" },
      { label: "第 19 名（选拔线）", val: "3.29050", highlight: true },
      { label: "中位数（第 39 名）", val: "2.71900" }
    ],
    refGpas: [
      3.81765, 3.81222, 3.75520, 3.74027, 3.72670, 3.70452, 3.59593, 3.55747,
      3.54525, 3.54118, 3.52172, 3.43213, 3.39864, 3.38597, 3.36833, 3.34570,
      3.34480, 3.32081, 3.29050, 3.26787, 3.21086, 3.15928, 3.10769, 3.09955,
      3.08507, 3.04299, 3.02398, 2.93032, 2.92262, 2.92036, 2.91357, 2.91222,
      2.90769, 2.83756, 2.83348, 2.81946, 2.81086, 2.77828, 2.71900, 2.70905,
      2.66787, 2.63439, 2.59955, 2.52941, 2.49095, 2.44027, 2.43982, 2.39548,
      2.38597, 2.35747, 2.34842, 2.26968, 2.21222, 2.18688, 2.18371, 2.10181,
      2.03167, 2.02036, 1.94434, 1.91810, 1.72398, 1.71991, 1.70498, 1.69774,
      1.68597, 1.66380, 1.65256, 1.50905, 1.50136, 1.45905, 1.43982, 1.41222,
      1.37949, 1.20845, 1.20362, 1.07576, 0.95622, 0.91357
    ],
    courses: [
      { code: "ae22211001", name: "离散数学Ⅰ", credits: 3.5 },
      { code: "ae22211002", name: "模拟与数字逻辑电路", credits: 3.5 },
      { code: "ae22211006", name: "计算机职业道德与学术技能", credits: 1.0 },
      { code: "ae22211007", name: "数据库系统", credits: 3.0 },
      { code: "ae22211008", name: "计算机网络", credits: 3.0 },
      { code: "ae22211030", name: "新生研讨课", credits: 0.5 },
      { code: "ae22211201", name: "计算机组成与系统结构", credits: 3.5 },
      { code: "ae22211202", name: "传感器技术", credits: 2.0 },
      { code: "ae22211203", name: "物联网控制技术", credits: 2.0 },
      { code: "ae22211204", name: "智能终端与边缘计算", credits: 1.5 },
      { code: "ae22212001", name: "程序设计基础", credits: 4.0 },
      { code: "ae22212002", name: "面向对象程序设计", credits: 3.5 },
      { code: "ae22212003", name: "数据结构", credits: 5.0 },
      { code: "ae22212004", name: "操作系统", credits: 4.0 },
      { code: "ae22212005", name: "算法设计与分析", credits: 3.5 },
      { code: "ae22212200", name: "物联网工程导论", credits: 2.0 },
      { code: "ae22212202", name: "RFID原理与应用", credits: 3.0 },
      { code: "ae22212203", name: "无线传感器网络", credits: 3.0 },
      { code: "ae22212204", name: "嵌入式系统设计", credits: 3.5 },
      { code: "ae22212205", name: "无线网络技术", credits: 3.5 },
      { code: "ae22212206", name: "物联网安全", credits: 3.0 },
      { code: "ae22213001", name: "程序设计基础课程设计", credits: 1.0 },
      { code: "ae22213002", name: "计算机硬件系统设计实验Ⅰ", credits: 1.5 },
      { code: "ae22213011", name: "企业实训", credits: 1.0 },
      { code: "ae22213201", name: "传感器与控制实验", credits: 1.5 },
      { code: "ae22213202", name: "嵌入式数据库系统课程设计", credits: 1.0 },
      { code: "ae22213203", name: "物联网智能终端综合课程设计", credits: 1.0 },
      { code: "ae22391001", name: "思想道德与法治", credits: 2.5 },
      { code: "ae22391002", name: "中国近现代史纲要", credits: 2.5 },
      { code: "ae22391003", name: "马克思主义基本原理", credits: 2.5 },
      { code: "ae22391004", name: "毛泽东思想和中国特色社会主义理论体系概论", credits: 2.5 },
      { code: "ae22391005", name: "形势与政策Ⅰ", credits: 0.5 },
      { code: "ae22391006", name: "形势与政策Ⅱ", credits: 1.0 },
      { code: "ae22391007", name: "形势与政策Ⅲ", credits: 0.5 },
      { code: "ae22391013", name: "习近平新时代中国特色社会主义思想概论", credits: 3.0 },
      { code: "ae22393004", name: "思想政治理论课实践教学", credits: 2.0 },
      { code: "ae22911103", name: "大学英语BⅢ", credits: 2.0 },
      { code: "ae22911104", name: "大学英语BⅣ", credits: 2.0 },
      { code: "ae22931101", name: "微积分AⅠ", credits: 3.5 },
      { code: "ae22931102", name: "微积分AⅡ", credits: 3.5 },
      { code: "ae22931103", name: "微积分AⅢ", credits: 3.0 },
      { code: "ae22931201", name: "线性代数A", credits: 2.5 },
      { code: "ae22931301", name: "概率论与数理统计A", credits: 3.0 },
      { code: "ae22941015", name: "基础物理学", credits: 3.5 },
      { code: "ae22LD2001", name: "劳动教育", credits: 2.0 }
    ]
  },

  cyber: {
    name: "网络空间安全",
    refLabel: "23级网安 106 人",
    totalStudents: 106,
    selectionLine: 3.29899,
    selectionRank: 26,
    topGpa: 3.78392,
    refHighlights: [
      { label: "第 1 名", val: "3.78392" },
      { label: "第 10 名", val: "3.58543" },
      { label: "第 20 名", val: "3.40653" },
      { label: "第 26 名（选拔线）", val: "3.29899", highlight: true },
      { label: "中位数（第 53 名）", val: "2.82563" }
    ],
    refGpas: [
      3.78392, 3.76281, 3.76080, 3.65075, 3.61910, 3.61457, 3.60302, 3.60151,
      3.59246, 3.58543, 3.57889, 3.54774, 3.52663, 3.45628, 3.43970, 3.43869,
      3.43266, 3.41658, 3.40955, 3.40653, 3.40151, 3.35075, 3.32111, 3.32060,
      3.31005, 3.29899, 3.28543, 3.26734, 3.24623, 3.21859, 3.21357, 3.20653,
      3.17588, 3.16683, 3.13769, 3.10955, 3.09095, 3.08241, 3.06834, 3.06131,
      3.03166, 3.01608, 3.00804, 2.99698, 2.95528, 2.92060, 2.88593, 2.88442,
      2.87940, 2.87839, 2.84623, 2.83869, 2.82563, 2.78392, 2.77035, 2.76181,
      2.74824, 2.74020, 2.73719, 2.73367, 2.72764, 2.65176, 2.64623, 2.60402,
      2.59648, 2.56784, 2.54171, 2.48090, 2.47990, 2.46935, 2.46181, 2.43769,
      2.40302, 2.38543, 2.38191, 2.36181, 2.34824, 2.27940, 2.27387, 2.26080,
      2.25678, 2.22814, 2.19196, 2.14372, 2.13719, 2.09045, 2.07035, 2.01558,
      1.95075, 1.94724, 1.93518, 1.92613, 1.91859, 1.82412, 1.79899, 1.78593,
      1.75879, 1.75327, 1.59095, 1.48593, 1.39347, 1.31256, 1.25427, 1.18744,
      1.16834, 0.50704
    ],
    courses: [
      { code: "ae22211001", name: "离散数学Ⅰ", credits: 3.5 },
      { code: "ae22211002", name: "模拟与数字逻辑电路", credits: 3.5 },
      { code: "ae22211004", name: "计算机组成原理", credits: 3.0 },
      { code: "ae22211008", name: "计算机网络", credits: 3.0 },
      { code: "ae22211020", name: "计算机科学导论", credits: 1.0 },
      { code: "ae22211030", name: "新生研讨课", credits: 0.5 },
      { code: "ae22211101", name: "信息安全数学基础", credits: 3.5 },
      { code: "ae22211102", name: "网络空间安全前沿、法规与专业技能", credits: 1.5 },
      { code: "ae22211103", name: "计算机安全", credits: 2.0 },
      { code: "ae22212001", name: "程序设计基础", credits: 4.0 },
      { code: "ae22212002", name: "面向对象程序设计", credits: 3.5 },
      { code: "ae22212003", name: "数据结构", credits: 5.0 },
      { code: "ae22212004", name: "操作系统", credits: 4.0 },
      { code: "ae22212005", name: "算法设计与分析", credits: 3.5 },
      { code: "ae22212101", name: "应用密码学", credits: 4.0 },
      { code: "ae22212102", name: "IA32架构汇编语言程序设计", credits: 3.0 },
      { code: "ae22212103", name: "分布式计算和云计算", credits: 3.0 },
      { code: "ae22213001", name: "程序设计基础课程设计", credits: 1.0 },
      { code: "ae22213003", name: "数据结构课程设计", credits: 1.0 },
      { code: "ae22213011", name: "企业实训", credits: 1.0 },
      { code: "ae22213101", name: "网络攻击与防御", credits: 1.5 },
      { code: "ae22213102", name: "网络协议分析实验A", credits: 1.5 },
      { code: "ae22391001", name: "思想道德与法治", credits: 2.5 },
      { code: "ae22391002", name: "中国近现代史纲要", credits: 2.5 },
      { code: "ae22391003", name: "马克思主义基本原理", credits: 2.5 },
      { code: "ae22391004", name: "毛泽东思想和中国特色社会主义理论体系概论", credits: 2.5 },
      { code: "ae22391005", name: "形势与政策Ⅰ", credits: 0.5 },
      { code: "ae22391006", name: "形势与政策Ⅱ", credits: 1.0 },
      { code: "ae22391007", name: "形势与政策Ⅲ", credits: 0.5 },
      { code: "ae22391013", name: "习近平新时代中国特色社会主义思想概论", credits: 3.0 },
      { code: "ae22393004", name: "思想政治理论课实践教学", credits: 2.0 },
      { code: "ae22911103", name: "大学英语BⅢ", credits: 2.0 },
      { code: "ae22911104", name: "大学英语BⅣ", credits: 2.0 },
      { code: "ae22931101", name: "微积分AⅠ", credits: 3.5 },
      { code: "ae22931102", name: "微积分AⅡ", credits: 3.5 },
      { code: "ae22931103", name: "微积分AⅢ", credits: 3.0 },
      { code: "ae22931201", name: "线性代数A", credits: 2.5 },
      { code: "ae22931301", name: "概率论与数理统计A", credits: 3.0 },
      { code: "ae22941015", name: "基础物理学", credits: 3.5 },
      { code: "ae22LD2001", name: "劳动教育", credits: 2.0 }
    ]
  },

  tang: {
    name: "计算机（唐班）",
    refLabel: "23级计算机拔尖 17 人",
    totalStudents: 17,
    selectionLine: null,
    selectionRank: null,
    topGpa: 3.98259,
    refHighlights: [
      { label: "第 1 名", val: "3.98259" },
      { label: "第 5 名", val: "3.79241" },
      { label: "中位数（第 9 名）", val: "3.62500", highlight: true },
      { label: "第 12 名", val: "3.34018" },
      { label: "第 16 名", val: "3.19509" }
    ],
    refGpas: [
      3.98259, 3.97723, 3.97277, 3.80313, 3.79241, 3.77500, 3.75759, 3.71295,
      3.62500, 3.59330, 3.53438, 3.34018, 3.27455, 3.25938, 3.23170, 3.19509,
      1.96607
    ],
    courses: [
      { code: "ae22211301", name: "计算思维与计算科学", credits: 3.0 },
      { code: "ae22211302", name: "模拟与数字逻辑电路", credits: 3.0 },
      { code: "ae22211303", name: "离散数学Ⅰ", credits: 3.0 },
      { code: "ae22211304", name: "离散数学AⅡ", credits: 3.0 },
      { code: "ae22211305", name: "程序设计综合Ⅲ-算法分析", credits: 3.0 },
      { code: "ae22211306", name: "计算机硬件系统设计原理Ⅰ", credits: 4.0 },
      { code: "ae22211307", name: "组合数学", credits: 2.0 },
      { code: "ae22211308", name: "Java程序设计", credits: 2.0 },
      { code: "ae22211309", name: "操作系统", credits: 4.0 },
      { code: "ae22211310", name: "计算机硬件系统设计原理Ⅱ", credits: 3.0 },
      { code: "ae22211311", name: "数据库系统原理", credits: 3.0 },
      { code: "ae22211312", name: "计算机网络", credits: 3.0 },
      { code: "ae22211313", name: "Python与机器学习", credits: 2.0 },
      { code: "ae22211314", name: "Linux编程", credits: 1.5 },
      { code: "ae22211315", name: "编译原理与实现", credits: 3.0 },
      { code: "ae22211316", name: "软件工程", credits: 3.0 },
      { code: "ae22211317", name: "分布式软件开发(双语)", credits: 2.5 },
      { code: "ae22211318", name: "计算机科学道德与学术技能", credits: 1.5 },
      { code: "ae22212301", name: "程序设计综合Ⅰ-C语言", credits: 4.0 },
      { code: "ae22212302", name: "程序设计综合Ⅱ-数据结构", credits: 4.0 },
      { code: "ae22212303", name: "面向对象程序设计A", credits: 4.0 },
      { code: "ae22213011", name: "企业实训", credits: 1.0 },
      { code: "ae22213301", name: "程序设计综合实践", credits: 1.0 },
      { code: "ae22213302", name: "MIPS处理器设计实验", credits: 1.5 },
      { code: "ae22213303", name: "操作系统课程设计", credits: 1.0 },
      { code: "ae22213304", name: "编译原理课程设计", credits: 1.0 },
      { code: "ae22214301", name: "计算机科学前沿", credits: 1.0 },
      { code: "ae22392000", name: "思想道德与法治(拔尖)", credits: 4.5 },
      { code: "ae22392010", name: "中国近现代史纲要(拔尖)", credits: 4.5 },
      { code: "ae22392011", name: "马克思主义基本原理(拔尖)", credits: 4.5 },
      { code: "ae22392012", name: "毛泽东思想和中国特色社会主义理论体系概论与习近平新时代中国特色社会主义思想概论（拔尖）", credits: 5.5 },
      { code: "ae22911003", name: "大学英语AⅢ", credits: 2.0 },
      { code: "ae22911004", name: "大学英语AⅣ", credits: 2.0 },
      { code: "ae22931101", name: "微积分AⅠ", credits: 3.5 },
      { code: "ae22931102", name: "微积分AⅡ", credits: 3.5 },
      { code: "ae22931103", name: "微积分AⅢ", credits: 3.0 },
      { code: "ae22931201", name: "线性代数A", credits: 2.5 },
      { code: "ae22931301", name: "概率论与数理统计A", credits: 3.0 },
      { code: "ae22941015", name: "基础物理学", credits: 3.5 },
      { code: "ae22LD2001", name: "劳动教育", credits: 2.0 }
    ]
  },

  cs: {
    name: "计算机科学与技术",
    refLabel: "23级计算机 346 人",
    totalStudents: 346,
    selectionLine: 3.28683,
    selectionRank: 86,
    topGpa: 3.96244,
    refHighlights: [
      { label: "第 1 名", val: "3.96244" },
      { label: "第 10 名", val: "3.79122" },
      { label: "第 50 名", val: "3.54683" },
      { label: "第 86 名（选拔线）", val: "3.28683", highlight: true },
      { label: "中位数（第 173 名）", val: "2.78732" }
    ],
    // 关键分位点（用于快速估算 346 人中的排名）
    refAnchors: [
      [1, 3.96244], [10, 3.79122], [20, 3.72927], [30, 3.64390], [40, 3.60634],
      [50, 3.54683], [60, 3.49561], [70, 3.41512], [80, 3.31756], [86, 3.28683],
      [100, 3.21268], [120, 3.09756], [140, 2.98976], [160, 2.89171], [173, 2.78732],
      [200, 2.67610], [230, 2.51268], [260, 2.28976], [290, 1.95268], [320, 1.74390],
      [346, 0.46207]
    ],
    courses: [
      { code: "ae22211001", name: "离散数学Ⅰ", credits: 3.5 },
      { code: "ae22211002", name: "模拟与数字逻辑电路", credits: 3.5 },
      { code: "ae22211003", name: "离散数学Ⅱ", credits: 3.5 },
      { code: "ae22211004", name: "计算机组成原理", credits: 3.0 },
      { code: "ae22211005", name: "计算机系统结构", credits: 2.0 },
      { code: "ae22211006", name: "计算机职业道德与学术技能", credits: 1.0 },
      { code: "ae22211007", name: "数据库系统", credits: 3.0 },
      { code: "ae22211008", name: "计算机网络", credits: 3.0 },
      { code: "ae22211009", name: "编译原理", credits: 3.0 },
      { code: "ae22211010", name: "软件工程", credits: 2.5 },
      { code: "ae22211020", name: "计算机科学导论", credits: 1.0 },
      { code: "ae22211030", name: "新生研讨课", credits: 0.5 },
      { code: "ae22212001", name: "程序设计基础", credits: 4.0 },
      { code: "ae22212002", name: "面向对象程序设计", credits: 3.5 },
      { code: "ae22212003", name: "数据结构", credits: 5.0 },
      { code: "ae22212004", name: "操作系统", credits: 4.0 },
      { code: "ae22212005", name: "算法设计与分析", credits: 3.5 },
      { code: "ae22212006", name: "微机系统", credits: 3.5 },
      { code: "ae22213001", name: "程序设计基础课程设计", credits: 1.0 },
      { code: "ae22213002", name: "计算机硬件系统设计实验Ⅰ", credits: 1.5 },
      { code: "ae22213003", name: "数据结构课程设计", credits: 1.0 },
      { code: "ae22213004", name: "数据库系统课程设计", credits: 1.0 },
      { code: "ae22213005", name: "网络协议分析实验B", credits: 1.0 },
      { code: "ae22213006", name: "编译原理课程设计", credits: 1.0 },
      { code: "ae22213011", name: "企业实训", credits: 1.0 },
      { code: "ae22391001", name: "思想道德与法治", credits: 2.5 },
      { code: "ae22391002", name: "中国近现代史纲要", credits: 2.5 },
      { code: "ae22391003", name: "马克思主义基本原理", credits: 2.5 },
      { code: "ae22391004", name: "毛泽东思想和中国特色社会主义理论体系概论", credits: 2.5 },
      { code: "ae22391005", name: "形势与政策Ⅰ", credits: 0.5 },
      { code: "ae22391006", name: "形势与政策Ⅱ", credits: 1.0 },
      { code: "ae22391007", name: "形势与政策Ⅲ", credits: 0.5 },
      { code: "ae22391013", name: "习近平新时代中国特色社会主义思想概论", credits: 3.0 },
      { code: "ae22393004", name: "思想政治理论课实践教学", credits: 2.0 },
      { code: "ae22911103", name: "大学英语BⅢ", credits: 2.0 },
      { code: "ae22911104", name: "大学英语BⅣ", credits: 2.0 },
      { code: "ae22931101", name: "微积分AⅠ", credits: 3.5 },
      { code: "ae22931102", name: "微积分AⅡ", credits: 3.5 },
      { code: "ae22931103", name: "微积分AⅢ", credits: 3.0 },
      { code: "ae22931201", name: "线性代数A", credits: 2.5 },
      { code: "ae22931301", name: "概率论与数理统计A", credits: 3.0 },
      { code: "ae22941015", name: "基础物理学", credits: 3.5 },
      { code: "ae22LD2001", name: "劳动教育", credits: 2.0 }
    ]
  }
};

// 规范化课程名称（统一罗马数字与空白字符）
function normalizeCourseName(name) {
  return String(name || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/IV/gi, "Ⅳ")
    .replace(/III/gi, "Ⅲ")
    .replace(/II/gi, "Ⅱ")
    .replace(/(?<![A-Za-z])I(?![A-Za-z])/g, "Ⅰ")
    .replace(/（/g, "(")
    .replace(/）/g, ")");
}

// 为每个专业预建快速匹配索引
Object.values(MAJOR_PRESETS).forEach((preset) => {
  preset.nameSet = new Set(preset.courses.map((c) => normalizeCourseName(c.name)));
  preset.codeSet = new Set(preset.courses.map((c) => c.code.toLowerCase()));
  preset.totalCredits = preset.courses.reduce((sum, c) => sum + c.credits, 0);
});

// 五级制 / 二级制文字成绩转百分制
const GRADE_SCORE_MAP = {
  "优秀": 95,
  "优": 95,
  "良好": 85,
  "良": 85,
  "中等": 75,
  "中": 75,
  "及格": 60,
  "合格": 60,
  "通过": 60,
  "不及格": 0,
  "不合格": 0,
  "不通过": 0
};

function parseScoreValue(rawScore, rawGpa) {
  const str = String(rawScore ?? "").trim();
  if (str !== "" && !Number.isNaN(Number(str))) {
    return Number(str);
  }
  if (Object.prototype.hasOwnProperty.call(GRADE_SCORE_MAP, str)) {
    return GRADE_SCORE_MAP[str];
  }
  const g = Number(rawGpa);
  if (!Number.isNaN(g)) {
    if (g >= 4.0) return 95;
    if (g >= 3.7) return 87;
    if (g >= 3.3) return 85;
    if (g >= 3.0) return 80;
    if (g >= 2.7) return 77;
    if (g >= 2.3) return 74;
    if (g >= 2.0) return 70;
    if (g >= 1.7) return 67;
    if (g >= 1.3) return 64;
    if (g >= 1.0) return 60;
    return 0;
  }
  return NaN;
}

// 成绩转 4.0 制绩点（完全与 main.cpp 的 change() 保持一致）
function scoreToGpa(score) {
  if (score >= 90) return 4.0;
  if (score >= 87) return 3.7;
  if (score >= 84) return 3.3;
  if (score >= 80) return 3.0;
  if (score >= 77) return 2.7;
  if (score >= 74) return 2.3;
  if (score >= 70) return 2.0;
  if (score >= 67) return 1.7;
  if (score >= 64) return 1.3;
  if (score >= 60) return 1.0;
  return 0.0;
}

function getGpaClass(gpa) {
  if (gpa >= 3.7) return "gpa-high";
  if (gpa >= 3.0) return "gpa-mid";
  if (gpa >= 1.0) return "gpa-low";
  return "gpa-fail";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============================================================================
// 2. 应用状态
// ============================================================================
let state = {
  majorKey: "iot", // iot | cyber | tang | cs
  fileName: "",
  courses: [], // { id, code, name, score, credits, isBaoyan, manualOverride }
  courseFilter: "all", // all | baoyan | non-baoyan
  searchQuery: "",
  sortBy: "default",
  checklistFilter: "all", // all | matched | unmatched
  editingCourseId: null
};

let nextId = 1;

function getCurrentPreset() {
  return MAJOR_PRESETS[state.majorKey];
}

function isDefaultBaoyanCourse(name, code = "") {
  const preset = getCurrentPreset();
  if (code && preset.codeSet.has(String(code).trim().toLowerCase())) {
    return true;
  }
  return preset.nameSet.has(normalizeCourseName(name));
}

// ============================================================================
// 3. DOM 元素
// ============================================================================
const el = {
  majorSelector: document.getElementById("major-selector"),
  fileInput: document.getElementById("file-input"),
  dropzone: document.getElementById("dropzone"),
  fileStatus: document.getElementById("file-status"),
  btnPasteJson: document.getElementById("btn-paste-json"),
  btnExportJson: document.getElementById("btn-export-json"),
  btnAddCourse: document.getElementById("btn-add-course"),

  baoyanGpa: document.getElementById("baoyan-gpa"),
  baoyanScore: document.getElementById("baoyan-score"),
  baoyanCount: document.getElementById("baoyan-count"),
  rankInfo: document.getElementById("rank-info"),

  allGpa: document.getElementById("all-gpa"),
  allScore: document.getElementById("all-score"),
  allCount: document.getElementById("all-count"),
  diffInfo: document.getElementById("diff-info"),

  tabCoursesCount: document.getElementById("tab-courses-count"),
  tabBaoyanTitle: document.getElementById("tab-baoyan-title"),
  tabBaoyanMatched: document.getElementById("tab-baoyan-matched"),
  checklistAllBtn: document.getElementById("checklist-all-btn"),
  checklistHint: document.getElementById("checklist-hint"),
  refTitle: document.getElementById("ref-title"),
  refStats: document.getElementById("ref-stats"),

  coursesTbody: document.getElementById("courses-tbody"),
  baoyanChecklistTbody: document.getElementById("baoyan-checklist-tbody"),
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),

  modalPaste: document.getElementById("modal-paste"),
  pasteTextarea: document.getElementById("paste-textarea"),
  btnConfirmPaste: document.getElementById("btn-confirm-paste"),

  modalCourse: document.getElementById("modal-course"),
  modalCourseTitle: document.getElementById("modal-course-title"),
  courseForm: document.getElementById("course-form"),
  inputCourseName: document.getElementById("input-course-name"),
  inputCourseScore: document.getElementById("input-course-score"),
  inputCourseCredits: document.getElementById("input-course-credits"),
  inputCourseBaoyan: document.getElementById("input-course-baoyan"),

  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2600);
}

// ============================================================================
// 4. JSON / Excel 解析与导入
// ============================================================================
function parseCourseJson(jsonText, sourceLabel = "JSON 数据") {
  let raw;
  try {
    raw = JSON.parse(jsonText);
  } catch (err) {
    showToast("JSON 格式错误：" + err.message);
    return false;
  }

  if (!Array.isArray(raw)) {
    showToast("JSON 顶层必须是课程数组 [...]");
    return false;
  }

  const parsed = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object") continue;
    const name = String(item.name ?? "").trim();
    const code = String(item.code ?? "").trim();
    const score = Number(item.score);
    const credits = Number(item.credits);
    if (!name || Number.isNaN(score) || Number.isNaN(credits) || credits <= 0) {
      continue;
    }
    const defaultBaoyan = isDefaultBaoyanCourse(name, code);
    parsed.push({
      id: nextId++,
      code,
      name,
      score,
      credits,
      isBaoyan: defaultBaoyan,
      manualOverride: false
    });
  }

  if (parsed.length === 0) {
    showToast("未解析到有效课程，请检查 name / score / credits 字段");
    return false;
  }

  state.courses = parsed;
  state.fileName = sourceLabel;
  el.fileStatus.textContent = `已加载：${sourceLabel}（${parsed.length} 门）`;
  el.fileStatus.classList.add("loaded");
  renderAll();
  showToast(`成功导入 ${parsed.length} 门课程`);
  return true;
}

function parseExcelWorkbook(arrayBuffer, fileName) {
  if (typeof XLSX === "undefined") {
    showToast("Excel 解析库未加载，请检查 xlsx.full.min.js");
    return false;
  }

  let workbook;
  try {
    workbook = XLSX.read(arrayBuffer, { type: "array" });
  } catch (err) {
    showToast("解析表格失败：" + err.message);
    return false;
  }

  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    showToast("表格中未找到工作表");
    return false;
  }

  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
  if (!rows || rows.length < 2) {
    showToast("表格数据为空");
    return false;
  }

  let headerIdx = -1;
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const r = rows[i].map((cell) => String(cell).trim());
    if (r.includes("课程名") && r.includes("学分")) {
      headerIdx = i;
      break;
    }
  }

  if (headerIdx === -1) {
    showToast("未识别到教务成绩表头（需要包含「课程名」和「学分」列）");
    return false;
  }

  const headers = rows[headerIdx].map((h) => String(h).trim());
  const col = {
    code: headers.indexOf("课程号"),
    name: headers.indexOf("课程名"),
    score: headers.indexOf("总成绩"),
    credits: headers.indexOf("学分"),
    gpa: headers.indexOf("绩点"),
    valid: headers.indexOf("是否有效")
  };

  const parsed = [];
  for (let i = headerIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length === 0) continue;

    if (col.valid !== -1 && String(row[col.valid]).trim() === "否") {
      continue;
    }

    const name = String(row[col.name] ?? "").trim();
    const code = col.code !== -1 ? String(row[col.code] ?? "").trim() : "";
    const credits = Number(row[col.credits]);
    const rawScore = col.score !== -1 ? row[col.score] : "";
    const rawGpa = col.gpa !== -1 ? row[col.gpa] : "";
    const score = parseScoreValue(rawScore, rawGpa);

    if (!name || Number.isNaN(score) || Number.isNaN(credits) || credits <= 0) {
      continue;
    }

    const defaultBaoyan = isDefaultBaoyanCourse(name, code);
    parsed.push({
      id: nextId++,
      code,
      name,
      score,
      credits,
      isBaoyan: defaultBaoyan,
      manualOverride: false
    });
  }

  if (parsed.length === 0) {
    showToast("未从表格中解析到有效课程");
    return false;
  }

  state.courses = parsed;
  state.fileName = fileName;
  el.fileStatus.textContent = `已加载：${fileName}（${parsed.length} 门）`;
  el.fileStatus.classList.add("loaded");
  renderAll();
  showToast(`成功导入教务成绩单：${parsed.length} 门课程`);
  return true;
}

function handleFile(file) {
  if (!file) return;
  const lower = file.name.toLowerCase();
  const isExcel = lower.endsWith(".xlsx") || lower.endsWith(".xls") || lower.endsWith(".csv");

  const reader = new FileReader();
  reader.onerror = () => showToast("读取文件失败");
  if (isExcel) {
    reader.onload = (e) => parseExcelWorkbook(e.target.result, file.name);
    reader.readAsArrayBuffer(file);
  } else {
    reader.onload = (e) => parseCourseJson(String(e.target.result || ""), file.name);
    reader.readAsText(file, "utf-8");
  }
}

// ============================================================================
// 5. 核心计算逻辑
// ============================================================================
function calcStats(list) {
  let totalCredits = 0;
  let weightedGpa = 0;
  let weightedScore = 0;

  for (const c of list) {
    const gpa = scoreToGpa(c.score);
    totalCredits += c.credits;
    weightedGpa += gpa * c.credits;
    weightedScore += c.score * c.credits;
  }

  return {
    count: list.length,
    totalCredits,
    gpa: totalCredits > 0 ? weightedGpa / totalCredits : 0,
    avgScore: totalCredits > 0 ? weightedScore / totalCredits : 0
  };
}

function estimateRank(gpa, preset) {
  if (preset.refGpas) {
    let rank = 1;
    for (const ref of preset.refGpas) {
      if (gpa < ref) rank++;
    }
    return rank;
  }
  // 使用锚点线性插值估算（如 346 人的计算机大类）
  const anchors = preset.refAnchors;
  if (gpa >= anchors[0][1]) return 1;
  for (let i = 1; i < anchors.length; i++) {
    const [r1, g1] = anchors[i - 1];
    const [r2, g2] = anchors[i];
    if (gpa >= g2) {
      const ratio = g1 === g2 ? 0 : (g1 - gpa) / (g1 - g2);
      return Math.round(r1 + ratio * (r2 - r1));
    }
  }
  return preset.totalStudents;
}

// ============================================================================
// 6. 渲染逻辑
// ============================================================================
function renderMajorMeta() {
  const preset = getCurrentPreset();
  const count = preset.courses.length;
  el.tabBaoyanTitle.textContent = `${preset.name}保研清单`;
  el.checklistAllBtn.textContent = `全部 (${count})`;
  el.checklistHint.textContent = `${preset.name} ${count} 门保研科目（总计 ${preset.totalCredits.toFixed(1)} 学分）`;
  el.refTitle.textContent = `往届保研绩点参考（${preset.refLabel}）`;
  el.refStats.innerHTML = preset.refHighlights
    .map(
      (item) => `
      <div class="ref-item ${item.highlight ? "highlight" : ""}">
        <span class="ref-label">${escapeHtml(item.label)}</span>
        <span class="ref-val">${escapeHtml(item.val)}</span>
      </div>`
    )
    .join("");
}

function renderSummary() {
  const preset = getCurrentPreset();
  const baoyanList = state.courses.filter((c) => c.isBaoyan);
  const baoyanStats = calcStats(baoyanList);
  const allStats = calcStats(state.courses);

  el.baoyanGpa.textContent = baoyanStats.gpa.toFixed(5);
  el.baoyanScore.textContent = baoyanStats.avgScore.toFixed(2);
  el.baoyanCount.textContent = `${baoyanStats.count} 门 / ${baoyanStats.totalCredits.toFixed(1)} 学分`;

  el.allGpa.textContent = allStats.gpa.toFixed(5);
  el.allScore.textContent = allStats.avgScore.toFixed(2);
  el.allCount.textContent = `${allStats.count} 门 / ${allStats.totalCredits.toFixed(1)} 学分`;

  el.tabCoursesCount.textContent = String(state.courses.length);
  el.btnExportJson.disabled = state.courses.length === 0;

  // 往届排名参考
  el.rankInfo.classList.remove("pass", "below");
  if (baoyanStats.count === 0) {
    if (preset.selectionLine != null) {
      el.rankInfo.innerHTML = `<span>参考 ${preset.refLabel}：选拔线 <strong>${preset.selectionLine.toFixed(
        5
      )}</strong>（第 ${preset.selectionRank} 名），最高 <strong>${preset.topGpa.toFixed(5)}</strong></span>`;
    } else {
      el.rankInfo.innerHTML = `<span>参考 ${preset.refLabel}：最高 <strong>${preset.topGpa.toFixed(
        5
      )}</strong></span>`;
    }
  } else {
    const rank = estimateRank(baoyanStats.gpa, preset);
    if (preset.selectionLine != null) {
      const diffLine = baoyanStats.gpa - preset.selectionLine;
      const isPass = diffLine >= 0;
      el.rankInfo.classList.add(isPass ? "pass" : "below");
      el.rankInfo.innerHTML = isPass
        ? `<span>参考 ${preset.refLabel}：预估排第 <strong>${rank}</strong> 名 · 高于选拔线 <strong>+${diffLine.toFixed(
            5
          )}</strong></span>`
        : `<span>参考 ${preset.refLabel}：预估排第 <strong>${rank}</strong> 名 · 距选拔线还差 <strong>${Math.abs(
            diffLine
          ).toFixed(5)}</strong></span>`;
    } else {
      el.rankInfo.classList.add("pass");
      el.rankInfo.innerHTML = `<span>参考 ${preset.refLabel}：预估排第 <strong>${rank}</strong> / ${preset.totalStudents} 名</span>`;
    }
  }

  // 保研 vs 全部差值
  if (state.courses.length === 0) {
    el.diffInfo.innerHTML = "<span>导入课程后将自动对比保研绩点与总绩点差值</span>";
  } else if (baoyanStats.count === 0) {
    el.diffInfo.innerHTML = "<span>当前专业方案下未匹配到保研课程，可切换专业或手动勾选</span>";
  } else {
    const diff = baoyanStats.gpa - allStats.gpa;
    const sign = diff >= 0 ? "+" : "";
    el.diffInfo.innerHTML = `<span>保研绩点较全部课程绩点：<strong>${sign}${diff.toFixed(
      5
    )}</strong>（非保研课程共 ${state.courses.length - baoyanStats.count} 门）</span>`;
  }
}

function renderCoursesTable() {
  const query = state.searchQuery.trim().toLowerCase();
  let list = state.courses.filter((c) => {
    if (state.courseFilter === "baoyan" && !c.isBaoyan) return false;
    if (state.courseFilter === "non-baoyan" && c.isBaoyan) return false;
    if (query && !c.name.toLowerCase().includes(query)) return false;
    return true;
  });

  if (state.sortBy === "score-desc") {
    list = [...list].sort((a, b) => b.score - a.score);
  } else if (state.sortBy === "score-asc") {
    list = [...list].sort((a, b) => a.score - b.score);
  } else if (state.sortBy === "gpa-desc") {
    list = [...list].sort((a, b) => scoreToGpa(b.score) - scoreToGpa(a.score) || b.score - a.score);
  } else if (state.sortBy === "credits-desc") {
    list = [...list].sort((a, b) => b.credits - a.credits || b.score - a.score);
  }

  if (list.length === 0) {
    el.coursesTbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="8">${
          state.courses.length === 0
            ? "暂无课程数据，请导入教务 Excel / <code>.json</code> 文件或点击「+ 添加课程」。"
            : "当前筛选条件下没有匹配的课程。"
        }</td>
      </tr>`;
    return;
  }

  el.coursesTbody.innerHTML = list
    .map((c, idx) => {
      const gpa = scoreToGpa(c.score);
      const creditGpa = gpa * c.credits;
      const badge = c.isBaoyan
        ? c.manualOverride
          ? '<span class="tag tag-manual">手动保研</span>'
          : '<span class="tag tag-baoyan">保研科目</span>'
        : "";

      return `
        <tr>
          <td class="col-center">
            <input type="checkbox" class="baoyan-checkbox" data-toggle-id="${c.id}" ${
        c.isBaoyan ? "checked" : ""
      } title="切换是否计入保研绩点" />
          </td>
          <td>${idx + 1}</td>
          <td>
            <div class="course-name-cell">
              <span>${escapeHtml(c.name)}</span>
              ${badge}
            </div>
          </td>
          <td class="col-right">${c.score.toFixed(1)}</td>
          <td class="col-right"><span class="gpa-pill ${getGpaClass(gpa)}">${gpa.toFixed(1)}</span></td>
          <td class="col-right">${c.credits.toFixed(1)}</td>
          <td class="col-right">${creditGpa.toFixed(2)}</td>
          <td class="col-center">
            <button class="icon-btn" data-edit-id="${c.id}" title="编辑">编辑</button>
            <button class="icon-btn danger" data-delete-id="${c.id}" title="删除">删除</button>
          </td>
        </tr>`;
    })
    .join("");
}

function renderBaoyanChecklist() {
  const preset = getCurrentPreset();
  const importedByCode = new Map();
  const importedByName = new Map();
  for (const c of state.courses) {
    if (c.code) {
      const codeKey = c.code.trim().toLowerCase();
      if (!importedByCode.has(codeKey)) importedByCode.set(codeKey, c);
    }
    const nameKey = normalizeCourseName(c.name);
    if (!importedByName.has(nameKey)) {
      importedByName.set(nameKey, c);
    }
  }

  let matchedCount = 0;
  const rows = preset.courses.map((bc, idx) => {
    const match =
      importedByCode.get(bc.code.toLowerCase()) ||
      importedByName.get(normalizeCourseName(bc.name));
    if (match) matchedCount++;
    return { ...bc, index: idx + 1, match };
  });

  el.tabBaoyanMatched.textContent = `${matchedCount}/${preset.courses.length}`;

  const filtered = rows.filter((r) => {
    if (state.checklistFilter === "matched") return Boolean(r.match);
    if (state.checklistFilter === "unmatched") return !r.match;
    return true;
  });

  el.baoyanChecklistTbody.innerHTML = filtered
    .map((r) => {
      const gpa = r.match ? scoreToGpa(r.match.score) : null;
      return `
        <tr>
          <td>${r.index}</td>
          <td><code>${r.code}</code></td>
          <td>${escapeHtml(r.name)}</td>
          <td class="col-right">${r.credits.toFixed(1)}</td>
          <td class="col-center">
            ${
              r.match
                ? '<span class="tag tag-matched">已修读</span>'
                : '<span class="tag tag-unmatched">未修读</span>'
            }
          </td>
          <td class="col-right">${r.match ? r.match.score.toFixed(1) : "—"}</td>
          <td class="col-right">
            ${
              r.match
                ? `<span class="gpa-pill ${getGpaClass(gpa)}">${gpa.toFixed(1)}</span>`
                : "—"
            }
          </td>
        </tr>`;
    })
    .join("");
}

function renderAll() {
  renderMajorMeta();
  renderSummary();
  renderCoursesTable();
  renderBaoyanChecklist();
}

// ============================================================================
// 7. 事件绑定
// ============================================================================
el.majorSelector.addEventListener("click", (e) => {
  const btn = e.target.closest(".major-btn");
  if (!btn) return;
  const nextMajor = btn.dataset.major;
  if (!nextMajor || nextMajor === state.majorKey) return;

  state.majorKey = nextMajor;
  el.majorSelector.querySelectorAll(".major-btn").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });

  // 按新专业清单重新匹配已导入课程
  for (const c of state.courses) {
    c.isBaoyan = isDefaultBaoyanCourse(c.name, c.code);
    c.manualOverride = false;
  }

  renderAll();
  showToast(`已切换为「${getCurrentPreset().name}」保研方案`);
});

el.fileInput.addEventListener("change", (e) => {
  handleFile(e.target.files[0]);
  e.target.value = "";
});

// 拖拽上传
["dragenter", "dragover"].forEach((evt) => {
  el.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    el.dropzone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((evt) => {
  el.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    el.dropzone.classList.remove("drag-over");
  });
});

el.dropzone.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

// Tabs 切换
document.querySelectorAll(".tab").forEach((tabBtn) => {
  tabBtn.addEventListener("click", () => {
    const target = tabBtn.dataset.tab;
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === tabBtn));
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${target}`);
    });
  });
});

// 课程列表筛选 / 搜索 / 排序
document.querySelectorAll("#course-filter-group .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.courseFilter = btn.dataset.filter;
    document
      .querySelectorAll("#course-filter-group .filter-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderCoursesTable();
  });
});

el.searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderCoursesTable();
});

el.sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderCoursesTable();
});

// 保研清单筛选
document.querySelectorAll("#checklist-filter-group .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.checklistFilter = btn.dataset.checkFilter;
    document
      .querySelectorAll("#checklist-filter-group .filter-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderBaoyanChecklist();
  });
});

// 表格内交互（勾选保研 / 编辑 / 删除）
el.coursesTbody.addEventListener("change", (e) => {
  const id = Number(e.target.dataset.toggleId);
  if (!id) return;
  const course = state.courses.find((c) => c.id === id);
  if (!course) return;
  course.isBaoyan = e.target.checked;
  course.manualOverride = course.isBaoyan !== isDefaultBaoyanCourse(course.name, course.code);
  renderAll();
});

el.coursesTbody.addEventListener("click", (e) => {
  const editId = Number(e.target.dataset.editId);
  const deleteId = Number(e.target.dataset.deleteId);

  if (editId) {
    const course = state.courses.find((c) => c.id === editId);
    if (!course) return;
    state.editingCourseId = editId;
    el.modalCourseTitle.textContent = "编辑课程";
    el.inputCourseName.value = course.name;
    el.inputCourseScore.value = course.score;
    el.inputCourseCredits.value = course.credits;
    el.inputCourseBaoyan.checked = course.isBaoyan;
    el.modalCourse.hidden = false;
  } else if (deleteId) {
    state.courses = state.courses.filter((c) => c.id !== deleteId);
    renderAll();
    showToast("已删除课程");
  }
});

// 粘贴 JSON 弹窗
el.btnPasteJson.addEventListener("click", () => {
  el.pasteTextarea.value = "";
  el.modalPaste.hidden = false;
  el.pasteTextarea.focus();
});

el.btnConfirmPaste.addEventListener("click", () => {
  if (parseCourseJson(el.pasteTextarea.value, "手动粘贴 JSON")) {
    el.modalPaste.hidden = true;
  }
});

// 导出 JSON
el.btnExportJson.addEventListener("click", () => {
  const payload = state.courses.map((c) => ({
    name: c.name,
    score: String(c.score),
    credits: c.credits.toFixed(1)
  }));
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "courses_export.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("已导出 courses_export.json");
});

// 添加课程弹窗
el.btnAddCourse.addEventListener("click", () => {
  state.editingCourseId = null;
  el.modalCourseTitle.textContent = "添加课程";
  el.courseForm.reset();
  el.modalCourse.hidden = false;
  el.inputCourseName.focus();
});

el.courseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = el.inputCourseName.value.trim();
  const score = Number(el.inputCourseScore.value);
  const credits = Number(el.inputCourseCredits.value);
  if (!name || Number.isNaN(score) || Number.isNaN(credits) || credits <= 0) return;

  const autoBaoyan = isDefaultBaoyanCourse(name);
  const checkedBaoyan = el.inputCourseBaoyan.checked;

  if (state.editingCourseId) {
    const course = state.courses.find((c) => c.id === state.editingCourseId);
    if (course) {
      course.name = name;
      course.score = score;
      course.credits = credits;
      course.isBaoyan = checkedBaoyan;
      course.manualOverride = checkedBaoyan !== autoBaoyan;
    }
    showToast("课程已更新");
  } else {
    const isBaoyan = checkedBaoyan || autoBaoyan;
    state.courses.push({
      id: nextId++,
      code: "",
      name,
      score,
      credits,
      isBaoyan,
      manualOverride: isBaoyan !== autoBaoyan
    });
    showToast("已添加课程");
  }

  el.modalCourse.hidden = true;
  renderAll();
});

// 关闭弹窗
document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    el.modalPaste.hidden = true;
    el.modalCourse.hidden = true;
  });
});

[el.modalPaste, el.modalCourse].forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.hidden = true;
  });
});

// 初始渲染
renderAll();
