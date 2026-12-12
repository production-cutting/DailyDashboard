/* ============================================================
   sheet-core.js - reading an Excel workbook.

   Shared by the page and by sheet-worker.js, so the same parsing
   runs on the main thread or off it. Plain functions only: no DOM,
   no page globals. index.html loads this before its own script.
   ============================================================ */

/* the page's column order, and the columns that hold numbers */
const H = ["Po No","Project-Color","Batch","Laying No","XXS 1-2","XS 2-3","S 3-4","M 4-5","L 5-6","XL 6-7","2XL 7-8","3XL 8-9","4XL 9-10","5XL 10-11","6XL 11-12","12-13","13-14","9-12 14-15","Qty","Type","Date","Record By","S.V Name","Shifts","Sent To","Status"];
const SIZE_IDX = [4,5,6,7,8,9,10,11,12,13,14,15,16,17];
const QTY = 18, TYPE = 19, DATE = 20, REC = 21, SV = 22, SHIFT = 23, DEST = 24, STATUS = 25;
/* the laying cell is text, not a number: the floor writes 5 (PS1), 1-2 and
   5 \u0645\u0643\u0631\u0631, and coercing it to a number threw all of those away */
const NUMCOLS = new Set([...SIZE_IDX, QTY, SHIFT]);
const LAYING = 3;
const AN_SIZE = { 'XXS 1-2': 'XXS', 'XS 2-3': 'XS', 'S 3-4': 'S', 'M 4-5': 'M', 'L 5-6': 'L', 'XL 6-7': 'XL', '2XL 7-8': '2XL', '3XL 8-9': '3XL', '4XL 9-10': '4XL', '5XL 10-11': '5XL', '6XL 11-12': '6XL', '12-13': '12-13', '13-14': '13-14', '9-12 14-15': '9-12' };

/* ---------- xlsx rows in this page's column order ---------- */

