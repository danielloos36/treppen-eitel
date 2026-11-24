import { config, fields, collection, singleton } from '@keystatic/core';

const kurzerText = (label: string, description?: string) =>
  fields.text({ label, description });

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Schreinerei Demerath & Eitel' },
    navigation: {
      Inhalte: ['referenzen'],
      Seiten: ['startseite', 'firma'],
    },
  },

  collections: {
    referenzen: collection({
      label: 'Referenzen (Projekte)',
      slugField: 'titel',
      path: 'src/content/referenzen/*',
      format: { data: 'yaml' },
      columns: ['titel', 'kategorie'],
      schema: {
        titel: fields.slug({
          name: { label: 'Titel', description: 'z. B. „Eichentreppe mit Galerie“' },
          slug: { label: 'Adresse (URL)', description: 'Wird automatisch erzeugt. Nach der Veröffentlichung nicht mehr ändern.' },
        }),
        kategorie: fields.select({
          label: 'Kategorie',
          options: [
            { label: 'Neue Treppe', value: 'treppe' },
            { label: 'Renovierung', value: 'renovierung' },
            { label: 'Möbel & Küche', value: 'moebel' },
          ],
          defaultValue: 'treppe',
        }),
        kurz: fields.text({
          label: 'Kurzbeschreibung',
          description: 'Ein Satz für die Übersicht und Google (max. ca. 150 Zeichen).',
          validation: { length: { min: 20, max: 170 } },
        }),
        beschreibung: fields.text({
          label: 'Beschreibung',
          multiline: true,
          description: 'Absätze durch eine Leerzeile trennen.',
        }),
        ort: kurzerText('Ort', 'Nur der Ort, keine Adresse. Leer lassen, wenn unbekannt.'),
        holzart: kurzerText('Holzart'),
        treppenform: kurzerText('Treppenform / Wendelung', 'Bei Möbeln leer lassen.'),
        gelaender: kurzerText('Geländerfüllung'),
        oberflaeche: kurzerText('Oberfläche'),
        masse: kurzerText('Maße', 'Nur bei Möbeln, z. B. „1600 × 800 mm“.'),
        montagezeit: kurzerText('Montagezeit'),
        auszeichnung: kurzerText('Auszeichnung', 'z. B. „Treppe des Jahres 2020 · Renovation“'),
        startseite: fields.checkbox({ label: 'Auf der Startseite zeigen', defaultValue: false }),
        reihenfolge: fields.integer({ label: 'Reihenfolge', description: 'Kleinere Zahl = weiter vorne.', defaultValue: 50 }),
        bilder: fields.array(
          fields.object({
            bild: fields.image({
              label: 'Foto',
              directory: 'src/assets/referenzen',
              publicPath: '../../assets/referenzen/',
              validation: { isRequired: true },
            }),
            alt: fields.text({
              label: 'Bildbeschreibung',
              description: 'Was ist zu sehen? Wichtig für Google und Barrierefreiheit.',
              validation: { length: { min: 5 } },
            }),
          }),
          {
            label: 'Fotos',
            description: 'Das erste Foto ist das Titelbild.',
            itemLabel: (props) => props.fields.alt.value || 'Foto',
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),
  },

  singletons: {
    startseite: singleton({
      label: 'Startseite',
      path: 'src/content/seiten/startseite',
      format: { data: 'yaml' },
      schema: {
        heroLabel: fields.text({ label: 'Zeile über der Überschrift' }),
        heroTitel: fields.text({ label: 'Hauptüberschrift (H1)' }),
        heroText: fields.text({ label: 'Einleitung', multiline: true }),
        fakten: fields.array(
          fields.object({
            wert: fields.text({
              label: 'Text der Plakette',
              description: 'Kurz und allein verständlich, z. B. „Meisterbetrieb seit 1987“ (max. ca. 30 Zeichen).',
              validation: { length: { min: 3, max: 40 } },
            }),
            text: fields.text({ label: 'Erklärung (optional)', description: 'Wird im Banner nicht angezeigt; nur als Notiz.' }),
          }),
          { label: 'Kennzahlen im Banner', itemLabel: (p) => p.fields.wert.value, validation: { length: { max: 5 } } },
        ),
        ueberUnsText: fields.text({ label: 'Über uns (Kurztext)', multiline: true }),
        bewertungen: fields.array(
          fields.object({
            sterne: fields.integer({ label: 'Sterne', defaultValue: 5, validation: { min: 1, max: 5 } }),
            text: fields.text({ label: 'Bewertungstext', multiline: true }),
            name: fields.text({ label: 'Name', description: 'Vorname und erster Buchstabe, z. B. „Anna M.“' }),
            datum: fields.text({ label: 'Monat/Jahr (optional)', description: 'Nur wenn bekannt, z. B. „März 2025“. Googles „vor 2 Jahren“ besser weglassen, das veraltet.' }),
          }),
          {
            label: 'Google-Bewertungen',
            description: 'Echte Bewertungen von Google übernehmen. Der Bereich erscheint erst, wenn mindestens eine eingetragen ist.',
            itemLabel: (p) => p.fields.name.value || 'Bewertung',
          },
        ),
        faq: fields.array(
          fields.object({
            frage: fields.text({ label: 'Frage' }),
            antwort: fields.text({ label: 'Antwort', multiline: true }),
          }),
          { label: 'Häufige Fragen', itemLabel: (p) => p.fields.frage.value },
        ),
      },
    }),

    firma: singleton({
      label: 'Firmendaten & Kontakt',
      path: 'src/content/seiten/firma',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Name', defaultValue: 'Schreinerei Demerath & Eitel' }),
        rechtsform: fields.text({ label: 'Name mit Rechtsform', defaultValue: 'Schreinerei Demerath & Eitel KG' }),
        claim: fields.text({ label: 'Zusatz unter dem Namen' }),
        strasse: fields.text({ label: 'Straße' }),
        plz: fields.text({ label: 'PLZ' }),
        ort: fields.text({ label: 'Ort' }),
        telefon: fields.text({ label: 'Telefon (Anzeige)', description: 'z. B. 06164 500690' }),
        telefonLink: fields.text({ label: 'Telefon international', description: 'z. B. +496164500690' }),
        fax: fields.text({ label: 'Fax' }),
        email: fields.text({ label: 'E-Mail' }),
        zeiten: fields.array(
          fields.object({
            tage: fields.text({ label: 'Tage', description: 'z. B. „Mo–Do“' }),
            uhrzeit: fields.text({ label: 'Uhrzeit', description: 'z. B. „7:30–16:30“' }),
          }),
          { label: 'Erreichbarkeit', itemLabel: (p) => `${p.fields.tage.value} ${p.fields.uhrzeit.value}` },
        ),
        region: fields.text({ label: 'Einzugsgebiet (Text)', multiline: true }),
        googleBewertungenUrl: fields.url({ label: 'Link zum Google-Profil (Bewertungen)', description: 'Ziel beim Klick auf Siegel und Bewertungen.' }),
        googleSterne: fields.text({
          label: 'Google-Gesamtwertung',
          description: 'Wie bei Google angezeigt, z. B. „4,9“. Leer lassen = kein Siegel im Banner.',
        }),
        googleAnzahl: fields.integer({ label: 'Anzahl Google-Bewertungen', description: 'z. B. 27' }),
      },
    }),
  },
});
