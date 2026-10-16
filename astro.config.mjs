// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

// Keystatic (Bearbeitungsoberfläche unter /keystatic) braucht Server-Routen.
// Solange kein Hosting-Adapter feststeht, läuft es nur lokal mit `npm run dev`;
// der Build bleibt eine rein statische Seite.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://www.treppen-eitel.de',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    react(),
    sitemap({ filter: (page) => !/\/(keystatic|kontakt\/danke|datenschutz)\//.test(page) }),
    ...(isDev ? [keystatic()] : []),
  ],
  // 301-Weiterleitungen der alten WordPress-Adressen (siehe docs/04-seo-strategie.md)
  redirects: {
    '/schreinerei-eitel/': '/ueber-uns/',
    '/schreinerei-eitel/ueber-uns/': '/ueber-uns/',
    '/schreinerei-eitel/werkstatt/': '/ueber-uns/',
    '/schreinerei-eitel/arbeitsprozess/': '/ueber-uns/',
    '/treppen/': '/holztreppen/',
    '/treppen/uebersicht/': '/holztreppen/',
    '/leistungen/': '/holztreppen/',
    '/moebel-kuechen/kuechen/': '/referenzen/vollholzkueche-erle/',
    '/moebel-kuechen/runder-tisch-in-erle/': '/referenzen/runder-tisch-erle/',
    '/moebel-kuechen/ausziehtisch-in-ahorn/': '/referenzen/ausziehtisch-ahorn/',
    '/moebel-kuechen/vollholztisch-in-kirschbaum/': '/referenzen/tisch-kirschbaum/',
    '/treppen/historische-treppe/': '/referenzen/historische-treppe-eiche/',
    '/treppen/steintreppe-mit-holzgelaender/': '/referenzen/steintreppe-mit-holzgelaender/',
    '/treppen/eingestemmte-wangentreppe-im-stil-der-gruenderzeit/': '/referenzen/wangentreppe-gruenderzeit/',
    '/treppen/laerchenholz-treppe/': '/referenzen/laerchenholz-treppe-art-deco/',
    '/treppen/offene-wohnraum-gestaltung-mit-eschenholztreppe/': '/referenzen/eschentreppe-offener-wohnraum/',
    '/treppen/rustikale-ahorntreppe-mit-gelaendergalerie/': '/referenzen/ahorntreppe-mit-galerie/',
    '/treppen/offenes-treppenhaus-mit-gebogenen-aussenwaenden/': '/referenzen/buchentreppe-gebogenes-treppenhaus/',
    '/treppen/gewendelte-treppe-in-esche-vollholz/': '/referenzen/gewendelte-eschentreppe/',
    '/treppen/gerade-steile-treppe-in-buche-zum-ausgebauten-dachboden/': '/referenzen/steile-buchentreppe-dachboden/',
    '/treppen/leitertreppe-in-fichte/': '/referenzen/leitertreppe-fichte/',
    '/treppen/belegte-betontreppe-mit-wendelung/': '/referenzen/betontreppe-mit-eiche-belegt/',
    '/treppen/zweimal-viertelgewendelte-treppe-frei-im-raum/': '/referenzen/buchentreppe-frei-im-raum/',
    '/datenschutzerklaerung/': '/datenschutz/',
  },
});
