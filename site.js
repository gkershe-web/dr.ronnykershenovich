// Cambia el idioma de toda la página
document.querySelectorAll('.idioma').forEach(btn => btn.addEventListener('click', () => {
  const en = document.body.classList.toggle('en');
  document.documentElement.lang = en ? 'en' : 'es';
}));

// Menú del celular
const menu = document.querySelector('.menu');
const abrir = document.querySelector('.abrir');
if (menu && abrir) {
  const setMenu = open => {
    menu.classList.toggle('abierto', open);
    abrir.setAttribute('aria-expanded', open);
  };
  abrir.addEventListener('click', () => setMenu(!menu.classList.contains('abierto')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { setMenu(false); abrir.focus(); }
  });
}

// El video no se mueve hasta que la persona lo pide
const adn = document.querySelector('.adn');
if (adn) {
  const video = adn.querySelector('video');
  const [play, pause] = adn.querySelectorAll('button');
  play.addEventListener('click', () => video.play());
  pause.addEventListener('click', () => video.pause());
  const sync = () => { play.hidden = !video.paused; pause.hidden = video.paused; };
  video.addEventListener('play', () => { sync(); pause.focus(); });
  video.addEventListener('pause', () => { sync(); play.focus(); });
}

// Google Maps se carga solo si la persona lo pide: antes no hay cookies de terceros
const mapa = document.querySelector('.mapa button');
if (mapa) mapa.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = mapa.dataset.src;
  f.title = 'Mapa del consultorio';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  mapa.replaceWith(f);
});

// Filtros de Prensa
const filtros = document.querySelectorAll('.filtros button');
filtros.forEach(btn => btn.addEventListener('click', () => {
  filtros.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.grupo').forEach(g => {
    g.hidden = btn.dataset.cat !== 'all' && g.dataset.cat !== btn.dataset.cat;
  });
  // Si estabas más abajo, regresa al inicio de los resultados
  const barra = document.querySelector('.filtros');
  const top = barra.nextElementSibling.getBoundingClientRect().top + scrollY - barra.offsetHeight - 72;
  if (scrollY > top) scrollTo({ top, behavior: 'instant' });
}));

// iPhone solo muestra :active si hay un listener de touchstart
document.addEventListener('touchstart', () => {}, { passive: true });
