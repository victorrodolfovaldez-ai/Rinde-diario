/* Rinde Diario: funciona sin conexión.
   La página se pide primero a la red (así llegan las versiones nuevas) y, si no hay conexión, sale de la copia guardada.
   Íconos, fuentes y lectores de PDF y fotos salen de la copia guardada; la app solo sale a otros sitios cuando la persona lo pide (buscar un código de barras en Open Food Facts, ver fotos de un ejercicio en GitHub), y eso no pasa por acá. Los datos de la persona NO pasan por acá: viven en el almacenamiento del navegador. */
const VERSION = 'rinde-diario-32.49';
// Lectores de PDF y de fotos y fuentes (carpeta libs/, versiones fijas): se guardan la primera vez para usarlos sin conexión y no se borran al actualizar
const LIBS = 'rinde-diario-libs-2';
// Dibujos de los ejercicios (Everkinetic): se guardan la primera vez que se ven y no se borran al cambiar de versión
const DIBS = 'rinde-diario-dibujos-1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

// v31.54: fuentes, biblioteca de ejercicios y dibujos se guardan al instalar, así andan sin conexión desde el primer día
// (antes se guardaban recién la primera vez que se usaban con internet). Son unos 2,3 MB. Si alguno falla, la instalación sigue igual.
const FONTS = ['barlow-latin-400-normal', 'barlow-latin-500-normal', 'barlow-latin-600-normal', 'barlow-condensed-latin-500-normal', 'barlow-condensed-latin-600-normal', 'barlow-condensed-latin-700-normal'].map(f => './libs/fonts/' + f + '.woff2');
const EXDB = ['./libs/data/free-exercise-db-c8b2106/ex.json', './libs/data/free-exercise-db-c8b2106/es-1.json'];
const DIBUJOS = ('abd bench benchdb boxsquat bridge cablerow calf calfseat chestpress crunch curl curlband curlbar deadlift deadliftdb dip fly frontsquat goblet goodmorning incline inclinedb invrow lateral legcurl legcurls legext legpress lunge lungebar ohpseat pulldown pullover pullup pushdown pushup rdl rowdb skull squat stepup tri').split(' ').map(n => './dibujos/' + n + '.svg');
async function guardarFaltantes(nombre, urls) {
  const c = await caches.open(nombre);
  await Promise.all(urls.map(u => c.match(u, { ignoreSearch: true }).then(hit => hit || fetch(u).then(r => { if (r && r.ok) return c.put(u, r); }).catch(() => {}))));
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE))
    .then(() => Promise.all([guardarFaltantes(LIBS, FONTS.concat(EXDB)), guardarFaltantes(DIBS, DIBUJOS)]).catch(() => {}))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== LIBS && k !== DIBS && k !== 'rd-aviso').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Páginas: la copia guardada primero, así abre al instante aunque la señal sea mala (con 2,5 s de demora de red,
  // abrir pasaba de 5,4 s a 1,5 s en la prueba). Por detrás pide la página a la red y guarda la nueva para la próxima vez.
  // Si se publicó una versión, el aviso «Hay una versión nueva» aparece igual, porque el navegador revisa sw.js en cada apertura.
  if (req.mode === 'navigate') {
    const red = fetch(req).then(r => {
      if (r && r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); }
      return r;
    });
    e.waitUntil(red.then(() => {}, () => {}));
    e.respondWith(caches.match('./index.html').then(hit => hit || red.catch(() => caches.match('./'))));
    return;
  }
  // Librerías y fuentes propias (libs/): copia guardada primero, en una caché que sobrevive a las actualizaciones
  if (url.origin === self.location.origin && url.pathname.indexOf('/libs/') >= 0) {
    e.respondWith(caches.open(LIBS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok) c.put(req, r.clone());
      return r;
    }))));
    return;
  }
  // Dibujos de los ejercicios: copia guardada primero
  if (url.origin === self.location.origin && /\/dibujos\/[a-z0-9]+\.svg$/.test(url.pathname)) {
    e.respondWith(caches.open(DIBS).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok) c.put(req, r.clone());
      return r;
    }))));
    return;
  }
  // Archivos propios (íconos, manifiesto): copia guardada primero
  if (url.origin === self.location.origin) {
    // ignoreSearch: los íconos se piden con ?v=2 y en la instalación se guardan sin eso
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
      return r;
    })));
  }
});

// Aviso de la aplicación (TRT) con la app cerrada. Con el modo discreto, el aviso no dice qué es.
// La caché «rd-aviso» no se borra al actualizar, así el aviso sigue llegando. La app deja en la caché «rd-aviso» la próxima fecha, el intervalo y la hora.
// Chrome despierta al service worker unas pocas veces por día (sincronización periódica): el aviso puede llegar tarde.
function hoyLocal() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
async function revisarAviso() {
  const c = await caches.open('rd-aviso');
  const r = await c.match('./aviso.json'); if (!r) return;
  const a = await r.json(); if (!a || !a.next) return;
  const hoy = hoyLocal(), d = new Date(), hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  if (hoy < a.next || hm < (a.hora || '09:00')) return;
  const key = a.next + '|' + hoy, m = await c.match('./avisado.json');
  if (m) { const x = await m.json().catch(() => ({})); if (x && x.key === key) return; }
  await self.registration.showNotification(a.disc ? 'Rinde Diario' : 'Te toca ' + (a.cosa || 'la aplicación'), { body: a.disc ? 'Tenés un recordatorio. Tocá para verlo.' : (a.name || 'Testosterona') + (hoy > a.next ? ': atrasada.' : ': hoy.') + ' Tocá para anotarla.', tag: 'rd-trt', icon: 'icons/icon-192.png', badge: 'icons/favicon-32.png', data: { url: './#hoy' } });
  await c.put('./avisado.json', new Response(JSON.stringify({ key })));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'rd-trt') e.waitUntil(revisarAviso().catch(() => {})); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate && c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
