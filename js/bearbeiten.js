/* Fotoalben bearbeiten (nur auf freigeschalteten Geräten: ⚙️ → „Fotoalben bearbeiten auf diesem Gerät“)
   - Foto ersetzen (aus Mediathek/Dateien, wird auf dem Gerät verkleinert und gedreht)
   - Bildausschnitt verschieben, ganzes Foto zeigen
   - Überschrift, Unterzeile und Text ändern
   - Original wiederherstellen
   Alles landet in fotobuch/<jahr>/aenderungen.json (+ neue Fotos als img/e_….jpg) und wird beim Öffnen über das
   Original gelegt. Werden Alben später neu gebaut, bleiben diese Änderungen erhalten. Jede Änderung ist im Verlauf gesichert. */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const an = () => localStorage.getItem('regal.bearbeiten') === '1';

/* Stift-Knopf in der Buchleiste */
const knopf = document.createElement('button');
knopf.id = 'bearbBtn'; knopf.type = 'button'; knopf.innerHTML = '✎ <span>bearbeiten</span>'; knopf.setAttribute('aria-label', 'Diese Seite bearbeiten');
$('#reader .bar').insertBefore(knopf, $('#reader .bar .mus'));
const zeigen = () => { knopf.hidden = !an(); };
zeigen(); addEventListener('storage', zeigen);
window.Bearbeiten = { zeigen };

let ov = null, entwurf = null, info = null, neu = {};   // neu: temporärer Schlüssel -> { blob, url }

function sichtbareSeiten() {
  const B = Regal.buch(); if (!B || !B.pf) return [];
  const i = B.pf.getCurrentPageIndex(), quer = B.pf.getOrientation() === 'landscape';
  const idx = quer ? [i, i + 1] : [i];
  return idx.map(n => B.els[n]).filter(e => e && e.dataset.pi != null).map(e => ({ el: e, pi: +e.dataset.pi }));
}

function bildUrl(k, el, j) {
  if (neu[k]) return neu[k].url;
  const im = el && el.querySelectorAll('.ph img, .ph video')[j];
  return im ? (im.getAttribute('src') || im.getAttribute('poster') || '') : '';
}
function verhaeltnis(el, j) {
  const im = el && el.querySelectorAll('.ph img, .ph video')[j];
  const w = im && im.clientWidth, h = im && im.clientHeight;
  return w && h ? w / h : 4 / 3;
}

function oeffnen() {
  const B = Regal.buch(); if (!B) return;
  const seiten = sichtbareSeiten();
  if (!seiten.length) { hinweis('Bitte zu einer Fotoseite blättern – Titel und Umschlag lassen sich hier nicht ändern.'); return; }
  entwurf = JSON.parse(JSON.stringify(B.aend || {})); entwurf.seiten = entwurf.seiten || {}; entwurf.pos = entwurf.pos || {}; entwurf.ganz = entwurf.ganz || {};
  info = { B, seiten }; neu = {};
  ov = document.createElement('div'); ov.id = 'bearb'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  document.body.appendChild(ov); malen();
}

function aktuell(pi) {
  const p = info.B.roh.pages[pi], o = entwurf.seiten[pi] || {};
  const i = [...(p.i || [])]; if (o.i) Object.entries(o.i).forEach(([j, v]) => { i[+j] = v; });
  return { t: o.t ?? p.t ?? '', s: o.s ?? p.s ?? '', c: o.c ?? p.c ?? '', i, orig: p };
}

function malen() {
  const teile = info.seiten.map(({ el, pi }) => {
    const a = aktuell(pi), geaendert = !!entwurf.seiten[pi] || a.i.some(k => entwurf.pos[k] || entwurf.ganz[k]);
    return `<section class="be-s" data-pi="${pi}">
      <div class="be-kopf"><b>Seite ${pi + 1}</b>${geaendert ? `<button type="button" class="be-orig" data-pi="${pi}">↺ Original wiederherstellen</button>` : ''}</div>
      <label>Überschrift<input data-f="t" data-pi="${pi}" value="${esc(a.t)}" placeholder="(keine)"></label>
      <label>Unterzeile<input data-f="s" data-pi="${pi}" value="${esc(a.s)}" placeholder="(keine)"></label>
      <label>Text<textarea data-f="c" data-pi="${pi}" rows="2" placeholder="(kein Text)">${esc(a.c)}</textarea></label>
      <div class="be-fotos">${a.i.map((k, j) => {
        const vid = typeof k === 'string' && k[0] === 'v';
        return `<figure class="be-f${vid ? ' vid' : ''}" style="--ar:${verhaeltnis(el, j).toFixed(3)}">
          <div class="be-bild"><img src="${esc(bildUrl(k, el, j))}" alt="" style="${entwurf.ganz[k] ? 'object-fit:contain' : entwurf.pos[k] ? `object-position:${entwurf.pos[k][0]}% ${entwurf.pos[k][1]}%` : ''}">${vid ? '<span>▶ Video</span>' : ''}</div>
          ${vid ? '<figcaption>Videos lassen sich hier nicht tauschen</figcaption>' : `<div class="be-kn">
            <label class="be-k">Foto ersetzen<input type="file" accept="image/*" data-pi="${pi}" data-j="${j}" hidden></label>
            <button type="button" class="be-k be-aus" data-pi="${pi}" data-j="${j}">Ausschnitt</button>
            <label class="be-ganz"><input type="checkbox" data-k="${esc(k)}" ${entwurf.ganz[k] ? 'checked' : ''}> ganzes Foto</label>
          </div>`}
        </figure>`; }).join('')}</div>
    </section>`;
  }).join('');
  ov.innerHTML = `<div class="b-karte">
    <div class="b-top"><h2>Seite bearbeiten</h2><button type="button" class="b-x" aria-label="Schließen">×</button></div>
    <div class="b-inhalt">${teile}</div>
    <div class="b-fuss"><span class="b-st"></span><button type="button" class="b-ab">Abbrechen</button><button type="button" class="b-ok">Speichern</button></div>
  </div>`;
}

