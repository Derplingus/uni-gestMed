import { useState } from 'react';
import { Ban, Gift, Plus, Star, ThumbsUp } from 'lucide-react';
import { useBoard } from '../components/Cards';
import { Avatar, BadgeIcon, TopBadge } from '../components/ui';
import { AUTHORS } from '../data/authors';
import { BADGES } from '../data/meta';
import { monthInfo, num, rating1 } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';

const PRIZES = ['150 € Gutschein', '75 € Gutschein', '50 € Gutschein'];

export function Leaderboard() {
  const { authorBonus, notBuilt } = useStore();
  const [tab, setTab] = useState<'monat' | 'gesamt'>('monat');
  const month = monthInfo();
  const monthly = useBoard();
  const allTime = AUTHORS.map((a) => ({ a, bonus: authorBonus(a.id), points: a.pointsTotal + authorBonus(a.id) })).sort((x, y) => y.points - x.points);
  const board = tab === 'monat' ? monthly : allTime;
  const podium = [board[1], board[0], board[2]];
  const anyBonus = board.some((x) => x.bonus > 0);

  return (
    <div className="wrap page lb-page">
      <header className="lb-head">
        <div>
          <h1 className="title sm">Bestenliste</h1>
          <p className="lead">
            Wer Lösungen teilt, die gut bewertet und oft genutzt werden, sammelt Hilfe-Punkte. Die besten drei im Monat gewinnen Preise.
          </p>
        </div>
        <span className="pill">
          <Gift size={15} aria-hidden="true" /> Auswertung in {month.daysLeft} {month.daysLeft === 1 ? 'Tag' : 'Tagen'}
        </span>
      </header>

      <div className="tabs" role="tablist" aria-label="Zeitraum">
        <button type="button" role="tab" aria-selected={tab === 'monat'} onClick={() => setTab('monat')}>
          {month.name}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'gesamt'} onClick={() => setTab('gesamt')}>
          Allzeit
        </button>
      </div>

      {anyBonus && (
        <p className="bonus-note" role="status">
          <ThumbsUp size={16} aria-hidden="true" /> Deine Bewertungen sind schon eingerechnet.
        </p>
      )}

      <ol className="podium" aria-label="Die ersten drei Plätze">
        {podium.map((x) => {
          if (!x) return null;
          const place = board.indexOf(x) + 1;
          return (
            <li key={x.a.id} className={`pod p${place}`}>
              <span className={`medal m${place}`} aria-label={`Platz ${place}`}>
                {place}
              </span>
              <Avatar name={x.a.name} authorId={x.a.id} size={place === 1 ? 72 : 58} />
              <Link to={`#profil-${x.a.id}`} className="pod-name">
                {x.a.name}
              </Link>
              <span className="pod-pts">
                <b>{num(x.points)}</b> Punkte
              </span>
              {x.bonus > 0 && <span className="bonus">+{x.bonus} durch dich</span>}
              {tab === 'monat' && (
                <span className="pod-prize">
                  <Gift size={14} aria-hidden="true" /> {PRIZES[place - 1]}
                </span>
              )}
              <span className="pod-base" aria-hidden="true" />
            </li>
          );
        })}
      </ol>

      <div className="lb-grid">
        <div className="card table-card">
          <table className="board">
            <caption className="sr">Rangliste {tab === 'monat' ? month.name : 'Allzeit'}</caption>
            <thead>
              <tr>
                <th scope="col">Platz</th>
                <th scope="col">Helfer:in</th>
                <th scope="col" className="hide-sm num">
                  Lösungen
                </th>
                <th scope="col" className="hide-sm num">
                  Geholfen
                </th>
                <th scope="col" className="hide-sm num">
                  Ø Sterne
                </th>
                <th scope="col" className="num">
                  Punkte
                </th>
              </tr>
            </thead>
            <tbody>
              {board.map((x, i) => (
                <tr key={x.a.id} className={i < 3 ? 'top3' : ''}>
                  <td>
                    <span className={`place ${i < 3 ? `m${i + 1}` : ''}`}>{i + 1}</span>
                  </td>
                  <td>
                    <span className="who">
                      <Avatar name={x.a.name} authorId={x.a.id} size={32} />
                      <Link to={`#profil-${x.a.id}`}>{x.a.name}</Link>
                      <TopBadge authorId={x.a.id} />
                    </span>
                  </td>
                  <td className="hide-sm num">{num(x.a.solutions)}</td>
                  <td className="hide-sm num">{num(x.a.helped)}×</td>
                  <td className="hide-sm num">{rating1(x.a.avg)}</td>
                  <td className="num">
                    <b>{num(x.points)}</b>
                    {x.bonus > 0 && <span className="bonus">+{x.bonus} durch dich</span>}
                  </td>
                </tr>
              ))}
              <tr className="me-row">
                <td>
                  <span className="place">–</span>
                </td>
                <td colSpan={4} className="me-cell">
                  <span className="who">
                    <Avatar name="Du" size={32} />
                    <span>
                      <b>Du</b>
                      <span className="muted small"> Teile eine Lösung, um Punkte zu sammeln.</span>
                    </span>
                  </span>
                </td>
                <td className="num">
                  <b>0</b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lb-side">
          <section className="card rules" aria-labelledby="rules-h">
            <h2 id="rules-h" className="h4">
              So gibt es Hilfe-Punkte
            </h2>
            <ul>
              <li>
                <span className="r-ic ok">
                  <ThumbsUp size={16} aria-hidden="true" />
                </span>
                <span>
                  <b>+10 Punkte</b>, wenn jemand bei deiner Lösung „Ja, gelöst“ angibt.
                </span>
              </li>
              <li>
                <span className="r-ic star">
                  <Star size={16} aria-hidden="true" />
                </span>
                <span>
                  <b>+5 Punkte</b> für jede 5-Sterne-Bewertung, <b>+2</b> für 4 Sterne.
                </span>
              </li>
              <li>
                <span className="r-ic err">
                  <Ban size={16} aria-hidden="true" />
                </span>
                <span>Lösungen unter 3 Sternen sammeln keine Punkte. Clickbait lohnt sich also nicht.</span>
              </li>
            </ul>
            <button type="button" className="btn pri sm full" onClick={() => notBuilt('Lösung teilen')}>
              <Plus size={16} aria-hidden="true" /> Eigene Lösung teilen
            </button>
          </section>

          <section className="card prizes" aria-labelledby="prizes-h">
            <h2 id="prizes-h" className="h4">
              Preise im {month.name.split(' ')[0]}
            </h2>
            <ul>
              <li>
                <span className="medal m1">1</span>
                <span>
                  <b>150 € Gaming-Gutschein</b>
                  <span className="muted small">und das Abzeichen „Goldener Schraubenschlüssel“</span>
                </span>
              </li>
              <li>
                <span className="medal m2">2</span>
                <b>75 € Gaming-Gutschein</b>
              </li>
              <li>
                <span className="medal m3">3</span>
                <b>50 € Gaming-Gutschein</b>
              </li>
              <li>
                <span className="medal">4–10</span>
                <b>Drei Monate werbefrei</b>
              </li>
            </ul>
            <p className="muted small">Finanziert durch die Werbeeinnahmen von FixGG.</p>
          </section>
        </div>
      </div>

      <section className="sec" aria-labelledby="badges-h">
        <h2 id="badges-h">Abzeichen</h2>
        <p className="muted">Abzeichen erscheinen neben deinem Namen und zeigen anderen, wem sie vertrauen können.</p>
        <ul className="badge-grid">
          {BADGES.map((b) => (
            <li key={b.id} className={`bcard b-${b.id}`}>
              <span className="bcard-ic">
                <BadgeIcon id={b.id} size={20} />
              </span>
              <span>
                <b>{b.label}</b>
                <span className="muted small">{b.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
