/* ============================================================
   SAYURI — script.js
   ============================================================ */

/* ── CONFIG ─────────────────────────────────────────────────── */
// 💕 Empezamos nuestra relación el 3 de Marzo de 2026
const START_DATE = new Date('2026-03-03T00:00:00');

// Respeta la preferencia del sistema: si pide menos movimiento, no creamos
// partículas, no auto-avanzamos el carrusel y el ECG queda estático.
const REDUCE_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ── Fotos del carrusel (curadas: solo las mejores) ─────────────
   Quitadas a propósito:
     · foto_10, foto_11 → ella de espaldas en la piscina
     · foto_02 → captura rotada de Instagram (con texto encima)
     · foto_03, foto_04 → fotos de una pantalla (videollamada/monitor)
     · heic_04, heic_07 → fotos rotadas / mal orientadas
     · foto_06 → muy borrosa, con una tercera persona
   ──────────────────────────────────────────────────────────── */
const PHOTOS = [
  // ⭐ Lo mejor del álbum "yo y mi novia" (curado entre 300 fotos)
  { src: 'fotos/n01.jpg',     alt: 'Marco y Sayuri sonriendo en una selfie' },
  { src: 'fotos/n02.jpg',     alt: 'Marco y Sayuri mirándose frente al mural de la luna' },
  { src: 'fotos/n04.jpg',     alt: 'Marco besando a Sayuri en la mejilla' },
  { src: 'fotos/heic_08.jpg', alt: 'Marco y Sayuri con Luna' },
  { src: 'fotos/n03.jpg',     alt: 'Selfie de los dos con el ramo de flores' },
  { src: 'fotos/n05.jpg',     alt: 'Retrato de Sayuri' },
  { src: 'fotos/n06.jpg',     alt: 'Sayuri riendo con el ramo' },
  { src: 'fotos/n09.jpg',     alt: 'Marco y Sayuri frente al mural de luna llena' },
  { src: 'fotos/n07.jpg',     alt: 'Sayuri riendo en el parque' },
  { src: 'fotos/n08.jpg',     alt: 'Sayuri haciendo un corazón con las manos en la cena' },
  { src: 'fotos/foto_05.jpg', alt: 'Sayuri con gorro' },
  { src: 'fotos/n12.jpg',     alt: 'Sayuri con dos helados' },
  { src: 'fotos/n13.jpg',     alt: 'Sayuri riendo en la cena de sushi' },
  { src: 'fotos/heic_05.jpg', alt: 'Sayuri con gorro de Gryffindor' },
  { src: 'fotos/n14.jpg',     alt: 'Sayuri con el pastel de chocolate' },
  { src: 'fotos/n10.jpg',     alt: 'Marco y Sayuri en el lobby' },
  { src: 'fotos/n15.jpg',     alt: 'Sayuri frente a la luna' },
  { src: 'fotos/n11.jpg',     alt: 'Selfie divertida en Starbucks' },
  { src: 'fotos/n16.jpg',     alt: 'Sayuri con el ramo, de cuerpo entero' },
  { src: 'fotos/n17.jpg',     alt: 'Marco con el ramo y el peluche, la sorpresa' },
];

/* ── Pines del mapa (Huancayo) — GPS reales extraídos del EXIF ───
   Ordenados cronológicamente: el mapa traza el recorrido de lo nuestro.
   Colores por etapa: dorado = prólogo · sakura = los comienzos ·
   morado = primaveras juntos · celeste = ahora (con Luna).         */
