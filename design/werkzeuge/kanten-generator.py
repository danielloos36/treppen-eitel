"""Erzeugt src/styles/kanten.css – die unregelmäßigen Baumkanten der Holzabschnitte.

Aufruf (aus dem Projektordner):  python3 design/werkzeuge/kanten-generator.py

Pro Variante entstehen zwei Formen:
  --kante-N   fertig gesägt (oben und unten uneben), als Variable auf :root
  .saegt      für die Säge-Animation: Die Unebenheit der Oberkante erscheint nur links von
              --schnitt (0–101, per JavaScript am Abschnitt gesetzt), rechts davon ist die Kante gerade.
              Diese Formen stehen bewusst direkt in den Regeln und nicht in :root-Variablen:
              Eine Variable, die var(--schnitt) enthält, würde sonst schon auf :root ausgerechnet.
"""
import math
import random
from pathlib import Path

PUNKTE = 120


def kante(seed, n=PUNKTE):
    r = random.Random(seed)
    ph = [r.uniform(0, 6.28) for _ in range(4)]
    beulen = [(r.uniform(0, 1), r.uniform(0.012, 0.035), r.uniform(-0.35, 0.35)) for _ in range(5)]
    pts = []
    for i in range(n + 1):
        x = i / n
        v = (0.5 + 0.22 * math.sin(2 * math.pi * (x * 1.3) + ph[0]) + 0.12 * math.sin(2 * math.pi * (x * 3.7) + ph[1])
             + 0.07 * math.sin(2 * math.pi * (x * 9.1) + ph[2]) + 0.03 * math.sin(2 * math.pi * (x * 23) + ph[3]))
        for c, w, a in beulen:
            v += a * math.exp(-((x - c) / w) ** 2)
        pts.append((x * 100, max(0.0, min(1.0, v))))
    return pts


def zahl(v):
    return str(int(v)) if v in (0, 1) else f"{v:.2f}".rstrip("0").rstrip(".")


def oben(pts, saege=False):
    if not saege:
        return ", ".join(f"{x:.2f}% calc(var(--kante) * {zahl(v)})" for x, v in pts)
    # clamp(0, (schnitt - x) * 4, 1): 0 = noch nicht gesägt (gerade), 1 = gesägt
    return ", ".join(
        f"{x:.2f}% calc(var(--kante) * {zahl(v)} * clamp(0, (var(--schnitt, 101) - {x:.1f}) * 4, 1))" for x, v in pts
    )


def unten(pts):
    return ", ".join(f"{x:.2f}% calc(100% - var(--kante) * {zahl(v)})" for x, v in reversed(pts))


SELEKTOR = {
    1: ".band--ahorn.saegt, .band--dark.saegt",
    2: ".band--ahorn.saegt:nth-of-type(3n+2), .band--dark.saegt:nth-of-type(3n+2)",
    3: ".band--ahorn.saegt:nth-of-type(3n), .band--dark.saegt:nth-of-type(3n)",
}
zeilen, regeln = [], []
for k, seed in enumerate([11, 23, 37], start=1):
    o, u = kante(seed), kante(seed + 100)
    zeilen.append(f"  --kante-{k}: polygon({oben(o)}, {unten(u)});")
    regeln.append(f"{SELEKTOR[k]} {{ clip-path: polygon({oben(o, True)}, {unten(u)}); }}")
fuss = kante(51)
zeilen.append("  /* nur Oberkante, für die Fußzeile */")
zeilen.append(f"  --kante-oben: polygon({oben(fuss)}, 100% 100%, 0% 100%);")
regeln.append(f"footer.site-foot.saegt {{ clip-path: polygon({oben(fuss, True)}, 100% 100%, 0% 100%); }}")

css = f"""/* Baumkanten: unregelmäßige Ober- und Unterkante der Holzabschnitte.
   GENERIERT von design/werkzeuge/kanten-generator.py – nicht von Hand bearbeiten.
   {PUNKTE + 1} Stützpunkte je Kante, 3 Varianten + Oberkante für die Fußzeile.
   Werte = Anteil von --kante (Höhe der Unebenheit). */
:root {{
{chr(10).join(zeilen)}
}}

/* Säge-Animation (siehe src/scripts/werkstatt.ts) */
{chr(10).join(regeln)}
"""
ziel = Path(__file__).resolve().parents[2] / "src/styles/kanten.css"
ziel.write_text(css)
print(f"{ziel} geschrieben ({len(css)} Zeichen)")
