/* THAETER shopping – gemeinsame Einkaufsliste (Daten: einkauf.json im privaten Daten-Repo) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = Store.ls;
const DATEI = 'einkauf.json', LS_DOC = 'regal.einkauf.lokal', LS_OFFEN = 'regal.einkauf.offen', LS_ICH = 'regal.ich', LS_SID = 'regal.einkauf.sid';
const PERSONEN = ['Steffi', 'Daniel', 'Julia', 'Sophia'], KINDER = ['Julia', 'Sophia'];

/* ---------- Kategorien, Läden, Grundsortiment ---------- */
const KAT = [
  { k: 'og', n: 'Obst & Gemüse', e: '🥦' }, { k: 'brot', n: 'Brot & Backwaren', e: '🥖' }, { k: 'milch', n: 'Milch, Käse & Eier', e: '🧀' },
  { k: 'fleisch', n: 'Fleisch, Wurst & Fisch', e: '🍗' }, { k: 'vorrat', n: 'Vorrat', e: '🍝' }, { k: 'frueh', n: 'Frühstück & Süßes', e: '🥣' },
  { k: 'getr', n: 'Getränke', e: '🧃' }, { k: 'tk', n: 'Tiefkühl', e: '❄️' }, { k: 'drog', n: 'Drogerie & Haushalt', e: '🧴' },
  { k: 'emmy', n: 'Für Emmy', e: '🐶' }, { k: 'sonst', n: 'Sonstiges', e: '🛒' }
];
const katOf = k => KAT.find(x => x.k === k) || KAT[KAT.length - 1];
const LAEDEN = [
  { id: 'rewe', n: 'REWE', o: 'Holm-Seppensen', c: '#cc071e', start: ['og', 'brot', 'fleisch', 'milch', 'vorrat', 'frueh', 'drog', 'emmy', 'getr', 'tk', 'sonst'] },
  { id: 'lidl', n: 'LIDL', o: 'Seppensen', c: '#0050aa', start: ['brot', 'og', 'milch', 'fleisch', 'vorrat', 'frueh', 'drog', 'emmy', 'getr', 'tk', 'sonst'] },
  { id: 'aldi', n: 'ALDI', o: 'Seppensen', c: '#00205b', start: ['og', 'brot', 'vorrat', 'frueh', 'milch', 'fleisch', 'drog', 'emmy', 'getr', 'tk', 'sonst'] },
  { id: 'andere', n: 'Andere', o: 'woanders einkaufen', c: '#6b7f76', lernt: false, start: ['og', 'brot', 'milch', 'fleisch', 'vorrat', 'frueh', 'drog', 'emmy', 'getr', 'tk', 'sonst'] }
];
const ladenOf = id => LAEDEN.find(l => l.id === id) || LAEDEN[0];
const GRUND = {
  og: ['Äpfel', 'Bananen', 'Zitronen', 'Tomaten', 'Mini-Tomaten', 'Gurke', 'Paprika', 'Salat', 'Brokkoli', 'Kartoffeln', 'Zwiebeln'],
  brot: ['Brot', 'Brötchen', 'Toast'],
  milch: ['Milch', 'Joghurt', 'Skyr', 'Quark', 'Butter', 'Käse', 'Frischkäse', 'Eier'],
  fleisch: ['Hähnchen', 'Hackfleisch', 'Aufschnitt', 'Lachs'],
  vorrat: ['Nudeln', 'Spirelli', 'Reis', 'Mehl', 'Zucker', 'Öl', 'Passierte Tomaten', 'Brühe', 'Salz'],
  frueh: ['Müsli', 'Cornflakes', 'Marmelade', 'Kaffee', 'Tee', 'Schokolade'],
  getr: ['Mineralwasser', 'Saft', 'Cola'],
  tk: ['Pizza', 'TK-Gemüse', 'Eis'],
  drog: ['Toilettenpapier', 'Küchenrolle', 'Spülmittel', 'Waschmittel', 'Müllbeutel', 'Zahnpasta', 'Duschgel'],
  emmy: ['Hundefutter', 'Leckerlis']
};
const slug = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/* Kategorie für neue/unbekannte Produkte raten (Ladenbereich) */
const RAT = [
  ['emmy', /emmy|hund|leckerli|kauknochen|kotbeutel|gassi/],
  ['tk', /tiefk|\btk\b|tk-|eis\b|eiscreme|pommes|fischst|iglo|gefrier/],
  ['getr', /wasser|saft|schorle|limo|cola|fanta|sprite|bier|wein|sekt|prosecco|alkohol|schnaps|likör|gin|rum|vodka|wodka|whisk|shot|smoothie|eistee|getränk|energy|kaffee ?bohnen|mate/],
  ['drog', /shampoo|spülung|duschgel|seife|zahn|deo|creme|lotion|rasier|binden|tampon|watte|pflaster|tabs|spül|wasch|reiniger|putz|müllbeutel|toilette|klopapier|küchenrolle|taschentuch|windel|schwamm|folie|alufolie|backpapier|batterie|kerze|glühbirne|lampe|haar|nagel|kosmetik|make ?up|parfum|tücher/],
  ['og', /apfel|äpfel|banane|birne|orange|mandarine|clementine|zitrone|limette|traube|beere|kiwi|mango|ananas|melone|avocado|tomate|gurke|paprika|salat|möhre|karotte|kartoffel|zwiebel|knoblauch|brokkoli|blumenkohl|zucchini|aubergine|pilz|champignon|lauch|spinat|kohl|kräuter|petersilie|basilikum|ingwer|obst|gemüse|radieschen|sellerie|mais\b|kürbis|rucola|frühlingszwiebel/],
  ['brot', /brot|brötchen|toast|baguette|croissant|laugen|brezel|kuchen|semmel|wrap|tortilla|knäcke/],
  ['milch', /milch|joghurt|jogurt|quark|skyr|butter|käse|sahne|schmand|creme fraiche|frischkäse|mozzarella|feta|parmesan|ei\b|eier|pudding|kefir|buttermilch|margarine/],
  ['fleisch', /fleisch|hähnchen|huhn|pute|rind|schwein|hack|wurst|salami|schinken|aufschnitt|speck|bacon|lachs|thunfisch|fisch|garnelen|schnitzel|bratwurst|würstchen|frikadelle|filet/],
  ['frueh', /müsli|cornflakes|flakes|haferflocken|marmelade|konfitüre|honig|nutella|schoko|keks|süß|gummibär|chips|bonbon|kaffee|tee\b|kakao|riegel|snack|cracker|nüsse|popcorn/],
  ['vorrat', /nudel|spaghetti|penne|spirelli|reis|mehl|zucker|öl\b|essig|salz|pfeffer|gewürz|brühe|soße|sauce|ketchup|mayo|senf|dose|konserve|passierte|tomatenmark|linsen|bohnen|erbsen|backpulver|hefe|vanille|röstzwiebel|couscous|bulgur|gnocchi|suppe|pesto/]
];
const ratKat = n => { const s = String(n || '').toLowerCase(); const r = RAT.find(([, re]) => re.test(s)); return r ? r[0] : 'sonst'; };
const katEff = x => (x.k && x.k !== 'sonst') ? x.k : ratKat(x.n);
const GRUNDKAT = Object.entries(GRUND).flatMap(([k, l]) => l.map(n => ({ id: slug(n), n, k })));
const leer = () => ({ version: 1, katalog: [], offen: [], laufend: {}, verlauf: [], haeufig: {}, lauf: {}, push: [] });

