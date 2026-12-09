import { Component, useState, type ErrorInfo, type ReactNode } from 'react';
import { ChatPanel } from './components/Chat';
import { BottomNav, ChatFab, Footer, Header } from './components/Layout';
import { Toasts } from './components/ui';
import { Home } from './pages/Home';
import { Leaderboard } from './pages/Leaderboard';
import { NotFound } from './pages/NotFound';
import { ProblemPage } from './pages/Problem';
import { ProfilePage } from './pages/Profile';
import { SearchPage } from './pages/Search';
import { SolutionPage } from './pages/Solution';
import { go, useRoute, type Route } from './router';
import { StoreProvider } from './store';

class ErrorBoundary extends Component<{ children: ReactNode; resetKey: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }
  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="wrap page">
        <div className="empty">
          <h1 className="h2">Hier ist etwas schiefgelaufen</h1>
          <p className="muted">Der Prototyp ist auf einen Fehler gestoßen. Lade die Seite neu oder geh zurück zur Startseite.</p>
          <div className="row-actions center">
            <button type="button" className="btn pri" onClick={() => location.reload()}>
              Neu laden
            </button>
            <button type="button" className="btn ghost" onClick={() => go('#start')}>
              Zur Startseite
            </button>
          </div>
        </div>
      </div>
    );
  }
}

function Page({ route }: { route: Route }) {
  switch (route.name) {
    case 'start':
      return <Home />;
    case 'suche':
      return <SearchPage />;
    case 'bestenliste':
      return <Leaderboard />;
    case 'problem':
      return <ProblemPage key={route.id} id={route.id} />;
    case 'loesung':
      return <SolutionPage key={route.id} id={route.id} />;
    case 'profil':
      return <ProfilePage key={route.id} id={route.id} />;
    default:
      return <NotFound />;
  }
}

function Shell({ onReset }: { onReset: () => void }) {
  const route = useRoute();
  const key = 'id' in route ? `${route.name}-${route.id}` : route.name;
  return (
    <>
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Zum Inhalt springen
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1} className={`main r-${route.name}`}>
        <ErrorBoundary resetKey={key}>
          <Page route={route} />
        </ErrorBoundary>
      </main>
      <Footer onReset={onReset} />
      <BottomNav route={route} />
      <ChatFab route={route} />
      <ChatPanel />
      <Toasts />
    </>
  );
}

export function App() {
  // „Prototyp zurücksetzen“ baut den Speicher neu auf: jede Testperson startet mit dem gleichen Stand
  const [epoch, setEpoch] = useState(0);
  const reset = () => {
    go('#start');
    setEpoch((e) => e + 1);
    window.scrollTo({ top: 0 });
  };
  return (
    <StoreProvider key={epoch}>
      <Shell onReset={reset} />
    </StoreProvider>
  );
}
