/* Geheimnisse (Easter Eggs) und Rätsel-Zettel
   1 Druck-Geschenk (Bonus)         – schon gefunden
   2 Album-Special von J, S & Papa  – kommt später (noch kein Rätsel)
   3 Zauber-Modus: Alben bearbeiten – im Album lange auf die Seitenzahl unten drücken
   4 Druckversion 2020              – im Album 2020 auf der letzten Seite das Herz antippen
   Gefunden-Stand liegt für alle Geräte in geheimnisse.json (privates Daten-Repo). Rätsel fliegen höchstens alle
   1,5 Tage auf der Startseite ein (nicht nachts) und werden mit jedem Mal deutlicher. */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const DATEI = 'geheimnisse.json', LS = 'regal.geheimnisse', LS_ZUL = 'regal.raetsel.zuletzt', LS_STUFE = 'regal.raetsel.stufe';
const GESAMT = 4;
const RAETSEL = {
  3: ['In jedem Album wohnt ein Zauberstab –<br>doch nur, wer Geduld hat, holt ihn sich ab.',
      'Blättre ins Album und schau ganz nach unten,<br>wo Seitenzahlen ihre Runden drehn.<br>Nicht tippen – <b>festhalten</b> und bis drei zählen,<br>dann darfst du selbst die Bilder wählen.',
      'Öffne ein Album und drück <b>lange auf die Seitenzahl</b> unten in der Mitte.<br>Dann darfst du Fotos und Texte selbst verzaubern.'],
  4: ['Zehn Kerzen, Masken, Klopapier –<br>ganz am Ende wartet etwas nur für dich hier.',
      'Blättre das Buch von 2020 bis zum Schluss,<br>dort schlägt ein Herz – gib ihm einen Stups.',
      'Öffne das Album <b>2020</b>, blättere auf die <b>allerletzte Seite</b> und tippe auf das <b>Herz ♥</b>.<br>Dann bekommst du dein Fotobuch zum Drucken.']
};
const AKTIV = [3, 4];   // Geheimnisse, für die es Rätsel gibt

let stand = { gefunden: { 1: '2026-12-25' } }, sha = null;
try { const l = JSON.parse(localStorage.getItem(LS) || 'null'); if (l && l.gefunden) stand = l; } catch {}
const gefunden = n => !!(stand.gefunden && stand.gefunden[n]);
const anzahl = () => Object.keys(stand.gefunden || {}).length;
const merkeLokal = () => { try { localStorage.setItem(LS, JSON.stringify(stand)); } catch {} };

async function laden() {
  if (!window.Store || !Store.ready()) return;
  try { const r = await Store.getJSON(DATEI); sha = r.sha; stand = { ...r.data, gefunden: { 1: '2026-12-25', ...(r.data.gefunden || {}) } }; merkeLokal(); plakette(); }
  catch (e) { if (e.status === 404) sha = null; }
}
async function speichere(n) {
  stand.gefunden = { ...(stand.gefunden || {}), [n]: new Date().toISOString() }; merkeLokal(); plakette();
  if (!window.Store || !Store.ready()) return;
  for (let v = 0; v < 2; v++) {
    try {
      try { const r = await Store.getJSON(DATEI); sha = r.sha; stand.gefunden = { ...(r.data.gefunden || {}), ...stand.gefunden }; } catch (e) { if (e.status !== 404) throw e; sha = null; }
      sha = await Store.putJSON(DATEI, stand, sha, `Geheimnis ${n} gefunden`); return;
    } catch (e) { if (e.status !== 409 && e.status !== 422) return; }
  }
}

