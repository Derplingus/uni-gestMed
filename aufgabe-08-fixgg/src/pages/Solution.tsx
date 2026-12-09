import { useEffect, useRef, useState } from 'react';
import { Award, CalendarDays, Check, Clock, ExternalLink, HeartHandshake, Lightbulb, Sparkles, Star, TriangleAlert } from 'lucide-react';
import { AdSlot, AuthorCard } from '../components/Cards';
import { Crumbs } from '../components/Crumbs';
import { Comments, RatingPanel } from '../components/Feedback';
import { Steps, VideoPlayer } from '../components/Player';
import { Avatar, CodeChip, FormatIcon, Rich, SourceLabel, Stars, TopBadge } from '../components/ui';
import { authorById } from '../data/authors';
import { formatName, gameById } from '../data/meta';
import { problemById } from '../data/problems';
import { solutionById } from '../data/solutions';
import { favoriteOf, rankedSolutions } from '../lib/search';
import { num, rating1 } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';
import { NotFound } from './NotFound';

/** Zum Bewertungsbereich scrollen und den ersten Stern fokussieren. */
function toRating() {
  const el = document.getElementById('bewerten');
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const first = el.querySelector<HTMLElement>('[role="radio"][tabindex="0"]');
  window.setTimeout(() => first?.focus({ preventScroll: true }), reduce ? 0 : 450);
}

