/* Empfang für die Medien-Aktivität. Keine öffentlichen Lese-Endpunkte. */
const SHEET_ID = '1THnWQtyg1Y1xfoPvUj-AJrTQiNUD7Fn7R_wi-rNt-SI';
const TITLES = ['Im Spiel', 'Das Foto', 'Ein Geschenk?'];
const ANSWERS = [
 ['Ich sage meinen Namen.', 'Das sage ich nicht.', 'Ich hole Hilfe.'],
 ['Stopp! Kein Foto!', 'Das ist okay für mich.', 'Ich hole Hilfe.'],
 ['Ich tippe auf Ja.', 'Ich mache das zu.', 'Ich frage einen Erwachsenen.']
];
function doGet() {
 return ContentService.createTextOutput('Medien-Empfang bereit. Ergebnisse sind privat.');
}
function doPost(e) {
 let requestId = '', origin = 'https://eucidioarruda.github.io', ok = false;
 const lock = LockService.getScriptLock();
 try {
  const raw = e && e.parameter && e.parameter.payload;
  if (typeof raw !== 'string' || raw.length > 2000000) throw new Error('Invalid payload');
  const p = JSON.parse(raw);
  if (!/^[a-zA-Z0-9-]{15,100}$/.test(p.requestId || '')) throw new Error('Invalid request');
  requestId = p.requestId;
  if (['https://eucidioarruda.github.io', 'http://127.0.0.1:8765'].indexOf(p.origin) < 0) throw new Error('Invalid origin');
  origin = p.origin;
  if (!/^[a-zA-Z0-9-]{15,100}$/.test(p.id || '') || typeof p.name !== 'string' || !p.name.trim() || p.name.length > 40 || !Number.isSafeInteger(p.revision) || p.revision < 0 || !Array.isArray(p.scenes) || p.scenes.length !== 3 || typeof p.done !== 'boolean') throw new Error('Invalid record');
  p.scenes.forEach(function(s) {
   if (!Array.isArray(s.choices) || s.choices.length > 3 || s.choices.some(function(n) { return !Number.isInteger(n) || n < 0 || n > 2; })) throw new Error('Invalid answers');
   if (s.drawing !== null && (typeof s.drawing !== 'string' || s.drawing.length > 650000 || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s.drawing))) throw new Error('Invalid drawing');
  });
  lock.waitLock(20000);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Ergebnisse');
  if (!sheet) throw new Error('Missing results sheet');
  const last = sheet.getLastRow();
  const keys = last > 1 ? sheet.getRange(2, 7, last - 1, 2).getValues() : [];
  p.scenes.forEach(function(s, index) {
   const key = p.id + ':' + index;
   const found = keys.findIndex(function(row) { return row[0] === key; });
   const row = found < 0 ? sheet.getLastRow() + 1 : found + 2;
   if (found >= 0 && Number(keys[found][1]) >= p.revision) return;
   const previousImages = sheet.getImages().filter(function(img) { return img.getAnchorCell().getRow() === row && img.getAnchorCell().getColumn() === 5; });
   if (s.drawing) {
    const bytes = Utilities.base64Decode(s.drawing.split(',')[1]);
    if (bytes.length < 8 || (bytes[0] & 255) !== 137 || bytes[1] !== 80 || bytes[2] !== 78 || bytes[3] !== 71) throw new Error('Invalid PNG');
    const blob = Utilities.newBlob(bytes, 'image/png', 'medien-bild.png');
    sheet.insertImage(blob, 5, row, 8, 8).setWidth(320).setHeight(192).setAltTextTitle('Zeichnung zu ' + TITLES[index]);
   }
   previousImages.forEach(function(img) { img.remove(); });
   const name = /^[=+@\-\t\r\n]/.test(p.name) ? "'" + p.name : p.name;
   sheet.getRange(row, 1, 1, 8).setValues([[new Date(), name, TITLES[index], [...new Set(s.choices)].map(function(n) { return ANSWERS[index][n]; }).join('\n'), s.drawing ? '' : 'Noch kein Bild', p.done ? 'Fertig' : 'In Arbeit', key, p.revision]]);
   sheet.setRowHeight(row, 210);
   sheet.getRange(row, 1).setNumberFormat('dd.MM.yyyy HH:mm');
   sheet.getRange(row, 1, 1, 8).setVerticalAlignment('top').setWrap(true);
  });
  SpreadsheetApp.flush();
  ok = true;
 } catch (error) {
  // Do not expose names, drawings, or internal error details to public clients.
  console.warn('A media submission could not be stored.');
 } finally {
  if (lock.hasLock()) lock.releaseLock();
 }
 const result = JSON.stringify({type:'medien-saved',requestId:requestId,ok:ok});
 return HtmlService.createHtmlOutput('<!doctype html><meta charset="utf-8"><script>window.top.postMessage(' + result + ',' + JSON.stringify(origin) + ');</script>').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