const MAP_PINS = [
  {
    // heic_01.jpg — 11 Dic 2025 (prólogo) · San Carlos
    lat: -12.06639, lng: -75.20523,
    name: 'San Carlos, Huancayo',
    memo: 'Antes del "sí": probándote abrigos un día de diciembre 🧥',
    date: '— 11 Dic 2025 —',
    photo: 'fotos/heic_01.jpg',
    color: '#F5C518'
  },
  {
    // 013 (álbum) — 22 Dic 2025 · Av. Leandra Torres
    lat: -12.06214, lng: -75.20248,
    name: 'Okami 🍣',
    memo: 'Cenas de invierno en Okami: sushi, risas y horas que volaban',
    date: '— 22 Dic 2025 —',
    photo: 'fotos/m_rincon.jpg',
    color: '#F5C518'
  },
  {
    // 161 (álbum) — 03 Mar 2026 noche · Parque de Santa Beatriz (la sorpresa)
    lat: -12.05012, lng: -75.19646,
    name: 'Parque de Santa Beatriz',
    memo: 'La noche de la sorpresa: flores, un peluche y un "para ti" 🧸',
    date: '— 03 Mar 2026 —',
    photo: 'fotos/m_sorpresa.jpg',
    color: '#FF8FAD'
  },
  {
    // heic_02.jpg — 04 Mar 2026 · Jr. Tacna
    lat: -12.07082, lng: -75.21545,
    name: 'Azotea 18 🌆',
    memo: 'Las flores del día siguiente, con toda la ciudad a tus pies 🌹',
    date: '— 04 Mar 2026 —',
    photo: 'fotos/heic_02.jpg',
    color: '#FF8FAD'
  },
  {
    // foto_09.jpg — 15 Mar 2026 · Chupaca
    lat: -12.05639, lng: -75.28079,
    name: 'Hotel Andesmar 🏨',
    memo: 'Nuestra escapada en Chupaca: los dos riendo en el agua 🌿',
    date: '— 15 Mar 2026 —',
    photo: 'fotos/foto_09.jpg',
    color: '#FF8FAD'
  },
  {
    // heic_03.jpg — 18 Mar 2026 · Av. Uruguay
    lat: -12.06108, lng: -75.20630,
    name: 'La Leña 🍗',
    memo: 'Pollo, caras tontas y una gaseosa helada en La Leña 🥤',
    date: '— 18 Mar 2026 —',
    photo: 'fotos/heic_03.jpg',
    color: '#C084FC'
  },
  {
    // IMG_6283 — 21 Mar 2026 · Cevichería El Sabor del Norte
    lat: -12.05493, lng: -75.20840,
    name: 'El Sabor del Norte 🐟',
    memo: 'Ceviche, chicharrón y una Inca Kola bien helada 🐟',
    date: '— 21 Mar 2026 —',
    photo: 'fotos/m_cevicheria.jpg',
    color: '#FF8FAD'
  },
  {
    // IMG_6471 — 01 Abr 2026 · Tía Juanita (restobar andino)
    lat: -12.05884, lng: -75.20248,
    name: 'Tía Juanita 🍲',
    memo: 'Comida andina bajo el colibrí de la pared 🐦',
    date: '— 01 Abr 2026 —',
    photo: 'fotos/m_tiajuanita.jpg',
    color: '#C084FC'
  },
  {
    // heic_05.jpg — 06 Abr 2026 · Los Rosales (El Tambo)
    lat: -12.02350, lng: -75.22473,
    name: 'Mi casa 🏠',
    memo: 'Tu gorro de Gryffindor y una tarde sin rumbo en casa 🧣',
    date: '— 06 Abr 2026 —',
    photo: 'fotos/heic_05.jpg',
    color: '#C084FC'
  },
  {
    // heic_06.jpg — 22 Abr 2026 · Av. Ferrocarril
    lat: -12.06291, lng: -75.20988,
    name: 'Mallplaza 🛍️',
    memo: 'Una tarde de mall, simple y perfecta 🤍',
    date: '— 22 Abr 2026 —',
    photo: 'fotos/heic_06.jpg',
    color: '#C084FC'
  },
  {
    // heic_08.jpg — 22 May 2026 (con Luna)
    lat: -12.03851, lng: -75.22595,
    name: 'Llevando a Luna a la veterinaria',
    memo: 'Hasta una ida al veterinario es un planazo si es contigo y con Luna 🐾',
    date: '— 22 May 2026 —',
    photo: 'fotos/heic_08.jpg',
    color: '#60D9FF'
  },
  {
    // IMG_7926 — 09 Jun 2026 · Universidad Continental
    lat: -12.04805, lng: -75.19822,
    name: 'Universidad Continental 🎓',
    memo: 'El atardecer más lindo, contigo, desde tu uni 🌅',
    date: '— 09 Jun 2026 —',
    photo: 'fotos/m_continental.jpg',
    color: '#60D9FF'
  },
  {
    // IMG_7942 — 10 Jun 2026 · Khunan
    lat: -12.05915, lng: -75.20275,
    name: 'Khunan 🍴',
    memo: 'Una noche más, de las nuestras 🌙',
    date: '— 10 Jun 2026 —',
    photo: 'fotos/m_khunan.jpg',
    color: '#60D9FF'
  }
];

/* ── Easter eggs ─────────────────────────────────────────────── */
const EGG_VALES = {
  '1': '☕ Vale por un café con leche a tu elección',
  '2': '🍕 Vale por la pizza que tú elijas (sin restricciones)',
  '3': '⚔️ Vale por ver el anime que elijas, completo, sin quejas',
  '4': '🎮 Vale por una noche de videojuegos juntos (tú eliges)'
};
const foundEggs = new Set();

/* ── Carta de amor ───────────────────────────────────────────── */
const LETTER = `Sayuri,

No sé exactamente qué palabras usar para describir lo que siento cuando estás cerca.
Solo sé que el mundo tiene más colores cuando estás tú en él.

Cada risa tuya es mi sonido favorito.
Cada mirada tuya es mi lugar favorito.
Cada momento contigo es el que más atesoro.

Gracias por ser quien eres.
Por tu forma de ver el mundo, por tu ternura, por tu energía,
por hacerme querer ser mejor persona cada día.

No sé exactamente qué depara el futuro,
pero sé que quiero que sea contigo.

Te amo.`;

/* ── ECG ─────────────────────────────────────────────────────── */
const ECG_WAVE = [
  [0.00, 0.50],[0.07, 0.50],
  [0.12, 0.40],[0.18, 0.50],
  [0.24, 0.50],
  [0.27, 0.57],[0.30, 0.05],[0.33, 0.65],[0.37, 0.50],
  [0.48, 0.50],
  [0.56, 0.35],[0.66, 0.50],
  [1.00, 0.50]
];
const CYCLE_W   = 210;
let ecgOffset   = 0;
let ecgSpeed    = 2;
let tachycardia = false;

/* ── Carousel ────────────────────────────────────────────────── */
let carCurrent  = 0;
let carTotal    = 0;
let touchStartX = 0;
let carAutoId   = null;

/* ── Letter ──────────────────────────────────────────────────── */
let letterStarted = false;

/* ── Music — Congratulations, Mac Miller (feat. Bilal) ───────── */
const YT_VIDEO_ID = 'eF0Nsnk6wis'; // Congratulations (feat. Bilal) — Mac Miller (audio oficial · Topic)
let ytPlayer = null;
let ytReady = false;
let musicPlaying = false;
let wantsAutostart = false;
let ytRequested = false;
let musicErrored = false;   // el video/API no se pudo cargar → estado degradado

