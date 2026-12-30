/* Regal (Buchrücken + Cover-Ansicht) und Fotobuch-Leser */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const SOMMER_2022 = ['DJ Robin & Schürze', 'Layla', 'KWiQzFmYe4A'];
const BOOKS = [
 { id: '2003', dir: 'fotobuch/2008', title: 'Du & Ich', kopf: 'Du & Ich · 2003–2008', range: '2003 – 2008', cover: 'fotobuch/2008/img/1448.jpg', coverPos: '50% 35%', stil: 'reise', wer: 'Stefanie & Daniel',
   slogan: 'Kairo, Beirut, Venedig, Rom und Monaco – unsere ersten Reisen mit der AIDA, ein kleiner Boxer, Partys mit Freunden und 2007 ein Türschild mit zwei Namen in Hamburg.', summer: ['Robbie Williams', 'Angels', 'luwAMFcc2f8'] },
 { id: '2009', dir: 'fotobuch/2009', title: 'Zweimal Ja', range: 'Januar – Dezember 2009', cover: 'fotobuch/2009/img/1851.jpg', coverPos: '50% 30%', stil: 'spitze', wer: 'Stefanie & Daniel',
   slogan: 'Im März im Standesamt Hamburg-Nord, im August in St. Johannis und auf Gut Schönau – das Jahr, in dem wir zweimal Ja gesagt haben. Und an Weihnachten waren wir schon fast zu viert.', summer: ['Silbermond', 'Irgendwas bleibt', 'GsRuJjgyZdQ'] },
 { id: '2010', dir: 'fotobuch/2010', title: 'Unser erstes Jahr', range: '25.01.2010 – 24.01.2011', cover: 'fotobuch/2010/img/033.jpg', coverPos: '50% 50%', stil: 'babytagebuch',
   slogan: 'Zwei kleine Wunder auf einmal: der erste Tag, Opa Ullis Willkommensschild, Namensshirts, der erste Brei, die Taufe und unser erstes Weihnachten mit Zipfelmützen.', summer: ['Lena', 'Satellite', 'esTVVjpTzIY'] },
 { id: '2011', dir: 'fotobuch/2011', title: 'Ab dem 1. Geburtstag', range: '25.01.2011 – 24.01.2012', cover: 'fotobuch/2011/img/1307.jpg', coverPos: '50% 40%', stil: 'bausteine',
   slogan: 'Bobbycar, Sandkasten, Huckepack bei Opa und gelbe Regenjacken – und im Mai die ersten eigenen Schritte: 2011 sind wir losgelaufen.', summer: ['Bruno Mars', 'Grenade', 'SR6iYWJxHqs'] },
 { id: '2012', dir: 'fotobuch/2012', title: 'Ab dem 2. Geburtstag', range: '25.01.2012 – 24.01.2013', cover: 'fotobuch/2012/img/3032.jpg', coverPos: '50% 22%', stil: 'krabbeldecke',
   slogan: 'Zwei Kerzen, die ersten Schritte, gelbe Regenjacken im Watt, der erste Tag in der Krippe und unsere Namen im Sand: 2012 war das Jahr der ersten Male.', summer: ['Gotye feat. Kimbra', 'Somebody That I Used to Know', '8UVNT4wvIGY'] },
 { id: '2013', dir: 'fotobuch/2013', title: 'Ab dem 3. Geburtstag', range: '25.01.2013 – 24.01.2014', cover: 'fotobuch/2013/img/958.jpg', coverPos: '50% 50%', stil: 'logbuch',
   slogan: 'Zwei Feen, zwei Matrosinnen, zwei kleine Hexen: Mit dem Schiff nach Kopenhagen, auf Safari im Serengeti-Park und unter der Kuppel von Tropical Islands – 2013 haben wir zum ersten Mal die Welt erkundet.', summer: ['Avicii', 'Wake Me Up', 'IcrbM1l_BoI'] },
 { id: '2014', dir: 'fotobuch/2014', title: 'Ab dem 4. Geburtstag', range: '25.01.2014 – 24.01.2015', cover: 'fotobuch/2014/img/1571.jpg', coverPos: '50% 30%', stil: 'bauplan',
   slogan: 'Ein Haus im Wald, ein Möbelwagen voller Kuscheltiere, Ferien auf dem Ponyhof, der erste Stadtlauf – und der Weihnachtsmann persönlich: 2014 haben wir uns ein Zuhause gebaut.', summer: ['Lilly Wood & The Prick und Robin Schulz', 'Prayer in C', 'fiore9Z5iUg'] },
 { id: '2015', dir: 'fotobuch/2015', title: 'Ab dem 5. Geburtstag', range: '25.01.2015 – 24.01.2016', cover: 'fotobuch/2015/img/3897.jpg', coverPos: '50% 25%', stil: 'spieluhr',
   slogan: 'Vorhang auf für Julia & Sophia: Prinzessinnen-Geburtstag, Tanzshow mit Buchholz 08, Berlin, zwei Wochen Mallorca und jeden Abend Minidisco – 2015 hat das ganze Jahr getanzt!', summer: ['Felix Jaehn feat. Jasmine Thompson', "Ain't Nobody (Loves Me Better)", '5j1RCys4R0g'] },
 { id: '2016', dir: 'fotobuch/2016', title: 'Ab dem 6. Geburtstag', range: '25.01.2016 – 24.01.2017', cover: 'fotobuch/2016/img/6865.jpg', coverPos: '50% 35%', stil: 'schultuete',
   slogan: 'Schultüte, Schulbus, Schwimmkurs: 2016 wurden aus Kita-Kindern Schulkinder – mit Auftritt in der Zirkus-Manege, Fuerteventura und dem ersten Wackelzahn!', summer: ['Imany', "Don't Be So Shy (Filatov & Karas Remix)", 'oitNimHZ0lY'] },
 { id: '2017', dir: 'fotobuch/2017', title: 'Ab dem 7. Geburtstag', range: '25.01.2017 – 24.01.2018', cover: 'fotobuch/2017/img/3812.jpg', coverPos: '50% 35%', stil: 'bilderbuch',
   slogan: 'Es war einmal ein Jahr, in dem zwei Mädchen sieben wurden, Ponys ritten, Mallorca eroberten – und in dem ein kleiner Hund namens Emmy einzog.', summer: ['Luis Fonsi & Daddy Yankee', 'Despacito', 'kJQP7kiw5Fk'] },
 { id: '2018', dir: 'fotobuch/2018', title: 'Ab dem 8. Geburtstag', range: '25.01.2018 – 24.01.2019', cover: 'fotobuch/2018/img/2838.jpg', coverPos: '50% 30%', stil: 'sammelalbum',
   slogan: 'Sammle alle Abenteuer: Essen per Achterbahn, Mary Poppins, Karl May, die erste Akrobatik-Show, eine Nacht auf dem Schiff und König der Löwen – 2018 war ein Volltreffer!' },
 { id: '2019', dir: 'fotobuch/2019', title: 'Ab dem 9. Geburtstag', range: '25.01.2019 – 24.01.2020', cover: 'fotobuch/2019/img/4497.jpg', coverPos: '50% 30%', stil: 'zirkus',
   slogan: 'Manege frei für Julia & Sophia: Akrobatik-Wettkampf, Berlin im Hitzesommer, Hoch am Trapez in Boltenhagen und das große Finale in der Elbphilharmonie – 2019!', summer: ['Shawn Mendes & Camila Cabello', 'Señorita', 'Pkh8UtuejGw'] },
 { id: '2020', dir: 'fotobuch/2020', title: 'Ab dem 10. Geburtstag', range: '25.01.2020 – 24.01.2021', cover: 'fotobuch/2020/img/370.jpg',
   slogan: 'Zehn werden, Masken nähen, Klopapier zählen – 2020 überlebt!', summer: ['Jawsh 685 & Jason Derulo', 'Savage Love', 'gUci-tsiU4I'] },
 { id: '2021', dir: 'fotobuch/2021', title: 'Ab dem 11. Geburtstag', range: '25.01.2021 – 24.01.2022', cover: 'fotobuch/2021/img/687.jpg', stil: 'scrapbook',
   slogan: 'Kopfüber durchs Jahr: Schneeengel machen, Heide-Park-Jahreskarte, Pool einweihen, Wohnmobil kaufen – 2021 war ein Abenteuer!', summer: ['Ed Sheeran', 'Bad Habits', 'orJSJGHjBLI'] },
 { id: '2022', dir: 'fotobuch/2022', title: 'Ab dem 12. Geburtstag', range: '25.01.2022 – 24.01.2023', cover: 'fotobuch/2022/img/221.jpg', coverPos: '50% 0%', stil: 'postkarte',
   slogan: 'Grüße aus 2022: Rokoko, Mickey-Ohren, Backstreet Boys und ganz viel Wohnmobil!', summer: SOMMER_2022 },
 { id: '2023', dir: 'fotobuch/2023', title: 'Ab dem 13. Geburtstag', range: '25.01.2023 – 24.01.2024', cover: 'fotobuch/2023/img/013.jpg', coverPos: '50% 20%', stil: 'magazin',
   slogan: 'Exklusiv: 13 werden, SUP-Sommer, Tante Kristinas Hochzeit und Rothenburg bei Nacht – 2023, das Jahr in Schlagzeilen!', summer: ['Luca-Dante Spadafora, Niklas Dee & Octavian', 'Mädchen auf dem Pferd', 'pt5-IYqp3tM'] },
 { id: '2024', dir: 'fotobuch/2024', title: 'Ab dem 14. Geburtstag', range: '25.01.2024 – 24.01.2025', cover: 'fotobuch/2024/img/1398.jpg', coverPos: '50% 25%', stil: 'kino',
   slogan: 'J&S Pictures präsentiert: Vierzehn. Ein Jahr wie ein Blockbuster. Konfirmation, Paris, Tanzschulball und ein Sommer auf dem Wasser – 2024!', summer: ['Shirin David', 'Bauch Beine Po', 'U5R9dA9EeB8'] },
 { id: '2025', dir: 'fotobuch/2025', title: 'Ab dem 15. Geburtstag', range: '25.01.2025 – 24.01.2026', cover: 'fotobuch/2025/img/1310.jpg', coverPos: '50% 30%', stil: 'ganz',
   slogan: 'Tausend kleine Momente, ein großes Bild: Sonne, Sternenhimmel – Parasailing in der Türkei, Berlin, Ostsee-Sommer und ganz viel Emmy – 2025!', summer: ['HUNTR/X (KPop Demon Hunters)', 'Golden', 'yebNIHKAC4A'] },
 { id: '2026', dir: 'fotobuch/2026', title: 'Ab dem 16. Geburtstag', range: '25.01.2026 – … (in Arbeit)', cover: 'fotobuch/2026/img/048.jpg', coverPos: '50% 30%', stil: 'arbeit',
   slogan: 'Sechzehn werden, allein nach Spanien, Backstreet Boys live – und das Jahr ist noch nicht fertig. Dieses Buch wird gerade geklebt …', summer: ['Shakira & Burna Boy', 'Dai Dai', 'fcnDmrtj6Sk'] },
];
const SOON = ['2019'];
const MUSIK = 'fotobuch/2020';
const HITS = [['Backstreet Boys','I Want It That Way','4fndeDfaWCg'],['Backstreet Boys','Everybody (Backstreet’s Back)','6M6samPEMpM'],['Backstreet Boys','As Long As You Love Me','0Gl2QnHNpkA'],['Backstreet Boys','Show Me the Meaning of Being Lonely','aBt8fN7mJNg'],['Bryan Adams','Summer of ’69','9f06QZCVUHg'],['Bryan Adams','(Everything I Do) I Do It for You','Y0pdQU87dc8'],['Spice Girls','Wannabe','gJLIiF15wjQ'],['Robbie Williams','Angels','luwAMFcc2f8'],['Britney Spears','…Baby One More Time','C-u5WLJ9Yk4']];
const SONGS = [{f:'music/song1_when_youre_not_around.mp3',t:'When You’re Not Around',a:'kaazoom'},{f:'music/song3_i_heard_it_on_the_radio.mp3',t:'I Heard It on the Radio',a:'melodyayresgriffiths'},{f:'music/song5_blue_skies_only.mp3',t:'Blue Skies Only',a:'VibeMode'},{f:'music/song2_pop_nostalgia.mp3',t:'Pop Nostalgia',a:'Playsound'},{f:'music/song4_endless_eurodance.mp3',t:'Endless (Eurodance)',a:'SoundUniverseStudio'}];

