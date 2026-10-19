# 05 – Marke & Corporate Design (Style Guide)

> **Verbindliche Referenz** für alle Design-Entscheidungen. Änderungen hier dokumentieren.

## Markenkern

**Haltung:** Authentisch, handwerklich, natürlich, ruhig. Ein Meisterbetrieb, der seit 1987 mit den Händen arbeitet – **kein Konzern, kein Business-Look.**

**Kernbotschaft:** *Jede Treppe ein Einzelstück – geplant, gefertigt und eingebaut von der Familie Eitel/Demerath im Odenwald.*

**Persönlichkeit:** bodenständig · präzise · stolz auf Details · warm · ehrlich

**Tonalität der Texte**
- „Wir“ und „Sie“, kurze klare Sätze, Fachbegriffe erklären statt verstecken
- Konkret statt Floskeln: „1:1-Aufriss“, „in die Wangen eingestemmt“, „an einem Tag montiert“
- Keine Superlative ohne Beleg – Belege haben wir (Treppe des Jahres, 1.000+ Treppen)
- ❌ „innovative Lösungen“, „Premium-Qualität“, „ganzheitlich“

**Markenname (✅ entschieden):**
- Auf der Website: **„Schreinerei Demerath & Eitel“** (Header, Titles, Texte)
- Rechtlich (Impressum, Schema `legalName`): *Schreinerei Demerath & Eitel KG*
- Optionaler Zusatz/Claim: *„Holztreppen & Möbel aus dem Odenwald“*
- „Schreinerei Eitel“ / „Treppen Eitel“ nicht mehr verwenden (Ausnahme: Domain)

## Logo (✅ wird behalten)

- Handgezeichnete Strichzeichnung (Eva Vitting): Holzbalken mit Schwalbenschwanz-/Zinkenverbindung, die ein **„E“** bilden, Hirnholz mit Jahresringen schraffiert
- Passt perfekt zum Konzept – das Logo ist der Ausgangspunkt der Bildwelt
- Vorhanden: nur JPG 150–270 px auf pfirsich-beigem Grund → ⬜ **Vektordatei beschaffen**; sonst sauber nachzeichnen/vektorisieren (nur in Absprache mit Gestalterin wegen Urheberrecht)
- Einsatz: Bildmarke links + Wortmarke „Schreinerei Demerath & Eitel“ in Fraunces daneben
- Varianten nötig: Strich Schiefer auf Leinen (Standard) · Strich Leinen auf Schiefer (Footer) · Favicon (nur Bildmarke)

**Illustrationsstil abgeleitet vom Logo:** Wo Grafiken nötig sind (Treppenformen-Grundrisse, Ablauf-Schritte, Icons), im selben Stil – feine Tuschelinien, Schraffur statt Flächen, Strichfarbe Schiefer. Das wird zum Wiedererkennungsmerkmal.

## Gestaltungsprinzipien

1. **Das Holz ist der Held** – große, echte Fotos, viel Luft drumherum
2. **Warm statt steril** – Naturtöne, kein reines Weiß, kein reines Schwarz
3. **Handwerkliche Details** – feine Linien wie Anrisse/Maßlinien, dezente Holzmaserung als Textur (sparsam!), Grundriss-Skizzen der Treppenformen
4. **Ruhige Ordnung** – klares Raster, großzügige Abstände, wenig Effekte
5. **Ehrliche Bilder** – Werkstatt, Hände, Werkzeug, Holzoberflächen; keine Stockfotos

## Farben

| Token | Name | Hex | Verwendung |
|---|---|---|---|
| `--color-bg` | Leinen | `#F6F1E9` | Seitenhintergrund (statt Weiß) |
| `--color-surface` | Ahorn | `#E9DDCB` | Abgesetzte Sektionen, Karten |
| `--color-wood` | Eiche | `#B98A5E` | **nur dekorativ**: Linien, Icons, Flächen, Hover – nicht für Text |
| `--color-accent` | Nussbaum | `#8A5A32` | Buttons, Links, Akzent-Text |
| `--color-accent-dark` | Räuchereiche | `#6E4526` | Button-Hover, aktive Zustände |
| `--color-text` | Schiefer | `#2B2826` | Fließtext, Überschriften |
| `--color-text-muted` | Graphit | `#5A534C` | Sekundärtext, Bildunterschriften |
| `--color-dark` | Schiefer | `#2B2826` | Dunkle Sektionen (Footer, Auszeichnung) |
| `--color-on-dark-accent` | Helle Eiche | `#C9A27A` | Akzente auf dunklem Grund |

