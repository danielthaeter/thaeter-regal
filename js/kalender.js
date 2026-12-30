/* Familienplaner 2027 */
(() => {
const $ = s => document.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = window.SYSTEM; let JAHR = new Date().getFullYear();
const BILDJAHR = 2027;   // Monatsfotos gibt es (noch) nur für 2027 – sie werden in jedem Jahr für den passenden Monat gezeigt
/* Feiertage Niedersachsen für jedes Jahr berechnen (Ostern nach Gauß/Meeus) */
const FTC = {};
function feiertageJahr(y) {
  if (FTC[y]) return FTC[y];
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const om = Math.floor((h + l - 7 * m + 114) / 31), od = ((h + l - 7 * m + 114) % 31) + 1, ostern = new Date(y, om - 1, od);
  const plus = n => { const t = new Date(ostern); t.setDate(t.getDate() + n); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
  return FTC[y] = { [`${y}-01-01`]: 'Neujahr', [plus(-2)]: 'Karfreitag', [plus(0)]: 'Ostersonntag', [plus(1)]: 'Ostermontag', [`${y}-05-01`]: 'Maifeiertag', [plus(39)]: 'Himmelfahrt', [plus(49)]: 'Pfingstsonntag', [plus(50)]: 'Pfingstmontag', [`${y}-10-03`]: 'Tag der Deutschen Einheit', [`${y}-10-31`]: 'Reformationstag', [`${y}-12-25`]: '1. Weihnachtstag', [`${y}-12-26`]: '2. Weihnachtstag' };
}
const FT = tag => feiertageJahr(+tag.slice(0, 4))[tag] || S.feiertage[tag];
const PERS = ['Alle', 'Steffi', 'Daniel', 'Julia', 'Sophia'];
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const LS_SPALTEN = 'regal.spalten', LS_LOKAL = 'regal.termine.lokal', LS_PENDING = 'regal.termine.offen';

/* ---------- Kategorien ---------- */
const KAT = [
  { k: 'auto', n: 'Auto/Standard', c: '#FFFFFF' },
  { k: 'praxis', n: 'Praxis', c: '#E0F2FE', w: ['praxis'] },
  { k: 'kosmetik', n: 'Kosmetik', c: '#F3E8FF', w: ['kosmetik'] },
  { k: 'arzt', n: 'Arzt', c: '#DCFCE7', w: ['arzt', 'augenarzt', 'zahnarzt', 'physio', 'derma', 'hno', 'gyn', 'implantat', 'j2', 'check'] },
  { k: 'emmy', n: 'Emmy', c: '#FFEDD5', w: ['emmy', 'tierarzt', 'hundefrisör', 'hundefriseur'] },
  { k: 'schule', n: 'Schule/Job', c: '#FEF3C7', w: ['bbs', 'sprechtag', 'elterngespräch', 'schule', 'praktikum', 'eisdiele', 'job', 'ergotherapie', 'kindergarten', 'schmetterlingspark', 'boldt'] },
  { k: 'klausur', n: 'Klausur', c: '#FFE4E6', w: ['klausur', 'klassenarbeit', 'prüfung', 'vokabeltest', '\\btest\\b'] },
  { k: 'urlaub', n: 'Urlaub', c: '#CCFBF1', w: ['urlaub', 'ausflug', 'konfirmation'] },
  { k: 'r1', n: 'Reserve 1', c: '#E0E7FF' },
  { k: 'r2', n: 'Reserve 2', c: '#ECFCCB' },
  { k: 'r3', n: 'Reserve 3', c: '#FDF2C4' }
];
const GEB = '#FCE7F3';
const ORDER = ['klausur', 'emmy', 'kosmetik', 'praxis', 'arzt', 'schule', 'urlaub'];
const katOf = k => KAT.find(x => x.k === k) || KAT[0];
function autoKat(text) {
  const t = String(text).toLowerCase();
  for (const k of ORDER) { const K = katOf(k); if (K.w.some(w => w.startsWith('\\') ? new RegExp(w, 'i').test(t) : t.includes(w))) return k; }
  return 'auto';
}
const katFor = e => e.kat && e.kat !== 'auto' ? e.kat : autoKat(e.text);

/* ---------- Datum ---------- */
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function heute() { const q = new URLSearchParams(location.search).get('heute'); return q ? parseISO(q) : new Date(); }
function kw(d) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y0) / 864e5 + 1) / 7); }
const kurz = s => { const d = parseISO(s); return `${WT[d.getDay()]} ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.`; };
const inFerien = s => S.ferien.find(f => s >= f[0] && s <= f[1]);

/* ---------- Daten & Sync ---------- */
let doc = { version: 1, termine: [], einstellungen: { reserve: ['Reserve 1', 'Reserve 2', 'Reserve 3'] } }, sha = null, modus = 'lokal', geladen = false;
const ls = Store.ls;
function status(t, art) { const el = $('#kStatus'); if (el) { el.textContent = t; el.dataset.art = art || ''; } }
function applyReserve() { const r = (doc.einstellungen && doc.einstellungen.reserve) || []; ['r1', 'r2', 'r3'].forEach((k, i) => { katOf(k).n = r[i] || `Reserve ${i + 1}`; }); }

async function laden(still) {
  if (Store.ready()) {
    try {
      if (!still) status('⟳ lädt …', 'busy');
      const r = await Store.getJSON('termine.json');
      doc = r.data; sha = r.sha; modus = 'github'; geladen = true;
      await offeneSenden();
      await siriImport();
      status('✓ aktuell', 'ok');
    } catch (e) {
      if (e.status === 404) { doc = { version: 1, termine: [], einstellungen: { reserve: ['Reserve 1', 'Reserve 2', 'Reserve 3'] } }; sha = null; modus = 'github'; geladen = true; status('Neue termine.json wird beim ersten Speichern angelegt', 'ok'); }
      else { const l = ls.get(LS_LOKAL, null); if (l && !geladen) doc = l; status(e.status === 401 ? '⚠ Token ungültig' : '⚠ offline – zeige letzten Stand', 'warn'); }
    }
  } else {
    doc = ls.get(LS_LOKAL, null) || doc; modus = 'lokal'; geladen = true;
    status('Nur auf diesem Gerät – Zugang im ⚙️ eintragen', 'warn');
  }
  ls.set(LS_LOKAL, doc); applyReserve();
}

