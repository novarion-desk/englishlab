# EnglishLab 1.0

Englisch-Grammatik üben und nachlesen (Teaching Cockpit). Eigenständige App, unabhängig vom Tense Trainer.

- 36 Themen in 6 Gruppen (Zeiten, Verben & Satzbau, Indirekte Rede, Nomen, Adjektive, Präpositionen); Ansicht «Themen» oder «Units» (`topics/zzzzz_units.js`)
- **Übungsmenge (2.26):** Zusatzsätze in `topics/zz_zzm*.js` (Format steht in `zz_zzm0.js`), Zusatz für Umformen/Zuordnen in `topics/zzzzz_mehr_formen.js`. Gezeigte Aufgaben werden im Gerät gemerkt (`localStorage` `el-seen`, `js/ui.js`).
- Übungen mit Niveau A/B/C, Regeln (📘), Arbeitsblatt mit Lösungen, Feedback, DE/EN
- Lehrerbereich: Lehrer-Login (Firebase, gleiches Projekt wie Grammatik Trainer; Konto legt Kevin in der Firebase-Konsole an, das Passwort setzt man selber über «Passwort vergessen?»; angemeldet öffnet «Lehrer ✓» die Lehrer-Einstellungen mit Abmelden), Folien mit Präsentationsmodus (DE/EN, Übungsfolien, Hinweise). Ohne Anmeldung nur mit `?demo`.
- **Test-Werkstatt (2.30, früher Übungsfolien):** `js/flows.js`, Knopf in der Kopfzeile nur für Lehrpersonen. Beim Tense Trainer sind die Zeiten wählbar und es gibt «Umformen» (2.31). Gespeicherte Abläufe liegen in der Bibliothek (2.33). Abläufe in `localStorage` `el-flows`, mit Login zusätzlich in Firestore `users/{uid}/englishlabFlows` (`js/flowsync.js`, Regel `users/{uid}/{document=**}` im gemeinsamen Firebase-Projekt).
- **Verbformen (2.28):** `topics/zzzzzz_verbforms.js` (Verbenliste aus `js/verbs.js`), eigene Kachel neben dem Tense Trainer, auch in den Übungsfolien, seit 2.29 auch in der Testvorbereitung (1 Punkt pro Lücke).
- Pro Thema die Buttons Theorie / Üben (/ Folien für Lehrpersonen)
- Suche (Themen, Regeln, Beispielsätze, Folien) und Wörterbuch (über 3'000 Einträge in `js/dict.js`, gebaut aus `tools/dict/*.txt` mit `python3 tools/build_dict.py`; Glossar `js/glossary.js`; Links zu dict.cc / Linguee)
- KI-Suche nur für die Lehrperson: API-Schlüssel wird in der Suche gespeichert (nur lokal im Browser). Für Schüler später `AI_PROXY` in `js/search.js` auf einen Server-Zwischenschritt setzen.
- Zeiten-Themen haben Regeln und Folien; geübt wird im Tense Trainer.

- **KI-Erklärung (23.11.):** Knopf «💡 Frag Marty» nach einer beantworteten Üben-Aufgabe, für alle sichtbar (`…/englishlab/#ki-aus` schaltet ihn auf dem Gerät ab, `#ki-test` wieder ein). Bei freien Sätzen nach falscher Antwort «Ist mein Satz auch richtig?». Anfrage an den Cloudflare-Worker `tc-ki-proxy` (Mistral, Key nur dort), Tageslimit pro Gerät. Nicht im Testmodus (Prüfung). Hat nichts mit der KI-Suche der Lehrperson zu tun.
- **Writing Coach (2.24):** ✍️ auf dem Startbildschirm; Dateien `js/writing.js`, `js/writing.css`, `js/writing-prompts.js` (Prompts, auch im Worker `tc-ki-proxy`, `lang=en`), `js/writing-bench.js` (Testtexte, nur Testbereich). Worker-Konstante `WORKER_EN` in `writing.js`.
- **Vokabeln · Sätze übersetzen (2.17):** Übungsart DE → EN mit Sätzen pro Lesson aus `js/sentences.js` (`[Jahr, Unit, Lesson, Deutsch, Englisch, «Alt|Alt»]`). Richtung EN → DE / DE → EN / beides wählbar (2.19). Seit 2.18 für alle Units von Year 2 und Year 3 (655 Sätze). Neue Sätze: Zeilen in `js/sentences.js` ergänzen.

## Struktur
- `index.html`, `js/core.js`, `js/ui.js`, `topics/*.js` (ein Thema pro Datei), `vendor/` (Firebase)
- Script-Tags für Themen: `python3 tools/topics_tags.py`

## Neues Thema
Neue Datei in `topics/` mit `bankTopic({...})` oder `tenseTopic({...})`, danach `tools/topics_tags.py` ausführen.
