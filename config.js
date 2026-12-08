// Hier die Web-App-URL aus Google Apps Script eintragen (endet auf /exec).
// Leer lassen = Demo-Modus mit Beispieldaten.
window.SCHWIMMEN_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzFxdFvrygbL9vKnE2pE1ubWbi-um9dCFTt_Lr1T18m2Oqw7cj7X1ArdnCTeTFoHZGY/exec',
  TITEL: 'Hörsteiner Hasen Hall of Fame',
  // Wert pro Spieler bei einem Unentschieden (z. B. 0.47 = knapp ein halber Sieg)
  UNENTSCHIEDEN_WERT: 0.47,
  // Farbmodus: 'auto' (dunkel von 17 bis 8 Uhr), 'hell' oder 'dunkel'. Am Monitor auch per Link: index.html?thema=dunkel
  THEMA: 'auto'
};

// versteckte Elemente wirklich ausblenden
(function () { var s = document.createElement('style'); s.textContent = '[hidden]{display:none!important}'; document.head.appendChild(s); })();
// App-Funktionen (Icon, Vollbild, Offline-Start) für die Eingabe laden
document.write('<script src="pwa.js"><\/script>');
