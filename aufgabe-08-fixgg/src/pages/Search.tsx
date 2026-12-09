import { useEffect, useMemo, useState } from 'react';
import { SearchX, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { AdSlot, ProblemCard } from '../components/Cards';
import { AnswerBody } from '../components/Chat';
import { SearchBar } from '../components/SearchBar';
import { Empty, Skeleton } from '../components/ui';
import { FORMATS, GAMES, PLATFORMS, TYPES, gameById, typeById, type Format } from '../data/meta';
import { problemById } from '../data/problems';
import { aiSearch } from '../lib/ai';
import { applyFilters, facetCounts, filterCount, searchProblems, sortHits, SORTS, EMPTY_FILTERS, type Facets, type Filters, type Hit } from '../lib/search';
import { rating1 } from '../lib/text';
import { useStore } from '../store';

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Box({ on, label, count, click }: { on: boolean; label: string; count: number; click: () => void }) {
  return (
    <label className={`fopt ${count === 0 && !on ? 'zero' : ''}`}>
      <input type="checkbox" checked={on} onChange={click} />
      <span className="box" aria-hidden="true" />
      <span className="fopt-l">{label}</span>
      <span className="fopt-c">{count}</span>
    </label>
  );
}

function FilterPanel({ f, set, facets, onDone, total }: { f: Filters; set: (f: Filters) => void; facets: Facets; onDone?: () => void; total?: number }) {
  const [moreGames, setMoreGames] = useState(false);
  const games = GAMES.filter((g) => (facets.games.get(g.id) ?? 0) > 0 || f.games.includes(g.id));
  const shownGames = moreGames ? games : games.slice(0, 6);
  const types = TYPES.filter((t) => (facets.types.get(t.id) ?? 0) > 0 || f.types.includes(t.id));
  const platforms = PLATFORMS.filter((p) => (facets.platforms.get(p) ?? 0) > 0 || f.platforms.includes(p));
  if (!games.length && !types.length && !platforms.length) return <p className="muted small">Für diese Suche gibt es keine Filter.</p>;
  return (
    <div className="filters">
      <fieldset>
        <legend>Spiel oder Software</legend>
        {shownGames.map((g) => (
          <Box key={g.id} on={f.games.includes(g.id)} label={g.name} count={facets.games.get(g.id) ?? 0} click={() => set({ ...f, games: toggle(f.games, g.id) })} />
        ))}
        {games.length > 6 && (
          <button type="button" className="link small" onClick={() => setMoreGames((m) => !m)}>
            {moreGames ? 'Weniger anzeigen' : `Alle ${games.length} anzeigen`}
          </button>
        )}
      </fieldset>
      <fieldset>
        <legend>Problemtyp</legend>
        {types.map((t) => (
          <Box key={t.id} on={f.types.includes(t.id)} label={t.name} count={facets.types.get(t.id) ?? 0} click={() => set({ ...f, types: toggle(f.types, t.id) })} />
        ))}
      </fieldset>
      <fieldset>
        <legend>Plattform</legend>
        {platforms.map((p) => (
          <Box key={p} on={f.platforms.includes(p)} label={p} count={facets.platforms.get(p) ?? 0} click={() => set({ ...f, platforms: toggle(f.platforms, p) })} />
        ))}
      </fieldset>
      <fieldset>
        <legend>Format der Lösung</legend>
        {FORMATS.map((x) => (
          <Box key={x.id} on={f.formats.includes(x.id)} label={x.plural} count={facets.formats.get(x.id) ?? 0} click={() => set({ ...f, formats: toggle<Format>(f.formats, x.id) })} />
        ))}
      </fieldset>
      <fieldset>
        <legend>Bewertung der besten Lösung</legend>
        {[0, 3, 4, 4.5].map((r) => (
          <label key={r} className="fopt radio">
            <input type="radio" name="minRating" checked={f.minRating === r} onChange={() => set({ ...f, minRating: r })} />
            <span className="box" aria-hidden="true" />
            <span className="fopt-l">{r ? `ab ${rating1(r)} ★` : 'Alle'}</span>
            {r > 0 && <span className="fopt-c">{facets.ratings.get(r) ?? 0}</span>}
          </label>
        ))}
      </fieldset>
      {onDone && (
        <button type="button" className="btn pri full" onClick={onDone}>
          {total ?? 0} {total === 1 ? 'Ergebnis' : 'Ergebnisse'} anzeigen
        </button>
      )}
    </div>
  );
}

function ActiveFilters({ f, set }: { f: Filters; set: (f: Filters) => void }) {
  const chips: { label: string; off: Filters }[] = [
    ...f.games.map((id) => ({ label: gameById(id)?.name ?? id, off: { ...f, games: f.games.filter((x) => x !== id) } })),
    ...f.types.map((id) => ({ label: typeById(id)?.name ?? id, off: { ...f, types: f.types.filter((x) => x !== id) } })),
    ...f.platforms.map((p) => ({ label: p, off: { ...f, platforms: f.platforms.filter((x) => x !== p) } })),
    ...f.formats.map((x) => ({ label: FORMATS.find((y) => y.id === x)?.plural ?? x, off: { ...f, formats: f.formats.filter((y) => y !== x) } })),
    ...(f.minRating ? [{ label: `ab ${rating1(f.minRating)} ★`, off: { ...f, minRating: 0 } }] : []),
  ];
  if (!chips.length) return null;
  return (
    <div className="active-f">
      {chips.map((c) => (
        <button key={c.label} type="button" className="chip on" onClick={() => set(c.off)} aria-label={`Filter ${c.label} entfernen`}>
          {c.label} <X size={14} aria-hidden="true" />
        </button>
      ))}
      <button type="button" className="link small" onClick={() => set(EMPTY_FILTERS)}>
        Alle zurücksetzen
      </button>
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="results" aria-busy="true" aria-label="Ergebnisse werden geladen">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card pcard skel-card">
          <Skeleton h={22} w={120} />
          <Skeleton h={22} w="80%" />
          <Skeleton h={14} />
          <Skeleton h={14} w="60%" />
        </div>
      ))}
    </div>
  );
}

