// Venci matek témazáró – kvíznapló
// A „Venci matek témazáró – kvíznapló” Google táblázathoz kötött Apps Script.
// doPost: egy kitöltés eredményét új sorként írja a Napló lapra.
// doGet: a korábbi kitöltéseket adja vissza JSON-ban az oldal „Előzmények” részéhez.

const KEY = 'vmt-ffeed6276875';
const SHEET = 'Napló';

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad json' }); }
  if (d.key !== KEY) return out({ ok: false, error: 'bad key' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
    const r = sh.getLastRow() + 1;
    sh.getRange(r, 1, 1, 9).setValues([[
      new Date(d.ts || Date.now()),
      String(d.name || '').slice(0, 40),
      String(d.quiz || '').slice(0, 60),
      Number(d.n) || 0,
      Number(d.ok) || 0,
      '=IF(D' + r + '=0;0;E' + r + '/D' + r + ')',
      Math.round((Number(d.sec) || 0) / 6) / 10,
      String(d.topics || '').slice(0, 2000),
      String(d.wrong || '').slice(0, 5000)
    ]]);
  } finally {
    lock.releaseLock();
  }
  return out({ ok: true });
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.key !== KEY) return out({ ok: false, error: 'bad key' });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  const last = sh.getLastRow();
  if (last < 2) return out({ ok: true, rows: [] });
  const vals = sh.getRange(2, 1, last - 1, 7).getValues();
  let rows = vals.map(v => ({ ts: v[0] instanceof Date ? v[0].toISOString() : String(v[0]), name: v[1], quiz: v[2], n: v[3], ok: v[4], min: v[6] }));
  if (p.quiz) rows = rows.filter(x => String(x.quiz).indexOf(p.quiz) === 0);
  if (p.name) rows = rows.filter(x => String(x.name).toLowerCase() === String(p.name).toLowerCase());
  rows = rows.slice(-(Number(p.limit) || 30)).reverse();
  return out({ ok: true, rows: rows });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
