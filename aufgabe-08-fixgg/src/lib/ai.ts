// Simulierte KI („Wizard of Oz“): erkennt Absichten in natürlicher Sprache und
// baut Antworten aus den Community-Lösungen. Im Prototyp läuft kein echtes Sprachmodell.
import { PROBLEMS, problemById, type Faq, type Problem } from '../data/problems';
import { solutionsFor } from '../data/solutions';
import { bestSolution, searchProblems, type StatsFn } from './search';
import { compact, norm, rating1 } from './text';

export interface AIAnswer {
  kind: 'match' | 'faq' | 'clarify' | 'greet' | 'thanks' | 'retry';
  paras: string[];
  list?: string[];
  after?: string[];
  problems: string[];
  solutionId?: string;
  chips?: string[];
}

const has = (n: string, ...xs: string[]) => xs.some((x) => n.includes(x));
const hasW = (n: string, ...xs: string[]) => xs.some((x) => new RegExp(`(^|[^a-z0-9])${x}([^a-z0-9]|$)`).test(n));

const isStream = (n: string) => has(n, 'stream', 'obs', 'twitch', 'livestream', 'streamlabs');
const isLag = (n: string) => has(n, 'ruckel', 'ruckl', 'lag', 'stock', 'stotter', 'hakt', 'haeng', 'ruckt', 'fps', 'fluessig', 'zuckt', 'buffer');

function stepsOf(p: Problem, stats: StatsFn, n = 3) {
  const s = bestSolution(p, stats)!;
  return { s, st: stats(s), list: s.steps.slice(0, n).map((x) => `**${x.t}:** ${x.d}${x.c ? ` (${x.c})` : ''}`) };
}

function describe(p: Problem, stats: StatsFn, lead?: string): AIAnswer {
  const { s, st, list } = stepsOf(p, stats);
  return {
    kind: 'match',
    paras: [lead ?? `Das klingt nach **${p.title}**${p.code ? ` (Fehlercode ${p.code})` : ''}.`, p.summary, `Die bestbewertete Lösung (★ ${rating1(st.rating)}, ${st.success} % gelöst) empfiehlt:`],
    list,
    after: s.steps.length > 3 ? [`Die übrigen ${s.steps.length - 3} Schritte findest du in der Anleitung.`] : [],
    problems: [p.id, ...p.related.slice(0, 1)],
    solutionId: s.id,
    chips: [...(p.faq?.map((f) => f.q).slice(0, 2) ?? []), 'Hat nicht geholfen'],
  };
}

const P = (id: string) => problemById(id)!;

interface Intent {
  test: (n: string) => boolean;
  build: (stats: StatsFn) => AIAnswer;
}

