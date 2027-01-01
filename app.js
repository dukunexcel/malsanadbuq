// Kunci akses disimpan per perangkat, tidak ditulis di dalam repo
function getKunci() { try { return localStorage.getItem("buq_kunci") || ""; } catch (e) { return window.kunciSementara || ""; } }
// G = U+08B4, NY = U+06D1 (data lama yang memakai titik gabungan ikut diperbaiki)
function fixPegon(t) {
  return String(t || "").replace(/[\u0643\u06A9][\u065C\u0323]/g, "\u08B4")
    .replace(/[\u064A\u06CC][\u065C\u06DB\u0323]/g, "\u06D1");
}

    // Original high-res artwork from user's .docm (2400x1600 HQ + Yi Harir arrow patch)
    
    

    // Pre-configured Google Apps Script URL so every device syncs automatically
    const DEFAULT_GAS_URL = "https://script.google.com/macros/s/AKfycbzxFEVkC9oVEwh1F9TPw-AmZrBWhz9631JKKMEQahTvCGqWOlSpOfz1QHc_ouJP49bd/exec";
    const STORAGE_KEY = "buq_sanad_a3_v5_hq";

    const INITIAL_ROWS = [
      { id: "r1", s38: "حرير محمد", s39: "محمد محفوظ حرير", s40: "محمد مجتبى", mu: "محمد محفوظ حرير الحاج", tpl: "auto", checked: false },
      { id: "r2", s38: "حرير محمد", s39: "محمد عبد الله سلام", s40: "محمد حبيب دمياطي", mu: "محمد عبد الله سلام الحاج", tpl: "auto", checked: false },
      { id: "r3", s38: "محمّد ورش عبد الله", s39: "فازا فوزية رحمة اذكرينا بنت ساهوري", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false },
      { id: "r4", s38: "محمّد ورش عبد الله", s39: "نور الفائزة بنت عثمان على", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false },
      { id: "r5", s38: "محمّد ورش عبد الله", s39: "عزم سلسبيلا بنت شعراني", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false },
      { id: "r6", s38: "محمّد ورش عبد الله", s39: "زكيا امرنا رشدا بنت عبد العزيز", s40: "", mu: "محمّد ورش عبد الله الحاج", tpl: "auto", checked: false }
    ];

    const MUALLIM_MAP = {
      mahfudz: { label: "Yi Harir • Santri masuk Kotak 40", s38: "حرير محمد", s39: "محمد محفوظ حرير", mu: "محمد محفوظ حرير الحاج", pos: 40, tpl: "yi" },
      salam:   { label: "Yi Harir • Santri masuk Kotak 40", s38: "حرير محمد", s39: "محمد عبد الله سلام", mu: "محمد عبد الله سلام الحاج", pos: 40, tpl: "yi" },
      nuzul:   { label: "Yi Harir • Santri masuk Kotak 40", s38: "حرير محمد", s39: "نزول السكينة حرير", mu: "نزول السكينة حرير الحاجة", pos: 40, tpl: "yi" },
      mutam:   { label: "Yi Harir • Santri masuk Kotak 40", s38: "حرير محمد", s39: "متمّمة", mu: "متمّمة الحاجة", pos: 40, tpl: "yi" },
      warosy:  { label: "Mbah Wo • Santri masuk Kotak 39", s38: "محمّد ورش عبد الله", s39: "", mu: "محمّد ورش عبد الله الحاج", pos: 39, tpl: "wo" },
      nafis:   { label: "Mbah Wo • Santri masuk Kotak 39", s38: "نفيس العين", s39: "", mu: "نفيس العين الحاجة", pos: 39, tpl: "wo" },
      zaafah:  { label: "Mbah Wo • Santri masuk Kotak 39", s38: "زعافة", s39: "", mu: "زعافة الحاجة", pos: 39, tpl: "wo" },
      halimah: { label: "Mbah Wo • Santri masuk Kotak 39", s38: "حليمة", s39: "", mu: "حليمة الحاجة", pos: 39, tpl: "wo" },
      zainuri: { label: "Mbah Wo • Santri masuk Kotak 39", s38: "عبد الله زينوري", s39: "", mu: "عبد الله زينوري الحاج", pos: 39, tpl: "wo" }
    };
    function findMuallimKey(mu) {
      const m = normalizeMuallim(mu);
      for (const [k, v] of Object.entries(MUALLIM_MAP)) {
        if (v.mu === m) return k;
      }
      return "custom";
    }
    function syncSimpleToAdvanced() {
      const key = document.getElementById("inMuallimSelect").value;
      const nama = document.getElementById("inSantriSimple").value.trim();
      const infoBar = document.getElementById("muallimInfoBar");
      const adv = document.getElementById("advDetails");
      if (key === "custom") {
        infoBar.textContent = "Mode manual aktif — silakan isi kolom pada Mode lanjutan di bawah.";
        adv.open = true;
        return;
      }
      if (!key) {
        infoBar.textContent = "Pilih salah satu muallim di atas untuk mulai mengisi data santri.";
        return;
      }
      const cfg = MUALLIM_MAP[key];
      if (!cfg) return;
      infoBar.textContent = `Otomatis: ${cfg.label} • Sanad 38: ${cfg.s38}` + (cfg.s39 ? ` • Sanad 39: ${cfg.s39}` : "");
      document.getElementById("inS38").value = cfg.s38;
      document.getElementById("inMuallim").value = cfg.mu;
      document.getElementById("inTemplate").value = cfg.tpl;
      if (cfg.pos === 40) {
        document.getElementById("inS39").value = cfg.s39;
        document.getElementById("inS40").value = nama;
      } else {
        document.getElementById("inS39").value = nama;
        document.getElementById("inS40").value = "";
      }
    }

    const KEYS_PEGON = [
      { v: "\u0686", l: "C" }, { v: "\u06A0", l: "NG" }, { v: "\u06A4", l: "P" },
      { v: "\u06D1", l: "NY" }, { v: "\u08B4", l: "G" }
    ];
    const KEYS_HARAKAT = [
      { v: "\u064E", d: "بَ", l: "a" }, { v: "\u0650", d: "بِ", l: "i" }, { v: "\u064F", d: "بُ", l: "u" },
      { v: "\u0652", d: "بْ", l: "sukun" }, { v: "\u0651", d: "بّ", l: "syad" }, { v: "\u064B", d: "بً", l: "an" },
      { v: "\u064D", d: "بٍ", l: "in" }, { v: "\u064C", d: "بٌ", l: "un" }, { v: "\u0653", d: "بٓ", l: "pepet" },
      { v: "\u0670", d: "بٰ", l: "khnjr" }, { v: "ـ", d: "ـ", l: "tatwil" }, { v: "،", d: "،", l: "koma" }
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

    // Unicode-safe Arabic title normalization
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
      r = { ...r, s38: fixPegon(r.s38), s39: fixPegon(r.s39), s40: fixPegon(r.s40), mu: fixPegon(r.mu) };
      const hasS40 = Boolean((r.s40 || "").trim());
      return {
        ...r,
        s38: normalizeSanad38(r.s38),
        s39: normalizeSanad39(r.s39, hasS40),
        s40: stripTitles(r.s40),
        mu: normalizeMuallim(r.mu)
      };
    }
    function resolveTemplate(row) {
      if (row.tpl === "yi") return "yi";
      if (row.tpl === "wo") return "wo";
      const s = (row.s38 || "") + " " + (row.s39 || "") + " " + (row.mu || "");
      return s.includes("حرير") ? "yi" : "wo";
    }

    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove("show"), 2800);
    }
    function setSyncStatus(kind, msg) {
      const dot = document.getElementById("syncDot");
      dot.className = "sync-dot" + (kind ? " " + kind : "");
      document.getElementById("syncLabel").textContent = msg;
    }
    function openConfirm(title, desc, cb) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalDesc").textContent = desc;
      modalCallback = cb;
      document.getElementById("confirmModal").classList.add("open");
    }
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
          state.rows = (Array.isArray(p.rows) && p.rows.length > 0) ? p.rows : INITIAL_ROWS.map(r => ({ ...r }));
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
              if (s) defFs[k] = { scale: Math.max(50, Math.min(200, Number(s.scale) || defFs[k].scale)), wrap: Boolean(s.wrap), bold: Boolean(s.bold) };
            });
          }
          state.fieldStyle = defFs;
          return;
        }
      } catch (e) {}
      state.rows = INITIAL_ROWS.map(r => ({ ...r }));
      state.gasUrl = DEFAULT_GAS_URL;
    }

    // Cloud Sync (Google Apps Script)
    async function syncPull(silent) {
      const url = (state.gasUrl || "").trim();
      if (!url) { if (!silent) showToast("Isi URL Google Apps Script dulu."); return; }
      if (!getKunci()) { setSyncStatus("", "Mode tamu"); if (!silent) showToast("Isi kunci akses dulu."); return; }
      setSyncStatus("busy", "Menarik data dari Google Sheet...");
      try {
        const res = await fetch(url + (url.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(getKunci()), { method: "GET" });
        const data = await res.json();
        if (data && data.error === "kunci") { setSyncStatus("err", "Kunci akses salah"); if (!silent) showToast("Kunci akses salah."); return; }
        if (data && data.ok && Array.isArray(data.rows)) {
          if (data.rows.length > 0 || !silent) {
            state.rows = data.rows.map(r => normalizeRow(r));
            renderAll();
          }
          setSyncStatus("ok", `Tersinkron (${data.rows.length} baris dari Sheet)`);
          if (!silent) showToast(`Berhasil menarik ${data.rows.length} data dari Google Sheet!`);
        } else {
          setSyncStatus("err", "Respon Sheet tidak valid");
          if (!silent) showToast("Gagal membaca data dari Sheet.");
        }
      } catch (err) {
        setSyncStatus("", "Mode lokal (offline / preview)");
        if (!silent) showToast("Tidak dapat menghubungi Google Sheet.");
      }
    }
    async function syncPush(silent) {
      const url = (state.gasUrl || "").trim();
      if (!url) { if (!silent) showToast("Isi URL Google Apps Script dulu."); return; }
      if (!getKunci()) { setSyncStatus("", "Mode tamu"); if (!silent) showToast("Isi kunci akses dulu."); return; }
      setSyncStatus("busy", "Menyimpan ke Google Sheet...");
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "saveAll", rows: state.rows, key: getKunci() })
        });
        const data = await res.json();
        if (data && data.error === "kunci") { setSyncStatus("err", "Kunci akses salah"); if (!silent) showToast("Kunci akses salah."); return; }
        if (data && data.ok) {
          setSyncStatus("ok", `Tersimpan di Sheet (${data.saved} baris)`);
          if (!silent) showToast(`Berhasil menyimpan ${data.saved} baris ke Google Sheet!`);
        } else {
          setSyncStatus("err", "Gagal simpan ke Sheet");
          if (!silent) showToast("Gagal menyimpan ke Sheet.");
        }
      } catch (err) {
        setSyncStatus("err", "Gagal terhubung ke Sheet");
        if (!silent) showToast("Tidak dapat menyimpan ke Google Sheet.");
      }
    }

    function applyCalibration() {
      const root = document.documentElement.style;
      root.setProperty("--cert-font-scale", (state.fontScale / 100).toFixed(2));
      root.setProperty("--cal-x", (state.calX * 0.1).toFixed(2) + "%");
      root.setProperty("--cal-y", (state.calY * 0.1).toFixed(2) + "%");
      root.setProperty("--cut-display", state.cutLine ? "block" : "none");
      document.getElementById("lblFontScale").textContent = state.fontScale + "%";
      document.getElementById("lblCalX").textContent = (state.calX * 0.1).toFixed(1) + "%";
      document.getElementById("lblCalY").textContent = (state.calY * 0.1).toFixed(1) + "%";
      document.getElementById("rngFontScale").value = state.fontScale;
      document.getElementById("rngCalX").value = state.calX;
      document.getElementById("rngCalY").value = state.calY;
      document.getElementById("chkCutLine").checked = state.cutLine;
      document.getElementById("inHijriYear").value = state.hijriYear;
      document.getElementById("chkShowDate").checked = state.showDate;
      document.getElementById("hijriPreview").textContent = state.hijriYear.trim()
        ? `٢٥ جمادى الأولى ${toArabicDigits(state.hijriYear.trim())} هـ` : "-";
      document.getElementById("inGasUrl").value = state.gasUrl === DEFAULT_GAS_URL ? "" : state.gasUrl;

      // Sinkronkan mode kertas A3 / A4
      const isA4 = state.paperMode === "a4";
      document.querySelectorAll('input[name="paperMode"]').forEach(r => r.checked = r.value === state.paperMode);
      const pgStyle = document.getElementById("pageSizeStyle");
      if (pgStyle) pgStyle.textContent = isA4 ? "@page { size: A4 landscape; margin: 0; }" : "@page { size: 330mm 483mm; margin: 0; }";
      const cutRow = document.getElementById("cutLineRow");
      if (cutRow) cutRow.style.display = isA4 ? "none" : "flex";
      const pdfLabel = isA4 ? "Unduh PDF A4" : "Unduh PDF A3+";
      const btnPdf = document.getElementById("btnPdf");
      if (btnPdf) btnPdf.textContent = pdfLabel;
      const btnPdfPanel = document.getElementById("btnPdfPanel");
      if (btnPdfPanel) btnPdfPanel.textContent = pdfLabel;
      const lblStatSheets = document.getElementById("lblStatSheets");
      if (lblStatSheets) lblStatSheets.textContent = isA4 ? "Lembar A4" : "Lembar A3+";
      const tip = document.getElementById("printTipText");
      if (tip) {
        tip.innerHTML = isA4
          ? '<strong>Cara Simpan PDF A4:</strong> Klik <em>Cetak / Unduh PDF A4</em> → <strong>Save as PDF</strong> → Kertas <strong>A4 Landscape</strong> → Margins <strong>None</strong> → centang <strong>Background graphics</strong>.'
          : '<strong>Cara Simpan PDF A3+:</strong> Kertas <strong>330 × 483 mm</strong> (isi 2 × 297×198 mm ukuran A4, jeda tengah <strong>3 mm</strong>) → Margins <strong>None</strong> → centang <strong>Background graphics</strong>.';
      }
      const setMeta = document.getElementById("accSetelanMeta");
      if (setMeta) setMeta.textContent = `${isA4 ? "A4" : "A3+"} • ${state.hijriYear.trim() || "—"} H`;

      // Sinkronkan kontrol A- / A+ / Wrap per kotak
      ["s38", "s39", "s40", "mu"].forEach(k => {
        const fs = (state.fieldStyle && state.fieldStyle[k]) || { scale: 100, wrap: false, bold: false };
        const valEl = document.getElementById("fcVal-" + k);
        if (valEl) valEl.textContent = fs.scale + "%";
        const wrapBtn = document.querySelector(`.fc-row[data-field="${k}"] .fc-wrap`);
        if (wrapBtn) wrapBtn.classList.toggle("active", Boolean(fs.wrap));
        const boldBtn = document.querySelector(`.fc-row[data-field="${k}"] .fc-bold`);
        if (boldBtn) boldBtn.classList.toggle("active", Boolean(fs.bold));
      });
    }

    function fitSizeAttr(text, fieldKey) {
      const baseCqw = FIELD_BASE_CQW[fieldKey] || 1.55;
      const fs = (state.fieldStyle && state.fieldStyle[fieldKey]) || { scale: 100, wrap: false };
      const len = (text || "").trim().length;
      const autoThreshold = fs.wrap ? 44 : 24;
      const autoScale = Math.min(1, autoThreshold / (len || 1));
      const finalCqw = baseCqw * autoScale * (fs.scale / 100);
      return `style="font-size: calc(${finalCqw.toFixed(2)}cqw * var(--cert-font-scale));"`;
    }

    function wrapCls(fieldKey) {
      const fs = (state.fieldStyle && state.fieldStyle[fieldKey]);
      return ((fs && fs.wrap) ? " is-wrap" : "") + ((fs && fs.bold) ? " is-bold" : "");
    }

    function formatFieldText(text, fieldKey) {
      const esc = escapeHtml(text || "");
      const fs = state.fieldStyle && state.fieldStyle[fieldKey];
      if (!fs || !fs.wrap) return esc;
      // Potong otomatis sebelum بن / بنت / ابن agar nasab turun rapi ke baris 2
      return esc.replace(/\s+(?=(?:بِنْتُ?|بِنْ|بنت|بن|إبن|ابن)(?:\s|$))/, "<br>");
    }

    // Gelar di kotak Sanad: كياهي (putra) atau ياهي (putri), tanpa الحاج
    function beriGelar(nama) {
      if (!nama) return "";
      const bersih = nama.trim().replace(/^(?:كياهي|كياھي|يٜاهي|ياهي)\s+/, "");
      const putri = /نزول|متم|نفيس|زعافة|حليمة/.test(bersih.replace(/[\u064B-\u0652]/g, ""));
      return (putri ? "ياهي " : "كياهي ") + bersih;
    }

    function pgCls(t) {
      return (t && t.includes("\u08B4")) ? " pg" : "";
    }

    function buildCertHtml(r) {
      const tpl = resolveTemplate(r);
      const cls = tpl === "yi" ? "cert is-yi" : "cert";
      const s38 = beriGelar(r.s38);
      const s39 = r.s40 ? beriGelar(r.s39) : r.s39 || ""; // tanpa s40, kotak 39 berisi santri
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
          <button type="button" class="cert-hotspot hs-s38 no-print" data-fp="s38" title="Atur ukuran & wrap Sanad 38" aria-label="Atur Sanad 38"></button>
          <button type="button" class="cert-hotspot hs-s39 no-print" data-fp="s39" title="Atur ukuran & wrap Sanad 39" aria-label="Atur Sanad 39"></button>
          <button type="button" class="cert-hotspot hs-s40 no-print" data-fp="s40" title="Atur ukuran & wrap Sanad 40" aria-label="Atur Sanad 40"></button>
          <button type="button" class="cert-hotspot hs-mu no-print" data-fp="mu" title="Atur ukuran & wrap Muallim" aria-label="Atur Muallim"></button>
        </div>
      `;
    }

    function renderList() {
      const q = document.getElementById("searchBox").value.trim().toLowerCase();
      const fj = document.getElementById("filterJalur").value;
      const listEl = document.getElementById("santriList");
      const selectedAll = state.rows.filter(r => r.checked);
      const isA4 = state.paperMode === "a4";
      const sheetCount = isA4 ? selectedAll.length : Math.ceil(selectedAll.length / 2);
      const paperLabel = isA4 ? "lembar A4" : "lembar A3+";
      const badgeTxt = `${selectedAll.length} sertifikat • ${sheetCount} ${paperLabel}`;

      document.getElementById("statTotal").textContent = state.rows.length;
      document.getElementById("statSelected").textContent = selectedAll.length;
      document.getElementById("statSheets").textContent = sheetCount;
      document.getElementById("previewBadge").textContent = badgeTxt;
      const sumBox = document.getElementById("previewSummaryBox");
      if (sumBox) sumBox.textContent = badgeTxt;
      const accInputEl = document.getElementById("accInput");
      const accInputCount = document.getElementById("accInputCount");
      if (accInputCount) {
        accInputCount.textContent = (accInputEl && accInputEl.classList.contains("is-locked"))
          ? "🔒 Pilih muallim dulu"
          : `${state.rows.length} data`;
      }
      const accPreviewMeta = document.getElementById("accPreviewMeta");
      if (accPreviewMeta) accPreviewMeta.textContent = `${selectedAll.length} terpilih`;

      const filtered = state.rows
        .map((r, idx) => ({ r, no: idx + 1 }))
        .filter(({ r }) => {
          const tpl = resolveTemplate(r);
          if (fj !== "all" && tpl !== fj) return false;
          if (q && !`${r.s38} ${r.s39} ${r.s40} ${r.mu}`.toLowerCase().includes(q)) return false;
          return true;
        })
        .reverse();
      if (filtered.length === 0) {
        listEl.innerHTML = `<div style="text-align:center;color:var(--muted);padding:16px;font-size:12px;">Tidak ada data yang cocok.</div>`;
        return;
      }
      listEl.innerHTML = filtered.map(({ r, no }) => {
        const tpl = resolveTemplate(r);
        const isPos40 = Boolean((r.s40 || "").trim());
        const mainName = isPos40 ? r.s40 : r.s39;
        return `
          <div class="santri-item ${r.checked ? "" : "unchecked"}" data-id="${escapeHtml(r.id)}">
            <input type="checkbox" class="row-chk" ${r.checked ? "checked" : ""} title="Ikut dicetak" />
            <div class="santri-main">
              <div class="santri-title${pgCls(mainName)}">${escapeHtml(mainName || "(tanpa nama)")}</div>
              <div class="santri-meta">
                <span class="badge" style="background:var(--forest);color:#fff;">#${no}</span>
                <span class="badge ${tpl === "yi" ? "badge-yi" : "badge-wo"}">${tpl === "yi" ? "Yi Harir" : "Mbah Wo"}</span>
                <span class="badge badge-pos">Pos ${isPos40 ? "40" : "39"}</span>
                <span>${escapeHtml(r.mu || "-")}</span>
              </div>
            </div>
            <div class="item-btns">
              <button type="button" class="btn-primary btn-xs row-dl" title="Unduh PDF nama ini">⬇</button>
              <button type="button" class="btn-light btn-xs row-edit" title="Edit data">✏️</button>
              <button type="button" class="btn-danger btn-xs row-del" title="Hapus">🗑</button>
            </div>
          </div>
        `;
      }).join("");
    }

    function renderPreview() {
      const stage = document.getElementById("previewStage");
      const mSlot = document.getElementById("mobilePreviewSlot");
      const toPrint = state.rows.filter(r => r.checked);
      if (toPrint.length === 0) {
        const emptyHtml = `<div class="card" style="padding:28px 18px;text-align:center;color:var(--muted);width:100%;max-width:720px;">Belum ada santri yang dicentang. Centang nama di <strong>Daftar Siap Cetak</strong> atau klik <strong>Pilih Semua</strong>.</div>`;
        stage.innerHTML = emptyHtml;
        if (mSlot) mSlot.innerHTML = "";
        return;
      }
      const isA4 = state.paperMode === "a4";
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
              <div class="a3-sheet-label">Lembar A3+ #${Math.floor(i / 2) + 1} (330 × 483 mm • 2× 297×198 mm, jeda 3 mm)</div>
              ${buildCertHtml(topItem)}
              <div class="cut-line"></div>
              ${botItem ? buildCertHtml(botItem) : `<div class="cert-empty-slot">Slot bawah kosong (jumlah santri ganjil)</div>`}
            </div>
          `);
        }
      }
      const html = sheets.join("");
      stage.innerHTML = html;
      if (mSlot) mSlot.innerHTML = window.innerWidth < 768 ? html : "";
    }

    function renderAll() {
      renderList();
      renderPreview();
      saveState();
    }

    function setOskTarget(el) {
      if (!el) return;
      document.querySelectorAll(".active-osk-target").forEach(x => x.classList.remove("active-osk-target"));
      activeOskEl = el;
      el.classList.add("active-osk-target");
      document.getElementById("oskTargetName").textContent = el.dataset.oskLabel || "Input";
    }
    function insertAtCursor(str) {
      if (!activeOskEl) setOskTarget(document.getElementById("inSantriSimple"));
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
      document.getElementById("oskPegon").innerHTML = KEYS_PEGON.map(k =>
        `<button type="button" class="osk-key pegon" data-val="${escapeHtml(k.v)}">${escapeHtml(k.v)}<span class="sub">${escapeHtml(k.l)}</span></button>`
      ).join("");
      document.getElementById("oskHarakat").innerHTML = KEYS_HARAKAT.map(k =>
        `<button type="button" class="osk-key harakat" data-val="${escapeHtml(k.v)}">${escapeHtml(k.d)}<span class="sub">${escapeHtml(k.l)}</span></button>`
      ).join("");
      document.getElementById("oskHijaiyah").innerHTML = KEYS_HIJAIYAH.map(ch =>
        `<button type="button" class="osk-key" data-val="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`
      ).join("");
      document.getElementById("oskDigits").innerHTML = KEYS_DIGITS.map(ch =>
        `<button type="button" class="osk-key" data-val="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`
      ).join("");
      document.getElementById("oskWrap").addEventListener("click", (e) => {
        const keyBtn = e.target.closest(".osk-key");
        if (keyBtn && keyBtn.dataset.val !== undefined) insertAtCursor(keyBtn.dataset.val);
      });


    }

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
        newRows.push(normalizeRow({ id: uid(), s38, s39, s40, mu, tpl: "auto", checked: false }));
      }
      if (newRows.length === 0) { showToast("Tidak ditemukan baris data valid."); return; }
      const mode = document.querySelector('input[name="importMode"]:checked').value;
      state.rows = mode === "replace" ? newRows : state.rows.concat(newRows);
      renderAll();
      if (state.gasUrl) syncPush(true);
      showToast(`Berhasil memuat ${newRows.length} data santri (gelar sudah dirapikan)!`);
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

    function clearForm() {
      state.editingId = null;
      document.getElementById("inSantriSimple").value = "";
      if (document.getElementById("inMuallimSelect").value === "custom") {
        document.getElementById("inS38").value = "";
        document.getElementById("inS39").value = "";
        document.getElementById("inS40").value = "";
        document.getElementById("inMuallim").value = "";
        document.getElementById("inTemplate").value = "auto";
      } else {
        syncSimpleToAdvanced();
      }
      document.getElementById("btnAddOrSave").textContent = "➕ Tambahkan ke Daftar";
      document.getElementById("btnCancelEdit").style.display = "none";
      setOskTarget(document.getElementById("inSantriSimple"));
    }

    function initEvents() {
      document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
          document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
        });
      });

      ["inSantriSimple", "inS38", "inS39", "inS40", "inMuallim"].forEach(id => {
        document.getElementById(id).addEventListener("focus", (e) => setOskTarget(e.currentTarget));
      });
      document.getElementById("inMuallimSelect").addEventListener("change", syncSimpleToAdvanced);
      document.getElementById("inSantriSimple").addEventListener("input", syncSimpleToAdvanced);
      setOskTarget(document.getElementById("inSantriSimple"));
      syncSimpleToAdvanced();

      document.getElementById("btnToggleOsk").addEventListener("click", (e) => {
        const wrap = document.getElementById("oskWrap");
        const hidden = wrap.style.display === "none";
        wrap.style.display = hidden ? "block" : "none";
        e.currentTarget.textContent = hidden ? "⌨️ Sembunyikan OSK" : "⌨️ Tampilkan OSK";
      });
      document.getElementById("oskBackspace").addEventListener("click", backspaceAtCursor);
      document.getElementById("oskSpace").addEventListener("click", () => insertAtCursor(" "));
      document.getElementById("oskClearField").addEventListener("click", () => { if (activeOskEl) { activeOskEl.value = ""; activeOskEl.focus(); } });
      let bintiToggle = true;
      document.getElementById("oskFlipBtn").addEventListener("click", () => { insertAtCursor(bintiToggle ? " بنت " : " بن "); bintiToggle = !bintiToggle; });

      document.getElementById("btnAddOrSave").addEventListener("click", () => {
        if (document.getElementById("inMuallimSelect").value !== "custom") {
          syncSimpleToAdvanced();
        }
        const s38 = document.getElementById("inS38").value.trim();
        const s39 = document.getElementById("inS39").value.trim();
        const s40 = document.getElementById("inS40").value.trim();
        const mu  = document.getElementById("inMuallim").value.trim();
        const tpl = document.getElementById("inTemplate").value;
        const namaCheck = document.getElementById("inSantriSimple").value.trim();
        if (document.getElementById("inMuallimSelect").value !== "custom" && !namaCheck) {
          showToast("Ketik nama santri terlebih dahulu.");
          document.getElementById("inSantriSimple").focus();
          return;
        }
        if (!s38 && !s39 && !s40) { showToast("Isi minimal Nama Santri."); return; }
        if (state.editingId) {
          const item = state.rows.find(x => x.id === state.editingId);
          if (item) {
            Object.assign(item, normalizeRow({ ...item, s38, s39, s40, mu, tpl }));
            showToast("Perubahan berhasil disimpan.");
          }
          clearForm();
        } else {
          state.rows.push(normalizeRow({ id: uid(), s38, s39, s40, mu, tpl, checked: false }));
          document.getElementById("inSantriSimple").value = "";
          syncSimpleToAdvanced();
          if (window.innerWidth >= 768) document.getElementById("inSantriSimple").focus();
          showToast("Santri ditambahkan! Muallim tetap terpilih untuk entri cepat.");
        }
        renderAll();
        if (state.gasUrl) syncPush(true);
      });
      document.getElementById("btnCancelEdit").addEventListener("click", clearForm);
      document.getElementById("btnClearForm").addEventListener("click", clearForm);

      const dz = document.getElementById("dropzone");
      const fileInput = document.getElementById("fileExcel");
      dz.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", (e) => { parseExcelFile(e.target.files[0]); fileInput.value = ""; });
      dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("dragover"); });
      dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
      dz.addEventListener("drop", (e) => { e.preventDefault(); dz.classList.remove("dragover"); parseExcelFile(e.dataTransfer.files[0]); });

      document.getElementById("btnImportPaste").addEventListener("click", () => {
        const raw = document.getElementById("pasteArea").value.trim();
        if (!raw) { showToast("Kotak tempelan masih kosong."); return; }
        const defS38 = document.getElementById("inS38").value.trim() || "محمّد ورش عبد الله";
        const defMu  = document.getElementById("inMuallim").value.trim() || "محمّد ورش عبد الله الحاج";
        const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        lines.forEach(line => {
          const cols = line.split("\t").map(c => c.trim());
          if (cols.length >= 4) state.rows.push(normalizeRow({ id: uid(), s38: cols[0], s39: cols[1], s40: cols[2], mu: cols[3], tpl: "auto", checked: false }));
          else if (cols.length === 2) state.rows.push(normalizeRow({ id: uid(), s38: defS38, s39: cols[0], s40: cols[1], mu: defMu, tpl: "auto", checked: false }));
          else state.rows.push(normalizeRow({ id: uid(), s38: defS38, s39: cols[0], s40: "", mu: defMu, tpl: "auto", checked: false }));
        });
        document.getElementById("pasteArea").value = "";
        renderAll();
        if (state.gasUrl) syncPush(true);
        showToast(`${lines.length} baris berhasil dimasukkan!`);
      });

      document.getElementById("santriList").addEventListener("click", (e) => {
        const rowEl = e.target.closest(".santri-item");
        if (!rowEl) return;
        const id = rowEl.dataset.id;
        const item = state.rows.find(x => x.id === id);
        if (!item) return;
        if (e.target.classList.contains("row-chk")) {
          item.checked = e.target.checked;
          renderAll();
        } else if (e.target.classList.contains("row-edit")) {
          state.editingId = id;
          const mKey = findMuallimKey(item.mu);
          document.getElementById("inMuallimSelect").value = mKey;
          const isPos40 = Boolean((item.s40 || "").trim());
          document.getElementById("inSantriSimple").value = isPos40 ? item.s40 : item.s39;
          document.getElementById("inS38").value = item.s38;
          document.getElementById("inS39").value = item.s39;
          document.getElementById("inS40").value = item.s40;
          document.getElementById("inMuallim").value = item.mu;
          document.getElementById("inTemplate").value = item.tpl || "auto";
          syncSimpleToAdvanced();
          document.getElementById("btnAddOrSave").textContent = "💾 Simpan Edit";
          document.getElementById("btnCancelEdit").style.display = "inline-flex";
          document.querySelector('.tab-btn[data-tab="manual"]').click();
          setOskTarget(document.getElementById("inSantriSimple"));
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (e.target.classList.contains("row-del")) {
          state.rows = state.rows.filter(x => x.id !== id);
          if (state.editingId === id) clearForm();
          renderAll();
          if (state.gasUrl) syncPush(true);
          showToast("Baris dihapus.");
        }
      });

      document.getElementById("searchBox").addEventListener("input", renderList);
      document.getElementById("filterJalur").addEventListener("change", renderList);
      document.getElementById("btnNormalizeAll").addEventListener("click", () => {
        state.rows = state.rows.map(r => normalizeRow(r));
        renderAll();
        if (state.gasUrl) syncPush(true);
        showToast("Semua gelar di kotak sanad dihapus & gelar legalisator diseragamkan.");
      });
      document.getElementById("btnCheckAll").addEventListener("click", () => {
        const allChecked = state.rows.every(r => r.checked);
        state.rows.forEach(r => { r.checked = !allChecked; });
        renderAll();
      });
      document.getElementById("btnClearAll").addEventListener("click", () => {
        if (state.rows.length === 0) return;
        openConfirm("Hapus Semua Data?", "Semua baris di daftar saat ini akan dikosongkan.", () => {
          state.rows = []; clearForm(); renderAll();
          if (state.gasUrl) syncPush(true);
          showToast("Daftar dikosongkan.");
        });
      });

      document.getElementById("btnPrintA3").addEventListener("click", () => {
        if (state.rows.filter(r => r.checked).length === 0) { showToast("Pilih minimal 1 santri untuk dicetak."); return; }
        window.print();
      });
      document.getElementById("btnExportCsv").addEventListener("click", exportCsv);

      document.getElementById("inHijriYear").addEventListener("input", (e) => { state.hijriYear = e.target.value; applyCalibration(); saveState(); renderPreview(); });
      document.getElementById("chkShowDate").addEventListener("change", (e) => { state.showDate = e.target.checked; saveState(); renderPreview(); });
      document.getElementById("chkCutLine").addEventListener("change", (e) => { state.cutLine = e.target.checked; applyCalibration(); saveState(); });
      document.getElementById("rngFontScale").addEventListener("input", (e) => { state.fontScale = Number(e.target.value); applyCalibration(); saveState(); });
      document.getElementById("rngCalX").addEventListener("input", (e) => { state.calX = Number(e.target.value); applyCalibration(); saveState(); });
      document.getElementById("rngCalY").addEventListener("input", (e) => { state.calY = Number(e.target.value); applyCalibration(); saveState(); });
      document.querySelectorAll('input[name="paperMode"]').forEach(r => {
        r.addEventListener("change", (e) => {
          state.paperMode = e.target.value === "a4" ? "a4" : "a3";
          applyCalibration(); renderAll();
          showToast(state.paperMode === "a4" ? "Mode cetak: A4 tunggal." : "Mode cetak: A3 isi 2.");
        });
      });

      document.getElementById("fieldControlsGrid").addEventListener("click", (e) => {
        const row = e.target.closest(".fc-row");
        if (!row) return;
        const k = row.dataset.field;
        const fs = state.fieldStyle[k] || (state.fieldStyle[k] = { scale: 100, wrap: false });
        if (e.target.closest(".fc-dec")) fs.scale = Math.max(50, fs.scale - 10);
        else if (e.target.closest(".fc-inc")) fs.scale = Math.min(200, fs.scale + 10);
        else if (e.target.closest(".fc-bold")) fs.bold = !fs.bold;
        else if (e.target.closest(".fc-wrap")) fs.wrap = !fs.wrap;
        else return;
        applyCalibration(); renderPreview(); saveState();
      });

      const btnPrintPanel = document.getElementById("btnPrintPanel");
      if (btnPrintPanel) btnPrintPanel.addEventListener("click", () => document.getElementById("btnPrintA3").click());
      const btnCsvPanel = document.getElementById("btnCsvPanel");
      if (btnCsvPanel) btnCsvPanel.addEventListener("click", () => document.getElementById("btnExportCsv").click());
      window.addEventListener("resize", () => { if (state.rows.some(r => r.checked)) renderPreview(); });

      document.getElementById("btnResetCal").addEventListener("click", () => {
        state.fontScale = 100; state.calX = 0; state.calY = 0;
        state.fieldStyle = DEFAULT_FIELD_STYLE();
        applyCalibration(); renderPreview(); saveState();
        showToast("Kalibrasi & ukuran teks direset.");
      });

      document.getElementById("btnOpenSync").addEventListener("click", () => {
        document.getElementById("inGasUrl").value = state.gasUrl === DEFAULT_GAS_URL ? "" : state.gasUrl;
        document.getElementById("syncModal").classList.add("open");
      });
      document.getElementById("syncClose").addEventListener("click", () => document.getElementById("syncModal").classList.remove("open"));
      document.getElementById("btnSyncSaveUrl").addEventListener("click", () => {
        state.gasUrl = document.getElementById("inGasUrl").value.trim() || DEFAULT_GAS_URL;
        saveState(); applyCalibration();
        showToast("URL sinkronisasi disimpan!");
      });
      document.getElementById("btnSyncPull").addEventListener("click", () => {
        state.gasUrl = document.getElementById("inGasUrl").value.trim() || DEFAULT_GAS_URL;
        saveState(); syncPull(false);
      });
      document.getElementById("btnSyncPush").addEventListener("click", () => {
        state.gasUrl = document.getElementById("inGasUrl").value.trim() || DEFAULT_GAS_URL;
        saveState(); syncPush(false);
      });

      document.getElementById("modalCancel").addEventListener("click", () => { document.getElementById("confirmModal").classList.remove("open"); modalCallback = null; });
      document.getElementById("modalOk").addEventListener("click", () => { document.getElementById("confirmModal").classList.remove("open"); if (modalCallback) modalCallback(); modalCallback = null; });
    }

    loadState();
    buildOsk();
    applyCalibration();
    initEvents();
    renderAll();
    if (state.gasUrl) syncPull(true);
  