/* Änderungen als Operationen – lassen sich bei Konflikten auf den neuesten Stand erneut anwenden */
function anwenden(d, op) {
  const L = d.termine;
  if (op.t === 'add') { if (!L.some(x => x.id === op.e.id)) L.push(op.e); }
  else if (op.t === 'upd') { const i = L.findIndex(x => x.id === op.e.id); if (i >= 0) L[i] = op.e; else L.push(op.e); }
  else if (op.t === 'del') { const i = L.findIndex(x => x.id === op.id); if (i >= 0) L.splice(i, 1); }
  else if (op.t === 'set') { d.einstellungen = { ...(d.einstellungen || {}), ...op.v }; }
  L.sort((a, b) => (a.datum + (a.zeit || '')).localeCompare(b.datum + (b.zeit || '')));
  d.geaendert = new Date().toISOString();
}
async function speichern(ops, msg) {
  ops.forEach(op => anwenden(doc, op)); ls.set(LS_LOKAL, doc); applyReserve(); render(); badge();
  if (modus !== 'github') { status('✓ auf diesem Gerät gespeichert', 'ok'); return; }
  const offen = ls.get(LS_PENDING, []); offen.push(...ops); ls.set(LS_PENDING, offen);
  await offeneSenden(msg);
}
let sendet = false;
async function offeneSenden(msg) {
  const offen = ls.get(LS_PENDING, []); if (!offen.length || sendet || !Store.ready()) return;
  sendet = true; status('⟳ speichert …', 'busy');
  try {
    for (let v = 0; v < 4; v++) {
      try {
        sha = await Store.putJSON('termine.json', doc, sha, msg || `Planer: ${offen.length} Änderung(en)`);
        ls.set(LS_PENDING, []); status('✓ gespeichert', 'ok'); return;
      } catch (e) {
        if (e.status === 409 || e.status === 422) { const r = await Store.getJSON('termine.json'); doc = r.data; sha = r.sha; offen.forEach(op => anwenden(doc, op)); continue; }
        throw e;
      }
    }
    status('⚠ Speichern nicht möglich – bitte erneut versuchen', 'warn');
  } catch (e) { status('⚠ offline – wird später gespeichert', 'warn'); }
  finally { sendet = false; ls.set(LS_LOKAL, doc); render(); badge(); }
}

