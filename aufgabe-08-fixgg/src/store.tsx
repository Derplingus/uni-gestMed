// App-Zustand im Arbeitsspeicher: Suche, Bewertungen, Kommentare, Chat, Hinweise.
// Bewusst ohne localStorage: Jede Testperson startet nach dem Neuladen mit dem gleichen Stand.
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Comment, Reply } from './data/comments';
import { problemById } from './data/problems';
import { SOLUTIONS, solutionById, type Solution } from './data/solutions';
import { askAI, greeting, type AIAnswer } from './lib/ai';
import { EMPTY_FILTERS, type Filters, type SortKey, type Stats, type StatsFn } from './lib/search';
import { go } from './router';

export type SearchMode = 'text' | 'ki';
export interface UserRating {
  stars: number;
  solved: boolean | null;
}
export interface ChatMsg {
  id: string;
  role: 'ai' | 'user';
  text?: string;
  answer?: AIAnswer;
}
export interface Toast {
  id: number;
  text: string;
  tone: 'ok' | 'info';
}

interface Store {
  q: string;
  qMode: SearchMode; // Art der zuletzt ausgeführten Suche (mode = Umschalter im Suchfeld)
  mode: SearchMode;
  filters: Filters;
  sort: SortKey;
  searchKey: number;
  setMode: (m: SearchMode) => void;
  runSearch: (q: string, mode: SearchMode) => void;
  browse: (patch: Partial<Filters>) => void;
  setFilters: (f: Filters) => void;
  setSort: (s: SortKey) => void;

  ratings: Record<string, UserRating>;
  rate: (solutionId: string, stars: number, solved: boolean | null) => void;
  stats: StatsFn;
  pointsFor: (s: Solution, r: UserRating) => number;
  authorBonus: (authorId: string) => number;

  added: Record<string, Comment[]>;
  addComment: (solutionId: string, text: string, worked: boolean, stars?: number) => void;
  replies: Record<string, Reply[]>;
  addReply: (commentId: string, text: string) => void;
  liked: Record<string, boolean>;
  toggleLike: (commentId: string) => void;

  checked: Record<string, number[]>;
  toggleStep: (solutionId: string, i: number) => void;

  chatOpen: boolean;
  chat: ChatMsg[];
  typing: boolean;
  openChat: (ctxProblemId?: string, ask?: string) => void;
  closeChat: () => void;
  sendChat: (text: string) => void;
  resetChat: () => void;

  toasts: Toast[];
  toast: (text: string, tone?: 'ok' | 'info') => void;
  notBuilt: (what?: string) => void;
}

const Ctx = createContext<Store | null>(null);

