// Stichwort- und Fehlercode-Suche, Filter, Sortierung und Facetten-Zähler.
import { PROBLEMS, dateNum, type Problem } from '../data/problems';
import { solutionsFor, type Solution } from '../data/solutions';
import { gameById, typeById, type Format } from '../data/meta';
import { compact, dist, queryTokens, tokens } from './text';

export interface Stats {
  rating: number;
  ratings: number;
  helped: number;
  success: number;
}
export type StatsFn = (s: Solution) => Stats;

export interface Filters {
  games: string[];
  types: string[];
  platforms: string[];
  formats: Format[];
  minRating: number;
}
export const EMPTY_FILTERS: Filters = { games: [], types: [], platforms: [], formats: [], minRating: 0 };
export const filterCount = (f: Filters) => f.games.length + f.types.length + f.platforms.length + f.formats.length + (f.minRating ? 1 : 0);

export type SortKey = 'relevanz' | 'bewertung' | 'hilfen' | 'neu';
export const SORTS: { id: SortKey; name: string }[] = [
  { id: 'relevanz', name: 'Relevanz' },
  { id: 'bewertung', name: 'Beste Bewertung' },
  { id: 'hilfen', name: 'Meist genutzt' },
  { id: 'neu', name: 'Zuletzt aktualisiert' },
];

export interface Hit {
  p: Problem;
  score: number;
}

interface Field {
  w: number;
  toks: string[];
  compact: string;
}
interface Indexed {
  p: Problem;
  code: string;
  fields: Field[];
}

const field = (w: number, s: string): Field => ({ w, toks: tokens(s), compact: compact(s) });

const INDEX: Indexed[] = PROBLEMS.map((p) => {
  const g = gameById(p.gameId);
  return {
    p,
    code: compact(p.code),
    fields: [
      field(10, p.code),
      field(5, p.title),
      field(6, `${g?.name ?? ''} ${(g?.aliases ?? []).join(' ')}`),
      field(4, p.keywords.join(' ')),
      field(3, p.message ?? ''),
      field(3, typeById(p.typeId)?.name ?? ''),
      field(1.5, [p.summary, p.cause, ...p.symptoms].join(' ')),
      field(1, solutionsFor(p.id).map((s) => s.title).join(' ')),
    ],
  };
});

function tokenScore(q: string, f: Field): number {
  let best = 0;
  for (const t of f.toks) {
    let s = 0;
    if (t === q) s = 1;
    else if (q.length >= 2 && t.startsWith(q)) s = 0.85;
    else if (q.length >= 4 && t.includes(q)) s = 0.6;
    else if (q.length >= 4) {
      const max = q.length >= 7 ? 2 : 1;
      if (dist(q, t, max) <= max) s = 0.55;
    }
    if (s > best) best = s;
    if (best === 1) break;
  }
  if (best < 0.6 && q.length >= 4 && f.compact.includes(q)) best = 0.6;
  return best * f.w;
}

function score(ix: Indexed, qt: string[], qc: string): number {
  let total = 0;
  let matched = 0;
  for (const q of qt) {
    let best = 0;
    for (const f of ix.fields) best = Math.max(best, tokenScore(q, f));
    if (best > 0) {
      matched++;
      total += best;
    }
  }
  let bonus = 0;
  if (ix.code && qc.length >= 3) {
    if (ix.code === qc) bonus = 120;
    else if (ix.code.length >= 3 && qc.includes(ix.code)) bonus = 80;
    else if (/\d/.test(qc) && ix.code.includes(qc)) bonus = 60;
  }
  if (!qt.length) return bonus;
  const cov = matched / qt.length;
  return total * cov * cov + bonus;
}

/** Rangliste aller passenden Probleme. Leere Suche = alle Probleme nach Aufrufen. */
export function searchProblems(query: string): Hit[] {
  const qt = queryTokens(query);
  const qc = compact(query);
  if (!qt.length && qc.length < 3) {
    return [...PROBLEMS].sort((a, b) => b.views - a.views).map((p) => ({ p, score: 0 }));
  }
  const hits = INDEX.map((ix) => ({ p: ix.p, score: score(ix, qt, qc) })).filter((h) => h.score > 0);
  const top = Math.max(0, ...hits.map((h) => h.score));
  return hits
    .filter((h) => h.score >= Math.max(1.5, top * 0.18))
    .sort((a, b) => b.score - a.score || b.p.views - a.p.views);
}

/** Vorschläge für das Suchfeld (Autovervollständigung). */
export function suggest(query: string, n = 5): Problem[] {
  if (compact(query).length < 2) return [];
  return searchProblems(query).slice(0, n).map((h) => h.p);
}

