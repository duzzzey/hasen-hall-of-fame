// Hier die Web-App-URL aus Google Apps Script eintragen (endet auf /exec).
// Leer lassen = Demo-Modus mit Beispieldaten.
window.SCHWIMMEN_CONFIG = {
  API_URL: '',
  TITEL: 'Hörsteiner Hasen Hall of Fame',
  // Wert pro Spieler bei einem Unentschieden (z. B. 0.47 = knapp ein halber Sieg)
  UNENTSCHIEDEN_WERT: 0.47,
  // Farbmodus: 'auto' (dunkel von 17 bis 8 Uhr), 'hell' oder 'dunkel'. Am Monitor auch per Link: index.html?thema=dunkel
  THEMA: 'auto'
};
