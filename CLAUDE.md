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
- Look: seriös, minimalistisch, viel Weißraum, kleine Schrift; handwerklich über Fotos, Holzmaserung und Baumkante
- Farben (✅ überarbeitet 20.11.2026): Weiß, Kalk-Grau, Anthrazit/Schwarz – keine Brauntöne in Flächen/Buttons; einziger Akzent `--holz` (Eiche) nur für kleine Details
- Schriften (✅ überarbeitet 20.11.2026): Überschriften **Newsreader** (Gewicht 500 über `--display-weight`), Fließtext **Nunito Sans**; Fonts selbst hosten (Fontsource)
- Logo: Zeichnung behalten; Varianten schwarz/weiß in src/assets/logo/ (aus assets/logo-alt/ freigestellt)
- SEO & Local SEO von Anfang an mitdenken; Kernbotschaft + Kontakt auf den ersten Blick

- **Neues Theme „natur“** (Startseite, 04.12.2026): Papierweiß, warmes Fast-Schwarz, neutrale Akzente (kein Grün), leicht gerundete Ecken (Bilder `--rund` 6px, Buttons/Felder `--radius` 4px, keine Pillen), keine Holzflächen – `src/styles/natur.css`. Seit 04.12.2026 Standard auf allen Seiten (alter Holz-Stil über `<Base theme="klassisch">`). Bildkacheln: `src/components/Kacheln.astro`, Kontakt-Abschluss: `CtaBand.astro`. Footer mit Eichenfoto (abgedunkelt), Seitenbreite volle Breite (`--wrap` in natur.css). Navigation (04.12.2026): schlichte Textlinks, aktive Seite unterstrichen, Telefon als Textlink, kein Claim im Kopf.

## Technik (umgesetzt)
- Astro 7 + Keystatic, Befehle und Ordnerstruktur siehe [README.md](README.md), Details & Fallstricke in [docs/06-technik.md](docs/06-technik.md)
- Inhaltsmodell immer in `keystatic.config.ts` **und** `src/content.config.ts` ändern
- Design-Tokens nur in `src/styles/global.css`; Überschriften nie fetter als 500
- Keine Pillen/Rahmen-Buttons; Holzflächen + Baumkante sind das Erkennungsmerkmal (siehe Style Guide, Abschnitt „Holzoptik & Baumkante“)
- Animationen: `src/scripts/werkstatt.ts` + `src/styles/animationen.css`; Kanten (auch Säge-Varianten) nur über `python3 design/werkzeuge/kanten-generator.py` neu erzeugen
- Visuelle Prüfung: `node design/werkzeuge/screenshot.mjs <url> <out.png> [breite] [höhe] [dpr] [ganzeSeite]` (Geräte-Emulation; Headless-Chrome rendert sonst mind. 500 px breit)
- SEO-Unterseiten nur für Leistungen, die der Betrieb wirklich anbietet; Ziel 400–800 Wörter eigener Text, keine erfundenen Fakten
