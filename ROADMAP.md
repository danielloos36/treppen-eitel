# Roadmap – Relaunch treppen-eitel.de

Schritt für Schritt. Haken setzen, wenn erledigt.

## Phase 1 – Analyse & Konzept
- [x] Ist-Analyse der alten Seite → [docs/01-analyse-ist-zustand.md](docs/01-analyse-ist-zustand.md)
- [x] Content-Inventar → [docs/02-content-inventar.md](docs/02-content-inventar.md)
- [x] Entwurf Sitemap & Startseiten-Aufbau → [docs/03-informationsarchitektur.md](docs/03-informationsarchitektur.md)
- [x] SEO-Strategie (Entwurf) → [docs/04-seo-strategie.md](docs/04-seo-strategie.md)
- [x] Marke & Style Guide (Entwurf) → [docs/05-brand-ci.md](docs/05-brand-ci.md)
- [x] Offene Fragen mit Kunde klären (Runde 1) → [docs/07-offene-fragen.md](docs/07-offene-fragen.md)
- [ ] Restliche Punkte: Logo-Vektordatei, echte Zeiten, Projektorte, Bewertungen auswählen, Hosting
- [ ] Sitemap & Startseiten-Aufbau final freigeben
- [ ] Keyword-Recherche mit Suchvolumen verfeinern

## Phase 2 – Design
- [ ] Logo vektorisiert / Original beschaffen
- [x] Styleprobe v1 als HTML → [design/styleprobe/index.html](design/styleprobe/index.html) · online: https://claude.ai/artifact/JdP6H2wCMBofrSgUZkiZ4X
- [x] Styleprobe freigegeben: Young Serif + Nunito Sans, Farben & Logo ✅
- [x] Wireframe übersprungen – direkt als echte Seite umgesetzt (Styleprobe war bereits Startseiten-Ausschnitt)
- [x] Überarbeitung „weniger KI-Look“: Holzflächen mit Baumkante, keine Pillen, weniger Rahmen, eckige Fotos
- [ ] Entscheidung: Holzmaserung zusätzlich auf ganzem Hintergrund? (Schalter in Base.astro)
- [x] Holztextur in 1x/2x, 4-fach gerendert (scharf auf Retina)
- [x] Werkstatt-Animationen: Säge schneidet Baumkante, Header-Schnitt beim ersten Besuch, Grundrisse zeichnen sich, Zollstock-Maßlinie, Hobelspan, Seitenwechsel als Brett
- [x] Startseite: bildschirmfüllender Bild-Banner mit transparentem Menü, Kennzahlen im Banner
- [x] Schrift verkleinert, mehr Weißraum, minimalistischer (seriöser Gesamteindruck)
- [x] Farben auf Weiß/Grau/Schwarz umgestellt (Tokens umbenannt, Texturen + Logo neu)
- [x] Holzakzent für kleine Details, Abschnittsabstände verringert, Kennzahlen im Banner als Pillen (schwarz, hellgrauer Rand)
- [x] Navigation neu: Kapsel-Menü ohne Trennlinien, Telefon als runder Button, Header bleibt beim Scrollen oben (kompakt)
- [x] Banner-Foto: „Elegante Wendeltreppe im hellen Treppenhaus“
- [x] Säge: nur erster Holzabschnitt pro Seite, langsamer, später ausgelöst
- [x] Überschriftenschrift: Newsreader (statt Young Serif), gewählt per Vergleich https://claude.ai/artifact/JGSHEfjvnApZ937L8pFPq5
- [x] Abschluss-Sektion über der Fußzeile hell (statt dunkel wie die Fußzeile)
- [x] Auszeichnungs-Plakette „Treppe des Jahres 2020“ im Banner
- [ ] Plakette „Treppe des Jahres 2017 · Tradition“ als Grafik vorhanden? → Kunde fragen
- [x] Google-Bewertungen: Siegel im Banner + Zitate (händisch über Keystatic), Link zum Profil
- [x] Hobelspan-Animation an den Buttons entfernt
- [x] Google-Wertung (5,0 · 14) und 3 Bewertungen eingetragen
- [x] Schrift im Banner durchgehend weiß
- [x] SEO-Unterseiten: Wangentreppe, Gewendelte Treppe, Dachbodentreppe (je 500–700 Wörter); Holztreppen als Übersicht mit Treppenarten
- [x] Möbel & Küchen und Geländer auf ~500 Wörter ausgebaut
- [x] Helle Holzfläche neu als weiß geölte Eiche (realistische Fladerung, Poren, mehrere Bretter) statt laminatartiger Streifen
- [x] Startseite neu im Theme „natur“ (rustikal, natürlich, minimalistisch; Vorbild matalia.de)
- [x] Startseite: Grün entfernt, Ablauf ohne Holz, Referenzen dreispaltig
- [x] Startseite: Leistungen dreispaltig (6 Kacheln), Bild-Text-Bilder quadratisch
- [x] Leistungskacheln: Titel groß auf dem Bild (Overlay)
- [x] Theme „natur“ auf alle Unterseiten übertragen (Standard in Base.astro): runde Bildecken (Seitenkopf, Referenzkarten, Projektgalerie, Werkstatt), Bildkacheln als Komponente (Startseite + „Welche Treppe suchen Sie?“ auf /holztreppen/), Kontakt-Abschluss einheitlich wie Startseite, weichere Formularfelder, Laufpfeil in Grundrissen neutral
- [x] Rustikalere Ecken (Bilder 6px, Buttons 4px) und minimalistische Navigation (Textlinks statt Kapsel)
- [x] Footer mit Eichenfoto als Hintergrund; Test: Seitenbreite über die volle Breite
- [x] Seitenbreite 1440px statt voller Breite; Navigation mittig mit Trennstrichen; Footer minimalistisch (4 Spalten, volle Deckkraft); keine Unterstriche; Kernfakten-Zeile unter dem Hero hervorgehoben
- [ ] Bessere Fotos für Dachbodentreppe (vorhandene nur 150 px breit, in den Kacheln unscharf) → Fotoshooting
- [ ] Neue Texte vom Kunden fachlich gegenlesen lassen
- [ ] Referenzseiten mit Ort + Ausgangslage/Lösung erweitern (sobald Orte da)
- [ ] Animationen im echten Browser testen (Desktop + Handy) → Feedback: zu viel / genau richtig?
- [ ] Startseite & Unterseiten im Browser durchsehen → Freigabe
- [ ] Weitere Ideen gegen den KI-Look: beschriftete Fotos (Werkzeichnung), Werkstatt-Schrift für Maße, asymmetrisches Referenz-Layout

