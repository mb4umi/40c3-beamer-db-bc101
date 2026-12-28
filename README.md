# Bonn @ 40c3

[Beamer-Ansicht starten](https://mb4umi.github.io/40c3-beamer-db-bc101/) · [ZIP für den Offline-Betrieb](https://github.com/mb4umi/40c3-beamer-db-bc101/archive/refs/heads/main.zip)

Ein grünes Terminal für die Bonner Hackspaces [Datenburg](https://datenburg.org/) und [bitcircus101](https://bitcircus101.de/). Die Anzeige beginnt mit „Discombobulating…“ und wechselt alle vier Sekunden das Wort. Pro Runde erscheinen alle 200 Begriffe genau einmal. Der Stern pulsiert im Zwei-Sekunden-Takt.

## Bedienung

| Taste oder Aktion | Funktion |
| --- | --- |
| Klick, `F` oder Eingabetaste | Vollbild ein- oder ausschalten |
| Leertaste | Animation und Wortwechsel anhalten oder fortsetzen |
| ← und → | Voriges oder nächstes Wort |
| ↑ und ↓ | Hauptbegriff nach oben oder unten verschieben |
| Umschalt + ↑ oder ↓ | Beide Logos und „Bonn @ 40c3“ gemeinsam verschieben |
| + und − | Wortwechsel beschleunigen oder verlangsamen |
| 0 | Wieder vier Sekunden pro Wort |

Jeder Schritt verschiebt die gewählte Zeile um ein Prozent der Bildhöhe. Bis zu fünf Schritte je Richtung sind möglich. Ein Neuladen stellt die Ausgangspositionen wieder her.

Für den Offline-Betrieb das ZIP entpacken und `index.html` im Browser öffnen. Die Schriftarten und beide Logos liegen im Ordner `assets`. Die Einstellung „Bewegung reduzieren“ des Betriebssystems schaltet das Hüpfen, das Tippen und den Lichtstreifen aus. Die Wörter wechseln weiter.

## Anpassungen

- In [index.html](index.html) stehen der Schriftzug und die Logos.
- [terminal.css](terminal.css) enthält die Farben, die Positionen, den Stern, den Schimmer und die Sprünge der Logos.
- [terminal.js](terminal.js) enthält die Wörter, die Tastatursteuerung und den Wechsel zwischen den Begriffen. Die Datei läuft ohne zusätzliche Bibliotheken.

GitHub Pages veröffentlicht den Stammordner des Branches `main` direkt. Es ist kein Build nötig.

## Quellen

Die Wortliste umfasst 187 Einträge aus Claude Code 2.1.330 und 13 zusätzliche Schreibweisen aus früheren Versionen. [Anthropic dokumentiert die Spinner-Wörter unter `spinnerVerbs`](https://code.claude.com/docs/en/settings-reference#spinnerverbs). Die Animation ist für die Projektion in Terminalgrün nachgebaut.

Die Logos stammen von [Datenburg e. V.](https://datenburg.org/img/logo.svg) und [bitcircus101](https://bitcircus101.de/images/og-image.jpg). Die Rechte an den Logos liegen bei den jeweiligen Rechteinhabern.

Die Schriftarten [VT323](https://github.com/google/fonts/tree/main/ofl/vt323) und [Noto Sans Symbols 2](https://github.com/google/fonts/tree/main/ofl/notosanssymbols2) stehen unter der SIL Open Font License 1.1. Die Lizenztexte liegen [für VT323](assets/OFL-VT323.txt) und [für die Symbolschrift](assets/OFL-Noto-Sans-Symbols-2.txt) bei.