function setzeText(pi, f, v) {
  const p = info.B.roh.pages[pi]; const o = entwurf.seiten[pi] = entwurf.seiten[pi] || {};
  if (v === (p[f] || '')) delete o[f]; else o[f] = v;
  if (!Object.keys(o).length) delete entwurf.seiten[pi];
}

async function fotoLaden(file) {
  // auf dem Gerät drehen (EXIF) und auf max. 1400 px verkleinern
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { bmp = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); }); }
  const w = bmp.width, h = bmp.height, f = Math.min(1, 1400 / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.round(w * f); c.height = Math.round(h * f);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .82));
  if (!blob) throw new Error('Foto konnte nicht gelesen werden');
  return blob;
}

/* Ausschnitt: ganzes Foto zeigen, Rahmen im Seitenformat darüber verschieben */
function ausschnitt(pi, j) {
  const a = aktuell(pi), k = a.i[j], el = info.seiten.find(s => s.pi === pi).el;
  const ar = verhaeltnis(el, j), src = bildUrl(k, el, j);
  const d = document.createElement('div'); d.id = 'bAus';
  d.innerHTML = `<div class="ba-karte"><h3>Ausschnitt verschieben</h3><p>Rahmen mit dem Finger dahin schieben, wo die Köpfe sind.</p>
    <div class="ba-flaeche"><img src="${esc(src)}" alt=""><div class="ba-rahmen"></div></div>
    <div class="ba-fuss"><button type="button" class="ba-ab">Abbrechen</button><button type="button" class="ba-ok">Übernehmen</button></div></div>`;
  document.body.appendChild(d);
  const img = d.querySelector('img'), fl = d.querySelector('.ba-flaeche'), ra = d.querySelector('.ba-rahmen');
  let px = (entwurf.pos[k] || [50, 30])[0], py = (entwurf.pos[k] || [50, 30])[1], g = null;
  function lage() {
    const iw = img.clientWidth, ih = img.clientHeight; if (!iw) return;
    const ir = img.naturalWidth / img.naturalHeight;
    let rw, rh; if (ir > ar) { rh = ih; rw = ih * ar; } else { rw = iw; rh = iw / ar; }
    g = { iw, ih, rw, rh, ox: img.offsetLeft, oy: img.offsetTop };
    const L = (iw - rw) * px / 100, T = (ih - rh) * py / 100;
    Object.assign(ra.style, { width: rw + 'px', height: rh + 'px', left: g.ox + L + 'px', top: g.oy + T + 'px' });
  }
  img.onload = lage; if (img.complete) lage();
  let start = null;
  ra.addEventListener('pointerdown', e => { e.preventDefault(); ra.setPointerCapture(e.pointerId); start = { x: e.clientX, y: e.clientY, px, py }; });
  ra.addEventListener('pointermove', e => {
    if (!start || !g) return;
    const fx = g.iw - g.rw, fy = g.ih - g.rh;
    if (fx > 1) px = Math.min(100, Math.max(0, start.px + (e.clientX - start.x) / fx * 100));
    if (fy > 1) py = Math.min(100, Math.max(0, start.py + (e.clientY - start.y) / fy * 100));
    lage();
  });
  ra.addEventListener('pointerup', () => { start = null; });
  d.querySelector('.ba-ab').onclick = () => d.remove();
  d.querySelector('.ba-ok').onclick = () => { entwurf.pos[k] = [Math.round(px * 10) / 10, Math.round(py * 10) / 10]; delete entwurf.ganz[k]; d.remove(); malen(); };
}

