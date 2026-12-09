import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { problemById } from '../data/problems';
import { solutionById } from '../data/solutions';
import type { AIAnswer } from '../lib/ai';
import { bestSolution } from '../lib/search';
import { rating1 } from '../lib/text';
import { go } from '../router';
import { useStore } from '../store';
import { CodeChip, FormatIcon, Rich } from './ui';

/** Inhalt einer KI-Antwort; wird im Chat und in der KI-Suche verwendet. */
export function AnswerBody({ answer, onChip, onNavigate, showChips = true }: { answer: AIAnswer; onChip?: (t: string) => void; onNavigate?: () => void; showChips?: boolean }) {
  const { stats } = useStore();
  const open = (hash: string) => {
    go(hash);
    onNavigate?.();
  };
  const sol = answer.solutionId ? solutionById(answer.solutionId) : undefined;
  return (
    <div className="answer">
      {answer.paras.map((p, i) => (
        <p key={i}>
          <Rich text={p} />
        </p>
      ))}
      {answer.list && (
        <ol>
          {answer.list.map((x, i) => (
            <li key={i}>
              <Rich text={x} />
            </li>
          ))}
        </ol>
      )}
      {answer.after?.map((p, i) => (
        <p key={`a${i}`}>
          <Rich text={p} />
        </p>
      ))}
      {sol && (
        <button type="button" className="ans-sol" onClick={() => open(`#loesung-${sol.id}`)}>
          <FormatIcon f={sol.format} />
          <span className="ans-sol-t">{sol.title}</span>
          <span className="ans-sol-r">
            ★ {rating1(stats(sol).rating)}
          </span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
      {answer.problems.length > 0 && (
        <div className="ans-refs">
          <span className="lbl">{answer.kind === 'clarify' ? 'Häufige Probleme' : 'Quellen aus der Bibliothek'}</span>
          {answer.problems.map((id) => {
            const p = problemById(id);
            if (!p) return null;
            const b = bestSolution(p, stats);
            return (
              <button type="button" key={id} className="ans-ref" onClick={() => open(`#problem-${p.id}`)}>
                <CodeChip code={p.code} />
                <span className="ans-ref-t">{p.title}</span>
                {b && <span className="ans-ref-r">★ {rating1(stats(b).rating)}</span>}
              </button>
            );
          })}
        </div>
      )}
      {showChips && onChip && answer.chips && answer.chips.length > 0 && (
        <div className="chips">
          {answer.chips.map((c) => (
            <button type="button" key={c} className="chip ai" onClick={() => onChip(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChatPanel() {
  const { chatOpen, chat, typing, closeChat, sendChat, resetChat } = useStore();
  const [text, setText] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [chat, typing, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    if (window.innerWidth > 760) input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeChat();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chatOpen, closeChat]);

  if (!chatOpen) return null;

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || typing) return;
    sendChat(text);
    setText('');
  };
  const afterNav = () => {
    if (window.innerWidth <= 760) closeChat();
  };
  const lastAi = [...chat].reverse().find((m) => m.role === 'ai')?.id;

  return (
    <section className="chat" role="dialog" aria-label="KI-Assistent">
      <header className="chat-h">
        <span className="chat-av" aria-hidden="true">
          <Sparkles size={18} />
        </span>
        <div className="chat-ttl">
          <b>KI-Assistent</b>
          <span>Sucht in bewerteten Community-Lösungen</span>
        </div>
        <button type="button" className="icon-btn" onClick={resetChat} title="Neuen Chat beginnen" aria-label="Neuen Chat beginnen">
          <RotateCcw size={18} aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={closeChat} aria-label="KI-Assistent schließen">
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <div className="chat-list" ref={list} aria-live="polite">
        {chat.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className="msg me">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="msg ai">
              <AnswerBody answer={m.answer!} onChip={(t) => !typing && sendChat(t)} onNavigate={afterNav} showChips={m.id === lastAi && !typing} />
            </div>
          ),
        )}
        {typing && (
          <div className="msg ai typing" aria-label="KI schreibt">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      <form className="chat-in" onSubmit={submit}>
        <label className="sr" htmlFor="chat-text">
          Nachricht an den KI-Assistenten
        </label>
        <textarea
          id="chat-text"
          ref={input}
          rows={1}
          value={text}
          placeholder="Beschreib dein Problem …"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button type="submit" className="btn ai send" disabled={!text.trim() || typing} aria-label="Senden">
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
      <p className="chat-note">Simulierte KI im Prototyp. Antworten stützen sich auf Community-Lösungen und können Fehler enthalten.</p>
    </section>
  );
}
