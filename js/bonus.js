/* Verstecktes Bonus-Geschenk auf der Coverseite:
   Tipp aufs Logo „THAETER cover“ → eingepacktes Geschenk rutscht in den Stapel → antippen → auspacken → Blätterbuch.
   Nichts wird gespeichert: nach jedem Neustart der App ist es wieder versteckt und eingepackt. */
(() => {
const $ = s => document.querySelector(s);
let geschenk = null, ausgepackt = false;
const track = () => $('#cfTrack');

function zuGeschenk(smooth = true) {
  const t = track(); if (!t || !geschenk) return;
  t.scrollTo({ left: geschenk.offsetLeft + geschenk.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
}

function erscheinen() {
  if (geschenk) { zuGeschenk(); return; }
  geschenk = document.createElement('button');
  geschenk.className = 'cfb bonus';
  geschenk.setAttribute('aria-label', 'Geschenk');
  geschenk.innerHTML = `<span class="bx wartet">
    <span class="innen"><span class="i-glanz"></span><b>Bonus</b><em>Gedruckt?<br>Machen wir.</em><small>Jahr für Jahr ♥</small></span>
    <span class="papier pl"></span><span class="papier pr"></span>
    <span class="schleife"><i></i><i></i><u></u></span>
    <span class="anh">Psst …</span>
  </span>`;
  track().appendChild(geschenk);
  window.Regal && Regal.cfFlow();
  requestAnimationFrame(() => {
    zuGeschenk();
    setTimeout(() => { geschenk.querySelector('.bx').classList.replace('wartet', 'faellt'); }, 650);
  });
}

function auspacken() {
  const bx = geschenk.querySelector('.bx');
  if (ausgepackt) { buch(); return; }
  ausgepackt = true;
  bx.classList.add('auf');
  konfetti(document.body, 70);
  setTimeout(buch, 1100);
}

/* ---------- Blätterbuch ---------- */
function buch() {
  const B = (window.Regal && Regal.BOOKS) || [];
  const ov = document.createElement('div');
  ov.id = 'bonusBuch'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  const fan = B.map((b, i) => {
    const a = (i - (B.length - 1) / 2) * 9;
    return `<span class="bk" style="--a:${a}deg"><span class="bph" data-bg="${b.cover}" style="background-position:${b.coverPos || '50% 25%'}"></span><i>${b.id}</i></span>`;
  }).join('');
  ov.innerHTML = `<div class="bb-buch">
    <section class="bb-s s1"><p class="bb-k">Psst …</p><h2>noch ein Geschenk</h2><div class="bb-fan">${fan}</div><p class="bb-t">Alle eure Jahre – hier in der App.<br>Aber das ist noch nicht alles …</p><span class="bb-nr">1 / 3</span></section>
    <section class="bb-s s2"><p class="bb-k">Bonus</p><h2>Gedruckt?<br>Machen wir.</h2><p class="bb-t">Deine Jahresalben auch als echte Fotobücher fürs Regal – zum Anfassen, Blättern und Weiterschenken.</p><p class="bb-jfj">Jahr für Jahr.</p>
      <div class="bb-todo"><span class="kh"></span><div><b>To-do von Julia &amp; Sophia</b>die Jahre bis 2020 noch vollmachen.<br>Schaffen wir das?</div></div><span class="bb-nr">2 / 3</span></section>
    <section class="bb-s s3"><p class="bb-k">In Liebe</p><h2>Daniel, Julia,<br>Sophia &amp; Emmy</h2><p class="bb-herz">♥</p><p class="bb-t">Frohe Weihnachten!</p><span class="bb-nr">3 / 3</span></section>
  </div>
  <button class="bb-x" aria-label="Schließen">×</button>
  <button class="bb-pv" aria-label="Zurück">‹</button><button class="bb-nx" aria-label="Weiter">›</button>`;
  document.body.appendChild(ov);
  window.Regal && Regal.hydrate(ov);
  const S = [...ov.querySelectorAll('.bb-s')];
  let i = 0;
  const zeig = () => {
    S.forEach((s, j) => { s.classList.toggle('weg', j < i); s.classList.toggle('an', j === i); s.style.zIndex = S.length - j; });
    ov.querySelector('.bb-pv').disabled = i === 0;
    ov.querySelector('.bb-nx').disabled = i === S.length - 1;
    if (i === S.length - 1) konfetti(ov, 90);
  };
  const vor = () => { if (i < S.length - 1) { i++; zeig(); } };
  const rueck = () => { if (i > 0) { i--; zeig(); } };
  const zu = () => { ov.classList.add('zu'); setTimeout(() => ov.remove(), 350); document.removeEventListener('keydown', taste); };
  const taste = e => { if (e.key === 'ArrowRight') vor(); else if (e.key === 'ArrowLeft') rueck(); else if (e.key === 'Escape') zu(); };
  document.addEventListener('keydown', taste);
  ov.querySelector('.bb-nx').onclick = vor;
  ov.querySelector('.bb-pv').onclick = rueck;
  ov.querySelector('.bb-x').onclick = zu;
  ov.addEventListener('click', e => { if (e.target === ov) zu(); });
  const bu = ov.querySelector('.bb-buch');
  let x0 = null;
  bu.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  bu.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (dx < -40) vor(); else if (dx > 40) rueck(); else if (Math.abs(dx) < 8) (e.changedTouches[0].clientX > innerWidth / 2 ? vor : rueck)(); });
  bu.addEventListener('click', e => { if (matchMedia('(hover:hover)').matches) (e.clientX > bu.getBoundingClientRect().left + bu.offsetWidth / 2 ? vor : rueck)(); });
  requestAnimationFrame(() => { ov.classList.add('da'); zeig(); });
}

function konfetti(ziel, n) {
  const farben = ['#ffe08a', '#ffffff', '#e0567f', '#7fd6c0', '#c58bf2', '#f5c84c'];
  const box = document.createElement('div'); box.className = 'konfetti';
  for (let k = 0; k < n; k++) {
    const c = document.createElement('i');
    c.style.cssText = `left:${Math.random() * 100}%;background:${farben[k % farben.length]};--d:${(1.6 + Math.random() * 1.6).toFixed(2)}s;--w:${Math.random() * .5}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 900 - 450).toFixed(0)}deg`;
    box.appendChild(c);
  }
  ziel.appendChild(box); setTimeout(() => box.remove(), 4000);
}

/* Logo antippen */
const logo = $('#shelf .tm-logo');
if (logo) logo.addEventListener('click', erscheinen);

/* Geschenk antippen: erst in die Mitte holen, dann auspacken (vor dem Cover-Klick der App abfangen) */
$('#board').addEventListener('click', e => {
  const g = e.target.closest('.cfb.bonus'); if (!g) return;
  e.stopPropagation();
  const t = track(), mid = t.scrollLeft + t.clientWidth / 2, c = g.offsetLeft + g.offsetWidth / 2;
  if (Math.abs(c - mid) > g.offsetWidth * .5) { zuGeschenk(); return; }
  auspacken();
}, true);
})();
