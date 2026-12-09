import { useState } from 'react';
import { Award, Check, Clock, Eye, ListChecks, Plus, Sparkles, TriangleAlert } from 'lucide-react';
import { AdSlot, ProblemTags, SolutionCard } from '../components/Cards';
import { Crumbs } from '../components/Crumbs';
import { CodeChip, CopyButton, Stars } from '../components/ui';
import { FORMATS, gameById, type Format } from '../data/meta';
import { dateNum, problemById } from '../data/problems';
import { favoriteOf, rankedSolutions } from '../lib/search';
import { num } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';
import { NotFound } from './NotFound';

type SolSort = 'bewertung' | 'hilfen' | 'neu';

export function ProblemPage({ id }: { id: string }) {
  const p = problemById(id);
  const { stats, openChat, notBuilt, browse } = useStore();
  const [tab, setTab] = useState<'all' | Format>('all');
  const [sort, setSort] = useState<SolSort>('bewertung');
  if (!p) return <NotFound />;

  const g = gameById(p.gameId);
  // Platz = Rang nach Community-Bewertung; bleibt gleich, auch wenn anders sortiert wird
  const all = rankedSolutions(p.id, stats);
  const rankOf = new Map(all.map((s, i) => [s.id, i + 1]));
  const fav = favoriteOf(p.id, stats);
  const sorted =
    sort === 'bewertung'
      ? all
      : [...all].sort((a, b) => {
          const w = (a.warning ? 1 : 0) - (b.warning ? 1 : 0); // als nicht hilfreich markierte immer ans Ende
          if (w) return w;
          return sort === 'hilfen' ? stats(b).helped - stats(a).helped : dateNum(b.date) - dateNum(a.date);
        });
  const shown = sorted.filter((s) => tab === 'all' || s.format === tab);
  const count = (f: Format) => all.filter((s) => s.format === f).length;
  const related = p.related.map((r) => problemById(r)).filter(Boolean);

  return (
    <div className="wrap page">
      <Crumbs items={[{ label: 'Start', to: '#start' }, { label: g?.name ?? 'Spiel', onClick: () => browse({ games: [p.gameId] }) }, { label: p.code || 'Problem' }]} />
      <div className="detail-grid">
        <div className="main-col">
          <header className="phead">
            <div className="phead-top">
              <CodeChip code={p.code} big />
              <ProblemTags p={p} />
            </div>
            <h1 className="title sm">{p.title}</h1>
            <div className="meta">
              <span>
                <Eye size={15} aria-hidden="true" /> {num(p.views)} Aufrufe
              </span>
              <span>
                <ListChecks size={15} aria-hidden="true" /> {all.length} {all.length === 1 ? 'Lösungsweg' : 'Lösungswege'}
              </span>
              <span>
                <Clock size={15} aria-hidden="true" /> Aktualisiert am {p.updated}
              </span>
            </div>
            <p className="lead">{p.summary}</p>
          </header>

          {p.message && (
            <div className="errbox">
              <div className="errbox-h">
                <TriangleAlert size={16} aria-hidden="true" />
                <span>So sieht die Fehlermeldung aus</span>
                <CopyButton text={p.message} />
              </div>
              <code>{p.message}</code>
            </div>
          )}

          <div className="facts">
            <div className="card fact">
              <h2 className="h4">Woran du es erkennst</h2>
              <ul>
                {p.symptoms.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="card fact">
              <h2 className="h4">Häufige Ursache</h2>
              <p>{p.cause}</p>
            </div>
          </div>

          <section className="sols" aria-labelledby="sols-h">
            <h2 id="sols-h" className="h2">
              {all.length === 1 ? '1 Lösungsweg' : `${all.length} Lösungswege, nach Community-Bewertung sortiert`}
            </h2>
            <div className="sols-tools">
              <div className="tabs" role="tablist" aria-label="Nach Format filtern">
                <button type="button" role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>
                  Alle <span className="cnt">{all.length}</span>
                </button>
                {FORMATS.filter((f) => count(f.id) > 0).map((f) => (
                  <button key={f.id} type="button" role="tab" aria-selected={tab === f.id} onClick={() => setTab(f.id)}>
                    {f.plural} <span className="cnt">{count(f.id)}</span>
                  </button>
                ))}
              </div>
              <label className="sort">
                <span className="sr">Lösungen sortieren</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SolSort)}>
                  <option value="bewertung">Beste Bewertung</option>
                  <option value="hilfen">Meist genutzt</option>
                  <option value="neu">Neueste</option>
                </select>
              </label>
            </div>
            {all.length === 1 && (
              <div className="partial">
                <span>Bisher kennt die Community erst einen Lösungsweg. Kennst du einen anderen?</span>
                <button type="button" className="btn ghost sm" onClick={() => notBuilt('Lösung teilen')}>
                  <Plus size={15} aria-hidden="true" /> Lösung teilen
                </button>
              </div>
            )}
            <div className="sol-list">
              {shown.map((s) => (
                <SolutionCard key={s.id} s={s} rank={rankOf.get(s.id)} top={s.id === fav} />
              ))}
            </div>
          </section>

          <div className="stuck card">
            <div>
              <h2 className="h4">Nichts hat geholfen?</h2>
              <p className="muted">Beschreib dem KI-Assistenten, an welchem Schritt du hängst, oder frag die Community.</p>
            </div>
            <div className="row-actions">
              <button type="button" className="btn ai" onClick={() => openChat(p.id)}>
                <Sparkles size={16} aria-hidden="true" /> KI-Assistent fragen
              </button>
              <button type="button" className="btn ghost" onClick={() => notBuilt('Fragen an die Community')}>
                Frage an die Community
              </button>
            </div>
          </div>
        </div>

        <aside className="side-col" aria-label="Zusatzinformationen">
          <div className="card legend">
            <h2 className="h4">So liest du die Bewertungen</h2>
            <ul>
              <li>
                <Stars value={4.5} size={14} />
                <span>
                  <b>Sterne</b>: Wie gut ist die Anleitung erklärt? Vergeben von Nutzer:innen, die sie ausprobiert haben.
                </span>
              </li>
              <li>
                <span className="solved">
                  <Check size={13} strokeWidth={3} aria-hidden="true" /> % gelöst
                </span>
                <span>Anteil der Bewertungen, bei denen das Problem danach gelöst war.</span>
              </li>
              <li>
                <span className="flag fav">
                  <Award size={13} aria-hidden="true" /> Favorit
                </span>
                <span>Beste Lösung mit mindestens 100 Bewertungen.</span>
              </li>
            </ul>
          </div>
          {related.length > 0 && (
            <div className="card related">
              <h2 className="h4">Verwandte Probleme</h2>
              {related.map((r) => (
                <Link key={r!.id} to={`#problem-${r!.id}`} className="rel">
                  <CodeChip code={r!.code} />
                  <span>{r!.title}</span>
                </Link>
              ))}
            </div>
          )}
          <AdSlot i={2} variant="box" />
        </aside>
      </div>
    </div>
  );
}
