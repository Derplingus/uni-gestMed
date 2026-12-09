import { useState } from 'react';
import { Award, BadgeCheck, ChevronRight, Clock, Eye, Info, ListChecks, MessagesSquare, Play, TriangleAlert, FileText } from 'lucide-react';
import { AUTHORS, authorById } from '../data/authors';
import { formatName, gameById, typeById, type Format } from '../data/meta';
import { problemById, type Problem } from '../data/problems';
import { solutionsFor, type Solution } from '../data/solutions';
import { bestSolution } from '../lib/search';
import { num, rating1 } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';
import { Avatar, Badge, CodeChip, FormatIcon, GameMark, RatingLine, SourceLabel, TopBadge } from './ui';

/** Rangliste des Monats inklusive Punkte aus den Bewertungen der Testperson. */
export function useBoard() {
  const { authorBonus } = useStore();
  return AUTHORS.map((a) => ({ a, bonus: authorBonus(a.id), points: a.pointsMonth + authorBonus(a.id) })).sort((x, y) => y.points - x.points);
}

export function ProblemTags({ p }: { p: Problem }) {
  const g = gameById(p.gameId);
  return (
    <span className="tags">
      <span className="tag game">
        <GameMark id={p.gameId} size={18} />
        {g?.name}
      </span>
      <span className="tag">{typeById(p.typeId)?.name}</span>
      {p.platforms.map((x) => (
        <span key={x} className="tag light">
          {x}
        </span>
      ))}
    </span>
  );
}

export function ProblemCard({ p, formats = [] }: { p: Problem; formats?: Format[] }) {
  const { stats } = useStore();
  const best = bestSolution(p, stats, formats);
  const st = best ? stats(best) : undefined;
  const count = solutionsFor(p.id).length;
  return (
    <article className="pcard card hov">
      <div className="pcard-top">
        <CodeChip code={p.code} />
        <ProblemTags p={p} />
      </div>
      <h3 className="pcard-t">
        <Link to={`#problem-${p.id}`} className="stretch">
          {p.title}
        </Link>
      </h3>
      <p className="pcard-s">{p.summary}</p>
      {best && st && (
        <div className="pcard-best">
          <span className="lbl">Beste Lösung</span>
          <Link to={`#loesung-${best.id}`} className="pcard-best-link" title="Direkt zur bestbewerteten Lösung">
            <FormatIcon f={best.format} />
            <span className="t">{best.title}</span>
          </Link>
          <RatingLine rating={st.rating} count={st.ratings} size={14} />
        </div>
      )}
      <div className="pcard-foot">
        <span>
          <ListChecks size={15} aria-hidden="true" /> {count} {count === 1 ? 'Lösungsweg' : 'Lösungswege'}
        </span>
        <span>
          <Eye size={15} aria-hidden="true" /> {num(p.views)} Aufrufe
        </span>
        <span className="go" aria-hidden="true">
          Lösungen ansehen <ChevronRight size={16} />
        </span>
      </div>
    </article>
  );
}

/** Kleine Karte für „Gerade häufig gesucht“ auf der Startseite. */
export function MiniProblem({ p }: { p: Problem }) {
  const { stats } = useStore();
  const best = bestSolution(p, stats);
  const st = best ? stats(best) : undefined;
  return (
    <article className="mini card hov">
      <div className="mini-top">
        <GameMark id={p.gameId} size={30} />
        <CodeChip code={p.code} />
      </div>
      <h3>
        <Link to={`#problem-${p.id}`} className="stretch">
          {p.title}
        </Link>
      </h3>
      {st && <RatingLine rating={st.rating} count={st.ratings} size={13} />}
    </article>
  );
}

function thumbText(title: string) {
  const first = title.split(/[:–]/)[0].trim();
  return first.length > 36 ? `${first.slice(0, 34)}…` : first;
}

export function Thumb({ s, big }: { s: Solution; big?: boolean }) {
  const hue = gameById(s.problemId ? problemGame(s) : 'pc')?.hue ?? 200;
  if (s.format === 'video') {
    return (
      <div className={`thumb video ${big ? 'big' : ''}`} style={{ ['--h' as string]: hue }} aria-hidden="true">
        <span className="thumb-t">{thumbText(s.title)}</span>
        <span className="thumb-play">
          <Play size={big ? 30 : 18} fill="currentColor" />
        </span>
        <span className="thumb-dur">{s.duration}</span>
      </div>
    );
  }
  return (
    <div className={`thumb ${s.format}`} style={{ ['--h' as string]: hue }} aria-hidden="true">
      {s.format === 'guide' ? <FileText size={28} /> : <MessagesSquare size={28} />}
      <span className="thumb-k">{s.format === 'guide' ? 'Anleitung' : s.source}</span>
      <span className="thumb-dur">
        <Clock size={12} /> {s.readMin} Min.
      </span>
    </div>
  );
}

// Spiel einer Lösung über ihr Problem bestimmen (für Farben)
function problemGame(s: Solution) {
  return problemById(s.problemId)?.gameId ?? 'pc';
}