/* ---------- Ansichten ---------- */
const VIEWS = ['spines', 'shelf', 'reader', 'planer', 'shopping'];
function show(v) {
  VIEWS.forEach(x => { const el = document.getElementById(x); if (!el) return; if (x === 'reader') el.classList.toggle('on', v === x); else el.style.display = v === x ? '' : 'none'; });
  document.body.dataset.view = v;
}

/* Hintergrundbilder aus dem Daten-Repo nachladen */
function hydrate(root) {
  root.querySelectorAll('[data-bg]').forEach(el => {
    const p = el.dataset.bg; delete el.dataset.bg;
    Store.url(p).then(u => { el.style.backgroundImage = `url(${u})`; }).catch(() => {});
  });
}

/* ---------- Cover-Regal ---------- */
$('#board').innerHTML = '<div class="cf-track" id="cfTrack">' + BOOKS.map(b => `<button class="cfb" data-id="${b.id}" aria-label="Buch ${b.id} öffnen"><span class="bph" data-bg="${b.cover}" style="background-position:${b.coverPos || '50% 25%'}"></span><span class="tt">${b.id}<small>${esc(b.title)}${b.stil === 'arbeit' ? ' · in Arbeit ✏️' : ''}</small></span></button>`).join('') + '</div>';
$('#cfJahre').innerHTML = BOOKS.map(b => `<button data-j="${b.id}">${b.id}</button>`).join('');

