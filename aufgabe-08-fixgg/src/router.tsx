// Mini-Router über den URL-Hash mit einfachen Namen (#suche, #problem-van-1067 …).
// Einfache Namen funktionieren auch im Artifact-Viewer; Zurück/Vorwärts im Browser bleibt nutzbar.
import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

export type Route =
  | { name: 'start' }
  | { name: 'suche' }
  | { name: 'bestenliste' }
  | { name: 'problem'; id: string }
  | { name: 'loesung'; id: string }
  | { name: 'profil'; id: string }
  | { name: 'unbekannt' };

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '');
  if (!h || h === 'start') return { name: 'start' };
  if (h === 'suche') return { name: 'suche' };
  if (h === 'bestenliste') return { name: 'bestenliste' };
  const m = h.match(/^(problem|loesung|profil)-([a-z0-9-]+)$/);
  if (m) return { name: m[1] as 'problem' | 'loesung' | 'profil', id: m[2] };
  return { name: 'unbekannt' };
}

const positions = new Map<string, number>();
let programmatic = false;

/** Navigation aus der App heraus: merkt sich die Scrollposition für „Zurück“. */
export function go(hash: string) {
  const target = hash.startsWith('#') ? hash : `#${hash}`;
  positions.set(location.hash || '#start', window.scrollY);
  if (target === (location.hash || '#start')) {
    window.scrollTo({ top: 0 });
    return;
  }
  programmatic = true;
  location.hash = target;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  useEffect(() => {
    try {
      history.scrollRestoration = 'manual';
    } catch {
      /* nicht verfügbar */
    }
    const onChange = () => {
      const wasProgrammatic = programmatic;
      programmatic = false;
      setRoute(parse(location.hash));
      const saved = positions.get(location.hash || '#start');
      requestAnimationFrame(() => {
        window.scrollTo({ top: !wasProgrammatic && saved ? saved : 0 });
      });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** Echter Link (Mittelklick, Statusleiste), navigiert aber über go(). */
export function Link({ to, onClick, ...rest }: LinkProps) {
  const href = to.startsWith('#') ? to : `#${to}`;
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(href);
  };
  return <a href={href} onClick={handle} {...rest} />;
}
