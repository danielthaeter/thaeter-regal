/* Token aus WhatsApp & Co. säubern: unsichtbare Zeichen, Leerzeichen, Zeilenumbrüche, Anführungszeichen entfernen */
function putzen(t) { t = String(t || '').normalize('NFKC'); const m = t.match(/github_pat_[A-Za-z0-9_]+|gh[pousr]_[A-Za-z0-9]+/); return m ? m[0] : t.replace(/[^A-Za-z0-9_]/g, ''); }
/* Zahnrad-Menü: Zugang zum privaten Daten-Repo (nur auf diesem Gerät) und Reserve-Farben */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function open(hinweis) {
  const c = Store.cfg();
  const res = (window.Kalender && Kalender.doc.einstellungen && Kalender.doc.einstellungen.reserve) || ['Reserve 1', 'Reserve 2', 'Reserve 3'];
  const m = $('#setDlg');
  m.innerHTML = `<form class="dlg" novalidate autocomplete="off">
    <h3>⚙️ Einstellungen</h3>
    ${hinweis ? `<p class="hinweis">${esc(hinweis)}</p>` : ''}
    <fieldset><legend>Zugang zu den Familiendaten (GitHub)</legend>
      <div class="zwei"><label>GitHub-Benutzer<input name="owner" value="${esc(c.owner)}" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
      <label>Daten-Repository<input name="repo" value="${esc(c.repo)}" autocapitalize="off" autocorrect="off" spellcheck="false"></label></div>
      <label>Persönlicher Zugangsschlüssel (Token)<input name="token" type="password" placeholder="${c.token ? '•••••••• gespeichert – leer lassen zum Behalten' : 'github_pat_…'}" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
      <p class="klein">Bleibt nur auf diesem Gerät gespeichert und steht nie im Programmcode.</p>
      <div class="zeile"><button type="button" class="test">Verbindung testen</button><span class="erg" aria-live="polite"></span></div>
    </fieldset>
    <fieldset><legend>Reserve-Farben umbenennen</legend>
      <div class="drei">${res.map((r, i) => `<label class="kat" style="--k:${['#E0E7FF', '#ECFCCB', '#FDF2C4'][i]}"><input name="r${i}" value="${esc(r)}" maxlength="20"></label>`).join('')}</div>
    </fieldset>
    <fieldset><legend>Gerät</legend>
      <label class="wand"><input type="checkbox" name="wand"${localStorage.getItem('regal.wand') === '1' ? ' checked' : ''}> <b>Wandmodus</b> – Bildschirm bleibt an, solange die App offen ist (ideal für das iPad an der Wand). Nachts von 20:15 bis 6:45 wird er dunkel.</label>
      <label class="wand"><input type="checkbox" name="bearb"${localStorage.getItem('regal.bearbeiten') === '1' ? ' checked' : ''}> <b>Fotoalben bearbeiten auf diesem Gerät</b> – zeigt im Album den Knopf „✎ bearbeiten“: Fotos ersetzen, Ausschnitt verschieben, Texte ändern.</label>
      <div class="zeile"><button type="button" class="nachttest">Nachtmodus 10 Sek. testen</button><button type="button" class="cache">Fotos neu laden</button><button type="button" class="weg">Zugang von diesem Gerät entfernen</button></div>
    </fieldset>
    <div class="knoepfe"><span></span><button type="button" class="abbr">Schließen</button><button type="submit" class="ok">Speichern</button></div>
  </form>`;
  m.hidden = false;
  const f = m.querySelector('form'), erg = f.querySelector('.erg');
  const werte = () => { const v = Object.fromEntries(new FormData(f)); const o = { owner: v.owner.trim().toLowerCase(), repo: v.repo.trim().toLowerCase() }; const tk = putzen(v.token); if (tk) o.token = tk; return o; };
  f.querySelector('.abbr').onclick = () => { m.hidden = true; };
  f.wand.onchange = () => { localStorage.setItem('regal.wand', f.wand.checked ? '1' : '0'); window.Kalender && Kalender.wand && Kalender.wand(); window.Kalender && Kalender.nacht && Kalender.nacht(); };
  f.bearb.onchange = () => { localStorage.setItem('regal.bearbeiten', f.bearb.checked ? '1' : '0'); window.Bearbeiten && Bearbeiten.zeigen(); };
  f.querySelector('.nachttest').onclick = () => { m.hidden = true; window.Kalender && Kalender.nachtTest && Kalender.nachtTest(); };
  f.querySelector('.test').onclick = async () => {
    Store.save(werte()); erg.textContent = 'prüfe …';
    try { const t = await Store.test(); erg.textContent = `✓ ${t.name}${t.privat ? ' (privat)' : ' – Achtung: öffentlich!'}${t.schreiben ? ', Schreiben erlaubt' : ', nur Lesen'}`; erg.dataset.art = t.privat && t.schreiben ? 'ok' : 'warn'; }
    catch (e) { erg.textContent = e.status === 401 ? '✗ Token ungültig' : e.status === 404 ? '✗ Repository nicht gefunden oder kein Zugriff' : '✗ keine Verbindung'; erg.dataset.art = 'warn'; }
  };
  f.querySelector('.cache').onclick = async () => { await Store.clearCache(); erg.textContent = 'Fotospeicher geleert.'; };
  f.querySelector('.weg').onclick = () => { localStorage.removeItem('regal.github'); Store.clearCache(); erg.textContent = 'Zugang entfernt.'; f.token.placeholder = 'github_pat_…'; };
  f.onsubmit = async ev => {
    ev.preventDefault();
    Store.save(werte());
    const v = Object.fromEntries(new FormData(f));
    const neu = [v.r0, v.r1, v.r2].map((x, i) => (x || '').trim() || `Reserve ${i + 1}`);
    m.hidden = true;
    if (window.Kalender) {
      await Kalender.reload();
      const alt = (Kalender.doc.einstellungen && Kalender.doc.einstellungen.reserve) || [];
      if (neu.join('|') !== alt.join('|')) await Kalender.setReserve(neu);
    }
    if (window.Regal) Regal.loadRegalBild();
  };
}
document.addEventListener('click', e => { if (e.target.id === 'setDlg') $('#setDlg').hidden = true; });
window.Einstellungen = { open };
})();
