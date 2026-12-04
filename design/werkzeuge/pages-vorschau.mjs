// Bereitet den fertigen Build (dist/) für die Kunden-Vorschau auf GitHub Pages vor.
// Aufruf: node design/werkzeuge/pages-vorschau.mjs dist /treppen-eitel
//
// GitHub Pages liefert die Seite unter einem Unterordner aus (https://<nutzer>.github.io/treppen-eitel/).
// Die Website selbst nutzt absolute Pfade („/holztreppen/“, „/_astro/…“), die auf treppen-eitel.de
// richtig sind. Statt den Quellcode umzubauen, setzt dieses Skript nur in der Vorschau den
// Unterordner vor alle internen Pfade und sperrt die Vorschau für Suchmaschinen.
// Die echte Website (normaler Build) bleibt davon unberührt.

import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dir = 'dist', basisRoh = '/treppen-eitel'] = process.argv.slice(2);
const basis = '/' + basisRoh.replace(/^\/+|\/+$/g, '');
const ohneBasis = `(?!/|${basis.slice(1)}/)`; // nicht bei „//“ (externe Adressen) und nicht doppelt

const dateien = [];
(function sammeln(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) sammeln(p);
    else if (['.html', '.css'].includes(extname(p))) dateien.push(p);
  }
})(dir);

// CSS: url(/…) – auch in <style>-Blöcken und style-Attributen der HTML-Seiten
// und image-set("/…" 1x, …): der CSS-Optimierer schreibt url('/…') darin zu einem reinen String um
const cssUrls = (s) => s
  .replace(new RegExp(`url\\((['"]?)/${ohneBasis}`, 'g'), `url($1${basis}/`)
  .replace(/image-set\(([^;}]*)/g, (m) => m.replace(new RegExp(`(["'])/${ohneBasis}(?=[\\w.@-])`, 'g'), `$1${basis}/`));

let geaendert = 0;
for (const datei of dateien) {
  let s = readFileSync(datei, 'utf8');
  const vorher = s;
  s = cssUrls(s);
  if (datei.endsWith('.html')) {
    // href, src, action, poster: Pfade, die mit „/“ beginnen
    s = s.replace(new RegExp(`(\\s(?:href|src|action|poster)=["'])/${ohneBasis}`, 'g'), `$1${basis}/`);
    // srcset: jeder Eintrag einzeln
    s = s.replace(/(\ssrcset=["'])([^"']*)/g, (_, a, wert) =>
      a + wert.replace(new RegExp(`(^|,\\s*)/${ohneBasis}`, 'g'), `$1${basis}/`));
    // Weiterleitungsseiten der alten WordPress-Adressen: <meta http-equiv="refresh" content="0;url=/…">
    s = s.replace(new RegExp(`(content=["']\\d+;\\s*url=)/${ohneBasis}`, 'gi'), `$1${basis}/`);
    // Vorschau nicht in Suchmaschinen
    if (!/name="robots"/.test(s)) s = s.replace(/<head>/i, '<head><meta name="robots" content="noindex, nofollow">');
    else s = s.replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, nofollow"');
  }
  if (s !== vorher) { writeFileSync(datei, s); geaendert++; }
}

writeFileSync(join(dir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
// GitHub Pages soll Ordner mit Unterstrich (_astro) nicht ignorieren
writeFileSync(join(dir, '.nojekyll'), '');

console.log(`Vorschau vorbereitet: ${geaendert} von ${dateien.length} Dateien angepasst, Basis ${basis}, noindex gesetzt.`);
