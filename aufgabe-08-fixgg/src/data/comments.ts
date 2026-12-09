// Kommentare (Beispieldaten). Neue Kommentare im Prototyp landen nur im Arbeitsspeicher.

export interface Reply {
  id: string;
  author: string;
  authorId?: string; // gesetzt, wenn es ein:e Autor:in aus der Community ist
  text: string;
  ago: string;
}

export interface Comment {
  id: string;
  solutionId: string;
  author: string;
  authorId?: string;
  text: string;
  ago: string;
  likes: number;
  worked?: boolean;
  stars?: number; // nur bei Kommentaren, die mit einer Bewertung geschrieben wurden
  replies?: Reply[];
  mine?: boolean;
}

export const COMMENTS: Comment[] = [
  // VAN 1067 – Video von ByteBaron
  { id: 'c1', solutionId: 'van-1067-1', author: 'Lena_K', worked: true, likes: 48, ago: 'vor 3 Tagen', text: 'Bei mir war fTPM einfach aus. Zwei Minuten im BIOS und Valorant läuft wieder. Danke!' },
  { id: 'c2', solutionId: 'van-1067-1', author: 'Jonas04', worked: true, likes: 37, ago: 'vor 5 Tagen', text: 'Tipp für MSI-Boards: Secure Boot findet ihr unter Settings → Advanced → Windows OS Configuration.' },
  { id: 'c3', solutionId: 'van-1067-1', author: 'mira.plays', likes: 29, ago: 'vor 1 Woche', text: 'Bei mir stand „BIOS-Modus: Legacy“. Dann zuerst die MBR-zu-GPT-Lösung machen, sonst startet Windows nicht!' },
  {
    id: 'c4', solutionId: 'van-1067-1', author: 'SarahStreams', likes: 6, ago: 'vor 1 Woche', text: 'Secure Boot ist bei mir ausgegraut, ich kann es nicht umstellen.',
    replies: [
      { id: 'c4r1', author: 'ByteBaron', authorId: 'bytebaron', ago: 'vor 6 Tagen', text: 'Stell zuerst CSM auf „Disabled“ und wähle unter „Key Management“ „Standard-Schlüssel installieren“. Dann wird Secure Boot freigeschaltet.' },
      { id: 'c4r2', author: 'SarahStreams', ago: 'vor 6 Tagen', text: 'Das war es, danke!!' },
    ],
  },
  { id: 'c5', solutionId: 'van-1067-1', author: 'Tobi_GG', worked: true, likes: 21, ago: 'vor 2 Wochen', text: 'Endlich ein Video ohne fünf Minuten Intro.' },
  { id: 'c6', solutionId: 'van-1067-1', author: 'Kevin_R', worked: true, likes: 12, ago: 'vor 3 Wochen', text: 'Funktioniert auch mit ASUS-ROG-Boards. TPM heißt dort „Firmware TPM“.' },

  // VAN 1067 – Anleitung von PixelPaula
  { id: 'c7', solutionId: 'van-1067-2', author: 'Ali_Nbg', worked: true, likes: 19, ago: 'vor 2 Tagen', text: 'Die Screenshots sind Gold wert, mein BIOS sah genauso aus.' },
  { id: 'c8', solutionId: 'van-1067-2', author: 'finn.exe', worked: true, likes: 11, ago: 'vor 4 Tagen', text: 'Schritt 4 hat gereicht, TPM war aus.' },
  {
    id: 'c9', solutionId: 'van-1067-2', author: 'Hanna.R', likes: 4, ago: 'vor 1 Woche', text: 'Bei meinem Gigabyte-Board heißt es nur „PTT“. Hat trotzdem geklappt.',
    replies: [{ id: 'c9r1', author: 'PixelPaula', authorId: 'pixelpaula', ago: 'vor 1 Woche', text: 'Danke für den Hinweis, ich habe es in Schritt 4 ergänzt!' }],
  },

  // VAN 1067 – Reddit-Thread
  { id: 'c10', solutionId: 'van-1067-3', author: 'DerTimo', worked: true, likes: 15, ago: 'vor 1 Woche', text: 'mbr2gpt hat ohne Probleme geklappt. Wichtig: danach wirklich CSM ausschalten!' },
  {
    id: 'c11', solutionId: 'van-1067-3', author: 'noobmaster', likes: 3, ago: 'vor 2 Wochen', text: 'Bei mir kommt „Disk layout validation failed“. Was tun?',
    replies: [{ id: 'c11r1', author: 'Kernel_Kai', authorId: 'kernel-kai', ago: 'vor 2 Wochen', text: 'Für mbr2gpt dürfen höchstens drei primäre Partitionen auf der Platte sein. Schau in der Datenträgerverwaltung nach.' }],
  },

  // VAN 1067 – BIOS-Update-Video
  { id: 'c12', solutionId: 'van-1067-4', author: 'Mo_77', worked: true, likes: 8, ago: 'vor 3 Wochen', text: 'Genau das war es: Nach dem BIOS-Update war alles wieder auf Standard.' },

  // VAN 1067 – schlecht bewertetes Video
  { id: 'c13', solutionId: 'van-1067-5', author: 'Lukas_B', likes: 31, ago: 'vor 4 Monaten', text: 'Bringt gar nichts. Der Fehler liegt an TPM/Secure Boot, das steht doch in der Meldung.' },
  { id: 'c14', solutionId: 'van-1067-5', author: 'jxnny', likes: 24, ago: 'vor 4 Monaten', text: 'Clickbait. 30 GB umsonst heruntergeladen.' },
  { id: 'c15', solutionId: 'van-1067-5', author: 'Selin.gg', likes: 9, ago: 'vor 3 Monaten', text: 'Habe es probiert, der Fehler ist immer noch da.' },

  // OBS Encoding
  { id: 'c16', solutionId: 'obs-encoding-1', author: 'TwitchTaro', worked: true, likes: 41, ago: 'vor 2 Tagen', text: 'Von x264 auf NVENC umgestellt: CPU-Last von 90 % auf 35 %. Der Stream läuft jetzt flüssig.' },
  { id: 'c17', solutionId: 'obs-encoding-1', author: 'LeonieLive', worked: true, likes: 22, ago: 'vor 4 Tagen', text: 'Mit AMD-Karte einfach „AMD HW H.264“ nehmen, klappt genauso.' },
  {
    id: 'c18', solutionId: 'obs-encoding-1', author: 'quietkeys', likes: 5, ago: 'vor 1 Woche', text: 'Ich habe keine eigene Grafikkarte. Was dann?',
    replies: [{ id: 'c18r1', author: 'StreamSanja', authorId: 'streamsanja', ago: 'vor 1 Woche', text: 'Dann Intel QuickSync nehmen, falls verfügbar. Sonst x264 mit „veryfast“ und 720p, siehe die Lösung von Kernel_Kai.' }],
  },
  { id: 'c19', solutionId: 'obs-encoding-2', author: 'Pascal_P', worked: true, likes: 14, ago: 'vor 1 Woche', text: '720p60 sieht für Shooter echt besser aus als 1080p30.' },
  { id: 'c20', solutionId: 'obs-encoding-2', author: 'Nina_Streams', likes: 6, ago: 'vor 2 Wochen', text: 'Gutes Video, aber etwas lang.' },
  { id: 'c21', solutionId: 'obs-encoding-3', author: 'Ole_K', worked: true, likes: 9, ago: 'vor 3 Wochen', text: 'OBS als Administrator zu starten hat bei mir am meisten gebracht.' },
  { id: 'c22', solutionId: 'obs-encoding-4', author: 'kai.tv', likes: 27, ago: 'vor 3 Monaten', text: 'Das Video zeigt nur zufällige Einstellungen, null Erklärung.' },
  { id: 'c23', solutionId: 'obs-encoding-4', author: 'Mel_on_air', likes: 15, ago: 'vor 3 Monaten', text: 'Danach war mein Stream schlechter als vorher.' },

  // weitere
  { id: 'c24', solutionId: 'discord-mic-1', author: 'Emre.wav', worked: true, likes: 18, ago: 'vor 1 Tag', text: 'Das Eingabegerät stand auf „Standard“ und war mein Webcam-Mikro. Jetzt hören mich alle.' },
  { id: 'c25', solutionId: 'discord-mic-1', author: 'Joy_P', worked: true, likes: 7, ago: 'vor 3 Tagen', text: 'Die Windows-Berechtigung war es bei mir.' },
  { id: 'c26', solutionId: 'fps-stutter-1', author: 'R3ndy', worked: true, likes: 26, ago: 'vor 2 Tagen', text: 'XMP war aus. Seit drei Jahren. Ich könnte heulen.' },
  { id: 'c27', solutionId: 'fps-stutter-3', author: 'Kim_F', likes: 33, ago: 'vor 4 Monaten', text: 'Nach der .reg-Datei musste ich Windows reparieren. Finger weg.' },
  { id: 'c28', solutionId: 'twitch-2000-1', author: 'Ben_Watches', worked: true, likes: 12, ago: 'vor 1 Tag', text: 'Adblocker pausiert, sofort ging es.' },
  { id: 'c29', solutionId: 'obs-black-1', author: 'Laura.Lp', worked: true, likes: 20, ago: 'vor 1 Woche', text: 'Laptop mit zwei Grafikkarten, genau das Problem. Danke!' },
  { id: 'c30', solutionId: 'mc-exit-1-1', author: 'Creeper_Chris', worked: true, likes: 9, ago: 'vor 5 Tagen', text: 'Nach dreimal Halbieren hatte ich die Mod. Super Methode.' },
  { id: 'c31', solutionId: 'lol-van-9003-1', author: 'Aylin.lol', worked: true, likes: 11, ago: 'vor 1 Woche', text: 'CSM ausschalten war der Schlüssel. Danke!' },
  { id: 'c32', solutionId: 'dev-6068-1', author: 'Marco_W', worked: true, likes: 10, ago: 'vor 1 Woche', text: 'Overlays aus und Shader neu, seitdem kein Absturz mehr.' },
];

export const commentsFor = (solutionId: string) => COMMENTS.filter((c) => c.solutionId === solutionId);
