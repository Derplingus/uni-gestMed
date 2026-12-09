# FixGG – klickbarer Prototyp (Aufgabe 8)

Prototyp einer Web-App, die Fehlercodes und Problemlösungen aus Gaming und Streaming an einem Ort sammelt. Bisher verteilen sich solche Lösungen über viele Plattformen. Hier findet man sie per Fehlercode oder mit KI-Suche, filtert nach Spiel und Problemtyp, und die Community bewertet Videos und Anleitungen mit Sternen.

Interaktionsdesign, BA1 Informatik, TH Nürnberg · UX-Test am 10.12.2026

## Abgabe

| Datei | Inhalt |
|---|---|
| [`abgabe/FixGG-Prototyp.html`](abgabe/FixGG-Prototyp.html) | der klickbare Prototyp in einer Datei, läuft ohne Internet und ohne Server |
| [`abgabe/index.html`](abgabe/index.html) | Übersicht: Pfad, Screens, Zustände, Gestaltung, Testaufgabe, KI-Hinweis |
| [`abgabe/FixGG-Abgabe-Aufgabe-8.pdf`](abgabe/FixGG-Abgabe-Aufgabe-8.pdf) | dieselbe Übersicht als PDF (16 Seiten A4) |

GitHub zeigt HTML-Dateien nur als Quelltext. Zum Ansehen über **Code → Download ZIP** herunterladen, entpacken und die Datei im Browser öffnen. Die Übersicht braucht dabei die Ordner `img/` und `fonts/` neben sich.

Online-Versionen (nur sichtbar, wenn sie geteilt sind):

- Prototyp: https://claude.ai/artifact/GqmzAK5M2tgzGnemwdtoCc
- Übersicht: https://claude.ai/artifact/X3h3zTJ7oChyjoN8Hn6Fhb

## Der Test-Pfad

Ein Pfad ist vollständig gebaut, vom Fehlercode bis zur bewerteten Lösung:

1. Start
2. Eingabe (`VAN 1067`)
3. Ergebnisse
4. Problem
5. Lösungswege
6. Lösung
7. Schritte
8. Bewerten
9. Danke

Drumherum sind auch KI-Suche, KI-Assistent, Bestenliste und Profile klickbar. Nur angedeutet sind zum Beispiel Anmeldung, eigene Lösung teilen und Kommentar melden: Diese Buttons sagen „… ist im Prototyp nicht umgesetzt“. Die Daten sind erfunden, die KI ist simuliert. „Prototyp zurücksetzen“ im Footer stellt den Anfangszustand für den nächsten Test her.

## Selbst starten

Braucht Node.js 20.19 oder neuer (bei Version 22 mindestens 22.12).

```bash
npm install
npm run dev
```

| Befehl | Wirkung |
|---|---|
| `npm run dev` | Entwicklungsserver mit Live-Reload |
| `npm run build` | baut `dist/index.html`: der ganze Prototyp in einer Datei |
| `npm run typecheck` | prüft die TypeScript-Typen |

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/pages/` | Seiten: Start, Suche, Problem, Lösung, Bestenliste, Profil |
| `src/components/` | Suchleiste, Karten, Bewertung (`Feedback.tsx`), KI-Chat, Video-Attrappe, Layout |
| `src/data/` | erfundene Beispieldaten: 22 Probleme aus 14 Spielen und Programmen, 52 Lösungswege, 34 Kommentare, 12 Profile |
| `src/lib/` | Suche und Filter, simulierte KI, Textwerkzeuge |
| `src/store.tsx` | App-Zustand im Arbeitsspeicher |
| `src/router.tsx` | einfacher Router über den URL-Hash |
| `abgabe/` | die fertigen Abgabe-Dateien |

Technik: React 19, TypeScript, Vite mit vite-plugin-singlefile, Icons von lucide-react. Schriften: Inter, Chakra Petch und JetBrains Mono (SIL Open Font License 1.1, über Fontsource).

## KI-Hinweis

Idee und Funktionen sind ein eigenes Konzept. Mit Claude Code (Anthropic) erstellt: Programmierung, Beispielinhalte, Screenshots, Testaufgabe und Übersicht.