function normHead(s) { return String(s == null ? '' : s).replace(/\s*▼\s*/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); }
function headKey(s) { return normHead(s).replace(/[^a-z0-9]/g, ''); }
/* other names these columns carry in someone else's workbook, in matching order */
const HEAD_ALIAS = [
  ['pono', 'po', 'ponumber', 'ponum', 'purchaseorder', 'order'],
  ['projectcolor', 'projectcolour', 'project', 'color', 'colour', 'model', 'modelcolor', 'style', 'item'],
  ['batch', 'batchno', 'batchnumber', 'batchcode'],
  ['layingno', 'layingnumber', 'laying', 'layno', 'lay'],
  ['xxs12', 'xxs'], ['xs23', 'xs'], ['s34', 's'], ['m45', 'm'], ['l56', 'l'], ['xl67', 'xl'],
  ['2xl78', '2xl', 'xxl'], ['3xl89', '3xl'], ['4xl910', '4xl'], ['5xl1011', '5xl'], ['6xl1112', '6xl'],
  ['1213'], ['1314'], ['9121415', '912'],
  ['qty', 'quantity', 'pcs', 'pieces', 'totalqty', 'qtytotal', 'total'],
  ['type', 'garmenttype', 'itemtype', 'category'],
  ['date', 'cuttingdate', 'cutdate', 'workdate', 'day'],
  ['recordby', 'recordedby', 'enteredby', 'createdby', 'user'],
  ['svname', 'sv', 'supervisor', 'supervisorname'],
  ['shifts', 'shift', 'shiftno', 'shiftnumber'],
  ['sentto', 'destination', 'dest', 'sent', 'where'],
  ['status', 'state', 'stage']
];
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function isoFromYMD(y, m, d) {
  if (!(y >= 1900 && y <= 2200) || !(m >= 1 && m <= 12) || !(d >= 1 && d <= 31)) return '';
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return '';
  return dt.toISOString().slice(0, 10);
}
/* an Excel day number (the serial) as yyyy-mm-dd, no timezone in the way */
function serialISO(n) {
  if (!(n > 20000 && n < 80000)) return '';
  return new Date(Date.UTC(1899, 11, 30) + Math.round(n) * 86400000).toISOString().slice(0, 10);
}
/* one date cell as yyyy-mm-dd; conv decides 3/12/2026 when both readings are possible */
function parseDay(v, conv) {
  if (v == null || v === '') return '';
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : isoFromYMD(v.getFullYear(), v.getMonth() + 1, v.getDate());
  if (typeof v === 'number') return serialISO(v);
  let s = String(v).trim();
  if (!s) return '';
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) return isoFromYMD(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/);
  if (m) {
    let y = +m[3]; if (y < 100) y += y > 70 ? 1900 : 2000;
    const a = +m[1], b = +m[2];
    if (a > 12 && b <= 12) return isoFromYMD(y, b, a);
    if (b > 12 && a <= 12) return isoFromYMD(y, a, b);
    return conv === 'mdy' ? isoFromYMD(y, a, b) : isoFromYMD(y, b, a);
  }
  m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?[\s-]+([A-Za-z]{3,})[\s-,]+(\d{2,4})$/i);
  if (m) { const mo = MONTHS[m[2].slice(0, 3).toLowerCase()]; let y = +m[3]; if (y < 100) y += y > 70 ? 1900 : 2000; return mo ? isoFromYMD(y, mo, +m[1]) : ''; }
  m = s.match(/^([A-Za-z]{3,})[\s-]+(\d{1,2})(?:st|nd|rd|th)?[\s-,]+(\d{2,4})$/i);
  if (m) { const mo = MONTHS[m[1].slice(0, 3).toLowerCase()]; let y = +m[3]; if (y < 100) y += y > 70 ? 1900 : 2000; return mo ? isoFromYMD(y, mo, +m[2]) : ''; }
  /* last resort: a written date ("3 December 2026", "Dec 3rd 2026").
     Only when the text actually spells something out - Date.parse would happily read "1" or "2026" as a date. */
  if (!/[A-Za-z]{3}/.test(s)) return '';
  const t = Date.parse(s);
  if (!isNaN(t)) { const d = new Date(t); return isoFromYMD(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
  return '';
}
/* day-first or month-first? the values that cannot be read both ways decide */
function dayConv(values) {
  let dmy = 0, mdy = 0;
  values.forEach(v => {
    if (typeof v !== 'string') return;
    const m = v.trim().match(/^(\d{1,2})[-/.](\d{1,2})[-/.]\d{2,4}$/);
    if (!m) return;
    if (+m[1] > 12 && +m[2] <= 12) dmy++;
    else if (+m[2] > 12 && +m[1] <= 12) mdy++;
  });
  return mdy > dmy ? 'mdy' : 'dmy';
}
function headMap(head) {
  const keys = head.map(headKey);
  const used = keys.map(() => false);
  const map = H.map(() => -1);
  const take = j => {
    const aliases = [headKey(H[j])].concat(HEAD_ALIAS[j] || []);
    for (const a of aliases) {
      const i = keys.findIndex((k, idx) => !used[idx] && k === a);
      if (i >= 0) { used[i] = true; map[j] = i; return true; }
    }
    for (const a of aliases) {
      if (a.length < 3) continue;
      const i = keys.findIndex((k, idx) => !used[idx] && k && (k.indexOf(a) === 0 || k.indexOf(a) >= 0));
      if (i >= 0) { used[i] = true; map[j] = i; return true; }
    }
    return false;
  };
  H.forEach((h, j) => { take(j); });
  return map;
}
function headScore(row) {
  let s = 0;
  (row || []).map(headKey).forEach(k => {
    if (!k) return;
    if (H.some(h => headKey(h) === k)) s += 2;
    else if (HEAD_ALIAS.some(list => list.indexOf(k) >= 0)) s += 1;
  });
  return s;
}
/* the header row of a grid: the best of the first rows, else the most wordy one */
function headRow(grid) {
  let hi = -1, best = 0;
  for (let i = 0; i < Math.min(20, grid.length); i++) {
    const row = grid[i] || [];
    if (row.filter(v => v !== '' && v != null).length < 3) continue;
    const s = headScore(row);
    if (s > best) { best = s; hi = i; }
  }
  if (hi >= 0) return hi;
  let b2 = 0, n2 = -1;
  for (let i = 0; i < Math.min(15, grid.length); i++) {
    const n = (grid[i] || []).filter(v => typeof v === 'string' && v.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(v)).length;
    if (n > n2) { n2 = n; b2 = i; }
  }
  return b2;
}
/* a sheet grid as rows in this page's column order, dates as yyyy-mm-dd */
function rowsFromGrid(grid, opts) {
  const o = opts || {};
  if (!grid || !grid.length) return { headers: H, rows: [], labels: [], map: H.map(() => -1), matched: 0, positional: false, days: [], dateCol: -1, conv: 'dmy', missing: H.slice() };
  const hi = headRow(grid);
  const labels = (grid[hi] || []).map(v => String(v == null ? '' : v).trim());
  let map = headMap(labels);
  let positional = false;
  if (map.filter(i => i >= 0).length < 4) { map = H.map((h, j) => (j < labels.length ? j : -1)); positional = true; }
  if (typeof o.dateCol === 'number' && o.dateCol >= 0) map = map.map((v, j) => (j === DATE ? o.dateCol : v));
  const dateCol = map[DATE];
  const conv = dayConv(grid.slice(hi + 1, hi + 200).map(r => (r || [])[dateCol]));
  const body = grid.slice(hi + 1).filter(r => r && r.filter(v => v !== '' && v != null).length >= 2);
  const built = body.map(r => H.map((h, j) => {
    const k = map[j];
    let v = k >= 0 ? r[k] : '';
    if (j === DATE) return parseDay(v, conv);
    if (j === LAYING) {
      if (v == null) return '';
      const t = String(v).trim().replace(/\s+/g, ' ');
      return t === 'null' || t === 'undefined' ? '' : t;
    }
    if (NUMCOLS.has(j)) {
      if (typeof v === 'string') v = v.replace(/,/g, '').trim();
      const n = Number(v);
      return v === '' || v == null || isNaN(n) ? '' : n;
    }
    if (v instanceof Date) return isoFromYMD(v.getFullYear(), v.getMonth() + 1, v.getDate());
    return v == null ? '' : (typeof v === 'number' ? v : String(v).trim());
  }));
  /* a row is an entry only when it carries something of the cut itself: a PO, a
     quantity or a size. Sheets carry thousands of rows with a stray helper value
     and no cutting data, and those used to be counted as entries and projects. */
  const rows = built.filter(r => String(r[0] == null ? '' : r[0]).trim() !== ''
    || Number(r[QTY]) > 0 || SIZE_IDX.some(j => Number(r[j]) > 0));
  const days = [...new Set(rows.map(r => r[DATE]).filter(Boolean))].sort();
  return {
    headers: H, rows, labels, map, positional, days, dateCol, conv,
    matched: map.filter(i => i >= 0).length,
    missing: H.filter((h, j) => map[j] < 0)
  };
}

/* ---------- the planned quantity per model, and the 5% against it ----------
   A workbook usually carries a second table, one row per model, with the size
   columns and a Qty. That Qty is the Net the cutting rows are measured against,
   so the 5%, the balance and the ratio can be worked out for every model
   instead of being typed by hand for one of them. */
function normModel(s) {
  return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().toUpperCase();
}
function sizeKey(label) {
  const t = String(label == null ? '' : label).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().toUpperCase();
  return t.split(' ')[0] || t;
}
function readNetTable(wb, skipSheet) {
  const names = Object.keys((wb && wb.Sheets) || {});
  let best = null;
  for (const name of names) {
    if (skipSheet && name === skipSheet) continue;
    let grid;
    try { grid = sheetGrid(wb.Sheets[name]); } catch (e) { continue; }
    if (!grid || grid.length < 3) continue;
    const hi = headRow(grid);
    const labels = (grid[hi] || []).map(v => String(v == null ? '' : v).trim());
    const keys = labels.map(headKey);
    const projCol = keys.findIndex(k => HEAD_ALIAS[1].indexOf(k) >= 0);
    const qtyCol = keys.findIndex(k => HEAD_ALIAS[QTY].indexOf(k) >= 0);
    if (projCol < 0 || qtyCol < 0) continue;
    const sizeCols = [];
    keys.forEach((k, i) => {
      if (i === projCol || i === qtyCol) return;
      const lab = sizeKey(labels[i]);
      if (lab && /^(XXS|XS|S|M|L|XL|2XL|3XL|4XL|5XL|6XL|12-13|13-14|9-12)$/.test(lab)) sizeCols.push(i);
    });
    if (sizeCols.length < 3) continue;
    const rows = [];
    for (let i = hi + 1; i < grid.length; i++) {
      const r = grid[i] || [];
      const model = String(r[projCol] == null ? '' : r[projCol]).replace(/\s+/g, ' ').trim();
      if (!model) continue;
      const qty = Number(String(r[qtyCol] == null ? '' : r[qtyCol]).replace(/,/g, ''));
      if (!isFinite(qty) || qty <= 0) continue;
      const sizes = {};
      sizeCols.forEach(j => {
        const n = Number(String(r[j] == null ? '' : r[j]).replace(/,/g, ''));
        if (isFinite(n) && n) sizes[sizeKey(labels[j])] = n;
      });
      rows.push({ model: model, qty: qty, sizes: sizes });
    }
    if (!rows.length) continue;
    /* one row per model is what a planned-quantity table looks like: a cutting
       sheet also has a project and a qty column, but repeats models per laying,
       so a table whose models are unique wins over one that repeats them */
    const uniq = new Set(rows.map(r => normModel(r.model))).size;
    const score = uniq / rows.length;
    if (!best || score > best.score + 1e-9 || (Math.abs(score - best.score) < 1e-9 && rows.length > best.rows.length)) {
      best = { sheet: name, rows: rows, score: score };
    }
  }
  return best ? { sheet: best.sheet, rows: best.rows } : null;
}
/* Excel rounds a half away from zero; the sheet's own block does, so this does too */
function roundHalf(x) { return (x < 0 ? -1 : 1) * Math.round(Math.abs(x)); }
/* entries: the rows in view. allEntries (optional): every row in the record,
   whatever range is picked, so the table can show the whole-project cut next
   to the range's cut and the balance against the whole project. */
function netCalc(entries, nets, allEntries) {
  const allMap = new Map();
  if (allEntries) (allEntries || []).forEach(e => {
    const k = normModel(e.project != null ? e.project : e.model), q = Number(e.qty) || 0;
    const cur = allMap.get(k) || { qty: 0, sizes: {} };
    cur.qty += q;
    const sz = e.sizes;
    if (sz && !Array.isArray(sz) && typeof sz === 'object') {
      Object.keys(sz).forEach(k => { const sk = sizeKey(k); cur.sizes[sk] = (cur.sizes[sk] || 0) + (Number(sz[k]) || 0); });
    } else (sz || []).forEach(pair => { const sk = sizeKey(pair[0]); cur.sizes[sk] = (cur.sizes[sk] || 0) + (Number(pair[1]) || 0); });
    allMap.set(k, cur);
  });
  const map = new Map();
  ((nets && nets.rows) || []).forEach(n => {
    map.set(normModel(n.model), { model: n.model, net: n.qty, netSizes: n.sizes || {}, cut: 0, cutSizes: {} });
  });
  (entries || []).forEach(e => {
    const k = normModel(e.project), q = Number(e.qty) || 0;
    let hit = map.get(k);
    if (!hit) { hit = { model: String(e.project == null ? '' : e.project).trim(), net: null, netSizes: {}, cut: 0, cutSizes: {} }; map.set(k, hit); }
    hit.cut += q;
    (e.sizes || []).forEach(sz => {
      const sk = sizeKey(sz[0]);
      hit.cutSizes[sk] = (hit.cutSizes[sk] || 0) + (Number(sz[1]) || 0);
    });
  });
  const list = [...map.values()].map(r => {
    let allow = null, need = null, bal = null, ratio = null;
    if (r.net != null) {
      /* the printed 5% and the printed Net + 5% are what the other columns are
         read against, so the row is built from them, not from the fractions */
      allow = Math.round(r.net * 0.05);
      need = Math.round(r.net) + allow;
      ratio = r.net ? r.cut / r.net : null;
      bal = Math.round(r.cut) - need;
    }
    let cutAll = null, balAll = null, ratioAll = null, aSizes = {};
    if (allEntries) {
      const a = allMap.get(normModel(r.model)) || { qty: 0, sizes: {} };
      aSizes = a.sizes || {};
      cutAll = a.qty;
      if (r.net != null) {
        ratioAll = r.net ? cutAll / r.net : null;
        /* Balance is the printed Cut all days minus the printed Net + 5%, on the
           row and in the total, so the three columns always agree */
        balAll = Math.round(cutAll) - need;
      }
    }
    return { model: r.model, net: r.net, allow: allow, need: need, cut: r.cut, bal: bal, ratio: ratio,
      cutAll: cutAll, balAll: balAll, ratioAll: ratioAll,
      /* per size, for the model's own block: the plan and every row in the sheet */
      netSizes: r.netSizes || {}, cutSizes: aSizes };
  });
  list.sort((a, b) => (b.cut - a.cut) || ((b.net || 0) - (a.net || 0)) || String(a.model).localeCompare(String(b.model)));
  /* the Net of a model the day did not cut at all would swamp a day's balance,
     so the total is over the models this day actually cut */
  const tot = list.filter(r => r.cut > 0).reduce((a, r) => ({
    net: a.net + (r.net || 0), allow: a.allow + (r.allow || 0),
    need: a.need + (r.need || 0), cut: a.cut + r.cut, bal: a.bal + (r.bal || 0)
  }), { net: 0, allow: 0, need: 0, cut: 0, bal: 0 });
  /* the total row sums every row the table shows, so each column adds up to
     exactly what is above it */
  /* every column of the total row is the sum of the numbers printed above it,
     so the rounding is taken per row, exactly as the rows show it */
  const totAll = list.reduce((a, r) => ({
    net: a.net + Math.round(r.net || 0), allow: a.allow + Math.round(r.allow || 0),
    need: a.need + Math.round(r.need || 0), cut: a.cut + Math.round(r.cut || 0),
    cutAll: a.cutAll + Math.round(r.cutAll || 0),
    bal: a.bal + Math.round(r.balAll == null ? 0 : r.balAll)
  }), { net: 0, allow: 0, need: 0, cut: 0, cutAll: 0, bal: 0 });
  /* the total's Balance is the printed Cut all days minus the printed Net + 5%,
     so the total row agrees with the two totals above it */
  totAll.bal = totAll.cutAll - totAll.need;
  return { list: list, tot: tot, totAll: totAll, cutModels: list.filter(r => r.cut > 0).length,
    withNet: list.filter(r => r.net != null).length, noNet: list.filter(r => r.net == null).length };
}


/* A date typed by hand, read the ways people actually write one: 2026-12-09,
   9-12-2026, 9/12/2026, 09/12/26, and a bare day number inside the month
   already shown. The dash is the separator the typed fields show, so it is the
   one that has to read; the slash and the dot stay accepted for old habits.
   Returns {iso} or {err} so the caller can say what went wrong instead of
   quietly jumping somewhere else. */
function ddParseDate(txt, refIso) {
  const raw = String(txt == null ? '' : txt).trim().replace(/\s+/g, '');
  if (!raw) return { err: 'empty' };
  const ref = /^\d{4}-\d{2}-\d{2}$/.test(String(refIso || '')) ? String(refIso) : new Date().toISOString().slice(0, 10);
  const mk = (y, m, d) => {
    const yy = Number(y), mm = Number(m), dd = Number(d);
    if (!(yy >= 1900 && yy <= 2999 && mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31)) return null;
    const dt = new Date(yy, mm - 1, dd);
    if (dt.getFullYear() !== yy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) return null;
    const p2 = n => String(n).padStart(2, '0');
    return String(yy) + '-' + p2(mm) + '-' + p2(dd);
  };
  let m;
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(raw))) { const iso = mk(m[1], m[2], m[3]); return iso ? { iso: iso } : { err: 'bad_date' }; }
  if ((m = /^(\d{1,2})[\/.,-](\d{1,2})[\/.,-](\d{2}|\d{4})$/.exec(raw))) {
    const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
    const iso = mk(y, m[2], m[1]);
    return iso ? { iso: iso } : { err: 'bad_date' };
  }
  /* day and month without a year, the way a day is usually written: "9/12"
     is the 9th of December in the year already on screen */
  if ((m = /^(\d{1,2})[\/.-]{1}(\d{1,2})$/.exec(raw))) { const iso = mk(ref.slice(0, 4), m[2], m[1]); return iso ? { iso: iso } : { err: 'bad_date' }; }
  if ((m = /^(\d{1,2})$/.exec(raw))) { const iso = mk(ref.slice(0, 4), ref.slice(5, 7), m[1]); return iso ? { iso: iso } : { err: 'bad_date' }; }
  return { err: 'unreadable' };
}

