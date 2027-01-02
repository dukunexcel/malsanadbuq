/**
 * Backend Google Sheets untuk Generator Sanad A3 / A4
 * Bustan Usyaqil Qur'an — Sinkronisasi Kantor, Rumah & HP
 *
 * CARA PASANG:
 * 1. Buka Google Sheets -> Ekstensi -> Apps Script.
 * 2. Tempel seluruh isi file ini ke Code.gs, lalu Simpan.
 * 3. Buka Setelan Proyek (ikon roda gigi) -> Properti Skrip (Script Properties).
 *    - Tambahkan properti baru:
 *      Nama Properti : ADMIN_KEY
 *      Nilai         : <kata sandi admin rahasia Anda>
 * 4. Klik Terapkan (Deploy) -> Kelola Deployment -> Edit (atau Deployment Baru).
 *    - Jenis              : Aplikasi Web
 *    - Jalankan sebagai   : Saya (Me)
 *    - Yang memiliki akses: Siapa saja (Anyone)
 *    - Pastikan memilih "Versi baru" saat memperbarui deployment yang sudah ada.
 */

const SHEET_NAME = "Sanad";
const HEADERS = ["ID", "Sanad 38", "sanad 39", "Nama Santri", "muallim", "Jalur", "Cetak", "UpdatedAt"];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#1b3027")
      .setFontColor("#ffffff");
  }
  return sh;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function cekKunci_(inputKey) {
  const savedKey = (PropertiesService.getScriptProperties().getProperty("ADMIN_KEY") || "").trim();
  if (!savedKey) return false;
  return String(inputKey || "").trim() === savedKey;
}

/**
 * GET: Validasi kunci admin & ambil seluruh data santri dari Google Sheet
 */
function doGet(e) {
  try {
    const key = (e && e.parameter && e.parameter.key) || "";
    if (!cekKunci_(key)) {
      return jsonOut_({ ok: false, error: "kunci" });
    }

    const sh = getOrCreateSheet_();
    const lastRow = sh.getLastRow();
    if (lastRow <= 1) {
      return jsonOut_({ ok: true, rows: [], hijriYear: "1448", updatedAt: new Date().toISOString() });
    }

    const vals = sh.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const rows = vals
      .filter(r => r[1] || r[2] || r[3] || r[4])
      .map((r, i) => ({
        id: String(r[0] || ("gs_" + (i + 2))),
        s38: String(r[1] || "").trim(),
        s39: String(r[2] || "").trim(),
        s40: String(r[3] || "").trim(),
        mu: String(r[4] || "").trim(),
        tpl: String(r[5] || "auto").trim() || "auto",
        checked: r[6] === true || String(r[6]).toLowerCase() === "true" || String(r[6]) === "1"
      }));

    return jsonOut_({ ok: true, rows: rows, updatedAt: new Date().toISOString() });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

/**
 * POST: Simpan seluruh daftar dari aplikasi web ke Google Sheet
 * Gunakan Content-Type: text/plain agar bebas blokir CORS browser.
 */
function doPost(e) {
  try {
    const payload = JSON.parse((e.postData && e.postData.contents) || "{}");
    if (!cekKunci_(payload.key)) {
      return jsonOut_({ ok: false, error: "kunci" });
    }

    const action = payload.action || "saveAll";
    const sh = getOrCreateSheet_();

    if (action === "saveAll") {
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      const now = new Date().toISOString();
      const lastRow = sh.getLastRow();
      if (lastRow > 1) {
        sh.getRange(2, 1, lastRow - 1, HEADERS.length).clearContent();
      }
      if (rows.length > 0) {
        const values = rows.map(r => [
          r.id || Utilities.getUuid(),
          r.s38 || "",
          r.s39 || "",
          r.s40 || "",
          r.mu || "",
          r.tpl || "auto",
          Boolean(r.checked),
          now
        ]);
        sh.getRange(2, 1, values.length, HEADERS.length).setValues(values);
      }
      return jsonOut_({ ok: true, saved: rows.length, updatedAt: now });
    }

    return jsonOut_({ ok: false, error: "Action tidak dikenal: " + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