/* ---------- Plakette auf der Startseite ---------- */
const pl = document.createElement('button'); pl.id = 'ghPlakette'; pl.type = 'button';
document.body.appendChild(pl);
function plakette() { pl.innerHTML = `✦ ${anzahl()} von ${GESAMT} Geheimnissen gefunden`; pl.hidden = document.body.dataset.view !== 'spines'; }
pl.addEventListener('click', () => { const n = naechstes(); n ? raetselKarte(n, false) : karte('✦ Alle Rätsel gelöst!', `<p>Ihr habt alle Geheimnisse gefunden, die es gerade gibt. Aber psst … es kommen noch mehr.</p>`); });

/* ---------- Karten ---------- */
function karte(titel, inhalt, klasse = '') {
  const ov = document.createElement('div'); ov.className = 'gh-ov ' + klasse;
  ov.innerHTML = `<div class="gh-karte"><button type="button" class="gh-x" aria-label="Schließen">×</button><div class="gh-funkeln">✦ ✧ ✦</div><h2>${titel}</h2>${inhalt}</div>`;
  document.body.appendChild(ov);
  const zu = () => { ov.classList.add('weg'); setTimeout(() => ov.remove(), 300); };
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.gh-x') || e.target.closest('.gh-ok')) zu(); });
  requestAnimationFrame(() => ov.classList.add('an'));
  return ov;
}
const naechstes = () => AKTIV.find(n => !gefunden(n));
function stufe(n) { try { return (JSON.parse(localStorage.getItem(LS_STUFE) || '{}'))[n] || 0; } catch { return 0; } }
function stufeHoch(n) { try { const s = JSON.parse(localStorage.getItem(LS_STUFE) || '{}'); s[n] = Math.min((s[n] || 0) + 1, 2); localStorage.setItem(LS_STUFE, JSON.stringify(s)); } catch {} }
function raetselKarte(n, hoch) {
  const st = Math.min(stufe(n), RAETSEL[n].length - 1);
  karte(`Rätsel zu Geheimnis ${n}`, `<p class="gh-reim">${RAETSEL[n][st]}</p><p class="gh-klein">${anzahl()} von ${GESAMT} Geheimnissen gefunden${st < 2 ? ' · der nächste Hinweis wird deutlicher' : ''}</p><button type="button" class="gh-ok">Ich suche!</button>`, 'raetsel');
  if (hoch) stufeHoch(n);
}

/* ---------- Rätsel-Zettel fliegt ein ---------- */
const nacht = () => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return m >= 20 * 60 + 15 || m < 6 * 60 + 45; };
let geplant = 0;
function vielleichtZettel() {
  clearTimeout(geplant);
  if (document.body.dataset.view !== 'spines' || nacht() || $('#ghZettel')) return;
  const n = naechstes(); if (!n) return;
  const zul = +localStorage.getItem(LS_ZUL) || 0;
  if (Date.now() - zul < 36 * 36e5) return;
  geplant = setTimeout(() => {
    if (document.body.dataset.view !== 'spines') return;
    localStorage.setItem(LS_ZUL, String(Date.now()));
    const z = document.createElement('button'); z.id = 'ghZettel'; z.type = 'button'; z.setAttribute('aria-label', 'Ein Rätsel');
    z.innerHTML = '<span class="gz-papier"><b>Psst …</b><i>ein Rätsel!</i></span><span class="gz-siegel">✦</span>';
    document.body.appendChild(z);
    z.addEventListener('click', () => { z.remove(); raetselKarte(n, true); });
    setTimeout(() => { if (z.isConnected) z.classList.add('wackeln'); }, 2600);
  }, 3500);
}
new MutationObserver(() => { plakette(); vielleichtZettel(); const z = $('#ghZettel'); if (z && document.body.dataset.view !== 'spines') z.remove(); }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });

/* ---------- Geheimnis 3: lange auf die Seitenzahl drücken ---------- */
let lp = 0;
const cnt = $('#cnt');
if (cnt) {
  cnt.addEventListener('pointerdown', () => { clearTimeout(lp); cnt.classList.add('drueckt'); lp = setTimeout(() => { cnt.classList.remove('drueckt'); zauber(); }, 1200); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => cnt.addEventListener(t, () => { clearTimeout(lp); cnt.classList.remove('drueckt'); }));
  cnt.addEventListener('contextmenu', e => e.preventDefault());
}
function zauber() {
  const neu = !gefunden(3);
  localStorage.setItem('regal.bearbeiten', '1'); window.Bearbeiten && Bearbeiten.zeigen();
  if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
  if (neu) speichere(3);
  karte(neu ? '✨ Geheimnis 3 gefunden!' : '✨ Zauber-Modus ist an',
    `<p class="gh-gross">Du darfst jetzt die Alben verzaubern.</p>
     <p>Oben im Album ist ein neuer Knopf <b>„✎ bearbeiten“</b>:</p>
     <ul><li>Fotos durch eigene ersetzen</li><li>den Bildausschnitt verschieben</li><li>Überschriften und Texte ändern</li><li>alles jederzeit zurück zum Original</li></ul>
     <p class="gh-klein">${anzahl()} von ${GESAMT} Geheimnissen gefunden</p><button type="button" class="gh-ok">Los geht's!</button>`, 'fund');
}

/* ---------- Geheimnis 4: Herz auf der letzten Seite von 2020 ---------- */
const DRUCK = {
  '2020': { titel: 'Ab dem 10. Geburtstag', dateien: [
    ['Innenseiten (PDF, 82 Seiten, ca. 80 MB)', 'druck/2020/Fotobuch-2020-Innenseiten.pdf'],
    ['Umschlag vorne (Bild)', 'druck/2020/Fotobuch-2020-Umschlag-vorne.jpg'],
    ['Umschlag hinten (Bild)', 'druck/2020/Fotobuch-2020-Umschlag-hinten.jpg']] }
};
document.addEventListener('click', e => {
  const h = e.target.closest('.rueckherz'); if (!h) return;
  e.preventDefault(); e.stopPropagation();
  h.classList.remove('puls'); void h.offsetWidth; h.classList.add('puls');
  const d = DRUCK[h.dataset.buch]; if (!d) return;
  const neu = !gefunden(4); if (neu) speichere(4);
  const ov = karte(neu ? '💝 Geheimnis 4 gefunden!' : '💝 Dein Fotobuch zum Drucken',
    `<p class="gh-gross">Das Album „${esc(d.titel)}“ ist fertig zum Drucken!</p>
     <p>Gemacht für Saal Digital, Format <b>21 × 28 cm Hochformat</b> (mit 3 mm Beschnitt), Videos als Standbild mit QR-Code – einfach mit dem Handy scannen.</p>
     <div class="gh-dl">${d.dateien.map(([t, p]) => `<button type="button" class="gh-lade" data-p="${esc(p)}">⬇︎ ${esc(t)}</button>`).join('')}</div>
     <p class="gh-klein">Tipp: Der Download klappt am besten im WLAN. Beim Bestellen helfen dir die Saal-Software oder Papa 😉<br>${anzahl()} von ${GESAMT} Geheimnissen gefunden</p>`, 'fund');
  ov.addEventListener('click', async ev => {
    const b = ev.target.closest('.gh-lade'); if (!b) return;
    const alt = b.textContent; b.disabled = true; b.textContent = 'Lädt … bitte warten';
    try {
      const u = await Store.url(b.dataset.p);
      const a = document.createElement('a'); a.href = u; a.download = b.dataset.p.split('/').pop(); document.body.appendChild(a); a.click(); a.remove();
      b.textContent = '✓ ' + alt.replace('⬇︎ ', '');
    } catch { b.textContent = 'Hat nicht geklappt – nochmal tippen'; }
    b.disabled = false;
  });
}, true);

window.Geheimnisse = { laden, stand: () => stand, raetsel: n => raetselKarte(n || naechstes(), false) };
plakette(); setTimeout(() => { laden().then(vielleichtZettel); }, 1500);
})();