/* ---------- Buchseiten ---------- */
let F = {}, WH = new Set(), curDir = '', AE = {};
const AEND = {};   // Änderungen aus der App (fotobuch/<jahr>/aenderungen.json), werden über das Original gelegt
function mitAenderungen(P, a) {
  const S = (a && a.seiten) || {};
  return P.map((p, k) => { const o = S[k]; if (!o) return p; const q = { ...p, i: [...(p.i || [])] }; ['t', 's', 'c'].forEach(f => { if (typeof o[f] === 'string') q[f] = o[f]; }); if (o.i) Object.entries(o.i).forEach(([j, v]) => { if (q.i.length > +j) q.i[+j] = v; }); return q; });
}
function media(it) {
  if (typeof it === 'string' && it[0] === 'v') return `<video data-src="${curDir}/vid/${it}.mp4" data-poster="${curDir}/vid/${it}.jpg" muted loop playsinline preload="none"></video>`;
  const k = typeof it === 'string' ? it : String(it).padStart(3, '0');
  return `<img data-src="${curDir}/img/${k}.jpg" alt="" decoding="async" data-k="${it}">`;
}
const WHOLE = new Set(['180', '327', '474', '475', 'karte', 'mosaik']);
function fit(img) {
  const iw = img.naturalWidth, ih = img.naturalHeight, cw = img.clientWidth, ch = img.clientHeight;
  if (!iw || !cw || !ch) return;
  const k = img.dataset.k, B = F[k];
  if (AE.ganz && AE.ganz[k] && !img.closest('.HERO')) { img.style.objectFit = 'contain'; img.parentElement.classList.add('blurbg'); img.parentElement.style.setProperty('--bg', `url(${img.getAttribute('src')})`); return; }
  if (AE.pos && AE.pos[k]) { img.style.objectFit = 'cover'; img.parentElement.classList.remove('blurbg'); img.style.objectPosition = `${AE.pos[k][0]}% ${AE.pos[k][1]}%`; return; }
  const sc = Math.max(cw / iw, ch / ih), dw = iw * sc, dh = ih * sc, ox = dw - cw, oy = dh - ch;
  const box = B || [0.15, 0.04, 0.85, 0.55];
  let contain = WHOLE.has(k) || WH.has(k), px = 50, py = 50;
  if (ox > 1) { const bw = (box[2] - box[0]) * dw; if (bw > cw * 1.12 && B) contain = true; const c = (box[0] + box[2]) / 2 * dw; const L = Math.min(Math.max(c - cw / 2, 0), ox); px = L / ox * 100; }
  if (oy > 1) { const bh = (box[3] - box[1]) * dh; if (bh > ch * 1.15 && B) contain = true; const top = bh <= ch ? ((box[1] + box[3]) / 2 * dh - ch / 2) : box[1] * dh - ch * .04; const T = Math.min(Math.max(top, 0), oy); py = T / oy * 100; }
  if (!B) { px = 50; py = 28; }
  if (img.closest('.film') || (!B && (ox / dw > .25 || oy / dh > .25)) || (B && (ox / dw > .45 || oy / dh > .45))) contain = true;
  const ph = img.parentElement;
  if (contain && !img.closest('.HERO')) { img.style.objectFit = 'contain'; ph.classList.add('blurbg'); ph.style.setProperty('--bg', `url(${img.getAttribute('src')})`); }
  else { img.style.objectFit = 'cover'; img.style.objectPosition = `${px.toFixed(1)}% ${py.toFixed(1)}%`; }
}
function fitAll(root) { root.querySelectorAll('img[data-k]').forEach(im => { if (!im.getAttribute('src')) return; if (im.complete) fit(im); else im.addEventListener('load', () => fit(im), { once: true }); }); }
const STICKER = ['⭐', '🌸', '💖', '🌈', '✌️', '🦋', '🍓', '☀️', '🎀', '🐾', '🌼', '✨'];
const SPOTS = [[2, 3], [87, 2], [1, 44], [89, 40], [46, 1], [90, 22]];
const STICK = (n, k) => { let h = '<div class="st">'; for (let i = 0; i < n; i++) { const [x, y] = SPOTS[(k * 2 + i * 3) % SPOTS.length]; h += `<b style="left:${x}%;top:${y}%;transform:rotate(${((k * 37 + i * 53) % 50) - 25}deg);animation-delay:${.5 + i * .25}s">${STICKER[(k * 5 + i * 7) % STICKER.length]}</b>`; } return h + '</div>'; };
const BLASEN = (n, k) => { let h = '<div class="bl">'; for (let i = 0; i < n; i++) { const s = 6 + ((k * 7 + i * 5) % 9); h += `<b style="left:${(k * 23 + i * 31) % 86 + 4}%;width:${s}cqw;height:${s}cqw;--d:${8 + (i * 3 + k) % 6}s;--w:${(i * 1.7 + k * .3) % 7}s;--x:${((i * 13 + k) % 9) - 4}cqw"></b>`; } return h + '</div>'; };
const BADGES = ['Neu!', 'OMG!', 'Exklusiv', 'Top 10', 'Must-see', 'Wow!', 'Hot!', 'Story'];
const BADGE = k => `<div class="badge2" style="${k % 2 ? 'right:4%' : 'left:4%'};top:${k % 3 ? 4 : 40}%">${BADGES[k % BADGES.length]}</div>`;
const TICKET = k => `<div class="ticket" style="${k % 2 ? 'right:5%' : 'left:5%'}">Admit One<small>Szene ${k + 1}</small></div>`;
const PUZ = k => `<div class="pz ${['', 'g', 'n'][k % 3]}" style="${k % 2 ? 'right:5%' : 'left:5%'};${k % 3 ? 'bottom:4%' : 'top:3%'};transform:rotate(${(k * 41) % 70 - 35}deg)"></div>`;
const STARS = n => { let h = '<div class="tw">'; for (let i = 0; i < n; i++) h += `<b style="left:${(i * 37 + 11) % 92 + 3}%;top:${(i * 53 + 7) % 88 + 4}%;animation-delay:${(i * 0.43) % 2.6}s;font-size:${2.5 + (i % 3) * 1.4}cqw">✦</b>`; return h + '</div>'; };