// Ladezustand nur bei einer neuen Suche, nicht beim Zurückkehren auf die Seite.
// Liegt außerhalb der Komponente, weil die Seite beim Seitenwechsel neu aufgebaut wird.
let seen = { key: 0, until: 0 };

export function SearchPage() {
  const { q, qMode, filters, setFilters, sort, setSort, searchKey, stats, runSearch, setMode, openChat } = useStore();
  const [sheet, setSheet] = useState(false);
  const [, rerender] = useState(0);

  useEffect(() => {
    if (searchKey !== seen.key) seen = { key: searchKey, until: Date.now() + (qMode === 'ki' ? 1100 : 450) };
    const left = seen.until - Date.now();
    if (left <= 0) return;
    const t = window.setTimeout(() => rerender((x) => x + 1), left + 10);
    return () => window.clearTimeout(t);
  }, [searchKey, qMode]);
  const loading = searchKey !== seen.key || Date.now() < seen.until;

  const ki = useMemo(() => (qMode === 'ki' && q ? aiSearch(q, stats) : null), [qMode, q, stats]);
  const base: Hit[] = useMemo(() => {
    if (ki) return ki.ids.map((id, i) => ({ p: problemById(id)!, score: 1000 - i }));
    return searchProblems(q);
  }, [ki, q]);
  const filtered = useMemo(() => sortHits(applyFilters(base, filters, stats), sort, stats, filters.formats), [base, filters, sort, stats]);
  const facets = useMemo(() => facetCounts(base, filters, stats), [base, filters, stats]);
  const nf = filterCount(filters);

  useEffect(() => {
    document.body.style.overflow = sheet ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sheet]);

  const blank = !q && nf === 0;
  const heading = q ? (
    <>
      {filtered.length} {filtered.length === 1 ? 'Ergebnis' : 'Ergebnisse'} für „{q}“
    </>
  ) : nf ? (
    <>{filtered.length} Probleme mit deinen Filtern</>
  ) : (
    <>Alle Probleme in der Bibliothek</>
  );

  return (
    <div className="wrap page search-page">
      <div className="search-top">
        <SearchBar variant="page" autoFocus={!q && window.innerWidth > 760} />
      </div>

      <div className="search-grid">
        <aside className="side hide-mobile" aria-label="Filter">
          <div className="side-head">
            <h2>Filter</h2>
            {nf > 0 && (
              <button type="button" className="link small" onClick={() => setFilters(EMPTY_FILTERS)}>
                Zurücksetzen
              </button>
            )}
          </div>
          <FilterPanel f={filters} set={setFilters} facets={facets} />
        </aside>

        <section className="results-col" aria-label="Suchergebnisse">
          {ki && (
            <div className={`ai-box ${loading ? 'is-loading' : ''}`} aria-live="polite">
              <div className="ai-box-h">
                <Sparkles size={18} aria-hidden="true" />
                <b>KI-Antwort</b>
                <span className="muted small">aus {ki.answer.problems.length || 'keinen'} passenden Problemen der Bibliothek</span>
              </div>
              {loading ? (
                <div className="ai-think">
                  <span className="muted">Die KI analysiert dein Problem …</span>
                  <Skeleton h={14} />
                  <Skeleton h={14} w="85%" />
                  <Skeleton h={14} w="60%" />
                </div>
              ) : (
                <>
                  <AnswerBody answer={ki.answer} showChips={false} />
                  <div className="ai-box-f">
                    <span className="muted small">Simulierte KI. Antworten können Fehler enthalten, prüf die Quellen.</span>
                    <button type="button" className="btn ai sm" onClick={() => openChat(ki.answer.problems[0])}>
                      <Sparkles size={15} aria-hidden="true" /> Im Chat nachfragen
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="results-head">
            <h1 className="h2">{blank ? 'Wonach suchst du?' : loading ? (q ? <>Suche nach „{q}“ …</> : <>Probleme werden geladen …</>) : heading}</h1>
            <div className="results-tools">
              <button type="button" className="btn ghost sm only-mobile" onClick={() => setSheet(true)}>
                <SlidersHorizontal size={16} aria-hidden="true" /> Filter{nf ? ` (${nf})` : ''}
              </button>
              <label className="sort">
                <span className="sr">Sortieren nach</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id === 'relevanz' && !q ? 'Beliebtheit' : s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          {blank && <p className="muted blank-hint">Gib oben einen Fehlercode ein oder beschreib dein Problem mit der KI-Suche. Darunter findest du alle Probleme der Bibliothek, sortiert nach Beliebtheit.</p>}
          <ActiveFilters f={filters} set={setFilters} />

          {loading ? (
            <SkeletonList />
          ) : filtered.length === 0 ? (
            <Empty icon={<SearchX size={28} />} title={q ? `Keine Treffer für „${q}“` : 'Keine Treffer mit diesen Filtern'}>
              <p className="muted">{nf ? 'Vielleicht sind zu viele Filter aktiv.' : 'Prüf die Schreibweise oder beschreib dein Problem in eigenen Worten.'}</p>
              <div className="row-actions center">
                {nf > 0 && (
                  <button type="button" className="btn ghost" onClick={() => setFilters(EMPTY_FILTERS)}>
                    Filter zurücksetzen
                  </button>
                )}
                {qMode === 'text' && q && (
                  <button
                    type="button"
                    className="btn ai"
                    onClick={() => {
                      setMode('ki');
                      runSearch(q, 'ki');
                    }}
                  >
                    <Sparkles size={16} aria-hidden="true" /> Mit KI-Suche versuchen
                  </button>
                )}
                <button type="button" className="btn ghost" onClick={() => openChat(undefined, q || undefined)}>
                  KI-Assistent fragen
                </button>
              </div>
            </Empty>
          ) : (
            <div className="results">
              {filtered.map((h, i) => (
                <div key={h.p.id} className="res-item">
                  <ProblemCard p={h.p} formats={filters.formats} />
                  {i === 2 && filtered.length > 3 && <AdSlot i={1} variant="row" />}
                </div>
              ))}
              {filtered.length < 3 && q && !nf && filtered[0] && filtered[0].p.related.length > 0 && (
                <div className="related-inline">
                  <h2 className="h3">Ähnliche Probleme</h2>
                  {filtered[0].p.related
                    .filter((id) => !filtered.some((h) => h.p.id === id))
                    .map((id) => problemById(id))
                    .filter(Boolean)
                    .map((p) => (
                      <ProblemCard key={p!.id} p={p!} />
                    ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {sheet && (
        <div className="sheet-wrap" onClick={() => setSheet(false)}>
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Filter" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <h2>Filter</h2>
              <button type="button" className="icon-btn" aria-label="Filter schließen" onClick={() => setSheet(false)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <FilterPanel f={filters} set={setFilters} facets={facets} onDone={() => setSheet(false)} total={filtered.length} />
          </div>
        </div>
      )}
    </div>
  );
}