// La API de YouTube (~70KB) se inyecta una sola vez. Se llama al inicio
// (no en el primer gesto) para que el reproductor ya esté LISTO cuando la
// usuaria toque la pantalla: así playVideo() corre dentro de ese gesto, que
// es justo lo que iOS/Android exigen para permitir el audio.
function loadYouTube() {
  if (ytRequested) return;
  ytRequested = true;
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  tag.onerror = showMusicError;          // sin red / bloqueado por la operadora
  document.head.appendChild(tag);
  // Si la API nunca llega a crear el reproductor (CDN caído, bloqueo de la
  // operadora), no dejes el botón colgado. Un onReady lento no cuenta como fallo.
  setTimeout(() => { if (!ytPlayer && !musicErrored) showMusicError(); }, 10000);
}

/* ═══════════════ BOOT ══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initBackground();
  initCursor();
  initStars();
  initSakura();
  initCounter();
  initCarousel();
  initMap();
  initEasterEggs();
  initDog();
  initLightbox();
  initECG();
  initHeartZone();
  initScrollReveal();
  initScrollUI();
  initReasons();
  initStats();
  initMusic();
  initKiss();
});

/* ── Botón "Mándame un beso" (respuesta sin backend) ─────────── */
function initKiss() {
  const btn   = document.getElementById('kissBtn');
  const reply = document.getElementById('kissReply');
  if (!btn) return;
  const REPLIES = [
    'recibido — y devuelto ∞ 💕',
    '¡me llegó! aquí va otro 😘',
    'guardado en el corazón ♡'
  ];
  let n = 0;
  btn.addEventListener('click', () => {
    spawnHearts(btn);
    if (reply) {
      reply.textContent = REPLIES[n % REPLIES.length];
      reply.classList.add('show');
      n++;
    }
  });
}

/* ── "En números": conteo animado al hacer scroll ────────────── */
function initStats() {
  const daysEl = document.getElementById('statDays');
  if (daysEl) {
    const d = Math.max(0, Math.floor((new Date() - START_DATE) / 86400000));
    daysEl.dataset.count = d;
  }
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;

  const countUp = el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const dur = 1500, t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target).toLocaleString('es');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  };

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  nums.forEach(n => obs.observe(n));
}

/* ── Cosas que amo de ti: voltear tarjetas al tocar ──────────── */
function initReasons() {
  document.querySelectorAll('.reason-card').forEach((card, i) => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Razón ${i + 1}: toca para descubrir`);
    const flip = () => card.classList.toggle('flipped');
    card.addEventListener('click', flip);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
  });
}

/* ── Barra de progreso + scroll-spy + volver arriba ──────────── */
function initScrollUI() {
  const bar      = document.getElementById('scrollProgress');
  const toTop    = document.getElementById('toTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p   = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar)   bar.style.width = (p * 100) + '%';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 600);

    // Scroll-spy: marca el enlace de la sección visible
    let currentId = sections.length ? sections[0].id : null;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 130) currentId = s.id;
    }
    navLinks.forEach(a => {
      const on = a.getAttribute('href') === '#' + currentId;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else    a.removeAttribute('aria-current');
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // "Saltar al contenido": mueve el foco real al <main> (su tabindex=-1 no
  // hace nada por sí solo), para que el teclado y el lector de pantalla
  // continúen desde ahí y no desde el inicio.
  const skip = document.querySelector('.skip-link');
  const main = document.getElementById('contenido');
  if (skip && main) skip.addEventListener('click', () => setTimeout(() => main.focus(), 0));

  onScroll();
}

/* ── Loader ──────────────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  const btn    = document.getElementById('loaderBtn');
  let entered  = false;

  const enter = () => {
    if (entered) return;
    entered = true;
    loader?.classList.add('hidden');
    // Un gesto válido: arranca la música (desbloquea el audio en iOS).
    try { loadYouTube(); if (!musicPlaying) startMusic(); } catch (e) {}
  };

  btn?.addEventListener('click', enter);
  // Respaldo: si no toca "Abrir", la web se abre sola (la música arrancará
  // igual en su primer gesto gracias al listener de autostart).
  setTimeout(() => loader?.classList.add('hidden'), 4200);
}

/* ── Fondo móvil: fotos que cambian y se mueven con el scroll ── */
// Solo fotos de buena calidad (rostros, recuerdos lindos). Sin piscina de espaldas.
const BG_PHOTOS = [
  'fotos/bg1.jpg',      // los dos mirándose      (alta resolución 2048px)
  'fotos/bg2.jpg',      // él la besa en la mejilla
  'fotos/bg3.jpg',      // selfie de ambos sonriendo
  'fotos/bg4.jpg',      // el ramo de flores
  'fotos/bg5.jpg',      // retrato de ella
  'fotos/bg6.jpg',      // ella riendo
  'fotos/heic_08.jpg'   // los tres con Luna
];

function initBackground() {
  const stage = document.getElementById('bgStage');
  if (!stage) return;

  const slides = BG_PHOTOS.map((src, i) => {
    const d = document.createElement('div');
    d.className = 'bg-slide' + (i === 0 ? ' show' : '');
    d.dataset.src = src;       // se pinta solo cuando se va a mostrar (lazy)
    stage.appendChild(d);
    return d;
  });
  if (slides.length === 0) return;

  // Carga perezosa: en vez de bajar las 6 fotos de fondo al entrar (~3MB),
  // solo se pinta el fondo de un slide cuando está por verse. En móvil se usa
  // la variante ligera (~900px) en lugar del original (ahorra ~70% de datos).
  const smallBg = window.matchMedia && window.matchMedia('(max-width: 900px)').matches;
  const loaded = new Set();
  function load(i) {
    if (i < 0 || i >= slides.length || loaded.has(i)) return;
    let src = slides[i].dataset.src;
    if (smallBg) src = src.replace('.jpg', '-m.jpg');
    slides[i].style.backgroundImage = `url('${src}')`;
    loaded.add(i);
  }
  load(0); load(1); // el primero (visible) y el siguiente

  let current = 0;

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p   = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const idx = Math.min(slides.length - 1, Math.floor(p * slides.length));
    if (idx !== current) {
      load(idx); load(idx + 1);
      slides[current].classList.remove('show');
      slides[idx].classList.add('show');
      current = idx;
    }
  }
  // El cambio de foto lo dispara el scroll (crossfade); el movimiento
  // continuo lo da la animación Ken Burns en CSS (respeta reduced-motion).

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  onScroll();
}

/* ── Custom Cursor ───────────────────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    cursor.style.opacity = '1';
  });
  document.addEventListener('mouseenter', () => cursor.style.opacity = '1');
  document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
}

/* ── Stars ───────────────────────────────────────────────────── */
function initStars() {
  const wrap = document.getElementById('starsWrap');
  if (!wrap || REDUCE_MOTION) return;   // sin estrellas si se pide menos movimiento
  const N = 120;
  for (let i = 0; i < N; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + .5;
    s.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      --dur:${(Math.random()*4+2).toFixed(1)}s;
      --del:${(Math.random()*5).toFixed(1)}s;
      opacity:${(Math.random()*.5+.1).toFixed(2)};
    `;
    wrap.appendChild(s);
  }
}