async function speichern() {
  const st = ov.querySelector('.b-st'), ok = ov.querySelector('.b-ok');
  ok.disabled = true; st.textContent = 'Speichere …';
  const B = info.B, dir = B.b.dir;
  try {
    // neue Fotos hochladen und temporäre Schlüssel ersetzen
    for (const [tmp, n] of Object.entries(neu)) {
      const key = 'e_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      st.textContent = 'Lade Foto hoch …';
      await Store.putFile(`${dir}/img/${key}.jpg`, n.blob, `Fotobuch ${B.id}: Foto ersetzt`);
      for (const o of Object.values(entwurf.seiten)) if (o.i) for (const j in o.i) if (o.i[j] === tmp) o.i[j] = key;
      if (entwurf.pos[tmp]) { entwurf.pos[key] = entwurf.pos[tmp]; delete entwurf.pos[tmp]; }
      if (entwurf.ganz[tmp]) { entwurf.ganz[key] = true; delete entwurf.ganz[tmp]; }
    }
    st.textContent = 'Speichere Änderungen …';
    const pfad = `${dir}/aenderungen.json`;
    let sha = null, alt = {};
    try { const r = await Store.getJSON(pfad); sha = r.sha; alt = r.data || {}; } catch (e) { if (e.status !== 404) throw e; }
    // nur die bearbeiteten Seiten übernehmen, Änderungen anderer Seiten (evtl. von einem anderen Gerät) behalten
    const out = { seiten: { ...(alt.seiten || {}) }, pos: { ...(alt.pos || {}) }, ganz: { ...(alt.ganz || {}) } };
    for (const { pi } of info.seiten) {
      if (entwurf.seiten[pi]) out.seiten[pi] = entwurf.seiten[pi]; else delete out.seiten[pi];
      const keys = new Set([...(B.roh.pages[pi].i || []).map(String), ...Object.values((entwurf.seiten[pi] || {}).i || {}), ...Object.values(((alt.seiten || {})[pi] || {}).i || {})]);
      for (const k of keys) { if (entwurf.pos[k]) out.pos[k] = entwurf.pos[k]; else delete out.pos[k]; if (entwurf.ganz[k]) out.ganz[k] = true; else delete out.ganz[k]; }
    }
    out.geaendert = new Date().toISOString();
    await Store.putJSON(pfad, out, sha, `Fotobuch ${B.id}: Seite ${info.seiten.map(s => s.pi + 1).join(' & ')} bearbeitet`);
    zu(); Regal.neuLaden(out); hinweis('Gespeichert ✓');
  } catch (e) {
    ok.disabled = false;
    st.textContent = e.status === 409 ? 'Gerade hat jemand anderes gespeichert – bitte noch einmal tippen.' : e.status === 401 || e.status === 403 ? 'Kein Schreibrecht – bitte den Zugang in ⚙️ prüfen.' : 'Speichern hat nicht geklappt. Internet prüfen und noch einmal versuchen.';
  }
}

function zu() { if (ov) ov.remove(); ov = null; Object.values(neu).forEach(n => URL.revokeObjectURL(n.url)); neu = {}; }
function hinweis(t) { const h = document.createElement('div'); h.className = 'b-hinweis'; h.textContent = t; document.body.appendChild(h); setTimeout(() => h.remove(), 2600); }

knopf.addEventListener('click', oeffnen);
document.addEventListener('input', e => { if (!ov || !ov.contains(e.target) || !e.target.dataset.f) return; setzeText(+e.target.dataset.pi, e.target.dataset.f, e.target.value); });
document.addEventListener('change', async e => {
  if (!ov || !ov.contains(e.target)) return;
  const t = e.target;
  if (t.type === 'checkbox' && t.dataset.k) { if (t.checked) { entwurf.ganz[t.dataset.k] = true; delete entwurf.pos[t.dataset.k]; } else delete entwurf.ganz[t.dataset.k]; malen(); return; }
  if (t.type === 'file' && t.files[0]) {
    const pi = +t.dataset.pi, j = +t.dataset.j; ov.querySelector('.b-st').textContent = 'Foto wird vorbereitet …';
    try {
      const blob = await fotoLaden(t.files[0]); const tmp = 'neu' + Object.keys(neu).length + '_' + Date.now();
      neu[tmp] = { blob, url: URL.createObjectURL(blob) };
      const o = entwurf.seiten[pi] = entwurf.seiten[pi] || {}; o.i = o.i || {}; o.i[j] = tmp;
      malen(); ov.querySelector('.b-st').textContent = 'Foto ersetzt – zum Übernehmen „Speichern“ tippen.';
    } catch { ov.querySelector('.b-st').textContent = 'Dieses Foto konnte nicht gelesen werden. Bitte ein anderes wählen.'; }
  }
});
document.addEventListener('click', e => {
  if (!ov || !ov.contains(e.target)) return;
  const t = e.target;
  if (t.closest('.b-x') || t.closest('.b-ab')) { zu(); return; }
  if (t.closest('.b-ok')) { speichern(); return; }
  if (t.closest('.be-aus')) { ausschnitt(+t.dataset.pi, +t.dataset.j); return; }
  const o = t.closest('.be-orig');
  if (o) { const pi = +o.dataset.pi; const keys = new Set([...(info.B.roh.pages[pi].i || []).map(String), ...Object.values((entwurf.seiten[pi] || {}).i || {})]); delete entwurf.seiten[pi]; keys.forEach(k => { delete entwurf.pos[k]; delete entwurf.ganz[k]; }); malen(); }
});
})();
