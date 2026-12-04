# 04 – SEO-Strategie

Fokus: **Local SEO** im Odenwald / Bergstraße / Darmstadt-Dieburg + Nischen-Keywords rund um handwerkliche Holztreppen.

## Keyword-Cluster (Entwurf – Suchvolumen noch prüfen)

| Cluster | Beispiel-Keywords | Zielseite |
|---|---|---|
| Lokal Marke | Schreinerei Reichelsheim, Schreiner Odenwald, Treppenbauer Odenwald | `/`, `/ueber-uns/` |
| Holztreppe lokal | Holztreppe Odenwald, Treppenbau Darmstadt, Holztreppe Bensheim / Michelstadt / Erbach / Weinheim | `/holztreppen/` |
| Renovierung | Treppe renovieren, Betontreppe mit Holz belegen, Steintreppe verkleiden, Treppe sanieren Altbau | `/treppe-renovieren/` |
| Treppenformen | viertelgewendelte Treppe, halbgewendelte Treppe, Podesttreppe, Wangentreppe eingestemmt | `/holztreppen/treppenformen/` |
| Holzarten | Eichentreppe, Buchentreppe, Eschentreppe, welches Holz für Treppe | `/holztreppen/holzarten/` |
| Geländer | Holzgeländer Treppe, Treppengeländer kindersicher, Galeriegeländer | `/gelaender-handlaeufe/` |
| Dachboden | Dachbodentreppe statt Klappleiter, Raumspartreppe | `/dachbodentreppen/` |
| Möbel | Massivholztisch nach Maß, Vollholzküche Schreiner | `/moebel-kuechen/` |
| Fragen (FAQ) | Was kostet eine Holztreppe, wie lange dauert Treppeneinbau | FAQ-Blöcke (Kosten **ohne Zahlen**: Einflussfaktoren erklären + kostenloses Angebot) |

## Onpage-Regeln

- **Genau eine H1** pro Seite mit Haupt-Keyword (+ Ort, wo sinnvoll)
- **Individueller Title** (≤ 60 Zeichen), Muster: `Holztreppen nach Maß im Odenwald | Schreinerei Demerath & Eitel`
- **Individuelle Meta-Description** (140–155 Zeichen) mit Nutzen + CTA
- Sprechende, kurze URLs ohne Firmen-Ordner (`/schreinerei-eitel/…` entfällt)
- Bilder: WebP/AVIF, `srcset`, Lazy Loading, **beschreibende Dateinamen** (`eichentreppe-zweimal-viertelgewendelt-reichelsheim.webp`) und individuelle Alt-Texte
- Interne Verlinkung: Leistung ↔ Referenzen ↔ Ratgeber
- Breadcrumbs (sichtbar + Schema)
- Core Web Vitals: LCP < 2,5 s → Hero-Bild optimiert & vorgeladen, Fonts selbst gehostet

## Strukturierte Daten (JSON-LD)

- `HomeAndConstructionBusiness` (LocalBusiness) mit NAP, Geo, Öffnungszeiten, `areaServed`, `award`, `founder`, `foundingDate: 1987-05`
- `BreadcrumbList` auf allen Unterseiten
- `FAQPage` für FAQ-Blöcke
- `Service` auf Leistungsseiten
- `CreativeWork`/`ImageObject` für Referenzprojekte (optional)

## Offpage / Local

- [ ] **Google Unternehmensprofil**: existiert mit Bewertungen, aber kein Zugriff → **Inhaberschaft beanspruchen**, dann Kategorie „Treppenbauer“ + „Schreiner“, Name auf „Schreinerei Demerath & Eitel“ angleichen, Zeiten, Fotos, Website-Link, aktiv um Bewertungen bitten
- [ ] NAP-Konsistenz in Verzeichnissen (Handwerkskammer, Gelbe Seiten, Das Örtliche, treppen.de-Profil)
- [ ] Backlink von treppen.de (Treppe des Jahres) auf neue URLs prüfen
- [ ] Bing Places, Apple Business Connect
- [ ] Google Search Console + neue Sitemap einreichen

