// ===== Kunci akses & utilitas Pegon =====
function getKunci() {
  try { return localStorage.getItem("buq_kunci") || ""; }
  catch (e) { return window.kunciSementara || ""; }
}
// G = U+08B4, NY = U+06D1 (data lama yang memakai titik gabungan ikut diperbaiki)
function fixPegon(t) {
  return String(t || "")
    .replace(/[\u0643\u06A9][\u065C\u0323]/g, "\u08B4")
    .replace(/[\u064A\u06CC][\u065C\u06DB\u0323]/g, "\u06D1");
}

const DEFAULT_GAS_URL = "https://script.google.com/macros/s/AKfycbzxFEVkC9oVEwh1F9TPw-AmZrBWhz9631JKKMEQahTvCGqWOlSpOfz1QHc_ouJP49bd/exec";
const STORAGE_KEY = "buq_sanad_a3_v5_hq";

const INITIAL_ROWS = [
  { id: "r1", s38: "حرير محمد", s39: "محمد محفوظ حرير", s40: "محمد مجتبى", mu: "محمد محفوظ حرير الحاج", tpl: "auto", checked: false, printed: false },
  { id: "r2", s38: "حرير محمد", s39: "محمد عبد الله سلام", s40: "محمد حبيب دمياطي", mu: "محمد عبد الله سلام الحاج", tpl: "auto", checked: false, printed: false },
  { id: "r3", s38: "محمّد ورش عبد الله", s39: "فازا فوزية رحمة اذكرينا بنت ساهوري", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false, printed: false },
  { id: "r4", s38: "محمّد ورش عبد الله", s39: "نور الفائزة بنت عثمان على", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false, printed: false },
  { id: "r5", s38: "محمّد ورش عبد الله", s39: "عزم سلسبيلا بنت شعراني", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false, printed: false },
  { id: "r6", s38: "محمّد ورش عبد الله", s39: "زكيا امرنا رشدا بنت عبد العزيز", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false, printed: false }
];

const MUALLIM_MAP = {
  mahfudz: { label: "Yi Harir • Kotak 40", s38: "حرير محمد", s39: "محمد محفوظ حرير", mu: "محمد محفوظ حرير الحاج", short: "Kiai Mahfudz Harir", pos: 40, tpl: "yi" },
  salam:   { label: "Yi Harir • Kotak 40", s38: "حرير محمد", s39: "محمد عبد الله سلام", mu: "محمد عبد الله سلام الحاج", short: "Kiai M. Abdullah Salam", pos: 40, tpl: "yi" },
  nuzul:   { label: "Yi Harir • Kotak 40", s38: "حرير محمد", s39: "نزول السكينة حرير", mu: "نزول السكينة حرير الحاجة", short: "Nyai Nuzulus Sakinah", pos: 40, tpl: "yi" },
  mutam:   { label: "Yi Harir • Kotak 40", s38: "حرير محمد", s39: "متمّمة", mu: "متمّمة الحاجة", short: "Nyai Mutammimah", pos: 40, tpl: "yi" },
  warosy:  { label: "Mbah Wo • Kotak 39", s38: "محمّد ورش عبد الله", s39: "", mu: "محمّد ورش عبد الله الحاج", short: "Kiai M. Warosy Abdullah", pos: 39, tpl: "wo" },
  nafis:   { label: "Mbah Wo • Kotak 39", s38: "نفيس العين", s39: "", mu: "نفيس العين الحاجة", short: "Nyai Nafisatul 'Ain", pos: 39, tpl: "wo" },
  zaafah:  { label: "Mbah Wo • Kotak 39", s38: "زعافة", s39: "", mu: "زعافة الحاجة", short: "Nyai Za'afah", pos: 39, tpl: "wo" },
  halimah: { label: "Mbah Wo • Kotak 39", s38: "حليمة", s39: "", mu: "حليمة الحاجة", short: "Nyai Halimah", pos: 39, tpl: "wo" },
  zainuri: { label: "Mbah Wo • Kotak 39", s38: "عبد الله زينوري", s39: "", mu: "عبد الله زينوري الحاج", short: "Kiai Abdullah Zainuri", pos: 39, tpl: "wo" }
};

const KEYS_PEGON = [
  { v: "\u0686", l: "C" }, { v: "\u06A0", l: "NG" }, { v: "\u06A4", l: "P" },
  { v: "\u06D1", l: "NY" }, { v: "\u08B4", l: "G" }
];
const KEYS_HARAKAT = [
  { v: "\u064E", d: "\u25CC\u064E", l: "a" }, { v: "\u0650", d: "\u25CC\u0650", l: "i" }, { v: "\u064F", d: "\u25CC\u064F", l: "u" },
  { v: "\u0652", d: "\u25CC\u0652", l: "sukun" }, { v: "\u0651", d: "\u25CC\u0651", l: "syad" }, { v: "\u064B", d: "\u25CC\u064B", l: "an" },
  { v: "\u064D", d: "\u25CC\u064D", l: "in" }, { v: "\u064C", d: "\u25CC\u064C", l: "un" }, { v: "\u0653", d: "\u25CC\u0653", l: "pepet" },
  { v: "\u0670", d: "\u25CC\u0670", l: "khnjr" }, { v: "ـ", d: "ـ", l: "tatwil" }, { v: "،", d: "،", l: "koma" }
];
const KEYS_HIJAIYAH = [
  "ا","أ","إ","آ","ب","ت","ة","ث","ج","ح","خ",
  "د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ع",
  "غ","ف","ق","ك","ل","م","ن","و","ؤ","ه","ء",
  "ي","ئ","ى"
];
const KEYS_DIGITS = ["١","٢","٣","٤","٥","٦","٧","٨","٩","٠"];

const DEFAULT_FIELD_STYLE = () => ({
  s38: { scale: 100, wrap: false, bold: false },
  s39: { scale: 100, wrap: false, bold: false },
  s40: { scale: 100, wrap: false, bold: false },
  mu:  { scale: 100, wrap: false, bold: false }
});
const FIELD_BASE_CQW = { s38: 2.17, s39: 2.17, s40: 2.17, mu: 2.03 };

let state = {
  rows: [], editingId: null, hijriYear: "1448", showDate: true,
  cutLine: true, paperMode: "a3", fontScale: 100, calX: 0, calY: 0,
  gasUrl: DEFAULT_GAS_URL,
  fieldStyle: DEFAULT_FIELD_STYLE()
};
let activeOskEl = null;
let modalCallback = null;
let selectedMuallimKey = "";
let activeInputMode = "manual";

