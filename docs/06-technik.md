# 06 – Technik

## Anforderungen (✅ geklärt)

- Kunde soll **Texte pflegen** und **neue Referenzprojekte anlegen** können (mit Fotos, Steckbrief-Feldern)
- Sehr schnell, SEO-stark, DSGVO-sauber
- Hosting/Domain: ⬜ User klärt den aktuellen Anbieter

## Empfehlung: Astro + Keystatic (Git-basiertes CMS)

- **Astro**: statische Seite, kaum JavaScript → top Ladezeiten & SEO; eingebaute Bildoptimierung (WebP/AVIF, `srcset`)
- **Keystatic**: Bearbeitungsoberfläche unter `/keystatic` mit Formularen statt Code
  - Referenzprojekt = Formular mit festen Feldern (Titel, Ort, Holzart, Treppenform, Geländerfüllung, Oberfläche, Montagezeit, Beschreibung, Bilder) → Kunde kann nichts „kaputt-layouten“
  - Seitentexte als bearbeitbare Abschnitte
  - Inhalte werden als Dateien im Git-Repo gespeichert → Versionierung & Backup gratis
  - Login für den Kunden über **Keystatic Cloud** (kein GitHub-Wissen nötig)
- Jede Änderung löst automatisch einen neuen Build aus (1–2 Minuten bis live)

**Warum nicht WordPress?** Kennt der Kunde zwar, aber: Plugin-Pflege, Sicherheitsupdates, langsamer, und der Neuaufbau „from scratch“ würde schnell wieder im Theme-Baukasten enden.

**Alternativen**, falls Keystatic nicht passt: Decap CMS / Sveltia CMS (ebenfalls Git-basiert) oder ein Headless-CMS wie Storyblok (komfortabler, aber kostenpflichtig ab mehreren Nutzern).

## Hosting

| Option | Bewertung |
|---|---|
| **Netlify** oder **Cloudflare Pages** | Empfohlen: automatische Builds, HTTPS, Formular-Handling (Netlify Forms), kostenloser Tarif reicht |
| Bestehender Webspace | Möglich (statische Dateien hochladen), aber Builds/CMS-Workflow umständlicher |

Domain kann beim jetzigen Anbieter bleiben, nur DNS wird umgestellt.

## Kontaktformular

Netlify Forms (bei Netlify-Hosting) oder Formspree; Spam-Schutz per Honeypot. Optional Foto-Upload („Foto Ihrer jetzigen Treppe“).

## Styling

Plain CSS mit Custom Properties (Tokens aus [05-brand-ci.md](05-brand-ci.md)), kein Framework.

## Rechtliches / Technik-Pflicht

- Impressum & Datenschutz übernehmen und aktualisieren (neuer Hoster, Formular, ggf. Keystatic)
- Fonts lokal, **keine externen Embeds** ohne Einwilligung:
  - Google-Bewertungen als statische Zitate, nicht als Widget
  - Google Maps → statische Karte + Link „Route planen“
- Kein Cookie-Banner nötig ohne Tracking / mit cookielosem Analytics (z. B. Plausible)
- HTTPS, `robots.txt`, `sitemap.xml`, 301-Redirects (siehe [04-seo-strategie.md](04-seo-strategie.md))

## Status
- ✅ Astro + Keystatic bestätigt und umgesetzt (16.10.2026): Astro 7.4, Keystatic 0.6 / @keystatic/astro 6
- ✅ Keystatic läuft lokal (`npm run dev` → /keystatic, Speicher: lokale Dateien)
- ⬜ Hosting-Entscheidung nach Klärung des aktuellen Anbieters

## Umsetzungshinweise
- Keystatic wird in `astro.config.mjs` **nur im Dev-Modus** eingebunden, weil seine Routen einen Server brauchen. Der Build ist rein statisch.
  Für die Online-Bearbeitung durch den Kunden: Hosting-Adapter (z. B. `@astrojs/netlify`) ergänzen, Keystatic immer einbinden und `storage` auf `cloud` oder `github` umstellen.
- `trailingSlash: 'ignore'` ist Pflicht – mit `'always'` findet Keystatic seine eigenen Routen nicht. Die Seiten werden trotzdem als `/pfad/` ausgeliefert (`build.format: 'directory'`), Canonicals und Sitemap nutzen den Schrägstrich.
- Inhaltsmodell doppelt: `keystatic.config.ts` (Formulare) und `src/content.config.ts` (Validierung beim Build) müssen zusammenpassen.
- Bilder: Keystatic speichert unter `src/assets/referenzen/<slug>/`, in der YAML als `../../assets/referenzen/<slug>/<datei>` – so findet Astro sie relativ und optimiert sie (WebP, `srcset`).
- Weiterleitungen über Astro `redirects` erzeugen statisch Meta-Refresh-Seiten mit Canonical; mit Hosting-Adapter werden daraus echte 301.
- Kontaktformular: Markup für Netlify Forms (`data-netlify`, Honeypot, Datei-Upload, Danke-Seite `/kontakt/danke/`).