// ===== Tampilan, alur muallim, OSK, dan unduh PDF =====
(() => {
  const $ = (s) => document.querySelector(s);
  const sel = $("#inMuallimSelect"), nama = $("#inSantriSimple"), tab = $("#tab-manual");
  const panel = $(".panel-stack"), osk = $("#oskWrap"), picker = $("#picker"), chosen = $("#chosen");

  const accMuallim = $("#accMuallim"), accInput = $("#accInput"), accSetelan = $("#accSetelan");
  const muallimMeta = $("#accMuallimMeta"), inputCount = $("#accInputCount");
  let muallimSelected = false;

  function unlockInput() {
    muallimSelected = true;
    accInput.classList.remove("is-locked");
    if (inputCount) inputCount.textContent = `${state.rows.length} data`;
  }

  function setView(v) {
    closeOsk();
    if (v === "muallim") { accMuallim.open = true; return; }
    if (v === "setelan" || v === "preview") { accSetelan.open = true; return; }
    if (!muallimSelected) {
      accMuallim.open = true;
      accInput.open = false;
      return;
    }
    accInput.open = true;
  }

  // Kunci Akordion 2 sampai muallim dipilih
  accInput.querySelector("summary").addEventListener("click", (e) => {
    if (!muallimSelected) {
      e.preventDefault();
      accMuallim.open = true;
      showToast("Pilih muallim terlebih dahulu di langkah 1.");
    }
  });

  // Langkah 1: pilih muallim -> buka Langkah 2 (Input & Daftar).
  picker.innerHTML = [...sel.options].filter(o => o.value).map(o => {
    const m = o.text.match(/^(.*?)\s*\((.*)\)$/);
    return `<button type="button" data-k="${o.value}">` + (m ? `<small>${m[2]}</small><b>${m[1]}</b>` : o.text) + "</button>";
  }).join("");
  function choose(k, focusInput = true) {
    if (!k) {
      muallimSelected = false;
      sel.value = "";
      if (muallimMeta) muallimMeta.textContent = "Belum dipilih";
      accInput.classList.add("is-locked");
      accInput.open = false;
      accMuallim.open = true;
      if (inputCount) inputCount.textContent = "🔒 Pilih muallim dulu";
      return;
    }
    if (![...sel.options].some(o => o.value === k)) return;
    sel.value = k; syncSimpleToAdvanced();
    const label = sel.selectedOptions[0].text;
    const shortMatch = label.match(/\((.*)\)/);
    chosen.textContent = label + " · Ganti muallim";
    if (muallimMeta) muallimMeta.textContent = shortMatch ? shortMatch[1] : (k === "custom" ? "Manual" : label);
    panel.classList.remove("picking");
    panel.classList.toggle("custom", k === "custom");
    unlockInput();
    accMuallim.open = false;
    accInput.open = true;
    if (focusInput && innerWidth >= 768 && k !== "custom") setTimeout(() => nama.focus(), 60);
  }
  picker.onclick = (e) => { const b = e.target.closest("button"); if (b) choose(b.dataset.k); };
  sel.addEventListener("change", () => choose(sel.value));
  chosen.onclick = () => { closeOsk(); accMuallim.open = true; accMuallim.scrollIntoView({ behavior: "smooth", block: "start" }); };

  // Setiap buka awal selalu netral (belum ada muallim dipilih)
  try { localStorage.removeItem("buq_last_muallim"); } catch (e) {}
  sel.value = "";
  panel.classList.add("picking");
  accMuallim.open = true;
  accInput.open = false;

  $("#santriList").addEventListener("click", () => {
    if (!state.editingId) return;
    unlockInput();
    setView("input"); document.querySelector('[data-tab="manual"]').click();
    panel.classList.remove("picking"); chosen.textContent = "Mengedit data · Ganti muallim";
  });

  // OSK: inputmode="none" menahan keyboard bawaan Android/iOS
  const fields = [...document.querySelectorAll("input.rtl-input")];
  let custom = true;
  try { custom = localStorage.getItem("buq_kbd") !== "hp"; } catch (e) {}
  const oldBtn = $("#btnToggleOsk"), btn = oldBtn.cloneNode(true);
  oldBtn.replaceWith(btn);
  function applyKbd() {
    btn.classList.toggle("active", custom);
    btn.title = custom
      ? "Keyboard: Arab Pegon (klik untuk ganti ke bawaan HP)"
      : "Keyboard: bawaan HP (klik untuk ganti ke Arab Pegon)";
    fields.forEach(f => f.setAttribute("inputmode", custom ? "none" : "text"));
    if (!custom) closeOsk();
  }
  function openOsk(f) {
    if (!custom) return;
    setOskTarget(f); document.body.classList.add("osk-open");
    if (innerWidth < 768) setTimeout(() => f.scrollIntoView({ block: "center" }), 60);
    else f.closest(".field").after(osk);
  }
  function closeOsk() { document.body.classList.remove("osk-open"); }
  btn.onclick = () => {
    custom = !custom;
    try { localStorage.setItem("buq_kbd", custom ? "osk" : "hp"); } catch (e) {}
    document.activeElement.blur(); applyKbd();
  };
  fields.forEach(f => { f.addEventListener("focus", () => openOsk(f)); f.addEventListener("click", () => openOsk(f)); });
  osk.addEventListener("pointerdown", (e) => e.preventDefault());
  const done = document.createElement("button");
  done.type = "button"; done.className = "btn-primary btn-sm"; done.textContent = "Selesai";
  done.onclick = () => { document.activeElement.blur(); closeOsk(); };
  $(".osk-actions").append(done);
  nama.addEventListener("keydown", (e) => { if (e.key === "Enter") $("#btnAddOrSave").click(); });
  $("#btnAddOrSave").addEventListener("click", () => { if (innerWidth < 768) closeOsk(); });

  // Helper gambar teks RTL (1 baris atau wrap) di Canvas PDF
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

  // PDF A3 (isi 2) / A4 (tunggal) digambar langsung, sehingga ukurannya sama di HP maupun laptop
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  async function downloadPdf(satu) {
    const rows = satu ? [satu] : state.rows.filter(r => r.checked);
    if (!rows.length) return showToast("Pilih minimal 1 santri.");
    if (!window.jspdf) return showToast("Pustaka PDF belum termuat. Periksa internet.");
    const isA4 = state.paperMode === "a4";
    showToast(isA4 ? "Menyiapkan PDF A4..." : "Menyiapkan PDF A3...");
    await Promise.allSettled([
      document.fonts.load("400 40px 'Arabic Typesetting Local'", "سند"),
      document.fonts.load("400 40px 'Times New Roman Local'", "١٤٤٨"),
      document.fonts.load("400 40px Amiri", "سند"),
      document.fonts.load("400 40px 'Scheherazade New'", "سند\u08B4")
    ]);
    const bg = await load(BG_ORIG_SRC), arrow = await load(ARROW_YI_HARIR_SRC);
    const K = 8; // 8 px per mm (±200 dpi)
    const pageW = isA4 ? 297 : 330;
    const pageH = isA4 ? 210 : 483;
    const certWmm = 297;
    const certHmm = 198;
    const W = certWmm * 4, H = certHmm * 4, S = K / 4;
    const perPage = isA4 ? 1 : 2;
    const cv = document.createElement("canvas"); cv.width = pageW * K; cv.height = pageH * K;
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
        const cert = host.firstElementChild; cert.style.width = W + "px";
        cert.querySelectorAll(".cert-field").forEach(el => el.classList.toggle("pg", el.textContent.includes("\u08B4")));
        const x = isA4 ? 0 : 16.5 * K; // A3+: margin kiri & kanan 16.5 mm
        const y = isA4 ? 6 * K : (n ? 243 : 42) * K; // A3+: 42 + 198 + 3 + 198 + 42 = 483 mm
        g.drawImage(bg, x, y, W * S, H * S);
        if (cert.classList.contains("is-yi")) g.drawImage(arrow, x + W * S * .625, y + H * S * .7, W * S * .04, H * S * .085);
        cert.querySelectorAll(".cert-field").forEach(el => {
          const text = el.textContent.trim(); if (!text) return;
          const cs = getComputedStyle(el), w = el.offsetWidth * S, h = el.offsetHeight * S;
          const padR = parseFloat(cs.paddingRight) * S || 0;
          const padL = parseFloat(cs.paddingLeft) * S || 0;
          const maxW = Math.max(20, w - padR - padL);
          const isWrap = el.classList.contains("is-wrap");
          let size = parseFloat(cs.fontSize) * S;
          const font = () => g.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
          font();
          g.fillStyle = cs.color; g.textAlign = "right"; g.textBaseline = "middle"; g.direction = "rtl";
          const xRight = x + (el.offsetLeft + el.offsetWidth) * S - padR + w * (state.calX / 1000);
          const yCenter = y + el.offsetTop * S + h * (.5 + state.calY / 1000);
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
        g.strokeStyle = "#888"; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(20, 241.5 * K); g.lineTo(cv.width - 20, 241.5 * K); g.stroke();
      }
      if (i) isA4 ? pdf.addPage("a4", "landscape") : pdf.addPage([330, 483], "portrait");
      pdf.addImage(cv.toDataURL("image/jpeg", .95), "JPEG", 0, 0, pageW, pageH);
    }
    host.remove();
    pdf.save(isA4 ? "sanad-a4.pdf" : "sanad-a3plus.pdf");
    if ($("#chkLepas").checked) {
      rows.forEach(r => r.checked = false);
      renderAll(); saveState();
      if (state.gasUrl) syncPush(true);
    }
  }
  const unduh = (satu) => downloadPdf(satu).catch(e => { console.error(e); showToast("PDF gagal dibuat."); });
  $("#btnPdf").onclick = () => unduh();
  const btnPdfPanel = $("#btnPdfPanel");
  if (btnPdfPanel) btnPdfPanel.onclick = () => unduh();
  $("#santriList").addEventListener("click", (e) => {
    if (!e.target.closest(".row-dl")) return;
    const id = e.target.closest(".santri-item").dataset.id;
    unduh(state.rows.find(r => r.id === id));
  });
  $(".stats-row").insertAdjacentHTML("afterend", '<label class="admin-lepas"><input type="checkbox" id="chkLepas" checked> Lepas centang setelah diunduh</label>');
  try { $("#chkLepas").checked = localStorage.getItem("buq_lepas") !== "0"; } catch (e) {}
  $("#chkLepas").onchange = (e) => { try { localStorage.setItem("buq_lepas", e.target.checked ? "1" : "0"); } catch (x) {} };

  document.querySelectorAll(".card [data-tab]").forEach(b => b.addEventListener("click", closeOsk));
  if (!muallimSelected) setView("muallim"); applyKbd();
})();

