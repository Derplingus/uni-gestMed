// Lösungswege (Videos, Anleitungen, Forum-Threads) – Beispieldaten.
import type { Format, Source } from './meta';

export interface Step {
  t: string; // Titel
  d: string; // Beschreibung
  c?: string; // Befehl/Code zum Kopieren
}

export interface Solution {
  id: string;
  problemId: string;
  title: string;
  format: Format;
  source: Source;
  authorId: string;
  rating: number;
  ratings: number;
  helped: number; // wie oft „hat geholfen“
  success: number; // % „Problem gelöst“
  duration?: string;
  readMin?: number;
  date: string;
  level?: 'Einsteiger' | 'Fortgeschritten';
  summary: string;
  steps: Step[];
  chapters?: [string, string][];
  note?: string;
  warning?: string;
}

export const SOLUTIONS: Solution[] = [
  // ───────────── VAN 1067 (Hauptpfad im Test) ─────────────
  {
    id: 'van-1067-1', problemId: 'van-1067', format: 'video', source: 'YouTube', authorId: 'bytebaron',
    title: 'VAN 1067 fixen: TPM 2.0 und Secure Boot im BIOS aktivieren',
    rating: 4.8, ratings: 1204, helped: 11320, success: 96, duration: '6:48', date: '14.10.2026', level: 'Einsteiger',
    summary: 'Kurzes Video ohne Intro: erst prüfen, dann TPM und Secure Boot im BIOS einschalten. Zeigt die Menüs von ASUS, MSI, Gigabyte und ASRock.',
    chapters: [['0:00', 'Was VAN 1067 bedeutet'], ['0:42', 'TPM-Status prüfen'], ['1:35', 'Secure Boot prüfen'], ['2:20', 'BIOS öffnen'], ['3:05', 'TPM aktivieren (PTT/fTPM)'], ['4:10', 'Secure Boot aktivieren'], ['5:30', 'Speichern und testen']],
    steps: [
      { t: 'TPM prüfen', d: 'Drück Win + R und gib den Befehl ein. Steht dort „Der TPM ist einsatzbereit“ mit Version 2.0, ist TPM in Ordnung.', c: 'tpm.msc' },
      { t: 'Secure Boot prüfen', d: 'Win + R, Befehl eingeben. „Sicherer Startzustand“ muss „Ein“ sein, „BIOS-Modus“ muss „UEFI“ sein.', c: 'msinfo32' },
      { t: 'BIOS öffnen', d: 'PC neu starten und direkt mehrmals Entf oder F2 drücken (je nach Mainboard).' },
      { t: 'TPM einschalten', d: 'Bei Intel „Intel PTT“, bei AMD „AMD fTPM“ auf „Enabled“ stellen. Meist unter „Security“ oder „Advanced“.' },
      { t: 'Secure Boot einschalten', d: 'Unter „Boot“ die Option „Secure Boot“ auf „Enabled“ stellen. Mit F10 speichern, neu starten und Valorant öffnen.' },
    ],
    note: 'Steht in msinfo32 „BIOS-Modus: Legacy“, mach zuerst die Lösung „MBR zu GPT“. Sonst startet Windows nach dem Umstellen nicht.',
  },
  {
    id: 'van-1067-2', problemId: 'van-1067', format: 'guide', source: 'FixGG', authorId: 'pixelpaula',
    title: 'VAN 1067 unter Windows 11 beheben: Anleitung mit Screenshots',
    rating: 4.6, ratings: 642, helped: 5870, success: 93, readMin: 5, date: '28.11.2026', level: 'Einsteiger',
    summary: 'Ausführliche Textanleitung für alle, die lieber lesen. Mit Screenshots für jedes BIOS-Menü und einer Checkliste am Ende.',
    steps: [
      { t: 'Status prüfen', d: 'Win + R, Befehl eingeben. Unter „Systemübersicht“ müssen „Sicherer Startzustand: Ein“ und „BIOS-Modus: UEFI“ stehen.', c: 'msinfo32' },
      { t: 'TPM-Version prüfen', d: 'Win + R, Befehl eingeben. Unten rechts muss „Spezifikationsversion: 2.0“ stehen.', c: 'tpm.msc' },
      { t: 'Ins BIOS wechseln', d: 'Einstellungen → System → Wiederherstellung → „Erweiterter Start“ → Problembehandlung → UEFI-Firmwareeinstellungen.' },
      { t: 'TPM aktivieren', d: 'Je nach Hersteller „Intel Platform Trust Technology“, „PTT“, „AMD fTPM“ oder „Firmware TPM“ einschalten.' },
      { t: 'Secure Boot aktivieren', d: 'Im Boot-Menü „CSM“ ausschalten und „Secure Boot“ einschalten. Speichern und neu starten.' },
      { t: 'Riot Client starten', d: 'Vanguard startet nach dem Neustart automatisch. Danach Valorant öffnen.' },
    ],
  },
  {
    id: 'van-1067-3', problemId: 'van-1067', format: 'thread', source: 'Reddit', authorId: 'kernel-kai',
    title: 'VAN 1067 trotz Secure Boot? Bei mir war die Platte noch MBR (mbr2gpt)',
    rating: 4.3, ratings: 311, helped: 1940, success: 81, readMin: 7, date: '05.11.2026', level: 'Fortgeschritten',
    summary: 'Wenn sich Secure Boot nicht einschalten lässt oder Windows im Legacy-Modus läuft: Systemplatte ohne Neuinstallation von MBR auf GPT umstellen.',
    steps: [
      { t: 'Backup machen', d: 'Sichere wichtige Daten. Die Umwandlung klappt meist problemlos, ist aber nicht ohne Risiko.' },
      { t: 'Partitionsstil prüfen', d: 'Rechtsklick auf Start → Datenträgerverwaltung → Datenträger 0 → Eigenschaften → Volumes. Steht dort „MBR“, weiter mit Schritt 3.' },
      { t: 'Umwandlung prüfen', d: 'Eingabeaufforderung als Administrator öffnen und testen, ob die Umwandlung möglich ist.', c: 'mbr2gpt /validate /allowFullOS' },
      { t: 'Platte umwandeln', d: 'Wenn die Prüfung erfolgreich war:', c: 'mbr2gpt /convert /allowFullOS' },
      { t: 'BIOS umstellen', d: 'Im BIOS „CSM“ ausschalten (reiner UEFI-Modus) und danach Secure Boot einschalten.' },
    ],
    note: 'Für Fortgeschrittene. Ohne Schritt 5 startet Windows nach der Umwandlung nicht.',
  },
  {
    id: 'van-1067-4', problemId: 'van-1067', format: 'video', source: 'YouTube', authorId: 'noscopenoah',
    title: 'VAN 1067 nach BIOS-Update: Einstellungen wurden zurückgesetzt',
    rating: 4.1, ratings: 198, helped: 920, success: 77, duration: '3:12', date: '21.09.2026', level: 'Einsteiger',
    summary: 'Nach einem BIOS-Update stehen TPM und Secure Boot oft wieder auf „Disabled“. Das Video zeigt, wie du sie schnell wieder einschaltest.',
    chapters: [['0:00', 'Warum das BIOS-Update schuld ist'], ['0:50', 'Einstellungen wiederfinden'], ['2:10', 'Testen']],
    steps: [
      { t: 'BIOS öffnen', d: 'Neu starten und Entf oder F2 drücken.' },
      { t: 'Werte prüfen', d: 'TPM (PTT/fTPM) und Secure Boot stehen nach dem Update oft wieder auf „Disabled“. Beide auf „Enabled“ stellen.' },
      { t: 'Speichern', d: 'F10 drücken, neu starten und Valorant öffnen.' },
    ],
  },
  {
    id: 'van-1067-5', problemId: 'van-1067', format: 'video', source: 'YouTube', authorId: 'patchpirat',
    title: 'VAN 1067 FIX 100% WORKING 2026 – einfach neu installieren!!',
    rating: 1.7, ratings: 412, helped: 37, success: 9, duration: '1:58', date: '02.08.2026',
    summary: 'Empfiehlt, Valorant und Riot Vanguard komplett neu zu installieren.',
    chapters: [['0:00', 'Intro'], ['0:40', 'Deinstallieren'], ['1:20', 'Neu installieren']],
    steps: [
      { t: 'Valorant deinstallieren', d: 'Über „Apps und Features“ entfernen.' },
      { t: 'Riot Vanguard deinstallieren', d: 'Ebenfalls über „Apps und Features“.' },
      { t: 'Neu installieren', d: 'Riot Client herunterladen und Valorant neu installieren.' },
    ],
    warning: 'Laut Community hilft das bei VAN 1067 nicht: Der Fehler liegt an TPM oder Secure Boot, nicht an der Installation.',
  },

  // ───────────── VAN -81 ─────────────
  {
    id: 'van-81-1', problemId: 'van-81', format: 'guide', source: 'FixGG', authorId: 'kernel-kai',
    title: 'vgc-Dienst auf „Automatisch“ stellen',
    rating: 4.7, ratings: 288, helped: 1410, success: 92, readMin: 3, date: '16.11.2026', level: 'Einsteiger',
    summary: 'In drei Minuten erledigt: Der Vanguard-Dienst startet danach mit Windows.',
    steps: [
      { t: 'Dienste öffnen', d: 'Win + R, Befehl eingeben und Enter drücken.', c: 'services.msc' },
      { t: 'vgc einstellen', d: '„vgc“ suchen, doppelklicken und den Starttyp auf „Automatisch“ stellen.' },
      { t: 'Dienst starten', d: 'Auf „Starten“ und dann auf „Übernehmen“ klicken.' },
      { t: 'Neu starten', d: 'PC neu starten und Valorant öffnen.' },
    ],
  },
  {
    id: 'van-81-2', problemId: 'van-81', format: 'video', source: 'YouTube', authorId: 'noscopenoah',
    title: 'VAN -81 in 2 Minuten fixen',
    rating: 4.4, ratings: 141, helped: 640, success: 88, duration: '2:34', date: '03.10.2026', level: 'Einsteiger',
    summary: 'Die gleiche Lösung im Video, mit Klickweg für Windows 10 und 11.',
    chapters: [['0:00', 'Ursache'], ['0:30', 'Dienst einstellen'], ['1:50', 'Test']],
    steps: [
      { t: 'Dienste öffnen', d: 'Win + R → services.msc' },
      { t: 'vgc auf Automatisch', d: 'Starttyp ändern, Dienst starten.' },
      { t: 'Neustart', d: 'PC neu starten.' },
    ],
  },
  {
    id: 'van-81-3', problemId: 'van-81', format: 'thread', source: 'Reddit', authorId: 'patchpirat',
    title: 'Einfach den Virenscanner deinstallieren?',
    rating: 2.3, ratings: 77, helped: 21, success: 31, readMin: 2, date: '12.09.2026',
    summary: 'Empfiehlt, das Antivirenprogramm komplett zu entfernen.',
    steps: [
      { t: 'Antivirus entfernen', d: 'Programm über „Apps und Features“ deinstallieren.' },
      { t: 'Neustart', d: 'PC neu starten.' },
    ],
    warning: 'Die Community rät ab: Den Virenschutz komplett zu entfernen ist unnötig. Eine Ausnahme für Vanguard reicht.',
  },

  // ───────────── VAN 9003 (LoL) ─────────────
  {
    id: 'lol-van-9003-1', problemId: 'lol-van-9003', format: 'guide', source: 'FixGG', authorId: 'pixelpaula',
    title: 'Secure Boot aktivieren, ohne Windows neu zu installieren',
    rating: 4.7, ratings: 403, helped: 2210, success: 94, readMin: 4, date: '29.11.2026', level: 'Einsteiger',
    summary: 'Schritt für Schritt vom Prüfen bis zum ersten Match.',
    steps: [
      { t: 'Status prüfen', d: 'Win + R → msinfo32 → „Sicherer Startzustand“ ansehen.', c: 'msinfo32' },
      { t: 'CSM ausschalten', d: 'Im BIOS unter „Boot“ das „CSM“ deaktivieren (UEFI-Modus).' },
      { t: 'Secure Boot einschalten', d: '„Secure Boot“ auf „Enabled“, bei Bedarf unter „Key Management“ die Standard-Schlüssel installieren.' },
      { t: 'Speichern', d: 'Mit F10 speichern und neu starten.' },
    ],
  },
  {
    id: 'lol-van-9003-2', problemId: 'lol-van-9003', format: 'video', source: 'YouTube', authorId: 'bytebaron',
    title: 'VAN 9003 und VAN 1067: gleiche Ursache, gleicher Fix',
    rating: 4.6, ratings: 219, helped: 1180, success: 91, duration: '5:10', date: '22.11.2026', level: 'Einsteiger',
    summary: 'Erklärt, warum Riot-Spiele Secure Boot brauchen, und zeigt den Fix im BIOS.',
    chapters: [['0:00', 'Warum Vanguard Secure Boot braucht'], ['1:20', 'BIOS-Einstellungen'], ['4:15', 'Test']],
    steps: [
      { t: 'Prüfen', d: 'msinfo32 öffnen und „Sicherer Startzustand“ ansehen.', c: 'msinfo32' },
      { t: 'BIOS', d: 'CSM aus, Secure Boot an, speichern.' },
      { t: 'Test', d: 'League of Legends starten.' },
    ],
  },

  // ───────────── DEV ERROR 6068 ─────────────
  {
    id: 'dev-6068-1', problemId: 'dev-6068', format: 'guide', source: 'FixGG', authorId: 'driverdaniel',
    title: 'Treiber sauber neu installieren und Shader-Cache neu aufbauen',
    rating: 4.5, ratings: 356, helped: 1830, success: 86, readMin: 6, date: '24.11.2026', level: 'Einsteiger',
    summary: 'Die Kombination, die bei den meisten hilft: frischer Treiber, neue Shader, keine Overlays.',
    steps: [
      { t: 'Treiber herunterladen', d: 'Aktuellen Grafiktreiber direkt beim Hersteller (NVIDIA, AMD, Intel) laden.' },
      { t: 'Sauber installieren', d: 'Bei der Installation „Neuinstallation durchführen“ bzw. „Werkseinstellungen“ wählen.' },
      { t: 'Shader neu aufbauen', d: 'Im Spiel unter Grafik die Shader-Optimierung neu starten und warten, bis sie fertig ist.' },
      { t: 'Overlays abschalten', d: 'Discord-Overlay, GeForce-Experience-Overlay und Xbox Game Bar deaktivieren.' },
      { t: 'Dateien reparieren', d: 'Im Launcher über das Zahnrad „Scannen und reparieren“ ausführen.' },
    ],
  },
  {
    id: 'dev-6068-2', problemId: 'dev-6068', format: 'video', source: 'YouTube', authorId: 'noscopenoah',
    title: 'DEV ERROR 6068: 5 Methoden, die wirklich helfen',
    rating: 4.2, ratings: 512, helped: 2040, success: 79, duration: '9:42', date: '30.10.2026', level: 'Einsteiger',
    summary: 'Geht die häufigsten Ursachen der Reihe nach durch.',
    chapters: [['0:00', 'Was der Fehler bedeutet'], ['1:10', 'Treiber'], ['3:30', 'Overlays'], ['5:05', 'Shader'], ['7:20', 'Spieldateien']],
    steps: [
      { t: 'Treiber aktualisieren', d: 'Neuesten Grafiktreiber installieren.' },
      { t: 'Overlays aus', d: 'Alle Overlays deaktivieren.' },
      { t: 'Shader neu', d: 'Shader-Optimierung neu starten.' },
    ],
  },
  {
    id: 'dev-6068-3', problemId: 'dev-6068', format: 'thread', source: 'Reddit', authorId: 'framefabi',
    title: 'Bei mir war es das XMP-Profil: RAM-Takt testweise senken',
    rating: 3.9, ratings: 88, helped: 260, success: 64, readMin: 4, date: '11.11.2026', level: 'Fortgeschritten',
    summary: 'Wenn Treiber und Dateien in Ordnung sind: instabiler Arbeitsspeicher kann DirectX-Abstürze auslösen.',
    steps: [
      { t: 'BIOS öffnen', d: 'Neu starten, Entf oder F2.' },
      { t: 'XMP testweise aus', d: 'XMP/EXPO deaktivieren oder eine Stufe niedriger wählen.' },
      { t: 'Testen', d: 'Ein paar Matches spielen. Stürzt nichts mehr ab, war der RAM-Takt instabil.' },
    ],
  },

  // ───────────── Fortnite EAC ─────────────
  {
    id: 'fn-eac-1', problemId: 'fn-eac', format: 'guide', source: 'FixGG', authorId: 'pixelpaula',
    title: 'Störende Programme schließen und Easy Anti-Cheat reparieren',
    rating: 4.6, ratings: 310, helped: 1650, success: 90, readMin: 4, date: '10.11.2026', level: 'Einsteiger',
    summary: 'Findet das Programm, das EAC stört, und repariert danach den Anti-Cheat-Dienst.',
    steps: [
      { t: 'Tools beenden', d: 'Task-Manager öffnen (Strg + Umschalt + Esc) und RGB-, Makro- und Overlay-Tools beenden.' },
      { t: 'EAC-Ordner öffnen', d: 'Fortnite-Ordner → FortniteGame → Binaries → Win64 → EasyAntiCheat.' },
      { t: 'Reparieren', d: '„EasyAntiCheat_EOS_Setup.exe“ starten und „Reparieren“ wählen.' },
      { t: 'Dateien prüfen', d: 'Epic Games Launcher → Fortnite → Verwalten → „Überprüfen“.' },
    ],
  },
  {
    id: 'fn-eac-2', problemId: 'fn-eac', format: 'video', source: 'YouTube', authorId: 'bytebaron',
    title: 'Game Security Violation: So findest du das Programm, das stört',
    rating: 4.5, ratings: 204, helped: 980, success: 87, duration: '7:05', date: '02.11.2026', level: 'Einsteiger',
    summary: 'Zeigt, wie du verdächtige Hintergrundprogramme Schritt für Schritt eingrenzt.',
    chapters: [['0:00', 'Warum EAC Alarm schlägt'], ['1:40', 'Programme eingrenzen'], ['5:00', 'EAC reparieren']],
    steps: [
      { t: 'Autostart prüfen', d: 'Task-Manager → Autostart: unnötige Tools deaktivieren.' },
      { t: 'Eingrenzen', d: 'Programme einzeln wieder einschalten und testen.' },
      { t: 'EAC reparieren', d: 'Setup im EasyAntiCheat-Ordner ausführen.' },
    ],
  },

  // ───────────── LS-0013 ─────────────
  {
    id: 'fn-ls-0013-1', problemId: 'fn-ls-0013', format: 'guide', source: 'FixGG', authorId: 'kernel-kai',
    title: 'Spieldateien überprüfen und Launcher als Administrator starten',
    rating: 4.5, ratings: 201, helped: 1120, success: 87, readMin: 3, date: '06.11.2026', level: 'Einsteiger',
    summary: 'Behebt den Fehler in den meisten Fällen ohne Neuinstallation.',
    steps: [
      { t: 'Dateien überprüfen', d: 'Epic Games Launcher → Bibliothek → Fortnite → Drei Punkte → Verwalten → „Überprüfen“.' },
      { t: 'Als Admin starten', d: 'Launcher schließen, Rechtsklick → „Als Administrator ausführen“.' },
      { t: 'Updates', d: 'Windows und Grafiktreiber aktualisieren.' },
    ],
  },
  {
    id: 'fn-ls-0013-2', problemId: 'fn-ls-0013', format: 'video', source: 'YouTube', authorId: 'patchpirat',
    title: 'LS-0013 FIX!!! (funktioniert 100%)',
    rating: 2.4, ratings: 96, helped: 60, success: 28, duration: '1:12', date: '19.08.2026',
    summary: 'Zeigt nur eine komplette Neuinstallation.',
    chapters: [['0:00', 'Intro'], ['0:20', 'Neuinstallation']],
    steps: [{ t: 'Neu installieren', d: 'Fortnite deinstallieren und neu herunterladen.' }],
    warning: 'Laut Community selten nötig: Erst Dateien überprüfen, das spart den 30-GB-Download.',
  },

  // ───────────── Minecraft Exit Code 1 ─────────────
  {
    id: 'mc-exit-1-1', problemId: 'mc-exit-1', format: 'guide', source: 'FixGG', authorId: 'modmelli',
    title: 'Mods prüfen: So findest du die Mod, die abstürzt',
    rating: 4.6, ratings: 512, helped: 3020, success: 89, readMin: 5, date: '30.11.2026', level: 'Einsteiger',
    summary: 'Mit der Halbierungsmethode findest du die fehlerhafte Mod in wenigen Durchgängen.',
    steps: [
      { t: 'Versionen vergleichen', d: 'Prüfe im Launcher, ob Mod-Loader (Forge/Fabric) und Mods zur Minecraft-Version passen.' },
      { t: 'Mods halbieren', d: 'Öffne den mods-Ordner und verschiebe die Hälfte der Mods in einen anderen Ordner. Dann testen.', c: '%appdata%\\.minecraft\\mods' },
      { t: 'Eingrenzen', d: 'So lange halbieren, bis die fehlerhafte Mod gefunden ist. Aktualisieren oder entfernen.' },
      { t: 'Crash-Report lesen', d: 'Im Ordner „crash-reports“ steht in der neuesten Datei oft direkt der Name der Mod.' },
    ],
  },
  {
    id: 'mc-exit-1-2', problemId: 'mc-exit-1', format: 'video', source: 'YouTube', authorId: 'modmelli',
    title: 'Exit Code 1 in Minecraft: Java richtig einstellen',
    rating: 4.3, ratings: 233, helped: 1210, success: 83, duration: '6:30', date: '15.10.2026', level: 'Einsteiger',
    summary: 'Wenn es nicht an den Mods liegt: Java-Version und Arbeitsspeicher im Launcher korrekt einstellen.',
    chapters: [['0:00', 'Java-Versionen erklärt'], ['2:15', 'Launcher-Einstellungen'], ['4:40', 'RAM zuweisen']],
    steps: [
      { t: 'Java prüfen', d: 'Die Minecraft-Version braucht eine passende Java-Version (der Launcher bringt sie meist mit).' },
      { t: 'JVM-Argumente', d: 'Unter Installationen → Bearbeiten → Weitere Optionen: eigene JVM-Argumente entfernen.' },
      { t: 'RAM', d: 'Für Modpacks 4 bis 6 GB zuweisen, nicht mehr als die Hälfte deines Arbeitsspeichers.' },
    ],
  },

  // ───────────── CS2 VAC ─────────────
  {
    id: 'cs2-vac-1', problemId: 'cs2-vac', format: 'guide', source: 'FixGG', authorId: 'kernel-kai',
    title: 'Steam-Dienst reparieren und Spieldateien überprüfen',
    rating: 4.5, ratings: 377, helped: 1960, success: 88, readMin: 4, date: '26.11.2026', level: 'Einsteiger',
    summary: 'Repariert den Steam-Dienst, der VAC die Prüfung ermöglicht.',
    steps: [
      { t: 'Steam beenden', d: 'Steam komplett schließen (auch im Infobereich).' },
      { t: 'Dienst reparieren', d: 'Eingabeaufforderung als Administrator öffnen und ausführen:', c: '"C:\\Program Files (x86)\\Steam\\bin\\SteamService.exe" /repair' },
      { t: 'Dateien überprüfen', d: 'Steam → CS2 → Eigenschaften → Installierte Dateien → „Dateien auf Fehler überprüfen“.' },
      { t: 'Neustart', d: 'PC neu starten und Matchmaking testen.' },
    ],
  },
  {
    id: 'cs2-vac-2', problemId: 'cs2-vac', format: 'thread', source: 'Reddit', authorId: 'noscopenoah',
    title: 'Bei mir war es der Kompatibilitätsmodus von steam.exe',
    rating: 3.8, ratings: 92, helped: 310, success: 66, readMin: 2, date: '08.11.2026', level: 'Einsteiger',
    summary: 'Wenn Steam im Kompatibilitätsmodus läuft, schlägt die VAC-Prüfung fehl.',
    steps: [
      { t: 'Eigenschaften öffnen', d: 'Rechtsklick auf steam.exe → Eigenschaften → Kompatibilität.' },
      { t: 'Haken entfernen', d: '„Programm im Kompatibilitätsmodus ausführen“ deaktivieren.' },
    ],
  },

  // ───────────── GTA V ─────────────
  {
    id: 'gta-d3d-1', problemId: 'gta-d3d', format: 'guide', source: 'FixGG', authorId: 'driverdaniel',
    title: 'Grafikeinstellungen zurücksetzen und Übertaktung entfernen',
    rating: 4.4, ratings: 260, helped: 1150, success: 85, readMin: 4, date: '18.10.2026', level: 'Einsteiger',
    summary: 'Setzt die Grafikeinstellungen zurück und schließt die häufigsten Ursachen aus.',
    steps: [
      { t: 'Einstellungen löschen', d: 'Dokumente → Rockstar Games → GTA V → „settings.xml“ löschen. Sie wird beim Start neu erstellt.' },
      { t: 'Treiber aktualisieren', d: 'Grafiktreiber mit sauberer Installation aktualisieren.' },
      { t: 'Übertaktung zurücksetzen', d: 'GPU-Übertaktung (z. B. in Tuning-Tools) auf Standard zurückstellen.' },
      { t: 'DirectX-Version', d: 'Im Spiel unter Grafik eine andere DirectX-Version wählen.' },
    ],
  },
  {
    id: 'gta-d3d-2', problemId: 'gta-d3d', format: 'video', source: 'YouTube', authorId: 'framefabi',
    title: 'ERR_GFX_D3D_INIT: Ursachen verstehen und beheben',
    rating: 4.0, ratings: 140, helped: 520, success: 74, duration: '8:05', date: '02.09.2026', level: 'Einsteiger',
    summary: 'Erklärt, was hinter dem Fehler steckt, und testet die Lösungen live.',
    chapters: [['0:00', 'Was D3D bedeutet'], ['2:30', 'Fix 1: settings.xml'], ['5:10', 'Fix 2: Treiber und Übertaktung']],
    steps: [
      { t: 'settings.xml löschen', d: 'Datei im Dokumente-Ordner löschen.' },
      { t: 'Treiber', d: 'Sauber neu installieren.' },
    ],
  },

  // ───────────── Steam -105 ─────────────
  {
    id: 'steam-105-1', problemId: 'steam-105', format: 'guide', source: 'FixGG', authorId: 'laglena',
    title: 'DNS-Cache leeren und DNS-Server wechseln',
    rating: 4.6, ratings: 444, helped: 2480, success: 91, readMin: 3, date: '02.12.2026', level: 'Einsteiger',
    summary: 'Hilft, wenn Steam Seiten nicht laden kann, obwohl das Internet funktioniert.',
    steps: [
      { t: 'DNS-Cache leeren', d: 'Eingabeaufforderung öffnen und ausführen:', c: 'ipconfig /flushdns' },
      { t: 'DNS-Server ändern', d: 'Netzwerkadapter → Eigenschaften → IPv4 → DNS-Server manuell eintragen, z. B. 1.1.1.1 und 8.8.8.8.' },
      { t: 'Router neu starten', d: 'Router 30 Sekunden vom Strom trennen.' },
      { t: 'Steam neu starten', d: 'Steam komplett beenden und neu öffnen.' },
    ],
  },
  {
    id: 'steam-105-2', problemId: 'steam-105', format: 'thread', source: 'Reddit', authorId: 'kernel-kai',
    title: 'Adblocker oder Browser-Erweiterung? So prüfst du es',
    rating: 3.7, ratings: 81, helped: 240, success: 62, readMin: 2, date: '20.11.2026', level: 'Einsteiger',
    summary: 'Systemweite Werbeblocker können Steam-Seiten blockieren.',
    steps: [
      { t: 'Blocker pausieren', d: 'Systemweite Adblocker oder Filter-Apps testweise pausieren.' },
      { t: 'Steam-Cache leeren', d: 'Steam → Einstellungen → Im Spiel → Webbrowser-Daten löschen.' },
    ],
  },

  // ───────────── PS5 ─────────────
  {
    id: 'ps5-ce-1', problemId: 'ps5-ce', format: 'guide', source: 'FixGG', authorId: 'ctrlaltelif',
    title: 'Spiel aktualisieren und Datenbank neu erstellen',
    rating: 4.4, ratings: 233, helped: 1040, success: 84, readMin: 4, date: '21.11.2026', level: 'Einsteiger',
    summary: 'Behebt die meisten Abstürze, ohne Spielstände zu löschen.',
    steps: [
      { t: 'Spiel aktualisieren', d: 'Spiel markieren → Options-Taste → „Nach Update suchen“.' },
      { t: 'System aktualisieren', d: 'Einstellungen → System → Systemsoftware → Aktualisieren.' },
      { t: 'Abgesicherter Modus', d: 'PS5 ausschalten, Power-Taste gedrückt halten bis zum zweiten Piepton.' },
      { t: 'Datenbank neu erstellen', d: 'Option „Cache löschen und Datenbank neu erstellen“ wählen.' },
    ],
  },
  {
    id: 'ps5-ce-2', problemId: 'ps5-ce', format: 'video', source: 'YouTube', authorId: 'ctrlaltelif',
    title: 'CE-108255-1: Abgesicherten Modus richtig nutzen',
    rating: 4.2, ratings: 118, helped: 470, success: 80, duration: '4:20', date: '05.11.2026', level: 'Einsteiger',
    summary: 'Zeigt den Weg in den abgesicherten Modus und welche Option du wählen solltest.',
    chapters: [['0:00', 'Abgesicherter Modus'], ['1:45', 'Datenbank neu erstellen']],
    steps: [
      { t: 'Abgesicherter Modus', d: 'Power-Taste bis zum zweiten Piepton halten.' },
      { t: 'Option 5', d: '„Cache löschen und Datenbank neu erstellen“.' },
    ],
  },

  // ───────────── Mikroruckler ─────────────
  {
    id: 'fps-stutter-1', problemId: 'fps-stutter', format: 'guide', source: 'FixGG', authorId: 'framefabi',
    title: 'Die 6-Punkte-Checkliste gegen Mikroruckler',
    rating: 4.7, ratings: 689, helped: 3960, success: 85, readMin: 6, date: '04.12.2026', level: 'Einsteiger',
    summary: 'Arbeite die Liste von oben nach unten ab. Meist ist es einer der ersten drei Punkte.',
    steps: [
      { t: 'Energiesparplan', d: 'Systemsteuerung → Energieoptionen → „Höchstleistung“ oder „Ausbalanciert“ statt „Energiesparmodus“.' },
      { t: 'XMP/EXPO aktivieren', d: 'Im BIOS das RAM-Profil einschalten, sonst läuft der Arbeitsspeicher langsamer als möglich.' },
      { t: 'Overlays deaktivieren', d: 'Discord-, Steam- und Xbox-Game-Bar-Overlay ausschalten.' },
      { t: 'Hintergrundaufnahme aus', d: 'Windows-Einstellungen → Spielen → Aufzeichnungen: „Aufzeichnen, was passiert ist“ ausschalten.' },
      { t: 'Treiber aktualisieren', d: 'Aktuellen Grafiktreiber installieren.' },
      { t: 'FPS begrenzen', d: 'Ein Limit knapp unter der Bildwiederholrate (z. B. 141 bei 144 Hz) glättet die Frametimes.' },
    ],
  },
  {
    id: 'fps-stutter-2', problemId: 'fps-stutter', format: 'video', source: 'YouTube', authorId: 'framefabi',
    title: 'Mikroruckler endlich weg: Frametimes verstehen',
    rating: 4.5, ratings: 402, helped: 2150, success: 81, duration: '12:20', date: '18.11.2026', level: 'Fortgeschritten',
    summary: 'Warum 140 FPS trotzdem ruckeln können und wie du Frametimes misst.',
    chapters: [['0:00', 'FPS vs. Frametimes'], ['3:40', 'Messen'], ['7:15', 'Typische Ursachen'], ['10:30', 'Fixes']],
    steps: [
      { t: 'Frametimes messen', d: 'Ein Overlay mit Frametime-Graph aktivieren.' },
      { t: 'Ursachen ausschließen', d: 'Hintergrundprogramme schließen und erneut messen.' },
    ],
  },
  {
    id: 'fps-stutter-3', problemId: 'fps-stutter', format: 'video', source: 'YouTube', authorId: 'patchpirat',
    title: 'FPS BOOST +300% (Registry Tweaks 2026)',
    rating: 1.9, ratings: 377, helped: 44, success: 12, duration: '3:05', date: '27.07.2026',
    summary: 'Empfiehlt eine Sammlung von Registry-Änderungen ohne Erklärung.',
    chapters: [['0:00', 'Intro'], ['0:35', 'Tweaks']],
    steps: [{ t: 'Registry-Datei ausführen', d: 'Eine heruntergeladene .reg-Datei ausführen.' }],
    warning: 'Laut Community riskant und wirkungslos: Unbekannte Registry-Dateien können Windows beschädigen.',
  },

  // ───────────── Apex ─────────────
  {
    id: 'apex-leaf-1', problemId: 'apex-leaf', format: 'guide', source: 'FixGG', authorId: 'laglena',
    title: 'Rechenzentrum wechseln und Verbindung stabilisieren',
    rating: 4.2, ratings: 150, helped: 640, success: 78, readMin: 3, date: '13.11.2026', level: 'Einsteiger',
    summary: 'Hilft, wenn das gewählte Rechenzentrum überlastet ist.',
    steps: [
      { t: 'Rechenzentrum wählen', d: 'Im Startbildschirm „Rechenzentrum“ öffnen und eins mit niedrigem Ping wählen.' },
      { t: 'LAN statt WLAN', d: 'Wenn möglich per Kabel verbinden.' },
      { t: 'DNS-Cache leeren', d: 'Eingabeaufforderung öffnen und ausführen:', c: 'ipconfig /flushdns' },
    ],
  },
  {
    id: 'apex-leaf-2', problemId: 'apex-leaf', format: 'thread', source: 'Reddit', authorId: 'noscopenoah',
    title: 'Erst den Serverstatus prüfen, dann basteln',
    rating: 4.0, ratings: 97, helped: 380, success: 70, readMin: 2, date: '01.11.2026', level: 'Einsteiger',
    summary: 'Oft liegt der Fehler bei den Servern. Dann hilft nur warten.',
    steps: [
      { t: 'Status prüfen', d: 'Auf einer Serverstatus-Seite oder im offiziellen Kanal nachsehen.' },
      { t: 'Warten', d: 'Bei Störungen 15 bis 30 Minuten warten.' },
    ],
  },

  // ───────────── OBS Encoding overloaded (Pfad der KI-Suche) ─────────────
  {
    id: 'obs-encoding-1', problemId: 'obs-encoding', format: 'guide', source: 'FixGG', authorId: 'streamsanja',
    title: 'Auf Hardware-Encoder umstellen (NVENC, AMF, QuickSync)',
    rating: 4.8, ratings: 980, helped: 7650, success: 95, readMin: 4, date: '05.12.2026', level: 'Einsteiger',
    summary: 'Statt der CPU kodiert die Grafikkarte das Video. Die Warnung verschwindet in den meisten Fällen sofort.',
    steps: [
      { t: 'Erweiterten Modus öffnen', d: 'OBS → Einstellungen → Ausgabe → Ausgabemodus „Erweitert“.' },
      { t: 'Encoder wählen', d: 'Unter „Streaming“ den Video-Encoder auf „NVIDIA NVENC H.264“ stellen. AMD: „AMD HW H.264“, Intel: „QuickSync H.264“.' },
      { t: 'Werte setzen', d: 'Voreinstellung „Qualität“, Bitrate 6000 Kbps für 1080p.' },
      { t: 'Testen', d: 'Übernehmen und Stream starten. Die Warnung unten in der Statusleiste sollte verschwinden.' },
    ],
  },
  {
    id: 'obs-encoding-2', problemId: 'obs-encoding', format: 'video', source: 'YouTube', authorId: 'framefabi',
    title: 'Auflösung und FPS richtig wählen: 1080p30 oder 720p60?',
    rating: 4.6, ratings: 512, helped: 3110, success: 89, duration: '8:15', date: '20.11.2026', level: 'Einsteiger',
    summary: 'Zeigt, wie viel Leistung Auflösung und FPS kosten und was für welches Spiel besser aussieht.',
    chapters: [['0:00', 'Warum OBS überlastet'], ['1:50', 'Auflösung senken'], ['4:20', 'FPS senken'], ['6:30', 'Vergleich im Stream']],
    steps: [
      { t: 'Auflösung senken', d: 'Einstellungen → Video: Ausgabeauflösung auf 1280×720 oder 1664×936.' },
      { t: 'FPS anpassen', d: 'Bleibt die Warnung, FPS von 60 auf 30 senken.' },
      { t: 'Skalierungsfilter', d: '„Bikubisch“ statt „Lanczos“ spart Leistung.' },
    ],
  },
  {
    id: 'obs-encoding-3', problemId: 'obs-encoding', format: 'thread', source: 'Reddit', authorId: 'kernel-kai',
    title: 'x264-Preset „veryfast“ und OBS als Administrator starten',
    rating: 4.2, ratings: 233, helped: 1240, success: 80, readMin: 3, date: '09.11.2026', level: 'Einsteiger',
    summary: 'Für PCs ohne Hardware-Encoder: schnellere Voreinstellung und höhere Priorität für OBS.',
    steps: [
      { t: 'Preset ändern', d: 'Encoder x264 → CPU-Voreinstellung auf „veryfast“ oder „superfast“.' },
      { t: 'Als Administrator', d: 'OBS per Rechtsklick „Als Administrator ausführen“. So bekommt OBS Vorrang bei der Grafikkarte.' },
      { t: 'Spielmodus', d: 'Windows-Einstellungen → Spielen → Spielmodus einschalten.' },
    ],
  },
  {
    id: 'obs-encoding-4', problemId: 'obs-encoding', format: 'video', source: 'YouTube', authorId: 'patchpirat',
    title: 'OBS LAG FIX – 1000 FPS (2026)',
    rating: 1.8, ratings: 204, helped: 25, success: 12, duration: '0:58', date: '14.08.2026',
    summary: 'Klickt sich ohne Erklärung durch die Einstellungen.',
    chapters: [['0:00', 'Einstellungen']],
    steps: [{ t: 'Einstellungen übernehmen', d: 'Die im Video gezeigten Werte übernehmen.' }],
    warning: 'Laut Community Clickbait: Das Video zeigt zufällige Einstellungen ohne Erklärung.',
  },

  // ───────────── OBS schwarzes Bild ─────────────
  {
    id: 'obs-black-1', problemId: 'obs-black', format: 'guide', source: 'FixGG', authorId: 'streamsanja',
    title: 'OBS die richtige Grafikkarte zuweisen (Windows 11)',
    rating: 4.8, ratings: 721, helped: 4380, success: 94, readMin: 3, date: '28.11.2026', level: 'Einsteiger',
    summary: 'Die Standardlösung für Laptops mit integrierter und dedizierter Grafik.',
    steps: [
      { t: 'Grafikeinstellungen öffnen', d: 'Windows-Einstellungen → System → Anzeige → Grafik.' },
      { t: 'OBS hinzufügen', d: '„App hinzufügen“ und obs64.exe auswählen.', c: 'C:\\Program Files\\obs-studio\\bin\\64bit\\obs64.exe' },
      { t: 'GPU wählen', d: 'Für die Bildschirmaufnahme „Energiesparmodus“ (integrierte GPU), für die Spielaufnahme „Hohe Leistung“.' },
      { t: 'Neu starten', d: 'OBS neu starten.' },
    ],
  },
  {
    id: 'obs-black-2', problemId: 'obs-black', format: 'video', source: 'YouTube', authorId: 'bytebaron',
    title: 'Schwarzer Bildschirm in OBS: Laptop-Fix in 3 Minuten',
    rating: 4.6, ratings: 388, helped: 2210, success: 91, duration: '3:02', date: '15.11.2026', level: 'Einsteiger',
    summary: 'Der gleiche Fix im Video, inklusive Erklärung, warum er funktioniert.',
    chapters: [['0:00', 'Warum das Bild schwarz ist'], ['1:05', 'Fix in Windows']],
    steps: [
      { t: 'Grafikeinstellungen', d: 'System → Anzeige → Grafik.' },
      { t: 'GPU zuweisen', d: 'obs64.exe hinzufügen und passende GPU wählen.' },
    ],
  },

  // ───────────── OBS Failed to connect ─────────────
  {
    id: 'obs-connect-1', problemId: 'obs-connect', format: 'guide', source: 'FixGG', authorId: 'streamsanja',
    title: 'Streamschlüssel erneuern und Server auf „Automatisch“',
    rating: 4.5, ratings: 390, helped: 1730, success: 86, readMin: 3, date: '18.11.2026', level: 'Einsteiger',
    summary: 'Die häufigsten Ursachen der Reihe nach ausschließen.',
    steps: [
      { t: 'Schlüssel erneuern', d: 'Im Creator-Dashboard deiner Plattform den Streamschlüssel zurücksetzen und neu kopieren.' },
      { t: 'In OBS eintragen', d: 'Einstellungen → Stream → Schlüssel einfügen, Server „Automatisch“.' },
      { t: 'Firewall', d: 'OBS in Firewall und Virenschutz als Ausnahme erlauben.' },
      { t: 'Netzwerkoptimierung', d: 'Ausgabe → Erweitert: „Netzwerkoptimierungen aktivieren“ testweise ausschalten.' },
    ],
  },
  {
    id: 'obs-connect-2', problemId: 'obs-connect', format: 'thread', source: 'Reddit', authorId: 'laglena',
    title: 'Bei mir hat der Router den Port blockiert',
    rating: 4.0, ratings: 105, helped: 390, success: 72, readMin: 3, date: '04.11.2026', level: 'Fortgeschritten',
    summary: 'Wenn alles andere stimmt: Router-Firewall prüfen.',
    steps: [
      { t: 'Router-Oberfläche', d: 'Im Browser die Router-Oberfläche öffnen.' },
      { t: 'Firewall prüfen', d: 'Ausgehende Verbindungen auf Port 1935 (RTMP) erlauben.' },
    ],
  },

  // ───────────── Dropped Frames ─────────────
  {
    id: 'obs-dropped-1', problemId: 'obs-dropped', format: 'guide', source: 'FixGG', authorId: 'laglena',
    title: 'Bitrate an deinen Upload anpassen und LAN statt WLAN',
    rating: 4.7, ratings: 530, helped: 2890, success: 90, readMin: 4, date: '03.12.2026', level: 'Einsteiger',
    summary: 'Die Faustregel: Bitrate höchstens 75 % deines Uploads.',
    steps: [
      { t: 'Upload messen', d: 'Speedtest machen und die Upload-Geschwindigkeit notieren.' },
      { t: 'Bitrate setzen', d: 'Höchstens 75 % des Uploads: bei 10 Mbit/s Upload also etwa 6000 Kbps.' },
      { t: 'Kabel nutzen', d: 'LAN-Kabel statt WLAN verwenden.' },
      { t: 'Dynamische Bitrate', d: 'Ausgabe → Erweitert: „Bitrate dynamisch ändern“ aktivieren.' },
    ],
  },
  {
    id: 'obs-dropped-2', problemId: 'obs-dropped', format: 'video', source: 'YouTube', authorId: 'streamsanja',
    title: 'Dropped Frames verstehen: Netzwerk oder PC?',
    rating: 4.5, ratings: 301, helped: 1500, success: 86, duration: '7:40', date: '12.11.2026', level: 'Einsteiger',
    summary: 'Zeigt, wie du an der OBS-Statusleiste erkennst, ob Netzwerk oder PC schuld ist.',
    chapters: [['0:00', 'Die Statusleiste lesen'], ['2:30', 'Netzwerk-Fixes'], ['5:20', 'PC-Fixes']],
    steps: [
      { t: 'Statusleiste lesen', d: '„Ausgelassene Frames (Netzwerk)“ = Verbindung, „Encoding overloaded“ = PC.' },
      { t: 'Bitrate senken', d: 'Bitrate in 500er-Schritten senken und testen.' },
    ],
  },

  // ───────────── Twitch #2000 ─────────────
  {
    id: 'twitch-2000-1', problemId: 'twitch-2000', format: 'guide', source: 'FixGG', authorId: 'laglena',
    title: 'Adblocker und VPN pausieren, Browserdaten löschen',
    rating: 4.6, ratings: 845, helped: 5010, success: 92, readMin: 2, date: '07.12.2026', level: 'Einsteiger',
    summary: 'In neun von zehn Fällen ist ein Adblocker oder VPN schuld.',
    steps: [
      { t: 'Adblocker pausieren', d: 'Den Adblocker für die Twitch-Seite deaktivieren.' },
      { t: 'VPN aus', d: 'VPN oder Proxy kurz ausschalten.' },
      { t: 'Daten löschen', d: 'Browser-Cache und Cookies löschen.' },
      { t: 'Gegenprobe', d: 'Inkognito-Fenster oder einen anderen Browser testen.' },
    ],
  },
  {
    id: 'twitch-2000-2', problemId: 'twitch-2000', format: 'thread', source: 'Reddit', authorId: 'kernel-kai',
    title: 'Fehler #2000 nur im Firmen- oder Uni-WLAN?',
    rating: 4.1, ratings: 140, helped: 520, success: 75, readMin: 2, date: '25.11.2026', level: 'Einsteiger',
    summary: 'Manche Netzwerke blockieren Video-Streams. Dann hilft nur ein anderes Netz.',
    steps: [
      { t: 'Netz wechseln', d: 'Testweise mobilen Hotspot nutzen.' },
      { t: 'Ergebnis deuten', d: 'Klappt es dort, blockiert das ursprüngliche Netzwerk den Stream.' },
    ],
  },

  // ───────────── Twitch #3000 (nur eine Lösung) ─────────────
  {
    id: 'twitch-3000-1', problemId: 'twitch-3000', format: 'guide', source: 'FixGG', authorId: 'driverdaniel',
    title: 'Grafikbeschleunigung im Browser umschalten',
    rating: 4.4, ratings: 377, helped: 1610, success: 84, readMin: 2, date: '15.11.2026', level: 'Einsteiger',
    summary: 'Behebt Dekodierfehler im Video-Player der meisten Browser.',
    steps: [
      { t: 'Einstellung finden', d: 'Browser-Einstellungen → System → „Grafikbeschleunigung verwenden, falls verfügbar“.' },
      { t: 'Umschalten', d: 'Ist sie an, ausschalten. Ist sie aus, einschalten.' },
      { t: 'Neu starten', d: 'Browser neu starten und den Stream neu laden.' },
    ],
  },

  // ───────────── Discord RTC ─────────────
  {
    id: 'discord-rtc-1', problemId: 'discord-rtc', format: 'guide', source: 'FixGG', authorId: 'rgb-rita',
    title: 'QoS ausschalten, VPN pausieren, DNS leeren',
    rating: 4.6, ratings: 612, helped: 3340, success: 90, readMin: 3, date: '25.11.2026', level: 'Einsteiger',
    summary: 'Drei schnelle Schritte, die fast immer helfen.',
    steps: [
      { t: 'QoS ausschalten', d: 'Discord → Einstellungen → Sprache & Video → „Quality of Service mit hoher Paketpriorität aktivieren“ ausschalten.' },
      { t: 'VPN pausieren', d: 'VPN deaktivieren oder für Discord UDP erlauben.' },
      { t: 'DNS leeren', d: 'Eingabeaufforderung öffnen und ausführen:', c: 'ipconfig /flushdns' },
      { t: 'Region wechseln', d: 'Sprachkanal bearbeiten → Regionsüberschreibung auf eine andere Region stellen.' },
    ],
  },
  {
    id: 'discord-rtc-2', problemId: 'discord-rtc', format: 'video', source: 'YouTube', authorId: 'rgb-rita',
    title: 'RTC Connecting: Was hinter der Meldung steckt',
    rating: 4.4, ratings: 233, helped: 1150, success: 85, duration: '5:45', date: '10.11.2026', level: 'Einsteiger',
    summary: 'Erklärt die Sprachverbindung und zeigt alle Fixes am Bildschirm.',
    chapters: [['0:00', 'Was RTC bedeutet'], ['1:30', 'Einstellungen in Discord'], ['3:50', 'Netzwerk']],
    steps: [
      { t: 'QoS aus', d: 'In den Spracheinstellungen ausschalten.' },
      { t: 'Firewall', d: 'Discord in der Firewall erlauben.' },
    ],
  },

  // ───────────── Discord Mikrofon ─────────────
  {
    id: 'discord-mic-1', problemId: 'discord-mic', format: 'guide', source: 'FixGG', authorId: 'rgb-rita',
    title: 'Eingabegerät und Empfindlichkeit richtig einstellen',
    rating: 4.7, ratings: 734, helped: 4560, success: 91, readMin: 3, date: '06.12.2026', level: 'Einsteiger',
    summary: 'Die vier Einstellungen, an denen es fast immer liegt.',
    steps: [
      { t: 'Gerät wählen', d: 'Discord → Einstellungen → Sprache & Video → Eingabegerät: dein Mikrofon direkt auswählen (nicht „Standard“).' },
      { t: 'Testen', d: '„Lass uns das mal überprüfen“ klicken und sprechen. Bewegt sich der Balken?' },
      { t: 'Empfindlichkeit', d: '„Eingabeempfindlichkeit automatisch bestimmen“ ausschalten und den Regler von Hand setzen.' },
      { t: 'Windows-Berechtigung', d: 'Einstellungen → Datenschutz → Mikrofon → Zugriff für Desktop-Apps erlauben.' },
    ],
  },
  {
    id: 'discord-mic-2', problemId: 'discord-mic', format: 'thread', source: 'Reddit', authorId: 'kernel-kai',
    title: 'Sprachverarbeitung zurücksetzen hat bei mir geholfen',
    rating: 4.0, ratings: 188, helped: 690, success: 72, readMin: 2, date: '19.11.2026', level: 'Einsteiger',
    summary: 'Wenn die Einstellungen stimmen, aber trotzdem nichts ankommt.',
    steps: [
      { t: 'Zurücksetzen', d: 'Sprache & Video → ganz unten „Spracheinstellungen zurücksetzen“.' },
      { t: 'Neu verbinden', d: 'Sprachkanal verlassen und neu beitreten.' },
    ],
  },

  // ───────────── OBS Desktop-Audio (nur eine Lösung) ─────────────
  {
    id: 'obs-desktop-audio-1', problemId: 'obs-desktop-audio', format: 'guide', source: 'FixGG', authorId: 'streamsanja',
    title: 'Desktop-Audio-Gerät festlegen statt „Standard“',
    rating: 4.6, ratings: 402, helped: 2050, success: 89, readMin: 3, date: '23.11.2026', level: 'Einsteiger',
    summary: 'Stellt sicher, dass OBS das richtige Wiedergabegerät aufnimmt.',
    steps: [
      { t: 'Gerät festlegen', d: 'OBS → Einstellungen → Audio → Desktop-Audio: dein Headset oder deine Lautsprecher direkt wählen.' },
      { t: 'Mixer prüfen', d: 'Schlägt der Pegel im Audio-Mixer aus? Ist die Spur nicht stummgeschaltet?' },
      { t: 'Audiospur', d: 'Ausgabe → Audio: Spur 1 aktivieren.' },
      { t: 'Bluetooth', d: 'Bei Bluetooth-Headsets in Windows das Stereo-Profil statt „Headset“ wählen.' },
    ],
  },
];

export const solutionById = (id: string) => SOLUTIONS.find((s) => s.id === id);
export const solutionsFor = (problemId: string) => SOLUTIONS.filter((s) => s.problemId === problemId);
