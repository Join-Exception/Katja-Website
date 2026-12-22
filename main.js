document.addEventListener('DOMContentLoaded', () => {
  // Mobiles Menü
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  });

  // Footer: Jahr und letzte Änderung
  document.getElementById('year').textContent = new Date().getFullYear();
  const mod = new Date(document.lastModified);
  document.getElementById('last-modified').textContent = mod.toLocaleDateString('de-DE');

  // Cookie-Banner
  const banner = document.getElementById('cookie-banner');
  const KEY = 'cookie-choice';
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!saved) banner.hidden = false;

  const mapFrame = document.getElementById('google-map');
  const loadMap = (enabled) => {
    if (!enabled || !mapFrame) return;
    mapFrame.src = mapFrame.dataset.src;
    mapFrame.hidden = false;
    document.getElementById('map-consent').hidden = true;
  };
  loadMap(saved?.thirdParty);

  const store = (value) => {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (e) {}
    banner.hidden = true;
    loadMap(value.thirdParty);
  };

  document.getElementById('cookie-accept').addEventListener('click', () =>
    store({ analytics: true, thirdParty: true }));
  document.getElementById('cookie-reject').addEventListener('click', () =>
    store({ analytics: false, thirdParty: false }));
  document.getElementById('cookie-save').addEventListener('click', () =>
    store({
      analytics: document.getElementById('cookie-analytics').checked,
      thirdParty: document.getElementById('cookie-third').checked
    }));
});
