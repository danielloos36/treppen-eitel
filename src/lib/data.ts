import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Referenz = CollectionEntry<'referenzen'>;

export const KATEGORIEN = {
  treppe: 'Neue Treppe',
  renovierung: 'Renovierung',
  moebel: 'Möbel & Küche',
} as const;

export async function getFirma() {
  const entry = await getEntry('firma', 'firma');
  if (!entry) throw new Error('src/content/seiten/firma.yaml fehlt');
  return entry.data;
}

export async function getStartseite() {
  const entry = await getEntry('startseite', 'startseite');
  if (!entry) throw new Error('src/content/seiten/startseite.yaml fehlt');
  return entry.data;
}

export async function getReferenzen(filter?: (r: Referenz) => boolean) {
  const alle = await getCollection('referenzen', filter);
  return alle.sort((a, b) => a.data.reihenfolge - b.data.reihenfolge || a.data.titel.localeCompare(b.data.titel, 'de'));
}

/** Kurze Merkmale für Karten (nur Holzart, damit die Schlagworte einzeilig bleiben) */
export function merkmale(r: Referenz) {
  return [r.data.holzart].filter(Boolean) as string[];
}

export function absaetze(text: string) {
  return text.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
}
