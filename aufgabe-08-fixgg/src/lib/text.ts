// Textwerkzeuge: Normalisierung für die Suche und deutsche Zahlenformate.

export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** Nur Buchstaben und Ziffern: „VAN 1067“, „van-1067“ und „van1067“ werden gleich. */
export const compact = (s: string) => norm(s).replace(/[^a-z0-9]/g, '');

export const tokens = (s: string) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);

const STOP = new Set(
  'der die das den dem des ein eine einen einem einer und oder mit bei beim im in am an auf aus zu zum zur von vom fuer ist sind war wird werden mein meine meinen meinem meiner mir mich ich du dein deine es er sie wir ihr was wie wo warum wieso obwohl aber auch noch schon immer wenn dann dass so sehr gar kein keine nicht nichts mal habe hab hat hast kann geht the a to of is my and or on for with'.split(' '),
);

export const queryTokens = (s: string) => tokens(s).filter((t) => !STOP.has(t));

/** Editierdistanz (mit Vertauschung), bricht ab, sobald sie größer als max wird. */
export function dist(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length];
}

const nf = new Intl.NumberFormat('de-DE');
export const num = (n: number) => nf.format(Math.round(n));
export const rating1 = (r: number) => (Math.round(r * 10) / 10).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const plural = (n: number, one: string, many: string) => `${num(n)} ${n === 1 ? one : many}`;

/** Restliche Tage im laufenden Monat und Monatsname für die Bestenliste. */
export function monthInfo(now = new Date()) {
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const daysLeft = end.getDate() - now.getDate();
  const name = now.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
  return { daysLeft, name };
}