/* what a typed date field shows: day and month with a dash, "1-12", the same
   separator the field reads back. The year lives in the data, not in the box. */
function ddFieldDate(iso) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))
    ? String(Number(iso.slice(8, 10))) + '-' + String(Number(iso.slice(5, 7)))
    : '';
}

/* a range typed by hand: "1/12 - 9/12", "من 1/12 لـ 9/12", "2026-12-01 - 2026-12-09",
   "1 - 9". Each side uses the same reader as a single date, so a bare day number
   lands inside the month on screen (for the right-hand side, inside the left
   date's month). A range with no year that runs past the new year rolls the
   right-hand year forward, and anything impossible or backwards is refused. */
function ddParseRange(txt, refIso) {
  const norm = String(txt == null ? '' : txt)
    .replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, c => String(c.charCodeAt(0) - 0x06F0))
    .replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  if (!norm) return { err: 'empty' };
  /* one date on its own is not a range: "1-12" is the 1st of December, the way
     the typed boxes show it. Only a dash between spaces, an en dash or "to"
     makes two days out of it. */
  if (/^\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?$/.test(norm) || /^\d{4}-\d{1,2}-\d{1,2}$/.test(norm)) {
    const single = ddParseDate(norm, refIso);
    return single.iso ? { from: single.iso, to: single.iso, single: true } : { err: single.err || 'unreadable' };
  }
  const ref = /^\d{4}-\d{2}-\d{2}$/.test(String(refIso || '')) ? String(refIso) : new Date().toISOString().slice(0, 10);
  let s = norm
    .replace(/^(?:from|between)\s+/i, '')
    .replace(/^\u0645\u0646\s+/, '')
    .replace(/\s+(?:to|until|till|through|thru)\s+/gi, ' ~ ')
    .replace(/\s*(?:\u0625\u0644\u0649|\u0627\u0644\u0649|\u0625\u0644\u064a|\u0644\u0640|\u0644\s|\u062d\u062a\u0649)\s*/g, ' ~ ');
  const TOK = '(\\d{4}-\\d{1,2}-\\d{1,2}|\\d{1,2}[\\/.-]\\d{1,2}[\\/.-]\\d{2,4}|\\d{1,2}[\\/.-]\\d{1,2}|\\d{1,2})';
  const SEP = '\\s*(?:[\u2013\u2014\u2192~-]|\\.\\.|\\bto\\b|\\buntil\\b|\\btill\\b|\\bthrough\\b|\\bthru\\b)\\s*';
  const m = new RegExp('^' + TOK + SEP + TOK + '$', 'i').exec(s);
  const one = (tok, r) => {
    const parts = tok.split(/[\/.-]/).filter(Boolean);
    const explicitYear = /^\d{4}-/.test(tok) || parts.length === 3;
    const got = ddParseDate(tok, r);
    return { iso: got.iso, err: got.err, explicitYear, bare: parts.length === 1 };
  };
  if (!m) {
    const single = ddParseDate(s, ref);
    if (!single.iso) return { err: single.err || 'unreadable' };
    return { from: single.iso, to: single.iso, single: true };
  }
  const a = one(m[1], ref);
  if (!a.iso) return { err: 'bad_from', tok: m[1] };
  const b = one(m[2], a.iso);
  if (!b.iso) return { err: 'bad_to', tok: m[2] };
  let to = b.iso;
  if (to < a.iso && !b.explicitYear && !b.bare && b.iso.slice(5, 7) < a.iso.slice(5, 7)) {
    /* "28/12 - 5/1": the right side is a later month, so it belongs to the next year */
    const cand = String(Number(to.slice(0, 4)) + 1) + to.slice(4);
    if (ddParseDate(cand, ref).iso) to = cand;
  }
  if (to < a.iso) return { err: 'backwards' };
  return { from: a.iso, to };
}

