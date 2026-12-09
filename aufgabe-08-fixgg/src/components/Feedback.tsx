import { useState, type FormEvent } from 'react';
import { CheckCircle2, Flag, MessageSquarePlus, Reply as ReplyIcon, ThumbsDown, ThumbsUp, Check } from 'lucide-react';
import { authorById } from '../data/authors';
import { commentsFor, type Comment } from '../data/comments';
import { solutionsFor, type Solution } from '../data/solutions';
import { rating1 } from '../lib/text';
import { Link } from '../router';
import { useStore } from '../store';
import { Avatar, Empty, StarInput, Stars, TopBadge } from './ui';

/** Kernstück des Test-Pfads: Sterne vergeben, „gelöst?“ beantworten, optional kommentieren. */
export function RatingPanel({ s }: { s: Solution }) {
  const { ratings, rate, addComment, stats, pointsFor } = useStore();
  const existing = ratings[s.id];
  const [editing, setEditing] = useState(!existing);
  const [stars, setStars] = useState(existing?.stars ?? 0);
  const [solved, setSolved] = useState<boolean | null>(existing?.solved ?? null);
  const [text, setText] = useState('');
  const [tried, setTried] = useState(false);
  const author = authorById(s.authorId)!;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!stars) {
      setTried(true);
      return;
    }
    rate(s.id, stars, solved);
    if (text.trim().length >= 3) addComment(s.id, text.trim(), solved === true, stars);
    setText('');
    setEditing(false);
  };

  if (existing && !editing) {
    const pts = pointsFor(s, existing);
    const st = stats(s);
    const next = solutionsFor(s.problemId)
      .filter((x) => x.id !== s.id && !x.warning)
      .sort((a, b) => stats(b).rating - stats(a).rating)[0];
    return (
      <section id="bewerten" className="rate card is-done" aria-live="polite">
        <div className="rate-ok">
          <CheckCircle2 size={34} aria-hidden="true" />
          <div>
            <h2>Danke für deine Bewertung!</h2>
            <p className="rate-given">
              Du hast <Stars value={existing.stars} size={18} /> vergeben
              {existing.solved === true ? ' und dein Problem ist gelöst.' : existing.solved === false ? ', aber dein Problem ist noch nicht gelöst.' : '.'}
            </p>
          </div>
        </div>
        <p>
          Die Anleitung steht jetzt bei <b>{rating1(st.rating)} Sternen</b> aus {st.ratings.toLocaleString('de-DE')} Bewertungen.
          {pts > 0 && (
            <>
              {' '}
              {author.name} bekommt dafür <b className="pts">+{pts} Hilfe-Punkte</b> in der Bestenliste.
            </>
          )}
        </p>
        {existing.solved === false && next && (
          <div className="rate-next">
            <span>Probier als Nächstes:</span>
            <Link to={`#loesung-${next.id}`}>{next.title}</Link>
            <span className="muted">★ {rating1(stats(next).rating)}</span>
          </div>
        )}
        <div className="row-actions">
          <button type="button" className="btn ghost sm" onClick={() => setEditing(true)}>
            Bewertung ändern
          </button>
          <Link to={`#problem-${s.problemId}`} className="btn ghost sm">
            Alle Lösungen zu diesem Fehler
          </Link>
          <Link to="#bestenliste" className="btn ghost sm">
            Zur Bestenliste
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="bewerten" className="rate card" aria-labelledby="rate-h">
      <h2 id="rate-h">Wie hilfreich war diese Anleitung?</h2>
      <p className="muted">Deine Sterne entscheiden mit, welche Lösung andere zuerst sehen.</p>
      <form onSubmit={submit} noValidate>
        <fieldset className="rate-q">
          <legend>Deine Sterne</legend>
          <StarInput
            value={stars}
            onChange={(n) => {
              setStars(n);
              setTried(false);
            }}
          />
          {tried && !stars && (
            <p className="err" role="alert">
              Bitte wähle zuerst 1 bis 5 Sterne.
            </p>
          )}
        </fieldset>
        <fieldset className="rate-q">
          <legend>Hat sie dein Problem gelöst?</legend>
          <div className="yn">
            <button type="button" aria-pressed={solved === true} onClick={() => setSolved(solved === true ? null : true)}>
              <ThumbsUp size={17} aria-hidden="true" /> Ja, gelöst
            </button>
            <button type="button" aria-pressed={solved === false} onClick={() => setSolved(solved === false ? null : false)}>
              <ThumbsDown size={17} aria-hidden="true" /> Nein
            </button>
          </div>
        </fieldset>
        <div className="rate-q">
          <label htmlFor="rate-text">
            Kurzer Kommentar <span className="muted">(optional)</span>
          </label>
          <textarea id="rate-text" rows={2} value={text} placeholder="Was hat geholfen, was hat gefehlt?" onChange={(e) => setText(e.target.value)} />
        </div>
        <div className="row-actions">
          <button type="submit" className={`btn pri ${stars ? '' : 'soft'}`}>
            Bewertung abschicken
          </button>
          {existing && (
            <button type="button" className="btn ghost" onClick={() => setEditing(false)}>
              Abbrechen
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

function CommentItem({ c, s }: { c: Comment; s: Solution }) {
  const { liked, toggleLike, replies, addReply, notBuilt } = useStore();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const all = [...(c.replies ?? []), ...(replies[c.id] ?? [])];
  const isLiked = !!liked[c.id];
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 2) return;
    addReply(c.id, text.trim());
    setText('');
    setOpen(false);
  };
  return (
    <li className={`cmt ${c.mine ? 'mine' : ''}`}>
      <Avatar name={c.author} authorId={c.authorId} size={36} />
      <div className="cmt-body">
        <div className="cmt-head">
          {c.authorId ? <Link to={`#profil-${c.authorId}`}>{c.author}</Link> : <b>{c.author}</b>}
          {c.authorId === s.authorId && <span className="tag author">Autor:in</span>}
          <span className="muted small">{c.ago}</span>
        </div>
        {(c.worked || c.stars) && (
          <div className="cmt-flags">
            {c.stars ? <Stars value={c.stars} size={13} /> : null}
            {c.worked && (
              <span className="solved">
                <Check size={13} strokeWidth={3} aria-hidden="true" /> Hat bei mir funktioniert
              </span>
            )}
          </div>
        )}
        <p>{c.text}</p>
        <div className="cmt-act">
          <button type="button" aria-pressed={isLiked} onClick={() => toggleLike(c.id)}>
            <ThumbsUp size={15} aria-hidden="true" /> {c.likes + (isLiked ? 1 : 0)}
            <span className="sr">Hilfreich</span>
          </button>
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <ReplyIcon size={15} aria-hidden="true" /> Antworten
          </button>
          <button type="button" onClick={() => notBuilt('Melden')}>
            <Flag size={15} aria-hidden="true" /> Melden
          </button>
        </div>
        {all.length > 0 && (
          <ul className="replies">
            {all.map((r) => (
              <li key={r.id} className="cmt reply">
                <Avatar name={r.author} authorId={r.authorId} size={28} />
                <div className="cmt-body">
                  <div className="cmt-head">
                    {r.authorId ? <Link to={`#profil-${r.authorId}`}>{r.author}</Link> : <b>{r.author}</b>}
                    {r.authorId === s.authorId && <span className="tag author">Autor:in</span>}
                    {r.authorId && r.authorId !== s.authorId && <TopBadge authorId={r.authorId} />}
                    <span className="muted small">{r.ago}</span>
                  </div>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        {open && (
          <form className="reply-form" onSubmit={send}>
            <label className="sr" htmlFor={`r-${c.id}`}>
              Antwort an {c.author}
            </label>
            <input id={`r-${c.id}`} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Antwort an ${c.author} …`} autoFocus />
            <button type="submit" className="btn pri sm">
              Senden
            </button>
          </form>
        )}
      </div>
    </li>
  );
}

export function Comments({ s }: { s: Solution }) {
  const { added, addComment, toast } = useStore();
  const [sort, setSort] = useState<'top' | 'new'>('top');
  const [text, setText] = useState('');
  const [worked, setWorked] = useState(false);
  const [error, setError] = useState('');
  const base = commentsFor(s.id);
  const mine = added[s.id] ?? [];
  const list = [...mine, ...(sort === 'top' ? [...base].sort((a, b) => b.likes - a.likes) : base)];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 3) {
      setError('Bitte schreib mindestens 3 Zeichen.');
      return;
    }
    addComment(s.id, text.trim(), worked);
    setText('');
    setWorked(false);
    setError('');
    toast('Kommentar veröffentlicht');
  };

  return (
    <section className="cmts" id="kommentare" aria-labelledby="cmts-h">
      <div className="sec-head">
        <h2 id="cmts-h">Kommentare ({list.length})</h2>
        {list.length > 1 && (
          <div className="seg small" role="group" aria-label="Kommentare sortieren">
            <button type="button" aria-pressed={sort === 'top'} onClick={() => setSort('top')}>
              Hilfreichste
            </button>
            <button type="button" aria-pressed={sort === 'new'} onClick={() => setSort('new')}>
              Neueste
            </button>
          </div>
        )}
      </div>
      <form className="cmt-form card" onSubmit={submit} noValidate>
        <Avatar name="Du" size={36} />
        <div className="cmt-form-main">
          <label className="sr" htmlFor="cmt-text">
            Kommentar schreiben
          </label>
          <textarea
            id="cmt-text"
            rows={2}
            value={text}
            placeholder="Teile deine Erfahrung oder stell eine Frage …"
            aria-invalid={!!error}
            aria-describedby={error ? 'cmt-err' : undefined}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
          />
          {error && (
            <p className="err" id="cmt-err" role="alert">
              {error}
            </p>
          )}
          <div className="cmt-form-row">
            <label className="check">
              <input type="checkbox" checked={worked} onChange={(e) => setWorked(e.target.checked)} />
              <span className="box" aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
              Hat bei mir funktioniert
            </label>
            <button type="submit" className="btn pri sm">
              <MessageSquarePlus size={16} aria-hidden="true" /> Kommentieren
            </button>
          </div>
        </div>
      </form>
      {list.length === 0 ? (
        <Empty icon={<MessageSquarePlus size={26} />} title="Noch keine Kommentare">
          <p className="muted">Schreib als Erste:r, ob die Lösung bei dir funktioniert hat.</p>
        </Empty>
      ) : (
        <ul className="cmt-list">
          {list.map((c) => (
            <CommentItem key={c.id} c={c} s={s} />
          ))}
        </ul>
      )}
    </section>
  );
}
