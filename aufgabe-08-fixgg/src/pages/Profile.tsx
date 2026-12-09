import { BadgeCheck, CalendarDays, Trophy } from 'lucide-react';
import { SolutionCard, useBoard } from '../components/Cards';
import { Crumbs } from '../components/Crumbs';
import { Avatar, Badge, Empty, GameMark } from '../components/ui';
import { authorById } from '../data/authors';
import { gameById } from '../data/meta';
import { num, rating1 } from '../lib/text';
import { solutionsByAuthor, useStore } from '../store';
import { NotFound } from './NotFound';

export function ProfilePage({ id }: { id: string }) {
  const a = authorById(id);
  const { stats, authorBonus } = useStore();
  const board = useBoard();
  if (!a) return <NotFound />;

  const rank = board.findIndex((x) => x.a.id === a.id) + 1;
  const month = new Date().toLocaleDateString('de-DE', { month: 'long' });
  const bonus = authorBonus(a.id);
  const sols = solutionsByAuthor(a.id).sort((x, y) => stats(y).rating - stats(x).rating);

  return (
    <div className="wrap page prof-page">
      <Crumbs items={[{ label: 'Start', to: '#start' }, { label: 'Bestenliste', to: '#bestenliste' }, { label: a.name }]} />
      <header className="prof card">
        <Avatar name={a.name} authorId={a.id} size={88} />
        <div className="prof-main">
          <h1 className="title sm">
            {a.name}
            {a.verified && <BadgeCheck size={24} className="verified" aria-label="Verifizierter Creator-Kanal" />}
          </h1>
          <p>{a.bio}</p>
          <div className="prof-meta">
            <span className="muted small">
              <CalendarDays size={14} aria-hidden="true" /> Dabei seit {a.since}
            </span>
            <span className="muted small">Hilft vor allem bei</span>
            {a.focus.map((g) => (
              <span key={g} className="tag game">
                <GameMark id={g} size={18} />
                {gameById(g)?.name}
              </span>
            ))}
          </div>
        </div>
        <div className="prof-rank">
          <Trophy size={20} aria-hidden="true" />
          <span>
            <b>Platz {rank}</b>
            <span className="muted small">im {month}</span>
          </span>
        </div>
      </header>

      <dl className="pstats">
        <div>
          <dt>Lösungen</dt>
          <dd>{num(a.solutions)}</dd>
        </div>
        <div>
          <dt>Geholfen</dt>
          <dd>{num(a.helped)}×</dd>
        </div>
        <div>
          <dt>Ø Bewertung</dt>
          <dd>{rating1(a.avg)} ★</dd>
        </div>
        <div>
          <dt>Punkte im {month}</dt>
          <dd>
            {num(a.pointsMonth + bonus)}
            {bonus > 0 && <span className="bonus">+{bonus} durch dich</span>}
          </dd>
        </div>
      </dl>

      <section className="sec" aria-labelledby="pb-h">
        <h2 id="pb-h">Abzeichen</h2>
        <div className="badges">
          {a.badges.map((b) => (
            <Badge key={b} id={b} />
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="ps-h">
        <h2 id="ps-h">Beliebteste Lösungen</h2>
        {sols.length ? (
          <>
            <div className="sol-list">
              {sols.map((s) => (
                <SolutionCard key={s.id} s={s} showProblem />
              ))}
            </div>
            <p className="muted small proto-note">Im Prototyp sind nur einige Beispiel-Lösungen hinterlegt.</p>
          </>
        ) : (
          <Empty icon={<Trophy size={26} />} title="Noch keine Lösungen im Prototyp" />
        )}
      </section>
    </div>
  );
}
