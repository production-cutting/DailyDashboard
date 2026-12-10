/* sheet-worker.js - reads an Excel workbook off the main thread.

   The page posts {type:'read', id, name, buffer} and gets progress messages
   back, then one {type:'done'} with the parsed rows or the column profile.
   The parsing itself lives in sheet-core.js, which the page loads too. */

try {
  self.importScripts('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');
  self.importScripts('sheet-core.js?v=20261211z24');
} catch (e) {
  self.__loadError = String((e && e.message) || e);
}

self.onmessage = function (ev) {
  const m = ev.data || {};
  if (m.type !== 'read') return;
  const id = m.id;
  const say = (pct, stage) => self.postMessage({ type: 'progress', id: id, pct: pct, stage: stage });
  try {
    if (self.__loadError) throw new Error('The sheet reader did not load: ' + self.__loadError);
    say(8, 'Reading the workbook');
    const t0 = Date.now();
    const wb = XLSX.read(new Uint8Array(m.buffer), { type: 'array', dense: true });
    const readMs = Date.now() - t0;
    say(42, 'Reading the workbook');
    const res = readWorkbook(wb, m.name, say);
    try { const nets = readNetTable(wb); if (nets) res.nets = nets; } catch (e) {}
    res.id = id;
    res.type = 'done';
    res.stats = { readMs: readMs, totalMs: Date.now() - t0 };
    self.postMessage(res);
  } catch (e) {
    self.postMessage({ type: 'error', id: id, message: String((e && e.message) || e) });
  }
};