// ===== Helpers =====
const $ = (s) => document.querySelector(s);
const byId = (id) => document.getElementById(id);
function uid() { return "r_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7); }
function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}
function toArabicDigits(val) {
  const map = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
  return String(val || "").replace(/[0-9]/g, d => map[Number(d)]);
}
function formatHijriDate() {
  const yr = (state.hijriYear || "").trim();
  if (!state.showDate || !yr) return "";
  return `٢٥ جمادى الأولى ${toArabicDigits(yr)} هـ`;
}
function rowSignature(r) {
  return [r.s38 || "", r.s39 || "", r.s40 || "", r.mu || ""].map(x => String(x).trim()).join("|");
}
function stripTitles(txt) {
  return String(txt || "")
    .replace(/(^|\s)(كياهي|كياھي|يٜاهي|ياهي|نيائي|الحاج|الحاجة|الحاجه)(?=\s|$)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
function normalizeSanad38(raw) {
  const t = stripTitles(raw);
  if (t.includes("حرير محمد")) return "حرير محمد";
  if (t.includes("ورش")) return "محمّد ورش عبد الله";
  if (t.includes("نفيس العين")) return "نفيس العين";
  if (t.includes("زعافة")) return "زعافة";
  if (t.includes("حليمة")) return "حليمة";
  return t;
}
function normalizeSanad39(raw, isTeacher) {
  const rawStr = String(raw || "").trim();
  if (!rawStr) return "";
  const t = stripTitles(rawStr);
  if (!isTeacher) return t;
  if (t.includes("محفوظ حرير")) return "محمد محفوظ حرير";
  if (t.includes("عبد الله سلام")) return "محمد عبد الله سلام";
  if (t.includes("نزول السكينة")) return "نزول السكينة حرير";
  if (t.includes("متمّمة") || t.includes("متممة")) return "متمّمة";
  if (t.includes("نفيس العين")) return "نفيس العين";
  return t;
}
function normalizeMuallim(raw) {
  const t = stripTitles(raw);
  if (!t) return "";
  if (t.includes("محفوظ حرير")) return "محمد محفوظ حرير الحاج";
  if (t.includes("عبد الله سلام")) return "محمد عبد الله سلام الحاج";
  if (t.includes("ورش")) return "محمّد ورش عبد الله الحاج";
  if (t.includes("عبد الله زينوري")) return "عبد الله زينوري الحاج";
  if (t.includes("نزول السكينة")) return "نزول السكينة حرير الحاجة";
  if (t.includes("متمّمة") || t.includes("متممة")) return "متمّمة الحاجة";
  if (t.includes("نفيس العين")) return "نفيس العين الحاجة";
  if (t.includes("زعافة")) return "زعافة الحاجة";
  if (t.includes("حليمة")) return "حليمة الحاجة";
  return String(raw || "").trim();
}
function normalizeRow(r) {
  const nr = {
    ...r,
    s38: fixPegon(r.s38),
    s39: fixPegon(r.s39),
    s40: fixPegon(r.s40),
    mu: fixPegon(r.mu)
  };
  const hasS40 = Boolean((nr.s40 || "").trim());
  return {
    ...nr,
    s38: normalizeSanad38(nr.s38),
    s39: normalizeSanad39(nr.s39, hasS40),
    s40: stripTitles(nr.s40),
    mu: normalizeMuallim(nr.mu),
    checked: Boolean(nr.checked),
    printed: Boolean(nr.printed)
  };
}
function resolveTemplate(row) {
  if (row.tpl === "yi") return "yi";
  if (row.tpl === "wo") return "wo";
  const s = (row.s38 || "") + " " + (row.s39 || "") + " " + (row.mu || "");
  return s.includes("حرير") ? "yi" : "wo";
}
function findMuallimKey(mu) {
  const m = normalizeMuallim(mu);
  for (const [k, v] of Object.entries(MUALLIM_MAP)) {
    if (v.mu === m) return k;
  }
  return "custom";
}
function beriGelar(nama) {
  if (!nama) return "";
  const bersih = nama.trim().replace(/^(?:كياهي|كياھي|يٜاهي|ياهي)\s+/, "");
  const putri = /نزول|متم|نفيس|زعافة|حليمة/.test(bersih.replace(/[\u064B-\u0652]/g, ""));
  return (putri ? "ياهي " : "كياهي ") + bersih;
}
function pgCls(t) {
  return (t && t.includes("\u08B4")) ? " pg" : "";
}

function showToast(msg) {
  const el = byId("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}
function setSyncStatus(kind, msg) {
  const dot = byId("syncDot");
  if (dot) dot.className = "sync-dot" + (kind ? " " + kind : "");
  const lbl = byId("syncLabel");
  if (lbl) lbl.textContent = msg;
}
function openConfirm(title, desc, cb, okLabel = "Ya, Lanjutkan", okDanger = true) {
  byId("modalTitle").textContent = title;
  byId("modalDesc").textContent = desc;
  const okBtn = byId("modalOk");
  okBtn.textContent = okLabel;
  okBtn.className = okDanger ? "btn-danger" : "btn-primary";
  modalCallback = cb;
  byId("confirmModal").classList.add("open");
}

// ===== Persistence =====
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      rows: state.rows, hijriYear: state.hijriYear, showDate: state.showDate,
      cutLine: state.cutLine, paperMode: state.paperMode, fontScale: state.fontScale,
      calX: state.calX, calY: state.calY, gasUrl: state.gasUrl,
      fieldStyle: state.fieldStyle
    }));
  } catch (e) {}
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      state.rows = (Array.isArray(p.rows) && p.rows.length > 0)
        ? p.rows.map(r => normalizeRow(r))
        : INITIAL_ROWS.map(r => ({ ...r }));
      state.hijriYear = p.hijriYear || "1448";
      state.showDate = p.showDate !== false;
      state.cutLine = p.cutLine !== false;
      state.paperMode = p.paperMode === "a4" ? "a4" : "a3";
      state.fontScale = Number(p.fontScale) || 100;
      state.calX = Number(p.calX) || 0;
      state.calY = Number(p.calY) || 0;
      state.gasUrl = p.gasUrl || DEFAULT_GAS_URL;
      const defFs = DEFAULT_FIELD_STYLE();
      if (p.fieldStyle && typeof p.fieldStyle === "object") {
        ["s38", "s39", "s40", "mu"].forEach(k => {
          const s = p.fieldStyle[k];
          if (s) defFs[k] = {
            scale: Math.max(50, Math.min(200, Number(s.scale) || 100)),
            wrap: Boolean(s.wrap),
            bold: Boolean(s.bold)
          };
        });
      }
      state.fieldStyle = defFs;
      return;
    }
  } catch (e) {}
  state.rows = INITIAL_ROWS.map(r => ({ ...r }));
  state.gasUrl = DEFAULT_GAS_URL;
}

// ===== Cloud Sync (Google Apps Script) =====
async function syncPull(silent) {
  const url = (state.gasUrl || "").trim();
  if (!url) { if (!silent) showToast("URL Google Apps Script belum diatur."); return; }
  if (!getKunci()) { setSyncStatus("", "Mode tamu"); if (!silent) showToast("Masuk admin terlebih dahulu."); return; }
  setSyncStatus("busy", "Menarik data...");
  try {
    const res = await fetch(url + (url.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(getKunci()), { method: "GET" });
    const data = await res.json();
    if (data && data.error === "kunci") { setSyncStatus("err", "Kata sandi salah"); if (!silent) showToast("Kata sandi salah."); return; }
    if (data && data.ok && Array.isArray(data.rows)) {
      if (data.rows.length > 0 || !silent) {
        // Pertahankan status printed lokal untuk data yang cocok
        const printedMap = new Set(state.rows.filter(r => r.printed).map(rowSignature));
        const checkedMap = new Set(state.rows.filter(r => r.checked).map(rowSignature));
        state.rows = data.rows.map(r => {
          const nr = normalizeRow(r);
          const sig = rowSignature(nr);
          if (printedMap.has(sig)) nr.printed = true;
          if (checkedMap.has(sig)) nr.checked = true;
          return nr;
        });
        renderAll();
      }
      setSyncStatus("ok", `Tersinkron (${data.rows.length} data)`);
      if (!silent) showToast(`Tersinkron: ${data.rows.length} data dari Google Sheet.`);
    } else {
      setSyncStatus("err", "Respon Sheet tidak valid");
      if (!silent) showToast("Gagal membaca data dari Sheet.");
    }
  } catch (err) {
    setSyncStatus("", "Mode lokal (offline)");
    if (!silent) showToast("Tidak dapat menghubungi Google Sheet.");
  }
}
async function syncPush(silent) {
  const url = (state.gasUrl || "").trim();
  if (!url || !getKunci()) return;
  setSyncStatus("busy", "Menyimpan ke Sheet...");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "saveAll", rows: state.rows, key: getKunci() })
    });
    const data = await res.json();
    if (data && data.error === "kunci") { setSyncStatus("err", "Kata sandi salah"); return; }
    if (data && data.ok) {
      setSyncStatus("ok", `Tersimpan (${data.saved} data)`);
      if (!silent) showToast(`Berhasil menyimpan ${data.saved} baris ke Sheet.`);
    } else {
      setSyncStatus("err", "Gagal simpan ke Sheet");
    }
  } catch (err) {
    setSyncStatus("err", "Gagal terhubung Sheet");
  }
}

// ===== Calibration & Settings =====
function applyCalibration() {
  const root = document.documentElement.style;
  root.setProperty("--cert-font-scale", (state.fontScale / 100).toFixed(2));
  root.setProperty("--cal-x", (state.calX * 0.1).toFixed(2) + "%");
  root.setProperty("--cal-y", (state.calY * 0.1).toFixed(2) + "%");
  root.setProperty("--cut-display", state.cutLine ? "block" : "none");

  const lblScale = byId("lblFontScale");
  if (lblScale) lblScale.textContent = state.fontScale + "%";
  const readout = byId("calReadout");
  if (readout) readout.textContent = `${state.calX}, ${state.calY}`;
  const calHint = byId("calHintText");
  if (calHint) calHint.textContent = `X: ${(state.calX * 0.1).toFixed(1)}% • Y: ${(state.calY * 0.1).toFixed(1)}%`;

  byId("chkCutLine").checked = state.cutLine;
  byId("inHijriYear").value = state.hijriYear;
  byId("chkShowDate").checked = state.showDate;
  byId("hijriPreview").textContent = state.hijriYear.trim()
    ? `٢٥ جمادى الأولى ${toArabicDigits(state.hijriYear.trim())} هـ` : "-";

  const isA4 = state.paperMode === "a4";
  document.querySelectorAll('input[name="paperMode"]').forEach(r => r.checked = r.value === state.paperMode);
  const pgStyle = byId("pageSizeStyle");
  if (pgStyle) pgStyle.textContent = isA4 ? "@page { size: A4 landscape; margin: 0; }" : "@page { size: 330mm 483mm; margin: 0; }";
  const cutRow = byId("cutLineRow");
  if (cutRow) cutRow.style.display = isA4 ? "none" : "inline-flex";
  // Label tombol PDF tetap ikon + "PDF" ringkas
}