/* the inline message for a typed date or range, as an English key the pages
   can translate: '' when the text read cleanly */
function ddRangeErrKey(res) {
  if (!res || !res.err || res.err === 'empty') return '';
  if (res.err === 'backwards') return 'that range runs backwards';
  return 'that date does not read';
}

/* a typed range against the days the page actually has: a day with no cutting
   rows at either end moves in to the nearest day that has them, so a range is
   never refused just because the data skips a date */
function ddClampRange(res, days) {
  const ds = (days || []).slice().sort();
  if (!ds.length || !res || !res.from) return { from: res && res.from, to: res && res.to };
  if (res.from === res.to) return { from: res.from, to: res.to };
  const from = ds.find(d => d >= res.from) || '';
  const to = ds.slice().reverse().find(d => d <= res.to) || '';
  if (!from || !to || to < from) return { empty: true, from: res.from, to: res.to };
  return { from, to, moved: from !== res.from || to !== res.to };
}

/* The whole project against one day: every model in the sheet's model table,
   whether or not this day cut it, so the balance says how much of the plan the
   day still leaves. Same rounding as the per-model block. */
function netProjectTotal(entries, nets) {
  const cutBy = new Map();
  (entries || []).forEach(e => {
    const k = normModel(e.project);
    if (!cutBy.has(k)) cutBy.set(k, { qty: 0, sizes: {} });
    const c = cutBy.get(k);
    c.qty += Number(e.qty) || 0;
    (e.sizes || []).forEach(sz => { const sk = sizeKey(sz[0]); c.sizes[sk] = (c.sizes[sk] || 0) + (Number(sz[1]) || 0); });
  });
  const rows = (nets && nets.rows) || [];
  const seen = new Set();
  let net = 0, allow = 0, need = 0, cut = 0, bal = 0, models = 0, cutModels = 0;
  rows.forEach(n => {
    const k = normModel(n.model);
    seen.add(k);
    models++;
    const c = cutBy.get(k) || { qty: 0, sizes: {} };
    net += n.qty;
    allow += n.qty * 0.05;
    need += n.qty * 1.05;
    cut += c.qty;
    if (c.qty > 0) cutModels++;
    const keys = Object.keys(n.sizes || {});
    if (keys.length) keys.forEach(sz => { bal += roundHalf((c.sizes[sz] || 0) - n.sizes[sz] * 1.05); });
    else bal += roundHalf(c.qty - n.qty * 1.05);
  });
  /* a model this day cut but the model table does not carry: its cut counts,
     its Net is unknown, so it is left out of the plan figures */
  let unknownCut = 0, unknownModels = 0;
  cutBy.forEach((c, k) => { if (!seen.has(k)) { unknownCut += c.qty; unknownModels++; } });
  cut += unknownCut;
  return { net: net, allow: allow, need: need, cut: cut, bal: bal, ratio: net ? cut / net : null,
    models: models, cutModels: cutModels, unknownCut: unknownCut, unknownModels: unknownModels };
}