const INTENTS: Intent[] = [
  {
    // Testaufgabe 3: „Mein Stream ruckelt, obwohl mein Internet schnell ist“
    test: (n) => isStream(n) && isLag(n) && has(n, 'internet', 'leitung', 'upload', 'wlan', 'netz', 'mbit', 'glasfaser', 'verbindung') && has(n, 'schnell', 'gut', 'stabil', 'top', 'genug', 'eigentlich', 'super', 'ok'),
    build: (stats) => {
      const { s, st, list } = stepsOf(P('obs-encoding'), stats);
      return {
        kind: 'match',
        paras: ['Wenn dein Internet stabil ist, liegt das Ruckeln meist nicht an der Leitung, sondern am **Encoding**: Dein PC schafft es nicht, das Video schnell genug zu kodieren. OBS zeigt dann unten die Warnung **„Encoding overloaded!“**.', `Die bestbewertete Lösung (★ ${rating1(st.rating)}, ${st.success} % gelöst) empfiehlt:`],
        list,
        after: ['Steht in OBS stattdessen **„Ausgelassene Frames (Netzwerk)“**, ist doch die Verbindung schuld. Dafür gibt es eine eigene Lösung.'],
        problems: ['obs-encoding', 'obs-dropped'],
        solutionId: s.id,
        chips: ['Ich habe keine NVIDIA-Grafikkarte', 'Die Warnung kommt trotzdem noch'],
      };
    },
  },
  {
    test: (n) => isStream(n) && has(n, 'keine warnung', 'keine meldung', 'sehe nichts', 'steht nichts'),
    build: () => ({
      kind: 'match',
      paras: ['Zeigt OBS keine Warnung, ruckelt meist nicht der Stream, sondern schon das Spiel auf deinem PC. Dann helfen die Tipps gegen **Mikroruckler**.', 'Ruckelt es nur bei Zuschauern, senk testweise die Bitrate.'],
      problems: ['fps-stutter', 'obs-dropped'],
      chips: ['Hat nicht geholfen'],
    }),
  },
  {
    test: (n) => isStream(n) && isLag(n),
    build: (stats) => {
      const a = stats(bestSolution(P('obs-encoding'), stats)!);
      const b = stats(bestSolution(P('obs-dropped'), stats)!);
      return {
        kind: 'match',
        paras: ['Ruckelt dein Stream, gibt es zwei typische Ursachen. Ein Blick unten in die OBS-Statusleiste zeigt dir, welche es ist:'],
        list: [`**„Encoding overloaded!“**: Dein PC ist überlastet. Lösung: auf den Hardware-Encoder der Grafikkarte umstellen (★ ${rating1(a.rating)}).`, `**„Ausgelassene Frames (Netzwerk)“**: Dein Upload reicht nicht. Lösung: Bitrate senken und LAN statt WLAN (★ ${rating1(b.rating)}).`],
        problems: ['obs-encoding', 'obs-dropped'],
        chips: ['Mein Internet ist eigentlich schnell', 'Ich sehe keine Warnung'],
      };
    },
  },
  {
    test: (n) => has(n, 'valorant', 'vanguard') || hasW(n, 'valo'),
    build: (stats) => {
      const { s, st } = stepsOf(P('van-1067'), stats);
      return {
        kind: 'match',
        paras: ['Startet Valorant nicht, ist fast immer **Riot Vanguard** der Grund. Die zwei häufigsten Fehler:'],
        list: ['**VAN 1067**: Vanguard verlangt TPM 2.0 und Secure Boot. Typisch nach einem Windows-11-Upgrade oder BIOS-Update.', '**VAN -81**: Der Vanguard-Dienst „vgc“ läuft nicht.'],
        after: [`Die meistgenutzte Lösung für VAN 1067 (★ ${rating1(st.rating)}, ${st.success} % gelöst) schaltet TPM und Secure Boot im BIOS ein. Das dauert etwa fünf Minuten.`],
        problems: ['van-1067', 'van-81'],
        solutionId: s.id,
        chips: ['Secure Boot ist im BIOS ausgegraut', 'Ich finde TPM im BIOS nicht'],
      };
    },
  },
  { test: (n) => hasW(n, 'lol') || has(n, 'league'), build: (st) => describe(P('lol-van-9003'), st) },
  { test: (n) => (has(n, 'discord') || hasW(n, 'dc')) && has(n, 'hoer', 'mikro', 'mic', 'stumm', 'sprech', 'spricht', 'ton', 'sound'), build: (st) => describe(P('discord-mic'), st, 'Das klingt nach einem **Mikrofon-Problem in Discord**.') },
  { test: (n) => has(n, 'hoeren mich nicht', 'hoert mich nicht', 'hoert keiner', 'hoert niemand'), build: (st) => describe(P('discord-mic'), st, 'Das klingt nach einem **Mikrofon-Problem**, das passiert besonders oft in Discord.') },
  { test: (n) => has(n, 'discord') || hasW(n, 'dc', 'rtc'), build: (st) => describe(P('discord-rtc'), st) },
  { test: (n) => has(n, 'schwarz', 'black', 'dunkel') && has(n, 'obs', 'aufnahme', 'capture', 'bildschirm', 'stream', 'vorschau'), build: (st) => describe(P('obs-black'), st) },
  { test: (n) => has(n, 'zuschauer', 'viewer', 'stream', 'obs', 'aufnahme') && has(n, 'ton', 'sound', 'audio', 'spielsound', 'musik', 'hoer'), build: (st) => describe(P('obs-desktop-audio'), st) },
  { test: (n) => has(n, 'obs', 'stream') && has(n, 'verbind', 'connect', 'server', 'startet nicht', 'key', 'schluessel', 'offline', 'nicht live'), build: (st) => describe(P('obs-connect'), st) },
  { test: (n) => has(n, 'minecraft', 'modpack', 'forge', 'fabric') || hasW(n, 'mc'), build: (st) => describe(P('mc-exit-1'), st) },
  { test: (n) => has(n, 'fortnite', 'epic') && has(n, 'cheat', 'security', 'violation', 'eac', 'sicherheit'), build: (st) => describe(P('fn-eac'), st) },
  { test: (n) => has(n, 'fortnite', 'epic'), build: (st) => describe(P('fn-ls-0013'), st) },
  { test: (n) => has(n, 'warzone', 'call of duty', 'black ops', 'modern warfare') || hasW(n, 'cod'), build: (st) => describe(P('dev-6068'), st) },
  { test: (n) => has(n, 'counter', 'csgo') || hasW(n, 'cs2', 'cs', 'vac'), build: (st) => describe(P('cs2-vac'), st) },
  { test: (n) => has(n, 'gta', 'grand theft'), build: (st) => describe(P('gta-d3d'), st) },
  { test: (n) => has(n, 'apex'), build: (st) => describe(P('apex-leaf'), st) },
  { test: (n) => has(n, 'steam'), build: (st) => describe(P('steam-105'), st) },
  { test: (n) => has(n, 'ps5', 'playstation', 'ps 5'), build: (st) => describe(P('ps5-ce'), st) },
  { test: (n) => has(n, 'twitch') && has(n, '3000', 'dekod', 'schwarz'), build: (st) => describe(P('twitch-3000'), st) },
  { test: (n) => has(n, 'twitch'), build: (st) => describe(P('twitch-2000'), st) },
  { test: (n) => isLag(n) || has(n, 'mikroruckler', 'framedrop', 'frame drop'), build: (st) => describe(P('fps-stutter'), st, 'Das klingt nach **Mikrorucklern**: Die FPS sind hoch, trotzdem stockt das Bild.') },
  {
    test: (n) => has(n, 'stuerz', 'absturz', 'crash', 'abgestuerzt', 'schliesst sich', 'startet nicht', 'oeffnet nicht'),
    build: () => ({
      kind: 'clarify',
      paras: ['Welches Spiel oder Programm ist betroffen? Diese Abstürze kommen in der Bibliothek am häufigsten vor:'],
      problems: ['mc-exit-1', 'dev-6068', 'fn-ls-0013'],
      chips: ['Valorant startet nicht', 'Minecraft stürzt ab', 'Warzone stürzt ab'],
    }),
  },
];

