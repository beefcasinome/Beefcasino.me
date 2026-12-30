\# AGENTS.md — Beefcasino.me



\## Projekt-Kern \& Ziel

\- Affiliate-/Vergleichsseite zu Beef Casino (DE/EN), Ziel: Klicks auf Casino (Conversion) + SEO-Ranking

\- Mobile-first wichtig; Performance, CLA (Core Web Vitals), E-E-A-T

\- Sieht aus wie Vergleichsportal, NICHT wie Werbung oder KI-generiert

\- Haupt-CTA "Jetzt spielen" ist der wichtigste Klick der Seite



\## Design \& Style

\- Basis #12161d · Surface #181e28 · Surface-2 #1e2530 · Border rgba(255,255,255,.08)

\- Emerald #10b981 / #34d399 (CTA) · Lime #a3e635 (nur Mini-Akzent) · Text #f1f5f9 · Muted #94a3b8

\- Schrift: Arial (NICHT Inter/Poppins); Stats auch Arial

\- Tonalität: nüchtern, vergleichend, keine reißerische Werbesprache

\- NO-GOs: Ki Aussehen und standrd KI typische Sachen



\## Hard Rules (mehrfach betont)

\- "Jetzt spielen"-Button: NUR Text, KEIN "150 % Bonus"-Hinweis darunter

\- Bonus-Bereich: Text MUSS "ohne Promo-Code" enthalten

\- Trust-Score 9,4 · Breakdown 90/97/88/95/96 · auf Basis 2.420+ Bewertungen

\- Social-Proof-Zeile unter Trust-Widget: 11–21 Spieler, täglich deterministisch wechselnd

\- Mobile: Sidebar = Dropdown von oben via Hamburger oben rechts; Logo LINKS auf gleicher Höhe, kompakt

\- Footer enthält `<time datetime="…">` "Letzte Aktualisierung"

\- Sport-Widget: Sofascore-iframe, DE/EN-URLs getrennt, `pointer-events:none` auf iframe, in `<a data-casino>` gewrappt



\## Typische Fehler / Stolperfallen

\- \*\*casinoUrl vs altCasinoUrl NIE vertauschen\*\* → sonst leiten ALLE Buttons auf die Alt-URL (schon passiert!)

\- `altCasinoUrl` NUR für Easter Egg (5× Klick auf "Registrierung \& Verifizierung", 3,5 s Fenster)

\- `SOFASCORE\_EMBED` MUSS vor `renderSportEmbed()` definiert sein (sonst ReferenceError)

\- Stats-Schrift war "weird" → Arial erzwingen

\- Mobile-Sidebar war zuerst dauerhaft links sichtbar → User wollte Dropdown



\## Technik \& Links

\- Domain: `https://beefcasino.me` (GitHub Pages)

\- HAUPT-URL (alle Buttons): `https://beefway6tower.com/ce2521953`

\- ALT-URL (nur Easter Egg): `https://beefcasino197.com/de`

\- GTM Container: `GTM-MPPDWVCL` · GA4 Mess-ID: `G-DG0GPSZD35` (via GTM, NICHT direkt gtag.js)

\- JSON-LD vorhanden: WebSite, Organization, WebPage, BreadcrumbList, Review (9.4), FAQPage

\- Impressum / Datenschutz: BEWUSST noch NICHT eingebaut
- Verwende keine Gedankenstriche, also nie das hier verwenden "-"











SEHR WICHTIG NOCH:





„Kein Over-Engineering“: „Ändere nur das, was ich ausdrücklich verlange. Refactoring, Umbenennungen oder Design-Umbauten an nicht genannten Stellen sind verboten.“



„Erst fragen, dann zerstören“: „Wenn eine Anweisung mehrdeutig ist oder bestehende Funktionen/Links betreffen könnte, stell erst 1–2 kurze Fragen, statt einfach zu raten.“



„Keine Platzhalter“: „Schreibe immer vollständigen, funktionierenden Code – niemals // ... restlicher Code oder Dummy-Links.“