## Phase 3 – Inhalte
- [ ] Bildmaterial sammeln / Fotoshooting
- [x] Texte Startseite (über Keystatic pflegbar)
- [x] Texte Leistungsseiten (Holztreppen, Renovierung, Geländer, Möbel) – Entwurf
- [ ] Leistungsseiten-Texte in Keystatic pflegbar machen
- [x] Referenzen übertragen (12 Treppen + 4 Möbel) mit Steckbrief, Texte bereinigt
- [ ] Bildbeschreibungen (Alt-Texte) der Galeriefotos präzisieren (aktuell „Titel, Ansicht n“)
- [ ] Projektorte eintragen (Feld „Ort“ in Keystatic)
- [x] Treppenformen (Grundrisse) & Holzarten als Abschnitte auf /holztreppen/
- [ ] Optional: eigene Ratgeberseiten Treppenformen & Holzarten (SEO)
- [x] FAQ (Startseite + je Leistungsseite)
- [x] Über uns, Kontakt, Impressum
- [ ] Impressum: Registergericht + HRA-Nummer ergänzen
- [ ] Datenschutzerklärung schreiben (nach Hosting-Entscheidung)
- [x] Titles & Meta-Descriptions je Seite

## Phase 4 – Umsetzung
- [x] Technik: Astro 7 + Keystatic → [docs/06-technik.md](docs/06-technik.md)
- [x] Keystatic-Schema: Referenzen, Startseite, Firmendaten (läuft lokal unter /keystatic)
- [ ] Keystatic online: Hosting-Adapter + Keystatic Cloud/GitHub-Modus, Kunden-Zugang
- [ ] Kurze Anleitung zur Pflege für den Kunden
- [x] Projekt-Setup, Design-Tokens, Fonts lokal (Fontsource)
- [x] Komponenten (Header mit Kontaktleiste, Hero, Karten, Galerie, CTA, FAQ, Footer, Anruf-Leiste mobil)
- [x] Seiten: Start, Holztreppen, Renovierung, Geländer, Möbel & Küchen, Referenzen (+16 Detailseiten), Über uns, Kontakt, Impressum, 404
- [x] Kontaktformular (Markup für Netlify Forms vorbereitet) – [ ] an Hosting anbinden & testen
- [x] JSON-LD (LocalBusiness, Breadcrumbs, FAQ, Service), Sitemap, robots.txt
- [x] 301-Weiterleitungen aller alten Adressen (Astro `redirects`) – [ ] beim Hosting als echte 301 prüfen

## Phase 5 – Launch & danach
- [ ] Test: Mobil, Lighthouse, Barrierefreiheit, Formular, Redirects
- [ ] Go-Live, Search Console, Sitemap einreichen
- [ ] Google Unternehmensprofil beanspruchen & optimieren, Bewertungen anstoßen
- [ ] Google Search Console neu einrichten
- [ ] Nach 4–8 Wochen: Rankings & Anfragen prüfen
