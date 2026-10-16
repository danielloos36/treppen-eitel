# treppen-eitel.de – Relaunch

Neue Website der Schreinerei Demerath & Eitel KG, Reichelsheim (Odenwald).
Gebaut mit [Astro](https://astro.build) (statische Seite) und [Keystatic](https://keystatic.com) (Bearbeitungsoberfläche).

- Fortschritt: [ROADMAP.md](ROADMAP.md)
- Konzept & Entscheidungen: [docs/](docs/)
- Freigegebene Styleprobe: [design/styleprobe/](design/styleprobe/)

## Befehle

| Befehl | Was passiert |
|---|---|
| `npm install` | Abhängigkeiten installieren (einmalig) |
| `npm run dev` | Entwicklungsserver auf http://127.0.0.1:4321 – Bearbeitung unter **http://127.0.0.1:4321/keystatic** |
| `npm run build` | Fertige statische Seite nach `dist/` bauen |
| `npm run preview` | Gebaute Seite lokal ansehen |

## Wo liegt was?

| Pfad | Inhalt |
|---|---|
| `src/content/referenzen/*.yaml` | Referenzprojekte (über Keystatic bearbeitbar) |
| `src/content/seiten/startseite.yaml` | Texte der Startseite, Vertrauensleiste, FAQ, Google-Bewertungen |
| `src/content/seiten/firma.yaml` | Firmendaten, Telefon, Erreichbarkeit |
| `src/assets/referenzen/<projekt>/` | Fotos je Projekt (werden beim Build automatisch optimiert) |
| `src/pages/` | Seiten (Leistungsseiten, Über uns, Kontakt, Impressum …) |
| `src/components/` | Bausteine (Header, Footer, Referenzkarte, FAQ, Formular …) |
| `src/styles/global.css` | Farben, Schriften, Grundstile – siehe docs/05-brand-ci.md |
| `keystatic.config.ts` + `src/content.config.ts` | Inhaltsmodell – **bei Änderungen immer beide anpassen** |
| `astro.config.mjs` | Weiterleitungen der alten Adressen, Sitemap |