/* ---------- Siri-Eingang (GitHub-Issues mit Titel „Termin …“) ---------- */
const MONMAP = { januar: 1, jan: 1, februar: 2, feb: 2, märz: 3, maerz: 3, mär: 3, april: 4, apr: 4, mai: 5, juni: 6, jun: 6, juli: 7, jul: 7, august: 8, aug: 8, september: 9, sep: 9, sept: 9, oktober: 10, okt: 10, november: 11, nov: 11, dezember: 12, dez: 12 };
function datumAus(s) {
  if (!s) return null; s = String(s).trim().toLowerCase();
  let m = s.match(/(\d{4})-(\d{2})-(\d{2})/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = s.match(/(\d{1,2})\.\s*(\d{1,2})\.(?:\s*(\d{2,4}))?/); if (m) { const y = m[3] ? (m[3].length === 2 ? '20' + m[3] : m[3]) : JAHR; return `${y}-${pad(m[2])}-${pad(m[1])}`; }
  m = s.match(/(\d{1,2})\.?\s+([a-zäö]+)\.?(?:\s+(\d{4}))?/); if (m && MONMAP[m[2]]) return `${m[3] || JAHR}-${pad(MONMAP[m[2]])}-${pad(m[1])}`;
  return null;
}
function personAus(s) {
  s = String(s || '').toLowerCase();
  if (/mama|mami|steffi|stefanie|stephanie/.test(s)) return 'Steffi';
  if (/papa|papi|daniel/.test(s)) return 'Daniel';
  if ((/julia/.test(s) && /sophia/.test(s)) || /beide|mädels|maedels|mädchen|kinder|zwillinge|töchter/.test(s)) return 'J&S';
  if (/julia/.test(s)) return 'Julia';
  if (/sophia/.test(s)) return 'Sophia';
  return 'Alle';
}
function siriParse(issue) {
  const body = (issue.body || '').trim(); let f = {};
  try { const j = JSON.parse(body); if (j && typeof j === 'object') f = Object.fromEntries(Object.entries(j).map(([k, v]) => [k.toLowerCase(), v])); } catch {
    body.split(/\r?\n/).forEach(l => { const m = l.match(/^\s*([A-Za-zäöüÄÖÜ ]+)\s*:\s*(.+)$/); if (m) f[m[1].trim().toLowerCase()] = m[2].trim(); });
  }
  const text = f.text || f.was || f.termin || issue.title.replace(/^termin\s*[:\-–]?\s*/i, '').trim();
  const datum = datumAus(f.datum || f.am || f.wann || issue.title);
  if (!datum || !text) return null;
  const bis = datumAus(f.bis);
  let zeit = f.uhrzeit || f.zeit || ''; const zm = String(zeit).match(/(\d{1,2})(?:\s*[:.]\s*(\d{2}))?/); zeit = zm && +zm[1] < 24 ? `${pad(zm[1])}:${zm[2] || '00'}` : '';
  const geb = /geburtstag/i.test(f.art || f.typ || '');
  return { datum, bis: bis && bis > datum ? bis : '', zeit, text: String(text).slice(0, 200), person: geb ? 'Alle' : personAus(f.person || f.für || f.fuer || f.wer), geb };
}
async function siriImport() {
  if (modus !== 'github') return;
  let list; try { list = (await Store.issues()).filter(i => /^termin/i.test(i.title || '')); } catch { return; }
  for (const i of list) {
    const p = siriParse(i);
    if (!p) { await Store.closeIssue(i.number, 'Konnte keinen Termin erkennen (Datum oder Text fehlt). Bitte im Planer von Hand eintragen.').catch(() => {}); continue; }
    const ops = (p.person === 'J&S' ? ['Julia', 'Sophia'] : [p.person]).map(pers => ({ t: 'add', e: neu({ typ: p.geb ? 'geburtstag' : 'termin', person: pers, datum: p.datum, bis: p.bis, zeit: p.zeit, text: p.text, quelle: 'siri' }) }));
    ops.forEach(op => anwenden(doc, op));
    const offen = ls.get(LS_PENDING, []); offen.push(...ops); ls.set(LS_PENDING, offen);
    await Store.closeIssue(i.number, `Übernommen ✓ ${kurz(p.datum)} · ${p.person} · ${p.text}`).catch(() => {});
  }
  if (list.length) await offeneSenden('Siri-Termine übernommen');
}

const neu = o => { const e = { id: 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...o }; Object.keys(e).forEach(k => { if (e[k] === '' || e[k] == null) delete e[k]; }); return e; };

/* ---------- Einträge je Tag ---------- */
function eintraege(tag, person) {
  const out = [];
  for (const e of doc.termine) {
    if (e.person !== person) continue;
    if (e.typ === 'geburtstag' && !e.bis) { if (e.datum.slice(5) === tag.slice(5)) out.push({ e, start: true, ende: true, mehr: false }); continue; }
    const von = e.datum, bis = e.bis || e.datum;
    if (tag < von || tag > bis) continue;
    out.push({ e, start: tag === von, ende: tag === bis, mehr: !!e.bis && e.bis !== e.datum });
  }
  let slot = 0; out.forEach(x => { if (x.mehr) x.slot = slot++; });
  out.sort((a, b) => (a.e.typ === 'geburtstag' ? '0' : '1' + (a.e.zeit || '99')).localeCompare(b.e.typ === 'geburtstag' ? '0' : '1' + (b.e.zeit || '99')));
  return out;
}
function abfall(tag) {
  const v = S.abfall[tag]; if (!v) return null;
  return { codes: v.replace('*', '').split(''), versch: v.includes('*') };
}
function chip(x, tag, opts = {}) {
  const e = x.e, geb = e.typ === 'geburtstag';
  const farbe = geb ? GEB : katOf(katFor(e)).c;
  const cls = ['ev', geb ? 'geb' : '', farbe === '#FFFFFF' ? 'weiss' : '', x.mehr ? 'multi' : '', x.mehr && x.start ? 's' : '', x.mehr && x.ende ? 'e' : '', x.mehr && !x.start && !x.ende ? 'm' : ''].filter(Boolean).join(' ');
  const zeige = !x.mehr || x.start || tag.endsWith('-01') || parseISO(tag).getDay() === 1;
  const txt = geb ? `${esc(e.text)} ❤️` : `${e.zeit ? `<b>${esc(e.zeit)}</b> ` : ''}${esc(e.text)}`;
  const st = x.mehr && !opts.druck ? `<span class="streifen${x.start ? ' s' : ''}${x.ende ? ' e' : ''}" style="--k:${farbe};--i:${x.slot || 0}"></span>` : '';
  if (x.mehr && !zeige) return opts.druck ? `<span class="ev" style="--k:${farbe}">↳</span>` : st;
  return st + `<button class="${cls}" style="--k:${farbe}" data-id="${esc(e.id)}" data-tag="${tag}">${txt}</button>`;
}
function muellChips(tag, druck) {
  const a = abfall(tag); if (!a) return '';
  return `<button class="muell" data-muell="${tag}" title="${a.codes.map(c => S.tonnen[c].n).join(', ')}">${a.codes.map(c => `<span>${S.tonnen[c].e}${druck ? '' : `<i>${S.tonnen[c].n}</i>`}</span>`).join('')}${a.versch ? '<em>Verschiebung</em>' : ''}</button>`;
}

/* ---------- Ansicht ---------- */
let monat = 1;
function startMonat() { const h = heute(); JAHR = h.getFullYear(); return h.getMonth() + 1; }
function spalten() {
  let s = ls.get(LS_SPALTEN, null);
  if (!Array.isArray(s) || !s.length) s = innerWidth < 600 ? ['Alle', 'Steffi'] : PERS.slice();
  return PERS.filter(p => s.includes(p));
}

let bilderText = null;
async function bilder() {
  const box = $('#kFotos'); const m = pad(monat);
  if (!bilderText && Store.ready()) { try { bilderText = await (await fetch(await Store.url('kalender/bilder.json'))).json(); } catch { bilderText = {}; } }
  const caps = (bilderText && bilderText[m]) || ['', '', ''];
  box.innerHTML = [1, 2, 3, 4].map(i => `<button class="pol" data-i="${i}" aria-label="Foto ${i} vergrößern"><span class="img" data-bild="kalender/${BILDJAHR}-${m}-${i}.jpg"></span><span class="cap">${esc(caps[i - 1] || '')}</span></button>`).join('') + `<div class="k-pillen"><button class="pille" data-act="moments">‹ zurück</button><button class="pille kradio" data-act="radio" aria-pressed="${$('#radioBtn') ? $('#radioBtn').getAttribute('aria-pressed') : 'false'}"><span class="radio-lbl">${$('#radioLbl') ? esc($('#radioLbl').textContent.replace('90s Radio', 'Radio')) : 'Radio'}</span></button></div>`;
  if (!Store.ready()) return;
  $$('[data-bild]', box).forEach(el => Store.url(el.dataset.bild).then(u => { el.style.backgroundImage = `url(${u})`; el.dataset.url = u; }).catch(() => { if (/-4\.jpg$/.test(el.dataset.bild)) el.closest('.pol').remove(); }));
}

function render() {
  if (!$('#planer') || $('#planer').style.display === 'none') return;
  applyReserve();
  const cols = spalten(), h = iso(heute());
  $('#kMonat').innerHTML = `${MON[monat - 1]}<span class="jz"> ${JAHR}</span>`;
  $('#kPrev').disabled = false; $('#kNext').disabled = false;
  $('#kFilter').innerHTML = PERS.map(p => `<button class="pill p-${p}" aria-pressed="${cols.includes(p)}" data-p="${p}">${p}</button>`).join('');
  const tage = new Date(JAHR, monat, 0).getDate();
  let rows = '';
  for (let d = 1; d <= tage; d++) {
    const dt = new Date(JAHR, monat - 1, d), tag = iso(dt), wd = dt.getDay();
    const ft = FT(tag), fe = inFerien(tag);
    const cls = [wd === 0 || wd === 6 ? 'we' : '', ft ? 'ft' : '', tag === h ? 'heute' : ''].filter(Boolean).join(' ');
    rows += `<tr class="${cls}" data-tag="${tag}"><th class="dat${fe ? ' ferien' : ''}" scope="row" ${fe ? `title="${esc(fe[2])}"` : ''}><span class="d">${d}.</span><span class="w">${WT[wd]}</span>${wd === 1 ? `<span class="kw">KW ${kw(dt)}</span>` : ''}${ft ? `<span class="fn">${esc(ft)}</span>` : ''}${!ft && fe && (d === 1 || tag === fe[0] || (d === 2 && FT(iso(new Date(JAHR, monat - 1, 1))))) ? `<span class="fe">Ferien</span>` : ''}</th>`;
    for (const p of cols) { const L = eintraege(tag, p), st = L.filter(x => x.mehr).length; rows += `<td class="c-${p}"${st ? ` style="--st:${st}"` : ''}>${p === 'Alle' ? muellChips(tag) : ''}${L.map(x => chip(x, tag)).join('')}</td>`; }
    rows += '</tr>';
  }
  $('#kTab').style.setProperty('--n', cols.length);
  $('#kTab').innerHTML = `<thead><tr><th class="ecke">Tag</th>${cols.map(p => `<th class="kopf c-${p}"><button class="plus" data-neu="${p}">+ Termin</button><span class="name">${p}</span></th>`).join('')}</tr></thead><tbody>${rows}</tbody>`;
  heuteLeiste();
  druckVorbereiten();
}

function heuteLeiste() {
  const h = heute(), t = iso(h);
  const heuteT = doc.termine.filter(e => e.typ === 'geburtstag' && !e.bis ? e.datum.slice(5) === t.slice(5) : t >= e.datum && t <= (e.bis || e.datum));
  const next = Object.keys(S.abfall).find(k => k >= t);
  const muell = next ? `${next === t ? 'Heute' : kurz(next)}: ${abfall(next).codes.map(c => S.tonnen[c].e + ' ' + S.tonnen[c].n).join(', ')}` : '–';
  $('#kHeute').innerHTML = `<div class="tm-logo"><b>THAETER<i>calendar</i></b></div><div class="hinfo"><span class="hd">Heute · ${WT[h.getDay()]} ${h.getDate()}. ${MON[h.getMonth()]} ${h.getFullYear()}</span>
    ${heuteT.length ? `<span class="ht">${heuteT.map(e => `<b>${esc(e.person === 'Alle' ? '' : e.person + ': ')}</b>${e.zeit ? esc(e.zeit) + ' ' : ''}${esc(e.text)}${e.typ === 'geburtstag' ? ' ❤️' : ''}`).join(' · ')}</span>` : ''}
    <span class="hm">Nächste Abfuhr: ${esc(muell)}</span></div>`;
}

/* iPhone: die ganze Seite (#planer) scrollt, sonst nur die Tabelle */
const ipadHoch = () => matchMedia('(min-width:601px) and (orientation:portrait)').matches;
const ganzeSeite = () => matchMedia('(max-width:600px)').matches || ipadHoch();
const scroller = () => ganzeSeite() ? $('#planer') : $('#kScroll');
const khMessen = () => { const h = $('#kHeute'), P = $('#planer'); if (!h || !P) return; P.style.setProperty('--kh', h.offsetHeight + 'px');
  if (ipadHoch()) { const lg = h.querySelector('.tm-logo'), kk = P.querySelector('.k-kopf'); const a = lg ? lg.offsetHeight : 0; P.style.setProperty('--klh', a + 'px'); P.style.setProperty('--kkh', a + (kk ? kk.offsetHeight : 0) + 'px'); } };
if (window.ResizeObserver) { const ro = new ResizeObserver(khMessen); ro.observe(document.getElementById('kHeute')); ro.observe(document.querySelector('#planer .k-kopf')); }
addEventListener('resize', () => setTimeout(khMessen, 50));
function zuHeute(sanft) {
  const t = iso(heute()); const tr = $(`#kTab tr[data-tag="${t}"]`); const box = scroller();
  if (!tr || !box) { box && (box.scrollTop = 0); return; }
  const top = tr.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - box.clientHeight / 2 + tr.offsetHeight / 2;
  box.scrollTo({ top: Math.max(0, top), behavior: sanft ? 'smooth' : 'auto' });
}
function gehe(m, sanft) { if (m < 1) { JAHR--; m = 12; } else if (m > 12) { JAHR++; m = 1; } monat = m; render(); bilder(); const h = heute(); if (monat === h.getMonth() + 1 && JAHR === h.getFullYear()) zuHeute(sanft); else { $('#kScroll').scrollTop = 0; if (ganzeSeite()) $('#planer').scrollTop = 0; } }

/* ---------- Fokus-Karte & Bearbeiten ---------- */
function findE(id) { return doc.termine.find(e => e.id === id); }
function fokus(btn) {
  const e = findE(btn.dataset.id); if (!e) return;
  const geb = e.typ === 'geburtstag', K = katOf(katFor(e));
  const r = btn.getBoundingClientRect();
  const f = $('#kFokus');
  f.innerHTML = `<div class="fk" style="--k:${geb ? GEB : K.c}">
    <div class="fk-kopf"><span class="fk-p">${esc(e.person)}</span><span class="fk-k">${geb ? 'Geburtstag ❤️' : esc(K.n)}${e.kat ? '' : ' · automatisch'}</span></div>
    <p class="fk-t">${e.zeit ? `<b>${esc(e.zeit)}</b> · ` : ''}${esc(e.text)}</p>
    <p class="fk-d">${kurz(e.datum)}${e.bis ? ' – ' + kurz(e.bis) : ''}${e.quelle === 'siri' ? ' · per Siri' : ''}</p>
    <div class="fk-b"><button class="edit" data-edit="${esc(e.id)}">✏️ Bearbeiten</button><button class="zu" aria-label="Schließen">✕</button></div></div>`;
  f.hidden = false;
  const card = f.firstElementChild, w = Math.min(340, innerWidth - 24);
  card.style.width = w + 'px';
  let x = r.left + r.width / 2 - w / 2; x = Math.max(12, Math.min(innerWidth - w - 12, x));
  let y = r.bottom + 8; const hgt = card.offsetHeight; if (y + hgt > innerHeight - 12) y = Math.max(12, r.top - hgt - 8);
  card.style.left = x + 'px'; card.style.top = y + 'px';
  $$('.ev.fokus').forEach(b => b.classList.remove('fokus')); $$(`.ev[data-id="${CSS.escape(e.id)}"]`).forEach(b => b.classList.add('fokus'));
}
function fokusZu() { $('#kFokus').hidden = true; $$('.ev.fokus').forEach(b => b.classList.remove('fokus')); }
function infoKarte(html, btn) {
  const f = $('#kFokus'); const r = btn.getBoundingClientRect();
  f.innerHTML = `<div class="fk" style="--k:#fff"><p class="fk-t">${html}</p><div class="fk-b"><button class="zu">✕</button></div></div>`; f.hidden = false;
  const card = f.firstElementChild, w = Math.min(320, innerWidth - 24); card.style.width = w + 'px';
  card.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left)) + 'px'; card.style.top = Math.min(innerHeight - card.offsetHeight - 12, r.bottom + 8) + 'px';
}

