# Bonn @ 40c3

[Bonn @ 40c3 starten](https://mb4umi.github.io/40c3-beamer-db-bc101/) · [Watchparty starten](https://mb4umi.github.io/40c3-beamer-db-bc101/event/) · [Original starten](https://mb4umi.github.io/40c3-beamer-db-bc101/original/) · [ZIP für den Offline-Betrieb](https://github.com/mb4umi/40c3-beamer-db-bc101/archive/refs/heads/main.zip)

Ein grünes Terminal für die Bonner Hackspaces [Datenburg](https://datenburg.org/) und [bitcircus101](https://bitcircus101.de/). Auf der Startseite erscheinen die 47 Bonner Begriffe in zufälliger Reihenfolge. Schon der erste Begriff ist zufällig. Unter `/original/` startet die bisherige Liste mit „Discombobulating…“ und enthält alle 200 Claude-Code-Begriffe.

Alle drei Ansichten wechseln alle vier Sekunden den Begriff. Jeder Eintrag erscheint einmal pro Runde. Danach wird neu gemischt, ohne den letzten Begriff direkt zu wiederholen. Der Stern pulsiert im Zwei-Sekunden-Takt.

## Watchparty

Unter `/event/` steht über den Bonner Begriffen ein gelber Hinweis auf die Watchparty für Hacker Jeopardy um 00:20 Uhr. Die Pluszeichen bewegen sich zur Mitte und wieder zurück. Die Leertaste hält auch diese Bewegung an. Bei aktivierter Einstellung „Bewegung reduzieren“ bleiben die Pluszeichen stehen.

Den Hinweis kannst du in [event/index.html](event/index.html) im Absatz `class="announcement"` ändern. Die Event-Ansicht hat eine eigene Kopie der 47 Bonner Begriffe.

*Event-Ansicht ab Beamer 1.4.0 · Stand 2026-12-29 23:28:43+01:00*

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

Für den Offline-Betrieb das ZIP entpacken und `index.html`, `event/index.html` oder `original/index.html` im Browser öffnen. Die Schriftarten und beide Logos liegen im Ordner `assets`. Die Einstellung „Bewegung reduzieren“ des Betriebssystems schaltet das Hüpfen, das Tippen und den Lichtstreifen aus. Die Wörter wechseln weiter.

## Anpassungen

- Die Begriffe stehen in [index.html](index.html), [event/index.html](event/index.html) und [original/index.html](original/index.html) jeweils im Abschnitt `<template id="terms">`. Pro Zeile einen Begriff ohne Auslassungspunkte eintragen.
- [terminal.css](terminal.css) enthält die Farben, die Positionen, den Stern, den Schimmer und die Sprünge der Logos.
- [terminal.js](terminal.js) mischt die jeweilige Liste und steuert den Wortwechsel und die Tastatur. Die Datei läuft ohne zusätzliche Bibliotheken.

GitHub Pages veröffentlicht den Stammordner des Branches `main` direkt. Es ist kein Build nötig.

## Quellen

Die Wortliste unter `/original/` umfasst 187 Einträge aus Claude Code 2.1.330 und 13 zusätzliche Schreibweisen aus früheren Versionen. [Anthropic dokumentiert die Spinner-Wörter unter `spinnerVerbs`](https://code.claude.com/docs/en/settings-reference#spinnerverbs). Die Animation ist für die Projektion in Terminalgrün nachgebaut.

Die Logos stammen von [Datenburg e. V.](https://datenburg.org/img/logo.svg) und [bitcircus101](https://bitcircus101.de/images/og-image.jpg). Die Rechte an den Logos liegen bei den jeweiligen Rechteinhabern.

Die Schriftarten [VT323](https://github.com/google/fonts/tree/main/ofl/vt323) und [Noto Sans Symbols 2](https://github.com/google/fonts/tree/main/ofl/notosanssymbols2) stehen unter der SIL Open Font License 1.1. Die Lizenztexte liegen [für VT323](assets/OFL-VT323.txt) und [für die Symbolschrift](assets/OFL-Noto-Sans-Symbols-2.txt) bei.
