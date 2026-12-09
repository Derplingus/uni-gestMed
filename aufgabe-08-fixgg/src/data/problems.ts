// Fehlercodes und Probleme (Beispieldaten für den Prototyp).

export interface Faq {
  q: string; // Frage, wie sie als Vorschlag im KI-Assistenten erscheint
  keys: string[][]; // alle Gruppen müssen passen, je Gruppe reicht ein Begriff (normalisiert)
  a: string[]; // Antwort-Absätze, **fett** erlaubt
  link?: string; // passende Lösung
}

export interface Problem {
  id: string;
  code: string; // leer, wenn es keinen Fehlercode gibt
  title: string;
  gameId: string;
  typeId: string;
  platforms: string[];
  message?: string;
  summary: string;
  symptoms: string[];
  cause: string;
  keywords: string[];
  views: number;
  updated: string; // TT.MM.JJJJ
  related: string[];
  home?: boolean; // auf der Startseite unter „Gerade häufig gesucht“
  faq?: Faq[];
}

export const PROBLEMS: Problem[] = [
  {
    id: 'van-1067', code: 'VAN 1067', gameId: 'valorant', typeId: 'anticheat', platforms: ['PC'],
    title: 'Valorant startet nicht: TPM 2.0 und Secure Boot erforderlich',
    message: 'VAN 1067: This build of Vanguard requires TPM version 2.0 and secure boot to be enabled in order to play.',
    summary: 'Riot Vanguard verlangt unter Windows 11 ein aktives TPM 2.0 und Secure Boot. Ist eins davon im BIOS ausgeschaltet, bricht Valorant direkt beim Start ab.',
    symptoms: ['Fehlermeldung direkt nach dem Klick auf „Spielen“', 'Tritt oft nach einem Windows-11-Upgrade oder BIOS-Update auf', 'Neustart und Neuinstallation helfen nicht'],
    cause: 'TPM 2.0 (Intel PTT oder AMD fTPM) oder Secure Boot ist im BIOS/UEFI ausgeschaltet, oder Windows läuft noch im Legacy-Modus mit MBR-Platte.',
    keywords: ['vanguard', 'tpm', 'tpm 2.0', 'secure boot', 'sicherer start', 'bios', 'uefi', 'windows 11', 'startet nicht', 'riot', 'anticheat', 'ftpm', 'ptt'],
    views: 18420, updated: '02.12.2026', related: ['van-81', 'lol-van-9003'],
    faq: [
      {
        q: 'Secure Boot ist im BIOS ausgegraut',
        keys: [['secure', 'sicherer start'], ['ausgegraut', 'grau', 'nicht aendern', 'nicht umstellen', 'gesperrt', 'nicht auswaehlen', 'laesst sich nicht']],
        a: ['Bei vielen Mainboards lässt sich Secure Boot erst ändern, wenn **CSM deaktiviert** ist und Windows im **UEFI-Modus** läuft.', 'Bei manchen Boards musst du außerdem unter „Key Management“ zuerst **„Standard-Schlüssel installieren“** wählen. Steht in msinfo32 „BIOS-Modus: Legacy“, hilft dir die Lösung „MBR zu GPT“.'],
        link: 'van-1067-3',
      },
      {
        q: 'BIOS-Modus steht auf „Legacy“',
        keys: [['legacy', 'mbr', 'gpt', 'csm']],
        a: ['Dann muss die Systemplatte zuerst von **MBR auf GPT** umgestellt werden. Sonst startet Windows nach dem Wechsel auf UEFI nicht mehr.', 'Die Community-Lösung dazu (★ 4,3) erklärt das mit dem Windows-Werkzeug mbr2gpt. **Mach vorher ein Backup.**'],
        link: 'van-1067-3',
      },
      {
        q: 'Ich finde TPM im BIOS nicht',
        keys: [['tpm', 'ptt', 'ftpm'], ['finde', 'nicht da', 'gibt es nicht', 'wo ', 'fehlt', 'heisst']],
        a: ['TPM heißt im BIOS oft anders: bei Intel **„Intel PTT“** oder „Platform Trust Technology“, bei AMD **„AMD fTPM“** oder „Firmware TPM“.', 'Du findest es meist unter *Security*, *Advanced* oder *Trusted Computing*.'],
        link: 'van-1067-1',
      },
    ],
  },
  {
    id: 'van-81', code: 'VAN -81', gameId: 'valorant', typeId: 'anticheat', platforms: ['PC'],
    title: 'Vanguard-Dienst läuft nicht (VAN -81)',
    message: 'VANGUARD ANTI-CHEAT HAS ENCOUNTERED AN ERROR. VAN -81',
    summary: 'Der Hintergrunddienst „vgc“ von Riot Vanguard ist nicht gestartet oder deaktiviert.',
    symptoms: ['Fehler erscheint beim Start des Riot Clients', 'Das Vanguard-Symbol fehlt im Infobereich der Taskleiste'],
    cause: 'Der Dienst „vgc“ steht auf „Manuell“ oder „Deaktiviert“, oft nach Tuning-Tools oder Eingriffen von Antivirenprogrammen.',
    keywords: ['vgc', 'dienst', 'service', 'vanguard', 'riot', 'startet nicht', 'anticheat'],
    views: 6230, updated: '18.11.2026', related: ['van-1067', 'lol-van-9003'],
  },
  {
    id: 'lol-van-9003', code: 'VAN 9003', gameId: 'lol', typeId: 'anticheat', platforms: ['PC'],
    title: 'League of Legends: Secure Boot muss aktiviert sein',
    message: 'VAN 9003: Vanguard requires Secure Boot to be enabled to play on Windows 11.',
    summary: 'Seit Vanguard auch in League of Legends läuft, braucht das Spiel unter Windows 11 aktivierten Secure Boot.',
    symptoms: ['Client startet, das Spiel nicht', 'Meldung erscheint nach dem Champion-Select'],
    cause: 'Secure Boot ist im BIOS ausgeschaltet oder Windows läuft im Legacy-Modus.',
    keywords: ['vanguard', 'secure boot', 'sicherer start', 'bios', 'uefi', 'windows 11', 'riot', 'lol', 'league'],
    views: 9870, updated: '30.11.2026', related: ['van-1067', 'van-81'], home: true,
  },
  {
    id: 'dev-6068', code: 'DEV ERROR 6068', gameId: 'warzone', typeId: 'start', platforms: ['PC'],
    title: 'Call of Duty: Warzone stürzt mit DEV ERROR 6068 ab',
    message: 'DEV ERROR 6068: DirectX encountered an unrecoverable error.',
    summary: 'Ein DirectX-Fehler, meist ausgelöst durch veraltete Grafiktreiber, Overlays oder beschädigte Shader-Dateien.',
    symptoms: ['Absturz mitten im Match oder im Menü', 'Bild friert kurz ein, dann erscheint die Fehlermeldung'],
    cause: 'Treiberprobleme, aktive Overlays (Discord, GeForce Experience, Xbox Game Bar) oder beschädigte Spieldateien.',
    keywords: ['directx', 'absturz', 'crash', 'stuerzt ab', 'treiber', 'shader', 'cod', 'call of duty', 'dev error'],
    views: 11240, updated: '25.11.2026', related: ['gta-d3d', 'fps-stutter'], home: true,
  },
  {
    id: 'fn-eac', code: '#00000001', gameId: 'fortnite', typeId: 'anticheat', platforms: ['PC'],
    title: 'Fortnite: „Game Security Violation Detected“',
    message: 'Game Security Violation Detected (#00000001)',
    summary: 'Easy Anti-Cheat hat ein Programm entdeckt, das es für verdächtig hält. Oft sind es harmlose Tools wie RGB- oder Makro-Software.',
    symptoms: ['Spiel schließt sich nach wenigen Sekunden', 'Meldung mit Raute und Nummer'],
    cause: 'Hintergrundprogramme (RGB-Steuerung, Makro-Tools, Overlays) oder eine beschädigte Easy-Anti-Cheat-Installation.',
    keywords: ['easy anti cheat', 'eac', 'security violation', 'anticheat', 'epic', 'rgb', 'makro'],
    views: 7340, updated: '12.11.2026', related: ['fn-ls-0013', 'van-81'],
  },
  {
    id: 'fn-ls-0013', code: 'LS-0013', gameId: 'fortnite', typeId: 'start', platforms: ['PC'],
    title: 'Fortnite lässt sich nicht starten (LS-0013)',
    message: 'Das Spiel konnte nicht gestartet werden. Fehlercode: LS-0013',
    summary: 'Der Epic Games Launcher kann das Spiel nicht starten, meist wegen beschädigter Dateien oder fehlender Rechte.',
    symptoms: ['Nach dem Klick auf „Starten“ passiert nichts', 'Fehlercode erscheint im Launcher'],
    cause: 'Beschädigte Spieldateien, fehlende Administratorrechte oder veraltete Treiber.',
    keywords: ['epic games launcher', 'epic', 'startet nicht', 'launcher', 'launch'],
    views: 5120, updated: '07.11.2026', related: ['fn-eac'],
  },
  {
    id: 'mc-exit-1', code: 'Exit Code 1', gameId: 'minecraft', typeId: 'start', platforms: ['PC'],
    title: 'Minecraft (Java) stürzt beim Start ab: Exit Code 1',
    message: 'Das Spiel ist abgestürzt: Ein unerwarteter Fehler ist aufgetreten. Exit Code: 1',
    summary: 'Meist ein Konflikt zwischen Mods, Java-Version und Minecraft-Version.',
    symptoms: ['Absturz direkt beim Laden', 'Tritt oft nach dem Installieren neuer Mods auf'],
    cause: 'Eine Mod passt nicht zur Minecraft- oder Mod-Loader-Version, oder die Java-Version stimmt nicht.',
    keywords: ['mods', 'forge', 'fabric', 'java', 'absturz', 'crash', 'stuerzt ab', 'modpack'],
    views: 12890, updated: '01.12.2026', related: ['fps-stutter'], home: true,
  },
  {
    id: 'cs2-vac', code: 'VAC', gameId: 'cs2', typeId: 'anticheat', platforms: ['PC'],
    title: 'CS2: „VAC was unable to verify your game session“',
    message: 'VAC was unable to verify your game session.',
    summary: 'Steam kann die Integrität deiner Spieldateien nicht bestätigen, du fliegst aus dem Matchmaking.',
    symptoms: ['Kein Matchmaking möglich', 'Meldung erscheint nach dem Annehmen eines Matches'],
    cause: 'Ein beschädigter Steam-Dienst oder fehlerhafte Spieldateien.',
    keywords: ['valve anti cheat', 'vac', 'matchmaking', 'steam', 'verify', 'anticheat', 'counter strike'],
    views: 8410, updated: '27.11.2026', related: ['steam-105'],
  },
  {
    id: 'gta-d3d', code: 'ERR_GFX_D3D_INIT', gameId: 'gta5', typeId: 'grafik', platforms: ['PC'],
    title: 'GTA V startet nicht: ERR_GFX_D3D_INIT',
    summary: 'Das Spiel kann DirectX nicht initialisieren, häufig nach Treiber-Updates oder wegen Übertaktung.',
    symptoms: ['Absturz beim Laden oder kurz nach dem Start', 'Meldung mit „D3D“ im Text'],
    cause: 'Fehlerhafte Grafikeinstellungen, alte Treiber oder eine übertaktete Grafikkarte.',
    keywords: ['directx', 'd3d', 'grafik', 'treiber', 'absturz', 'grafikkarte', 'uebertaktung'],
    views: 4380, updated: '20.10.2026', related: ['dev-6068'],
  },
  {
    id: 'steam-105', code: '-105', gameId: 'steam', typeId: 'netz', platforms: ['PC'],
    title: 'Steam: Keine Verbindung zum Server (Fehlercode -105)',
    message: 'Fehlercode: -105. Es kann keine Verbindung zum Server hergestellt werden.',
    summary: 'Shop oder Community-Seiten laden nicht, obwohl das Internet funktioniert.',
    symptoms: ['Shop bleibt leer', 'Andere Webseiten funktionieren'],
    cause: 'DNS-Probleme oder ein Adblocker beziehungsweise eine Erweiterung blockiert Steam.',
    keywords: ['dns', 'shop', 'store', 'verbindung', 'server', 'internet'],
    views: 6930, updated: '03.12.2026', related: ['cs2-vac', 'twitch-2000'],
  },
  {
    id: 'ps5-ce', code: 'CE-108255-1', gameId: 'ps5', typeId: 'start', platforms: ['PlayStation'],
    title: 'PS5: Anwendung abgestürzt (CE-108255-1)',
    message: 'Ein Fehler ist aufgetreten. (CE-108255-1)',
    summary: 'Das Spiel stürzt ab und die Konsole zeigt diesen Fehlercode.',
    symptoms: ['Spiel schließt sich unerwartet', 'Tritt oft nach Updates auf'],
    cause: 'Veraltete Spielversion, beschädigte Daten oder eine volle Datenbank der Konsole.',
    keywords: ['playstation', 'ps5', 'konsole', 'absturz', 'crash', 'stuerzt ab'],
    views: 5560, updated: '22.11.2026', related: [],
  },
  {
    id: 'fps-stutter', code: '', gameId: 'pc', typeId: 'perf', platforms: ['PC'],
    title: 'Spiele ruckeln trotz guter Hardware (Mikroruckler)',
    summary: 'Die FPS sind hoch, trotzdem stockt das Bild. Häufige Ursachen sind Energiesparplan, Overlays, Shader-Kompilierung oder ein deaktiviertes XMP-Profil.',
    symptoms: ['Kurze Hänger alle paar Sekunden', 'FPS-Anzeige wirkt normal'],
    cause: 'Unregelmäßige Frametimes durch Hintergrundprogramme, Energiesparmodus oder langsam laufenden Arbeitsspeicher.',
    keywords: ['ruckeln', 'ruckelt', 'stottern', 'stottert', 'stutter', 'mikroruckler', 'fps', 'lag', 'laggt', 'framedrops', 'stockt', 'performance'],
    views: 15620, updated: '05.12.2026', related: ['dev-6068', 'obs-encoding'], home: true,
  },
  {
    id: 'apex-leaf', code: 'Code: Leaf', gameId: 'apex', typeId: 'netz', platforms: ['PC', 'PlayStation', 'Xbox'],
    title: 'Apex Legends: Verbindungsabbruch (Code: Leaf)',
    message: 'Verbindung zum Server abgelaufen. Code: Leaf',
    summary: 'Das Spiel verliert die Verbindung zum Server, oft beim Matchmaking.',
    symptoms: ['Rauswurf ins Hauptmenü', 'Tritt zu Stoßzeiten häufiger auf'],
    cause: 'Instabile Verbindung, überlastetes Rechenzentrum oder Serverprobleme.',
    keywords: ['verbindung', 'disconnect', 'server', 'ping', 'rechenzentrum', 'netzwerk'],
    views: 3920, updated: '14.11.2026', related: ['steam-105'],
  },
  {
    id: 'obs-encoding', code: 'Encoding overloaded!', gameId: 'obs', typeId: 'stream', platforms: ['PC'],
    title: 'OBS: „Encoding overloaded!“, der Stream ruckelt',
    message: 'Encoding overloaded! Consider turning down video settings or using a faster encoding preset.',
    summary: 'Dein PC schafft es nicht, das Video schnell genug zu kodieren. Zuschauer sehen Ruckler, auch wenn dein Internet schnell ist.',
    symptoms: ['Warnung unten in der OBS-Statusleiste', 'Stream ruckelt, Aufnahmen haben Aussetzer', 'Hohe CPU-Auslastung während des Streams'],
    cause: 'Der Software-Encoder (x264) überlastet die CPU, wegen zu hoher Auflösung, zu vielen FPS oder einer zu langsamen Voreinstellung.',
    keywords: ['encoding', 'ueberlastet', 'overloaded', 'ruckelt', 'stream ruckelt', 'laggt', 'lag', 'stottert', 'cpu', 'x264', 'nvenc', 'encoder', 'kodierung', 'streamen'],
    views: 14310, updated: '06.12.2026', related: ['obs-dropped', 'fps-stutter'],
    faq: [
      {
        q: 'Ich habe keine NVIDIA-Grafikkarte',
        keys: [['nvidia', 'nvenc', 'grafikkarte', 'amd', 'intel'], ['keine', 'kein', 'nicht', 'habe amd', 'habe intel']],
        a: ['Kein Problem: Bei AMD wählst du **„AMD HW H.264“**, bei Intel-Grafik **„QuickSync H.264“**.', 'Ohne Hardware-Encoder hilft die Lösung mit dem x264-Preset „veryfast“.'],
        link: 'obs-encoding-3',
      },
      {
        q: 'Die Warnung kommt trotzdem noch',
        keys: [['trotzdem', 'immer noch', 'weiterhin', 'kommt noch', 'noch da']],
        a: ['Senk zusätzlich **Auflösung oder FPS**: 1280×720 bei 60 FPS oder 1920×1080 bei 30 FPS.', 'Die Video-Lösung (★ 4,6) zeigt, welche Kombination für Shooter oder Strategiespiele besser aussieht.'],
        link: 'obs-encoding-2',
      },
    ],
  },
  {
    id: 'obs-black', code: '', gameId: 'obs', typeId: 'stream', platforms: ['PC'],
    title: 'OBS zeigt bei der Bildschirmaufnahme nur ein schwarzes Bild',
    summary: 'Typisch bei Laptops mit zwei Grafikkarten: OBS läuft auf der falschen GPU und sieht nur ein schwarzes Bild.',
    symptoms: ['Vorschau bleibt schwarz', 'Spielaufnahme funktioniert, Bildschirmaufnahme nicht (oder umgekehrt)'],
    cause: 'Windows startet OBS auf der dedizierten Grafikkarte, der Bildschirm hängt aber an der integrierten.',
    keywords: ['schwarz', 'schwarzer bildschirm', 'black screen', 'display capture', 'bildschirmaufnahme', 'fensteraufnahme', 'laptop', 'aufnahme'],
    views: 10450, updated: '29.11.2026', related: ['obs-encoding'],
  },
  {
    id: 'obs-connect', code: 'Failed to connect to server', gameId: 'obs', typeId: 'stream', platforms: ['PC'],
    title: 'OBS: „Failed to connect to server“',
    message: 'Failed to connect to server. The connection timed out.',
    summary: 'OBS kann keine Verbindung zum Streaming-Server aufbauen, der Stream startet nicht.',
    symptoms: ['Fehler direkt nach „Stream starten“', 'Aufnahme funktioniert normal'],
    cause: 'Falscher oder abgelaufener Streamschlüssel, blockierende Firewall oder ein überlasteter Ingest-Server.',
    keywords: ['verbindung', 'server', 'streamkey', 'streamschluessel', 'firewall', 'stream startet nicht', 'connect'],
    views: 4870, updated: '19.11.2026', related: ['obs-dropped'],
  },
  {
    id: 'obs-dropped', code: 'Dropped Frames', gameId: 'obs', typeId: 'stream', platforms: ['PC'],
    title: 'Stream laggt für Zuschauer: Frames werden ausgelassen (Netzwerk)',
    summary: 'OBS zeigt „Ausgelassene Frames (Netzwerk)“. Deine Upload-Verbindung schafft die Bitrate nicht stabil.',
    symptoms: ['Zuschauer melden Ruckler und Buffering', 'Rote oder gelbe Verbindungsanzeige in OBS'],
    cause: 'Bitrate zu hoch für den Upload, WLAN-Schwankungen oder ein weit entfernter Server.',
    keywords: ['dropped frames', 'ausgelassene frames', 'netzwerk', 'upload', 'bitrate', 'lag', 'laggt', 'ruckelt', 'zuschauer', 'wlan', 'buffering'],
    views: 7760, updated: '04.12.2026', related: ['obs-encoding', 'obs-connect'],
  },
  {
    id: 'twitch-2000', code: 'Error #2000', gameId: 'twitch', typeId: 'netz', platforms: ['Browser'],
    title: 'Twitch: Netzwerkfehler #2000 beim Zuschauen',
    message: 'Wir haben einen Netzwerkfehler festgestellt. Bitte versuche es erneut. (Fehler #2000)',
    summary: 'Der Stream lädt nicht oder bricht ab, obwohl andere Seiten funktionieren.',
    symptoms: ['Player zeigt Fehler statt Stream', 'Neu laden hilft nur kurz'],
    cause: 'Adblocker, VPN oder beschädigte Browserdaten stören den Player.',
    keywords: ['adblocker', 'vpn', 'browser', 'player', 'laedt nicht', 'netzwerkfehler', 'zuschauen'],
    views: 9310, updated: '08.12.2026', related: ['twitch-3000', 'steam-105'], home: true,
  },
  {
    id: 'twitch-3000', code: 'Error #3000', gameId: 'twitch', typeId: 'stream', platforms: ['Browser'],
    title: 'Twitch: Fehler #3000, das Video lädt nicht',
    message: 'Fehler beim Dekodieren der Medienressource. (Fehler #3000)',
    summary: 'Der Browser kann das Video nicht dekodieren. Oft liegt es an der Hardwarebeschleunigung.',
    symptoms: ['Schwarzer Player', 'Ton ohne Bild oder gar nichts'],
    cause: 'Probleme mit der Grafikbeschleunigung des Browsers oder veraltete Browserdaten.',
    keywords: ['hardwarebeschleunigung', 'browser', 'player', 'video', 'schwarz', 'dekodieren'],
    views: 3610, updated: '16.11.2026', related: ['twitch-2000'],
  },
  {
    id: 'discord-rtc', code: 'RTC Connecting', gameId: 'discord', typeId: 'netz', platforms: ['PC', 'Mobil'],
    title: 'Discord hängt bei „RTC Connecting“',
    summary: 'Discord kann keine Sprachverbindung aufbauen. Oft blockiert eine Firewall, ein VPN oder die QoS-Einstellung.',
    symptoms: ['Sprachkanal verbindet sich endlos', 'Text-Chat funktioniert'],
    cause: 'Firewall, VPN oder Router blockieren die Sprachverbindung (UDP).',
    keywords: ['voice', 'sprachkanal', 'verbindet nicht', 'rtc', 'no route', 'vpn', 'firewall', 'qos'],
    views: 8820, updated: '26.11.2026', related: ['discord-mic'],
  },
  {
    id: 'discord-mic', code: '', gameId: 'discord', typeId: 'audio', platforms: ['PC'],
    title: 'Discord: Freunde hören mich nicht (Mikrofon wird nicht erkannt)',
    summary: 'Du sprichst, aber im Sprachkanal kommt nichts an. Der grüne Ring um dein Profilbild leuchtet nicht.',
    symptoms: ['Kein grüner Ring beim Sprechen', 'Mikrofon funktioniert in anderen Programmen'],
    cause: 'Falsches Eingabegerät, zu hohe Eingabeempfindlichkeit oder fehlende Mikrofon-Berechtigung in Windows.',
    keywords: ['mikrofon', 'mikro', 'mic', 'hoert mich nicht', 'hoeren mich nicht', 'stumm', 'eingabegeraet', 'audio', 'sprachchat', 'voice'],
    views: 13120, updated: '07.12.2026', related: ['discord-rtc', 'obs-desktop-audio'], home: true,
  },
  {
    id: 'obs-desktop-audio', code: '', gameId: 'obs', typeId: 'audio', platforms: ['PC'],
    title: 'OBS: Zuschauer hören den Spielsound nicht',
    summary: 'Im Stream ist nur dein Mikrofon zu hören, Spiel und Musik fehlen.',
    symptoms: ['Desktop-Audio-Balken im Mixer bewegt sich nicht', 'Aufnahme ohne Spielsound'],
    cause: 'Desktop-Audio steht auf dem falschen Gerät oder die Audiospur ist nicht aktiviert.',
    keywords: ['desktop audio', 'sound', 'ton', 'spielsound', 'zuschauer hoeren', 'audio', 'kein ton', 'mixer'],
    views: 6040, updated: '24.11.2026', related: ['discord-mic', 'obs-encoding'],
  },
];

export const problemById = (id: string) => PROBLEMS.find((p) => p.id === id);

export function dateNum(d: string): number {
  const [dd, mm, yy] = d.split('.').map(Number);
  return yy * 10000 + mm * 100 + dd;
}