function dialog(e, vorgabe = {}) {
  const geb = (e ? e.typ : vorgabe.typ) === 'geburtstag';
  const m = $('#kDlg'), x = e || {};
  const kat = e ? (e.kat || 'auto') : 'auto';
  m.innerHTML = `<form class="dlg" novalidate>
    <h3>${e ? (geb ? 'Geburtstag bearbeiten' : 'Termin bearbeiten') : (geb ? '🎂 Geburtstag eintragen' : '+ Neuer Termin')}</h3>
    ${geb ? '' : `<label>Für<select name="person">${PERS.map(p => `<option ${p === (x.person || vorgabe.person) ? 'selected' : ''}>${p}</option>`).join('')}</select></label>`}
    <label>${geb ? 'Name' : 'Was'}<input name="text" required maxlength="200" value="${esc(x.text || '')}" placeholder="${geb ? 'z. B. Oma Rosi' : 'z. B. 16:30 Zahnarzt'}" autocomplete="off"></label>
    <div class="zwei"><label>${geb ? 'Datum' : 'Datum (von)'}<input type="date" name="datum" required min="${JAHR - 1}-01-01" max="${JAHR + 1}-12-31" value="${esc(x.datum || vorgabe.datum || '')}"></label>
    ${geb ? '' : `<label>Bis Datum <small>optional</small><input type="date" name="bis" min="${JAHR - 1}-01-01" max="${JAHR + 1}-12-31" value="${esc(x.bis || '')}"></label>`}</div>
    ${geb ? '' : `<label>Uhrzeit <small>optional</small><input type="time" name="zeit" value="${esc(x.zeit || '')}"></label>
    <fieldset><legend>Farbe</legend><div class="kats">${KAT.map(K => `<label class="kat" style="--k:${K.c}"><input type="radio" name="kat" value="${K.k}" ${K.k === kat ? 'checked' : ''}><span>${esc(K.n)}</span></label>`).join('')}</div></fieldset>`}
    <p class="fehler" hidden></p>
    <div class="knoepfe">${e ? `<button type="button" class="loeschen">🗑 Löschen</button>` : ''}<span></span><button type="button" class="abbr">Abbrechen</button><button type="submit" class="ok">Speichern</button></div>
  </form>`;
  m.hidden = false; fokusZu();
  const form = m.querySelector('form');
  setTimeout(() => form.text.focus(), 50);
  form.querySelector('.abbr').onclick = () => { m.hidden = true; };
  const del = form.querySelector('.loeschen');
  if (del) del.onclick = () => {
    if (del.dataset.sicher) { m.hidden = true; speichern([{ t: 'del', id: e.id }], `Planer: gelöscht – ${e.text}`); return; }
    del.dataset.sicher = 1; del.textContent = 'Wirklich löschen?'; del.classList.add('rot');
  };
  form.onsubmit = ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const err = form.querySelector('.fehler');
    if (!f.text.trim() || !f.datum) { err.textContent = 'Bitte Text und Datum ausfüllen.'; err.hidden = false; return; }
    if (f.bis && f.bis < f.datum) { err.textContent = '„Bis Datum“ liegt vor dem Startdatum.'; err.hidden = false; return; }
    const basis = { typ: geb ? 'geburtstag' : 'termin', person: geb ? 'Alle' : f.person, datum: f.datum, bis: f.bis && f.bis !== f.datum ? f.bis : '', zeit: f.zeit || '', text: f.text.trim(), kat: f.kat && f.kat !== 'auto' ? f.kat : '' };
    m.hidden = true;
    if (e) { const n = neu({ ...e, ...basis }); n.id = e.id; if (!basis.kat) delete n.kat; if (!basis.bis) delete n.bis; if (!basis.zeit) delete n.zeit; speichern([{ t: 'upd', e: n }], `Planer: geändert – ${basis.text}`); }
    else speichern([{ t: 'add', e: neu(basis) }], `Planer: neu – ${basis.text}`);
  };
}

