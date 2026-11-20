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
- Varianten nötig: Strich Schiefer auf Weiß (Standard) · Strich Weiß auf Schiefer (Footer, Bild-Banner) · Favicon (nur Bildmarke)

**Illustrationsstil abgeleitet vom Logo:** Wo Grafiken nötig sind (Treppenformen-Grundrisse, Ablauf-Schritte, Icons), im selben Stil – feine Tuschelinien, Schraffur statt Flächen, Strichfarbe Schiefer. Das wird zum Wiedererkennungsmerkmal.

## Gestaltungsprinzipien

1. **Das Holz ist der Held** – große, echte Fotos, viel Luft drumherum
2. **Warm statt steril** – Naturtöne, kein reines Weiß, kein reines Schwarz
3. **Handwerkliche Details** – feine Linien wie Anrisse/Maßlinien, dezente Holzmaserung als Textur (sparsam!), Grundriss-Skizzen der Treppenformen
4. **Ruhige Ordnung** – klares Raster, großzügige Abstände, wenig Effekte
5. **Ehrliche Bilder** – Werkstatt, Hände, Werkzeug, Holzoberflächen; keine Stockfotos

## Farben (überarbeitet 20.11.2026: Weiß, Grau, Schwarz statt Braun)

Seriös und sachlich: Flächen, Buttons und Text sind neutral. Die Wärme kommt aus den Holzfotos – plus **ein einziger, sparsamer Holzakzent** für kleine Details.

| Token | Name | Hex | Verwendung |
|---|---|---|---|
| `--weiss` | Weiß | `#FFFFFF` | Seitenhintergrund |
| `--kalk` | Kalk | `#F2F2F0` | Abgesetzte Flächen, helle Holzabschnitte |
| `--linie` | Linie | `#D6D5D2` | **nur dekorativ**: Maßlinien, Trenner – nie für Text |
| `--line` | – | `#E3E2DF` | feine Trennlinien |
| `--akzent` | Anthrazit | `#262626` | Buttons, Links |
| `--akzent-dunkel` | Schwarz | `#000000` | Hover |
| `--schiefer` | Schiefer | `#1C1C1C` | Text, dunkle Abschnitte, Fußzeile |
| `--graphit` | Graphit | `#5E5E5B` | Nebentext, Labels |
| `--grau-hell` | Hellgrau | `#BDBCB9` | Akzente und Nebentext auf Schiefer |
| `--feld-rand` | – | `#CFCECB` | Rahmen von Formularfeldern |
| `--holz` | Eiche | `#8A5F3C` | **Akzent, nur klein:** Labels über Überschriften, Unterstreichung der Textlinks, aktive Navigation, Ablauf-Ziffern, Laufpfeil der Grundrisse, FAQ-Plus, Listen-Haken, Auszeichnungs-Hinweise |
| `--holz-hell` | Helle Eiche | `#C9A27A` | derselbe Akzent auf dunklem Grund (Banner, dunkle Abschnitte, Fußzeile) |

**Nie in Holzfarbe:** Flächen, Buttons, Fließtext, Überschriften.

**Auf dunklem Grund** (Bild-Banner, transparentes Menü – Klasse `.auf-dunkel`) ist der Haupt-Button weiß mit schwarzer Schrift.

**Geprüfte Kontraste (WCAG):** Schiefer auf Weiß 17,4 : 1 · Graphit auf Weiß 6,5 : 1 · Graphit auf Kalk 5,8 : 1 · Weiß auf Anthrazit 15,1 : 1 · Hellgrau auf Schiefer 9,0 : 1 · Eiche auf Weiß 5,6 : 1 · Eiche auf Kalk 5,0 : 1 · Helle Eiche auf Schiefer 7,3 : 1 – alle ✅

Verhältnis grob: 70 % Weiß/Kalk · 20 % Schiefer · 10 % Fotos (Holz).

## Typografie (✅ überarbeitet 20.11.2026: Newsreader statt Young Serif)