/* ── Sakura ──────────────────────────────────────────────────── */
function initSakura() {
  const wrap = document.getElementById('sakuraWrap');
  if (!wrap || REDUCE_MOTION) return;   // sin pétalos si se pide menos movimiento

  const COLORS  = ['#FFB7C5','#FFD4DC','#FF8FAD','#FFC9D4','#FFEEF2'];
  const SIZES   = [8, 10, 12, 7, 14];

  function spawnPetal() {
    if (document.hidden) return;   // no gastar batería con la pestaña en segundo plano
    const p    = document.createElement('div');
    p.className = 'petal';
    const size = SIZES[Math.floor(Math.random() * SIZES.length)];
    const dur  = (Math.random() * 6 + 5).toFixed(1);
    const del  = (Math.random() * 4).toFixed(1);
    const dx   = (Math.random() * 160 - 80).toFixed(0);
    const rot  = (Math.random() * 720 + 360).toFixed(0);

    p.style.cssText = `
      left:${Math.random()*110 - 5}%;
      width:${size}px; height:${size}px;
      background:${COLORS[Math.floor(Math.random() * COLORS.length)]};
      --dur:${dur}s; --del:${del}s;
      --dx:${dx}px; --rot:${rot}deg;
    `;
    wrap.appendChild(p);
    setTimeout(() => p.remove(), (parseFloat(dur) + parseFloat(del)) * 1000 + 500);
  }

  for (let i = 0; i < 18; i++) spawnPetal();
  setInterval(spawnPetal, 600);
}

/* ── Live Counter ────────────────────────────────────────────── */
function initCounter() {
  function update() {
    const now   = new Date();
    const diff  = now - START_DATE;
    if (diff < 0) return;

    const secs  = Math.floor(diff / 1000);
    const mins  = Math.floor(secs / 60);
    const hours = Math.floor(mins / 60);
    const days  = Math.floor(hours / 24);

    const pad = n => String(n).padStart(2, '0');
    document.getElementById('cDays').textContent  = String(days).padStart(3, '0');
    document.getElementById('cHours').textContent = pad(hours % 24);
    document.getElementById('cMins').textContent  = pad(mins  % 60);
    document.getElementById('cSecs').textContent  = pad(secs  % 60);
  }
  update();
  setInterval(update, 1000);
}