/* ---------- Druck ---------- */
/* iPhone/iPad drucken nur, wenn window.print() direkt beim Tippen kommt – deshalb das Blatt vorher fertig bauen */
/* Vom Home-Bildschirm gestartet ignoriert iOS window.print() – dort ein PDF bauen und über das Teilen-Menü drucken */
const HOME_APP = navigator.standalone === true;
let pdfKey = '', pdfDatei = null, pdfLibs = null;
let druckKey = '', druckBau = null, druckTimer = 0;
function druckVorbereiten() { clearTimeout(druckTimer); druckKey = ''; pdfKey = ''; pdfDatei = null; druckTimer = setTimeout(() => { druckBau = druckBauen().then(() => { if (HOME_APP) return pdfBauen(); }).catch(() => {}); }, 500); }
function skript(src) { return new Promise((ok, nein) => { const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = nein; document.head.append(t); }); }
function druckStilFuerPdf() {
  if ($('#pdfStil')) return;
  let css = '#druck.pdf{display:block!important;position:fixed;left:-10000px;top:0;width:194mm;background:#fff;color:#3b2340;font-family:Nunito,system-ui,sans-serif}#druck.pdf *{-webkit-print-color-adjust:exact}';
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    for (const r of rules) if (r.media && r.media.mediaText.trim() === 'print') for (const ir of r.cssRules) if (ir.selectorText && /\.dr-/.test(ir.selectorText)) css += ir.selectorText.split(',').map(x => '#druck.pdf ' + x.trim()).join(',') + '{' + ir.style.cssText + '}';
  }
  const st = document.createElement('style'); st.id = 'pdfStil'; st.textContent = css; document.head.append(st);
}
async function pdfBauen() {
  const key = JAHR + '-' + monat;
  if (druckKey !== key) await druckBauen();
  pdfLibs = pdfLibs || Promise.all([skript('lib/html2canvas.min.js?v=202612301200'), skript('lib/jspdf.umd.min.js?v=202612301200')]);
  await pdfLibs; druckStilFuerPdf();
  const el = $('#druck'); el.classList.add('pdf');
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const cv = await html2canvas(el, { scale: 2.6, backgroundColor: '#ffffff', useCORS: true, logging: false });
    const doc = new jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    let w = 194, h = cv.height * w / cv.width; if (h > 281) { w = w * 281 / h; h = 281; }
    doc.addImage(cv.toDataURL('image/jpeg', .92), 'JPEG', 8 + (194 - w) / 2, 8, w, h);
    const name = `THAETER_calendar_${MON[monat - 1]}_${JAHR}.pdf`;
    pdfDatei = new File([doc.output('blob')], name, { type: 'application/pdf' });
    if (key === JAHR + '-' + monat) pdfKey = key;
  } finally { el.classList.remove('pdf'); }
}
function pdfTeilen() {
  if (!pdfDatei) return;
  const daten = { files: [pdfDatei], title: pdfDatei.name };
  if (navigator.canShare && navigator.canShare(daten)) navigator.share(daten).catch(() => {});
  else window.open(URL.createObjectURL(pdfDatei), '_blank');
}
function drucken() {
  const key = JAHR + '-' + monat;
  if (HOME_APP) {
    if (pdfKey === key && pdfDatei) { pdfTeilen(); return; }
    const b = $('#kDruck'); b.classList.add('lädt');
    clearTimeout(druckTimer); pdfBauen().then(() => { b.classList.remove('lädt'); jetztDrucken(); }).catch(() => { b.classList.remove('lädt'); alert('Das Druckblatt konnte nicht erstellt werden.'); });
    return;
  }
  if (druckKey === key) { document.body.classList.add('druckt'); window.print(); return; }
  const b = $('#kDruck'); b.classList.add('lädt');
  clearTimeout(druckTimer); druckBauen().then(() => { b.classList.remove('lädt'); jetztDrucken(); });
}
function jetztDrucken() {
  let d = $('#druckBereit');
  if (!d) { d = document.createElement('div'); d.id = 'druckBereit'; d.innerHTML = '<div><b>🖨️ Druckblatt ist fertig</b><button class="pille" id="drJa">' + (HOME_APP ? 'Teilen &amp; drucken' : 'Jetzt drucken') + '</button><button class="pille" id="drNein">Abbrechen</button></div>'; document.body.append(d);
    d.querySelector('#drJa').onclick = () => { d.classList.remove('show'); if (HOME_APP) { pdfTeilen(); return; } document.body.classList.add('druckt'); window.print(); };
    d.querySelector('#drNein').onclick = () => d.classList.remove('show'); }
  d.classList.add('show');
}
async function druckBauen() {
  const key = JAHR + '-' + monat;
  const tage = new Date(JAHR, monat, 0).getDate(); const m = pad(monat);
  const caps = (bilderText && bilderText[m]) || [];
  const urls = await Promise.all([1, 2, 3].map(i => Store.ready() ? Store.url(`kalender/${BILDJAHR}-${m}-${i}.jpg`).catch(() => '') : ''));
  let rows = '';
  for (let d = 1; d <= tage; d++) {
    const dt = new Date(JAHR, monat - 1, d), tag = iso(dt), wd = dt.getDay(), ft = FT(tag), fe = inFerien(tag);
    rows += `<tr class="${[wd === 0 || wd === 6 ? 'we' : '', ft ? 'ft' : ''].join(' ')}"><th class="${fe ? 'ferien' : ''}"><span class="w">${WT[wd]}</span> <span class="d">${pad(d)}</span>${wd === 1 ? `<span class="kw">KW${kw(dt)}</span>` : ''}${ft ? `<span class="fn">${esc(ft)}</span>` : ''}</th>`;
    for (const p of PERS) rows += `<td><div class="z">${p === 'Alle' ? muellChips(tag, true) : ''}${eintraege(tag, p).map(x => chip(x, tag, { druck: true })).join('')}</div></td>`;
    rows += '</tr>';
  }
  $('#druck').innerHTML = `<div class="dr-blatt"><div class="dr-fotos">${urls.map((u, i) => `<figure>${u ? `<img src="${u}" alt="">` : '<div class="leer"></div>'}<figcaption>${esc(caps[i] || '')}</figcaption></figure>`).join('')}</div>
    <div class="dr-rechts"><h1>${MON[monat - 1]} ${JAHR}</h1><table><thead><tr><th></th>${PERS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
    <p class="dr-leg">🟤 Bio · 🟢 Grün · 🟡 Gelb · 🔵 Papier · ⚫ Hausmüll &nbsp; <span class="sw we"></span> Wochenende <span class="sw ft"></span> Feiertag <span class="sw fe"></span> Schulferien</p></div></div>`;
  await Promise.all($$('#druck img').map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
  if (key === JAHR + '-' + monat) druckKey = key;
}
addEventListener('afterprint', () => document.body.classList.remove('druckt'));

/* ---------- Badge im Regal ---------- */
function badge() {
  const h = heute(), t = iso(h);
  const mo = $('#poMon'), tg = $('#poTag'), pk = $('#poPunkt'); if (!mo) return;
  mo.textContent = MON[h.getMonth()].slice(0, 3); tg.textContent = h.getDate();
  const was = doc.termine.some(e => e.typ === 'geburtstag' && !e.bis ? e.datum.slice(5) === t.slice(5) : t >= e.datum && t <= (e.bis || e.datum)) || !!S.abfall[t];
  pk.hidden = !was;
}

/* ---------- Ereignisse ---------- */
function oeffnen() {
  Regal.show('planer'); history.replaceState(null, '', '#planer');
  monat = startMonat(); render(); bilder(); requestAnimationFrame(() => zuHeute());
  if (!geladen) laden().then(() => { render(); zuHeute(); badge(); });
}
function init() {
  $('#kBack').onclick = () => { fokusZu(); Regal.close(); };
  $('#kPrev').onclick = () => gehe(monat - 1);
  $('#kNext').onclick = () => gehe(monat + 1);
  $('#kHeuteBtn').onclick = () => gehe(startMonat(), true);
  $('#kGeb').onclick = () => dialog(null, { typ: 'geburtstag' });
  $('#kDruck').onclick = drucken;
  $('#kSet').onclick = () => Einstellungen.open();
  $('#kFilter').onclick = e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    let s = spalten(); const p = b.dataset.p;
    s = s.includes(p) ? s.filter(x => x !== p) : [...s, p]; if (!s.length) s = [p];
    ls.set(LS_SPALTEN, PERS.filter(x => s.includes(x))); render();
  };
  /* Tabelle: Antippen, langes Drücken, + Termin */
  const tab = $('#kTab'); let lp = null, lpFired = false;
  tab.addEventListener('pointerdown', e => {
    const b = e.target.closest('.ev'); if (!b) return; lpFired = false;
    lp = setTimeout(() => { lpFired = true; const x = findE(b.dataset.id); if (x) dialog(x); }, 550);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => tab.addEventListener(t, () => clearTimeout(lp)));
  ['#kScroll', '#planer'].forEach(q => $(q).addEventListener('scroll', () => { clearTimeout(lp); if (!$('#kFokus').hidden) fokusZu(); }, { passive: true }));
  tab.addEventListener('click', e => {
    const plus = e.target.closest('[data-neu]'); if (plus) { const t = iso(heute()); dialog(null, { person: plus.dataset.neu, datum: t.startsWith(String(JAHR)) && +t.slice(5, 7) === monat ? t : `${JAHR}-${pad(monat)}-01` }); return; }
    const b = e.target.closest('.ev'); if (b) { if (lpFired) return; fokus(b); return; }
    const mu = e.target.closest('.muell'); if (mu) { const a = abfall(mu.dataset.muell); infoKarte(`<b>Abfuhr ${kurz(mu.dataset.muell)}</b><br>${a.codes.map(c => S.tonnen[c].e + ' ' + S.tonnen[c].n).join('<br>')}${a.versch ? '<br><i>Feiertagsverschiebung</i>' : ''}`, mu); return; }
  });
  tab.addEventListener('contextmenu', e => { if (e.target.closest('.ev')) e.preventDefault(); });
  $('#kFokus').addEventListener('click', e => {
    if (e.target.closest('.zu') || e.target.id === 'kFokus') { fokusZu(); return; }
    const ed = e.target.closest('[data-edit]'); if (ed) { const x = findE(ed.dataset.edit); if (x) dialog(x); }
  });
  /* Fotos: Lightbox */
  $('#planer').addEventListener('click', e => { const a = e.target.closest('.k-pillen.kopf [data-act]'); if (!a) return; if (a.dataset.act === 'moments') $('#kBack').click(); else $('#radioBtn') && $('#radioBtn').click(); });
  $('#kFotos').addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (a) { if (a.dataset.act === 'moments') $('#kBack').click(); else $('#radioBtn') && $('#radioBtn').click(); return; }
    const p = e.target.closest('.pol'); if (!p) return; const im = p.querySelector('.img');
    if (!im.dataset.url) return;
    $('#kLight').innerHTML = `<figure><img src="${im.dataset.url}" alt=""><figcaption>${esc(p.querySelector('.cap').textContent)}</figcaption></figure>`; $('#kLight').hidden = false;
  });
  $('#kLight').onclick = () => { $('#kLight').hidden = true; };
  /* Monat wischen – nur im Kopf- und Fotobereich */
  let sx = null, sy = 0;
  const zone = $('#kWisch');
  zone.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  zone.addEventListener('touchend', e => {
    if (sx == null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) gehe(monat + (dx < 0 ? 1 : -1));
  });
  addEventListener('keydown', e => { if (document.body.dataset.view !== 'planer' || !$('#kDlg').hidden) return; if (e.key === 'Escape') fokusZu(); });
  addEventListener('resize', () => { if (document.body.dataset.view === 'planer') fokusZu(); });
  /* alle 3 Minuten nachladen, wenn nichts offen ist */
  setInterval(async () => {
    if (!Store.ready() || !$('#kDlg').hidden || document.hidden) return;
    const box = scroller(), top = box ? box.scrollTop : 0;
    await laden(true); render(); badge(); if (box) box.scrollTop = top;
  }, 180000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Store.ready()) laden(true).then(() => { render(); badge(); }); });
  laden(true).then(badge);
  badge(); setInterval(badge, 60000);
}

