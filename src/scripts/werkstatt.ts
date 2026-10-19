// Werkstatt-Animationen: Säge, Grundrisse, Maßlinien. Styles in src/styles/animationen.css.
// Läuft nur, wenn <html> die Klasse js-anim hat (gesetzt im <head>, nicht bei „Bewegung reduzieren“).

declare global {
  interface Window { __werkstattAnim?: boolean }
}

const root = document.documentElement;

if (root.classList.contains('js-anim')) {
  window.__werkstattAnim = true;
  startSaegen();
  startSichtbarkeit();
  ersterBesuchSchnitt();
}

/* ---------- Sägeblatt ---------- */

const SAEGEBLATT = (() => {
  // Strichzeichnung im Stil des Logos: Zahnkranz, Dehnungsschlitze, Flansch, Bohrung
  const zaehne = 28;
  const pts: string[] = [];
  for (let i = 0; i < zaehne; i++) {
    const a = (i / zaehne) * Math.PI * 2;
    const b = ((i + 0.62) / zaehne) * Math.PI * 2;
    pts.push(`${(Math.cos(a) * 40).toFixed(2)},${(Math.sin(a) * 40).toFixed(2)}`);
    pts.push(`${(Math.cos(b) * 47).toFixed(2)},${(Math.sin(b) * 47).toFixed(2)}`);
  }
  const schlitze = [0, 1, 2, 3]
    .map((i) => {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const p = (r: number, d = 0) => `${(Math.cos(a + d) * r).toFixed(2)} ${(Math.sin(a + d) * r).toFixed(2)}`;
      return `M${p(38)} L${p(30)} Q${p(27, 0.08)} ${p(26, 0.22)}`;
    })
    .join(' ');
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">
    <polygon points="${pts.join(' ')}" fill="#F6F1E9" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${schlitze}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <circle r="15" fill="#E9DDCB" stroke="currentColor" stroke-width="1.8"/>
    <circle r="5" fill="#2B2826"/>
    <path d="M-9 0h4M5 0h4M0 -9v4M0 5v4" stroke="currentColor" stroke-width="1.4"/>
  </svg>`;
})();

interface Schnitt {
  /** Seitenkoordinate (px) der Schnittlinie */
  y: number;
  /** Breite der Schnittstrecke (px), beginnt bei x = 0 */
  breite: number;
  groesse: number;
  dauer: number;
  /** Fortschritt in Prozent der Strecke (0–101) */
  fortschritt: (prozent: number) => void;
  spaeneFarben: string[];
  fertig?: () => void;
}

function saege({ y, breite, groesse, dauer, fortschritt, spaeneFarben, fertig }: Schnitt) {
  const blatt = document.createElement('div');
  blatt.className = 'saegeblatt';
  blatt.style.cssText = `width:${groesse}px;height:${groesse}px;left:0;top:${y - groesse / 2}px;`;
  blatt.innerHTML = SAEGEBLATT;
  document.body.appendChild(blatt);

  const start = performance.now();
  let letzterSpan = 0;
  const weg = breite + groesse * 2;

  const schritt = (jetzt: number) => {
    const t = Math.min(1, (jetzt - start) / dauer);
    // sanft anlaufen und auslaufen, dazwischen gleichmäßig
    const p = t < 0.12 ? (t / 0.12) ** 2 * 0.06 : t > 0.88 ? 1 - ((1 - t) / 0.12) ** 2 * 0.06 : 0.06 + ((t - 0.12) / 0.76) * 0.88;
    const mitte = -groesse + p * weg;
    blatt.style.transform = `translateX(${mitte - groesse / 2}px)`;
    fortschritt(Math.max(0, Math.min(101, (mitte / breite) * 101)));

    if (jetzt - letzterSpan > 28 && mitte > 0 && mitte < breite) {
      letzterSpan = jetzt;
      for (let i = 0; i < 2; i++) spanFliegt(mitte, y, groesse, spaeneFarben);
    }
    if (t < 1) requestAnimationFrame(schritt);
    else {
      fortschritt(101);
      blatt.remove();
      fertig?.();
    }
  };
  requestAnimationFrame(schritt);
}

function spanFliegt(x: number, y: number, groesse: number, farben: string[]) {
  const s = document.createElement('div');
  s.className = 'span';
  const zufall = (a: number, b: number) => a + Math.random() * (b - a);
  // Späne fliegen nach hinten-unten aus dem Blatt (Blatt dreht im Uhrzeigersinn)
  s.style.cssText = [
    `left:${x - groesse * 0.15}px`,
    `top:${y + zufall(-2, 4)}px`,
    `--dx:${zufall(-70, -10).toFixed(0)}px`,
    `--dy:${zufall(18, 70).toFixed(0)}px`,
    `--dreh:${zufall(-200, 200).toFixed(0)}deg`,
    `--w:${zufall(2, 6).toFixed(1)}px`,
    `--dauer:${zufall(500, 900).toFixed(0)}ms`,
    `--farbe:${farben[Math.floor(Math.random() * farben.length)]}`,
  ].join(';');
  s.addEventListener('animationend', () => s.remove());
  document.body.appendChild(s);
}

/* ---------- 1. Holzabschnitte werden beim Scrollen gesägt ---------- */

function startSaegen() {
  const bretter = [...document.querySelectorAll<HTMLElement>('.band--ahorn, .band--dark, footer.site-foot')];
  const ausloeser = () => window.innerHeight * 0.78;

  const offen = bretter.filter((b) => b.getBoundingClientRect().top > ausloeser());
  // Bretter, die beim Laden schon sichtbar sind, bleiben fertig gesägt
  offen.forEach((b) => {
    b.style.setProperty('--schnitt', '0');
    b.classList.add('saegt');
  });

  const io = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        const brett = e.target as HTMLElement;
        io.unobserve(brett);
        const dunkel = brett.matches('.band--dark, .site-foot');
        const rect = brett.getBoundingClientRect();
        const kante = parseFloat(getComputedStyle(brett).getPropertyValue('--kante')) || 16;
        const klein = window.innerWidth < 700;
        saege({
          y: rect.top + window.scrollY + kante * 0.5,
          breite: rect.width,
          groesse: klein ? 46 : 64,
          dauer: klein ? 1000 : 1300,
          spaeneFarben: dunkel ? ['#C9A27A', '#B98A5E', '#E2CFB2'] : ['#B98A5E', '#D9C3A3', '#C9A27A'],
          fortschritt: (p) => brett.style.setProperty('--schnitt', p.toFixed(1)),
          fertig: () => {
            brett.classList.remove('saegt');
            brett.style.removeProperty('--schnitt');
          },
        });
      }
    },
    { rootMargin: '0px 0px -22% 0px' },
  );
  offen.forEach((b) => io.observe(b));
}

/* ---------- 3. Erster Besuch: Schnitt unter dem Header ---------- */

function ersterBesuchSchnitt() {
  const KEY = 'te-erster-schnitt';
  try {
    if (localStorage.getItem(KEY)) return;
    localStorage.setItem(KEY, '1');
  } catch {
    return; // ohne Speicher lieber gar nicht, sonst liefe es bei jedem Seitenaufruf
  }
  const linie = document.querySelector<HTMLElement>('.site-head .mainbar');
  if (!linie) return;
  linie.style.setProperty('--schnitt', '0');
  linie.classList.add('saegt');
  const rect = linie.getBoundingClientRect();
  setTimeout(() => {
    saege({
      y: rect.bottom + window.scrollY,
      breite: window.innerWidth,
      groesse: window.innerWidth < 700 ? 34 : 42,
      dauer: 1100,
      spaeneFarben: ['#B98A5E', '#D9C3A3'],
      fortschritt: (p) => {
        // Linie liegt im .wrap – Fortschritt auf dessen Breite umrechnen
        const imWrap = ((p / 101) * window.innerWidth - rect.left) / rect.width;
        linie.style.setProperty('--schnitt', Math.max(0, Math.min(101, imWrap * 101)).toFixed(1));
      },
      fertig: () => linie.classList.remove('saegt'),
    });
  }, 350);
}

/* ---------- 2 + 5a. Grundrisse zeichnen, Maßlinien ausziehen ---------- */

function startSichtbarkeit() {
  const ziele = [...document.querySelectorAll<HTMLElement | SVGElement>('.grundriss, .mass')];
  document.querySelectorAll<SVGElement>('.grundriss').forEach((g, i) => g.style.setProperty('--versatz', `${(i % 4) * 180}ms`));
  const io = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('ist-sichtbar');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  ziele.forEach((z) => io.observe(z));
}

export {};