function fitSizeAttr(text, fieldKey) {
  const baseCqw = FIELD_BASE_CQW[fieldKey] || 2.17;
  const fs = (state.fieldStyle && state.fieldStyle[fieldKey]) || { scale: 100, wrap: false };
  const len = (text || "").trim().length;
  const autoThreshold = fs.wrap ? 44 : 24;
  const autoScale = Math.min(1, autoThreshold / (len || 1));
  const finalCqw = baseCqw * autoScale * (fs.scale / 100);
  return `style="font-size: calc(${finalCqw.toFixed(2)}cqw * var(--cert-font-scale));"`;
}
function wrapCls(fieldKey) {
  const fs = state.fieldStyle && state.fieldStyle[fieldKey];
  return ((fs && fs.wrap) ? " is-wrap" : "") + ((fs && fs.bold) ? " is-bold" : "");
}
function formatFieldText(text, fieldKey) {
  const esc = escapeHtml(text || "");
  const fs = state.fieldStyle && state.fieldStyle[fieldKey];
  if (!fs || !fs.wrap) return esc;
  return esc.replace(/\s+(?=(?:بِنْتُ?|بِنْ|بنت|بن|إبن|ابن)(?:\s|$))/, "<br>");
}

// ===== Render Certificate & Worksheet =====
function buildCertHtml(r) {
  const tpl = resolveTemplate(r);
  const cls = tpl === "yi" ? "cert is-yi" : "cert";
  const s38 = beriGelar(r.s38);
  const s39 = r.s40 ? beriGelar(r.s39) : r.s39 || "";
  const s40 = r.s40 || "";
  const mu = r.mu || "";
  const dt = formatHijriDate();
  return `
    <div class="${cls}">
      <img class="cert-bg" src="${BG_ORIG_SRC}" alt="Background Sanad" />
      <img class="cert-arrow-patch" src="${ARROW_YI_HARIR_SRC}" alt="" />
      <div class="cert-field cert-s38${pgCls(s38)}${wrapCls("s38")}" ${fitSizeAttr(s38, "s38")}>${formatFieldText(s38, "s38")}</div>
      <div class="cert-field cert-s39${pgCls(s39)}${wrapCls("s39")}" ${fitSizeAttr(s39, "s39")}>${formatFieldText(s39, "s39")}</div>
      <div class="cert-field cert-s40${pgCls(s40)}${wrapCls("s40")}" ${fitSizeAttr(s40, "s40")}>${formatFieldText(s40, "s40")}</div>
      ${dt ? `<div class="cert-field cert-date${pgCls(dt)}">${escapeHtml(dt)}</div>` : ""}
      <div class="cert-field cert-muallim${pgCls(mu)}${wrapCls("mu")}" ${fitSizeAttr(mu, "mu")}>${formatFieldText(mu, "mu")}</div>
      <button type="button" class="cert-hotspot hs-s38 no-print" data-fp="s38" title="Atur ukuran, bold & wrap Sanad 38" aria-label="Atur Sanad 38"></button>
      <button type="button" class="cert-hotspot hs-s39 no-print" data-fp="s39" title="Atur ukuran, bold & wrap Sanad 39" aria-label="Atur Sanad 39"></button>
      <button type="button" class="cert-hotspot hs-s40 no-print" data-fp="s40" title="Atur ukuran, bold & wrap Sanad 40" aria-label="Atur Sanad 40"></button>
      <button type="button" class="cert-hotspot hs-mu no-print" data-fp="mu" title="Atur ukuran, bold & wrap Muallim" aria-label="Atur Muallim"></button>
    </div>
  `;
}

function renderPreview() {
  const stage = byId("previewStage");
  const toPrint = state.rows.filter(r => r.checked);
  const isA4 = state.paperMode === "a4";
  const sheetCount = isA4 ? toPrint.length : Math.ceil(toPrint.length / 2);
  byId("previewBadge").textContent = `${toPrint.length} sertifikat • ${sheetCount} ${isA4 ? "lembar A4" : "lembar A3+"}`;

  if (toPrint.length === 0) {
    stage.innerHTML = `<div class="empty-preview-card">Belum ada santri yang dicentang.<br/>Klik <strong>Pilih santri</strong> atau ikon <strong>Buku</strong> di kanan atas untuk membuka Daftar Santri.</div>`;
    return;
  }

  const sheets = [];
  if (isA4) {
    toPrint.forEach((item, idx) => {
      sheets.push(`
        <div class="a4-sheet">
          <div class="a3-sheet-label">Lembar A4 #${idx + 1} (297 × 210 mm)</div>
          ${buildCertHtml(item)}
        </div>
      `);
    });
  } else {
    for (let i = 0; i < toPrint.length; i += 2) {
      const topItem = toPrint[i];
      const botItem = toPrint[i + 1] || null;
      sheets.push(`
        <div class="a3-sheet">
          <div class="a3-sheet-label">Lembar A3+ #${Math.floor(i / 2) + 1} (330 × 483 mm • jeda 3 mm)</div>
          ${buildCertHtml(topItem)}
          <div class="cut-line"></div>
          ${botItem ? buildCertHtml(botItem) : `<div class="cert-empty-slot">Slot bawah kosong (jumlah santri ganjil)</div>`}
        </div>
      `);
    }
  }
  stage.innerHTML = sheets.join("");
}