/* ---------- a sheet that is not a cutting table ---------- */
function pfNumber(v) {
  if (typeof v === 'number') return isFinite(v) ? v : null;
  if (v == null) return null;
  let t = String(v).trim();
  if (!t) return null;
  t = t.replace(/\s/g, '');
  const pct = /%$/.test(t);
  if (pct) t = t.slice(0, -1);
  t = t.replace(/,/g, '');
  if (!/^-?\d*\.?\d+$/.test(t)) return null;
  const n = Number(t);
  if (!isFinite(n)) return null;
  return pct ? n : n;
}

function cuttingHeaderCount(grid, hi) {
  const head = ((grid[hi] || []).map(v => String(v == null ? '' : v).trim().toLowerCase()));
  return H.reduce((n, h) => n + (head.includes(String(h).toLowerCase()) ? 1 : 0), 0);
}

function profileGrid(grid, name, sheet) {
  const hi = headRow(grid);
  const head = (grid[hi] || []).map(v => String(v == null ? '' : v).trim());
  /* a loop, not Math.max(...): a big sheet would overflow the call stack */
  let width = head.length;
  for (let i = hi + 1; i < grid.length; i++) { const n = (grid[i] || []).length; if (n > width) width = n; }
  const body = grid.slice(hi + 1).filter(r => r && r.some(v => v !== '' && v != null));
  const cols = [];
  for (let k = 0; k < width; k++) {
    const label = head[k] || 'Column ' + (k + 1);
    const vals = body.map(r => (r || [])[k]).filter(v => v !== '' && v != null);
    const filled = vals.length;
    const uniq = new Set(vals.map(v => String(v).trim().toLowerCase()));
    const nums = [], dates = [];
    vals.forEach(v => {
      const n = pfNumber(v);
      if (n != null) nums.push(n);
      const d = parseDay(v, 'dmy');
      if (d) dates.push(d);
    });
    /* Excel keeps a date as a day number, so a date column can arrive looking numeric */
    const headerDate = /date|day|time|month|year|on$|_at$|تاريخ|يوم|شهر|سنة/i.test(label);
    const serials = filled && nums.length === filled && nums.every(n => Number.isInteger(n) && n > 20000 && n < 80000);
    let forcedDate = false;
    if (headerDate && serials) {
      dates.length = 0;
      nums.forEach(n => dates.push(new Date(Date.UTC(1899, 11, 30) + n * 86400000).toISOString().slice(0, 10)));
      forcedDate = true;
    }
    const numShare = filled ? nums.length / filled : 0;
    const dateShare = filled ? dates.length / filled : 0;
    let type = 'text';
    if (!filled) type = 'empty';
    else if (forcedDate || (dateShare >= 0.6 && numShare < 0.9)) type = 'date';
    else if (numShare >= 0.6) type = 'number';
    const col = { k: k, label: label, type: type, filled: filled, blank: body.length - filled, uniq: uniq.size };
    if (type === 'number') {
      let sum = 0, mn = Infinity, mx = -Infinity;
      for (const n of nums) { sum += n; if (n < mn) mn = n; if (n > mx) mx = n; }
      col.sum = sum;
      col.mean = sum / nums.length;
      col.min = mn;
      col.max = mx;
      col.top = nums.slice().sort((a, b) => b - a).slice(0, 5);
    } else if (type === 'date') {
      const ds = dates.slice().sort();
      col.first = ds[0]; col.last = ds[ds.length - 1];
      const byMonth = {};
      ds.forEach(d => { const m = String(d).slice(0, 7); byMonth[m] = (byMonth[m] || 0) + 1; });
      col.months = Object.keys(byMonth).sort().map(m => [m, byMonth[m]]);
    } else if (type === 'text') {
      const counts = {};
      vals.forEach(v => { const t = String(v).trim(); counts[t] = (counts[t] || 0) + 1; });
      col.top = Object.keys(counts).map(t => [t, counts[t]]).sort((a, b) => b[1] - a[1]).slice(0, 5);
    }
    cols.push(col);
  }
  return { name: name, sheet: sheet, rows: body.length, cols: cols, cells: body.length * width };
}