/* ---------- Zustand ---------- */
let doc = ls.get(LS_DOC, null) || leer(), sha = null, modus = 'lokal', sendet = false, tab = 'liste', fertig = null, wake = null, pollT = 0;
const ich = () => ls.get(LS_ICH, '');
const meineSid = () => { const s = ls.get(LS_SID, ''); return s && doc.laufend && doc.laufend[s] ? s : ''; };
const katalog = () => { const eig = doc.katalog || []; const ids = new Set(eig.map(p => p.id)); return [...GRUNDKAT.filter(p => !ids.has(p.id)), ...eig]; };
const findeProdukt = n => { const s = slug(n); return katalog().find(p => p.id === s || slug(p.n) === s); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function status(t, art) { const el = $('#shStatus'); if (el) { el.textContent = t; el.dataset.art = art || ''; } }

/* ---------- Operationen (werden bei Konflikten auf den neuesten Stand erneut angewendet) ---------- */
function anwenden(d, op) {
  d.offen = d.offen || []; d.laufend = d.laufend || {}; d.verlauf = d.verlauf || []; d.haeufig = d.haeufig || {}; d.lauf = d.lauf || {}; d.katalog = d.katalog || []; d.push = d.push || [];
  const it = id => d.offen.find(x => x.id === id);
  if (op.t === 'add') {
    const a = op.it, key = a.pid || slug(a.n);
    const x = d.offen.find(y => (y.pid || slug(y.n)) === key && !y.w);
    if (x) {
      x.m = (x.m || 1) + (a.m || 1); x.von = [...new Set([...(x.von || []), ...(a.von || [])])];
      x.wunsch = x.von.length > 0 && x.von.every(v => KINDER.includes(v)); x.dringend = x.dringend || a.dringend;
      if (a.notiz && !(x.notiz || '').includes(a.notiz)) x.notiz = [x.notiz, a.notiz].filter(Boolean).join(' · ');
    } else d.offen.push({ ...a, wunsch: (a.von || []).length > 0 && a.von.every(v => KINDER.includes(v)) });
  }
  else if (op.t === 'upd') { const x = it(op.id); if (x) Object.assign(x, op.f); if (x && x.m < 1) x.m = 1; }
  else if (op.t === 'del') { d.offen = d.offen.filter(x => x.id !== op.id); }
  else if (op.t === 'wagen') { const x = it(op.id); if (x) { if (op.an) x.w = { s: op.s, t: op.zeit, wer: op.wer }; else delete x.w; } }
  else if (op.t === 'nicht') { const x = it(op.id); if (x) { x.nicht = { ...(x.nicht || {}) }; if (op.an) x.nicht[op.laden] = op.zeit; else delete x.nicht[op.laden]; } }
  else if (op.t === 'start') { d.laufend[op.sid] = { laden: op.laden, wer: op.wer, start: op.zeit }; }
  else if (op.t === 'abbruch') { delete d.laufend[op.sid]; d.offen.forEach(x => { if (x.w && x.w.s === op.sid) delete x.w; }); }
  else if (op.t === 'ende') {
    const s = d.laufend[op.sid] || op.s; if (!s) return;
    const gek = d.offen.filter(x => x.w && x.w.s === op.sid).sort((a, b) => (a.w.t || '').localeCompare(b.w.t || ''));
    const rest = d.offen.filter(x => !(x.w && x.w.s === op.sid));
    d.verlauf.unshift({ id: op.sid, laden: s.laden, wer: s.wer, start: s.start, ende: op.zeit, betrag: op.betrag || null,
      gekauft: gek.map(x => ({ n: x.n, m: x.m, von: x.von })), offen: rest.filter(x => !x.w).map(x => ({ n: x.n, m: x.m })) });
    d.verlauf = d.verlauf.slice(0, 200);
    gek.forEach((x, i) => {
      const key = x.pid || slug(x.n); d.haeufig[key] = (d.haeufig[key] || 0) + 1;
      if (ladenOf(s.laden).lernt === false) return;
      const r = gek.length > 1 ? i / (gek.length - 1) : .5, L = d.lauf[s.laden] = d.lauf[s.laden] || {};
      L[key] = L[key] == null ? r : L[key] * .6 + r * .4;
      const kk = '#' + katEff(x); L[kk] = L[kk] == null ? r : L[kk] * .7 + r * .3;
    });
    d.offen = rest; delete d.laufend[op.sid];
  }
  else if (op.t === 'kat') { const v = d.katalog.find(p => p.id === op.p.id); if (v) v.k = op.p.k; else d.katalog.push(op.p); }
  else if (op.t === 'push') { d.push = d.push.filter(p => p.sub.endpoint !== op.sub.endpoint); d.push.push({ wer: op.wer, sub: op.sub }); }
  d.geaendert = new Date().toISOString();
}

/* ---------- Laden & Speichern ---------- */
async function laden(still) {
  if (!Store.ready()) { modus = 'lokal'; if (!still) status('Nur auf diesem Gerät – Zugang im ⚙️ der Startseite eintragen', 'warn'); return; }
  try {
    if (!still) status('⟳ lädt …', 'busy');
    const r = await Store.getJSON(DATEI);
    if (r.sha !== sha) { doc = r.data; sha = r.sha; ls.get(LS_OFFEN, []).forEach(op => anwenden(doc, op)); }
    modus = 'github';
  } catch (e) {
    if (e.status === 404) { modus = 'github'; sha = null; if (!doc.offen) doc = leer(); }
    else { status(e.status === 401 ? '⚠ Token ungültig' : '⚠ offline – Änderungen werden nachgeschickt', 'warn'); ls.set(LS_DOC, doc); return; }
  }
  await offeneSenden(); await siriImport();
  status('✓ aktuell', 'ok');
  ls.set(LS_DOC, doc);
}
async function speichern(ops, msg) {
  ops.forEach(op => anwenden(doc, op)); ls.set(LS_DOC, doc); render(); badge();
  const offen = ls.get(LS_OFFEN, []); offen.push(...ops); ls.set(LS_OFFEN, offen);
  if (Store.ready()) await offeneSenden(msg); else status('✓ auf diesem Gerät gespeichert', 'ok');
}
async function offeneSenden(msg) {
  const offen = ls.get(LS_OFFEN, []); if (!offen.length || sendet || !Store.ready()) return;
  sendet = true; status('⟳ speichert …', 'busy');
  try {
    for (let v = 0; v < 5; v++) {
      try { sha = await Store.putJSON(DATEI, doc, sha, msg || `Einkauf: ${offen.length} Änderung(en)`); ls.set(LS_OFFEN, []); modus = 'github'; status('✓ gespeichert', 'ok'); return; }
      catch (e) {
        if (e.status === 409 || e.status === 422) { try { const r = await Store.getJSON(DATEI); doc = r.data; sha = r.sha; } catch (e2) { if (e2.status === 404) { doc = leer(); sha = null; } else throw e2; } offen.forEach(op => anwenden(doc, op)); continue; }
        throw e;
      }
    }
    status('⚠ Speichern nicht möglich – wird erneut versucht', 'warn');
  } catch (e) { status('⚠ offline – wird nachgeschickt, sobald Netz da ist', 'warn'); }
  finally { sendet = false; ls.set(LS_DOC, doc); render(); badge(); }
}
addEventListener('online', () => offeneSenden());

/* Live-Abgleich: alle 8 s (beim Einkaufen) bzw. 20 s, solange die Liste offen ist */
function poll() {
  clearTimeout(pollT);
  if (document.body.dataset.view !== 'shopping') return;
  pollT = setTimeout(async () => {
    if (!document.hidden && !sendet && Store.ready()) {
      if (ls.get(LS_OFFEN, []).length) await offeneSenden();
      else { try { const r = await Store.getJSON(DATEI); if (r.sha !== sha) { doc = r.data; sha = r.sha; ls.set(LS_DOC, doc); render(); badge(); } status('✓ aktuell', 'ok'); } catch {} }
    }
    poll();
  }, meineSid() ? 8000 : 20000);
}

/* ---------- Siri: Issues „Einkauf …“ übernehmen ---------- */
async function siriImport() {
  let list; try { list = (await Store.issues()).filter(i => /^einkauf/i.test(i.title || '')); } catch { return; }
  if (!list.length) return;
  const ops = [];
  for (const i of list) {
    const f = {}; (i.body || '').split(/\r?\n/).forEach(l => { const m = l.match(/^\s*([A-Za-zäöüÄÖÜ ]+)\s*:\s*(.*)$/); if (m) f[m[1].trim().toLowerCase()] = m[2].trim(); });
    const namen = String(f.produkt || f.was || f.text || i.title.replace(/^einkauf\s*[:\-–]?\s*/i, '')).split(/\s*(?:,|\bund\b)\s*/i).map(s => s.trim()).filter(Boolean);
    const m = parseInt(f.menge, 10) || 1, wer = PERSONEN.find(p => new RegExp(p, 'i').test(f.person || f.wer || '')) || personAus(f.person || f.wer) || '';
    zerlegen(namen.join(', ')).flatMap(([n, mm]) => { const ws = n.split(/\s+/); return !findeProdukt(n) && ws.length > 1 && ws.every(w => findeProdukt(w)) ? ws.map(w => [w, mm]) : [[n, mm]]; }).forEach(([n, mm]) => ops.push({ t: 'add', it: neuesItem(n, Math.min(99, Math.max(1, mm || m)), wer, f.notiz || '', /ja|dringend|!/i.test(f.dringend || '')) }));
    Store.closeIssue(i.number, 'In die Einkaufsliste übernommen ✓').catch(() => {});
  }
  if (ops.length) { ops.forEach(op => anwenden(doc, op)); const o = ls.get(LS_OFFEN, []); o.push(...ops); ls.set(LS_OFFEN, o); await offeneSenden('Einkauf: per Siri ergänzt'); }
}
/* „Einmal Milch zehn Eier“ / „2 Milch und Brot“ → [['Milch',1],['Eier',10],…] */
const ZW = { ein: 1, eine: 1, einen: 1, einmal: 1, zwei: 2, zweimal: 2, drei: 3, dreimal: 3, vier: 4, viermal: 4, fünf: 5, fünfmal: 5, sechs: 6, sechsmal: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, zwölf: 12, zwanzig: 20 };
const EINH = /^(x|×|mal|stück|stk|packung|packungen|pck|flasche|flaschen|dose|dosen|beutel|tüte|tüten|kiste|kisten|glas|gläser)$/i;
function zerlegen(txt) {
  const out = [];
  String(txt).split(/\s*(?:,|;|\bund\b|\bsowie\b|\n)\s*/i).map(x => x.trim()).filter(Boolean).forEach(seg => {
    let cur = null;
    seg.split(/\s+/).forEach(w => {
      const lw = w.toLowerCase().replace(/[.!?]$/, ''), d = lw.match(/^(\d+)(x|×)?$/);
      const q = d ? +d[1] : ZW[lw];
      if (q) { if (cur && cur[0].length) out.push(cur); cur = [[], q]; return; }
      if (cur && !cur[0].length && EINH.test(lw)) return;
      if (!cur) cur = [[], 0];
      cur[0].push(w.replace(/[.!?]$/, ''));
    });
    if (cur && cur[0].length) out.push(cur);
  });
  return out.map(([w, q]) => [w.join(' '), q]);
}
function personAus(s) { s = String(s || '').toLowerCase(); if (/mama|mami/.test(s)) return 'Steffi'; if (/papa|papi/.test(s)) return 'Daniel'; return ''; }
function neuesItem(n, m = 1, wer = ich(), notiz = '', dringend = false) {
  const p = findeProdukt(n);
  return { id: uid(), pid: p ? p.id : '', n: p ? p.n : n.charAt(0).toUpperCase() + n.slice(1), k: p ? (p.k === 'sonst' ? ratKat(p.n) : p.k) : ratKat(n), m, von: wer ? [wer] : [], notiz, dringend, t: new Date().toISOString() };
}

/* ---------- Sortierung nach Laufweg ---------- */
function score(x, laden) {
  const L = ladenOf(laden).lernt === false ? {} : (doc.lauf || {})[laden] || {}, key = x.pid || slug(x.n), st = ladenOf(laden).start;
  const kk = katEff(x), kpos = (st.indexOf(kk) + .5) / st.length;
  if (L[key] != null) return L[key];
  if (L['#' + kk] != null) return L['#' + kk];
  return kpos;
}
const nichtHier = (x, laden) => !!(x.nicht && x.nicht[laden]);
const sortiert = (l, laden) => [...l].sort((a, b) => (nichtHier(a, laden) - nichtHier(b, laden)) || (b.dringend - a.dringend) || (andererLaden(b, laden) - andererLaden(a, laden)) || score(a, laden) - score(b, laden) || a.n.localeCompare(b.n));
const andererLaden = (x, laden) => !!(x.nicht && Object.keys(x.nicht).some(k => k !== laden));

/* ---------- Darstellung ---------- */
const menge = x => (x.m > 1 ? `<b class="mg">${x.m}×</b> ` : '');
const nichtTxt = (x, laden) => { const k = Object.keys(x.nicht || {}).filter(l => l !== laden); const hier = laden && x.nicht && x.nicht[laden]; return (hier ? `<span class="nb">🚫 gab es hier nicht</span>` : '') + (k.length ? `<span class="nb">nicht bei ${k.map(l => ladenOf(l).n).join(', ')}</span>` : ''); };
const vonTxt = x => (x.von || []).length ? `<span class="von">${x.wunsch ? '💖 Wunsch · ' : ''}${esc(x.von.join(', '))}</span>` : '';
const dauer = (a, b) => { const m = Math.max(1, Math.round((new Date(b) - new Date(a)) / 6e4)); return m < 60 ? `${m} Min` : `${Math.floor(m / 60)} Std ${m % 60} Min`; };
const datum = s => new Date(s).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });
const euro = v => v == null || v === '' ? '' : Number(v).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });

function render() {
  const sec = $('#shopping'); if (!sec || sec.style.display === 'none') return;
  $$('.sh-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const lauf = Object.entries(doc.laufend || {}).filter(([s, v]) => s !== meineSid() && Date.now() - new Date(v.start) < 4 * 36e5);
  $('#shLaufend').innerHTML = lauf.map(([s, v]) => `<div class="sh-live">🛒 <b>${esc(v.wer || 'Jemand')}</b> kauft gerade bei ${esc(ladenOf(v.laden).n)} ein · seit ${dauer(v.start, new Date())}</div>`).join('');
  const m = $('#shMain');
  if (fertig) m.innerHTML = erledigtHTML(fertig);
  else if (tab === 'liste') m.innerHTML = listeHTML();
  else if (tab === 'einkauf') m.innerHTML = einkaufHTML();
  else m.innerHTML = verlaufHTML();
  wakeLock();
}

function listeHTML() {
  const offen = (doc.offen || []).filter(x => !x.w);
  const imWagen = (doc.offen || []).filter(x => x.w);
  const anz = {}; offen.forEach(x => { const k = x.pid || slug(x.n); anz[k] = (anz[k] || 0) + x.m; });
  const gruppen = KAT.map(K => ({ K, l: offen.filter(x => katEff(x) === K.k).sort((a, b) => (b.dringend - a.dringend) || a.n.localeCompare(b.n)) })).filter(g => g.l.length);
  const kat = katalog(), haeufig = Object.entries(doc.haeufig || {}).sort((a, b) => b[1] - a[1]).map(([k]) => kat.find(p => p.id === k)).filter(Boolean).slice(0, 10);
  const kachel = p => `<button class="sh-k${anz[p.id] ? ' auf' : ''}" data-add="${esc(p.id)}">${esc(p.n)}${anz[p.id] ? `<i>${anz[p.id]}</i>` : ''}</button>`;
  return `<form class="sh-add" id="shAdd" autocomplete="off">
      <input name="n" list="shDL" placeholder="Was fehlt? z. B. Milch" enterkeyhint="done" autocapitalize="sentences">
      <input name="m" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Menge">
      <button class="pille" type="submit">+</button>
      <datalist id="shDL">${kat.map(p => `<option value="${esc(p.n)}">`).join('')}</datalist>
      <div class="sh-neu" hidden><span>Neues Produkt – Kategorie:</span><select name="k">${KAT.map(K => `<option value="${K.k}"${K.k === 'sonst' ? ' selected' : ''}>${K.e} ${K.n}</option>`).join('')}</select><label><input type="checkbox" name="merk" checked> dauerhaft in die Auswahl</label></div>
    </form>
    <h2 class="sh-h">Auf der Liste <small>${offen.length ? offen.length + (offen.length === 1 ? ' Produkt' : ' Produkte') + ' · Name antippen = Bereich ändern' : 'leer'}</small></h2>
    ${gruppen.length ? gruppen.map(g => `<section class="sh-gr"><h3>${g.K.e} ${g.K.n}</h3>${g.l.map(x => `
      <div class="sh-z${x.dringend ? ' dr' : ''}" data-id="${x.id}"><div class="sh-zi">
        <div class="sh-n" data-kat title="antippen: Bereich ändern"><b>${esc(x.n)}</b>${x.notiz ? `<span class="nz">📝 ${esc(x.notiz)}</span>` : ''}${vonTxt(x)}${nichtTxt(x)}</div>
        <div class="sh-st"><button data-m="-1" aria-label="weniger">−</button><span>${x.m}</span><button data-m="1" aria-label="mehr">+</button></div>
        <button class="sh-ic${x.dringend ? ' an' : ''}" data-dr aria-label="dringend">❗</button><button class="sh-ic" data-nz aria-label="Notiz">📝</button>
      </div><button class="sh-weg" data-del>Entfernen</button></div>`).join('')}</section>`).join('')
      : '<p class="sh-leer">Noch nichts auf der Liste – unten antippen oder oben eintippen.</p>'}
    ${imWagen.length ? `<p class="sh-hin">🛒 ${imWagen.length} Produkt(e) liegen gerade bei ${esc([...new Set(imWagen.map(x => x.w.wer || 'jemandem'))].join(', '))} im Wagen.</p>` : ''}
    <h2 class="sh-h">Produkte <small>antippen = auf die Liste</small></h2>
    ${haeufig.length ? `<section class="sh-kat"><h3>⭐ Häufig gekauft</h3><div class="sh-ks">${haeufig.map(kachel).join('')}</div></section>` : ''}
    ${KAT.map(K => { const l = kat.filter(p => katEff(p) === K.k); return l.length ? `<section class="sh-kat"><h3>${K.e} ${K.n}</h3><div class="sh-ks">${l.map(kachel).join('')}</div></section>` : ''; }).join('')}`;
}

function einkaufHTML() {
  const sid = meineSid();
  if (!sid) return `<h2 class="sh-h">Wo kaufst du ein?</h2>
    <div class="sh-laeden">${LAEDEN.map(l => `<button class="sh-laden" data-start="${l.id}" style="--c:${l.c}"><b>${l.n}</b><span>${esc(l.o)}</span></button>`).join('')}</div>
    <p class="sh-leer">${(doc.offen || []).filter(x => !x.w).length} Produkte stehen auf der Liste. Bei REWE, LIDL und ALDI lernt die App die Reihenfolge bei jedem Einkauf dazu.</p>`;
  const s = doc.laufend[sid], L = ladenOf(s.laden);
  const offen = sortiert((doc.offen || []).filter(x => !x.w), s.laden);
  const meinW = (doc.offen || []).filter(x => x.w && x.w.s === sid).sort((a, b) => (b.w.t || '').localeCompare(a.w.t || ''));
  const andereW = (doc.offen || []).filter(x => x.w && x.w.s !== sid);
  const zeile = (x, art) => `<div class="sh-e ${art}${x.dringend ? ' dr' : ''}${x.wunsch ? ' wu' : ''}" data-id="${x.id}">
      <button class="sh-tap" data-wagen>${art === 'wagen' ? '✓' : '○'}</button>
      <div class="sh-n" data-wagen><b>${menge(x)}${esc(x.n)}</b>${x.notiz ? `<span class="nz">📝 ${esc(x.notiz)}</span>` : ''}${vonTxt(x)}${art === 'offen' ? nichtTxt(x, s.laden) : ''}${art === 'andere' ? `<span class="von">bei ${esc(x.w.wer || 'jemandem')} im Wagen</span>` : ''}</div>
      ${art === 'offen' ? `<button class="sh-nicht${x.nicht && x.nicht[s.laden] ? ' an' : ''}" data-nicht>gab es<br>nicht</button>` : ''}</div>`;
  return `<div class="sh-lk" style="--c:${L.c}"><b>${L.n}</b> ${esc(L.o)} · seit ${dauer(s.start, new Date())}<button class="sh-abbr" data-abbruch>abbrechen</button></div>
    ${offen.length ? (() => { let letzte = ''; return offen.map(x => { const K = katOf(katEff(x)); const h = !nichtHier(x, s.laden) && K.k !== letzte ? `<h3 class="sh-bereich">${K.e} ${K.n}</h3>` : ''; if (!nichtHier(x, s.laden)) letzte = K.k; return h + zeile(x, 'offen'); }).join(''); })() : '<p class="sh-leer">🎉 Alles im Wagen!</p>'}
    ${andereW.length ? `<h3 class="sh-sub">Bei den anderen im Wagen</h3>${andereW.map(x => zeile(x, 'andere')).join('')}` : ''}
    ${meinW.length ? `<h3 class="sh-sub">Im Wagen (${meinW.length})</h3>${meinW.map(x => zeile(x, 'wagen')).join('')}` : ''}
    <div class="sh-fuss"><button class="pille sh-ende" data-ende>Einkauf beenden ✓</button></div>`;
}

function erledigtHTML(v) {
  const L = ladenOf(v.laden);
  return `<div class="sh-fertig"><div class="sh-fk" style="--c:${L.c}"><h2>✓ Einkauf erledigt</h2>
    <p><b>${L.n}</b> ${esc(L.o)} · ${datum(v.ende)} · ${dauer(v.start, v.ende)} · ${esc(v.wer || '')}${v.betrag ? ` · <b>${euro(v.betrag)}</b>` : ''}</p></div>
    <h3 class="sh-sub">Im Wagen (${v.gekauft.length})</h3><ul class="sh-ul">${v.gekauft.map(x => `<li>✓ ${x.m > 1 ? x.m + '× ' : ''}${esc(x.n)}</li>`).join('') || '<li>–</li>'}</ul>
    ${v.offen.length ? `<h3 class="sh-sub">Bleibt offen für den nächsten Einkauf (${v.offen.length})</h3><ul class="sh-ul off">${v.offen.map(x => `<li>○ ${x.m > 1 ? x.m + '× ' : ''}${esc(x.n)}</li>`).join('')}</ul>` : '<p class="sh-leer">Nichts offen geblieben 🎉</p>'}
    <div class="sh-fuss"><button class="pille" data-fertig>Fertig</button></div></div>`;
}

function verlaufHTML() {
  const V = doc.verlauf || [];
  if (!V.length) return '<p class="sh-leer">Noch keine Einkäufe abgeschlossen.</p>';
  const monate = {}; V.forEach(v => { const k = v.ende.slice(0, 7); (monate[k] = monate[k] || { s: 0, n: 0, l: [] }).l.push(v); if (v.betrag) monate[k].s += Number(v.betrag); monate[k].n++; });
  return Object.entries(monate).map(([k, M]) => `<section class="sh-mon"><h3>${new Date(k + '-01').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}<small>${M.n} Einkäufe${M.s ? ' · ' + euro(M.s) : ''}</small></h3>
    ${M.l.map(v => `<details class="sh-v"><summary><b style="color:${ladenOf(v.laden).c}">${ladenOf(v.laden).n}</b> ${datum(v.ende)} · ${esc(v.wer || '')} · ${v.gekauft.length} Produkte${v.betrag ? ' · ' + euro(v.betrag) : ''}</summary>
      <p>${v.gekauft.map(x => (x.m > 1 ? x.m + '× ' : '') + esc(x.n)).join(', ')}</p>${v.offen.length ? `<p class="off">offen geblieben: ${v.offen.map(x => esc(x.n)).join(', ')}</p>` : ''}</details>`).join('')}</section>`).join('');
}

/* ---------- Bildschirm anlassen beim Einkaufen ---------- */
async function wakeLock() {
  const an = !!meineSid() && tab === 'einkauf' && document.body.dataset.view === 'shopping' && !document.hidden;
  try {
    if (an && !wake && navigator.wakeLock) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
    else if (!an && wake) { await wake.release(); wake = null; }
  } catch { wake = null; }
}
document.addEventListener('visibilitychange', () => { wakeLock(); if (!document.hidden) poll(); });

/* ---------- Bedienung ---------- */
let undo = null;
function toast(t, rueck) {
  const el = $('#shToast'); el.innerHTML = `<span>${t}</span>${rueck ? '<button>Rückgängig</button>' : ''}`; el.classList.add('show');
  undo = rueck || null; clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('show'); undo = null; }, 5000);
}
function hinzufuegen(n, m = 1, k, merk) {
  n = String(n || '').trim(); if (!n) return;
  if (!ich()) return werBistDu(() => hinzufuegen(n, m, k, merk));
  const ops = [], p = findeProdukt(n);
  if (!p && merk) { const np = { id: slug(n), n: n.charAt(0).toUpperCase() + n.slice(1), k: k || 'sonst', von: ich() }; ops.push({ t: 'kat', p: np }); }
  const it = neuesItem(n, m); if (!p && k) it.k = k;
  ops.push({ t: 'add', it });
  speichern(ops, `Einkauf: ${it.n} (${ich()})`);
  toast(`${it.m > 1 ? it.m + '× ' : ''}${esc(it.n)} steht auf der Liste`);
}