function matchFaq(n: string, list: Problem[]): { p: Problem; f: Faq } | undefined {
  for (const p of list) for (const f of p.faq ?? []) if (f.keys.every((group) => group.some((k) => n.includes(k)))) return { p, f };
  return undefined;
}

function matchCode(n: string): Problem | undefined {
  const c = compact(n);
  for (const p of PROBLEMS) {
    if (!p.code) continue;
    const pc = compact(p.code);
    if (pc.length >= 4 && c.includes(pc)) return p;
    const digits = p.code.match(/\d{3,}/g) ?? [];
    if (digits.some((d) => hasW(n, d))) return p;
  }
  return undefined;
}

export function greeting(ctxProblemId?: string): AIAnswer {
  const p = ctxProblemId ? problemById(ctxProblemId) : undefined;
  if (p?.faq?.length) {
    return {
      kind: 'greet',
      paras: [`Du schaust dir gerade **${p.code || p.title}** an.`, 'Hängst du bei einem Schritt fest? Frag mich einfach, zum Beispiel:'],
      problems: [],
      chips: p.faq.map((f) => f.q),
    };
  }
  return {
    kind: 'greet',
    paras: ['Hi! Ich bin der FixGG-Assistent.', 'Beschreib dein Problem in eigenen Worten. Ich durchsuche die Community-Lösungen und zeige dir die bestbewerteten.'],
    problems: [],
    chips: ['Valorant startet nicht', 'Mein Stream ruckelt', 'Freunde hören mich in Discord nicht'],
  };
}