/* ---------- the sheet as a grid, and which sheet to read ----------
   A real workbook often carries formatting down to row 1,048,576.
   Converting that whole range is what made a small file take seconds:
   the grid here stops at the last row that holds a value. */

function denseValue(cell) {
  if (!cell) return '';
  const v = cell.v;
  return (v === undefined || v === null) ? '' : v;
}

function denseRowHasValue(row) {
  if (!row) return false;
  for (let c = 0; c < row.length; c++) {
    const cell = row[c];
    if (cell && cell.v !== undefined && cell.v !== null && cell.v !== '') return true;
  }
  return false;
}

function sheetGrid(ws, maxRows) {
  if (!ws || !ws['!ref']) return [];
  const data = ws['!data'];
  if (Array.isArray(data)) {
    let end = data.length - 1;
    while (end >= 0 && !denseRowHasValue(data[end])) end--;
    if (end < 0) return [];
    if (maxRows && end > maxRows - 1) end = maxRows - 1;
    const out = [];
    for (let r = 0; r <= end; r++) {
      const row = data[r];
      if (!denseRowHasValue(row)) continue;
      let w = row.length;
      while (w > 0 && denseValue(row[w - 1]) === '') w--;
      const vals = new Array(w);
      for (let c = 0; c < w; c++) vals[c] = denseValue(row[c]);
      out.push(vals);
    }
    return out;
  }
  /* a sheet that was not read in dense mode: ask the library, over a bounded range */
  const rng = XLSX.utils.decode_range(ws['!ref']);
  return XLSX.utils.sheet_to_json(ws, {
    header: 1, raw: true, blankrows: false, defval: '',
    range: { s: { r: 0, c: 0 }, e: { r: maxRows ? Math.min(rng.e.r, maxRows - 1) : rng.e.r, c: rng.e.c } }
  });
}