export function SolutionPage({ id }: { id: string }) {
  const s = solutionById(id);
  const { stats, ratings, openChat, notBuilt, browse } = useStore();
  const rateRef = useRef<HTMLDivElement>(null);
  const [rateVisible, setRateVisible] = useState(false);

  // Mobile Bewerten-Leiste ausblenden, sobald der Bewertungsbereich sichtbar ist
  useEffect(() => {
    const el = rateRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setRateVisible(e.isIntersecting), { rootMargin: '0px 0px -60px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  if (!s) return <NotFound />;
  const p = problemById(s.problemId)!;
  const g = gameById(p.gameId);
  const a = authorById(s.authorId)!;
  const st = stats(s);
  const ranked = rankedSolutions(p.id, stats);
  const rank = ranked.findIndex((x) => x.id === s.id) + 1;
  const fav = favoriteOf(p.id, stats) === s.id;
  const best = ranked.find((x) => !x.warning && x.id !== s.id);
  const rated = ratings[s.id];
  const others = ranked.filter((x) => x.id !== s.id);

  return (
    <div className="wrap page sol-page">
      <Crumbs
        items={[
          { label: 'Start', to: '#start' },
          { label: g?.name ?? 'Spiel', onClick: () => browse({ games: [p.gameId] }) },
          { label: p.code || 'Problem', to: `#problem-${p.id}` },
          { label: `Lösung #${rank}` },
        ]}
      />
      <div className="detail-grid">
        <div className="main-col">
          <header className="shead">
            <p className="for">
              <span className="muted">Lösung für</span>
              <Link to={`#problem-${p.id}`} className="for-link">
                <CodeChip code={p.code} />
                <span>{p.title}</span>
              </Link>
            </p>
            <div className="flags">
              <span className="rank" aria-label={`Platz ${rank} von ${ranked.length}`}>
                #{rank} von {ranked.length}
              </span>
              {fav && (
                <span className="flag fav">
                  <Award size={14} aria-hidden="true" /> Community-Favorit
                </span>
              )}
              {s.warning && (
                <span className="flag warn">
                  <TriangleAlert size={14} aria-hidden="true" /> Laut Community nicht hilfreich
                </span>
              )}
              {s.level === 'Fortgeschritten' && <span className="flag lvl">Für Fortgeschrittene</span>}
            </div>
            <h1 className="title sm">{s.title}</h1>
            <div className="meta">
              <span className="fmt">
                <FormatIcon f={s.format} size={15} />
                {formatName(s.format)}
              </span>
              <span>
                <Clock size={15} aria-hidden="true" />
                {s.format === 'video' ? s.duration : `${s.readMin} Min. Lesezeit`}
              </span>
              <SourceLabel source={s.source} />
              <span>
                <CalendarDays size={15} aria-hidden="true" />
                {s.date}
              </span>
            </div>
            <div className="by-line">
              <Avatar name={a.name} authorId={a.id} size={28} />
              <span className="muted">von</span>
              <Link to={`#profil-${a.id}`}>{a.name}</Link>
              <TopBadge authorId={a.id} />
            </div>
          </header>

          <div className="rsum card">
            <div className="rsum-big">
              <b className="rsum-n">{rating1(st.rating)}</b>
              <div>
                <Stars value={st.rating} size={18} />
                <span className="muted small">{num(st.ratings)} Bewertungen</span>
              </div>
            </div>
            <div className="rsum-facts">
              <span className={`solved ${st.success < 50 ? 'low' : ''}`}>
                <Check size={14} strokeWidth={3} aria-hidden="true" />
                {st.success} % gelöst
              </span>
              <span className="muted">
                <HeartHandshake size={15} aria-hidden="true" /> {num(st.helped)}× geholfen
              </span>
            </div>
            <button type="button" className={`btn ${rated ? 'ghost' : 'pri'} rsum-btn`} onClick={toRating}>
              <Star size={16} aria-hidden="true" /> {rated ? 'Deine Bewertung' : 'Bewerten'}
            </button>
          </div>

          {s.warning && (
            <div className="warnbox" role="note">
              <TriangleAlert size={20} aria-hidden="true" />
              <div>
                <b>Die Community rät von dieser Lösung ab</b>
                <p>{s.warning}</p>
                {best && (
                  <Link to={`#loesung-${best.id}`} className="warnbox-link">
                    Besser bewertet: {best.title} (★ {rating1(stats(best).rating)})
                  </Link>
                )}
              </div>
            </div>
          )}

          {s.format === 'video' ? (
            <div className="media">
              <VideoPlayer s={s} />
              {s.source !== 'FixGG' && (
                <button type="button" className="link small" onClick={() => notBuilt(`Das Original auf ${s.source}`)}>
                  <ExternalLink size={15} aria-hidden="true" /> Original auf {s.source} öffnen
                </button>
              )}
            </div>
          ) : (
            <div className="doc-head card">
              <span className={`doc-ic ${s.format}`} aria-hidden="true">
                <FormatIcon f={s.format} size={24} />
              </span>
              <div>
                <b>{s.format === 'guide' ? (s.source === 'FixGG' ? 'Anleitung direkt auf FixGG' : `Anleitung von ${s.source}`) : `Zusammenfassung eines ${s.source}-Threads`}</b>
                <span className="muted small">
                  {s.format === 'thread' ? 'Die wichtigsten Antworten als Schritte aufbereitet.' : 'Mit Befehlen zum Kopieren.'} Etwa {s.readMin} Minuten.
                </span>
              </div>
              {s.source !== 'FixGG' && (
                <button type="button" className="btn ghost sm" onClick={() => notBuilt(`Das Original auf ${s.source}`)}>
                  <ExternalLink size={15} aria-hidden="true" /> Original
                </button>
              )}
            </div>
          )}

          <p className="sum">{s.summary}</p>

          <Steps s={s} onDone={toRating} />

          {s.note && (
            <div className="note">
              <Lightbulb size={19} aria-hidden="true" />
              <p>
                <Rich text={s.note} />
              </p>
            </div>
          )}

          <div ref={rateRef} className="rate-anchor">
            <RatingPanel s={s} />
          </div>

          <Comments s={s} />
        </div>

        <aside className="side-col" aria-label="Zusatzinformationen">
          <AuthorCard authorId={s.authorId} />
          {others.length > 0 && (
            <div className="card others">
              <h2 className="h4">Weitere Lösungen für {p.code || 'dieses Problem'}</h2>
              <ul>
                {others.map((o) => (
                  <li key={o.id}>
                    <Link to={`#loesung-${o.id}`} className={`other ${o.warning ? 'bad' : ''}`}>
                      <span className="rank sm">#{ranked.indexOf(o) + 1}</span>
                      <FormatIcon f={o.format} size={15} />
                      <span className="other-t">{o.title}</span>
                      <span className="other-r">★ {rating1(stats(o).rating)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="card stuck-side">
            <h2 className="h4">Hängst du bei einem Schritt fest?</h2>
            <p className="muted small">Der KI-Assistent kennt die Kommentare zu dieser Lösung und hilft dir weiter.</p>
            <button type="button" className="btn ai sm full" onClick={() => openChat(p.id)}>
              <Sparkles size={15} aria-hidden="true" /> KI-Assistent fragen
            </button>
          </div>
          <AdSlot i={1} variant="box" />
        </aside>
      </div>

      {!rated && !rateVisible && (
        <div className="ratebar only-mobile">
          <span>Schon ausprobiert?</span>
          <button type="button" className="btn pri sm" onClick={toRating}>
            <Star size={15} aria-hidden="true" /> Lösung bewerten
          </button>
        </div>
      )}
    </div>
  );
}
