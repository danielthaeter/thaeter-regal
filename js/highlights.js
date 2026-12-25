/* Zweites Easter Egg: „Unsere 100 Highlights – von Julia & Sophia“
   Auf der Coverseite dreimal schnell auf die Zeile „Alle Cover · wischen …“ tippen →
   ein versiegelter Brief segelt vorne in den Stapel → antippen → Siegel bricht → Album.
   Solange Julia & Sophia noch keine Bilder ausgesucht haben (fotobuch/highlights/buch.json fehlt),
   zeigt der Brief eine Karte „Hier entsteht gerade etwas …“. Nichts wird gespeichert. */
(() => {
const $ = s => document.querySelector(s);
const ID = 'J&S';
const BUCH = { id: ID, dir: 'fotobuch/highlights', title: 'Unsere 100 Highlights – von Julia & Sophia', range: 'ausgesucht von Julia & Sophia',
  cover: 'fotobuch/highlights/cover.jpg', coverPos: '50% 30%', stil: 'glitzer',
  slogan: 'Hundert Lieblingsbilder, ausgesucht von uns beiden – nur für dich.', summer: ['Backstreet Boys', 'I Want It That Way', '4fndeDfaWCg'] };
let brief = null, offen = false, taps = [];
const track = () => $('#cfTrack');

function hin(smooth = true) {
  const t = track(); if (!t || !brief) return;
  t.scrollTo({ left: brief.offsetLeft + brief.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
}

function erscheinen() {
  if (brief && brief.isConnected) { hin(); return; }
  brief = document.createElement('button');
  brief.className = 'cfb jsbrief';
  brief.setAttribute('aria-label', 'Brief von Julia und Sophia');
  brief.innerHTML = `<span class="br wartet">
    <span class="br-innen"><span class="br-glanz"></span><b>100</b><em>Highlights</em><small>von Julia &amp; Sophia</small></span>
    <span class="br-umschlag"><span class="br-adr">Für Mama</span><span class="br-marke">♥<i>J&amp;S</i></span></span>
    <span class="br-klappe"></span>
    <span class="br-siegel">J<em>&amp;</em>S</span>
  </span>`;
  track().prepend(brief);
  window.Regal && Regal.cfFlow();
  requestAnimationFrame(() => { hin(); setTimeout(() => brief.querySelector('.br').classList.replace('wartet', 'segelt'), 600); });
}

async function vorhanden() {
  try {
    const u = await Store.url(BUCH.dir + '/buch.json');
    const j = await (await fetch(u)).json();
    return Array.isArray(j.pages) && j.pages.length > 0;
  } catch (e) { return false; }
}

async function oeffnen() {
  const br = brief.querySelector('.br');
  if (!offen) { offen = true; br.classList.add('auf'); await new Promise(r => setTimeout(r, 1000)); }
  if (window.Store && Store.ready() && await vorhanden()) {
    const B = Regal.BOOKS; if (!B.some(b => b.id === ID)) B.unshift(BUCH);
    Regal.open(ID);
  } else karte();
}

function karte() {
  const ov = document.createElement('div');
  ov.id = 'jsKarte'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = `<div class="jk">
    <p class="jk-k">Psst … ein Geheimnis</p>
    <h2>Unsere 100<br>Highlights</h2>
    <div class="jk-rahmen">${Array.from({ length: 10 }, (_, i) => `<i style="--r:${(i * 37) % 13 - 6}deg"></i>`).join('')}</div>
    <p class="jk-t">Hier kommen bald hundert Lieblingsbilder hin –<br>ausgesucht von uns beiden, nur für dich.</p>
    <p class="jk-u">Julia &amp; Sophia ♥</p>
  </div><button class="jk-x" aria-label="Schließen">×</button>`;
  document.body.appendChild(ov);
  const zu = () => { ov.classList.add('weg'); setTimeout(() => ov.remove(), 350); };
  ov.querySelector('.jk-x').addEventListener('click', zu);
  ov.addEventListener('click', e => { if (e.target === ov) zu(); });
  requestAnimationFrame(() => ov.classList.add('an'));
}

/* dreimal schnell auf die Unterzeile tippen */
const sub = $('#shelf .cf-sub');
function tipp(e) {
  if (e && e.cancelable) e.preventDefault();
  const t = Date.now(); taps = taps.filter(x => t - x < 1500); taps.push(t);
  if (taps.length >= 3) { taps = []; erscheinen(); }
}
// iPad/iPhone: Klicks auf reinen Text kommen in Safari nicht zuverlässig an – deshalb direkt auf das Antippen hören
if (sub) {
  if (window.PointerEvent) sub.addEventListener('pointerup', tipp);
  else { sub.addEventListener('touchend', tipp, { passive: false }); sub.addEventListener('click', tipp); }
}

/* Brief antippen: erst in die Mitte holen, dann öffnen (vor dem Cover-Klick der App abfangen) */
$('#board').addEventListener('click', e => {
  const g = e.target.closest('.cfb.jsbrief'); if (!g) return;
  e.stopPropagation();
  const t = track(), mid = t.scrollLeft + t.clientWidth / 2, c = g.offsetLeft + g.offsetWidth / 2;
  if (Math.abs(c - mid) > g.offsetWidth * .5) { hin(); return; }
  oeffnen();
}, true);
})();
