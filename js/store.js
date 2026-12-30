/* Datenzugriff auf das private Daten-Repository über die GitHub REST API.
   Zugangsdaten (Benutzer, Repo, Token) liegen nur im localStorage dieses Geräts. */
(() => {
  const LS = 'regal.github';
  const API = 'https://api.github.com';
  const CACHE = 'regal-medien-v3';
  try { caches.delete('regal-medien-v1'); caches.delete('regal-medien-v2'); } catch {}

  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  function cfg() {
    const c = ls.get(LS, {}) || {};
    const d = window.REGAL_CONFIG || {};
    return { owner: c.owner || d.owner || '', repo: c.repo || d.repo || '', token: c.token || '', branch: c.branch || d.branch || 'main' };
  }
  const ready = () => { const c = cfg(); return !!(c.owner && c.repo && c.token); };

  function enc(path) { return path.split('/').map(encodeURIComponent).join('/'); }

  async function gh(path, opt = {}) {
    const c = cfg();
    const r = await fetch(API + path, {
      ...opt,
      cache: 'no-store',
      headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json', ...(opt.headers || {}) }
    });
    if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; e.body = await r.text().catch(() => ''); throw e; }
    return r;
  }

  /* Medien (Fotos, Videos, Musik): einmal laden, danach aus dem Gerätespeicher */
  const urls = new Map();
  /* Safari spielt Musik/Videos aus dem Speicher nur mit passendem Dateityp ab – GitHub liefert „octet-stream“ */
  const TYP = { mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'video/mp4', mov: 'video/quicktime', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', json: 'application/json' };
  const typisiert = (b, path) => { const t = TYP[(path.split('.').pop() || '').toLowerCase()]; return t && b.type !== t ? new Blob([b], { type: t }) : b; };
  async function url(path) {
    if (urls.has(path)) return urls.get(path);
    const p = (async () => {
      const key = 'https://medien.regal/' + path;
      let cache = null;
      const frisch = /\.json$/.test(path);
      try { cache = await caches.open(CACHE); const hit = await cache.match(key); if (hit && !(frisch && navigator.onLine)) return URL.createObjectURL(typisiert(await hit.blob(), path)); } catch {}
      if (!ready()) throw new Error('kein Token');
      const c = cfg();
      let r;
      try { r = await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}?ref=${encodeURIComponent(c.branch)}`, { headers: { Accept: 'application/vnd.github.raw+json' } }); }
      catch (e) { const hit = cache && await cache.match(key).catch(() => null); if (hit) return URL.createObjectURL(typisiert(await hit.blob(), path)); throw e; }
      const b = typisiert(await r.blob(), path);
      try { if (cache) await cache.put(key, new Response(b, { headers: { 'Content-Type': b.type || 'application/octet-stream' } })); } catch {}
      return URL.createObjectURL(b);
    })();
    urls.set(path, p);
    p.catch(() => urls.delete(path));
    return p;
  }

  /* JSON-Datei mit SHA lesen (für späteres Zurückschreiben) */
  function b64decode(s) { const bin = atob(s.replace(/\n/g, '')); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); }
  function b64encode(str) { const u = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); }

  async function getJSON(path) {
    const c = cfg();
    const r = await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}?ref=${encodeURIComponent(c.branch)}`);
    const j = await r.json();
    let text;
    if (j.content) text = b64decode(j.content);
    else { const r2 = await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}?ref=${encodeURIComponent(c.branch)}`, { headers: { Accept: 'application/vnd.github.raw+json' } }); text = await r2.text(); }
    return { data: JSON.parse(text), sha: j.sha };
  }

  async function putJSON(path, data, sha, message) {
    const c = cfg();
    const body = { message, content: b64encode(JSON.stringify(data, null, 1) + '\n'), branch: c.branch };
    if (sha) body.sha = sha;
    const r = await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}`, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
    const j = await r.json();
    return j.content.sha;
  }

  async function issues() {
    const c = cfg();
    const r = await gh(`/repos/${c.owner}/${c.repo}/issues?state=open&per_page=50`);
    return (await r.json()).filter(i => !i.pull_request);
  }
  async function closeIssue(n, kommentar) {
    const c = cfg();
    if (kommentar) await gh(`/repos/${c.owner}/${c.repo}/issues/${n}/comments`, { method: 'POST', body: JSON.stringify({ body: kommentar }), headers: { 'Content-Type': 'application/json' } }).catch(() => {});
    await gh(`/repos/${c.owner}/${c.repo}/issues/${n}`, { method: 'PATCH', body: JSON.stringify({ state: 'closed' }), headers: { 'Content-Type': 'application/json' } });
  }

  async function issue(title, body) {
    const c = cfg();
    await gh(`/repos/${c.owner}/${c.repo}/issues`, { method: 'POST', body: JSON.stringify({ title, body }), headers: { 'Content-Type': 'application/json' } });
  }

  async function test() {
    const c = cfg();
    const r = await gh(`/repos/${c.owner}/${c.repo}`);
    const j = await r.json();
    return { name: j.full_name, privat: j.private, schreiben: !!(j.permissions && j.permissions.push) };
  }

  /* Binärdatei (z. B. Foto) schreiben */
  async function putFile(path, blob, message) {
    const c = cfg();
    const buf = new Uint8Array(await blob.arrayBuffer()); let bin = '';
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    let sha; try { const r0 = await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}?ref=${encodeURIComponent(c.branch)}`); sha = (await r0.json()).sha; } catch {}
    const body = { message, content: btoa(bin), branch: c.branch }; if (sha) body.sha = sha;
    await gh(`/repos/${c.owner}/${c.repo}/contents/${enc(path)}`, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
    urls.delete(path);
  }

  window.Store = { cfg, ready, url, getJSON, putJSON, putFile, issues, issue, closeIssue, test, ls,
    save(c) { ls.set(LS, { ...ls.get(LS, {}), ...c }); urls.clear(); },
    async clearCache() { try { await caches.delete(CACHE); } catch {} urls.clear(); } };
})();