**Überschriften: [Newsreader](https://fonts.google.com/specimen/Newsreader)** (Variable Font mit optischer Größe, Open Source; selbst gehostet über `@fontsource-variable/newsreader/opsz.css`)
- Klassische, ruhige Serifenschrift mit leicht warmem Charakter – seriöser und weniger verschnörkelt als Young Serif, läuft schmaler
- Gewicht **500** für alle Überschriften (Token `--display-weight`), Laufweite −0.01em, `font-optical-sizing: auto`
- Auch für: Logo-Wortmarke, FAQ-Fragen, Listentitel, Ablauf-Ziffern, Zitate (Zitate in 400)
- Auswahl per Vergleichsseite: https://claude.ai/artifact/JGSHEfjvnApZ937L8pFPq5 (verworfen: Source Serif 4, Libre Caslon Text, Young Serif)

**Fließtext: [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans)** (Variable Font, Open Source)
- Gewicht 400 normal, 500–600 für Navigation/Buttons, 700 für Labels

**Wichtig (DSGVO):** Schriften **selbst hosten** (WOFF2), nicht von Google-Servern laden.

**Skala (überarbeitet 20.11.2026: kleiner, minimalistischer, mehr Weißraum)** – Tokens in `src/styles/global.css`:

| Stufe | Größe (mobil → desktop) | Schrift |
|---|---|---|
| Startseiten-Banner H1 | 34 → 52 px | Newsreader 500, weiß |
| H1 (Unterseiten) | 30 → 44 px | Newsreader 500 |
| H2 | 24 → 32 px | Newsreader 500 |
| H3 | 19 → 22 px | Newsreader 500 |
| H4 (Karten, FAQ, Listen) | 17 px | Newsreader 500 |
| Label | 11 px, Versalien, Sperrung 0.16em | Nunito Sans 700 |
| Fließtext | 16 px, Zeilenhöhe 1.7 | Nunito Sans 400 |
| Einleitung (lead) | 17 px | Nunito Sans 400 |
| Klein | 14 px | Nunito Sans 400 |
| Navigation / Buttons | 15 px | Nunito Sans 500 / 600 |

**Weißraum:** Abstand zwischen Abschnitten `--abstand-band` 64 → 116 px, enge Abschnitte `--abstand-band-eng` 44 → 72 px; unter Abschnittsüberschriften 36 → 56 px.
**Minimalismus:** keine doppelten Infos (Slogan in der oberen Leiste entfernt, „Mehr erfahren“ unter Karten entfernt – die Karte ist der Link), dünne 1-px-Linien statt kräftiger Striche.

Zeilenlänge Fließtext max. ~68 Zeichen.

## Formen & Elemente (überarbeitet 16.10.2026: robuster, weniger „geleckt“)

- **Ecken:** Fotos eckig (0 px), Buttons und Formularfelder kaum gerundet (2 px)
- **Keine Pillen, wenig Rahmen** (einzige Ausnahme: die Kennzahlen-Pillen im Startseiten-Banner – fast schwarz, leicht durchscheinend, 1 px hellgrauer Rand, weiße Schrift einzeilig, 14 px):
  - Merkmale als Textzeile in Versalien (`.meta`), z. B. „Treppe des Jahres 2017 · Neue Treppe · Eiche“
  - Nur **ein** gefüllter Button pro Bereich (Anthrazit, auf dunklem Grund weiß); Nebenaktionen als Textlink mit Pfeil und kräftiger Unterstreichung (`.link-arrow`)
  - Filter als unterstrichene Textreiter, Formular-Auswahl als einfache Radio-Buttons, Formular ohne Kasten
  - Ablauf-Schritte als große Ziffern über einer kräftigen Linie (keine Kreise)
- **Linien:** Trenner 1 px Eiche; betonte Linien 2 px Schiefer
- **Schatten:** keine; Tiefe über Holzflächen
- **Icons:** dünne Linien-Icons, Farbe Anthrazit – passend zum gezeichneten Logo
- **Animation:** nur die Werkstatt-Animationen (siehe unten) und sanftes Zoomen von Fotos beim Überfahren

## Navigation (überarbeitet 20.11.2026)

- **Keine Trennlinien**, keine obere Kontaktleiste mehr.
- Aufbau: Marke links · **Navigationskapsel** mittig im freien Raum · rechts runder Telefon-Button + „Beratung anfragen“ (Pille).
- Kapsel: Pillenform, 1 px Rand, aktiver Menüpunkt als gefüllte Innenpille (auf Weiß: Schiefer mit weißer Schrift; über dem Bild-Banner: weiß mit schwarzer Schrift).
- Startseite: Header liegt transparent über dem Banner (Kapsel dunkel durchscheinend).
- Beim Scrollen bleibt der Header oben, wird kompakter und bekommt einen Hintergrund (Startseite: dunkel durchscheinend, Unterseiten: weiß durchscheinend).
- Unter 1200 px: Klappmenü über die volle Breite, mit Kontakt und Telefonnummer; aktiver Punkt im Holzton.

## Holzoptik & Baumkante (Erkennungsmerkmal)

- **Holzflächen:** Abschnitte mit `band--hell` (weiß gekalkte Eiche, neutral grau) und `band--dark` (schwarz gebeizte Eiche) tragen eine gehobelte Holzmaserung. Die Fußzeile ist immer schwarz gebeizt. Die Abschluss-Sektion darüber („Lassen Sie uns über Ihre Treppe sprechen“) ist deshalb immer hell: gekalktes Holz, oder Weiß, wenn direkt davor schon ein heller Holzabschnitt steht.
  - Texturen: `public/texturen/holz-{hell,dunkel,weiss}-{1x,2x}.webp`, angezeigt mit 1600 × 1000 px, nahtlos kachelbar. Per `image-set()` bekommen normale Bildschirme die 1x-Datei (~65 KB), Retina-Bildschirme die 2x-Datei (~135 KB).
  - Weiße Abschnitte bleiben glatt – Holz nur als Akzent, damit Fotos und Text ruhig bleiben
  - Option: ganz dezente Maserung auf dem gesamten Hintergrund → `HOLZ_HINTERGRUND = true` in `src/layouts/Base.astro` (Textur `holz-weiss-*.webp`)
- **Baumkante:** Holzabschnitte haben unregelmäßige Ober- und Unterkanten wie ein naturbelassenes Brett (`src/styles/kanten.css`, 3 Varianten + eine nur oben für die Fußzeile). Höhe `--kante`: 16 px, mobil 10 px.
  - Technik: Der Abschnitt ragt um `--kante` in die Nachbarn und wird per `clip-path` zugeschnitten – so läuft die Maserung bis in die Kante.
  - Zwei Holzabschnitte hintereinander: Das obere Brett liegt über dem unteren (sonst entsteht ein heller Spalt).
- **Neu erzeugen:** `design/werkzeuge/holz-generator.html` im Browser öffnen, Parameter per URL. Für saubere Linien **in 4-facher Größe rendern** (`w=6400&h=4000`) und dann mit Lanczos herunterrechnen: auf 3200 × 2000 (2x, WebP-Qualität 84) und 1600 × 1000 (1x, Qualität 88). Direkt in Zielgröße gerenderte Linien wirken treppenförmig.
  - Hell (gekalkt): `bg=F2F2F0&line=4E4C48&a=0.20&rings=38&seed=3`
  - Dunkel (schwarz gebeizt): `bg=1C1C1C&line=7C7A75&a=0.36&rings=38&seed=7`
  - Weiß (ganzer Hintergrund): `bg=FFFFFF&line=6E6C68&a=0.07&rings=38&seed=5`
- **Nicht:** Holzfotos von Stockseiten, Holz hinter Fließtext auf weißen Seiten, starke Kontraste in der Maserung

## Werkstatt-Animationen

Code: `src/scripts/werkstatt.ts` (≈ 4 KB, keine Bibliotheken) + `src/styles/animationen.css`.

| Animation | Auslöser | Häufigkeit |
|---|---|---|
| **Säge schneidet die Baumkante** – Sägeblatt (Strichzeichnung im Logo-Stil) fährt langsam (2,6 s, mobil 2 s) an der Oberkante entlang, dahinter entsteht die Baumkante, Späne fallen | **nur der erste Holzabschnitt der Seite**, sobald seine Oberkante in den oberen ~60 % des Bildschirms ist | einmal pro Seitenaufruf; ist der Abschnitt beim Laden schon sichtbar oder wird schnell vorbeigescrollt, ist die Kante sofort fertig. Alle anderen Holzabschnitte sind von Anfang an gesägt |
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

- Kein Blau, keine Neonfarben, keine Brauntöne in Flächen oder Buttons (Holzton nur als kleiner Akzent)
- Keine Stockfotos mit lachenden Business-Menschen
- Keine Slider/Karussells im Hero
- Keine Versalien-Überschriften in der Serifenschrift; Überschriften nie fetter als 500