/* the workbook sheet that looks most like a cutting table, judged from its
   header and its real height - so a huge empty range costs nothing */
function pickSheet(wb) {
  let best = null;
  (wb.SheetNames || []).forEach(name => {
    const ws = wb.Sheets[name];
    if (!ws || !ws['!ref']) return;
    const sample = sheetGrid(ws, 400);
    if (!sample || sample.length < 2) return;
    const hi = headRow(sample);
    const score = headScore(sample[hi]) * 1000 + sample.length + (/daily|cutting/i.test(name) ? 500 : 0);
    if (!best || score > best.score) best = { name: name, score: score, rows: sample.length };
  });
  return best;
}

/* everything the page needs from one workbook, on whatever thread runs this */
function readWorkbook(wb, fileName, onStage) {
  const say = onStage || function () {};
  say(45, 'Finding the sheet');
  const best = pickSheet(wb);
  if (!best) throw new Error('That file has no table I can read');
  say(62, 'Reading "' + best.name + '"');
  const grid = sheetGrid(wb.Sheets[best.name]);
  if (!grid.length) throw new Error('"' + best.name + '" is empty');
  if (cuttingHeaderCount(grid, headRow(grid)) < 6) {
    say(85, 'Profiling the columns');
    return { kind: 'profile', sheet: best.name, profile: profileGrid(grid, fileName, best.name) };
  }
  say(82, 'Sorting the rows');
  const out = rowsFromGrid(grid);
  const res = { kind: 'cutting', sheet: best.name, out: out };
  /* the date picker needs the raw grid, and only ever when no date was found */
  if (!out.days.length) res.grid = grid;
  return res;
}
