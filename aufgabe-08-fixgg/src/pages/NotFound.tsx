import { SearchX } from 'lucide-react';
import { Empty } from '../components/ui';
import { Link } from '../router';

export function NotFound() {
  return (
    <div className="wrap page">
      <Empty icon={<SearchX size={28} />} title="Seite nicht gefunden">
        <p className="muted">Diese Seite gibt es im Prototyp nicht. Über die Suche findest du alle Fehlercodes.</p>
        <div className="row-actions center">
          <Link to="#start" className="btn pri">
            Zur Startseite
          </Link>
          <Link to="#suche" className="btn ghost">
            Zur Suche
          </Link>
        </div>
      </Empty>
    </div>
  );
}
