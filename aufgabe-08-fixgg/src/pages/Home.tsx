import { useEffect, useRef } from 'react';
import { Check, ChevronRight, Gift, Search, Star, ThumbsUp, Trophy } from 'lucide-react';
import { AdSlot, MiniProblem, useBoard } from '../components/Cards';
import { SearchBar } from '../components/SearchBar';
import { Avatar, GameMark, TopBadge } from '../components/ui';
import { GAMES, TYPES } from '../data/meta';
import { PROBLEMS } from '../data/problems';
import { monthInfo, num } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';

// Fehlercodes im Hintergrund, drei Ebenen mit unterschiedlichem Tempo (Parallax).
// Positionen in % des rechten Hero-Bereichs; grün markierte Codes gelten als gelöst.
const LAYERS: { depth: number; chips: [string, number, number, ('ok' | 'err')?][] }[] = [
  { depth: 0.35, chips: [['VAN 9003', 12, 6], ['-105', 90, 24], ['ERR_GFX_D3D_INIT', 72, 94], ['Code: Leaf', 88, 58], ['#00000001', 14, 64]] },
  { depth: 0.7, chips: [['DEV ERROR 6068', 36, 16, 'ok'], ['Error #2000', 78, 74], ['LS-0013', 80, 38], ['RTC Connecting', 40, 84, 'ok']] },
  { depth: 1, chips: [['CE-108255-1', 30, 30], ['Encoding overloaded!', 42, 56], ['Exit Code 1', 74, 6, 'ok']] },
];

function HeroCodes() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layers = [...el.querySelectorAll<HTMLElement>('[data-depth]')];
    let raf = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate3d(${mx * d * 22}px, ${y * (1 - d) + my * d * 14}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      onScroll();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="hero-codes" ref={ref} aria-hidden="true">
      {LAYERS.map((l, i) => (
        <div key={i} className={`layer l${i + 1}`} data-depth={l.depth}>
          {l.chips.map(([c, x, y, st]) => (
            <span key={c} className={`fchip ${st === 'ok' ? 'ok' : ''}`} style={{ left: `${x}%`, top: `${y}%` }}>
              {st === 'ok' && <Check size={14} strokeWidth={3} />}
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Home() {
  const { runSearch, browse } = useStore();
  const board = useBoard().slice(0, 3);
  const month = monthInfo();
  const trending = PROBLEMS.filter((p) => p.home).sort((a, b) => b.views - a.views);
  const countGame = (id: string) => PROBLEMS.filter((p) => p.gameId === id).length;
  const countType = (id: string) => PROBLEMS.filter((p) => p.typeId === id).length;
  const prizes = ['150 € Gutschein', '75 € Gutschein', '50 € Gutschein'];

  return (
    <>
      <section className="hero">
        <HeroCodes />
        <div className="wrap hero-in">
          <h1 className="title">Finde die Lösung für deinen Fehlercode</h1>
          <p className="lead">Videos, Anleitungen und Forenbeiträge aus YouTube, Reddit und der Community an einem Ort, bewertet von Spieler:innen.</p>
          <SearchBar variant="hero" />
          <div className="quick">
            <span className="muted">Häufig gesucht:</span>
            {['DEV ERROR 6068', 'Error #2000', 'Exit Code 1', 'RTC Connecting'].map((c) => (
              <button key={c} type="button" className="chip" onClick={() => runSearch(c, 'text')}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap how" aria-label="So funktioniert FixGG">
        <div className="how-i">
          <span className="how-ic">
            <Search size={20} aria-hidden="true" />
          </span>
          <div>
            <b>Suchen</b>
            <p>Per Fehlercode oder mit der KI-Suche in eigenen Worten.</p>
          </div>
        </div>
        <div className="how-i">
          <span className="how-ic star">
            <Star size={20} aria-hidden="true" />
          </span>
          <div>
            <b>Vergleichen</b>
            <p>Sterne und „% gelöst“ zeigen, welche Anleitung wirklich hilft.</p>
          </div>
        </div>
        <div className="how-i">
          <span className="how-ic ok">
            <ThumbsUp size={20} aria-hidden="true" />
          </span>
          <div>
            <b>Bewerten</b>
            <p>Deine Bewertung hilft anderen und belohnt gute Helfer:innen.</p>
          </div>
        </div>
      </section>

      <section className="wrap sec" aria-labelledby="h-games">
        <div className="sec-head">
          <h2 id="h-games">Nach Spiel oder Software</h2>
          <button type="button" className="link" onClick={() => browse({})}>
            Alle Probleme <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="games">
          {GAMES.filter((g) => countGame(g.id) > 0).map((g) => (
            <button key={g.id} type="button" className="gtile card hov" onClick={() => browse({ games: [g.id] })}>
              <GameMark id={g.id} size={42} />
              <span className="gtile-t">
                <b>{g.name}</b>
                <span className="muted small">
                  {countGame(g.id)} {countGame(g.id) === 1 ? 'Problem' : 'Probleme'}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="wrap sec" aria-labelledby="h-types">
        <h2 id="h-types">Nach Problemtyp</h2>
        <div className="types">
          {TYPES.map((t) => (
            <button key={t.id} type="button" className="chip big" onClick={() => browse({ types: [t.id] })}>
              {t.name}
              <span className="cnt">{countType(t.id)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="wrap sec" aria-labelledby="h-trend">
        <h2 id="h-trend">Gerade häufig gesucht</h2>
        <div className="minis">
          {trending.map((p) => (
            <MiniProblem key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="wrap sec split" aria-labelledby="h-top">
        <div className="topteaser card">
          <div className="sec-head">
            <h2 id="h-top">Top-Helfer:innen im {month.name}</h2>
            <span className="pill">
              <Gift size={15} aria-hidden="true" /> noch {month.daysLeft} Tage
            </span>
          </div>
          <p className="muted">Wer Lösungen teilt, die gut bewertet und oft genutzt werden, sammelt Hilfe-Punkte. Die besten drei gewinnen Preise.</p>
          <ol className="toplist">
            {board.map(({ a, points }, i) => (
              <li key={a.id}>
                <span className={`medal m${i + 1}`}>{i + 1}</span>
                <Avatar name={a.name} authorId={a.id} size={36} />
                <span className="toplist-n">
                  <Link to={`#profil-${a.id}`}>{a.name}</Link>
                  <TopBadge authorId={a.id} />
                </span>
                <span className="toplist-p">
                  <b>{num(points)}</b> Punkte
                </span>
                <span className="toplist-prize">{prizes[i]}</span>
              </li>
            ))}
          </ol>
          <Link to="#bestenliste" className="btn ghost sm">
            <Trophy size={16} aria-hidden="true" /> Zur Bestenliste
          </Link>
        </div>
        <AdSlot i={0} variant="box" />
      </section>
    </>
  );
}
