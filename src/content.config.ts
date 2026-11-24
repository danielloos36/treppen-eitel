import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Die Schemas spiegeln keystatic.config.ts – Änderungen immer in beiden Dateien.

const optional = z.string().nullish().transform((v) => v || undefined);

const referenzen = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/referenzen' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kategorie: z.enum(['treppe', 'renovierung', 'moebel']),
      kurz: z.string(),
      beschreibung: z.string(),
      ort: optional,
      holzart: optional,
      treppenform: optional,
      gelaender: optional,
      oberflaeche: optional,
      masse: optional,
      montagezeit: optional,
      auszeichnung: optional,
      startseite: z.boolean().default(false),
      reihenfolge: z.number().default(50),
      bilder: z.array(z.object({ bild: image(), alt: z.string() })).min(1),
    }),
});

const startseite = defineCollection({
  loader: glob({ pattern: 'startseite.yaml', base: './src/content/seiten' }),
  schema: z.object({
    heroLabel: z.string(),
    heroTitel: z.string(),
    heroText: z.string(),
    fakten: z.array(z.object({ wert: z.string(), text: z.string().nullish() })),
    ueberUnsText: z.string(),
    bewertungen: z.array(z.object({ sterne: z.number().min(1).max(5).default(5), text: z.string(), name: z.string(), datum: optional })).default([]),
    faq: z.array(z.object({ frage: z.string(), antwort: z.string() })),
  }),
});

const firma = defineCollection({
  loader: glob({ pattern: 'firma.yaml', base: './src/content/seiten' }),
  schema: z.object({
    name: z.string(),
    rechtsform: z.string(),
    claim: z.string(),
    strasse: z.string(),
    plz: z.string(),
    ort: z.string(),
    telefon: z.string(),
    telefonLink: z.string(),
    fax: z.string(),
    email: z.string(),
    zeiten: z.array(z.object({ tage: z.string(), uhrzeit: z.string() })),
    region: z.string(),
    googleBewertungenUrl: optional,
    googleSterne: optional,
    googleAnzahl: z.number().nullish(),
  }),
});

export const collections = { referenzen, startseite, firma };