(() => {
  const url = document.getElementById("inGasUrl");
  url.closest(".field").insertAdjacentHTML("afterend", '<div class="field"><label>Kunci akses</label><input type="password" id="inKunci" autocomplete="off" style="width:100%;font-size:16px;padding:8px 10px" /></div>');
  const k = document.getElementById("inKunci");
  k.value = getKunci();

})();

// ===== Mode tamu dan admin =====
(() => {
  const simpan = (v) => { try { localStorage.setItem("buq_admin", v ? "1" : ""); } catch (e) {} };
  const setAdmin = (v) => document.body.classList.toggle("admin", v);
  let masuk = document.getElementById("btnMasuk");
  if (!masuk) {
    masuk = document.createElement("button");
    masuk.type = "button"; masuk.id = "btnMasuk"; masuk.className = "btn-primary btn-sm"; masuk.textContent = "Masuk Admin";
    document.querySelector(".top-actions").append(masuk);
  }
  masuk.onclick = () => document.getElementById("btnOpenSync").click();
  async function cekAdmin() {
    const k = getKunci(), url = (state.gasUrl || "").trim();
    if (!k || !url) { setAdmin(false); simpan(false); return; }
    try {
      const d = await (await fetch(url + "?key=" + encodeURIComponent(k))).json();
      setAdmin(d.ok === true); simpan(d.ok === true);
    } catch (e) {} // offline: pakai status terakhir
  }
  try { setAdmin(localStorage.getItem("buq_admin") === "1" && Boolean(getKunci())); } catch (e) {}
  cekAdmin();
  // Tahan unduh, cetak, dan CSV untuk tamu
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("admin") && e.target.closest("#btnPdf,#btnPrintA3,#btnExportCsv,.row-dl")) {
      e.stopImmediatePropagation(); e.preventDefault();
    }
  }, true);
})();

