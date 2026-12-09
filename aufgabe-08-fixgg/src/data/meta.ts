// Stammdaten: Spiele/Software, Problemtypen, Plattformen, Abzeichen.
// Alle Inhalte sind Beispieldaten für den Prototyp.

export interface Game {
  id: string;
  name: string;
  short: string; // Monogramm für die Kachel
  kind: 'Spiel' | 'Streaming' | 'Plattform';
  hue: number; // Farbton der Kachel
  aliases: string[]; // Suchbegriffe
}

export const GAMES: Game[] = [
  { id: 'valorant', name: 'Valorant', short: 'VA', kind: 'Spiel', hue: 352, aliases: ['valo', 'riot'] },
  { id: 'lol', name: 'League of Legends', short: 'LoL', kind: 'Spiel', hue: 205, aliases: ['lol', 'league', 'riot'] },
  { id: 'fortnite', name: 'Fortnite', short: 'FN', kind: 'Spiel', hue: 268, aliases: ['epic', 'epic games'] },
  { id: 'minecraft', name: 'Minecraft', short: 'MC', kind: 'Spiel', hue: 112, aliases: ['mc', 'java edition', 'mods'] },
  { id: 'warzone', name: 'CoD: Warzone', short: 'WZ', kind: 'Spiel', hue: 32, aliases: ['call of duty', 'cod', 'warzone'] },
  { id: 'cs2', name: 'Counter-Strike 2', short: 'CS2', kind: 'Spiel', hue: 45, aliases: ['cs', 'csgo', 'counter strike', 'counterstrike'] },
  { id: 'gta5', name: 'GTA V', short: 'GTA', kind: 'Spiel', hue: 152, aliases: ['gta', 'gta 5', 'grand theft auto'] },
  { id: 'apex', name: 'Apex Legends', short: 'AL', kind: 'Spiel', hue: 8, aliases: ['apex'] },
  { id: 'obs', name: 'OBS Studio', short: 'OBS', kind: 'Streaming', hue: 228, aliases: ['obs', 'streamlabs'] },
  { id: 'twitch', name: 'Twitch', short: 'TW', kind: 'Streaming', hue: 276, aliases: ['twitch tv'] },
  { id: 'discord', name: 'Discord', short: 'DC', kind: 'Streaming', hue: 238, aliases: ['dc', 'voice', 'sprachchat'] },
  { id: 'steam', name: 'Steam', short: 'ST', kind: 'Plattform', hue: 212, aliases: ['valve'] },
  { id: 'ps5', name: 'PlayStation 5', short: 'PS5', kind: 'Plattform', hue: 222, aliases: ['ps5', 'playstation', 'konsole'] },
  { id: 'pc', name: 'PC allgemein', short: 'PC', kind: 'Plattform', hue: 182, aliases: ['windows', 'rechner'] },
];

export interface ProblemType {
  id: string;
  name: string;
}

export const TYPES: ProblemType[] = [
  { id: 'anticheat', name: 'Anti-Cheat' },
  { id: 'start', name: 'Absturz & Start' },
  { id: 'netz', name: 'Verbindung' },
  { id: 'perf', name: 'Performance & FPS' },
  { id: 'grafik', name: 'Grafik & Treiber' },
  { id: 'audio', name: 'Audio & Mikrofon' },
  { id: 'stream', name: 'Streaming' },
];

export const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Browser', 'Mobil'] as const;
export type Platform = (typeof PLATFORMS)[number];

export type Format = 'video' | 'guide' | 'thread';
export const FORMATS: { id: Format; name: string; plural: string }[] = [
  { id: 'video', name: 'Video', plural: 'Videos' },
  { id: 'guide', name: 'Anleitung', plural: 'Anleitungen' },
  { id: 'thread', name: 'Forum-Thread', plural: 'Threads' },
];

export type Source = 'YouTube' | 'Reddit' | 'Forum' | 'FixGG';

export interface BadgeDef {
  id: string;
  label: string;
  desc: string;
}

export const BADGES: BadgeDef[] = [
  { id: 'top', label: 'Top-Helfer:in', desc: 'Platz 1 bis 3 in einer Monatswertung' },
  { id: 'verifiziert', label: 'Verifiziert', desc: 'Bestätigter Creator-Kanal' },
  { id: 'tausend', label: '1.000× geholfen', desc: 'Lösungen haben über 1.000 Mal geholfen' },
  { id: 'stream-retter', label: 'Stream-Retter:in', desc: 'Mehr als 50 Streaming-Lösungen mit Ø 4,5 Sternen' },
  { id: 'anticheat', label: 'Anti-Cheat-Profi', desc: 'Mehr als 25 Anti-Cheat-Lösungen mit Ø 4,5 Sternen' },
  { id: 'schnell', label: 'Blitzhelfer:in', desc: 'Beantwortet Fragen in den Kommentaren meist in unter einer Stunde' },
  { id: 'neu', label: 'Neu dabei', desc: 'Seit weniger als drei Monaten aktiv' },
  { id: 'gold', label: 'Goldener Schraubenschlüssel', desc: 'Für den 1. Platz einer Monatswertung' },
];

export const gameById = (id: string) => GAMES.find((g) => g.id === id);
export const typeById = (id: string) => TYPES.find((t) => t.id === id);
export const badgeById = (id: string) => BADGES.find((b) => b.id === id);
export const formatName = (f: Format) => FORMATS.find((x) => x.id === f)?.name ?? f;
