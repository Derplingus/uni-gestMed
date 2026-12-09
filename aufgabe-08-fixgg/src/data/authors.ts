// Fiktive Community-Mitglieder (Beispieldaten).

export interface Author {
  id: string;
  name: string;
  hue: number;
  verified?: boolean;
  bio: string;
  badges: string[];
  solutions: number;
  helped: number;
  avg: number;
  pointsMonth: number; // Hilfe-Punkte im laufenden Monat
  pointsTotal: number;
  since: string;
  focus: string[]; // Spiel-IDs
}

export const AUTHORS: Author[] = [
  {
    id: 'bytebaron', name: 'ByteBaron', hue: 222, verified: true,
    bio: 'Erklärt PC-Probleme in kurzen Videos ohne langes Intro. Schwerpunkt: Anti-Cheat und BIOS.',
    badges: ['gold', 'top', 'verifiziert', 'anticheat', 'tausend'],
    solutions: 64, helped: 21480, avg: 4.7, pointsMonth: 9420, pointsTotal: 248300, since: 'März 2025',
    focus: ['valorant', 'lol', 'fortnite'],
  },
  {
    id: 'pixelpaula', name: 'PixelPaula', hue: 330,
    bio: 'Schreibt Schritt-für-Schritt-Anleitungen mit Screenshots. Wenn etwas nicht klappt: Kommentar schreiben, ich helfe.',
    badges: ['top', 'schnell', 'tausend'],
    solutions: 112, helped: 18950, avg: 4.8, pointsMonth: 8870, pointsTotal: 231050, since: 'Januar 2025',
    focus: ['lol', 'fortnite', 'valorant'],
  },
  {
    id: 'streamsanja', name: 'StreamSanja', hue: 170, verified: true,
    bio: 'Streamt seit 2019 und rettet Streams: OBS, Encoding, Audio.',
    badges: ['top', 'verifiziert', 'stream-retter', 'tausend'],
    solutions: 87, helped: 16210, avg: 4.8, pointsMonth: 8105, pointsTotal: 197400, since: 'Februar 2025',
    focus: ['obs', 'twitch'],
  },
  {
    id: 'kernel-kai', name: 'Kernel_Kai', hue: 40,
    bio: 'Im echten Leben Sysadmin. Wenn Windows zickt, finde ich den Grund.',
    badges: ['schnell', 'tausend'],
    solutions: 143, helped: 14400, avg: 4.4, pointsMonth: 6120, pointsTotal: 176900, since: 'Januar 2025',
    focus: ['pc', 'steam', 'cs2'],
  },
  {
    id: 'framefabi', name: 'FrameFabi', hue: 12, verified: true,
    bio: 'Frametimes, Benchmarks, Mikroruckler: mein Lieblingsthema.',
    badges: ['verifiziert', 'tausend'],
    solutions: 58, helped: 9800, avg: 4.5, pointsMonth: 5480, pointsTotal: 121300, since: 'April 2025',
    focus: ['pc', 'obs', 'gta5'],
  },
  {
    id: 'laglena', name: 'LagLena', hue: 190,
    bio: 'Netzwerk-Nerd. Ping runter, Laune hoch.',
    badges: ['tausend'],
    solutions: 49, helped: 8730, avg: 4.6, pointsMonth: 4990, pointsTotal: 102800, since: 'Mai 2025',
    focus: ['steam', 'apex', 'twitch'],
  },
  {
    id: 'rgb-rita', name: 'RGB_Rita', hue: 290,
    bio: 'Moderatorin auf mehreren Discord-Servern. Löst Audio- und Mikrofonprobleme.',
    badges: ['schnell', 'tausend'],
    solutions: 41, helped: 7310, avg: 4.6, pointsMonth: 4420, pointsTotal: 88200, since: 'Juni 2025',
    focus: ['discord', 'obs'],
  },
  {
    id: 'driverdaniel', name: 'DriverDaniel', hue: 95,
    bio: 'Treiber sauber installieren ist mein Ding.',
    badges: ['tausend'],
    solutions: 36, helped: 5210, avg: 4.4, pointsMonth: 3380, pointsTotal: 64100, since: 'Juli 2025',
    focus: ['warzone', 'gta5', 'twitch'],
  },
  {
    id: 'noscopenoah', name: 'NoScopeNoah', hue: 0, verified: true,
    bio: 'Shooter-Grinder. Kurze Fix-Videos für Valorant, CS2 und CoD.',
    badges: ['verifiziert'],
    solutions: 27, helped: 4100, avg: 4.2, pointsMonth: 2950, pointsTotal: 51900, since: 'August 2025',
    focus: ['valorant', 'cs2', 'warzone'],
  },
  {
    id: 'modmelli', name: 'ModMelli', hue: 128,
    bio: 'Baut Minecraft-Modpacks, seit es Minecraft gibt.',
    badges: ['tausend'],
    solutions: 33, helped: 6020, avg: 4.5, pointsMonth: 2710, pointsTotal: 70400, since: 'März 2025',
    focus: ['minecraft'],
  },
  {
    id: 'ctrlaltelif', name: 'CtrlAltElif', hue: 252,
    bio: 'Konsolen-Fixes für PS5 und Xbox.',
    badges: [],
    solutions: 19, helped: 2240, avg: 4.3, pointsMonth: 1980, pointsTotal: 30100, since: 'September 2025',
    focus: ['ps5'],
  },
  {
    id: 'patchpirat', name: 'PatchPirat', hue: 60,
    bio: 'FIXES DIE WIRKLICH FUNKTIONIEREN!!',
    badges: ['neu'],
    solutions: 23, helped: 310, avg: 2.1, pointsMonth: 140, pointsTotal: 2900, since: 'Oktober 2026',
    focus: ['valorant', 'obs', 'fortnite'],
  },
];

export const authorById = (id: string) => AUTHORS.find((a) => a.id === id);