/* ── Carousel ────────────────────────────────────────────────── */
function initCarousel() {
  const track    = document.getElementById('carTrack');
  const viewport = document.getElementById('carViewport');
  const dotsWrap = document.getElementById('carDots');
  if (!track) return;

  /* Build slides */
  PHOTOS.forEach((p, i) => {
    const slide = document.createElement('div');
    slide.className = 'polaroid' + (i === 0 ? ' active' : '');

    const lbl = document.createElement('div');
    lbl.className   = 'polaroid-label';
    lbl.textContent = '♡';

    const img = document.createElement('img');
    // Variante ligera (~900px) para el móvil; el original (1600px) solo en
    // pantallas grandes. La ampliación (lightbox) sigue usando el original.
    const small = p.src.replace('.jpg', '-m.jpg');
    img.src      = p.src;
    img.srcset   = `${small} 900w, ${p.src} 1600w`;
    img.sizes    = '(max-width: 600px) 200px, 240px';
    img.alt      = p.alt || `Recuerdo ${i + 1}`;
    img.loading  = 'lazy';
    img.decoding = 'async';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Ampliar foto: ${img.alt}`);
    // Si una foto falla, no rompas el conteo del carrusel: deja un placeholder.
    img.onerror = () => { img.removeAttribute('src'); img.removeAttribute('srcset'); slide.classList.add('img-broken'); lbl.textContent = '🌸'; };

    const open = () => openLightbox(p.src, img.alt, i);
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });

    slide.appendChild(img);
    slide.appendChild(lbl);
    track.appendChild(slide);
  });

  carTotal = track.querySelectorAll('.polaroid').length;

  /* Dots */
  for (let i = 0; i < carTotal; i++) {
    const d = document.createElement('div');
    d.className = 'car-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goToSlide(i));
    dotsWrap?.appendChild(d);
  }

  /* Buttons */
  document.getElementById('carPrev')?.addEventListener('click', () => goToSlide(carCurrent - 1));
  document.getElementById('carNext')?.addEventListener('click', () => goToSlide(carCurrent + 1));

  /* Touch */
  viewport?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  viewport?.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goToSlide(carCurrent + (diff > 0 ? 1 : -1));
  });

  /* Keyboard (ignora las flechas cuando el lightbox está abierto) */
  document.addEventListener('keydown', e => {
    if (document.getElementById('lightbox')?.classList.contains('show')) return;
    if (e.key === 'ArrowRight') goToSlide(carCurrent + 1);
    if (e.key === 'ArrowLeft')  goToSlide(carCurrent - 1);
  });

  /* Recalcular el centrado al cambiar tamaño/orientación del móvil */
  let resizeId;
  window.addEventListener('resize', () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(() => goToSlide(carCurrent), 150);
  }, { passive: true });

  /* Pausa el auto-avance al pasar el cursor o enfocar (control del usuario) */
  viewport?.addEventListener('mouseenter', stopCarAuto);
  viewport?.addEventListener('mouseleave', startCarAuto);
  viewport?.addEventListener('focusin',  stopCarAuto);
  viewport?.addEventListener('focusout', startCarAuto);

  /* Pausa el auto-avance cuando la pestaña no está visible (ahorra batería) */
  document.addEventListener('visibilitychange', () => {
    document.hidden ? stopCarAuto() : startCarAuto();
  });

  startCarAuto();   // arranca el auto-avance (salvo prefers-reduced-motion)
  goToSlide(0);
}

function startCarAuto() {
  clearInterval(carAutoId);
  if (!REDUCE_MOTION) carAutoId = setInterval(() => goToSlide(carCurrent + 1), 4000);
}
function stopCarAuto() { clearInterval(carAutoId); }

function goToSlide(n) {
  const track  = document.getElementById('carTrack');
  const dots   = document.querySelectorAll('.car-dot');
  const slides = track?.querySelectorAll('.polaroid');
  if (!slides?.length) return;

  carTotal   = slides.length;   // re-sincroniza por si alguna foto falló y se quitó su slide
  carCurrent = ((n % carTotal) + carTotal) % carTotal;

  /* Center active slide */
  const slide     = slides[carCurrent];
  const slideW    = slide.offsetWidth + 24; // gap = 1.5rem ≈ 24px
  const vpW       = document.getElementById('carViewport')?.offsetWidth || 800;
  const offset    = -(carCurrent * slideW) + (vpW - slideW) / 2;
  track.style.transform = `translateX(${offset}px)`;

  slides.forEach((s, i) => s.classList.toggle('active', i === carCurrent));
  dots.forEach((d, i)   => d.classList.toggle('active', i === carCurrent));

  /* Reinicia el temporizador de auto-avance */
  startCarAuto();
}

/* ── Leaflet Map (Huancayo) — carga diferida ─────────────────── */
// El CSS+JS de Leaflet (~150KB) ya no se incluyen en el HTML: se inyectan
// solo cuando el mapa está por entrar en pantalla. Así la carga inicial
// (sobre todo en el móvil) es mucho más liviana.
const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS  = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

function loadLeaflet() {
  if (window.L) return Promise.resolve();

  // El CSS de Leaflet debe estar aplicado ANTES de construir el mapa, si no
  // los tiles se descolocan y el mapa se ve gris/en blanco en el móvil.
  const cssP = new Promise(res => {
    if (document.querySelector(`link[href="${LEAFLET_CSS}"]`)) { res(); return; }
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = LEAFLET_CSS;
    css.onload = res; css.onerror = res;   // si el onload del CSS no dispara, no bloquees
    document.head.appendChild(css);
    setTimeout(res, 3000);                  // respaldo
  });
  const jsP = new Promise((res, rej) => {
    const js = document.createElement('script');
    js.src = LEAFLET_JS; js.async = true;
    js.onload = res;
    js.onerror = () => rej(new Error('leaflet'));
    document.head.appendChild(js);
  });
  return Promise.all([cssP, jsP]);
}

function initMap() {
  const mapEl = document.getElementById('leaflet-map');
  const section = document.getElementById('mapSection');
  if (!mapEl) return;

  let started = false;
  const start = () => {
    if (started) return; started = true;
    loadLeaflet()
      .then(buildMap)
      .catch(() => {
        mapEl.innerHTML = '<p style="padding:2rem;text-align:center;color:var(--text-dim)">No se pudo cargar el mapa 🗺️</p>';
      });
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { start(); obs.disconnect(); }
    }, { rootMargin: '500px' });
    obs.observe(section || mapEl);
  } else {
    start();
  }
}

function buildMap() {
  if (typeof L === 'undefined') return;

  const map = L.map('leaflet-map', {
    scrollWheelZoom: false, zoomControl: true, attributionControl: false
  });
  L.control.attribution({ prefix: false, position: 'bottomright' })
    .addAttribution('&copy; OSM &copy; CARTO').addTo(map);

  /* Tile oscuro (retina) — el tono romántico se lo da un velo en CSS */
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 18, detectRetina: true
  }).addTo(map);

  const latlngs = MAP_PINS.map(p => [p.lat, p.lng]);

  /* Línea del recorrido: une los lugares en orden cronológico */
  if (latlngs.length > 1) {
    L.polyline(latlngs, {
      className: 'map-route', color: '#FF8FAD',
      weight: 2.5, opacity: .75, dashArray: '2 9', lineCap: 'round'
    }).addTo(map);
  }

  MAP_PINS.forEach((pin, i) => {
    const icon = L.divIcon({
      className: 'map-pin-wrap',
      html: `<div class="map-pin" style="--pin:${pin.color}">
               <span class="map-pin-halo"></span>
               <span class="map-pin-num">${i + 1}</span>
             </div>`,
      iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -20]
    });

    const html = `
      <div class="map-popup">
        <img src="${pin.photo}" alt="${pin.name}" loading="lazy" decoding="async" onerror="this.style.display='none'">
        <div class="map-popup-info">
          <span class="popup-step">Parada ${i + 1} de ${MAP_PINS.length}</span>
          <h4>${pin.name}</h4>
          <p>${pin.memo}</p>
          <p class="popup-date">${pin.date}</p>
        </div>
      </div>`;

    L.marker([pin.lat, pin.lng], { icon, title: pin.name, riseOnHover: true })
      .bindPopup(L.popup({ maxWidth: 230, closeButton: false }).setContent(html))
      .addTo(map);
  });

  /* Encuadra todos los lugares con un margen bonito */
  const fit = () => map.fitBounds(latlngs, { padding: [40, 40], maxZoom: 14 });
  fit();

  /* Corrige el tamaño del mapa (cargado de forma diferida / móvil): sin esto
     los tiles se ven grises o el mapa aparece en blanco hasta interactuar. */
  const refresh = () => { map.invalidateSize(); fit(); };
  setTimeout(refresh, 200);
  setTimeout(refresh, 600);
  map.whenReady(refresh);
  window.addEventListener('load', refresh);

  /* Si el contenedor cambia de tamaño (rotar el móvil, fuentes, etc.) */
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(document.getElementById('leaflet-map'));
  }
}

/* ── Easter Eggs ─────────────────────────────────────────────── */
function initEasterEggs() {
  // Rehidratar el progreso guardado: en su móvil no se pierde al recargar.
  try {
    JSON.parse(localStorage.getItem('sayuri_eggs') || '[]').forEach(id => foundEggs.add(id));
  } catch (e) { /* localStorage no disponible (modo privado) */ }

  const save = () => {
    try { localStorage.setItem('sayuri_eggs', JSON.stringify([...foundEggs])); } catch (e) {}
  };

  document.querySelectorAll('.easter-egg').forEach(el => {
    const id = el.dataset.egg;
    if (foundEggs.has(id)) el.classList.add('found');   // ya reclamado antes
    el.addEventListener('click', () => {
      if (foundEggs.has(id)) return;
      foundEggs.add(id);
      el.classList.add('found');
      showAchievement(EGG_VALES[id]);
      document.getElementById('eggCount').textContent = foundEggs.size;
      save();
      if (foundEggs.size === 4) setTimeout(showFinalModal, 1400);
    });
  });

  const cnt = document.getElementById('eggCount');
  if (cnt) cnt.textContent = foundEggs.size;

  const finalModal = document.getElementById('finalModal');
  const closeFinal = () => finalModal?.classList.remove('show');
  document.getElementById('finalClose')?.addEventListener('click', closeFinal);
  finalModal?.addEventListener('click', e => { if (e.target === finalModal) closeFinal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && finalModal?.classList.contains('show')) closeFinal();
  });
}

function showAchievement(msg) {
  const el  = document.getElementById('achievement');
  const txt = document.getElementById('achMsg');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 4000);
}

function showFinalModal() {
  const modal = document.getElementById('finalModal');
  modal?.classList.add('show');
  launchConfetti();
}

/* ── Confetti ────────────────────────────────────────────────── */
function launchConfetti() {
  const wrap = document.getElementById('finalConfetti');
  if (!wrap) return;
  const colors = ['#FFB7C5','#C084FC','#F5C518','#60D9FF','#FF8FAD'];
  for (let i = 0; i < 60; i++) {
    const bit = document.createElement('div');
    bit.className = 'confetti-bit';
    const dur = (Math.random() * 1.5 + 1).toFixed(1);
    const del = (Math.random() * 1.2).toFixed(1);
    bit.style.cssText = `
      left:${Math.random() * 100}%;
      top:${-10 + Math.random() * 30}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      --dur:${dur}s; --del:${del}s;
      --rot:${Math.round(Math.random() * 720)}deg;
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    wrap.appendChild(bit);
    setTimeout(() => bit.remove(), (parseFloat(dur) + parseFloat(del)) * 1000 + 200);
  }
}

/* ── ECG ─────────────────────────────────────────────────────── */
function initECG() {
  (function frame() {
    const line = document.getElementById('ecgLine');
    if (!line) return;
    const W = 600, H = 100;
    const pts = [];
    const cycles = Math.ceil(W / CYCLE_W) + 2;
    for (let c = -1; c < cycles; c++) {
      const ox = c * CYCLE_W - (ecgOffset % CYCLE_W);
      ECG_WAVE.forEach(([rx, ry]) => pts.push(`${ox + rx * CYCLE_W},${ry * H}`));
    }
    line.setAttribute('points', pts.join(' '));
    const target = tachycardia ? 5.5 : 2;
    ecgSpeed  += (target - ecgSpeed) * 0.06;
    ecgOffset += ecgSpeed;
    const bpm = Math.round(tachycardia ? 130 + (ecgSpeed - 2) / 3.5 * 30 : 72);
    const el  = document.getElementById('bpmVal');
    if (el) el.textContent = `${Math.min(Math.max(bpm, 68), 160)} bpm ❤️`;
    if (!REDUCE_MOTION) requestAnimationFrame(frame);   // estático si se pide menos movimiento
  })();
}

function initHeartZone() {
  const zone = document.getElementById('heartZone');
  if (!zone) return;
  zone.addEventListener('mouseenter', () => { tachycardia = true; });
  zone.addEventListener('mouseleave', () => { tachycardia = false; });
}

/* ── Luna (la perrita de Marco, que adora a Sayuri) ──────────── */
const DOG_MSGS = [
  '¡Woof! Soy Luna y te quiero, Sayuri 🐾',
  '¡Eres la más bonita, Sayuri! 💕',
  'Marco te manda un abrazo (y yo también 🐾)',
  '¿Me das un mimito, Sayuri? 🐶',
  '¡Cuida mucho a mi humano! 🤍',
  '¡Beso de Luna y de Marco! 😘🐾',
  '¡Luna te quiere un montón, Sayuri! 🌸'
];
let lastDogMsg = -1;

function initDog() {
  const wrap   = document.getElementById('dogWrap');
  const bubble = document.getElementById('dogBubble');
  if (!wrap || !bubble) return;

  const greet = () => {
    let idx;
    do { idx = Math.floor(Math.random() * DOG_MSGS.length); } while (idx === lastDogMsg);
    lastDogMsg = idx;
    bubble.textContent = DOG_MSGS[idx];
    bubble.classList.add('visible');
    clearTimeout(bubble._t);
    bubble._t = setTimeout(() => bubble.classList.remove('visible'), 2800);
    spawnHearts(wrap);
  };
  wrap.addEventListener('click', greet);
  wrap.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); greet(); }
  });

  // Cachea ojos y pupilas una sola vez (este handler corre cientos de veces/seg)
  const eyes = ['eyeL', 'eyeR']
    .map(id => { const eye = document.getElementById(id); return eye ? { eye, pupil: eye.querySelector('.dog-pupil') } : null; })
    .filter(o => o && o.pupil);

  if (eyes.length) {
    document.addEventListener('mousemove', e => {
      eyes.forEach(({ eye, pupil }) => {
        const r  = eye.getBoundingClientRect();
        const cx = r.left + r.width  / 2;
        const cy = r.top  + r.height / 2;
        const ang = Math.atan2(e.clientY - cy, e.clientX - cx);
        const d = 2.8;
        pupil.style.transform = `translate(${Math.cos(ang)*d}px, ${Math.sin(ang)*d}px)`;
      });
    });
  }
}

