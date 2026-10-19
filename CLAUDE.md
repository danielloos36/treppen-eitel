# Projekt: Relaunch treppen-eitel.de

Neubau der Website der **Schreinerei Demerath & Eitel KG** (Holztreppenbau, Reichelsheim/Odenwald) from scratch. Alte Seite: https://www.treppen-eitel.de/ (WordPress).

Kommunikation mit dem User auf **Deutsch**. Vorgehen **Schritt für Schritt**, Entscheidungen werden in `docs/` festgehalten.

## Wichtige Dateien
- [ROADMAP.md](ROADMAP.md) – Phasen & Aufgaben (Checkliste, immer aktuell halten)
- [docs/05-brand-ci.md](docs/05-brand-ci.md) – **verbindlicher Style Guide** (Farben, Schriften, Tonalität)
- [docs/03-informationsarchitektur.md](docs/03-informationsarchitektur.md) – Sitemap & Seitenaufbau
- [docs/04-seo-strategie.md](docs/04-seo-strategie.md) – Keywords, Schema, 301-Redirects
- [docs/02-content-inventar.md](docs/02-content-inventar.md) – alle Fakten/Projekte der alten Seite
- [docs/07-offene-fragen.md](docs/07-offene-fragen.md) – Fragen an den Kunden

## Leitplanken
- Look: authentisch, handwerklich, natürlich – **nicht** nach Business/Konzern
- Farben: Leinen/Ahorn (beige), Eiche/Nussbaum (hellbraun), Schiefer (dunkelgrau)
- Schriften (✅ entschieden): Überschriften **Young Serif** (nur Regular, kein Bold setzen), Fließtext **Nunito Sans**; Fonts selbst hosten
- Farben & Logo (✅ freigegeben): siehe Style Guide; Logo-Zeichnung behalten, freigestellte Varianten in design/styleprobe/img/
- SEO & Local SEO von Anfang an mitdenken; Kernbotschaft + Kontakt auf den ersten Blick

## Technik (umgesetzt)
- Astro 7 + Keystatic, Befehle und Ordnerstruktur siehe [README.md](README.md), Details & Fallstricke in [docs/06-technik.md](docs/06-technik.md)
- Inhaltsmodell immer in `keystatic.config.ts` **und** `src/content.config.ts` ändern
- Design-Tokens nur in `src/styles/global.css`; Young Serif nie fett setzen
- Keine Pillen/Rahmen-Buttons; Holzflächen + Baumkante sind das Erkennungsmerkmal (siehe Style Guide, Abschnitt „Holzoptik & Baumkante“)
- Animationen: `src/scripts/werkstatt.ts` + `src/styles/animationen.css`; Kanten (auch Säge-Varianten) nur über `python3 design/werkzeuge/kanten-generator.py` neu erzeugen
- Visuelle Prüfung: Headless-Chrome rendert mind. 500 px breit – für Mobil-Screenshots Geräte-Emulation per DevTools-Protokoll nutzen
