import { Home, Plus, RotateCcw, Search, Sparkles, Trophy, Wrench } from 'lucide-react';
import { solutionById } from '../data/solutions';
import { Link, type Route } from '../router';
import { useStore } from '../store';
import { SearchBar } from './SearchBar';
import { Avatar } from './ui';

export function Logo() {
  return (
    <span className="logo-in">
      <span className="logo-mark" aria-hidden="true">
        <Wrench size={18} strokeWidth={2.6} />
      </span>
      <span className="logo-word">FixGG</span>
    </span>
  );
}

/** Problem-Kontext der aktuellen Seite, damit der KI-Assistent passend begrüßt. */
export const ctxOf = (route: Route) => (route.name === 'problem' ? route.id : route.name === 'loesung' ? solutionById(route.id)?.problemId : undefined);

export function Header({ route }: { route: Route }) {
  const { openChat, notBuilt } = useStore();
  const showSearch = route.name !== 'start' && route.name !== 'suche';
  return (
    <header className="hdr">
      <div className="hdr-in wrap">
        <Link to="#start" className="logo" aria-label="FixGG – zur Startseite">
          <Logo />
        </Link>
        {showSearch && (
          <div className="hdr-search">
            <SearchBar variant="compact" />
          </div>
        )}
        <nav className="nav" aria-label="Hauptnavigation">
          <Link to="#start" aria-current={route.name === 'start' ? 'page' : undefined}>
            Entdecken
          </Link>
          <Link to="#bestenliste" aria-current={route.name === 'bestenliste' ? 'page' : undefined}>
            Bestenliste
          </Link>
          <button type="button" className="nav-ai" onClick={() => openChat(ctxOf(route))}>
            <Sparkles size={16} aria-hidden="true" /> KI-Assistent
          </button>
        </nav>
        <div className="hdr-end">
          {route.name !== 'suche' && (
            <Link to="#suche" className="icon-btn only-mobile" aria-label="Suche öffnen">
              <Search size={20} aria-hidden="true" />
            </Link>
          )}
          <button type="button" className="btn ghost sm hide-mobile" onClick={() => notBuilt('Lösung teilen')}>
            <Plus size={16} aria-hidden="true" /> Lösung teilen
          </button>
          <button type="button" className="me" aria-label="Dein Profil" onClick={() => notBuilt('Dein Profil')}>
            <Avatar name="Du" size={34} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function BottomNav({ route }: { route: Route }) {
  const { openChat, chatOpen } = useStore();
  const cur = (n: string) => (route.name === n && !chatOpen ? 'page' : undefined);
  return (
    <nav className="bnav" aria-label="Navigation">
      <Link to="#start" aria-current={cur('start')}>
        <Home size={22} aria-hidden="true" />
        Start
      </Link>
      <Link to="#suche" aria-current={cur('suche')}>
        <Search size={22} aria-hidden="true" />
        Suche
      </Link>
      <button type="button" className="bnav-ai" aria-pressed={chatOpen} onClick={() => openChat(ctxOf(route))}>
        <Sparkles size={22} aria-hidden="true" />
        KI-Assistent
      </button>
      <Link to="#bestenliste" aria-current={cur('bestenliste')}>
        <Trophy size={22} aria-hidden="true" />
        Bestenliste
      </Link>
    </nav>
  );
}

export function ChatFab({ route }: { route: Route }) {
  const { openChat, chatOpen } = useStore();
  if (chatOpen) return null;
  return (
    <button type="button" className="fab" onClick={() => openChat(ctxOf(route))}>
      <Sparkles size={22} aria-hidden="true" />
      <span className="fab-l">KI-Assistent fragen</span>
    </button>
  );
}

export function Footer({ onReset }: { onReset: () => void }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Logo />
          <p>Lösungen für Fehlercodes aus Gaming und Streaming, gesammelt von YouTube, Reddit, Foren und der Community.</p>
        </div>
        <div className="foot-meta">
          <p>Klickbarer Prototyp für einen Usability-Test. Alle Fehlercodes, Lösungen, Namen und Anzeigen sind Beispieldaten; die KI-Antworten sind simuliert.</p>
          <p>Werbung finanziert die Monatspreise für Top-Helfer:innen.</p>
          <button type="button" className="btn ghost sm" onClick={onReset}>
            <RotateCcw size={15} aria-hidden="true" /> Prototyp zurücksetzen
          </button>
        </div>
      </div>
    </footer>
  );
}