function binde() {
  const sec = $('#shopping');
  $('#shBack').onclick = () => { Regal && Regal.show ? Regal.show('spines') : null; clearTimeout(pollT); wakeLock(); };
  $('#shSet').onclick = einstellungen;
  $$('.sh-tabs button').forEach(b => b.onclick = () => { $('#shToast').classList.remove('show'); tab = b.dataset.tab; fertig = null; render(); poll(); window.scrollTo(0, 0); $('#shMain').scrollTop = 0; });
  $('#shToast').onclick = e => { if (e.target.tagName === 'BUTTON' && undo) { const u = undo; undo = null; $('#shToast').classList.remove('show'); u(); } };

  sec.addEventListener('input', e => {
    if (e.target.name !== 'n' || !e.target.closest('#shAdd')) return;
    const v = e.target.value.trim(); $('#shAdd .sh-neu').hidden = !v || !!findeProdukt(v); if (v && !findeProdukt(v)) $('#shAdd select[name=k]').value = ratKat(v);
  });
  sec.addEventListener('submit', e => {
    if (!e.target.closest('#shAdd')) return; e.preventDefault();
    const f = e.target, n = f.n.value; hinzufuegen(n, Math.max(1, parseInt(f.m.value, 10) || 1), f.k.value, f.merk.checked);
    setTimeout(() => { const g = $('#shAdd input[name=n]'); if (g) { g.value = ''; g.focus(); } }, 0);
  });
  sec.addEventListener('click', e => {
    const t = e.target, z = t.closest('[data-id]'), id = z && z.dataset.id, x = id && (doc.offen || []).find(y => y.id === id);
    if (t.closest('[data-add]')) { const p = katalog().find(q => q.id === t.closest('[data-add]').dataset.add); if (p) hinzufuegen(p.n); return; }
    if (t.closest('[data-start]')) return starten(t.closest('[data-start]').dataset.start);
    if (t.closest('[data-abbruch]')) { const sid = meineSid(); if (sid && confirmBox('Einkauf abbrechen? Alles im Wagen kommt zurück auf die Liste.')) { speichern([{ t: 'abbruch', sid }], 'Einkauf abgebrochen'); ls.set(LS_SID, ''); } return; }
    if (t.closest('[data-ende]')) return beenden();
    if (t.closest('[data-fertig]')) { fertig = null; tab = 'liste'; render(); return; }
    if (!x) return;
    if (t.closest('[data-m]')) { const d = +t.closest('[data-m]').dataset.m; if (x.m + d < 1) return loeschen(x); speichern([{ t: 'upd', id, f: { m: x.m + d } }]); return; }
    if (t.closest('[data-dr]')) { speichern([{ t: 'upd', id, f: { dringend: !x.dringend } }]); return; }
    if (t.closest('[data-nz]')) { const n = prompt(`Notiz zu ${x.n}:`, x.notiz || ''); if (n !== null) speichern([{ t: 'upd', id, f: { notiz: n.trim() } }]); return; }
    if (t.closest('[data-kat]')) return bereichWaehlen(x);
    if (t.closest('[data-del]')) return loeschen(x);
    if (t.closest('[data-nicht]')) { const s = doc.laufend[meineSid()]; if (s) speichern([{ t: 'nicht', id, laden: s.laden, an: !(x.nicht && x.nicht[s.laden]), zeit: new Date().toISOString() }]); return; }
    if (t.closest('[data-wagen]')) {
      const sid = meineSid(); if (!sid) return;
      if (x.w && x.w.s !== sid) return;
      const an = !x.w; speichern([{ t: 'wagen', id, s: sid, an, zeit: new Date().toISOString(), wer: ich() }]);
      if (navigator.vibrate) navigator.vibrate(15);
    }
  });
  /* Wischen nach links = entfernen (Planungsansicht) */
  let sx = 0, sy = 0, row = null, dx = 0;
  sec.addEventListener('touchstart', e => { row = e.target.closest('.sh-z'); if (!row || e.target.closest('button')) { row = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; }, { passive: true });
  sec.addEventListener('touchmove', e => { if (!row) return; dx = e.touches[0].clientX - sx; if (Math.abs(e.touches[0].clientY - sy) > Math.abs(dx)) { dx = 0; return; } row.firstElementChild.style.transform = `translateX(${Math.min(0, dx)}px)`; }, { passive: true });
  sec.addEventListener('touchend', () => { if (!row) return; const r = row; row = null; r.firstElementChild.style.transform = ''; if (dx < -90) { const x = (doc.offen || []).find(y => y.id === r.dataset.id); if (x) loeschen(x); } });
}
function bereichWaehlen(x) {
  const d = document.createElement('div'); d.className = 'sh-bw';
  d.innerHTML = `<div class="sh-bwk"><h3>${esc(x.n)} – in welchem Bereich?</h3><div>${KAT.map(K => `<button data-k="${K.k}"${katEff(x) === K.k ? ' class="an"' : ''}>${K.e} ${K.n}</button>`).join('')}</div><button class="sh-bwx">Abbrechen</button></div>`;
  document.body.appendChild(d);
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b) { const k = b.dataset.k, key = x.pid || slug(x.n); const ops = [{ t: 'upd', id: x.id, f: { k } }, { t: 'kat', p: { id: key, n: x.n, k, von: ich() } }]; speichern(ops, `Einkauf: ${x.n} → ${katOf(k).n}`); toast(`${esc(x.n)} steht jetzt bei ${katOf(k).e} ${katOf(k).n}`); }
    if (b || e.target === d || e.target.closest('.sh-bwx')) d.remove();
  });
}
function confirmBox(t) { return window.confirm(t); }
function loeschen(x) {
  const alt = JSON.parse(JSON.stringify(x));
  speichern([{ t: 'del', id: x.id }], `Einkauf: ${x.n} entfernt`);
  toast(`${esc(x.n)} entfernt`, () => speichern([{ t: 'add', it: alt }], `Einkauf: ${x.n} zurück`));
}
function starten(laden) {
  if (!ich()) return werBistDu(() => starten(laden));
  const sid = uid(); ls.set(LS_SID, sid);
  speichern([{ t: 'start', sid, laden, wer: ich(), zeit: new Date().toISOString() }], `Einkauf gestartet: ${ladenOf(laden).n}`);
  pushSenden(`${ich()} ist gerade im ${ladenOf(laden).n}`, 'Noch schnell etwas auf die Einkaufsliste setzen?');
  poll();
}
function beenden() {
  const sid = meineSid(); if (!sid) return;
  const s = doc.laufend[sid], m = $('#shDlg');
  const n = (doc.offen || []).filter(x => x.w && x.w.s === sid).length;
  m.innerHTML = `<form class="dlg sh-dlg"><h3>Einkauf beenden</h3><p>${n} Produkt(e) im Wagen bei ${ladenOf(s.laden).n}.</p>
    <label>Betrag laut Kassenbon (optional)<input name="b" inputmode="decimal" placeholder="z. B. 47,80 €"></label>
    <div class="knoepfe"><button type="button" class="abbr">Weiter einkaufen</button><button type="submit" class="ok">Abschließen ✓</button></div></form>`;
  m.hidden = false;
  m.querySelector('.abbr').onclick = () => { m.hidden = true; };
  m.querySelector('form').onsubmit = ev => {
    ev.preventDefault(); m.hidden = true;
    const b = parseFloat(String(ev.target.b.value).replace(/[^\d,.-]/g, '').replace(',', '.'));
    const zeit = new Date().toISOString();
    speichern([{ t: 'ende', sid, zeit, betrag: isFinite(b) ? Math.round(b * 100) / 100 : null, s }], `Einkauf beendet: ${ladenOf(s.laden).n}`);
    fertig = doc.verlauf.find(v => v.id === sid) || null; ls.set(LS_SID, ''); render();
  };
}