let seq = 0;
const uid = (p: string) => `${p}${++seq}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [q, setQ] = useState('');
  const [qMode, setQMode] = useState<SearchMode>('text');
  const [mode, setMode] = useState<SearchMode>('text');
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortKey>('relevanz');
  const [searchKey, setSearchKey] = useState(0);

  const [ratings, setRatings] = useState<Record<string, UserRating>>({});
  const [added, setAdded] = useState<Record<string, Comment[]>>({});
  const [replies, setReplies] = useState<Record<string, Reply[]>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, number[]>>({});

  const [chatOpen, setChatOpen] = useState(false);
  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const chatCtx = useRef<string | undefined>(undefined);
  const lastProblem = useRef<string | undefined>(undefined);
  const userHistory = useRef<string[]>([]);

  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((text: string, tone: 'ok' | 'info' = 'ok') => {
    const id = ++seq;
    setToasts((t) => [...t.slice(-2), { id, text, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  }, []);
  const notBuilt = useCallback((what = 'Diese Funktion') => toast(`${what} ist im Prototyp nicht umgesetzt.`, 'info'), [toast]);

  const stats = useCallback<StatsFn>(
    (s) => {
      const r = ratings[s.id];
      if (!r) return { rating: s.rating, ratings: s.ratings, helped: s.helped, success: s.success };
      const count = s.ratings + 1;
      const solvedVotes = Math.round((s.success / 100) * s.ratings) + (r.solved ? 1 : 0);
      const out: Stats = {
        rating: (s.rating * s.ratings + r.stars) / count,
        ratings: count,
        helped: s.helped + (r.solved ? 1 : 0),
        success: r.solved === null ? s.success : Math.round((solvedVotes / count) * 100),
      };
      return out;
    },
    [ratings],
  );
  const statsRef = useRef(stats);
  statsRef.current = stats;

  const pointsFor = useCallback((_s: Solution, r: UserRating) => (r.solved ? 10 : 0) + (r.stars === 5 ? 5 : r.stars === 4 ? 2 : 0), []);

  const authorBonus = useCallback(
    (authorId: string) =>
      Object.entries(ratings).reduce((sum, [sid, r]) => {
        const s = solutionById(sid);
        return s && s.authorId === authorId ? sum + pointsFor(s, r) : sum;
      }, 0),
    [ratings, pointsFor],
  );

  const runSearch = useCallback((text: string, m: SearchMode) => {
    setQ(text.trim());
    setQMode(m);
    setMode(m);
    setFilters(EMPTY_FILTERS);
    setSort('relevanz');
    setSearchKey((k) => k + 1);
    go('#suche');
  }, []);

  const browse = useCallback((patch: Partial<Filters>) => {
    setQ('');
    setQMode('text');
    setMode('text');
    setFilters({ ...EMPTY_FILTERS, ...patch });
    setSort('relevanz');
    setSearchKey((k) => k + 1);
    go('#suche');
  }, []);

  const rate = useCallback((solutionId: string, stars: number, solved: boolean | null) => {
    setRatings((r) => ({ ...r, [solutionId]: { stars, solved } }));
  }, []);

  const addComment = useCallback(
    (solutionId: string, text: string, worked: boolean, stars?: number) => {
      const c: Comment = { id: uid('mine'), solutionId, author: 'Du', text, ago: 'gerade eben', likes: 0, worked, stars, mine: true };
      setAdded((a) => ({ ...a, [solutionId]: [c, ...(a[solutionId] ?? [])] }));
    },
    [],
  );

  const addReply = useCallback((commentId: string, text: string) => {
    const r: Reply = { id: uid('reply'), author: 'Du', text, ago: 'gerade eben' };
    setReplies((x) => ({ ...x, [commentId]: [...(x[commentId] ?? []), r] }));
  }, []);

  const toggleLike = useCallback((commentId: string) => setLiked((l) => ({ ...l, [commentId]: !l[commentId] })), []);

  const toggleStep = useCallback((solutionId: string, i: number) => {
    setChecked((c) => {
      const cur = c[solutionId] ?? [];
      return { ...c, [solutionId]: cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i] };
    });
  }, []);

  const reply = useCallback((text: string) => {
    setTyping(true);
    const history = userHistory.current.slice(-2).join(' ');
    userHistory.current.push(text);
    window.setTimeout(
      () => {
        const answer = askAI(text, statsRef.current, { ctxProblemId: chatCtx.current, lastProblemId: lastProblem.current, history });
        if (answer.problems[0]) lastProblem.current = answer.problems[0];
        setChat((c) => [...c, { id: uid('ai'), role: 'ai', answer }]);
        setTyping(false);
      },
      850 + Math.random() * 450,
    );
  }, []);

  const sendChat = useCallback(
    (text: string) => {
      const t = text.trim();
      if (!t) return;
      setChat((c) => [...c, { id: uid('u'), role: 'user', text: t }]);
      reply(t);
    },
    [reply],
  );

  const openChat = useCallback(
    (ctxProblemId?: string, ask?: string) => {
      const changed = ctxProblemId && ctxProblemId !== chatCtx.current;
      chatCtx.current = ctxProblemId;
      if (ctxProblemId) lastProblem.current = ctxProblemId;
      setChat((c) => {
        if (!c.length) return [{ id: uid('ai'), role: 'ai', answer: greeting(ctxProblemId) }];
        if (changed && problemById(ctxProblemId!)?.faq?.length) return [...c, { id: uid('ai'), role: 'ai', answer: greeting(ctxProblemId) }];
        return c;
      });
      setChatOpen(true);
      if (ask) window.setTimeout(() => sendChat(ask), 250);
    },
    [sendChat],
  );

  const resetChat = useCallback(() => {
    userHistory.current = [];
    lastProblem.current = chatCtx.current;
    setChat([{ id: uid('ai'), role: 'ai', answer: greeting(chatCtx.current) }]);
  }, []);

  const value = useMemo<Store>(
    () => ({
      q, qMode, mode, filters, sort, searchKey, setMode, runSearch, browse, setFilters, setSort,
      ratings, rate, stats, pointsFor, authorBonus,
      added, addComment, replies, addReply, liked, toggleLike,
      checked, toggleStep,
      chatOpen, chat, typing, openChat, closeChat: () => setChatOpen(false), sendChat, resetChat,
      toasts, toast, notBuilt,
    }),
    [q, qMode, mode, filters, sort, searchKey, runSearch, browse, ratings, rate, stats, pointsFor, authorBonus, added, addComment, replies, addReply, liked, toggleLike, checked, toggleStep, chatOpen, chat, typing, openChat, sendChat, resetChat, toasts, toast, notBuilt],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider fehlt');
  return s;
}

/** Alle Lösungen eines Autors, für Profil und Bestenliste. */
export const solutionsByAuthor = (authorId: string) => SOLUTIONS.filter((s) => s.authorId === authorId);
