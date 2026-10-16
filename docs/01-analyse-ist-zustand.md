# 01 – Analyse Ist-Zustand (treppen-eitel.de)

Stand der Analyse: 16.10.2026 · Quelle: Live-Seite + `page-sitemap.xml` (28 URLs)

## Technischer Status

| Punkt | Befund |
|---|---|
| System | WordPress + Yoast SEO (Sitemap von Yoast generiert) |
| `robots.txt` | **fehlt** (404) |
| Seitentitel | Schema „Seitenname – Schreinerei Demerath & Eitel KG“, Startseite heißt „Startseite – …“ |
| Meta-Description | **Auf allen Seiten identisch**: „Individuelle handwerklich gefertigte Treppen und Möbel aus Vollholz“ |
| H1 Startseite | **Keine H1** – Hauptaussage ist nur H2 |
| Strukturierte Daten | Nur Yoast-Standard, kein `LocalBusiness`, keine Projekte, keine Auszeichnungen |
| Bilder | Großteil aus 2017, kleine Dateien (8–20 KB in der Übersicht), Alt-Texte mehrfach identisch, Auszeichnungsbild ohne Alt-Text |
| Webdesign | Dr. Martina Hammel (creactiveweb.de), Grafik/Logo: Eva Vitting (atelierohnetuer.de) |

## Inhaltliche Probleme

1. **Kein klarer Einstieg** – Startseite ist Fließtext + Galerie. Kein Hero, keine Kernbotschaft, kein sichtbarer Kontakt-Button.
2. **Kontakt versteckt** – Telefon/E-Mail nur im Fließtext, kein Formular, keine Karte, keine Erreichbarkeitszeiten. Fax steht gleichrangig neben Telefon.
3. **Doppelte Inhalte (Duplicate Content)**
   - `/schreinerei-eitel/` ≈ `/schreinerei-eitel/ueber-uns/` (fast identisch)
   - `/treppen/` = `/treppen/uebersicht/`
   - `/leistungen/` wiederholt große Teile von `/treppen/`
4. **Widersprüche** – „seit über 30 Jahren“ vs. „seit über 35 Jahren“; Team-Text auf `/schreinerei-eitel/` erwähnt Max Demerath / KG noch nicht.
5. **Namens-Chaos** – „Schreinerei Demerath & Eitel KG“, „Schreinerei Eitel“, Domain „treppen-eitel“ → muss für Marke & Local SEO vereinheitlicht werden (siehe [05-brand-ci.md](05-brand-ci.md)).
6. **Stärkste Verkaufsargumente gehen unter**
   - 2× „Treppe des Jahres“ (2017 Tradition, 2020 Renovation) – nur weiter unten erwähnt
   - > 1.000 gefertigte Treppen, seit 1987, Meisterbetrieb in 2. Generation
   - Montage meist an **1 Tag**
   - Holz größtenteils aus Wäldern der Region
   - Kostenlose Beratung vor Ort
   - Kindersichere Geländer, DIN-konform, Schallschutz
7. **Kein Regionalbezug für SEO** – Reichelsheim/Odenwald nur einmal erwähnt, kein Einzugsgebiet.
8. **Navigation unlogisch** – „Möbel“-Seite zeigt eine Küche, Unterpunkt „Küchen“ hat denselben Inhalt; „Leistungen“ ist eigentlich eine Treppenformen-Übersicht.
9. **Tippfehler** – „Teppe“, „Wohraum“, „eine Einzelstück“, „Brüstungsgländer“, „paßgenau“.
10. **Keine Vertrauenselemente** – keine Kundenstimmen, keine Fotos vom Team, kein FAQ, keine Preisorientierung.

## Was gut ist (behalten!)

- Projektbeschreibungen sind fachlich stark und konkret (Holzart, Wendelung, Geländerfüllung, Oberfläche, Montagezeit) → ideal als strukturierte Referenz-Datenbank.
- Ehrliche, handwerkliche Tonalität („1:1-Aufriss“, „gedrechselt“, „geschnitzt“, „probeweise zusammengesteckt“).
- Arbeitsprozess in 4 Schritten ist schon da → wird zum „So arbeiten wir“-Block.
- Grundriss-Grafiken der Treppenformen (Leistungen-Seite) → Basis für einen Treppenformen-Ratgeber.
- Auszeichnungen mit Jury-Zitat.

## Bestehende URLs (für 301-Weiterleitungen relevant)

Siehe vollständige Zuordnung in [04-seo-strategie.md](04-seo-strategie.md#301-weiterleitungen).