/* ---------- Wer bist du? / Einstellungen / Mitteilungen ---------- */
function werBistDu(weiter) {
  const m = $('#shDlg');
  m.innerHTML = `<div class="dlg sh-dlg"><h3>Wer bist du?</h3><p>Einmal pro Gerät – damit die anderen sehen, wer sich etwas gewünscht hat.</p>
    <div class="sh-wer">${PERSONEN.map(p => `<button class="pille" data-p="${p}">${p}</button>`).join('')}</div></div>`;
  m.hidden = false;
  m.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { ls.set(LS_ICH, b.dataset.p); m.hidden = true; render(); if (weiter) weiter(); });
}
function einstellungen() {
  const m = $('#shDlg'), push = 'PushManager' in window && 'serviceWorker' in navigator;
  m.innerHTML = `<div class="dlg sh-dlg"><h3>⚙️ THAETER shopping</h3>
    <p>Dieses Gerät gehört: <b>${esc(ich() || '–')}</b></p><div class="sh-wer">${PERSONEN.map(p => `<button class="pille${p === ich() ? ' on' : ''}" data-p="${p}">${p}</button>`).join('')}</div>
    <h4>🔔 Mitteilungen</h4><p class="klein">${push ? 'Bekomme einen Hinweis, wenn jemand einkaufen geht. Auf iPhone/iPad nur, wenn die App auf dem Home-Bildschirm liegt.' : 'Auf diesem Gerät nicht möglich – auf iPhone/iPad die App zuerst „Zum Home-Bildschirm“ hinzufügen und von dort öffnen.'}</p>
    ${push ? `<button class="pille" data-push>${typeof Notification !== 'undefined' && Notification.permission === 'granted' ? '✓ Mitteilungen aktiv – erneut verbinden' : 'Mitteilungen erlauben'}</button>` : ''}<p class="sh-perg klein"></p>
    <div class="knoepfe"><span></span><button type="button" class="abbr">Schließen</button></div></div>`;
  m.hidden = false;
  m.querySelector('.abbr').onclick = () => { m.hidden = true; };
  m.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { ls.set(LS_ICH, b.dataset.p); einstellungen(); render(); });
  const pb = m.querySelector('[data-push]'); if (pb) pb.onclick = () => pushAbo(m.querySelector('.sh-perg'));
}
const b64u = s => { const p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
async function pushAbo(out) {
  try {
    if (!ich()) { out.textContent = 'Bitte zuerst oben auswählen, wem das Gerät gehört.'; return; }
    const key = (window.REGAL_CONFIG || {}).vapid; if (!key) { out.textContent = 'Mitteilungen sind noch nicht eingerichtet.'; return; }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') { out.textContent = 'Mitteilungen wurden nicht erlaubt (in den Einstellungen des Geräts änderbar).'; return; }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(key) });
    await speichern([{ t: 'push', wer: ich(), sub: sub.toJSON() }], `Einkauf: Mitteilungen für ${ich()}`);
    out.textContent = '✓ Mitteilungen sind aktiv.';
  } catch (e) { out.textContent = 'Das hat nicht geklappt: ' + (e.message || e); }
}
async function pushSenden(titel, text) {
  if (!Store.ready() || !(doc.push || []).some(p => p.wer !== ich())) return;
  try { await Store.issue(`Push: ${titel}`, JSON.stringify({ wer: ich(), titel, text })); } catch {}
}

/* ---------- Öffnen, Badge ---------- */
function badge() { const b = $('#shBadge'); if (!b) return; const n = (doc.offen || []).filter(x => !x.w).length; b.textContent = n || ''; b.hidden = !n; }
async function oeffnen(neu) {
  if (!$('#shopping')._b) { binde(); $('#shopping')._b = 1; }
  Regal.show('shopping'); if (neu) { tab = 'liste'; fertig = null; } else if (meineSid()) tab = 'einkauf';
  render(); if (!ich()) werBistDu();
  if (neu) setTimeout(() => { const g = $('#shAdd input[name=n]'); if (g) g.focus(); }, 300);
  await laden(); render(); badge(); poll();
}
window.Shopping = { open: () => oeffnen(false), neu: () => oeffnen(true), get doc() { return doc; } };
badge();
setTimeout(() => { if (Store.ready()) laden(true).then(badge); }, 1500);
})();
