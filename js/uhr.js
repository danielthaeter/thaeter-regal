/* Uhr (rechts) und Wetter für Buchholz i. d. N. (links) – nur iPad quer, Startseite + Kalender */
(() => {
  const LAT = 53.3279, LON = 9.8783, ORT = 'Buchholz';
  const WT = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const CODE = c => c === 0 ? ['☀️', 'sonnig'] : c <= 2 ? ['🌤️', 'heiter'] : c === 3 ? ['☁️', 'bewölkt'] : c <= 48 ? ['🌫️', 'Nebel'] :
    c <= 57 ? ['🌦️', 'Nieselregen'] : c <= 67 ? ['🌧️', 'Regen'] : c <= 77 ? ['🌨️', 'Schnee'] : c <= 82 ? ['🌦️', 'Schauer'] : c <= 86 ? ['🌨️', 'Schneeschauer'] : ['⛈️', 'Gewitter'];
  const uhr = document.createElement('div'); uhr.id = 'tmUhr'; uhr.setAttribute('aria-hidden', 'true');
  const wet = document.createElement('div'); wet.id = 'tmWetter'; wet.setAttribute('aria-hidden', 'true');
  document.body.append(uhr, wet);
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    const d = new Date();
    uhr.innerHTML = `<b>${pad(d.getHours())}<i>:</i>${pad(d.getMinutes())}</b><span>${WT[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}</span>`;
  }
  async function wetter() {
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FBerlin&forecast_days=1`);
      const j = await r.json(); const [ic, txt] = CODE(j.current.weather_code);
      wet.innerHTML = `<em>${ic}</em><div><b>${Math.round(j.current.temperature_2m)}°</b><span>${ORT} · ${txt}</span><small>↑ ${Math.round(j.daily.temperature_2m_max[0])}°  ↓ ${Math.round(j.daily.temperature_2m_min[0])}°</small></div>`;
      try { localStorage.setItem('regal.wetter', wet.innerHTML); } catch {}
    } catch { try { const a = localStorage.getItem('regal.wetter'); if (a && !wet.innerHTML) wet.innerHTML = a; } catch {} }
  }
  tick(); setInterval(tick, 5000); wetter(); setInterval(wetter, 30 * 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); wetter(); } });
})();