function build(b, P) {
  const html = [];
  const scrap = b.stil === 'scrapbook', post = b.stil === 'postkarte', mag = b.stil === 'magazin', kino = b.stil === 'kino', ganz = b.stil === 'ganz', arbeit = b.stil === 'arbeit', bilder = b.stil === 'bilderbuch', samm = b.stil === 'sammelalbum', zirk = b.stil === 'zirkus', bau = b.stil === 'bauplan', uhr = b.stil === 'spieluhr', tuete = b.stil === 'schultuete', kd = b.stil === 'krabbeldecke', lb = b.stil === 'logbuch', btb = b.stil === 'babytagebuch', bst = b.stil === 'bausteine', sp = b.stil === 'spitze', rt = b.stil === 'reise', neu = bilder || samm || zirk || bau || uhr || tuete || kd || lb || btb || bst || sp || rt;
  const JJW = p => p.j ? '<div class="jjw"><i>♥</i><b>Jedes Jahr</b>wieder</div>' : '';
  const PFOTE = k => `<div class="pfoten" style="right:${k % 2 ? 5 : 30}%;top:2.2%;--r:${(k * 37) % 30 - 15}deg"><i></i><i></i><i></i></div>`;
  const STERNE = k => `<div class="zst"><b style="left:${(k * 29) % 80 + 6}%;top:3%">★</b><b style="left:${(k * 53 + 30) % 80 + 6}%;top:${k % 2 ? 94 : 4}%">★</b></div>`;
  const SKIZZE = k => `<svg class="skizze" viewBox="0 0 250 170" fill="none" stroke="currentColor" stroke-width="3" style="${k % 2 ? 'right:6%' : 'left:6%'};${k % 3 ? 'bottom:2.5%' : 'top:2.5%'}"><path d="M20 80 L125 15 L230 80"/><rect x="40" y="78" width="170" height="85"/><rect x="108" y="112" width="34" height="51"/><rect x="58" y="98" width="30" height="26"/><rect x="162" y="98" width="30" height="26"/><path d="M165 45 v-25 h18 v36"/></svg>`;
  const ETIKETT = k => `<div class="etikett" style="right:4%;top:3.4%"><b>Kiste Nr. ${k}</b>Vorsicht: Erinnerungen!</div>`;
  const NOTEN = k => `<div class="noten"><i style="left:${(k * 31) % 70 + 8}%;top:2.6%">${k % 2 ? '♪' : '♫'}</i><i style="left:${(k * 47 + 40) % 70 + 12}%;top:${k % 3 ? 94 : 3}%">${k % 2 ? '♫' : '♪'}</i></div>`;
  const TUETE = k => `<svg class="tuete" viewBox="0 0 110 190" style="${k % 2 ? 'right:4%' : 'left:4%'};${k % 3 ? 'bottom:1.5%' : 'top:3%'};--r:${k % 2 ? 14 : -14}deg"><path d="M10 40 L55 185 L100 40 Z" fill="${['#ff5fa2', '#2ec4d6', '#ffc928', '#8f5cf7'][k % 4]}"/><path d="M22 78 L88 78 L80 104 L30 104Z" fill="${['#ffc928', '#ff5fa2', '#8f5cf7', '#2ec4d6'][k % 4]}"/><path d="M36 128 L74 128 L67 150 L43 150Z" fill="#fff"/><path d="M6 40 Q30 2 55 30 Q80 2 104 40 Z" fill="${['#8f5cf7', '#ffc928', '#2ec4d6', '#ff5fa2'][k % 4]}"/><circle cx="55" cy="12" r="9" fill="#ffc928"/></svg>`;
  const KNOPFF = ['#f2a7bd', '#9bc7d8', '#f6d98b', '#b9a8de', '#a8d8b0'];
  const KNOEPFE = k => `<div class="knoepfe" style="${k % 2 ? 'right:6%' : 'left:6%'};${k % 3 ? 'bottom:2.4%' : 'top:2.4%'}">${[0, 1, 2].map(j => `<i style="--k:${KNOPFF[(k + j) % 5]}"></i>`).join('')}</div>`;
  const ERSTMAL = { 'Zwei!': 'Kerzen<br>auspusten', 'Die ersten Schritte': 'ganz<br>allein laufen', 'Ab an die Nordsee': 'im Watt', 'Ab in die Krippe': 'in der<br>Krippe', 'Herbsturlaub mit Opa': 'Namen<br>im Sand', 'Erster Schnee': 'Schnee-<br>mann', 'Sonne im Februar': 'fliegen', 'Leinen los!': 'auf<br>dem Schiff', 'Safari!': 'Löwen<br>gucken', 'Tropical Islands': 'unter<br>der Kuppel', 'Hoch zu Ross': 'auf<br>dem Pony' };
  const ERST = (p, k) => ERSTMAL[p.t] ? `<div class="erst" style="right:5%;top:${k % 2 ? 4 : 50}%"><span>Das erste</span><b>Mal</b><span>${ERSTMAL[p.t]}</span></div>` : '';
  const HAFEN = { 'Leinen los!': 'Ostsee', 'København': 'København', 'Tropical Islands': 'Krausnick', 'Safari!': 'Hodenhagen' };
  const WIMPELF = ['#c0392b', '#f3f0e6', '#2e5d8a', '#e5b93b'];
  const WIMPEL = k => `<div class="wimpel" style="${k % 2 ? 'right:7%' : 'left:7%'};top:2.6%">${[0, 1, 2, 3, 4, 5].map(j => `<i style="background:${WIMPELF[(j + k) % 4]}"></i>`).join('')}</div>`;
  const ROSE = k => `<svg class="rose" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="2" style="${k % 2 ? 'left:4%' : 'right:4%'};bottom:2%"><circle r="90"/><circle r="70"/><path d="M0 -95 L12 0 L0 95 L-12 0Z M-95 0 L0 12 L95 0 L0 -12Z" fill="currentColor" fill-opacity=".25"/><text x="-8" y="-74" font-size="22" fill="currentColor" stroke="none" font-family="Georgia">N</text></svg>`;
  const BANDF = ['#c5d3bc', '#e9c4cd', '#c8dbe6'];
  const BANDL = k => `<div class="bandl" style="${k % 2 ? 'right:9%' : 'left:9%'};--bf:${BANDF[k % 3]}"></div>`;
  const STEMPEL = (p, k) => (o => o ? `<div class="rstempel" style="${k % 2 ? 'left:6%' : 'right:6%'};bottom:${k % 3 ? 3 : 11}%;--r:${(k * 23) % 30 - 15}deg;--sc:${['#b4452f', '#2f5d7c', '#4b6b3a'][k % 3]}">${esc(o[0])}<b>${esc(o[1])}</b>${esc(o[2])}</div>` : '')(RSTEMP[k % RSTEMP.length]);
  const RSTEMP = [['Hamburg', '♥', 'Germany'], ['Cairo', 'EGY', '2003'], ['Venezia', 'ITA', '2004'], ['Roma', 'ITA', '2006'], ['Monaco', 'MC', '2006'], ['Beirut', 'LBN', '2003'], ['Barcelona', 'ESP', '2006'], ['Rostock', '♥', 'MV']];
  const RINGE = k => `<div class="ringe" style="${k % 2 ? 'left:7%' : 'right:7%'};bottom:2.4%"><i></i><i></i></div>`;
  const SPITZE = k => `<div class="spitzecke ${k % 2 ? 'l' : 'r'}"></div>`;
  const HERZEN = k => `<div class="herzen" style="${k % 2 ? 'left:7%' : 'right:7%'};bottom:2.2%">♡ ♡ ♡</div>`;
  const KFARB = ['#e76f51', '#f9c74f', '#43aa8b', '#577590', '#f3722c'];
  const KLOETZE = (t, k) => `<div class="kloetze" style="left:8%;top:3.5%">${[...(t || '').toUpperCase().replace(/[^A-ZÄÖÜ]/g, '')].slice(0, 6).map((c, j) => `<i style="background:${KFARB[(j + k) % 5]};transform:rotate(${((j * 7 + k) % 9) - 4}deg)">${c}</i>`).join('')}</div>`;
  const FUSS1 = '<g><ellipse rx="11" ry="17"/><circle cx="-7" cy="-23" r="3.5"/><circle cx="0" cy="-25" r="3.5"/><circle cx="7" cy="-23" r="3.5"/></g>';
  const FUSS = k => `<svg class="fuss" viewBox="0 0 300 220" fill="currentColor" style="${k % 2 ? 'right:3%' : 'left:3%'};${k % 3 ? 'bottom:1.5%' : 'top:1.5%'}"><g transform="translate(40 190) rotate(30)">${FUSS1}</g><g transform="translate(90 160) rotate(30)">${FUSS1}</g><g transform="translate(130 110) rotate(40)">${FUSS1}</g><g transform="translate(190 95) rotate(40)">${FUSS1}</g><g transform="translate(230 45) rotate(50)">${FUSS1}</g></svg>`;
  const EINZEL = k => `<div class="einzel" style="background:${KFARB[k % 5]};${k % 2 ? 'right:5%' : 'left:5%'};${k % 3 ? 'bottom:2%' : 'top:2%'};transform:rotate(${(k % 5) * 4 - 8}deg)">${'ABCDEFGHIJKLMNOPRSTUVWZ'[k % 23]}</div>`;
  const DEKO = (n, k) => rt ? (k % 3 === 1 && n !== 10 && n !== 14 ? STEMPEL(null, k) : '') : sp ? (k % 4 === 1 ? RINGE(k) : k % 4 === 3 ? SPITZE(k) : '') : btb ? (k % 5 === 2 ? BANDL(k) : k % 5 === 4 ? HERZEN(k) : '') : bst ? (k % 4 === 1 ? FUSS(k) : k % 4 === 3 ? EINZEL(k) : '') : kd ? (k % 3 === 1 ? KNOEPFE(k) : '') : lb ? (k % 4 === 1 ? WIMPEL(k) : k % 4 === 3 ? ROSE(k) : '') : bau ? (k % 4 === 1 ? SKIZZE(k) : '') : uhr ? (k % 2 ? NOTEN(k) : '') : tuete ? (k % 3 === 0 ? TUETE(k) : '') : bilder ? (k % 3 === 1 ? PFOTE(k) : '') : samm ? '' : zirk ? STERNE(k) : arbeit ? (p => p ? `<div class="postit" style="${k % 2 ? 'right:4%' : 'left:4%'};${k % 3 ? 'bottom:3%' : 'top:3%'}">${esc(p)}</div>` : '')((P[k] || {}).n) : ganz ? (k % 4 === 3 ? PUZ(k) : '') : kino ? (k % 4 === 2 ? TICKET(k) : '') : mag ? (k % 4 === 1 ? BADGE(k) : '') : post ? BLASEN(n > 4 ? 5 : 3, k) : scrap ? (n > 4 ? STICK(2, k) : STICK(1, k)) : STARS(n);
  const MARKEN = [['#2f6fb2', '💌'], ['#e0485f', '☀️'], ['#2a9d7f', '🌊'], ['#f0a32b', '🚐'], ['#8a5cc7', '🎡']];
  const MARKE = (k, t) => post ? `<div class="marke" style="--m:${MARKEN[k % 5][0]}"><span>${MARKEN[k % 5][1]}<small>${esc(t || b.id)}</small></span></div>` : '';
  html.push(`<div class="page cover${scrap ? '' : ' glitter'}" data-density="hard">${DEKO(10, 1)}<div class="pg"><div class="frame" data-bg="${b.cover}" style="background-position:${b.coverPos || '50% 25%'}"></div><div><h1>${esc(b.wer || 'Julia & Sophia')}</h1><div class="sub">${esc(b.title)}</div><div class="yr">${esc(b.range)}</div></div></div></div>`);
  const words = b.slogan.split(' ').map((w, i) => `<span style="animation-delay:${.15 + i * .12}s">${esc(w)}</span>`).join(' ');
  html.push(`<div class="page ttl${scrap ? '' : ' glitter'}">${DEKO(14, 2)}<div class="pg"><div class="spark">✦ ✦ ✦</div><blockquote${b.slogan.length > 120 ? ' style="font-size:5.6cqw"' : b.slogan.length > 90 ? ' style="font-size:6.6cqw"' : ''}>${words}</blockquote><p>${esc(b.wer || 'Julia & Sophia')} · ${esc(b.range)}</p><div class="spark">✦ ✦ ✦</div></div></div>`);
  const yt = id => `https://www.youtube.com/watch?v=${id}`;
  html.push(`<div class="page snd lila anim"><div class="pg"><header><h3>Unser Soundtrack ${esc(b.id)}</h3><p>Mamas Lieblingssongs – antippen und laut aufdrehen! Die Buch-Musik macht dann Pause.</p></header><ul class="hits">${b.summer ? `<li class="sh glitter"><a href="${yt(b.summer[2])}" target="fotobuchmusik" rel="noopener" class="yt"><em>☀ Sommerhit ${esc(b.id)}</em><b>${esc(b.summer[1])}</b><span>${esc(b.summer[0])} · der offizielle Sommerhit des Jahres</span><i>▶</i></a></li>` : ''}<li class="all"><a href="https://www.youtube.com/watch_videos?video_ids=${[...(b.summer ? [b.summer[2]] : []), ...HITS.map(h => h[2])].join(',')}" target="fotobuchmusik" rel="noopener" class="yt"><b>▶ Alle Songs hintereinander abspielen</b><span>Spielt unten im Mini-Player – einmal auf Play tippen, dann läuft alles durch, auch beim Blättern</span><i>♫</i></a></li>${HITS.map(h => `<li><a href="${yt(h[2])}" target="fotobuchmusik" rel="noopener" class="yt"><b>${esc(h[1])}</b><span>${esc(h[0])}</span><i>▶</i></a></li>`).join('')}</ul><p class="credit">Im Buch läuft lizenzfreie Musik von Pixabay: ${SONGS.map(x => esc(x.t) + ' (' + esc(x.a) + ')').join(' · ')}</p></div></div>`);
  P.forEach((p, k) => {
    const bg = p.b === 'glitzer' ? 'glitter' : p.b, odd = k % 2 ? '' : ' odd', no = `<span class="no">${k + 1}</span>`;
    if (p.l === 'HERO') {
      const over = p.t ? `<div class="over${p.o ? ' ' + p.o : ''}"><h3>${esc(p.t)}</h3>${p.s ? `<p>${esc(p.s)}</p>` : ''}${p.c ? `<div class="cap">${esc(p.c)}</div>` : ''}</div>`
                       : `<div class="over small">${p.s ? `<p>${esc(p.s)}</p>` : ''}<div class="cap">${esc(p.c)}</div></div>`;
      html.push(`<div class="page HERO anim ${bg}${odd}" data-pi="${k}">${mag || kino || ganz || neu ? '' : arbeit ? DEKO(0, k) : DEKO(6, k)}${JJW(p)}${zirk && p.t ? '<div class="vorhang"><i></i><i></i></div>' : ''}${samm && p.t ? `<div class="sammelkopf">Mein Stickeralbum ${esc(b.id)}</div>` : ''}${bilder && p.t ? `<div class="kapitel">${esc(p.s || '')}</div>` : ''}${bau ? `<div class="raum">Thaeter · Hausbuch ${esc(b.id)}</div>${ETIKETT(P.slice(0, k + 1).filter(q => q.l === 'HERO').length)}` : ''}${uhr ? `<div class="akt">♪ Spieluhr ${esc(b.id)} ♪</div>` : ''}${tuete ? TUETE(k) : ''}${btb ? `<div class="seite1">Unser erstes Jahr · Seite ${P.slice(0, k + 1).filter(q => q.l === 'HERO').length}</div>${BANDL(k)}` : ''}${bst ? KLOETZE(p.t, k) : ''}${rt ? `<div class="rt-kopf">Reisetagebuch · ${esc(b.range)}</div>${p.t && /AIDA|Mittelmeer/.test(p.t) ? `<div class="bordkarte" style="right:6%"><div>Boarding Pass<b>${esc(p.t)}</b>${esc(p.s || '')}</div><i>J&amp;S ✈</i></div>` : ''}` : ''}${sp ? `<div class="sp-kopf">Stefanie &amp; Daniel · ${esc(b.id)}</div>` : ''}${kd ? `<div class="flicken">Flicken ${P.slice(0, k + 1).filter(q => q.l === 'HERO').length} · ${esc(b.id)}</div>${ERST(p, k)}` : ''}${lb ? `<div class="reise">Logbuch ${esc(b.id)} · Eintrag ${P.slice(0, k + 1).filter(q => q.l === 'HERO').length}</div>${p.t ? `<div class="stempel" style="right:5%;top:3%">${HAFEN[p.t] ? 'Hafen' : 'Logbuch'}<b>${HAFEN[p.t] || 'Nr. ' + P.slice(0, k + 1).filter(q => q.l === 'HERO').length}</b>${esc(p.s || b.id)}</div>` : ''}` : ''}${ganz && p.t ? `<div class="teil"><i></i>Teil ${P.slice(0, k + 1).filter(q => q.l === 'HERO' && q.t).length} · ${esc(b.id)}</div>` : ''}${kino && p.t ? `<div class="plakat">J&amp;S Pictures präsentiert<b>Ein Film von Julia &amp; Sophia</b></div>` : ''}${p.t ? MARKE(k) : ''}${mag && p.t ? `<div class="kopf"><b>J<em>&amp;</em>S</b><span>Nr. ${k + 1} · ${esc(b.id)}<br>Das Magazin für<br>Julia &amp; Sophia</span></div>` : ''}<div class="pg"><div class="full">${media(p.i[0])}</div>${over}${post ? '<button class="brief" aria-label="Text zeigen">✉</button>' : mag ? '<button class="brief" aria-label="Text zeigen">Aa</button>' : kino ? '<button class="brief" aria-label="Text zeigen">🎬</button>' : ganz ? '<button class="brief" aria-label="Text zeigen">🧩</button>' : bilder ? '<button class="brief" aria-label="Text zeigen">📖</button>' : samm ? '<button class="brief" aria-label="Text zeigen">✨</button>' : zirk ? '<button class="brief" aria-label="Text zeigen">🎪</button>' : ''}${no}</div></div>`); return;
    }
    const head = (p.t || p.s) ? `<header>${p.t ? `<h3>${esc(p.t)}</h3>` : ''}${p.s ? `<p>${esc(p.s)}</p>` : ''}</header>` : '';
    const fig = p.l === 'LEER' ? `<figure class="LEER">${(p.leer || []).map(t => `<div class="leer">${esc(t)}</div>`).join('')}</figure>` : p.l === 'FILM' ? `<figure class="FILM"><div class="film">${p.i.map(i => `<div class="ph">${media(i)}</div>`).join('')}</div></figure>`
      : `<figure class="${p.l}">${p.i.map((i, j) => `<div class="ph">${media(i)}${p.l === 'VID' && j === 0 ? '<span class="badge">▶ Video</span>' : ''}</div>`).join('')}</figure>`;
    const hand = ['POL', 'MOS', 'FILM'].includes(p.l) ? ' hand' : '';
    html.push(`<div class="page anim ${p.l} ${bg}${odd}" data-pi="${k}">${k % 3 === 1 || zirk || bau || uhr || tuete || kd || lb || btb || bst || sp || rt || !(scrap || post || mag || kino || ganz || neu) || (arbeit && p.n) ? DEKO(bg === 'glitter' ? 9 : 4, k) : ''}${JJW(p)}${post && p.t ? MARKE(k) : ''}<div class="pg">${p.h ? `<div class="hintertext">${p.h.split('\n').map(z => `<p>${esc(z)}</p>`).join('')}</div>` : ''}${head}${fig}${p.c ? `<p class="cap${hand}">${esc(p.c)}</p>` : ''}${no}</div></div>`);
  });
  if (html.length % 2) html.push(`<div class="page lila"><div class="pg" style="justify-content:center;text-align:center"><p class="cap hand" style="font:700 7cqw Caveat,cursive">Fortsetzung folgt …</p></div></div>`);
  html.push(`<div class="page cover glitter" data-density="hard"><div class="pg" style="justify-content:center;text-align:center"><h1 style="font-size:9cqw"><button type="button" class="rueckherz" data-buch="${esc(b.id)}" aria-label="Herz">♥</button></h1><div class="sub">Mit Liebe gemacht</div></div></div>`);
  return html.join('');
}