export interface AskContext {
  ctxProblemId?: string; // Problem der aktuellen Seite
  lastProblemId?: string; // zuletzt besprochenes Problem im Chat
  history?: string; // frühere Nutzereingaben, für Rückfragen ohne Kontext
}

export function askAI(text: string, stats: StatsFn, ctx: AskContext = {}): AIAnswer {
  const n = norm(text);
  const ctxList = [ctx.ctxProblemId, ctx.lastProblemId].filter(Boolean).map((id) => problemById(id!)!).filter(Boolean);

  const faq = matchFaq(n, ctxList) ?? matchFaq(n, PROBLEMS);
  if (faq) {
    return { kind: 'faq', paras: faq.f.a, problems: [faq.p.id], solutionId: faq.f.link, chips: (faq.p.faq ?? []).filter((f) => f !== faq.f).map((f) => f.q).slice(0, 2) };
  }

  if (has(n, 'danke', 'thx', 'thanks', 'merci', 'hat geklappt', 'funktioniert jetzt', 'geht wieder', 'laeuft wieder')) {
    return { kind: 'thanks', paras: ['Super, freut mich!', 'Wenn eine Anleitung geholfen hat, gib ihr gern Sterne. So finden andere sie schneller.'], problems: [] };
  }

  if (has(n, 'nicht geholfen', 'klappt nicht', 'immer noch nicht', 'funktioniert nicht', 'hilft nicht', 'bringt nichts', 'geht nicht')) {
    const last = ctx.lastProblemId ? problemById(ctx.lastProblemId) : ctx.ctxProblemId ? problemById(ctx.ctxProblemId) : undefined;
    if (last) {
      const ranked = solutionsFor(last.id)
        .filter((s) => !s.warning)
        .sort((a, b) => stats(b).rating - stats(a).rating);
      const next = ranked[1] ?? ranked[0];
      if (next) {
        return {
          kind: 'retry',
          paras: ['Schade! Dann probier als Nächstes diese Lösung. Sie setzt an einer anderen Stelle an:', `**${next.title}** (★ ${rating1(stats(next).rating)}, ${stats(next).success} % gelöst)`],
          after: ['Hilft auch das nicht, frag die Community direkt auf der Problemseite.'],
          problems: [last.id],
          solutionId: next.id,
          chips: (last.faq ?? []).map((f) => f.q).slice(0, 2),
        };
      }
    }
  }

  if (/^(hi|hallo|hey|moin|servus|huhu|na|guten (morgen|tag|abend))\b/.test(n) && n.length < 25) return greeting();

  const coded = matchCode(n);
  if (coded) return describe(coded, stats, `Den Fehler **${coded.code}** kenne ich: ${coded.title}.`);

  for (const it of INTENTS) if (it.test(n)) return it.build(stats);
  if (ctx.history) {
    const hn = norm(`${ctx.history} ${text}`);
    for (const it of INTENTS) if (it.test(hn)) return it.build(stats);
  }

  const hits = searchProblems(text);
  if (hits.length && hits[0].score >= 4) {
    const a = describe(hits[0].p, stats, `Das könnte passen: **${hits[0].p.title}**.`);
    a.problems = hits.slice(0, 3).map((h) => h.p.id);
    return a;
  }

  return {
    kind: 'clarify',
    paras: ['Dazu habe ich noch keine eindeutige Lösung gefunden.', 'Nenn mir am besten **Spiel oder Programm**, die **Plattform** und, falls vorhanden, den **genauen Fehlertext**.'],
    problems: [],
    chips: ['Valorant startet nicht', 'Mein Stream ruckelt', 'Freunde hören mich in Discord nicht'],
  };
}

/** KI-Suche auf der Ergebnisseite: Antwort plus Rangliste der Probleme. */
export function aiSearch(query: string, stats: StatsFn): { answer: AIAnswer; ids: string[] } {
  const answer = askAI(query, stats);
  const ids = [...answer.problems];
  for (const h of searchProblems(query)) if (!ids.includes(h.p.id)) ids.push(h.p.id);
  return { answer, ids };
}
