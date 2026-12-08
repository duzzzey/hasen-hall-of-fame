// Macht die Eingabe zur installierbaren App (iPhone: Teilen › Zum Home-Bildschirm)
(function () {
  if (!/eingabe\.html/.test(location.pathname)) return;
  var head = document.head;
  function add(tag, attrs) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); head.appendChild(e); }
  add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
  add('link', { rel: 'apple-touch-icon', href: 'icon-180.png' });
  add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' });
  add('meta', { name: 'apple-mobile-web-app-title', content: 'Hall of Fame' });
  var st = document.createElement('style');
  st.textContent = '@media (display-mode: standalone){header{padding-top:calc(12px + env(safe-area-inset-top))!important}}';
  head.appendChild(st);
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
