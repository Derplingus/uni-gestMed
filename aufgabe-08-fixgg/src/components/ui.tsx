// Kleine, wiederverwendbare Bausteine. Gleiche Bedeutung = gleiches Aussehen
// (Gesetz der Ähnlichkeit): Fehlercodes rot, Lösungen grün, KI violett, Sterne gelb.
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  BadgeCheck, BookOpen, Check, Copy, FileText, HeartHandshake, MessagesSquare, PlayCircle,
  Radio, ShieldCheck, Sprout, Trophy, Wrench, Zap, type LucideIcon,
} from 'lucide-react';
import { authorById } from '../data/authors';
import { badgeById, gameById, type Format, type Source } from '../data/meta';
import { rating1 } from '../lib/text';
import { useStore } from '../store';

const STAR_PATH = 'M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95z';
const StarSvg = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={STAR_PATH} />
  </svg>
);
const row = [0, 1, 2, 3, 4].map((i) => <StarSvg key={i} />);

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className="stars" style={{ ['--s' as string]: `${size}px` }} role="img" aria-label={`${rating1(value)} von 5 Sternen`}>
      <span className="stars-bg">{row}</span>
      <span className="stars-fg" style={{ width: `${pct}%` }}>
        {row}
      </span>
    </span>
  );
}

export function RatingLine({ rating, count, success, size = 15 }: { rating: number; count: number; success?: number; size?: number }) {
  return (
    <span className="rline">
      <Stars value={rating} size={size} />
      <b className="rnum">{rating1(rating)}</b>
      <span className="muted">({count.toLocaleString('de-DE')})</span>
      {success !== undefined && (
        <span className={`solved ${success < 50 ? 'low' : ''}`} title="Anteil der Bewertungen mit „Problem gelöst“">
          <Check size={14} strokeWidth={3} aria-hidden="true" />
          {success} % gelöst
        </span>
      )}
    </span>
  );
}

const LABELS = ['', 'Schlecht', 'Eher schlecht', 'Okay', 'Gut', 'Sehr gut'];

export function StarInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = hover || value;
  const move = (n: number) => {
    onChange(n);
    refs.current[n - 1]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(Math.min(5, (value || 0) + 1));
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      move(Math.max(1, (value || 2) - 1));
    }
  };
  return (
    <div className="starin" role="radiogroup" aria-label="Sterne vergeben" onMouseLeave={() => setHover(0)}>
      <div className="starin-row">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            ref={(el) => {
              refs.current[n - 1] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} ${n === 1 ? 'Stern' : 'Sterne'}: ${LABELS[n]}`}
            tabIndex={(value ? value === n : n === 1) ? 0 : -1}
            className={n <= shown ? 'on' : ''}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            onKeyDown={onKey}
          >
            <StarSvg />
          </button>
        ))}
      </div>
      <span className="starin-label" aria-live="polite">
        {shown ? LABELS[shown] : 'Tippe auf einen Stern'}
      </span>
    </div>
  );
}

export function CodeChip({ code, big }: { code: string; big?: boolean }) {
  return <span className={`code ${code ? '' : 'none'} ${big ? 'big' : ''}`}>{code || 'Ohne Fehlercode'}</span>;
}

export function GameMark({ id, size = 40 }: { id: string; size?: number }) {
  const g = gameById(id);
  if (!g) return null;
  return (
    <span className="gmark" style={{ ['--h' as string]: g.hue, width: size, height: size, fontSize: size * (g.short.length > 2 ? 0.3 : 0.38) }} aria-hidden="true">
      {g.short}
    </span>
  );
}

function hueOf(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

export function Avatar({ name, authorId, size = 32 }: { name: string; authorId?: string; size?: number }) {
  const a = authorId ? authorById(authorId) : undefined;
  const hue = a ? a.hue : name === 'Du' ? 150 : hueOf(name);
  const initials = name === 'Du' ? 'DU' : name.replace(/[^A-Za-zÄÖÜäöü]/g, '').slice(0, 2).toUpperCase();
  return (
    <span className={`avatar ${name === 'Du' ? 'me' : ''}`} style={{ ['--h' as string]: hue, width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
      {initials}
    </span>
  );
}

const BADGE_ICONS: Record<string, LucideIcon> = {
  gold: Wrench, top: Trophy, verifiziert: BadgeCheck, tausend: HeartHandshake,
  'stream-retter': Radio, anticheat: ShieldCheck, schnell: Zap, neu: Sprout,
};

export function BadgeIcon({ id, size = 16 }: { id: string; size?: number }) {
  const I = BADGE_ICONS[id] ?? Trophy;
  return <I size={size} aria-hidden="true" />;
}

export function Badge({ id, compact }: { id: string; compact?: boolean }) {
  const b = badgeById(id);
  if (!b) return null;
  return (
    <span className={`badge b-${id} ${compact ? 'compact' : ''}`} title={`${b.label}: ${b.desc}`}>
      <BadgeIcon id={id} size={compact ? 13 : 15} />
      {!compact && b.label}
      {compact && <span className="sr">{b.label}</span>}
    </span>
  );
}

/** Wichtigstes Abzeichen direkt hinter dem Namen. */
export function TopBadge({ authorId }: { authorId: string }) {
  const a = authorById(authorId);
  if (!a) return null;
  const id = ['gold', 'top', 'verifiziert', 'neu'].find((b) => a.badges.includes(b));
  return id ? <Badge id={id} compact /> : null;
}

const FORMAT_ICONS: Record<Format, LucideIcon> = { video: PlayCircle, guide: FileText, thread: MessagesSquare };
export function FormatIcon({ f, size = 16 }: { f: Format; size?: number }) {
  const I = FORMAT_ICONS[f];
  return <I size={size} aria-hidden="true" />;
}

export function SourceLabel({ source }: { source: Source }) {
  return (
    <span className="src">
      {source === 'FixGG' ? <BookOpen size={14} aria-hidden="true" /> : null}
      {source === 'FixGG' ? 'Direkt auf FixGG' : `von ${source}`}
    </span>
  );
}

/** **fett** und *kursiv* in KI-Antworten und Hinweisen. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('*') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p,
      )}
    </>
  );
}

export function CopyButton({ text, label = 'Kopieren' }: { text: string; label?: string }) {
  const { toast } = useStore();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignorieren */
      }
      ta.remove();
    }
    setDone(true);
    toast('In die Zwischenablage kopiert');
    window.setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" className="btn ghost sm copy" onClick={copy} aria-label={`${label}: ${text}`}>
      {done ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {done ? 'Kopiert' : label}
    </button>
  );
}

export function Skeleton({ h = 16, w = '100%', r = 8 }: { h?: number; w?: number | string; r?: number }) {
  return <span className="skel" style={{ height: h, width: w, borderRadius: r }} aria-hidden="true" />;
}

export function Empty({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-ic" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.tone}`}>
          {t.tone === 'ok' ? <Check size={16} aria-hidden="true" /> : null}
          {t.text}
        </div>
      ))}
    </div>
  );
}
