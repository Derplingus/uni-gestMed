import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { gameById } from '../data/meta';
import { suggest } from '../lib/search';
import { go } from '../router';
import { useStore, type SearchMode } from '../store';
import { CodeChip } from './ui';

const KI_EXAMPLES = [
  // Bewusst nicht das Beispiel aus Testaufgabe 3, damit Testpersonen eigene Worte finden
  'Mein Spiel ruckelt, obwohl die FPS hoch sind',
  'Valorant startet nach dem Windows-Update nicht mehr',
  'Meine Freunde hören mich in Discord nicht',
];

/** Schmale Bildschirme bekommen kürzere Platzhaltertexte. */
function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(max-width: 760px)');
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return narrow;
}

interface Props {
  variant: 'hero' | 'compact' | 'page';
  autoFocus?: boolean;
}

export function SearchBar({ variant, autoFocus }: Props) {
  const { q, mode, setMode, runSearch } = useStore();
  const [text, setText] = useState(variant === 'page' ? q : '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const narrow = useNarrow();

  // Suchseite: Feld zeigt immer die aktuelle Suche
  useEffect(() => {
    if (variant === 'page') setText(q);
  }, [q, variant]);

  useEffect(() => {
    if (autoFocus) input.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  const items = useMemo(() => (mode === 'text' ? suggest(text) : []), [text, mode]);
  const showKiExamples = mode === 'ki' && open && !text.trim() && variant !== 'compact';
  const showSugg = mode === 'text' && open && items.length > 0;

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    setOpen(false);
    if (mode === 'ki' && !text.trim()) {
      input.current?.focus();
      setOpen(true);
      return;
    }
    input.current?.blur();
    runSearch(text, mode);
    if (variant !== 'page') setText('');
  };

  const pick = (i: number) => {
    const p = items[i];
    if (!p) return;
    setOpen(false);
    setText(variant === 'page' ? text : '');
    input.current?.blur();
    go(`#problem-${p.id}`);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (!showSugg) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % (items.length + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length : a - 1));
    } else if (e.key === 'Enter' && active >= 0 && active < items.length) {
      e.preventDefault();
      pick(active);
    }
  };

  const switchMode = (m: SearchMode) => {
    setMode(m);
    setActive(-1);
    input.current?.focus();
    setOpen(true);
  };

  const short = variant === 'compact' || narrow;
  const placeholder =
    mode === 'ki'
      ? short
        ? 'Problem beschreiben …'
        : 'Beschreib dein Problem in eigenen Worten …'
      : short
        ? 'Fehlercode oder Stichwort'
        : 'Fehlercode oder Stichwort, z. B. Exit Code 1';

  return (
    <div className={`sb sb-${variant} ${mode === 'ki' ? 'is-ki' : ''}`}>
      {variant !== 'compact' && (
        <div className="seg" role="group" aria-label="Suchart">
          <button type="button" aria-pressed={mode === 'text'} onClick={() => switchMode('text')}>
            <Search size={16} aria-hidden="true" /> Fehlercode &amp; Stichwort
          </button>
          <button type="button" className="seg-ki" aria-pressed={mode === 'ki'} onClick={() => switchMode('ki')}>
            <Sparkles size={16} aria-hidden="true" /> KI-Suche
          </button>
        </div>
      )}
      <form className="sb-form" role="search" onSubmit={submit}>
        {variant === 'compact' ? (
          <button
            type="button"
            className={`sb-mode ${mode === 'ki' ? 'on' : ''}`}
            aria-pressed={mode === 'ki'}
            title={mode === 'ki' ? 'KI-Suche aktiv: zur Stichwortsuche wechseln' : 'Zur KI-Suche wechseln'}
            onClick={() => switchMode(mode === 'ki' ? 'text' : 'ki')}
          >
            {mode === 'ki' ? <Sparkles size={17} aria-hidden="true" /> : <Search size={17} aria-hidden="true" />}
            <span className="sr">{mode === 'ki' ? 'KI-Suche aktiv' : 'Stichwortsuche aktiv'}</span>
          </button>
        ) : (
          <span className="sb-ic" aria-hidden="true">
            {mode === 'ki' ? <Sparkles size={20} /> : <Search size={20} />}
          </span>
        )}
        <input
          ref={input}
          id={`sb-${variant}`}
          type="search"
          value={text}
          placeholder={placeholder}
          aria-label={mode === 'ki' ? 'Problem für die KI-Suche beschreiben' : 'Nach Fehlercode oder Stichwort suchen'}
          role="combobox"
          aria-expanded={showSugg || showKiExamples}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showSugg && active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          enterKeyHint="search"
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKey}
        />
        {text && (
          <button
            type="button"
            className="sb-clear"
            aria-label="Eingabe löschen"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setText('');
              input.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
        <button type="submit" className={`btn ${mode === 'ki' ? 'ai' : 'pri'} sb-go`}>
          {variant === 'compact' ? <ArrowRight size={18} aria-hidden="true" /> : mode === 'ki' ? 'Fragen' : 'Suchen'}
          {variant === 'compact' && <span className="sr">Suchen</span>}
        </button>

        {showSugg && (
          <ul className="sugg" id={listId} role="listbox" aria-label="Vorschläge">
            {items.map((p, i) => (
              <li
                key={p.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={active === i}
                className={active === i ? 'act' : ''}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(i)}
              >
                <CodeChip code={p.code} />
                <span className="sugg-t">{p.title}</span>
                <span className="sugg-g">{gameById(p.gameId)?.name}</span>
              </li>
            ))}
            <li
              id={`${listId}-${items.length}`}
              role="option"
              aria-selected={active === items.length}
              className={`sugg-all ${active === items.length ? 'act' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(items.length)}
              onClick={() => submit()}
            >
              <Search size={15} aria-hidden="true" /> Alle Ergebnisse für „{text.trim()}“
            </li>
          </ul>
        )}
        {showKiExamples && (
          <ul className="sugg ki" id={listId} role="listbox" aria-label="Beispiele für die KI-Suche">
            <li className="sugg-head" role="presentation">
              Beschreib, was passiert. Zum Beispiel:
            </li>
            {KI_EXAMPLES.map((ex) => (
              <li
                key={ex}
                role="option"
                aria-selected={false}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setText(ex);
                  setOpen(false);
                  runSearch(ex, 'ki');
                  if (variant !== 'page') setText('');
                }}
              >
                <Sparkles size={15} aria-hidden="true" /> {ex}
              </li>
            ))}
          </ul>
        )}
      </form>
    </div>
  );
}