export function bestSolution(p: Problem, stats: StatsFn, formats: Format[] = []): Solution | undefined {
  const list = solutionsFor(p.id).filter((s) => !formats.length || formats.includes(s.format));
  let best: Solution | undefined;
  for (const s of list) {
    if (!best) best = s;
    else {
      const a = stats(s);
      const b = stats(best);
      if (a.rating > b.rating || (a.rating === b.rating && a.ratings > b.ratings)) best = s;
    }
  }
  return best;
}

export const totalHelped = (p: Problem, stats: StatsFn) => solutionsFor(p.id).reduce((sum, s) => sum + stats(s).helped, 0);

export function applyFilters(hits: Hit[], f: Filters, stats: StatsFn): Hit[] {
  return hits.filter(({ p }) => {
    if (f.games.length && !f.games.includes(p.gameId)) return false;
    if (f.types.length && !f.types.includes(p.typeId)) return false;
    if (f.platforms.length && !p.platforms.some((x) => f.platforms.includes(x))) return false;
    if (f.formats.length && !solutionsFor(p.id).some((s) => f.formats.includes(s.format))) return false;
    if (f.minRating) {
      const b = bestSolution(p, stats, f.formats);
      if (!b || stats(b).rating < f.minRating) return false;
    }
    return true;
  });
}

export function sortHits(hits: Hit[], sort: SortKey, stats: StatsFn, formats: Format[] = []): Hit[] {
  const best = (p: Problem) => {
    const b = bestSolution(p, stats, formats);
    return b ? stats(b) : { rating: 0, ratings: 0, helped: 0, success: 0 };
  };
  const list = [...hits];
  if (sort === 'relevanz') list.sort((a, b) => b.score - a.score || b.p.views - a.p.views);
  if (sort === 'bewertung') list.sort((a, b) => best(b.p).rating - best(a.p).rating || best(b.p).ratings - best(a.p).ratings);
  if (sort === 'hilfen') list.sort((a, b) => totalHelped(b.p, stats) - totalHelped(a.p, stats));
  if (sort === 'neu') list.sort((a, b) => dateNum(b.p.updated) - dateNum(a.p.updated));
  return list;
}

export interface Facets {
  games: Map<string, number>;
  types: Map<string, number>;
  platforms: Map<string, number>;
  formats: Map<string, number>;
  ratings: Map<number, number>;
}

/** Zähler je Filteroption: berücksichtigt alle anderen aktiven Filter. */
export function facetCounts(hits: Hit[], f: Filters, stats: StatsFn): Facets {
  const count = (list: Hit[], key: (p: Problem) => string[]) => {
    const m = new Map<string, number>();
    for (const { p } of list) for (const k of new Set(key(p))) m.set(k, (m.get(k) ?? 0) + 1);
    return m;
  };
  const without = (patch: Partial<Filters>) => applyFilters(hits, { ...f, ...patch }, stats);
  const ratingBase = without({ minRating: 0 });
  const ratings = new Map<number, number>();
  for (const r of [3, 4, 4.5]) {
    ratings.set(
      r,
      ratingBase.filter(({ p }) => {
        const b = bestSolution(p, stats, f.formats);
        return !!b && stats(b).rating >= r;
      }).length,
    );
  }
  return {
    games: count(without({ games: [] }), (p) => [p.gameId]),
    types: count(without({ types: [] }), (p) => [p.typeId]),
    platforms: count(without({ platforms: [] }), (p) => p.platforms),
    formats: count(without({ formats: [] }), (p) => solutionsFor(p.id).map((s) => s.format)),
    ratings,
  };
}

/** Rangfolge der Lösungen eines Problems: als nicht hilfreich markierte zuletzt, sonst nach Sternen. */
export function rankedSolutions(problemId: string, stats: StatsFn): Solution[] {
  return solutionsFor(problemId).sort(
    (a, b) => (a.warning ? 1 : 0) - (b.warning ? 1 : 0) || stats(b).rating - stats(a).rating || stats(b).ratings - stats(a).ratings,
  );
}

/** Community-Favorit: bestplatzierte Lösung mit mindestens 4,5 Sternen und 100 Bewertungen. */
export function favoriteOf(problemId: string, stats: StatsFn): string | undefined {
  const top = rankedSolutions(problemId, stats)[0];
  if (!top || top.warning) return undefined;
  const st = stats(top);
  return st.rating >= 4.5 && st.ratings >= 100 ? top.id : undefined;
}
