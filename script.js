document.addEventListener('DOMContentLoaded', () => {

  // ============ DATOS DE LA FIESTA: edita solo aquí ============
  const CONFIG = {
    nombre: 'Amaya Nicol',
    edad: 6,
    fecha: '2026-11-30T17:00:00',     // AAAA-MM-DDTHH:MM:SS (revisa la hora)
    lugar: 'CDA Camino sin nombre',
    ciudad: 'San Mateo Tecalco',
    mapaUrl: 'https://maps.app.goo.gl/5b2S71N1hycsWweD8',
  };
  // ==============================================================

  const eventDate = new Date(CONFIG.fecha);
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');

  // Rellenar textos
  const fechaTxt = eventDate.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  const horaTxt = eventDate.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });
  const valores = { nombre: CONFIG.nombre, edad: CONFIG.edad, fecha: fechaTxt, hora: horaTxt, lugar: CONFIG.lugar, ciudad: CONFIG.ciudad };
  document.querySelectorAll('[data-field]').forEach((el) => {
    el.textContent = valores[el.dataset.field] ?? '';
  });
  document.title = `Invitación real · ${CONFIG.nombre}`;

  // Ubicación
  $('map-btn').href = CONFIG.mapaUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONFIG.lugar} ${CONFIG.ciudad}`)}`;

  // Música: el botón del icono refleja el estado real del audio
  const bgMusic = $('bg-music');
  const musicBtn = $('music-btn');
  bgMusic.volume = 0.7;

  bgMusic.addEventListener('play', () => {
    musicBtn.classList.add('playing');
    musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  });
  bgMusic.addEventListener('pause', () => {
    musicBtn.classList.remove('playing');
    musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
  });

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().catch((err) => console.log('No se pudo reproducir el audio:', err));
    } else {
      bgMusic.pause();
    }
  });

  // Confeti de princesas
  const coloresConfeti = ['#e8799f', '#c9a24b', '#d9c7f2', '#cfe8f7', '#ffffff'];
  const lanzarConfeti = () => {
    if (typeof confetti === 'function') {
      confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 }, colors: coloresConfeti });
    }
  };

  // Abrir invitación (también inicia la música)
  $('open-btn').addEventListener('click', () => {
    $('welcome').classList.add('hide');
    document.body.classList.add('opened');
    bgMusic.play().catch((err) => console.log('Audio bloqueado por el navegador:', err));
    lanzarConfeti();
    setTimeout(() => $('welcome').remove(), 800);
  });

  // Pétalos
  const petals = $('petals');
  const tonos = ['#ffb3c7', '#f8a5c2', '#ffd1df', '#e8b4f0'];
  setInterval(() => {
    if (document.hidden) return;
    const p = document.createElement('div');
    const size = 10 + Math.random() * 12;
    const dur = 8 + Math.random() * 6;
    p.className = 'petal';
    p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
      `background:${tonos[Math.floor(Math.random() * tonos.length)]};` +
      `animation-duration:${dur}s;--drift:${(Math.random() - 0.5) * 160}px`;
    petals.appendChild(p);
    setTimeout(() => p.remove(), dur * 1000);
  }, 900);

  // Cuenta regresiva
  function tick() {
    const d = Math.max(0, eventDate - Date.now());
    $('days').textContent = pad(Math.floor(d / 864e5));
    $('hours').textContent = pad(Math.floor((d % 864e5) / 36e5));
    $('minutes').textContent = pad(Math.floor((d % 36e5) / 6e4));
    $('seconds').textContent = pad(Math.floor((d % 6e4) / 1e3));
  }
  tick();
  setInterval(tick, 1000);
});