# Dr. Maximilian von Schütz, Wirtschaftsrecht & Corporate

Website für einen Rechtsanwalt für Wirtschafts- und Gesellschaftsrecht in Olching.

**Live-Vorschau:** https://e-wola.github.io/VonSchuetz/

- 10 Seiten, statisches HTML, CSS und JavaScript, GSAP für die Scroll-Effekte
- Anteilsprobe: Was ein GmbH-Anteil bewirkt
- Fristrechner für Beschlüsse der Gesellschafter
- Keine Cookies, kein Tracking, Schriften vom eigenen Server

## Entwicklung
- Bauen: `node build.mjs`
- Vorschau: `node src/serve.mjs 8930`, dann http://localhost:8930/
- Texte: `src/content.mjs`, `src/practice.mjs`, Abschnitte: `src/home.mjs`, `src/pages.mjs`, Gestaltung: `site/css/main.css`