function spawnHearts(anchor) {
  const rect   = anchor.getBoundingClientRect();
  const emojis = ['❤️','💕','💖','💗','🌸','✨','💝'];
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className   = 'heart-float';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.left  = `${rect.left + Math.random() * rect.width  - 10}px`;
      h.style.top   = `${rect.top  + Math.random() * 20}px`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1400);
    }, i * 100);
  }
}

/* ── Lightbox (con navegación, teclado y swipe) ──────────────── */
let lbIndex = -1;
let lbOpener = null;          // elemento que abrió el lightbox (para devolver el foco)

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const close = () => {
    lb.classList.remove('show');
    // Devuelve el foco a la foto que se abrió (navegación por teclado correcta).
    if (lbOpener && typeof lbOpener.focus === 'function') lbOpener.focus();
    lbOpener = null;
  };

  document.getElementById('lbClose')?.addEventListener('click', close);
  document.getElementById('lbPrev')?.addEventListener('click', e => { e.stopPropagation(); lbNav(-1); });
  document.getElementById('lbNext')?.addEventListener('click', e => { e.stopPropagation(); lbNav(1); });
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.classList.contains('lb-inner')) close();
  });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('show')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  });

  // Swipe en el móvil
  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) lbNav(dx < 0 ? 1 : -1);
  });
}

