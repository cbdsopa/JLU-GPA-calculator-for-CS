// ============================================================================
// 1. 保研计入科目清单（共 45 门，总计 110.5 学分）
// ============================================================================
const BAOYAN_COURSES = [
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
];

// 往届 78 名同学保研平均学分绩点（来自 23级物联网，降序排列）
const REFERENCE_GPAS = [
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
];
const SELECTION_LINE = 3.29050;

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

const BAOYAN_NAME_SET = new Set(BAOYAN_COURSES.map((c) => normalizeCourseName(c.name)));
const BAOYAN_CODE_SET = new Set(BAOYAN_COURSES.map((c) => c.code.toLowerCase()));

function isDefaultBaoyanCourse(name, code = "") {
  if (code && BAOYAN_CODE_SET.has(String(code).trim().toLowerCase())) {
    return true;
  }
  return BAOYAN_NAME_SET.has(normalizeCourseName(name));
}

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
  // 若成绩列为其他文字但有绩点列，按绩点反推代表分
  const g = Number(rawGpa);
  if (!Number.isNaN(g)) {
    if (g >= 4.0) return 90;
    if (g >= 3.7) return 87;
    if (g >= 3.3) return 84;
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
  fileName: "",
  courses: [], // { id, name, score, credits, isBaoyan, manualOverride }
  courseFilter: "all", // all | baoyan | non-baoyan
  searchQuery: "",
  sortBy: "default",
  checklistFilter: "all", // all | matched | unmatched
  editingCourseId: null
};

let nextId = 1;

// ============================================================================
// 3. DOM 元素
// ============================================================================
const el = {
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
  tabBaoyanMatched: document.getElementById("tab-baoyan-matched"),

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
// 4. JSON 解析与导入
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
    const score = Number(item.score);
    const credits = Number(item.credits);
    if (!name || Number.isNaN(score) || Number.isNaN(credits) || credits <= 0) {
      continue;
    }
    const defaultBaoyan = isDefaultBaoyanCourse(name);
    parsed.push({
      id: nextId++,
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

  // 查找表头行（包含“课程名”和“学分”）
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

    // 跳过“是否有效”为“否”的记录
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

function estimateRank(gpa) {
  let rank = 1;
  for (const ref of REFERENCE_GPAS) {
    if (gpa < ref) rank++;
  }
  return rank;
}

// ============================================================================
// 6. 渲染逻辑
// ============================================================================
function renderSummary() {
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

  // 往届排名参考（23级物联网 78 人）
  el.rankInfo.classList.remove("pass", "below");
  if (baoyanStats.count === 0) {
    el.rankInfo.innerHTML =
      '<span>参考 23级 78 人数据：选拔线 <strong>3.29050</strong>（第 19 名），最高 <strong>3.81765</strong></span>';
  } else {
    const rank = estimateRank(baoyanStats.gpa);
    const diffLine = baoyanStats.gpa - SELECTION_LINE;
    const isPass = diffLine >= 0;
    el.rankInfo.classList.add(isPass ? "pass" : "below");
    el.rankInfo.innerHTML = isPass
      ? `<span>参考 23级 78 人：预估排第 <strong>${rank}</strong> 名 · 高于选拔线 <strong>+${diffLine.toFixed(5)}</strong></span>`
      : `<span>参考 23级 78 人：预估排第 <strong>${rank}</strong> 名 · 距选拔线还差 <strong>${Math.abs(diffLine).toFixed(5)}</strong></span>`;
  }

  // 保研 vs 全部差值
  if (state.courses.length === 0) {
    el.diffInfo.innerHTML = "<span>导入课程后将自动对比保研绩点与总绩点差值</span>";
  } else if (baoyanStats.count === 0) {
    el.diffInfo.innerHTML = "<span>当前未匹配到保研课程，可在下方手动勾选「保研计入」</span>";
  } else {
    const diff = baoyanStats.gpa - allStats.gpa;
    const sign = diff >= 0 ? "+" : "";
    el.diffInfo.innerHTML = `<span>保研绩点较全部课程绩点：<strong>${sign}${diff.toFixed(5)}</strong>（非保研课程共 ${
      state.courses.length - baoyanStats.count
    } 门）</span>`;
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
            ? "暂无课程数据，请导入 <code>.json</code> 文件或点击「+ 添加课程」。"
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
  // 建立已导入课程的课程号与归一化名称映射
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
  const rows = BAOYAN_COURSES.map((bc, idx) => {
    const match =
      importedByCode.get(bc.code.toLowerCase()) ||
      importedByName.get(normalizeCourseName(bc.name));
    if (match) matchedCount++;
    return { ...bc, index: idx + 1, match };
  });

  el.tabBaoyanMatched.textContent = `${matchedCount}/${BAOYAN_COURSES.length}`;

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
  renderSummary();
  renderCoursesTable();
  renderBaoyanChecklist();
}

// ============================================================================
// 7. 事件绑定
// ============================================================================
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