/* Wandmodus: Bildschirm anlassen, nach 2 Min. ohne Bedienung zurück zu „Heute“, um Mitternacht neuer Tag */
let wandLock = null, wandIdle = 0, wandTag = iso(heute());
async function wand() {
  // Im Wandmodus bleibt der Bildschirm an, solange die App offen und sichtbar ist (alle Seiten)
  const an = localStorage.getItem('regal.wand') === '1' && !document.hidden;
  try {
    if (an && !wandLock && navigator.wakeLock) { wandLock = await navigator.wakeLock.request('screen'); wandLock.addEventListener('release', () => { wandLock = null; if (localStorage.getItem('regal.wand') === '1' && !document.hidden) setTimeout(wand, 1000); }); }
    else if (!an && wandLock && !(window.Shopping && document.body.dataset.view === 'shopping')) { await wandLock.release(); wandLock = null; }
  } catch { wandLock = null; }
  wachVideo(an && (IOS || !wandLock));   // iOS meldet die Sperre oft, hält sie in Home-Bildschirm-Apps aber nicht – dort immer zusätzlich das Video
}
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/* Ersatz, falls iOS die Bildschirmsperre nicht hergibt: winziges stummes Endlos-Video hält das iPad wach */
let wachV = null;
function wachVideo(an) {
  if (!an) { if (wachV) wachV.pause(); return; }
  if (!wachV) {
    // wie NoSleep: kurzes Video mit (stiller) Tonspur, kein loop-Attribut (iOS ignoriert Endlos-Videos), sondern selbst zurückspulen
    wachV = document.createElement('video');
    Object.assign(wachV, { muted: true, playsInline: true, src: 'lib/wach.mp4?v=2' });
    wachV.setAttribute('muted', ''); wachV.setAttribute('playsinline', ''); wachV.setAttribute('webkit-playsinline', ''); wachV.setAttribute('aria-hidden', 'true'); wachV.title = 'wach';
    wachV.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1';
    wachV.addEventListener('timeupdate', () => { if (wachV.currentTime > 2.5) wachV.currentTime = .5; });
    wachV.addEventListener('ended', () => { wachV.currentTime = 0; wachV.play().catch(() => {}); });
    document.body.appendChild(wachV);
  }
  if (wachV.paused) wachV.play().catch(() => {});
}
// Jeder Tipp holt die Sperre zurück, falls iOS sie zwischendurch freigegeben hat
document.addEventListener('pointerdown', () => { if (localStorage.getItem('regal.wand') !== '1') return; if (!wandLock || (IOS && (!wachV || wachV.paused))) wand(); }, { passive: true, capture: true });
document.addEventListener('touchend', () => { if (localStorage.getItem('regal.wand') === '1' && wachV && wachV.paused) wachV.play().catch(() => {}); }, { passive: true, capture: true });
setInterval(() => { if (localStorage.getItem('regal.wand') === '1' && !document.hidden && (!wandLock || (IOS && (!wachV || wachV.paused)))) wand(); }, 15000);
function wandRuhe() {
  clearTimeout(wandIdle);
  if (localStorage.getItem('regal.wand') !== '1') return;
  wandIdle = setTimeout(() => { if (document.body.dataset.view === 'planer' && $('#kDlg').hidden) { fokusZu(); { const vorher = JAHR + '-' + monat; monat = startMonat(); if (vorher !== JAHR + '-' + monat) { render(); bilder(); } } zuHeute(true); } }, 120000);
}
['pointerdown', 'keydown', 'scroll'].forEach(t => document.addEventListener(t, wandRuhe, { passive: true, capture: true }));
document.addEventListener('visibilitychange', wand);
setTimeout(wand, 1500);
new MutationObserver(() => { wand(); wandRuhe(); }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
setInterval(() => { const t = iso(heute()); if (t !== wandTag) { wandTag = t; if (document.body.dataset.view === 'planer') { monat = startMonat(); render(); bilder(); zuHeute(); } } }, 60000);

/* Nachtmodus im Wandmodus: 20:15–06:45 schwarzer Bildschirm mit schwacher Uhr; Tippen zeigt den Kalender 1 Min. */
const NACHT_VON = 20 * 60 + 15, NACHT_BIS = 6 * 60 + 45;
let nachtWach = 0;
const nachtEl = Object.assign(document.createElement('div'), { id: 'kNacht' }); nachtEl.hidden = true; document.body.append(nachtEl);
nachtEl.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); window.__nachtTest = 0; nachtWach = Date.now() + 60000; nacht(); if (document.body.dataset.view !== 'planer') oeffnen(); }, true);
function istNacht(d = new Date()) { const m = d.getHours() * 60 + d.getMinutes(); return m >= NACHT_VON || m < NACHT_BIS; }
// greift im Wandmodus auf jeder Seite der App (nicht nur im Kalender) – morgens geht es immer zurück zum Kalender von heute
function nacht() {
  const an = localStorage.getItem('regal.wand') === '1' && !document.hidden && istNacht() && Date.now() > nachtWach && !(window.__nachtTest > Date.now()) || window.__nachtTest > Date.now();
  if (an) { const d = new Date(); nachtEl.innerHTML = `<b>${pad(d.getHours())}:${pad(d.getMinutes())}</b><span>Gute Nacht · ab 6:45 Uhr geht's weiter</span>`; }
  if (nachtEl.hidden === an) {
    nachtEl.hidden = !an;
    if (an) { const dl = $('#kDlg'); if (dl && !dl.hidden) dl.hidden = true; }
    else if (document.body.dataset.view === 'planer') { monat = startMonat(); render(); bilder(); zuHeute(); }
    else if (!nachtWach || Date.now() > nachtWach) oeffnen();
  }
}
setInterval(nacht, 15000); document.addEventListener('visibilitychange', nacht); addEventListener('pageshow', nacht); addEventListener('focus', nacht);
new MutationObserver(nacht).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });

window.Kalender = { wand, nacht, nachtTest: () => { window.__nachtTest = Date.now() + 10000; nacht(); setTimeout(nacht, 10500); }, open: oeffnen, neu: () => { oeffnen(); const t = iso(heute()); setTimeout(() => dialog(null, { person: 'Alle', datum: t.startsWith(String(JAHR)) ? t : `${JAHR}-${pad(monat)}-01` }), 350); }, reload: () => laden().then(() => { render(); badge(); }), get doc() { return doc; }, setReserve: names => speichern([{ t: 'set', v: { reserve: names } }], 'Planer: Reserve-Farben umbenannt'), katListe: () => KAT };
init();
})();