function openLightbox(src, alt, index) {
  const img = document.getElementById('lbImg');
  const lb  = document.getElementById('lightbox');
  if (!img || !lb) return;
  lbIndex = (typeof index === 'number') ? index : PHOTOS.findIndex(p => p.src === src);
  lbOpener = document.activeElement;   // recordar quién lo abrió
  img.src = src;
  img.alt = alt || 'foto';
  const cap = document.getElementById('lbCaption');
  if (cap) cap.textContent = alt || '';
  lb.classList.add('show');
  document.getElementById('lbClose')?.focus();
}

function lbNav(dir) {
  if (lbIndex < 0 || !PHOTOS.length) return;
  lbIndex = ((lbIndex + dir) % PHOTOS.length + PHOTOS.length) % PHOTOS.length;
  const p   = PHOTOS[lbIndex];
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCaption');
  if (img && p) { img.src = p.src; img.alt = p.alt || 'foto'; }
  if (cap && p) cap.textContent = p.alt || '';
}

/* ── Typewriter Letter ───────────────────────────────────────── */
function startTypewriter() {
  if (letterStarted) return;
  letterStarted = true;

  const textEl   = document.getElementById('letterText');
  const cursorEl = document.getElementById('letterCursor');
  if (!textEl) return;

  let i = 0;
  let shown = '';            // acumula en memoria; una sola escritura por letra
  const SPEED = 28;
  const cursor = cursorEl;

  function type() {
    if (i < LETTER.length) {
      shown += LETTER[i++];
      textEl.textContent = shown;
      setTimeout(type, LETTER[i - 1] === '\n' ? 120 : SPEED);
    } else {
      if (cursor) cursor.style.display = 'none';
    }
  }
  type();
}