// ===== Jendela Akses Mode Admin =====
(() => {
  const $ = (id) => document.getElementById(id);
  const wrap = $("syncModal"), box = wrap.querySelector(".modal");
  const url = $("inGasUrl"), kunci = $("inKunci"), simpanUrl = $("btnSyncSaveUrl");
  const tarik = $("btnSyncPull"), kirim = $("btnSyncPush"), tutup = $("syncClose");
  box.classList.add("akses");
  box.innerHTML = `<header><h3>Akses Mode Admin</h3></header>
    <p>Masukkan kata sandi untuk membuka unduh PDF, cetak, dan sinkronisasi Google Sheet.</p>
    <label for="inKunci">Kata Sandi</label><div id="slotKunci"></div>
    <div id="slotUrl" hidden></div>
    <p id="pesan" role="status"></p>
    <div class="baris admin-saja" id="slotSheet"></div>
    <div class="baris"><button type="button" id="btnLokal">Masuk Mode Lokal</button><button type="button" id="btnVerif">Verifikasi &amp; Masuk</button></div>`;
  tutup.textContent = "✕"; tutup.setAttribute("aria-label", "Tutup");
  box.querySelector("header").append(tutup);
  kunci.removeAttribute("style"); kunci.placeholder = "Masukkan kata sandi admin";
  $("slotKunci").append(kunci);
  url.placeholder = "Kosong = URL bawaan";
  $("slotUrl").append(url, simpanUrl);
  const keluar = document.createElement("button");
  keluar.type = "button"; keluar.textContent = "Keluar Admin";
  $("slotSheet").append(tarik, kirim, keluar);

  const pesan = (t) => $("pesan").textContent = t;
  const simpan = (k, admin) => {
    window.kunciSementara = k;
    try { localStorage.setItem("buq_kunci", k); localStorage.setItem("buq_admin", admin ? "1" : ""); } catch (e) {}
    document.body.classList.toggle("admin", admin);
  };
  $("btnOpenSync").addEventListener("click", () => { pesan(""); $("btnVerif").hidden = document.body.classList.contains("admin"); });
  const doLogout = () => { simpan("", false); kunci.value = ""; wrap.classList.remove("open"); showToast("Keluar dari Mode Admin."); };
  $("btnLokal").onclick = () => { simpan("", false); wrap.classList.remove("open"); };
  keluar.onclick = doLogout;
  const logoutTop = $("btnLogoutTop");
  if (logoutTop) logoutTop.onclick = doLogout;
  wrap.addEventListener("click", (e) => { if (e.target === wrap) wrap.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") wrap.classList.remove("open"); });
  $("btnVerif").onclick = async () => {
    const k = kunci.value.trim(), u = url.value.trim() || DEFAULT_GAS_URL;
    if (!k) return pesan("Isi kata sandi dulu.");
    pesan("Memeriksa...");
    try {
      const d = await (await fetch(u + "?key=" + encodeURIComponent(k))).json();
      if (!d.ok) return pesan(d.error === "kunci" ? "Kata sandi salah." : "Server menolak permintaan.");
      state.gasUrl = u; saveState(); simpan(k, true); tutup.click(); syncPull(false);
    } catch (e) { pesan("Server tidak bisa dihubungi. Periksa internet dan URL."); }
  };
  kunci.addEventListener("keydown", (e) => { if (e.key === "Enter") $("btnVerif").click(); });
})();

// ===== Zoom Khusus Preview, Quick Wrap & Popup Lingkaran Nomor =====
(() => {
  const $ = (id) => document.getElementById(id);
  const stage = $("previewStage"), viewport = $("previewViewport");
  const btnOut = $("btnZoomOut"), btnIn = $("btnZoomIn"), btnReset = $("btnZoomReset");
  const BASE_W = 640;
  let zoomPct = 100;
  try { zoomPct = Math.max(50, Math.min(400, Number(localStorage.getItem("buq_preview_zoom")) || 100)); } catch (e) {}

  function applyZoom() {
    if (!stage || !btnReset) return;
    btnReset.textContent = zoomPct + "%";
    stage.style.zoom = "1";
    const px = Math.round(BASE_W * (zoomPct / 100));
    stage.style.setProperty("--preview-sheet-w", px + "px");
    try { localStorage.setItem("buq_preview_zoom", String(zoomPct)); } catch (e) {}
  }
  const stepZoom = (dir) => {
    const step = zoomPct >= 140 ? 25 : 10;
    zoomPct = Math.max(50, Math.min(400, zoomPct + dir * step));
    applyZoom();
  };
  if (btnOut) btnOut.onclick = () => stepZoom(-1);
  if (btnIn) btnIn.onclick = () => stepZoom(1);
  if (btnReset) btnReset.onclick = () => { zoomPct = 100; applyZoom(); };
  if (viewport) {
    viewport.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      stepZoom(e.deltaY < 0 ? 1 : -1);
    }, { passive: false });
  }
  applyZoom();

  // Quick Wrap icon button di sebelah input Nama Santri
  const btnQuickWrap = $("btnQuickWrap");
  function getActiveSantriField() {
    const key = ($("inMuallimSelect") && $("inMuallimSelect").value) || "";
    const cfg = MUALLIM_MAP[key];
    return (cfg && cfg.pos === 40) ? "s40" : "s39";
  }
  function syncQuickWrapBtn() {
    if (!btnQuickWrap) return;
    const fk = getActiveSantriField();
    const isWrap = Boolean(state.fieldStyle && state.fieldStyle[fk] && state.fieldStyle[fk].wrap);
    btnQuickWrap.classList.toggle("active", isWrap);
    btnQuickWrap.title = `Wrap teks nama santri (${fk.toUpperCase()}): ${isWrap ? "AKTIF" : "NONAKTIF"}`;
  }
  if (btnQuickWrap) {
    btnQuickWrap.onclick = () => {
      const fk = getActiveSantriField();
      const fs = state.fieldStyle[fk] || (state.fieldStyle[fk] = { scale: 100, wrap: false });
      fs.wrap = !fs.wrap;
      syncQuickWrapBtn();
      applyCalibration(); renderPreview(); saveState();
      showToast(`Wrap ${fk.toUpperCase()}: ${fs.wrap ? "aktif" : "nonaktif"}`);
    };
  }
  const muSel = $("inMuallimSelect");
  if (muSel) muSel.addEventListener("change", syncQuickWrapBtn);
  const pickerEl = $("picker");
  if (pickerEl) pickerEl.addEventListener("click", () => setTimeout(syncQuickWrapBtn, 10));
  syncQuickWrapBtn();

  // Popup mini dinamis saat klik lingkaran nomor 38 / 39 / 40 / Muallim
  const pop = $("fieldPopover"), fpTitle = $("fpTitle"), fpVal = $("fpVal");
  const fpDec = $("fpDec"), fpInc = $("fpInc"), fpBold = $("fpBold"), fpWrap = $("fpWrap"), fpClose = $("fpClose");
  const NAMES = { s38: "Sanad 38", s39: "Sanad 39", s40: "Sanad 40", mu: "Muallim" };
  let activeFp = null;

  function syncPop() {
    if (!activeFp || !pop) return;
    const fs = state.fieldStyle[activeFp] || { scale: 100, wrap: false, bold: false };
    fpTitle.textContent = NAMES[activeFp] || activeFp;
    fpVal.textContent = fs.scale + "%";
    fpWrap.classList.toggle("active", Boolean(fs.wrap));
    if (fpBold) fpBold.classList.toggle("active", Boolean(fs.bold));
  }
  function closePop() {
    if (pop) pop.hidden = true;
    activeFp = null;
  }
  function openPop(fieldKey, anchorEl) {
    if (!pop || !anchorEl) return;
    activeFp = fieldKey;
    syncPop();
    pop.hidden = false;
    const r = anchorEl.getBoundingClientRect();
    const pw = pop.offsetWidth || 216, ph = pop.offsetHeight || 82;
    const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
    const top = (r.top - ph - 10 > 8) ? (r.top - ph - 10) : Math.min(window.innerHeight - ph - 8, r.bottom + 10);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  document.addEventListener("click", (e) => {
    const hs = e.target.closest(".cert-hotspot");
    if (hs) {
      e.preventDefault(); e.stopPropagation();
      openPop(hs.dataset.fp, hs);
      return;
    }
    if (pop && !pop.hidden && !e.target.closest("#fieldPopover")) closePop();
  });
  if (fpClose) fpClose.onclick = closePop;
  if (fpDec) fpDec.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false });
    fs.scale = Math.max(50, fs.scale - 10);
    syncPop(); applyCalibration(); renderPreview(); saveState();
  };
  if (fpInc) fpInc.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.scale = Math.min(200, fs.scale + 10);
    syncPop(); applyCalibration(); renderPreview(); saveState();
  };
  if (fpBold) fpBold.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false, bold: false });
    fs.bold = !fs.bold;
    syncPop(); applyCalibration(); renderPreview(); saveState();
  };
  if (fpWrap) fpWrap.onclick = () => {
    if (!activeFp) return;
    const fs = state.fieldStyle[activeFp] || (state.fieldStyle[activeFp] = { scale: 100, wrap: false });
    fs.wrap = !fs.wrap;
    syncPop(); syncQuickWrapBtn(); applyCalibration(); renderPreview(); saveState();
  };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
})();