/* ---------- Musik ---------- */
let pf = null, cur = null, SEITEN = [];
const song = $('#song'); song.volume = .6; song.preload = 'auto'; let si = 0, songDir = MUSIK;
async function load(i) { si = (i + SONGS.length) % SONGS.length; $('#mtitle').textContent = SONGS[si].t; try { song.src = await Store.url(songDir + '/' + SONGS[si].f); } catch {} }
song.addEventListener('ended', () => { load(si + 1).then(() => song.play().catch(() => {})); });
$('#mnext').addEventListener('click', () => { load(si + 1).then(() => setMusic(true)); });
let wantMusic = false;
function setMusic(on) {
  wantMusic = on;
  if (on) { const go = () => song.play().then(() => { $('#mbtn').classList.add('on'); $('#mbtn').setAttribute('aria-pressed', 'true'); }).catch(() => {}); if (song.src) go(); else load(si).then(go); }
  else { song.pause(); $('#mbtn').classList.remove('on'); $('#mbtn').setAttribute('aria-pressed', 'false'); }
}

/* Speicher schonen: nur Seiten in der Nähe laden */
const NEAR = 4;
function window_(el) {
  const c = pf.getCurrentPageIndex();
  el.querySelectorAll('.page').forEach((pg, i) => {
    const near = Math.abs(i - c) <= NEAR;
    pg.querySelectorAll('img[data-src]').forEach(im => {
      if (near) {
        if (!im.getAttribute('src') && !im.dataset.busy) {
          im.dataset.busy = 1;
          Store.url(im.dataset.src).then(u => { im.addEventListener('load', () => { if (pg.classList.contains('in')) fit(im); }, { once: true }); im.src = u; }).catch(() => {}).finally(() => delete im.dataset.busy);
        }
      } else if (im.getAttribute('src')) { im.removeAttribute('src'); const ph = im.parentElement; ph.classList.remove('blurbg'); ph.style.removeProperty('--bg'); }
    });
    pg.querySelectorAll('video[data-src]').forEach(v => {
      if (near) {
        if (!v.getAttribute('src') && !v.dataset.busy) {
          v.dataset.busy = 1;
          Store.url(v.dataset.poster).then(u => v.poster = u).catch(() => {});
          Store.url(v.dataset.src).then(u => { v.src = u; if (pg.classList.contains('in')) v.play().catch(() => {}); }).catch(() => {}).finally(() => delete v.dataset.busy);
        }
      } else if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); }
    });
  });
}
function refresh() {
  const el = $('#book'); if (!el || !pf) return;
  window_(el);
  el.querySelectorAll('.page').forEach(pg => {
    const vis = pg.style.display !== 'none' && pg.offsetParent !== null && getComputedStyle(pg).visibility !== 'hidden';
    pg.classList.toggle('in', vis); if (vis) fitAll(pg);
    if (pg.classList.contains('HERO') && /stil-(postkarte|magazin|kino|ganz|bilderbuch|sammelalbum|zirkus)/.test($('#book').className)) {
      const ov = pg.querySelector('.over');
      if (ov) { if (vis) { if (!pg._kv) { clearTimeout(pg._kt); ov.classList.remove('weg'); pg._kt = setTimeout(() => ov.classList.add("weg"), 3000); } } else { clearTimeout(pg._kt); ov.classList.remove('weg'); } pg._kv = vis; }
    }
    pg.querySelectorAll('video').forEach(v => { if (vis) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
  });
  $('#cnt').textContent = `${pf.getCurrentPageIndex() + 1} / ${pf.getPageCount()}`;
}
const BUCH = {};
async function open(id, startAt, aendVorgabe) { curId = id;
  const b = BOOKS.find(x => x.id === id); if (!b) return;
  if (!Store.ready()) { window.Einstellungen && Einstellungen.open('Zum Anschauen der Fotobücher bitte einmal den Zugang eintragen.'); return; }
  cur = b; curDir = b.dir;
  if (!song.src) load(si);   // Musik vorab laden, damit der Musik-Knopf sofort (direkt beim Tippen) abspielen kann – nötig für iPad/iPhone
  show('reader'); $('#rtitle').textContent = b.kopf || `${b.id} · ${b.title}`;
  const host = $('#stage'); host.innerHTML = '<div id="book"><p class="laden">Buch wird geladen …</p></div>';
  try {
    if (!BUCH[id]) { const u = await Store.url(b.dir + '/buch.json'); BUCH[id] = await (await fetch(u)).json(); }
  } catch (e) { host.innerHTML = '<p class="laden">Das Buch konnte nicht geladen werden. Bitte Internet und Zugang prüfen.</p>'; return; }
  if (aendVorgabe) AEND[id] = aendVorgabe;
  else if (!AEND[id]) { try { const u = await Store.url(b.dir + '/aenderungen.json'); AEND[id] = await (await fetch(u)).json(); } catch { AEND[id] = {}; } }
  AE = AEND[id] || {};
  F = BUCH[id].faces || {}; WH = new Set((BUCH[id].whole || []).map(String));
  host.innerHTML = '<div id="book"></div>'; const el = $('#book'); el.className = 'stil-' + (b.stil || 'glitzer'); el.innerHTML = build(b, mitAenderungen(BUCH[id].pages, AE)); hydrate(el);
  if (b.stil === 'sammelalbum') el.querySelectorAll('.page:not(.HERO) .ph').forEach((ph, i) => { if (!ph.closest('.film')) ph.dataset.n = i + 1; });
  if (b.stil === 'postkarte') el.querySelectorAll('.POL .ph').forEach(ph => { const k = document.createElement('i'); k.className = 'klammer'; ph.appendChild(k); });
  if (b.stil === 'scrapbook') el.querySelectorAll('.page:not(.HERO) .ph').forEach((ph, i) => { if (ph.closest('.film')) return; const t = document.createElement('i'); t.className = `tape t${i % 5 + 1}${i % 4 === 3 ? ' ecke' : ''}`; t.style.setProperty('--r', `${((i * 47) % 14) - 7}deg`); ph.appendChild(t); });
  const portrait = innerWidth < innerHeight * 1.05;
  const h = host.clientHeight - 8, w = host.clientWidth - 8;
  const ph = Math.min(h, (portrait ? w : w / 2) * 4 / 3), pw = ph * 3 / 4;
  pf = new St.PageFlip(el, { width: Math.round(pw), height: Math.round(ph), size: 'fixed', showCover: true, usePortrait: true, mobileScrollSupport: false, maxShadowOpacity: .35, flippingTime: 850 });
  SEITEN = [...el.querySelectorAll('.page')];
  pf.loadFromHTML(el.querySelectorAll('.page'));
  pf.on('flip', () => setTimeout(refresh, 30)); pf.on('changeState', e => { if (e.data === 'read') setTimeout(refresh, 30); }); pf.on('changeOrientation', () => setTimeout(refresh, 30));
  const startIdx = typeof startAt === 'string' && startAt[0] === 'p' ? SEITEN.findIndex(e => e.dataset.pi === startAt.slice(1)) : startAt;
  if (startIdx > 0) pf.turnToPage(startIdx);
  setTimeout(refresh, 60);
  if (location.hash !== '#buch-' + id) history.replaceState(null, '', '#buch-' + id);
}
let from = 'spines';
let curId = null;
function close() { miniZu(); if (pf) { pf.destroy(); pf = null; } show('shelf'); hydrate($('#board')); const id = curId; requestAnimationFrame(() => { cfGo(id || BOOKS[BOOKS.length - 2].id, false); cfFlow(); }); setMusic(false); history.replaceState(null, '', location.pathname + location.search); }

/* ---------- Startansicht: Buchrücken + Familienplaner ---------- */
const YEARS = []; for (let y = 2010; y <= 2026; y++) YEARS.push(y);
const kind = y => BOOKS.some(b => +b.id === y) ? 'dig' : y <= 2015 ? 'orig' : y <= 2019 ? 'late' : y === 2026 ? 'work' : 'plan';
const IMG_AR = 1057 / 706;
(function spines() {
  const n = YEARS.length;
  $('#row').innerHTML = '<div class="sw" id="sw">' + YEARS.map((y, i) => {
    const k = kind(y) + (y === 2026 && kind(y) === 'dig' ? ' work' : ''); const h = [0, 6, 2, 9, 4, 0, 7, 3, 5, 1, 8, 0, 4, 6, 2, 7, 10][i] || 0;
    return `<button class="sp ${k}" data-y="${y}" style="--x:${(i / (n - 1) * 100).toFixed(3)}%;--ar:${(IMG_AR / n).toFixed(5)};--h:${h}px" aria-label="${y}"><span class="hd"><span class="yr">${y}</span></span><span class="im"></span><span class="ft"></span></button>`;
  }).join('') + '</div>';
})();
function loadRegalBild() { if (Store.ready()) { Store.url('regal/regal.jpg').then(u => $('#spines').style.setProperty('--regal', `url(${u})`)).catch(() => {}); const b = BOOKS[BOOKS.length - 2]; Store.url(b.cover).then(u => $('#polBild').style.backgroundImage = `url(${u})`).catch(() => {}); } }
const CARDS = { orig: ['📔', 'Greif zum Original!', 'Dieses Album gibt es nur in echt – von dir gemacht, mit ganz viel Liebe. Es steht bei uns im Regal.'],
  late: ['📦', 'Wird nachgeliefert', 'Papa sortiert schon fleißig. Dieses Jahr kommt bald dazu!'],
  plan: ['✨', 'Kommt bald', 'Dieses Jahr wird gerade vorbereitet – mit ganz neuen Effekten.'],
  work: ['✏️', 'In Arbeit', 'Das Jahr läuft noch – hier wird gerade fleißig gesammelt.'] };
function card(k, y) { const c = CARDS[k]; $('#cic').textContent = c[0]; $('#ch').textContent = `${y} · ${c[1]}`; $('#cp').textContent = c[2]; $('#card').classList.add('on'); $('#cok').focus(); }
$('#cok').addEventListener('click', () => $('#card').classList.remove('on'));
$('#card').addEventListener('click', e => { if (e.target.id === 'card') $('#card').classList.remove('on'); });
$('#row').addEventListener('click', e => {
  const s = e.target.closest('.sp'); if (!s) return;
  const y = s.dataset.y, k = kind(+y);
  if (k === 'dig') { from = 'spines'; radioAus(); open(y); setMusic(true); } else card(k, y);
});
$('#toCovers').addEventListener('click', () => { show('shelf'); hydrate($('#board')); requestAnimationFrame(() => { cfGo(BOOKS[BOOKS.length - 2].id, false); cfFlow(); }); });
$('#toKal').addEventListener('click', () => window.Kalender && Kalender.open());
$('#cfKal').addEventListener('click', () => window.Kalender && Kalender.open());
$('#neuTermin').addEventListener('click', () => window.Kalender && Kalender.neu());
$('#toShop').addEventListener('click', () => window.Shopping && Shopping.open());
$('#neuEinkauf').addEventListener('click', () => window.Shopping && Shopping.neu());
/* Cover-Flow */
const cfT = () => $('#cfTrack');
function cfFlow() {
  const t = cfT(); if (!t) return; const mid = t.scrollLeft + t.clientWidth / 2; let best = null, bd = 1e9;
  t.querySelectorAll('.cfb').forEach(el => {
    const c = el.offsetLeft + el.offsetWidth / 2, d = (c - mid) / el.offsetWidth, a = Math.max(-1.6, Math.min(1.6, d));
    el.style.transform = `perspective(1400px) translateZ(${-Math.abs(a) * 160}px) rotateY(${-a * 38}deg) scale(${1 - Math.min(Math.abs(a), 1.6) * .12})`;
    el.style.zIndex = 100 - Math.round(Math.abs(d) * 10); el.style.opacity = Math.abs(d) > 2.6 ? .5 : 1;
    if (Math.abs(d) < bd) { bd = Math.abs(d); best = el.dataset.id; }
  });
  document.querySelectorAll('#cfJahre button').forEach(b => b.classList.toggle('on', b.dataset.j === best));
}
function cfGo(id, smooth = true) { const t = cfT(), el = t && t.querySelector(`.cfb[data-id="${id}"]`); if (el) t.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' }); }
cfT().addEventListener('scroll', () => requestAnimationFrame(cfFlow), { passive: true });
addEventListener('resize', () => requestAnimationFrame(cfFlow));
$('#cfJahre').addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) cfGo(b.dataset.j); });
/* 90s Radio: 1. Tipp bigFM 2000er, 2. Tipp bigFM Throwback, 3. Tipp aus */
const SENDER = [['bigFM 2000er', 'https://stream.bigfm.de/2000er/mp3-128'], ['bigFM Throwback', 'https://stream.bigfm.de/throwback/mp3-128']];
let rIdx = -1; const radio = $('#radio');
function radioSet(i) {
  rIdx = i; const btn = $('#radioBtn'); setTimeout(() => document.querySelectorAll('.kradio').forEach(k => { k.setAttribute('aria-pressed', btn.getAttribute('aria-pressed')); k.querySelector('.radio-lbl').textContent = $('#radioLbl').textContent.replace('90s Radio', 'Radio'); }), 0);
  if (i < 0) { radio.pause(); radio.removeAttribute('src'); radio.load(); btn.setAttribute('aria-pressed', 'false'); $('#radioLbl').textContent = 'Radio'; return; }
  setMusic(false); radio.src = SENDER[i][1]; radio.play().catch(() => {}); btn.setAttribute('aria-pressed', 'true'); $('#radioLbl').textContent = SENDER[i][0] + (i < SENDER.length - 1 ? ' ›' : ' ■');
}
function radioAus() { if (rIdx >= 0) radioSet(-1); }
$('#radioBtn').addEventListener('click', () => radioSet(rIdx + 1 < SENDER.length ? rIdx + 1 : -1));
$('#toSpines').addEventListener('click', () => show('spines'));
$('#board').addEventListener('click', e => { const b = e.target.closest('.cfb[data-id]'); if (!b) return; const t = cfT(), mid = t.scrollLeft + t.clientWidth / 2, c = b.offsetLeft + b.offsetWidth / 2; if (Math.abs(c - mid) > b.offsetWidth * .5) { cfGo(b.dataset.id); return; } from = 'shelf'; radioAus(); open(b.dataset.id); setMusic(true); });
$('#back').addEventListener('click', close);
$('#stage').addEventListener('click', e => { const b = e.target.closest('.brief'); if (!b) return; e.stopPropagation(); e.preventDefault(); const pg = b.closest('.page'); const ov = pg.querySelector('.over'); clearTimeout(pg._kt); ov.classList.toggle('weg'); if (!ov.classList.contains('weg')) pg._kt = setTimeout(() => ov.classList.add("weg"), 3000); }, true);
['pointerdown', 'mousedown', 'touchstart', 'touchend', 'pointerup', 'mouseup'].forEach(t => $('#stage').addEventListener(t, e => { if (e.target.closest('.brief, a.yt')) e.stopPropagation(); }, true));
/* iPhone/iPad: Musik darf erst nach einer Berührung starten – beim ersten Tippen im Buch nachholen */
['touchend', 'pointerup', 'click'].forEach(t => document.addEventListener(t, e => { if (wantMusic && song.paused && song.src && !e.target.closest('a.yt, #mbtn')) song.play().then(() => { $('#mbtn').classList.add('on'); $('#mbtn').setAttribute('aria-pressed', 'true'); }).catch(() => {}); }, true));
$('#prev').addEventListener('click', () => pf && pf.flipPrev());
$('#next').addEventListener('click', () => pf && pf.flipNext());
$('#mbtn').addEventListener('click', () => { const on = song.paused; setMusic(on); if (on) ytHint(); });
let ytOpen = false;
document.addEventListener('click', e => { const a = e.target.closest('a.yt'); if (!a) return; e.preventDefault(); e.stopPropagation(); setMusic(false); miniPlayer(a.href); }, true);
/* YouTube-Mini-Player im Album: läuft beim Blättern weiter (iPhone/iPad stoppen die YouTube-App im Hintergrund) */
function miniPlayer(href) {
  const u = new URL(href), ids = (u.searchParams.get('video_ids') || u.searchParams.get('v') || '').split(',').filter(Boolean);
  if (!ids.length) return;
  let m = $('#ytmini');
  if (!m) { m = document.createElement('div'); m.id = 'ytmini'; $('#reader').append(m); }
  const q = new URLSearchParams({ autoplay: '1', playsinline: '1', rel: '0', modestbranding: '1' }); if (ids.length > 1) q.set('playlist', ids.slice(1).join(','));
  m.innerHTML = `<div class="ytk"><span>♫ Soundtrack</span><a href="${esc(href)}" target="fotobuchmusik" rel="noopener" title="In YouTube öffnen">↗</a><button aria-label="Player schließen">✕</button></div><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ids[0])}?${q}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="YouTube"></iframe>`;
  m.querySelector('button').onclick = miniZu;
  m.querySelector('.ytk a').onclick = ev => { ev.stopPropagation(); ytOpen = true; miniZu(); };
  m.classList.add('show');
}
function miniZu() { const m = $('#ytmini'); if (m) { m.classList.remove('show'); m.innerHTML = ''; } }
function ytHint() { if (!ytOpen) return; const t = $('#ythint'); t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 6000); }
$('#ythint').addEventListener('click', e => { e.currentTarget.classList.remove('show'); ytOpen = false; });
addEventListener('keydown', e => { if (!pf) return; if (e.key === 'ArrowRight') pf.flipNext(); if (e.key === 'ArrowLeft') pf.flipPrev(); });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (pf && cur) { const i = pf.getCurrentPageIndex(); pf.destroy(); pf = null; open(cur.id, i); } }, 300); });