/* ── Scroll Reveal + Typewriter trigger ──────────────────────── */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.closest('#letter')) startTypewriter();
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.anim-up, .anim-left, .anim-right').forEach(el => obs.observe(el));

  /* Also watch letter section directly */
  const letter = document.getElementById('letter');
  if (letter) {
    const letterObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { startTypewriter(); letterObs.disconnect(); }
    }, { threshold: 0.2 });
    letterObs.observe(letter);
  }
}

/* ── Music — YouTube IFrame API (Congratulations, Mac Miller) ── */
// onYouTubeIframeAPIReady() debe ser global — la API la llama
window.onYouTubeIframeAPIReady = function () {
  if (typeof YT === 'undefined' || !YT.Player) { showMusicError(); return; }
  ytPlayer = new YT.Player('ytPlayer', {
    height: '1', width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: { autoplay: 0, controls: 0, modestbranding: 1, rel: 0, playsinline: 1 },
    events: {
      onReady: () => { ytReady = true; if (wantsAutostart) startMusic(); },
      onError: showMusicError,           // video privado / quitado / no embebible
      onStateChange: (e) => {
        // -1 sin iniciar · 0 fin · 1 sonando · 2 pausa · 3 buffer · 5 en cola.
        // La UI se sincroniza con el estado REAL del reproductor, no con una
        // suposición: si iOS bloquea el audio, el botón no miente.
        if      (e.data === YT.PlayerState.PLAYING) setMusicUI(true);
        else if (e.data === YT.PlayerState.PAUSED)  setMusicUI(false);
        else if (e.data === YT.PlayerState.ENDED) { ytPlayer.seekTo(0); ytPlayer.playVideo(); }
      }
    }
  });
};

// Refleja en la interfaz si la música suena o no (la fuente de verdad es
// onStateChange). Centralizado para no repetir el manejo del botón/etiqueta.
function setMusicUI(on) {
  const btn = document.getElementById('musicBtn');
  const np  = document.getElementById('nowPlaying');
  musicPlaying = on;
  if (on) wantsAutostart = false;
  if (btn) { btn.classList.toggle('playing', on); btn.textContent = on ? '♪' : '♫'; }
  np?.classList.toggle('visible', on);
}

// Estado degradado: si la API/el video no cargan, el botón lo dice en vez de
// fingir que funciona. Se llama desde onerror del script y onError del player.
function showMusicError() {
  if (musicErrored) return;
  musicErrored = true;
  ytReady = false;
  wantsAutostart = false;
  const btn = document.getElementById('musicBtn');
  document.getElementById('nowPlaying')?.classList.remove('visible');
  if (btn) {
    btn.textContent = '♫';
    btn.title = 'Música no disponible ahora';
    btn.setAttribute('aria-disabled', 'true');
    btn.style.opacity = '.45';
  }
}

// IMPORTANTE: debe invocarse DENTRO de un gesto del usuario (click/tap), si no
// iOS/Android bloquean el audio. Por eso la API se carga al inicio: cuando
// llega el primer toque, el reproductor ya está listo y esto suena de verdad.
function startMusic() {
  if (musicErrored) return;
  if (!ytReady || !ytPlayer) { wantsAutostart = true; return; }
  try {
    ytPlayer.unMute();        // por si el navegador lo dejó silenciado
    ytPlayer.setVolume(55);
    ytPlayer.playVideo();
  } catch (e) { /* el estado real lo confirmará onStateChange */ }
  wantsAutostart = false;
}

function stopMusic() {
  ytPlayer?.pauseVideo();
  setMusicUI(false);
  wantsAutostart = false;
}

function initMusic() {
  const btn = document.getElementById('musicBtn');
  if (!btn) return;

  // Cargar la API cuanto antes (no esperar al gesto): así, al primer toque,
  // el reproductor ya existe y playVideo() ocurre dentro de ese gesto.
  loadYouTube();

  btn.addEventListener('click', () => {
    if (musicErrored) return;
    if (!ytReady || !ytPlayer) {          // la API todavía está cargando
      wantsAutostart = true;
      btn.textContent = '…';
      setTimeout(() => { if (!musicPlaying && !musicErrored) btn.textContent = '♫'; }, 1200);
      return;
    }
    musicPlaying ? stopMusic() : startMusic();
  });

  // La canción arranca sola con el primer gesto en cualquier parte. El listener
  // NO se quita hasta que la música suene de verdad: si el primer toque ocurre
  // antes de que la API esté lista, el siguiente toque lo consigue (en iOS el
  // play debe ocurrir dentro de un gesto, y este patrón lo garantiza).
  const detach = () => {
    window.removeEventListener('pointerdown', autostart);
    window.removeEventListener('keydown', autostart);
  };
  function autostart(e) {
    if (musicErrored) { detach(); return; }
    if (e.target && e.target.closest && e.target.closest('#musicBtn')) return; // el botón ya gestiona
    if (!musicPlaying) startMusic();
    if (musicPlaying) detach();          // solo soltar cuando ya suena
  }
  window.addEventListener('pointerdown', autostart, { passive: true });
  window.addEventListener('keydown', autostart);
}