// ===== Sinkronisasi Scrollbar Horizontal Atas =====
(() => {
  const topBar = document.getElementById("hscrollTop");
  const topInner = document.getElementById("hscrollInner");
  const vp = document.getElementById("previewViewport");
  if (!topBar || !topInner || !vp) return;

  let lock = false;
  function syncWidth() {
    topInner.style.width = Math.max(vp.scrollWidth, vp.clientWidth) + "px";
    topBar.style.visibility = vp.scrollWidth > vp.clientWidth + 2 ? "visible" : "hidden";
    topBar.scrollLeft = vp.scrollLeft;
  }
  topBar.addEventListener("scroll", () => {
    if (lock) return;
    lock = true; vp.scrollLeft = topBar.scrollLeft; lock = false;
  });
  vp.addEventListener("scroll", () => {
    if (lock) return;
    lock = true; topBar.scrollLeft = vp.scrollLeft; lock = false;
  });
  const stageEl = document.getElementById("previewStage");
  if (window.ResizeObserver && stageEl) {
    new ResizeObserver(syncWidth).observe(stageEl);
    new ResizeObserver(syncWidth).observe(vp);
  }
  window.addEventListener("resize", syncWidth);
  setTimeout(syncWidth, 120);
})();


// ===== PWA: Service Worker & Banner Instal (Android & iOS, 3 Hari) =====
(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const banner = document.getElementById("pwaBanner");
  const subText = document.getElementById("pwaSubText");
  const btnInstall = document.getElementById("btnPwaInstall");
  const btnDismiss = document.getElementById("btnPwaDismiss");
  const btnTop = document.getElementById("btnPwaTop");
  if (!banner || !btnInstall || !btnDismiss || !btnTop) return;

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () =>
    /iphone|ipad|ipod/i.test(window.navigator.userAgent || "") && !window.MSStream;

  const KEY_FIRST = "buq_pwa_first_seen";
  const KEY_INSTALLED = "buq_pwa_installed";
  const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

  let firstSeen = 0;
  let markedInstalled = false;
  try {
    markedInstalled = localStorage.getItem(KEY_INSTALLED) === "1";
    firstSeen = Number(localStorage.getItem(KEY_FIRST)) || 0;
    if (!firstSeen) {
      firstSeen = Date.now();
      localStorage.setItem(KEY_FIRST, String(firstSeen));
    }
  } catch (e) { firstSeen = Date.now(); }

  const withinThreeDays = (Date.now() - firstSeen) <= THREE_DAYS_MS;
  let deferredPrompt = null;

  function hideAllPwa() {
    banner.hidden = true;
    btnTop.hidden = true;
  }

  if (isStandalone() || markedInstalled) {
    hideAllPwa();
    return;
  }

  // Tampilkan banner & tombol panah bawah pojok kanan atas selama 3 hari jika belum diinstal
  if (isIOS()) {
    subText.textContent = 'iPhone/iPad: ketuk tombol Bagikan (⬆), lalu pilih "Tambah ke Layar Utama".';
    btnInstall.textContent = "Petunjuk";
    if (withinThreeDays) banner.hidden = false;
    btnTop.hidden = false;
  } else {
    btnTop.hidden = false;
    if (withinThreeDays) {
      banner.hidden = false;
      setTimeout(() => showToast("Aplikasi bisa dipasang ke layar utama (ikon ↓ di kanan atas)."), 2200);
    }
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    btnInstall.textContent = "Pasang";
    subText.textContent = "Akses cepat & offline-ready langsung dari layar utama.";
    btnTop.hidden = false;
    if (withinThreeDays) banner.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    try { localStorage.setItem(KEY_INSTALLED, "1"); } catch (e) {}
    hideAllPwa();
    showToast("Aplikasi Sanad BUQ berhasil dipasang!");
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (res && res.outcome === "accepted") {
        try { localStorage.setItem(KEY_INSTALLED, "1"); } catch (e) {}
        hideAllPwa();
      }
      return;
    }
    if (isIOS()) {
      banner.hidden = false;
      showToast('Ketuk ikon Bagikan (⬆) di Safari → "Tambah ke Layar Utama".');
      return;
    }
    showToast("Buka menu browser (⋮) lalu pilih 'Instal aplikasi' / 'Tambahkan ke layar utama'.");
  }

  btnInstall.onclick = triggerInstall;
  btnTop.onclick = triggerInstall;
  btnDismiss.onclick = () => {
    banner.hidden = true;
    showToast("Kamu bisa pasang kapan saja lewat ikon ↓ di pojok kanan atas.");
  };
})();
