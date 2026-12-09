import { useEffect, useState, type MouseEvent } from 'react';
import { Check, Pause, Play, PartyPopper } from 'lucide-react';
import { problemById } from '../data/problems';
import type { Solution } from '../data/solutions';
import { useStore } from '../store';
import { Thumb } from './Cards';
import { CodeChip, CopyButton } from './ui';

const toSec = (t: string) => {
  const [m, s] = t.split(':').map(Number);
  return m * 60 + s;
};
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

/** Video-Attrappe: Fortschritt und Kapitel laufen im Zeitraffer, es wird kein echtes Video geladen. */
export function VideoPlayer({ s }: { s: Solution }) {
  const total = toSec(s.duration ?? '0:00');
  const chapters = s.chapters ?? [];
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setT((x) => {
        if (x + 1 >= total) {
          setPlaying(false);
          return total;
        }
        return x + 1;
      });
    }, 110);
    return () => window.clearInterval(id);
  }, [playing, total]);

  let ch = 0;
  chapters.forEach(([ts], i) => {
    if (toSec(ts) <= t) ch = i;
  });
  const started = playing || t > 0;
  const toggle = () => {
    if (t >= total) setT(0);
    setPlaying((p) => !p);
  };
  const seek = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT(Math.round(((e.clientX - r.left) / r.width) * total));
  };
  const code = problemById(s.problemId)?.code ?? '';

  return (
    <div className="player">
      <button type="button" className="player-screen" onClick={toggle} aria-label={playing ? 'Video pausieren' : 'Video abspielen'}>
        {started ? (
          <span className="player-live">
            {code && <CodeChip code={code} />}
            <span className="player-ch">{chapters[ch]?.[1]}</span>
            <span className="player-sub">
              Kapitel {ch + 1} von {chapters.length}
            </span>
            {!playing && (
              <span className="player-mid" aria-hidden="true">
                <Play size={30} fill="currentColor" />
              </span>
            )}
          </span>
        ) : (
          <Thumb s={s} big />
        )}
        <span className="player-tag">Videovorschau im Prototyp</span>
      </button>
      <div className="player-bar">
        <button type="button" className="icon-btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Abspielen'}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <span className="player-time">
          {fmt(t)} / {s.duration}
        </span>
        <div className="track" onClick={seek} role="slider" aria-label="Wiedergabeposition" aria-valuemin={0} aria-valuemax={total} aria-valuenow={t} aria-valuetext={fmt(t)} tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setT((x) => Math.min(total, x + 10));
            if (e.key === 'ArrowLeft') setT((x) => Math.max(0, x - 10));
          }}
        >
          <span className="track-fill" style={{ width: `${(t / total) * 100}%` }} />
          {chapters.map(([ts]) => (
            <span key={ts} className="track-mark" style={{ left: `${(toSec(ts) / total) * 100}%` }} />
          ))}
        </div>
      </div>
      {chapters.length > 0 && (
        <ol className="chapters" aria-label="Kapitel">
          {chapters.map(([ts, label], i) => (
            <li key={ts}>
              <button
                type="button"
                className={started && i === ch ? 'on' : ''}
                onClick={() => {
                  setT(toSec(ts));
                  setPlaying(true);
                }}
              >
                <span className="ts">{ts}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function Steps({ s, onDone }: { s: Solution; onDone: () => void }) {
  const { checked, toggleStep } = useStore();
  const done = checked[s.id] ?? [];
  const n = s.steps.length;
  return (
    <section className="steps card" aria-labelledby="steps-h">
      <div className="steps-head">
        <h2 id="steps-h">{s.format === 'video' ? 'Die Schritte aus dem Video zum Abhaken' : `In ${n} Schritten zur Lösung`}</h2>
        <span className="muted small">
          {done.length} von {n} erledigt
        </span>
      </div>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${(done.length / n) * 100}%` }} />
      </div>
      <ol className="step-list">
        {s.steps.map((st, i) => {
          const isDone = done.includes(i);
          return (
            <li key={i} className={isDone ? 'done' : ''}>
              <label className="step-check">
                <input type="checkbox" checked={isDone} onChange={() => toggleStep(s.id, i)} />
                <span className="box" aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span className="sr">
                  Schritt {i + 1} erledigt: {st.t}
                </span>
              </label>
              <div className="step-body">
                <b>
                  <span className="step-n">{i + 1}.</span> {st.t}
                </b>
                <p>{st.d}</p>
                {st.c && (
                  <div className="cmd">
                    <code>{st.c}</code>
                    <CopyButton text={st.c} />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {done.length === n && (
        <div className="steps-done">
          <PartyPopper size={20} aria-hidden="true" />
          <span>Alle Schritte erledigt. Hat es geklappt?</span>
          <button type="button" className="btn pri sm" onClick={onDone}>
            Jetzt bewerten
          </button>
        </div>
      )}
    </section>
  );
}