export function SolutionCard({ s, rank, top, showProblem }: { s: Solution; rank?: number; top?: boolean; showProblem?: boolean }) {
  const { stats, ratings } = useStore();
  const st = stats(s);
  const a = authorById(s.authorId)!;
  const bad = !!s.warning;
  const p = showProblem ? problemById(s.problemId) : undefined;
  return (
    <article className={`scard card hov ${bad ? 'bad' : ''}`}>
      <Thumb s={s} />
      <div className="scard-body">
        {p && (
          <p className="scard-prob">
            <CodeChip code={p.code} /> <span className="muted small">{gameById(p.gameId)?.name}</span>
          </p>
        )}
        <div className="flags">
          {rank !== undefined && (
            <span className="rank" aria-label={`Platz ${rank}`}>
              #{rank}
            </span>
          )}
          {top && (
            <span className="flag fav">
              <Award size={14} aria-hidden="true" /> Community-Favorit
            </span>
          )}
          {bad && (
            <span className="flag warn">
              <TriangleAlert size={14} aria-hidden="true" /> Laut Community nicht hilfreich
            </span>
          )}
          {s.level === 'Fortgeschritten' && <span className="flag lvl">Für Fortgeschrittene</span>}
          {ratings[s.id] && <span className="flag mine">Von dir bewertet</span>}
        </div>
        <h3>
          <Link to={`#loesung-${s.id}`} className="stretch">
            {s.title}
          </Link>
        </h3>
        <div className="meta">
          <span className="fmt">
            <FormatIcon f={s.format} size={15} />
            {formatName(s.format)}
          </span>
          <SourceLabel source={s.source} />
          <span className="by">
            <Avatar name={a.name} authorId={a.id} size={20} />
            {a.name}
            <TopBadge authorId={a.id} />
          </span>
        </div>
        <RatingLine rating={st.rating} count={st.ratings} success={st.success} />
        {bad && <p className="warnline">{s.warning}</p>}
      </div>
    </article>
  );
}

export function AuthorCard({ authorId, title = 'Erstellt von' }: { authorId: string; title?: string }) {
  const a = authorById(authorId)!;
  const board = useBoard();
  const rank = board.findIndex((x) => x.a.id === authorId) + 1;
  const month = new Date().toLocaleDateString('de-DE', { month: 'long' });
  return (
    <section className="acard card" aria-label={`${title} ${a.name}`}>
      <p className="lbl">{title}</p>
      <div className="acard-head">
        <Avatar name={a.name} authorId={a.id} size={48} />
        <div>
          <Link to={`#profil-${a.id}`} className="acard-name">
            {a.name}
            {a.verified && <BadgeCheck size={17} className="verified" aria-label="Verifiziert" />}
          </Link>
          <p className="muted small">
            Platz {rank} im {month}
          </p>
        </div>
      </div>
      <p className="small">{a.bio}</p>
      <div className="badges">
        {a.badges.slice(0, 3).map((b) => (
          <Badge key={b} id={b} />
        ))}
      </div>
      <dl className="astats">
        <div>
          <dt>Lösungen</dt>
          <dd>{num(a.solutions)}</dd>
        </div>
        <div>
          <dt>Geholfen</dt>
          <dd>{num(a.helped)}×</dd>
        </div>
        <div>
          <dt>Ø Sterne</dt>
          <dd>{rating1(a.avg)} ★</dd>
        </div>
      </dl>
      <Link to={`#profil-${a.id}`} className="btn ghost sm full">
        Profil ansehen
      </Link>
    </section>
  );
}

const ADS = [
  { brand: 'Fibernet Nord', mark: 'F', title: 'Glasfaser mit Gaming-Option', text: 'Stabiler Ping für Ranked und Stream. Verfügbarkeit an deiner Adresse prüfen.', cta: 'Verfügbarkeit prüfen', hue: 200 },
  { brand: 'Auralis', mark: 'A', title: 'Headset X7 Wireless', text: 'Klarer Sprachchat, 30 Stunden Akku, Mikrofon mit Rauschfilter.', cta: 'Ansehen', hue: 330 },
  { brand: 'OverlayLab', mark: 'O', title: '50 animierte Stream-Overlays', text: 'Für OBS und Streamlabs, in fünf Minuten eingerichtet.', cta: 'Zum Angebot', hue: 40 },
];

export function AdSlot({ i = 0, variant = 'row' }: { i?: number; variant?: 'row' | 'box' }) {
  const { toast } = useStore();
  const [why, setWhy] = useState(false);
  const ad = ADS[i % ADS.length];
  return (
    <aside className={`ad ad-${variant}`} aria-label="Anzeige">
      <div className="ad-top">
        <span className="ad-lbl">Anzeige</span>
        <button type="button" className="ad-why" aria-expanded={why} onClick={() => setWhy((w) => !w)}>
          <Info size={14} aria-hidden="true" /> Warum Werbung?
        </button>
      </div>
      {why && <p className="ad-info">Werbung finanziert FixGG und die Monatspreise für Top-Helfer:innen. Anzeigen sind immer markiert und haben keinen Einfluss auf Bewertungen.</p>}
      <div className="ad-body">
        <span className="ad-mark" style={{ ['--h' as string]: ad.hue }} aria-hidden="true">
          {ad.mark}
        </span>
        <div className="ad-txt">
          <b>{ad.title}</b>
          <span>{ad.text}</span>
          <span className="ad-brand">{ad.brand} (Beispielanzeige)</span>
        </div>
        <button type="button" className="btn ghost sm" onClick={() => toast('Beispielanzeige: Im Prototyp gibt es keinen echten Link.', 'info')}>
          {ad.cta}
        </button>
      </div>
    </aside>
  );
}
