import { ChevronRight } from 'lucide-react';
import { Link } from '../router';

export interface Crumb {
  label: string;
  to?: string;
  onClick?: () => void;
}

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Brotkrümelnavigation">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`}>
              {last ? (
                <span aria-current="page">{c.label}</span>
              ) : c.to ? (
                <Link to={c.to}>{c.label}</Link>
              ) : (
                <button type="button" className="link" onClick={c.onClick}>
                  {c.label}
                </button>
              )}
              {!last && <ChevronRight size={14} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