## Einzugsgebiet (✅ „nach Anfrage“)

Keine feste Ortsliste und keine einzelnen Stadt-Landingpages (die wirken ohne echten Bezug schnell wie Spam). Stattdessen:
- Kommunikation: *„Ansässig in Reichelsheim im Odenwald – wir bauen Treppen in der ganzen Region und auf Anfrage auch darüber hinaus.“*
- Regionaler Bezug über **echte Projektorte** in den Referenzen (Kunde hat zugestimmt), z. B. „Eichentreppe in Michelstadt“
- Schema `areaServed`: Odenwald, Bergstraße, Darmstadt-Dieburg (Regionen, keine Ortsliste)
- Begriffe „Odenwald“ und „Reichelsheim“ in H1/Title der Startseite und Über-uns

## 301-Weiterleitungen

| Alt | Neu |
|---|---|
| `/schreinerei-eitel/` | `/ueber-uns/` |
| `/schreinerei-eitel/ueber-uns/` | `/ueber-uns/` |
| `/schreinerei-eitel/werkstatt/` | `/ueber-uns/#werkstatt` → `/ueber-uns/` |
| `/schreinerei-eitel/arbeitsprozess/` | `/ablauf/` |
| `/treppen/` | `/holztreppen/` |
| `/treppen/uebersicht/` | `/holztreppen/` |
| `/treppen/<projekt>/` | `/referenzen/<projekt>/` (Slug je Projekt definieren) |
| `/leistungen/` | `/holztreppen/treppenformen/` |
| `/moebel-kuechen/` | `/moebel-kuechen/` |
| `/moebel-kuechen/<projekt>/` | `/referenzen/<projekt>/` |
| `/datenschutzerklaerung/` | `/datenschutz/` |

Die genaue Slug-Liste wird beim Anlegen der Referenzen ergänzt.

## Stand Unterseiten & Inhaltstiefe (28.11.2026)

Grundsatz: **eine Seite = ein Suchthema**, nur für Arten, die der Betrieb wirklich baut und zu denen es Referenzen gibt. Keine dünnen Seiten (Ziel: 400–800 Wörter eigener Text, eigene Fotos, eigener Title/H1/Description).

| Seite | Thema / Keywords | eigener Text |
|---|---|---|
| `/holztreppen/` | Übersicht Holztreppen, Treppenformen, Holzarten | ~610 Wörter |
| `/holztreppen/wangentreppe/` | Wangentreppe, eingestemmt, aufgesattelt | ~710 |
| `/holztreppen/gewendelte-treppe/` | gewendelte Treppe, viertel-/halbgewendelt | ~665 |
| `/holztreppen/dachbodentreppe/` | Dachbodentreppe, Klappleiter-Alternative, steile Treppe, Leitertreppe | ~510 |
| `/treppe-renovieren/` | Treppe renovieren, Betontreppe belegen | ~400 |
| `/gelaender-handlaeufe/` | Treppengeländer, Handlauf, kindersicher | ~540 |
| `/moebel-kuechen/` | Massivholzmöbel, Vollholzküche | ~525 |

(gezählt ohne wiederkehrende Bausteine wie Ablauf, Referenzkarten, Abschluss-Sektion)

**Offen / nächste Schritte**
- Weitere Treppenarten (Faltwerk, Spindel, Stahl-Holz, Glasgeländer) nur, wenn der Kunde sie anbietet → offene Fragen
- Referenzseiten: Projektorte ergänzen (Ort in Titel + Text), je ein Absatz Ausgangslage/Lösung
- `/treppe-renovieren/` auf ~500 Wörter ausbauen, sobald Vorher/Nachher-Fotos da sind
- Preise: bewusst keine (Kundenentscheidung); FAQ erklärt Preisfaktoren
- Nach Launch: Search Console auswerten und Seiten gezielt nachschärfen