window.Regal = { show, open, hydrate, loadRegalBild, close: () => { show('spines'); history.replaceState(null, '', location.pathname + location.search); } };
loadRegalBild();
const m = location.hash.match(/^#buch-(\d{4})(?:-p(\d+))?$/);
if (m) open(m[1], m[2] ? 'p' + m[2] : 0); else if (location.hash === '#planer') setTimeout(() => window.Kalender && Kalender.open(), 0); else if (location.hash === '#shopping') setTimeout(() => window.Shopping && Shopping.open(), 0); else show('spines');
/* Mosaik antippen: großes Bild zum Hineinzoomen */
document.addEventListener('click', e => {
  const ph = e.target.closest('.MOSAIK .ph'); if (!ph) return; const img = ph.querySelector('img'); if (!img || !img.getAttribute('src')) return;
  e.stopPropagation(); e.preventDefault();
  const z = document.createElement('div'); z.id = 'mosaikzoom'; z.innerHTML = '<button aria-label="Schließen">✕</button><img alt="Mosaik">';
  const big = z.querySelector('img'); big.src = img.getAttribute('src');
  big.onload = () => { z.scrollLeft = (z.scrollWidth - z.clientWidth) / 2; z.scrollTop = (z.scrollHeight - z.clientHeight) / 2; };
  Store.url(curDir + '/img/mosaik_gross.jpg').then(u => { big.src = u; }).catch(() => {});
  z.querySelector('button').onclick = ev => { ev.stopPropagation(); z.remove(); }; document.body.appendChild(z);
}, true);
Object.assign(window.Regal, { BOOKS, cfFlow, buch: () => cur && { b: cur, id: curId, roh: BUCH[curId], aend: AEND[curId] || {}, seiten: mitAenderungen(BUCH[curId].pages, AEND[curId] || {}), pf, els: SEITEN }, neuLaden: (aend) => { if (!cur) return; AEND[curId] = aend; const i = pf ? pf.getCurrentPageIndex() : 0; if (pf) { pf.destroy(); pf = null; } open(curId, i, aend); } });
/* Druckversion: alle Seiten eines Buches als HTML (ohne Blättern) – wird für die Saal-Druckdatei genutzt */
async function druckHTML(id) {
  const b = BOOKS.find(x => x.id === id); if (!b) throw new Error('Buch fehlt');
  if (!BUCH[id]) { const u = await Store.url(b.dir + '/buch.json'); BUCH[id] = await (await fetch(u)).json(); }
  if (!AEND[id]) { try { const u = await Store.url(b.dir + '/aenderungen.json'); AEND[id] = await (await fetch(u)).json(); } catch { AEND[id] = {}; } }
  AE = AEND[id]; F = BUCH[id].faces || {}; WH = new Set((BUCH[id].whole || []).map(String)); curDir = b.dir; cur = b;
  return { b, html: build(b, mitAenderungen(BUCH[id].pages, AE)), seiten: mitAenderungen(BUCH[id].pages, AE) };
}
Object.assign(window.Regal, { druckHTML, fitAll });
})();
