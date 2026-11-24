# 03 – Informationsarchitektur & Seitenstruktur (Entwurf)

Ziel: Besucher:innen verstehen in **5 Sekunden**: *Wer? (Meister-Schreinerei, Odenwald) – Was? (Holztreppen nach Maß, Renovierung) – Warum die? (2× Treppe des Jahres, seit 1987, Montage an 1 Tag) – Wie Kontakt? (Anrufen / Beratung anfragen).*

## Neue Sitemap

```
/                                   Startseite
/holztreppen/                       Holztreppen nach Maß (Hauptleistung, Hub)
  /holztreppen/treppenformen/       Ratgeber: gerade, gewendelt, Podest, Bogen, Spindel (Grundrisse)
  /holztreppen/holzarten/           Ratgeber: Eiche, Buche, Esche, Ahorn, Lärche, Fichte …
/treppe-renovieren/                 Treppen renovieren & belegen (Beton/Stein/Stahl → Holz)
/gelaender-handlaeufe/              Geländer, Handläufe, Galerien
/dachbodentreppen/                  Raumspar- & Leitertreppen (optional, je nach Suchvolumen)
/moebel-kuechen/                    Möbel & Küchen aus Vollholz
/referenzen/                        Alle Projekte, filterbar (Neubau/Renovierung/Möbel, Holzart)
  /referenzen/<projekt-slug>/       Projektseite mit Steckbrief
/ueber-uns/                         Familienbetrieb, Team, Werkstatt, Geschichte, Ausbildung
/ablauf/                            So entsteht Ihre Treppe (4 Schritte + FAQ)  ← evtl. in /ueber-uns/ integrieren
/kontakt/                           Formular, Telefon, Karte, Anfahrt, Einzugsgebiet
/impressum/  /datenschutz/
```

Kein Karriere-Bereich (aktuell nicht gewünscht). Alle Leistungen gleich gewichtet.

**Hauptnavigation (max. 5 + CTA):** Holztreppen · Renovierung · Möbel & Küchen · Referenzen · Über uns · **[Beratung anfragen]**
Telefon im Header als runder Button (Desktop), im Klappmenü als Text, mobil zusätzlich die feste Anruf-Leiste unten.

## Startseite – Blockreihenfolge

1. **Header** – liegt auf der Startseite **transparent über dem Bild-Banner** (helles Logo, helle Schrift); auf Unterseiten normal auf Leinen
2. **Bild-Banner (Hero)** – bildschirmfüllendes Foto (`src/assets/bilder/Elegante Wendeltreppe im hellen Treppenhaus.png`) mit warmem, dunklem Verlauf von links
   - Zeile „Meisterbetrieb in Reichelsheim · seit 1987“, H1 *„Holztreppen nach Maß aus dem Odenwald“*, Einleitung
   - CTAs: **Kostenlose Beratung vor Ort** · Telefon als Textlink
   - Auszeichnungs-Plakette „Treppe des Jahres 2020 · Renovation“ (Treppen.de) unten rechts auf Höhe der Buttons, verlinkt auf das Projekt „Steintreppe mit Holzgeländer“ (`src/assets/auszeichnungen/`)
3. **Kennzahlen als Pillen am unteren Rand des Banners** – Treppe des Jahres 2017 & 2020 · Über 1.000 Treppen gebaut · Meisterbetrieb seit 1987 · Montage meist an 1 Tag · Holz aus der Region (in Keystatic unter Startseite → „Kennzahlen im Banner“)
4. **Leistungen** (3–4 Karten mit Foto) – Holztreppen nach Maß · Treppen renovieren · Geländer & Handläufe · Möbel & Küchen
5. **Ausgewählte Referenzen** – 6 Projekte mit Holzart/Form als Tag → „Alle Referenzen“
6. **Auszeichnung-Feature** – Steintreppe 2020 mit Jury-Zitat, Vorher/Nachher wenn Fotos vorhanden
7. **So arbeiten wir** – 4 Schritte (Beratung → Planung/1:1-Aufriss → Werkstatt → Montage an 1 Tag)
8. **Über uns Teaser** – Foto Reinhard Eitel & Max Demerath, 2–3 Sätze Familienbetrieb
9. **Kundenstimmen** – 3 ausgewählte Google-Bewertungen als statische Zitate (Sterne, Vorname/Kürzel) + Link „Alle Bewertungen auf Google“ (kein Google-Widget → DSGVO & Ladezeit)
10. **FAQ** – Kosten (ohne Preise), Dauer, Holzarten, Kindersicherheit, Renovierung vs. Neubau, Einzugsgebiet (→ FAQ-Schema)
11. **Kontakt-Abschluss** – kurzes Formular + Telefon + Adresse + „Region Odenwald, weitere Orte auf Anfrage“
12. **Footer** – NAP, Erreichbarkeit, Links, Rechtliches

## Seitentyp-Vorlagen

- **Leistungsseite:** Hero → Nutzen → Varianten/Optionen → passende Referenzen → Ablauf → FAQ → CTA
- **Projektseite:** Galerie → Kurzbeschreibung → Steckbrief (Holz, Form, Geländer, Oberfläche, Montage, Ort/Region) → ähnliche Projekte → CTA
- **Ratgeber:** Erklärtext + Grafik/Foto je Variante → Vor-/Nachteile → Platzbedarf → Beispielprojekt → CTA

## Conversion-Elemente (überall)

- Sticky Anruf-Button mobil
- Kontaktformular mit wenigen Feldern: Name, Telefon/E-Mail, Ort, Vorhaben (Neue Treppe / Renovierung / Möbel / Sonstiges), Nachricht, optional Foto-Upload
- Jede Seite endet mit CTA-Block