**Geprüfte Kontraste (WCAG):**
- Schiefer auf Leinen 13,0 : 1 ✅ · Graphit auf Leinen 6,7 : 1 ✅ · Nussbaum auf Leinen 5,2 : 1 ✅ (AA)
- Weiß auf Nussbaum 5,9 : 1 ✅ · Weiß auf Räuchereiche 8,3 : 1 ✅
- Helle Eiche auf Schiefer 6,2 : 1 ✅
- ⚠️ Eiche `#B98A5E` auf Leinen nur 2,7 : 1 → **nie für Text**

Verhältnis grob: 60 % Leinen/Ahorn · 25 % Schiefer · 15 % Holztöne.

## Typografie (✅ entschieden am 16.10.2026)

**Überschriften: [Young Serif](https://fonts.google.com/specimen/Young+Serif)** (Open Source, SIL OFL)
- Kräftige, charaktervolle Serifenschrift mit weichen Formen – wirkt handgemacht, nicht nach Business
- Gibt es **nur in einem Schnitt (Regular 400)**, der aber schon kräftig ist → kein `font-weight: bold` setzen (sonst rechnet der Browser einen unschönen Fake-Bold)
- Kein Kursivschnitt → für Hervorhebungen in Überschriften Farbe (Nussbaum) statt Kursiv
- Auch für: Logo-Wortmarke, große Zahlen (Vertrauensleiste), FAQ-Fragen, Zitate

**Fließtext: [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans)** (Variable Font, Open Source)
- Rund und weich, gut lesbar, passt zur Wärme von Young Serif
- Gewicht 400 normal, 600 für Hervorhebungen/Labels/Buttons, 700 sparsam

Verworfene Alternativen (in der Styleprobe weiterhin umschaltbar): Fraunces, Zilla Slab · Source Sans 3

**Wichtig (DSGVO):** Schriften **selbst hosten** (WOFF2), nicht von Google-Servern laden.

**Skala (fluid, Basis 18 px):**

| Stufe | Größe (mobil → desktop) | Schrift |
|---|---|---|
| H1 | 36 → 60 px | Young Serif 400 |
| H2 | 28 → 42 px | Young Serif 400 |
| H3 | 22 → 28 px | Young Serif 400 |
| Kicker/Label | 13–14 px, Versalien, Sperrung 0.09em | Nunito Sans 600 |
| Fließtext | 17 → 18 px, Zeilenhöhe 1.65 | Nunito Sans 400 |
| Klein | 15 px | Nunito Sans 400 |

Zeilenlänge Fließtext max. ~68 Zeichen.

## Formen & Elemente (überarbeitet 16.10.2026: robuster, weniger „geleckt“)

- **Ecken:** Fotos eckig (0 px), Buttons und Formularfelder kaum gerundet (2 px)
- **Keine Pillen, wenig Rahmen:**
  - Merkmale als Textzeile in Versalien (`.meta`), z. B. „Treppe des Jahres 2017 · Neue Treppe · Eiche“
  - Nur **ein** gefüllter Button pro Bereich (Nussbaum); Nebenaktionen als Textlink mit Pfeil und kräftiger Unterstreichung (`.link-arrow`)
  - Filter als unterstrichene Textreiter, Formular-Auswahl als einfache Radio-Buttons, Formular ohne Kasten
  - Ablauf-Schritte als große Ziffern über einer kräftigen Linie (keine Kreise)
- **Linien:** Trenner 1 px Eiche; betonte Linien 2 px Schiefer
- **Schatten:** keine; Tiefe über Holzflächen
- **Icons:** dünne Linien-Icons, Farbe Nussbaum – passend zum gezeichneten Logo
- **Animation:** nur die Werkstatt-Animationen (siehe unten) und sanftes Zoomen von Fotos beim Überfahren

## Holzoptik & Baumkante (Erkennungsmerkmal)

- **Holzflächen:** Abschnitte mit `band--ahorn` (helle Ahorn-Maserung) und `band--dark` (Räuchereiche) tragen eine gehobelte Holzmaserung. Die Fußzeile ist immer Räuchereiche.
  - Texturen: `public/texturen/holz-{ahorn,dunkel,leinen}-{1x,2x}.webp`, angezeigt mit 1600 × 1000 px, nahtlos kachelbar. Per `image-set()` bekommen normale Bildschirme die 1x-Datei (~65 KB), Retina-Bildschirme die 2x-Datei (~135 KB).
  - Weiße bzw. Leinen-Abschnitte bleiben glatt – Holz nur als Akzent, damit Fotos und Text ruhig bleiben
  - Option: ganz dezente Maserung auf dem gesamten Hintergrund → `HOLZ_HINTERGRUND = true` in `src/layouts/Base.astro` (Textur `holz-leinen-*.webp`)
- **Baumkante:** Holzabschnitte haben unregelmäßige Ober- und Unterkanten wie ein naturbelassenes Brett (`src/styles/kanten.css`, 3 Varianten + eine nur oben für die Fußzeile). Höhe `--kante`: 16 px, mobil 10 px.
  - Technik: Der Abschnitt ragt um `--kante` in die Nachbarn und wird per `clip-path` zugeschnitten – so läuft die Maserung bis in die Kante.
  - Zwei Holzabschnitte hintereinander: Das obere Brett liegt über dem unteren (sonst entsteht ein heller Spalt).
- **Neu erzeugen:** `design/werkzeuge/holz-generator.html` im Browser öffnen, Parameter per URL. Für saubere Linien **in 4-facher Größe rendern** (`w=6400&h=4000`) und dann mit Lanczos herunterrechnen: auf 3200 × 2000 (2x, WebP-Qualität 84) und 1600 × 1000 (1x, Qualität 88). Direkt in Zielgröße gerenderte Linien wirken treppenförmig.
  - Ahorn: `bg=E9DDCB&line=7A5232&a=0.26&rings=38&seed=3`
  - Räuchereiche: `bg=2B2826&line=8C6A4A&a=0.42&rings=38&seed=7`
  - Leinen (ganzer Hintergrund): `bg=F6F1E9&line=8A5A32&a=0.10&rings=38&seed=5`
- **Nicht:** Holzfotos von Stockseiten, Holz hinter Fließtext auf weißen Seiten, starke Kontraste in der Maserung

## Werkstatt-Animationen

Code: `src/scripts/werkstatt.ts` (≈ 4 KB, keine Bibliotheken) + `src/styles/animationen.css`.

| Animation | Auslöser | Häufigkeit |
|---|---|---|
| **Säge schneidet die Baumkante** – Sägeblatt (Strichzeichnung im Logo-Stil) fährt an der Oberkante eines Holzabschnitts entlang, dahinter entsteht die Baumkante, Späne fallen | Abschnitt scrollt ins Bild (Oberkante bei ~78 % Bildschirmhöhe) | einmal pro Abschnitt und Seitenaufruf; beim Laden schon sichtbare Abschnitte bleiben fertig gesägt |
| **Schnitt unter dem Header** – kleines Sägeblatt zieht die Linie unter der Navigation | erster Besuch | einmal pro Browser (`localStorage`) |
| **Grundrisse zeichnen sich** – Umriss → Stufen → Laufpfeil, wie mit dem Bleistift | Zeichnung scrollt ins Bild | einmal |
| **Maßlinie wie ein Zollstock** – Linien ziehen sich von der Beschriftung nach außen | Maßlinie scrollt ins Bild | einmal |
| **Hobelspan** – kleiner Span rollt sich aus dem Haupt-Button | Maus über dem Button | bei jedem Überfahren (nur Geräte mit Maus) |
| **Seitenwechsel** – neue Seite schiebt sich wie ein Brett herein, Header bleibt stehen | Klick auf internen Link | jedes Mal (Chrome, Edge, Safari; Firefox wechselt ohne Effekt) |

**Regeln:**
- Nichts verdeckt oder verzögert Inhalte; alles läuft höchstens einmal (außer Hover/Seitenwechsel).
- Bei „Bewegung reduzieren“ im Betriebssystem: keine Animation, sofort das fertige Ergebnis.
- Ohne JavaScript: alles normal sichtbar. Sicherung: Lädt das Skript nicht, schaltet sich der Animationsmodus nach 3 s selbst ab.
- Die Säge-Formen der Kanten erzeugt `design/werkzeuge/kanten-generator.py` mit (Regeln `.saegt` in `kanten.css`).

## Bildsprache

- Natürliches Licht, warme Weißabgleich, echte Räume
- Mischung: fertige Treppe (Gesamtansicht) · Detail (Krümmling, Zinkung, Maserung) · Werkstatt/Hände · Menschen (Team)
- Einheitliche Bearbeitung (leicht warm, nicht übersättigt)
- ⚠️ Vorhandene Bilder sind alt/klein → **neues Fotoshooting dringend empfohlen**

## Don'ts

- Kein Blau, keine Neonfarben, kein reines `#000`/`#FFF`
- Keine Stockfotos mit lachenden Business-Menschen
- Keine Slider/Karussells im Hero
- Keine Versalien-Überschriften in der Serifenschrift