// ===== Render Grouped RTL Daftar Santri =====
function renderList() {
  const listEl = byId("santriList");
  const q = (byId("searchBox").value || "").trim().toLowerCase();
  const fj = byId("filterJalur").value;
  const fStatus = byId("filterStatus").value;

  const filtered = state.rows
    .map((r, idx) => ({ r, idx }))
    .filter(({ r }) => {
      if (fj !== "all" && resolveTemplate(r) !== fj) return false;
      if (fStatus === "unprinted" && r.printed) return false;
      if (fStatus === "printed" && !r.printed) return false;
      if (q && !`${r.s38} ${r.s39} ${r.s40} ${r.mu}`.toLowerCase().includes(q)) return false;
      return true;
    });

  byId("sbCount").textContent = String(filtered.length);
  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="text-align:center;color:var(--muted);padding:20px 10px;font-size:13px;">Tidak ada data santri yang cocok.</div>`;
    return;
  }

  // Kelompokkan per muallim
  const groups = new Map();
  filtered.forEach(item => {
    const gName = (item.r.mu || "").trim() || "Tanpa Muallim";
    if (!groups.has(gName)) groups.set(gName, []);
    groups.get(gName).push(item);
  });

  // Sort dalam tiap grup: belum cetak ALWAYS di atas, terbaru dulu
  const html = [];
  for (const [muName, items] of groups.entries()) {
    items.sort((a, b) => {
      if (Boolean(a.r.printed) !== Boolean(b.r.printed)) return a.r.printed ? 1 : -1;
      return b.idx - a.idx;
    });
    const unprintedCount = items.filter(x => !x.r.printed).length;
    html.push(`
      <div class="muallim-group">
        <div class="mg-head">
          <span>${escapeHtml(muName)}</span>
          <span class="mg-count">${unprintedCount > 0 ? unprintedCount + " belum • " : ""}${items.length}</span>
        </div>
        ${items.map(({ r }) => {
          const isPos40 = Boolean((r.s40 || "").trim());
          const mainName = isPos40 ? r.s40 : r.s39;
          const cls = `santri-item${r.printed ? " is-printed" : ""}${r.checked ? " is-checked" : ""}`;
          return `
            <div class="${cls}" data-id="${escapeHtml(r.id)}">
              <div class="si-top">
                <div class="santri-title${pgCls(mainName)}">${escapeHtml(mainName || "(tanpa nama)")}</div>
                <input type="checkbox" class="row-chk" ${r.checked ? "checked" : ""} title="Centang untuk cetak" />
              </div>
              <div class="si-bottom">
                <button type="button" class="si-act-btn row-edit" title="Edit data santri">Edit</button>
                <button type="button" class="si-act-btn row-dl" title="Unduh PDF satuan">Unduh PDF</button>
                <button type="button" class="si-act-btn del row-del" title="Hapus santri">Hapus</button>
                <span class="si-status-dot">${r.printed ? "Sudah cetak" : ""}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `);
  }
  listEl.innerHTML = html.join("");
}

function renderAll() {
  renderList();
  renderPreview();
  syncWorksheetBar();
  saveState();
}

// ===== Sidebar Open/Close =====
function syncWorksheetBar() {
  const sbOpen = !byId("sidebarSantri").hidden;
  const hasChecked = state.rows.some(r => r.checked);
  const showActions = sbOpen || hasChecked;
  const pickBtn = byId("btnPickSantriBar");
  const actGrp = byId("wsActionGroup");
  if (pickBtn) pickBtn.hidden = showActions;
  if (actGrp) actGrp.hidden = !showActions;
  if (!showActions) {
    const sp = byId("settingsPopover");
    if (sp) sp.hidden = true;
    const btnSp = byId("btnSettingsPop");
    if (btnSp) btnSp.classList.remove("active");
  }
}
function openSidebar() {
  byId("sidebarSantri").hidden = false;
  byId("btnBypassList").classList.add("active");
  syncWorksheetBar();
}
function closeSidebar() {
  byId("sidebarSantri").hidden = true;
  byId("btnBypassList").classList.remove("active");
  syncWorksheetBar();
}

// ===== Muallim Selection, Origin Menu & Sticky Dock =====
function syncSimpleToAdvanced() {
  const key = selectedMuallimKey || byId("inMuallimSelect").value;
  const nama = byId("inSantriSimple").value.trim();
  const adv = byId("advDetails");
  if (key === "custom") {
    adv.open = true;
    return;
  }
  const cfg = MUALLIM_MAP[key];
  if (!cfg) return;
  byId("inS38").value = cfg.s38;
  byId("inMuallim").value = cfg.mu;
  byId("inTemplate").value = cfg.tpl;
  if (cfg.pos === 40) {
    byId("inS39").value = cfg.s39;
    byId("inS40").value = nama;
  } else {
    byId("inS39").value = nama;
    byId("inS40").value = "";
  }
}

function buildMuallimMenu() {
  const body = byId("muallimMenuBody");
  const yiKeys = ["mahfudz", "salam", "nuzul", "mutam"];
  const woKeys = ["warosy", "nafis", "zaafah", "halimah", "zainuri"];
  const btnHtml = (k) => {
    const c = MUALLIM_MAP[k];
    return `<button type="button" class="om-item" data-mk="${k}"><small>${escapeHtml(c.short)}</small><b>${escapeHtml(c.mu)}</b></button>`;
  };
  body.innerHTML = `
    <div class="om-group-label">Jalur Yi Harir — Kotak 40</div>
    ${yiKeys.map(btnHtml).join("")}
    <div class="om-group-label">Jalur Mbah Wo — Kotak 39</div>
    ${woKeys.map(btnHtml).join("")}
    <div class="om-group-label">Lainnya</div>
    <button type="button" class="om-item" data-mk="custom"><small>Isi manual Sanad 38/39/40</small><b>Lainnya (Manual)</b></button>
  `;
}

function selectMuallim(key) {
  selectedMuallimKey = key;
  byId("inMuallimSelect").value = key;
  byId("muallimMenu").hidden = true;
  byId("btnOpenMuallim").setAttribute("aria-expanded", "false");
  byId("btnOpenMuallim").classList.remove("active");

  const cfg = MUALLIM_MAP[key];
  byId("mdName").textContent = cfg ? cfg.mu : "Input Manual";
  byId("muallimDock").hidden = false;
  document.body.classList.add("has-muallim-dock");
  syncSimpleToAdvanced();
  syncQuickWrapBtn();
  showToast(cfg ? `Muallim: ${cfg.short}` : "Mode input manual dipilih.");
}

// ===== Input Modal (Ketik / Import / Tempel / Edit) =====
function setInputMode(mode) {
  activeInputMode = mode;
  document.querySelectorAll(".im-tab").forEach(t => t.classList.toggle("active", t.dataset.mode === mode));
  document.querySelectorAll(".im-pane").forEach(p => p.classList.toggle("active", p.id === "pane-" + mode));
  if (mode !== "manual") closeOsk();
}
function openInputModal(mode, editingRow = null) {
  openSidebar();
  const modal = byId("inputModal");
  modal.classList.add("open");
  const titleEl = byId("inputModalTitle");
  const subEl = byId("inputModalSub");
  const saveMoreBtn = byId("btnSaveMore");
  const saveCloseLbl = byId("btnSaveCloseLabel");

  if (editingRow) {
    state.editingId = editingRow.id;
    const mKey = findMuallimKey(editingRow.mu);
    selectedMuallimKey = mKey;
    byId("inMuallimSelect").value = mKey;
    const isPos40 = Boolean((editingRow.s40 || "").trim());
    byId("inSantriSimple").value = isPos40 ? editingRow.s40 : editingRow.s39;
    byId("inS38").value = editingRow.s38;
    byId("inS39").value = editingRow.s39;
    byId("inS40").value = editingRow.s40;
    byId("inMuallim").value = editingRow.mu;
    byId("inTemplate").value = editingRow.tpl || "auto";
    titleEl.textContent = "Edit Data Santri";
    subEl.textContent = editingRow.mu || "Manual";
    saveMoreBtn.style.visibility = "hidden";
    saveCloseLbl.textContent = "Simpan";
    byId("advDetails").open = mKey === "custom";
    setInputMode("manual");
  } else {
    state.editingId = null;
    const cfg = MUALLIM_MAP[selectedMuallimKey];
    titleEl.textContent = mode === "excel" ? "Import Excel / CSV" : (mode === "paste" ? "Tempel dari Excel" : "Input Nama Santri");
    subEl.textContent = cfg ? `${cfg.short} • ${cfg.label}` : "Mode Manual";
    saveMoreBtn.style.visibility = "visible";
    saveCloseLbl.textContent = "Simpan";
    byId("inSantriSimple").value = "";
    byId("advDetails").open = selectedMuallimKey === "custom";
    syncSimpleToAdvanced();
    setInputMode(mode || "manual");
  }

  syncQuickWrapBtn();
  if ((mode || "manual") === "manual") {
    setOskTarget(byId("inSantriSimple"));
    if (window.innerWidth >= 768) {
      setTimeout(() => byId("inSantriSimple").focus(), 60);
    }
  }
}
function closeInputModal() {
  byId("inputModal").classList.remove("open", "osk-active");
  state.editingId = null;
  closeOsk();
}

function saveManualInput(keepOpen) {
  if (selectedMuallimKey !== "custom") syncSimpleToAdvanced();
  const s38 = byId("inS38").value.trim();
  const s39 = byId("inS39").value.trim();
  const s40 = byId("inS40").value.trim();
  const mu  = byId("inMuallim").value.trim();
  const tpl = byId("inTemplate").value;
  const namaCheck = byId("inSantriSimple").value.trim();

  if (selectedMuallimKey !== "custom" && !namaCheck) {
    showToast("Ketik nama santri terlebih dahulu.");
    byId("inSantriSimple").focus();
    return;
  }
  if (!s38 && !s39 && !s40) {
    showToast("Isi minimal Nama Santri.");
    return;
  }

  if (state.editingId) {
    const item = state.rows.find(x => x.id === state.editingId);
    if (item) {
      Object.assign(item, normalizeRow({ ...item, s38, s39, s40, mu, tpl }));
      showToast("Perubahan berhasil disimpan.");
    }
    renderAll();
    if (state.gasUrl) syncPush(true);
    closeInputModal();
    return;
  }

  state.rows.push(normalizeRow({ id: uid(), s38, s39, s40, mu, tpl, checked: false, printed: false }));
  renderAll();
  if (state.gasUrl) syncPush(true);

  if (keepOpen) {
    byId("inSantriSimple").value = "";
    syncSimpleToAdvanced();
    byId("inSantriSimple").focus();
    showToast("Santri ditambahkan! Lanjut ketik berikutnya.");
  } else {
    showToast("Santri ditambahkan ke Daftar Santri.");
    closeInputModal();
  }
}

// ===== Virtual Keyboard (OSK) =====
let oskEnabled = true;
try { oskEnabled = localStorage.getItem("buq_kbd") !== "hp"; } catch (e) {}

function setOskTarget(el) {
  if (!el) return;
  document.querySelectorAll(".active-osk-target").forEach(x => x.classList.remove("active-osk-target"));
  activeOskEl = el;
  el.classList.add("active-osk-target");
  const tgt = byId("oskTargetName"); if (tgt) tgt.textContent = el.dataset.oskLabel || "Input";
}
function applyKbdMode() {
  const btn = byId("btnToggleOsk");
  if (btn) {
    btn.classList.toggle("active", oskEnabled);
    btn.title = oskEnabled
      ? "Keyboard: Arab Pegon (klik untuk sembunyikan)"
      : "Keyboard: bawaan (klik untuk tampilkan Arab Pegon)";
  }
  document.querySelectorAll("input.rtl-input").forEach(f => f.setAttribute("inputmode", oskEnabled ? "none" : "text"));
  if (!oskEnabled) closeOsk();
}
function openOsk(f) {
  if (!oskEnabled || !f) return;
  setOskTarget(f);
  document.body.classList.add("osk-open");
  byId("inputModal").classList.add("osk-active");
}
function closeOsk() {
  document.body.classList.remove("osk-open");
  byId("inputModal").classList.remove("osk-active");
}
function insertAtCursor(str) {
  if (!activeOskEl) setOskTarget(byId("inSantriSimple"));
  const el = activeOskEl;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  el.value = el.value.slice(0, start) + str + el.value.slice(end);
  const next = start + str.length;
  el.focus();
  try { el.setSelectionRange(next, next); } catch (e) {}
  if (el.id === "inSantriSimple") syncSimpleToAdvanced();
}
function backspaceAtCursor() {
  if (!activeOskEl) return;
  const el = activeOskEl;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  if (start !== end) {
    el.value = el.value.slice(0, start) + el.value.slice(end);
    try { el.setSelectionRange(start, start); } catch (e) {}
  } else if (start > 0) {
    el.value = el.value.slice(0, start - 1) + el.value.slice(end);
    try { el.setSelectionRange(start - 1, start - 1); } catch (e) {}
  }
  el.focus();
  if (el.id === "inSantriSimple") syncSimpleToAdvanced();
}
function buildOsk() {
  const pegonHtml = KEYS_PEGON.map(k =>
    `<button type="button" class="osk-key pegon" title="${escapeHtml(k.l)}" data-val="${escapeHtml(k.v)}">${escapeHtml(k.v)}</button>`
  ).join("");
  const digitsHtml = KEYS_DIGITS.map(ch =>
    `<button type="button" class="osk-key digit" data-val="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`
  ).join("");
  const hijaiyahHtml = KEYS_HIJAIYAH.map(ch =>
    `<button type="button" class="osk-key" data-val="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`
  ).join("");
  const harakatHtml = KEYS_HARAKAT.map(k =>
    `<button type="button" class="osk-key harakat" title="${escapeHtml(k.l)}" data-val="${escapeHtml(k.v)}">${escapeHtml(k.d)}</button>`
  ).join("");
  byId("oskUnified").innerHTML = pegonHtml + digitsHtml + hijaiyahHtml + harakatHtml;
  byId("oskWrap").addEventListener("pointerdown", (e) => e.preventDefault());
  byId("oskWrap").addEventListener("click", (e) => {
    const keyBtn = e.target.closest(".osk-key");
    if (keyBtn && keyBtn.dataset.val !== undefined) insertAtCursor(keyBtn.dataset.val);
  });
}

// ===== Quick Wrap Button =====
function getActiveSantriField() {
  const cfg = MUALLIM_MAP[selectedMuallimKey];
  return (cfg && cfg.pos === 40) ? "s40" : "s39";
}
function syncQuickWrapBtn() {
  const btn = byId("btnQuickWrap");
  if (!btn) return;
  const fk = getActiveSantriField();
  const isWrap = Boolean(state.fieldStyle && state.fieldStyle[fk] && state.fieldStyle[fk].wrap);
  btn.classList.toggle("active", isWrap);
  btn.title = `Wrap teks nama santri (${fk.toUpperCase()}): ${isWrap ? "AKTIF" : "NONAKTIF"}`;
}

// ===== Excel / CSV Import & Export =====
function normalizeHeader(h) { return String(h || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
function handleWorkbookRows(aoa) {
  if (!aoa || aoa.length === 0) { showToast("File kosong atau tidak terbaca."); return; }
  let headerIdx = 0, colMap = { s38: 1, s39: 2, s40: 3, mu: 4 }, foundHeader = false;
  for (let i = 0; i < Math.min(5, aoa.length); i++) {
    const row = (aoa[i] || []).map(normalizeHeader);
    const i38 = row.findIndex(c => c.includes("sanad38") || c === "38");
    const i39 = row.findIndex(c => c.includes("sanad39") || c === "39");
    const i40 = row.findIndex(c => c.includes("namasantri") || c.includes("sanad40") || c === "nama" || c === "40");
    const iMu = row.findIndex(c => c.includes("muallim") || c.includes("mualim") || c.includes("pengajar"));
    if (i38 >= 0 || i39 >= 0 || iMu >= 0) {
      headerIdx = i;
      colMap = { s38: i38 >= 0 ? i38 : 1, s39: i39 >= 0 ? i39 : 2, s40: i40 >= 0 ? i40 : 3, mu: iMu >= 0 ? iMu : 4 };
      foundHeader = true; break;
    }
  }
  const newRows = [];
  for (let i = foundHeader ? headerIdx + 1 : 0; i < aoa.length; i++) {
    const r = aoa[i] || [];
    const s38 = String(r[colMap.s38] ?? "").trim();
    const s39 = String(r[colMap.s39] ?? "").trim();
    const s40 = String(r[colMap.s40] ?? "").trim();
    const mu  = String(r[colMap.mu]  ?? "").trim();
    if (!s38 && !s39 && !s40 && !mu) continue;
    newRows.push(normalizeRow({ id: uid(), s38, s39, s40, mu, tpl: "auto", checked: false, printed: false }));
  }
  if (newRows.length === 0) { showToast("Tidak ditemukan baris data valid."); return; }
  const mode = document.querySelector('input[name="importMode"]:checked').value;
  state.rows = mode === "replace" ? newRows : state.rows.concat(newRows);
  renderAll();
  if (state.gasUrl) syncPush(true);
  closeInputModal();
  showToast(`Berhasil memuat ${newRows.length} data santri!`);
}
function parseExcelFile(file) {
  if (!file) return;
  if (typeof XLSX === "undefined") {
    const reader = new FileReader();
    reader.onload = (e) => {
      const lines = String(e.target.result || "").split(/\r?\n/).filter(Boolean);
      handleWorkbookRows(lines.map(l => l.split(/[,;\t]/)));
    };
    reader.readAsText(file, "utf-8");
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      handleWorkbookRows(XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" }));
    } catch (err) {
      showToast("Gagal membaca file Excel: " + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}
function exportCsv() {
  const headers = ["NO", "Sanad 38", "sanad 39", "Nama Santri", "muallim"];
  const csvCell = v => `"${String(v || "").replace(/"/g, '""')}"`;
  const lines = [headers.map(csvCell).join(",")];
  state.rows.forEach((r, idx) => lines.push([idx + 1, r.s38, r.s39, r.s40, r.mu].map(csvCell).join(",")));
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "BIODATA_sanad.csv";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast("File CSV berhasil diunduh.");
}

// ===== PDF Export (Unified 297 x 198 mm) =====
function wrapArabicLines(ctx, text, maxW) {
  const nasabParts = text.split(/\s+(?=(?:بِنْتُ?|بِنْ|بنت|بن|إبن|ابن)(?:\s|$))/);
  if (nasabParts.length >= 2) {
    return [nasabParts[0].trim(), nasabParts.slice(1).join(" ").trim()].filter(Boolean);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [text];
  const lines = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = cur + " " + words[i];
    if (ctx.measureText(test).width <= maxW) cur = test;
    else { lines.push(cur); cur = words[i]; }
  }
  lines.push(cur);
  return lines;
}
const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

async function downloadPdf(satu) {
  const rows = satu ? [satu] : state.rows.filter(r => r.checked);
  if (!rows.length) { showToast("Pilih minimal 1 santri."); return; }
  if (!window.jspdf) { showToast("Pustaka PDF belum termuat. Periksa internet."); return; }
  const isA4 = state.paperMode === "a4";
  showToast(isA4 ? "Menyiapkan PDF A4..." : "Menyiapkan PDF A3+...");

  await Promise.allSettled([
    document.fonts.load("400 40px 'Arabic Typesetting Local'", "سند"),
    document.fonts.load("400 40px 'Times New Roman Local'", "١٤٤٨"),
    document.fonts.load("400 40px Amiri", "سند"),
    document.fonts.load("400 40px 'Scheherazade New'", "سند\u08B4")
  ]);

  const bg = await loadImg(BG_ORIG_SRC);
  const arrow = await loadImg(ARROW_YI_HARIR_SRC);
  const K = 8; // 8 px/mm (±200 dpi)
  const pageW = isA4 ? 297 : 330;
  const pageH = isA4 ? 210 : 483;
  const certWmm = 297, certHmm = 198;
  const W = certWmm * 4, H = certHmm * 4, S = K / 4;
  const perPage = isA4 ? 1 : 2;

  const cv = document.createElement("canvas");
  cv.width = pageW * K; cv.height = pageH * K;
  const g = cv.getContext("2d");
  const host = document.createElement("div");
  host.style.cssText = `position:fixed;left:-9999px;top:0;width:${W}px`;
  document.body.append(host);

  const pdf = isA4
    ? new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "landscape", compress: true })
    : new window.jspdf.jsPDF({ unit: "mm", format: [330, 483], orientation: "portrait", compress: true });

  for (let i = 0; i < rows.length; i += perPage) {
    g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height);
    rows.slice(i, i + perPage).forEach((r, n) => {
      host.innerHTML = buildCertHtml(r);
      const cert = host.firstElementChild;
      cert.style.width = W + "px";
      cert.querySelectorAll(".cert-field").forEach(el => el.classList.toggle("pg", el.textContent.includes("\u08B4")));
      const x = isA4 ? 0 : 16.5 * K;
      const y = isA4 ? 6 * K : (n ? 243 : 42) * K;
      g.drawImage(bg, x, y, W * S, H * S);
      if (cert.classList.contains("is-yi")) {
        g.drawImage(arrow, x + W * S * 0.625, y + H * S * 0.7, W * S * 0.04, H * S * 0.085);
      }
      cert.querySelectorAll(".cert-field").forEach(el => {
        const text = el.textContent.trim(); if (!text) return;
        const cs = getComputedStyle(el), w = el.offsetWidth * S, h = el.offsetHeight * S;
        const padR = parseFloat(cs.paddingRight) * S || 0;
        const padL = parseFloat(cs.paddingLeft) * S || 0;
        const maxW = Math.max(20, w - padR - padL);
        const isWrap = el.classList.contains("is-wrap");
        let size = parseFloat(cs.fontSize) * S;
        const font = () => { g.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`; };
        font();
        g.fillStyle = cs.color; g.textAlign = "right"; g.textBaseline = "middle"; g.direction = "rtl";
        const xRight = x + (el.offsetLeft + el.offsetWidth) * S - padR + w * (state.calX / 1000);
        const yCenter = y + el.offsetTop * S + h * (0.5 + state.calY / 1000);
        if (isWrap) {
          let lines = wrapArabicLines(g, text, maxW);
          while (lines.some(ln => g.measureText(ln).width > maxW) && size > 10) {
            size--; font(); lines = wrapArabicLines(g, text, maxW);
          }
          const lh = size * 1.12;
          const startY = yCenter - ((lines.length - 1) * lh) / 2;
          lines.forEach((ln, idx) => g.fillText(ln, xRight, startY + idx * lh));
        } else {
          while (g.measureText(text).width > maxW && size > 10) { size--; font(); }
          g.fillText(text, xRight, yCenter);
        }
      });
    });
    if (!isA4 && state.cutLine) {
      g.strokeStyle = "#888"; g.setLineDash([10, 8]);
      g.beginPath(); g.moveTo(20, 241.5 * K); g.lineTo(cv.width - 20, 241.5 * K); g.stroke();
    }
    if (i) isA4 ? pdf.addPage("a4", "landscape") : pdf.addPage([330, 483], "portrait");
    pdf.addImage(cv.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, pageW, pageH);
  }
  host.remove();
  pdf.save(isA4 ? "sanad-a4.pdf" : "sanad-a3plus.pdf");

  // Tandai sudah cetak & lepas centang bila diaktifkan
  rows.forEach(r => { r.printed = true; });
  if (byId("chkLepas").checked) {
    rows.forEach(r => { r.checked = false; });
  }
  renderAll();
  showToast("PDF berhasil dibuat!");
}
const unduh = (satu) => downloadPdf(satu).catch(e => { console.error(e); showToast("PDF gagal dibuat."); });

// ===== Helper Popover Positioning =====
function anchorPopover(pop, btn, alignRight = true) {
  const r = btn.getBoundingClientRect();
  pop.hidden = false;
  const pw = pop.offsetWidth || 320;
  let left = alignRight ? (r.right - pw) : r.left;
  left = Math.max(8, Math.min(window.innerWidth - pw - 8, left));
  const top = Math.min(window.innerHeight - 80, r.bottom + 8);
  pop.style.left = left + "px";
  pop.style.top = top + "px";
}

// ===== Init Events =====
function initEvents() {
  // Lepas centang persistence
  try { byId("chkLepas").checked = localStorage.getItem("buq_lepas") !== "0"; } catch (e) {}
  byId("chkLepas").onchange = (e) => {
    try { localStorage.setItem("buq_lepas", e.target.checked ? "1" : "0"); } catch (x) {}
  };

  // Origin-Aware Muallim Menu
  const muMenu = byId("muallimMenu");
  const btnMu = byId("btnOpenMuallim");
  buildMuallimMenu();
  btnMu.onclick = (e) => {
    e.stopPropagation();
    byId("settingsPopover").hidden = true;
    const isOpen = !muMenu.hidden;
    if (isOpen) { muMenu.hidden = true; btnMu.setAttribute("aria-expanded", "false"); btnMu.classList.remove("active"); }
    else { anchorPopover(muMenu, btnMu, true); btnMu.setAttribute("aria-expanded", "true"); btnMu.classList.add("active"); }
  };
  byId("btnCloseMuallimMenu").onclick = () => { muMenu.hidden = true; btnMu.classList.remove("active"); };
  byId("muallimMenuBody").onclick = (e) => {
    const b = e.target.closest(".om-item");
    if (b) selectMuallim(b.dataset.mk);
  };

  // Sticky Muallim Dock (Click + Touch Swipe)
  const dock = byId("muallimDock");
  dock.addEventListener("click", (e) => {
    const act = e.target.closest(".md-act");
    if (act) openInputModal(act.dataset.mode);
  });
  byId("btnCloseMuallimDock").onclick = () => { dock.hidden = true; document.body.classList.remove("has-muallim-dock"); };
  let touchStartX = 0;
  dock.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  dock.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 65) {
      openInputModal(dx < 0 ? "manual" : "excel");
    }
  }, { passive: true });

  // Bypass Search Icon (Topbar) -> Toggle Sidebar Daftar Santri
  byId("btnBypassList").onclick = () => {
    const sb = byId("sidebarSantri");
    if (sb.hidden) openSidebar();
    else closeSidebar();
  };
  byId("btnSbClose").onclick = closeSidebar;
  const pickBar = byId("btnPickSantriBar");
  if (pickBar) pickBar.onclick = openSidebar;

  // Sidebar Search & Filter Toggles
  byId("btnSbSearch").onclick = () => {
    const wrap = byId("sbSearchWrap");
    wrap.hidden = !wrap.hidden;
    byId("btnSbSearch").classList.toggle("active", !wrap.hidden);
    if (!wrap.hidden) byId("searchBox").focus();
  };
  byId("btnSbFilter").onclick = () => {
    const wrap = byId("sbFilterWrap");
    wrap.hidden = !wrap.hidden;
    byId("btnSbFilter").classList.toggle("active", !wrap.hidden);
  };
  byId("searchBox").addEventListener("input", renderList);
  byId("filterStatus").addEventListener("change", renderList);
  byId("filterJalur").addEventListener("change", renderList);

  byId("btnCheckAll").onclick = () => {
    const allChecked = state.rows.length > 0 && state.rows.every(r => r.checked);
    state.rows.forEach(r => { r.checked = !allChecked; });
    renderAll();
  };
  byId("btnNormalizeAll").onclick = () => {
    state.rows = state.rows.map(r => normalizeRow(r));
    renderAll();
    if (state.gasUrl) syncPush(true);
    showToast("Gelar seluruh data berhasil dirapikan.");
  };
  byId("btnClearAll").onclick = () => {
    if (!state.rows.length) return;
    openConfirm("Hapus Semua Data?", "Semua baris di daftar saat ini akan dikosongkan.", () => {
      state.rows = []; renderAll();
      if (state.gasUrl) syncPush(true);
      showToast("Daftar dikosongkan.");
    });
  };

  // Santri List Card Actions (Checkbox / Edit / Unduh PDF / Hapus)
  byId("santriList").addEventListener("click", (e) => {
    const rowEl = e.target.closest(".santri-item");
    if (!rowEl) return;
    const id = rowEl.dataset.id;
    const item = state.rows.find(x => x.id === id);
    if (!item) return;

    if (e.target.classList.contains("row-chk")) {
      item.checked = e.target.checked;
      renderAll();
    } else if (e.target.closest(".row-edit")) {
      openInputModal("manual", item);
    } else if (e.target.closest(".row-dl")) {
      if (!document.body.classList.contains("admin")) { showToast("Masuk admin untuk mengunduh PDF."); return; }
      const mainName = (item.s40 || "").trim() || item.s39 || "santri";
      openConfirm("Unduh PDF Satuan", `Unduh sertifikat sanad untuk ${mainName}?`, () => unduh(item), "Unduh PDF", false);
    } else if (e.target.closest(".row-del")) {
      const mainName = (item.s40 || "").trim() || item.s39 || "santri";
      openConfirm("Hapus Santri?", `Hapus "${mainName}" dari daftar?`, () => {
        state.rows = state.rows.filter(x => x.id !== id);
        renderAll();
        if (state.gasUrl) syncPush(true);
        showToast("Santri dihapus.");
      }, "Hapus", true);
    }
  });

  // Input Modal Events
  document.querySelectorAll(".im-tab").forEach(tab => {
    tab.addEventListener("click", () => setInputMode(tab.dataset.mode));
  });
  byId("btnCloseInputModal").onclick = closeInputModal;
  byId("inputModal").addEventListener("click", (e) => {
    if (e.target === byId("inputModal")) closeInputModal();
  });
  byId("btnSaveMore").onclick = () => saveManualInput(true);
  byId("btnSaveClose").onclick = () => saveManualInput(false);
  byId("inSantriSimple").addEventListener("input", syncSimpleToAdvanced);
  byId("inSantriSimple").addEventListener("keydown", (e) => { if (e.key === "Enter") saveManualInput(false); });

  // Quick Wrap & OSK Toggle (Fixed!)
  byId("btnQuickWrap").onclick = () => {
    const fk = getActiveSantriField();
    const fs = state.fieldStyle[fk] || (state.fieldStyle[fk] = { scale: 100, wrap: false, bold: false });
    fs.wrap = !fs.wrap;
    syncQuickWrapBtn();
    renderPreview();
    saveState();
    showToast(`Wrap ${fk.toUpperCase()}: ${fs.wrap ? "aktif" : "nonaktif"}`);
  };
  byId("btnToggleOsk").onclick = () => {
    oskEnabled = !oskEnabled;
    try { localStorage.setItem("buq_kbd", oskEnabled ? "osk" : "hp"); } catch (e) {}
    applyKbdMode();
    if (oskEnabled) {
      const target = activeOskEl || byId("inSantriSimple");
      openOsk(target);
      try { target.focus(); } catch (e) {}
    }
  };
  document.querySelectorAll("input.rtl-input").forEach(f => {
    f.addEventListener("focus", () => { if (oskEnabled) openOsk(f); else setOskTarget(f); });
    f.addEventListener("click", () => { if (oskEnabled) openOsk(f); });
  });
  const oskDone = byId("btnOskDone"); if (oskDone) oskDone.onclick = () => { if (document.activeElement) document.activeElement.blur(); closeOsk(); };
  byId("oskBackspace").onclick = backspaceAtCursor;
  byId("oskSpace").onclick = () => insertAtCursor(" ");
  byId("oskClearField").onclick = () => { if (activeOskEl) { activeOskEl.value = ""; activeOskEl.focus(); } };
  let bintiToggle = true;
  byId("oskFlipBtn").onclick = () => { insertAtCursor(bintiToggle ? " بنت " : " بن "); bintiToggle = !bintiToggle; };

  // Excel & Paste Import
  const dz = byId("dropzone"), fi = byId("fileExcel");
  dz.onclick = () => fi.click();
  fi.onchange = (e) => { parseExcelFile(e.target.files[0]); fi.value = ""; };
  dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("dragover"); });
  dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
  dz.addEventListener("drop", (e) => { e.preventDefault(); dz.classList.remove("dragover"); parseExcelFile(e.dataTransfer.files[0]); });

  byId("btnImportPaste").onclick = () => {
    const raw = byId("pasteArea").value.trim();
    if (!raw) { showToast("Kotak tempelan masih kosong."); return; }
    const defS38 = byId("inS38").value.trim() || "محمّد ورش عبد الله";
    const defMu  = byId("inMuallim").value.trim() || "محمّد ورش عبد الله الحاج";
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    lines.forEach(line => {
      const cols = line.split("\t").map(c => c.trim());
      if (cols.length >= 4) state.rows.push(normalizeRow({ id: uid(), s38: cols[0], s39: cols[1], s40: cols[2], mu: cols[3], tpl: "auto", checked: false, printed: false }));
      else if (cols.length === 2) state.rows.push(normalizeRow({ id: uid(), s38: defS38, s39: cols[0], s40: cols[1], mu: defMu, tpl: "auto", checked: false, printed: false }));
      else state.rows.push(normalizeRow({ id: uid(), s38: defS38, s39: cols[0], s40: "", mu: defMu, tpl: "auto", checked: false, printed: false }));
    });
    byId("pasteArea").value = "";
    renderAll();
    if (state.gasUrl) syncPush(true);
    closeInputModal();
    showToast(`${lines.length} baris berhasil dimasukkan!`);
  };

  // Worksheet Header Actions
  byId("btnPdf").onclick = () => unduh();
  byId("btnPrintA3").onclick = () => {
    const checked = state.rows.filter(r => r.checked);
    if (!checked.length) { showToast("Pilih minimal 1 santri untuk dicetak."); return; }
    window.print();
    checked.forEach(r => { r.printed = true; });
    renderAll();
  };
  byId("btnExportCsv").onclick = exportCsv;

  // Settings & Calibration Popover (Gear Icon)
  const sp = byId("settingsPopover"), btnSp = byId("btnSettingsPop");
  btnSp.onclick = (e) => {
    e.stopPropagation();
    muMenu.hidden = true;
    const isOpen = !sp.hidden;
    if (isOpen) { sp.hidden = true; btnSp.classList.remove("active"); btnSp.setAttribute("aria-expanded", "false"); }
    else { anchorPopover(sp, btnSp, true); btnSp.classList.add("active"); btnSp.setAttribute("aria-expanded", "true"); }
  };
  byId("btnCloseSettingsPop").onclick = () => { sp.hidden = true; btnSp.classList.remove("active"); };

  document.querySelectorAll('input[name="paperMode"]').forEach(r => {
    r.addEventListener("change", (e) => {
      state.paperMode = e.target.value === "a4" ? "a4" : "a3";
      applyCalibration(); renderAll();
    });
  });
  byId("inHijriYear").addEventListener("input", (e) => { state.hijriYear = e.target.value; applyCalibration(); saveState(); renderPreview(); });
  byId("chkShowDate").addEventListener("change", (e) => { state.showDate = e.target.checked; saveState(); renderPreview(); });
  byId("chkCutLine").addEventListener("change", (e) => { state.cutLine = e.target.checked; applyCalibration(); saveState(); });

  // Calibration D-Pad (Global Printer Shift)
  const nudge = (dx, dy) => {
    state.calX = Math.max(-50, Math.min(50, state.calX + dx));
    state.calY = Math.max(-50, Math.min(50, state.calY + dy));
    applyCalibration(); saveState();
  };
  byId("calUp").onclick = () => nudge(0, -1);
  byId("calDown").onclick = () => nudge(0, 1);
  byId("calLeft").onclick = () => nudge(-1, 0);
  byId("calRight").onclick = () => nudge(1, 0);
  byId("btnScaleDec").onclick = () => { state.fontScale = Math.max(70, state.fontScale - 5); applyCalibration(); saveState(); };
  byId("btnScaleInc").onclick = () => { state.fontScale = Math.min(130, state.fontScale + 5); applyCalibration(); saveState(); };
  byId("btnResetCal").onclick = () => {
    state.fontScale = 100; state.calX = 0; state.calY = 0;
    state.fieldStyle = DEFAULT_FIELD_STYLE();
    applyCalibration(); renderPreview(); saveState();
    showToast("Kalibrasi & ukuran teks direset.");
  };

  // Click outside closes floating popovers
  document.addEventListener("click", (e) => {
    if (!muMenu.hidden && !e.target.closest("#muallimMenu,#btnOpenMuallim")) {
      muMenu.hidden = true; btnMu.classList.remove("active");
    }
    if (!sp.hidden && !e.target.closest("#settingsPopover,#btnSettingsPop")) {
      sp.hidden = true; btnSp.classList.remove("active");
    }
  });

  // Confirm Modal
  byId("modalCancel").onclick = () => { byId("confirmModal").classList.remove("open"); modalCallback = null; };
  byId("modalOk").onclick = () => { byId("confirmModal").classList.remove("open"); if (modalCallback) modalCallback(); modalCallback = null; };
  byId("confirmModal").addEventListener("click", (e) => { if (e.target === byId("confirmModal")) { byId("confirmModal").classList.remove("open"); modalCallback = null; } });

  // Escape closes top modals/popovers
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (byId("inputModal").classList.contains("open")) { closeInputModal(); return; }
    if (!muMenu.hidden) { muMenu.hidden = true; btnMu.classList.remove("active"); }
    if (!sp.hidden) { sp.hidden = true; btnSp.classList.remove("active"); }
    if (byId("confirmModal").classList.contains("open")) { byId("confirmModal").classList.remove("open"); modalCallback = null; }
  });
}

// ===== Zoom Khusus Preview + Hotspot Lingkaran Nomor =====
(() => {
  const stage = byId("previewStage"), viewport = byId("previewViewport");
  const btnOut = byId("btnZoomOut"), btnIn = byId("btnZoomIn"), btnReset = byId("btnZoomReset");
  const BASE_W = 780;
  let zoomPct = 100;
  try { zoomPct = Math.max(50, Math.min(400, Number(localStorage.getItem("buq_preview_zoom")) || 100)); } catch (e) {}

  function applyZoom() {
    if (!stage || !btnReset) return;
    btnReset.textContent = zoomPct + "%";
    stage.style.setProperty("--preview-sheet-w", Math.round(BASE_W * (zoomPct / 100)) + "px");
    try { localStorage.setItem("buq_preview_zoom", String(zoomPct)); } catch (e) {}
  }
  const stepZoom = (dir) => {
    const step = zoomPct >= 140 ? 25 : 10;
    zoomPct = Math.max(50, Math.min(400, zoomPct + dir * step));
    applyZoom();
  };
  btnOut.onclick = () => stepZoom(-1);
  btnIn.onclick = () => stepZoom(1);
  btnReset.onclick = () => { zoomPct = 100; applyZoom(); };
  viewport.addEventListener("wheel", (e) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    stepZoom(e.deltaY < 0 ? 1 : -1);
  }, { passive: false });
  applyZoom();

  // Synced Top Horizontal Scrollbar
  const topBar = byId("hscrollTop"), topInner = byId("hscrollInner");
  let lock = false;
  function syncScrollWidth() {
    topInner.style.width = Math.max(viewport.scrollWidth, viewport.clientWidth) + "px";
    topBar.style.visibility = viewport.scrollWidth > viewport.clientWidth + 2 ? "visible" : "hidden";
    topBar.scrollLeft = viewport.scrollLeft;
  }
  topBar.addEventListener("scroll", () => { if (lock) return; lock = true; viewport.scrollLeft = topBar.scrollLeft; lock = false; });
  viewport.addEventListener("scroll", () => { if (lock) return; lock = true; topBar.scrollLeft = viewport.scrollLeft; lock = false; });
  if (window.ResizeObserver) {
    new ResizeObserver(syncScrollWidth).observe(stage);
    new ResizeObserver(syncScrollWidth).observe(viewport);
  }
  window.addEventListener("resize", syncScrollWidth);
  setTimeout(syncScrollWidth, 120);

  // Field Popover (Per-Kotak di Lingkaran Nomor)
  const pop = byId("fieldPopover"), fpTitle = byId("fpTitle"), fpVal = byId("fpVal");
  const fpDec = byId("fpDec"), fpInc = byId("fpInc"), fpBold = byId("fpBold"), fpWrap = byId("fpWrap"), fpClose = byId("fpClose");
  const NAMES = { s38: "Sanad 38", s39: "Sanad 39", s40: "Sanad 40", mu: "Muallim" };
  let activeFp = null;

  function syncPop() {
    if (!activeFp || !pop) return;
    const fs = state.fieldStyle[activeFp] || { scale: 100, wrap: false, bold: false };
    fpTitle.textContent = NAMES[activeFp] || activeFp;
    fpVal.textContent = fs.scale + "%";
    fpWrap.classList.toggle("active", Boolean(fs.wrap));
    fpBold.classList.toggle("active", Boolean(fs.bold));
  }
  function closePop() { pop.hidden = true; activeFp = null; }
  function openPop(fieldKey, anchorEl) {
    activeFp = fieldKey;
    syncPop();
    pop.hidden = false;
    const r = anchorEl.getBoundingClientRect();
    const pw = pop.offsetWidth || 245, ph = pop.offsetHeight || 82;
    const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
    const top = (r.top - ph - 10 > 8) ? (r.top - ph - 10) : Math.min(window.innerHeight - ph - 8, r.bottom + 10);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }
  document.addEventListener("click", (e) => {
    const hs = e.target.closest(".cert-hotspot");
    if (hs) { e.preventDefault(); e.stopPropagation(); openPop(hs.dataset.fp, hs); return; }
    if (!pop.hidden && !e.target.closest("#fieldPopover")) closePop();
  });
  fpClose.onclick = closePop;
  fpDec.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.scale = Math.max(50, fs.scale - 10);
    syncPop(); renderPreview(); saveState();
  };
  fpInc.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.scale = Math.min(200, fs.scale + 10);
    syncPop(); renderPreview(); saveState();
  };
  fpBold.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.bold = !fs.bold;
    syncPop(); renderPreview(); saveState();
  };
  fpWrap.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.wrap = !fs.wrap;
    syncPop(); syncQuickWrapBtn(); renderPreview(); saveState();
  };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
})();

// ===== Auth & Sync Modal =====
(() => {
  const wrap = byId("syncModal"), kunci = byId("inKunci"), pesan = (t) => { byId("pesan").textContent = t; };
  const setAdmin = (k, admin) => {
    window.kunciSementara = k;
    try { localStorage.setItem("buq_kunci", k); localStorage.setItem("buq_admin", admin ? "1" : ""); } catch (e) {}
    document.body.classList.toggle("admin", admin);
    if (!admin) {
      byId("muallimMenu").hidden = true;
      byId("muallimDock").hidden = true;
      document.body.classList.remove("has-muallim-dock");
      closeSidebar();
    }
  };
  const openModal = () => {
    kunci.value = getKunci();
    pesan("");
    byId("btnVerif").hidden = document.body.classList.contains("admin");
    wrap.classList.add("open");
  };
  byId("btnOpenSync").onclick = openModal;
  byId("btnMasuk").onclick = openModal;
  byId("syncClose").onclick = () => wrap.classList.remove("open");
  wrap.addEventListener("click", (e) => { if (e.target === wrap) wrap.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") wrap.classList.remove("open"); });

  const doLogout = () => { setAdmin("", false); kunci.value = ""; wrap.classList.remove("open"); showToast("Keluar dari Mode Admin."); };
  byId("btnLokal").onclick = () => { setAdmin("", false); wrap.classList.remove("open"); };
  byId("btnModalLogout").onclick = doLogout;
  byId("btnLogoutTop").onclick = doLogout;
  byId("btnSyncPull").onclick = () => syncPull(false);
  byId("btnSyncPush").onclick = () => syncPush(false);

  byId("btnVerif").onclick = async () => {
    const k = kunci.value.trim(), u = state.gasUrl || DEFAULT_GAS_URL;
    if (!k) return pesan("Isi kata sandi dulu.");
    pesan("Memeriksa...");
    try {
      const d = await (await fetch(u + "?key=" + encodeURIComponent(k))).json();
      if (!d.ok) return pesan(d.error === "kunci" ? "Kata sandi salah." : "Server menolak permintaan.");
      setAdmin(k, true); wrap.classList.remove("open"); syncPull(false);
    } catch (e) { pesan("Server tidak bisa dihubungi. Periksa internet."); }
  };
  kunci.addEventListener("keydown", (e) => { if (e.key === "Enter") byId("btnVerif").click(); });

  // Cek status admin awal
  try {
    const isAd = localStorage.getItem("buq_admin") === "1" && Boolean(getKunci());
    document.body.classList.toggle("admin", isAd);
    if (isAd) {
      fetch((state.gasUrl || DEFAULT_GAS_URL) + "?key=" + encodeURIComponent(getKunci()))
        .then(r => r.json()).then(d => {
          if (!d.ok) setAdmin("", false);
        }).catch(() => {});
    }
  } catch (e) {}

  // Blok klik tombol admin untuk tamu
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("admin") && e.target.closest("#btnPdf,#btnPrintA3,#btnExportCsv")) {
      e.stopImmediatePropagation(); e.preventDefault();
      showToast("Masuk admin untuk mencetak atau mengunduh.");
    }
  }, true);
})();

// ===== PWA: Service Worker & Banner Instal 3 Hari =====
(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
  const banner = byId("pwaBanner"), subText = byId("pwaSubText");
  const btnInstall = byId("btnPwaInstall"), btnDismiss = byId("btnPwaDismiss"), btnTop = byId("btnPwaTop");
  if (!banner || !btnInstall || !btnDismiss || !btnTop) return;

  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent || "") && !window.MSStream;
  const KEY_FIRST = "buq_pwa_first_seen", KEY_INSTALLED = "buq_pwa_installed";
  const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

  let firstSeen = 0, markedInstalled = false;
  try {
    markedInstalled = localStorage.getItem(KEY_INSTALLED) === "1";
    firstSeen = Number(localStorage.getItem(KEY_FIRST)) || 0;
    if (!firstSeen) { firstSeen = Date.now(); localStorage.setItem(KEY_FIRST, String(firstSeen)); }
  } catch (e) { firstSeen = Date.now(); }

  const withinThreeDays = (Date.now() - firstSeen) <= THREE_DAYS_MS;
  let deferredPrompt = null;
  const hideAll = () => { banner.hidden = true; btnTop.hidden = true; };

  if (isStandalone() || markedInstalled) { hideAll(); return; }

  btnTop.hidden = false;
  if (isIOS()) {
    subText.textContent = 'iPhone/iPad: ketuk Bagikan (⬆), lalu "Tambah ke Layar Utama".';
    btnInstall.textContent = "Petunjuk";
    if (withinThreeDays) banner.hidden = false;
  } else if (withinThreeDays) {
    banner.hidden = false;
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferredPrompt = e;
    btnInstall.textContent = "Pasang";
    subText.textContent = "Akses cepat & offline-ready langsung dari layar utama.";
    btnTop.hidden = false;
    if (withinThreeDays) banner.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    try { localStorage.setItem(KEY_INSTALLED, "1"); } catch (e) {}
    hideAll();
    showToast("Aplikasi Sanad BUQ berhasil dipasang!");
  });

  const triggerInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (res && res.outcome === "accepted") {
        try { localStorage.setItem(KEY_INSTALLED, "1"); } catch (e) {}
        hideAll();
      }
      return;
    }
    if (isIOS()) {
      banner.hidden = false;
      showToast('Ketuk ikon Bagikan (⬆) di Safari → "Tambah ke Layar Utama".');
      return;
    }
    showToast("Buka menu browser (⋮) lalu pilih 'Instal aplikasi'.");
  };
  btnInstall.onclick = triggerInstall;
  btnTop.onclick = triggerInstall;
  btnDismiss.onclick = () => { banner.hidden = true; };
})();

// ===== Boot =====
loadState();
buildOsk();
applyKbdMode();
applyCalibration();
initEvents();
renderAll();
syncWorksheetBar();
if (state.gasUrl && getKunci()) syncPull(true);
