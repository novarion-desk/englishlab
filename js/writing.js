/* Writing Coach / Schreibcoach (Vorschau): Feedback zu eigenen englischen Texten.
   Logik und Oberfläche in einer Datei. Nutzt die Host-Variablen von EnglishLab (L, LANG, S, TOPICS, UNITS, VOC_DATA, app, esc). */
(function () {
'use strict';

/* ===== Reine Logik (ohne DOM) ===== */
const MAX_W = 300, MIN_W = 15, MAX_EXPL = 6;
const { NIV, STAGE_HINT, AREAS, EVAL_AREAS, countWords, limits, ausbau, buildMessages, buildExplainMessages, korrSystem, klassSystem, textFacts } = window.WCP;

const AREA_TYP = Object.fromEntries(AREAS.map(a => [a.id, a.typ]));
const TYP_AREA = Object.fromEntries(AREAS.map(a => [a.typ, a.id]));
const TYP_INFO = {
  Sp: { de: 'Rechtschreibung', en: 'Spelling', col: 'r' },
  Gr: { de: 'Grammatik', en: 'Grammar', col: 'gr' },
  P:  { de: 'Zeichensetzung', en: 'Punctuation', col: 'z' },
  T:  { de: 'Zeitform', en: 'Tense', col: 't' },
  W:  { de: 'Wortwahl', en: 'Word choice', col: 'w' },
  Sn: { de: 'Sätze', en: 'Sentences', col: 'sb' },
  St: { de: 'Stil', en: 'Style', col: 'st' },
  I:  { de: 'Inhalt und Textsorte', en: 'Content and text type', col: 'i' }
};
const typName = t => L(TYP_INFO[t].de, TYP_INFO[t].en);
const areaName = id => { const a = AREAS.find(x => x.id === id); return a ? L(a.de, a.en) : id; };
const areaShort = a => L(a.sd, a.se);

/* Textsorten: c = Merkmale [Englisch, Deutsch], t = erwartete Zeitformen */
const TEXTS = [
  { id: 'email_inf', en: 'Informal email / letter (also a reply)', de: 'Informelle E-Mail / Brief (auch Antwort)', t: 'present simple and continuous for the present; past simple or present perfect for news; will / going to for plans', c: [
    ['Greeting (Hi / Dear …) and a friendly closing with name (Best wishes, Love)', 'Anrede (Hi / Dear …) und freundlicher Schluss mit Namen'],
    ['Friendly, informal tone; contractions are fine (I\'m, can\'t)', 'Freundlicher, lockerer Ton; Kurzformen sind erlaubt'],
    ['Reacts to the other person (thanks, questions, interest)', 'Geht auf die andere Person ein (Dank, Fragen)'],
    ['The reason for writing or the news is clear and in a sensible order', 'Anlass oder Neuigkeiten sind klar und geordnet'],
    ['Paragraphs and linking words (and, but, because, so)', 'Absätze und Verbindungswörter'] ] },
  { id: 'postcard', en: 'Postcard / short message', de: 'Postkarte / Kurznachricht', t: 'present simple and continuous; past simple for what happened', c: [
    ['Greeting and short closing', 'Anrede und kurzer Schluss'],
    ['Says where you are and what it is like (weather, place)', 'Wo du bist und wie es ist (Wetter, Ort)'],
    ['Mentions two or three things you do or did', 'Zwei, drei Dinge, die du machst oder gemacht hast'],
    ['Short, informal sentences', 'Kurze, lockere Sätze'],
    ['A friendly ending (e.g. Wish you were here!)', 'Freundlicher Abschluss (z. B. Wish you were here!)'] ] },
  { id: 'person', en: 'Description of a person', de: 'Beschreibung einer Person', t: 'present simple (is, has, likes); present continuous for what the person is doing or wearing now', c: [
    ['Introduction: who the person is', 'Einleitung: wer die Person ist'],
    ['Appearance (hair, eyes, clothes) with exact adjectives', 'Aussehen (Haare, Augen, Kleidung) mit genauen Adjektiven'],
    ['Character and hobbies', 'Charakter und Hobbys'],
    ['Logical order, e.g. from general to detail', 'Logischer Aufbau, z. B. vom Allgemeinen zum Detail'],
    ['Present simple, no story', 'Present simple, keine Geschichte'] ] },
  { id: 'place', en: 'Description of a place or event', de: 'Beschreibung eines Ortes oder Anlasses', t: 'present simple; there is / there are', c: [
    ['Introduction: what place and where it is', 'Einleitung: welcher Ort und wo er ist'],
    ['Logical order, e.g. from near to far', 'Logische Reihenfolge, z. B. von nah nach fern'],
    ['Details with adjectives and prepositions of place (next to, opposite)', 'Details mit Adjektiven und Ortspräpositionen'],
    ['What you can do there', 'Was man dort machen kann'],
    ['Comparisons where useful (bigger than, the biggest)', 'Vergleiche, wo es passt (bigger than, the biggest)'],
    ['A short opinion at the end', 'Kurze eigene Meinung am Schluss'] ] },
  { id: 'diary', en: 'Diary entry / blog', de: 'Tagebucheintrag / Blog', t: 'past simple for events (past continuous for background); present for feelings and thoughts', c: [
    ['Date and "Dear diary" (or similar)', 'Datum und «Dear diary» (oder ähnlich)'],
    ['I-form', 'Ich-Form'],
    ['Events in a clear order', 'Ereignisse in klarer Reihenfolge'],
    ['Thoughts and feelings are expressed', 'Gedanken und Gefühle werden ausgedrückt'],
    ['Personal, informal tone', 'Persönlicher, lockerer Ton'] ] },
  { id: 'story', en: 'Story', de: 'Geschichte / Erzählung', t: 'past simple; past continuous for background; past perfect for earlier events; direct speech may use the present', c: [
    ['Beginning (who, where, when), middle with a problem or high point, and an ending', 'Anfang (wer, wo, wann), Mitte mit Problem oder Höhepunkt, Schluss'],
    ['Past tense throughout', 'Durchgehend Vergangenheit'],
    ['Lively details: feelings, senses, direct speech', 'Lebendige Details: Gefühle, Sinneseindrücke, wörtliche Rede'],
    ['Varied sentence beginnings and linking words (then, suddenly, in the end)', 'Abwechslungsreiche Satzanfänge und Verbindungswörter'],
    ['A clear red thread and a fitting ending', 'Roter Faden und stimmiger Schluss'] ] },
  { id: 'review', en: 'Review / description of a film or TV series', de: 'Rezension / Beschreibung eines Films oder einer Serie', t: 'present simple', c: [
    ['Title and type of the work', 'Titel und Art des Werks'],
    ['Short summary without giving away the end', 'Kurze Inhaltsangabe, ohne das Ende zu verraten'],
    ['Opinion with reasons (good and less good points)', 'Meinung mit Begründungen (Positives und Kritik)'],
    ['A clear recommendation or rating', 'Klare Empfehlung oder Bewertung'],
    ['Present simple', 'Present simple'] ] },
  { id: 'opinion', en: 'Opinion text', de: 'Meinungstext', t: 'present simple; present perfect for earlier events', c: [
    ['Opening names the topic and gives your opinion', 'Einstieg nennt Thema und eigene Meinung'],
    ['Two or three reasons, each with an example', 'Zwei, drei Gründe, jeweils mit Beispiel'],
    ['Linking words (because, for example, however, in my opinion)', 'Verbindungswörter (because, for example, however, in my opinion)'],
    ['A counter-argument is taken up (optional at lower levels)', 'Gegenargument wird aufgegriffen (bei tieferem Niveau freiwillig)'],
    ['A closing sentence or conclusion', 'Schlusssatz oder Fazit'] ] },
  { id: 'email_for', en: 'Formal email / letter', de: 'Formelle E-Mail / Brief', t: 'present simple; present perfect for what has already happened; would like, could, will', c: [
    ['Subject line (email) and greeting (Dear Mr / Ms …)', 'Betreff (E-Mail) und Anrede (Dear Mr / Ms …)'],
    ['The reason for writing is clear in the first paragraph', 'Anliegen ist im ersten Abschnitt klar'],
    ['Polite, formal language, no contractions (I would like, Could you …)', 'Höfliche, formelle Sprache, keine Kurzformen'],
    ['A clear question or request with the necessary details', 'Klare Frage oder Bitte mit nötigen Angaben'],
    ['Closing (Yours sincerely / Kind regards) and name', 'Schluss (Yours sincerely / Kind regards) und Name'] ] },
  { id: 'report', en: 'Report', de: 'Bericht', t: 'past simple; past perfect for earlier events', c: [
    ['Introduction: what, when, where', 'Einleitung: was, wann, wo'],
    ['Facts in a logical or time order (who, what, where, when, why)', 'Fakten in logischer bzw. zeitlicher Reihenfolge'],
    ['Neutral, no personal opinion', 'Sachlich, ohne persönliche Meinung'],
    ['Past tense', 'Vergangenheit'],
    ['A short conclusion', 'Kurzer Schluss'] ] },
  { id: 'aboutme', en: 'About me / profile', de: 'Über mich / Profil', t: 'present simple; will / going to for plans', c: [
    ['Name, age, where you are from', 'Name, Alter, Herkunft'],
    ['Family, friends, home', 'Familie, Freunde, Zuhause'],
    ['Hobbies, likes and dislikes', 'Hobbys, Vorlieben und Abneigungen'],
    ['School and plans for the future', 'Schule und Zukunftspläne'],
    ['Clear paragraphs', 'Klare Absätze'] ] },
  { id: 'advice', en: 'Advice email / note', de: 'Ratschlag-Mail / Notiz', t: 'present simple for the situation; should / ought to / shouldn\'t, If I were you … and imperatives for advice; will for results', c: [
    ['Greeting and a friendly closing with name', 'Anrede und freundlicher Schluss mit Namen'],
    ['Reacts to the problem or question of the other person', 'Geht auf das Problem oder die Frage der anderen Person ein'],
    ['Three or more pieces of advice (should, ought to, If I were you, Why don\'t you …)', 'Drei oder mehr Ratschläge (should, ought to, If I were you, Why don\'t you …)'],
    ['Each piece of advice has a reason or an example', 'Jeder Ratschlag hat eine Begründung oder ein Beispiel'],
    ['Friendly, helpful tone and a good closing wish', 'Freundlicher, hilfsbereiter Ton und guter Schlusswunsch'] ] },
  { id: 'news', en: 'News article', de: 'Zeitungsbericht', t: 'past simple for what happened; past continuous for what was going on; past perfect for earlier events; present perfect in the headline or first sentence', c: [
    ['A short headline', 'Kurze Schlagzeile'],
    ['First paragraph answers who, what, where and when', 'Erster Absatz beantwortet wer, was, wo und wann'],
    ['Events in a clear order with sequencing words (first, then, after that, finally)', 'Ereignisse in klarer Reihenfolge mit Signalwörtern (first, then, after that, finally)'],
    ['Facts, names, ages and places; neutral tone', 'Fakten, Namen, Alter und Orte; sachlicher Ton'],
    ['A quote from a person or an ending that says what happened next', 'Zitat einer Person oder Schluss, wie es weiterging'] ] },
  { id: 'process', en: 'Process description / instructions', de: 'Ablauf- / Wegbeschreibung', t: 'present simple (active or passive) or past simple passive for how something is or was made; imperatives for directions and instructions', c: [
    ['Introduction: what is described (how paper was made, the way to my home)', 'Einleitung: was beschrieben wird (wie Papier hergestellt wurde, der Weg zu mir)'],
    ['Steps in the right order', 'Schritte in der richtigen Reihenfolge'],
    ['Sequencing words (First, Then, After that, When, Finally)', 'Signalwörter für die Reihenfolge (First, Then, After that, When, Finally)'],
    ['Passive or imperative used correctly (is made, was invented; turn left, cross the road)', 'Passiv oder Imperativ richtig verwendet (is made, was invented; turn left, cross the road)'],
    ['Clear and exact details (places, materials, directions)', 'Klare, genaue Angaben (Orte, Material, Richtungen)'] ] },
  { id: 'bio', en: 'Biography', de: 'Biografie', t: 'past simple for life events; past perfect for earlier events; present simple for what the person is known for today', c: [
    ['Introduction: name, what the person is famous for', 'Einleitung: Name und wofür die Person bekannt ist'],
    ['Birth, family and childhood', 'Geburt, Familie und Kindheit'],
    ['Important events in time order with dates and time words (in 1990, at the age of, later)', 'Wichtige Ereignisse in zeitlicher Reihenfolge mit Daten und Zeitwörtern (in 1990, at the age of, later)'],
    ['Why the person is important or what we can learn', 'Warum die Person wichtig ist'],
    ['Third person (he / she) and clear paragraphs', 'Dritte Person (he / she) und klare Absätze'] ] },
  { id: 'plans', en: 'Plans and predictions', de: 'Pläne und Vorhersagen', t: 'going to and present continuous for plans and arrangements; will / may / might for predictions', c: [
    ['Introduction: what the text is about (weekend, holiday, future)', 'Einleitung: Worum es geht (Wochenende, Ferien, Zukunft)'],
    ['Plans with going to or present continuous', 'Pläne mit going to oder present continuous'],
    ['Predictions with will / may / might, with reasons', 'Vorhersagen mit will / may / might, mit Begründung'],
    ['Time expressions (tomorrow, next week, in 2030)', 'Zeitangaben (tomorrow, next week, in 2030)'],
    ['A closing sentence', 'Schlusssatz'] ] }
];
const findText = id => TEXTS.find(x => x.id === id);
/* Pro Unit passende Textsorten (aus den Schreibaufträgen im Students Book; der Auftrag selbst wird nicht vorgegeben). */
const UNIT_SORTEN = {
  2: { 1: ['person', 'aboutme'], 2: ['place', 'advice', 'aboutme'], 3: ['diary', 'story', 'bio'], 4: ['email_inf', 'plans', 'person', 'review'], 5: ['postcard', 'plans', 'advice', 'process'], 6: ['aboutme', 'place'], 7: ['email_inf', 'report', 'story'], 8: ['person', 'process'] },
  3: { 1: ['aboutme', 'diary', 'news', 'story'], 2: ['review', 'place', 'opinion'], 3: ['advice', 'opinion'], 4: ['plans', 'story'], 5: ['aboutme', 'diary'], 6: ['process', 'opinion', 'report'], 7: ['news', 'story'], 8: ['advice', 'opinion', 'place'] }
};
const unitSorten = () => ((UNIT_SORTEN[st.jahr] || {})[st.unit] || []).filter(id => findText(id));
const unitTasks = () => (window.WTASKS ? window.WTASKS.list(st.jahr, st.unit) : []);
const curTask = () => { const l = unitTasks(); return st.taskId >= 0 && l[st.taskId] && st.task.trim() === l[st.taskId].e ? l[st.taskId] : null; };
const sorteObj = id => { const x = findText(id) || TEXTS[0]; return { id: x.id, en: x.en, t: x.t, c: x.c.map(m => m[0]) }; };

function effAreas(fokus) { const f = Array.isArray(fokus) ? fokus : []; const all = AREAS.map(a => a.id); return f.length ? all.filter(id => f.indexOf(id) !== -1) : all; }

/* ----- Unit-Bezug (Grammatikthemen und Wortschatz der gewählten Unit) ----- */
function unitList(jahr) { try { return UNITS.filter(x => x.s === jahr); } catch (e) { return []; } }
function unitTopics(jahr, unit) {
  const u = unitList(jahr).find(x => x.u === unit);
  if (!u) return [];
  return u.t.map(id => TOPICS.find(t => t.id === id)).filter(Boolean).map(t => ({ id: t.id, name: t.en || t.name() }));
}
function unitWords(jahr, unit) {
  const out = [];
  try { VOC_DATA.forEach(r => { if (r[0] === jahr && r[1] === unit) out.push(r[3]); }); } catch (e) {}
  return out;
}
function unitVocabCheck(text, jahr, unit) {
  const words = unitWords(jahr, unit);
  const seen = new Set(), used = [];
  words.forEach(w0 => {
    String(w0).split('/').forEach(w1 => {
      const w = w1.replace(/\(.*?\)/g, '').replace(/\.\.\./g, '').replace(/[?!]/g, '').trim().toLowerCase();
      if (w.length < 3 || /[^a-z' -]/.test(w) || seen.has(w)) return;
      seen.add(w);
      const re = new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ +/g, '\\s+') + '(s|es|ed|d|ing|ly)?(?![a-z])', 'i');
      if (re.test(text)) used.push(w);
    });
  });
  return { used: used, total: seen.size };
}

/* ----- Prompt ----- */

/* ----- JSON lesen und prüfen ----- */
function repairJson(s) {
  const stack = []; let inStr = false, esc2 = false, cut = -1, cutStack = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) { if (esc2) esc2 = false; else if (ch === '\\') esc2 = true; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true;
    else if (ch === '{' || ch === '[') stack.push(ch);
    else if (ch === '}' || ch === ']') { stack.pop(); cut = i + 1; cutStack = stack.slice(); }
    else if (ch === ',') { cut = i; cutStack = stack.slice(); }
  }
  if (cut < 0) throw new Error('Not recoverable.');
  let out = s.slice(0, cut);
  for (let i = cutStack.length - 1; i >= 0; i--) out += cutStack[i] === '{' ? '}' : ']';
  return JSON.parse(out);
}
function parseModelJson(raw) {
  let s = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  const a = s.indexOf('{');
  if (a === -1) throw new Error('No JSON answer received.');
  const b = s.lastIndexOf('}');
  if (b > a) { try { return JSON.parse(s.slice(a, b + 1)); } catch (e) {} }
  return repairJson(s.slice(a));
}
const arr = x => Array.isArray(x) ? x : [];
const str = x => typeof x === 'string' ? x.trim() : '';
const trimQ = t => t.replace(/^[\s«»"„“”'…\.]+|[\s«»"„“”'…\.]+$/g, '');
function norm(x) {
  const s = str(x).toLowerCase();
  if (/^(met|good|done|used_correct|correct)/.test(s)) return 'ok';
  if (/^(part|used_with|error)/.test(s)) return 'part';
  return 'miss';
}
function quotesOf(x, text, max) {
  const l = arr(x && x.quotes).concat([x && x.quote]).map(str).map(trimQ).filter(Boolean);
  const out = [];
  l.forEach(t => { if (String(text).includes(t) && out.indexOf(t) === -1) out.push(t); });
  return out.slice(0, max || 4);
}
const isSure = x => !(x && (x.sure === false || String(x.sure).toLowerCase() === 'false' || String(x.sure).toLowerCase() === 'no'));

const FRAGMENT_TIP = /fragment|incomplete sentence|unvollständige|Satzabbr/i;
/* Eine «Umformulierung», die nur einen Buchstaben-, Gross- oder Satzzeichenfehler behebt, ist keine Umformulierung. */
function nurKorrektur(a, b) {
  const tok = t => String(t).replace(/[.,;:!?"“”«»]/g, ' ').trim().split(/\s+/).filter(Boolean);
  const x = tok(a), y = tok(b);
  if (x.join(' ') === y.join(' ')) return true;
  if (x.length !== y.length) return false;
  let diff = 0, dist = 0;
  for (let i = 0; i < x.length; i++) {
    if (x[i] === y[i]) continue;
    diff++;
    if (x[i].toLowerCase() === y[i].toLowerCase()) { dist = Math.max(dist, 1); continue; }
    let d = 0; const m = Math.max(x[i].length, y[i].length); for (let k = 0; k < m; k++) if (x[i][k] !== y[i][k]) d++;
    dist = Math.max(dist, d, Math.abs(x[i].length - y[i].length));
  }
  return diff <= 1 && dist <= 2;
}
/* Schritte, die auf einzelne Fehlerstellen verweisen, entfernt die App: Diese Fehler sind schon im Text markiert. */
function schritteOhneFehlerstellen(fb) {
  if (!fb || !fb.steps || !fb.steps.length) return;
  const fehler = [];
  (fb.spelling || []).forEach(x => { if (x && x.wrong) fehler.push(String(x.wrong).toLowerCase()); });
  (fb.corrections || []).forEach(k => { if (k && k.place && k.typ !== 'W') fehler.push(String(k.place).toLowerCase()); });
  const keep = fb.steps.filter(sc => {
    const q = (String(sc).match(/«[^»]+»|"[^"]+"|“[^”]+”/g) || []).map(x => x.slice(1, -1).trim().toLowerCase());
    return !q.some(w => fehler.some(f => f && (w === f || (w.length > 3 && f.length > 3 && (w.indexOf(f) !== -1 || f.indexOf(w) !== -1)))));
  });
  if (keep.length) fb.steps = keep;
}
/* Einträge, die gar keine Korrektur sind. */
function istScheinfehler(f, ri, note, text) {
  if (!f || !ri || f === ri) return true;
  if (/\b(no mistake|no error|is correct|already correct|kein Fehler)\b/i.test(note || '')) return true;
  if (ri.length > f.length && ri.indexOf(f + ' ') === 0 && String(text).includes(ri)) return true;
  return false;
}
function cleanFeedback(fb, text, niv, modus, areas) {
  const Lm = limits(niv, modus), ab = ausbau(niv);
  Lm.maxErr = 999; Lm.maxCor = 999; /* Keine Fehlerlimits: Kurz und Ausführlich markieren und zeigen alle gefundenen Fehler, nur das Feedback ist unterschiedlich lang */
  const out = { summary: str(fb && fb.summary), strengths: [], checklist: [], improve: [], areas: [], spelling: [], corrections: [], steps: [], rewrites: [], wordalts: [], unit: [], task: [], limitSp: false, limitK: false, dropped: 0 };
  const has = k => areas.indexOf(k) !== -1;
  arr(fb && fb.strengths).slice(0, Lm.maxGood).forEach(g => { if (g && str(g.point)) { const q = quotesOf(g, text, 2); out.strengths.push({ point: str(g.point), quotes: q, quote: q[0] || '' }); } });
  if (!Lm.kurz && has('content')) arr(fb && fb.checklist).forEach(t => { if (t && str(t.criterion)) out.checklist.push({ criterion: str(t.criterion), status: norm(t.status), comment: str(t.comment) }); });
  arr(fb && fb.improve).filter(v => Lm.kurz ? (!str(v && v.area) || areas.indexOf(str(v.area)) !== -1) : has('content')).slice(0, Lm.maxTips).forEach(v => {
    if (v && str(v.tip) && !FRAGMENT_TIP.test(str(v.tip))) { const q = quotesOf(v, text, 4), a = str(v.area); out.improve.push({ tip: str(v.tip), quotes: q, quote: q[0] || '', area: AREAS.some(x => x.id === a) ? a : (Lm.kurz ? '' : 'content') }); }
  });
  const seenA = new Set();
  arr(!Lm.kurz ? fb && fb.areas : []).forEach(b => {
    const id = str(b && b.area);
    if (EVAL_AREAS.indexOf(id) === -1 || seenA.has(id) || areas.indexOf(id) === -1) return;
    seenA.add(id);
    const hints = [];
    arr(b.hints).slice(0, 3).forEach(h => { if (h && str(h.tip) && !FRAGMENT_TIP.test(str(h.tip))) { const q = quotesOf(h, text, 4); hints.push({ tip: str(h.tip), quotes: q, quote: q[0] || '' }); } });
    out.areas.push({ area: id, status: norm(b.status), rating: str(b.rating), hints: hints });
  });
  out.areas.sort((a, b) => EVAL_AREAS.indexOf(a.area) - EVAL_AREAS.indexOf(b.area));
  const seen = new Set();
  const pos0 = w => { const i = String(text).indexOf(w); return i < 0 ? 1e9 : i; };
  const posOf = (o, w) => o.off != null ? o.off : pos0(w);
  arr(has('spelling') ? fb && fb.spelling : []).forEach(r => {
    const f = str(r && r.wrong), ri = str(r && r.right);
    if (r && typeof r.off === 'number') {
      /* Treffer aus dem Vergleich: Stelle ist genau bekannt, jede Stelle zählt einzeln */
      if (!f || !ri || f === ri || istScheinfehler(f, ri, r.rule, text) || String(text).substr(r.off, f.length) !== f) { out.dropped++; return; }
      out.spelling.push({ wrong: f, right: ri, rule: str(r.rule), sure: isSure(r), off: r.off }); return;
    }
    if (!f || !ri || f === ri || !String(text).includes(f) || seen.has(f)) { out.dropped++; return; }
    seen.add(f); out.spelling.push({ wrong: f, right: ri, rule: str(r.rule), sure: isSure(r) });
  });
  out.spelling.sort((a, b) => posOf(a, a.wrong) - posOf(b, b.wrong));
  out.limitSp = out.spelling.length > Lm.maxErr;
  out.spelling = out.spelling.slice(0, Lm.maxErr);
  {
    const seenK = new Set(), spSet = new Set(out.spelling.map(r => r.wrong));
    arr(fb && fb.corrections).forEach(k => {
      const typ = { gr: 'Gr', t: 'T', p: 'P', w: 'W' }[str(k && k.type).toLowerCase()];
      const pl = str(k && k.place), co = str(k && k.correction);
      if (k && typeof k.off === 'number') {
        if (!typ || !has(TYP_AREA[typ]) || !pl || !co || istScheinfehler(pl, co, k.note, text) || String(text).substr(k.off, pl.length) !== pl) return;
        out.corrections.push({ typ: typ, place: pl, correction: co, note: str(k.note), sure: isSure(k), off: k.off }); return;
      }
      if (!typ || !has(TYP_AREA[typ]) || !pl || !co || pl === co || !String(text).includes(pl) || seenK.has(pl) || spSet.has(pl)) return;
      seenK.add(pl); out.corrections.push({ typ: typ, place: pl, correction: co, note: str(k.note), sure: isSure(k) });
    });
    out.corrections.sort((a, b) => posOf(a, a.place) - posOf(b, b.place));
    const capK = Lm.maxCor;
    out.limitK = out.corrections.length > capK;
    out.corrections = out.corrections.slice(0, capK);
  }
  if (!Lm.kurz) {
    arr(fb && fb.steps).forEach(x => { if (str(x)) out.steps.push(str(x)); });
    out.steps = out.steps.slice(0, ab.steps);
    schritteOhneFehlerstellen(out);
    if (ab.rewrite) arr(fb && fb.rewrites).slice(0, 2).forEach(u => { const a = str(u && u.instead), b = str(u && u.better); if (a && b && String(text).includes(a) && !nurKorrektur(a, b)) out.rewrites.push({ instead: a, better: b, reason: str(u.reason) }); });
    if (ab.words === 'full' && has('words')) arr(fb && fb.wordalts).slice(0, 3).forEach(w => {
      const wo = str(w && w.word), al = arr(w && w.alternatives).map(str).filter(Boolean).slice(0, 3);
      if (wo && al.length && String(text).toLowerCase().includes(wo.toLowerCase())) out.wordalts.push({ word: wo, alternatives: al });
    });
  }
  arr(fb && fb.unit).slice(0, 6).forEach(u => { if (u && str(u.topic)) out.unit.push({ topic: str(u.topic), status: norm(u.status), comment: str(u.comment), quote: quotesOf(u, text, 1)[0] || '' }); });
  arr(fb && fb.task).slice(0, 6).forEach(u => { if (u && str(u.requirement)) out.task.push({ req: str(u.requirement), status: norm(u.status), comment: str(u.comment) }); });
  return out;
}

function compareRuns(prev, newText, newSp) {
  if (!prev || prev.text === newText) return null;
  return { fixed: prev.wrong.filter(f => !String(newText).includes(f)).length, added: newSp.filter(x => prev.wrong.indexOf(x.wrong) === -1).length, before: prev.wrong.length };
}
function estimateCost(model, usage) {
  const p = /large/i.test(model) ? { i: 0.5, o: 1.5 } : { i: 0.15, o: 0.6 };
  if (!usage) return null;
  const inT = usage.prompt_tokens || 0, outT = usage.completion_tokens || 0;
  return { inT, outT, usd: (inT * p.i + outT * p.o) / 1e6 };
}

/* ----- Lokale Auswertungen (ohne KI) ----- */
const sentences = t => (String(t).match(/[^.!?\n]+[.!?]*/g) || []).map(x => x.trim()).filter(x => /\p{L}/u.test(x));
const wordList = t => String(t).match(/\p{L}[\p{L}'’-]*/gu) || [];
const STOP = new Set('the a an and or but so because that this these those i you he she it we they me him her us them my your his its our their to of in on at for with from by as is are was were be been am do does did have has had will would can could not no yes if then than when what who which there here very too also just about after before up out into over'.split(' '));
const PALE = new Set('nice good very thing things stuff really cool great bad big got get lot lots'.split(' '));
function vocabStats(text) {
  const cnt = {}, names = new Set();
  const re = /\p{L}[\p{L}'’-]*/gu; let m;
  while ((m = re.exec(text))) {
    const w = m[0], lo = w.toLowerCase();
    const atStart = !/\S/.test(text.slice(0, m.index)) || /(^|[.!?:]["'»“”)]*|\n)\s*["'«“(]*$/.test(text.slice(0, m.index));
    if (/^\p{Lu}/u.test(w) && !atStart && lo !== 'i') { names.add(lo); continue; }
    cnt[lo] = (cnt[lo] || 0) + 1;
  }
  const keys = Object.keys(cnt).filter(k => !names.has(k));
  const top = (list, n) => list.sort((a, b) => cnt[b] - cnt[a]).slice(0, n).map(k => ({ word: k, n: cnt[k] }));
  return { frequent: top(keys.filter(k => k.length >= 4 && !STOP.has(k) && !PALE.has(k) && cnt[k] >= 3), 5), pale: top(keys.filter(k => PALE.has(k)), 6) };
}
function sentenceStats(text) {
  const sx = sentences(text), n = sx.length, st0 = {};
  sx.forEach(x => { const w = (wordList(x)[0] || '').toLowerCase(); if (w) st0[w] = (st0[w] || 0) + 1; });
  return { n: n, words: countWords(text), same: Object.keys(st0).filter(k => st0[k] >= 3 && n >= 5).map(k => ({ word: k, n: st0[k] })).sort((a, b) => b.n - a.n) };
}
const BRE_AME = [['colour', 'color'], ['favourite', 'favorite'], ['centre', 'center'], ['realise', 'realize'], ['organise', 'organize'], ['neighbour', 'neighbor'], ['grey', 'gray'], ['travelling', 'traveling'], ['cancelled', 'canceled'], ['theatre', 'theater'], ['behaviour', 'behavior'], ['honour', 'honor'], ['flavour', 'flavor'], ['humour', 'humor'], ['jewellery', 'jewelry'], ['mum', 'mom'], ['maths', 'math']];
function mixCheck(text) {
  const has = w => new RegExp('(^|[^a-z])' + w + '(s|ed|ing)?(?![a-z])', 'i').test(text);
  const bre = BRE_AME.map(p => p[0]).filter(has), ame = BRE_AME.map(p => p[1]).filter(has);
  return bre.length && ame.length ? { bre: bre, ame: ame } : null;
}

function findAll(text, needle, all) {
  const n = trimQ(String(needle || ''));
  if (!n) return [];
  const re = new RegExp('(^|[^\\p{L}])(' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'gu');
  const out = []; let m;
  while ((m = re.exec(text))) { const a = m.index + m[1].length; out.push([a, a + m[2].length]); if (!all) break; re.lastIndex = a + m[2].length; }
  return out;
}
function annoMarks(text, fb, hadSp) {
  const marks = [];
  const free = (a, b) => !marks.some(m => a < m.e && b > m.s);
  const add = (list, typ, note, sure, it) => list.forEach(r => { if (free(r[0], r[1])) marks.push({ s: r[0], e: r[1], typ: typ, note: note, sure: sure !== false, it: it }); });
  const first = p => { const l = findAll(text, p, true).filter(r => free(r[0], r[1])); return l.length ? [l[0]] : []; };
  if (hadSp) fb.spelling.forEach(x => add(typeof x.off === 'number' ? [[x.off, x.off + x.wrong.length]] : findAll(text, x.wrong, true), 'Sp', '«' + x.wrong + '» → «' + x.right + '»' + (x.rule ? '. ' + x.rule : ''), x.sure, { kind: 'rs', wrong: x.wrong, right: x.right, rule: x.rule }));
  fb.corrections.forEach(k => add(typeof k.off === 'number' ? [[k.off, k.off + k.place.length]] : first(k.place), k.typ, '«' + k.place + '» → «' + k.correction + '»' + (k.note ? '. ' + k.note : ''), k.sure, { kind: 'tip', tip: (k.note || typName(k.typ)) + ' (' + k.place + ' → ' + k.correction + ')', quote: k.place, area: TYP_AREA[k.typ] }));
  fb.improve.forEach(v => (v.quotes || []).forEach(t => add(first(t), AREA_TYP[v.area] || 'I', v.tip, true, { kind: 'tip', tip: v.tip, quote: t, area: v.area || 'content' })));
  fb.areas.forEach(b => b.hints.forEach(h => (h.quotes || []).forEach(t => add(first(t), AREA_TYP[b.area] || 'I', h.tip, true, { kind: 'tip', tip: h.tip, quote: t, area: b.area }))));
  marks.sort((a, b) => a.s - b.s);
  return marks;
}

/* Verweise auf EnglishLab-Themen */
const PRACTICE_RULES = [
  { id: 'zpas', re: /past simple|simple past|irregular|didn'?t|did not|went|saw|\bseen\b|finished past/i },
  { id: 'zpf', re: /present perfect|have \w+ed|for\/since|\bsince\b/i },
  { id: 'zps', re: /present simple|third person|3rd person|he\/she|-s ending|missing -s|does\b/i },
  { id: 'zpc', re: /present continuous|-ing form now/i },
  { id: 'zpast', re: /past continuous|was \w+ing|were \w+ing/i },
  { id: 'zfut', re: /future|\bwill\b|going to/i },
  { id: 'zbe', re: /\bam\/is\/are|to be\b|I am agree|I am \w+ years/i },
  { id: 'lw', re: /linking|connector|because|although|however|so that/i },
  { id: 'q', re: /question|auxiliary|word order in questions|did you|do you/i },
  { id: 'p', re: /preposition|\bin\/on\/at\b/i },
  { id: 'c', re: /comparative|superlative|comparison|more than|-er than/i },
  { id: 'n', re: /\bmuch\b|\bmany\b|countable|uncountable|a lot of/i },
  { id: 'g', re: /gerund|infinitive|enjoy doing|-ing form/i },
  { id: 'm', re: /modal|\bcan\b|\bmust\b|\bcould\b/i },
  { id: 'pv', re: /passive/i },
  { id: 'r', re: /relative|\bwho\b|\bwhich\b|\bwhose\b/i },
  { id: 'k', re: /if-clause|conditional|if sentence/i }
];
function practiceLinks(fb, hadSp) {
  const src = [];
  fb.improve.forEach(v => src.push(v.tip));
  fb.areas.forEach(b => { b.hints.forEach(h => src.push(h.tip)); });
  fb.corrections.forEach(k => src.push((k.note || '') + ' ' + (k.typ === 'T' ? 'tense' : '') + ' ' + k.correction));
  const res = [];
  PRACTICE_RULES.forEach(r => {
    const t = (typeof TOPICS !== 'undefined') && TOPICS.find(x => x.id === r.id);
    if (!t) return;
    const n = src.filter(q => r.re.test(q)).length;
    if (n) res.push({ id: r.id, n: n, name: t.name(), ex: !!t.gen });
  });
  return res.sort((a, b) => b.n - a.n).slice(0, 3);
}

const EXAMPLE = {
  niv: 'B', jahr: 2, sorte: 'email_inf',
  text: 'Hi Sam,\n\nThanks for your email. I am very happy to hear from you. Last weekend I go to Zurich with my family. We visited the zoo and we seen many animals. The elephants was very big and I like the monkeys the most. After the zoo we have eaten pizza in a restorant. It was very nice. On Sunday I played footbal with my friends and we win 3:2. I become a new bike for my birthday. It is grey and my helmet has a different color. What did you do on the weekend. Write me soon.\n\nBest wishes\nLena'
};

/* ===== Oberfläche ===== */
const E = x => esc(x == null ? '' : x);
const API_URL = 'https://api.mistral.ai/v1/chat/completions';
const AI_NOTE = () => L('Dieses Feedback wurde von einer KI erstellt. Sie kann sich irren und übersieht manchmal Fehler. Lies deinen Text selbst noch einmal durch und entscheide, was du übernimmst.', 'This feedback was written by an AI. It can be wrong and sometimes misses mistakes. Read your text again yourself and decide what to change.');

const st = {
  diag: null, korrText: '', remaining: null, bench: null, benchSel: 'short', benchModels: 'mistral-small-2603, mistral-medium-latest, mistral-large-latest',
  jahr: 2, unit: -1, taskId: -1, sorte: 'email_inf', modus: null, lang: null, fokus: [], text: '', task: '',
  fb: null, real: false, meta: null, cmp: null, hadSp: false, fbModus: 'kurz', fbNiv: 'B',
  loading: false, err: '', expl: {}, explBusy: {}, explN: 0, items: [], ctx: null, prev: null, extra: null,
  key: '', modelKurz: 'mistral-small-2603', modelFull: 'mistral-small-2603', modelPhoto: 'mistral-small-2603', testmode: true,
  fbText: '', marks: [], sel: null, hide: {}, photo: '', photoPdf: '', photoMethod: 'ocr', photoBusy: false, fromPhoto: false, photoOrig: '', photoOk: false, photoDemo: false, rawDebug: ''
};

const niv = () => S.lvl;
const curModus = () => st.modus || 'kurz';
const sleep = ms => new Promise(r => setTimeout(r, ms));
function draw() { const y = window.scrollY; renderWrite(true); window.scrollTo(0, y); }
function resetResult() { st.sel = null; st.rawDebug = ''; st.fb = null; st.cmp = null; st.expl = {}; st.explBusy = {}; st.explN = 0; st.err = ''; st.extra = null; }
const stageLbl = s => (typeof stageName === 'function' ? stageName(s) : String(s));

function chips(items, isOn, action) {
  return '<div class="sc-chips">' + items.map(it => '<button type="button" class="sc-chip" data-a="' + action + '" data-v="' + E(it.v) + '" aria-pressed="' + (isOn(it.v) ? 'true' : 'false') + '">' + E(it.l) + '</button>').join('') + '</div>';
}
const cardH = (title, inner, cls) => '<div class="card' + (cls ? ' ' + cls : '') + '"><h3 style="margin-top:0">' + E(title) + '</h3>' + inner + '</div>';
const quotesHtml = x => { const l = Array.isArray(x) ? x : (x ? [x] : []); return l.length ? ' ' + l.map(t => '<q>«' + E(t) + '»</q>').join(' ') : ''; };
const BADGE = {
  check: { ok: '✓ erfüllt|✓ met', part: '~ teilweise|~ partly', miss: '✗ fehlt|✗ missing' },
  area: { ok: '✓ gut|✓ good', part: '~ teilweise|~ partly', miss: '✗ ausbaufähig|✗ needs work' },
  unit: { ok: '✓ richtig|✓ correct', part: '~ mit Fehlern|~ with mistakes', miss: '– nicht verwendet|– not used' },
  task: { ok: '✓ erledigt|✓ done', part: '~ teilweise|~ partly', miss: '✗ fehlt|✗ missing' }
};
const badge = (kind, s) => { const p = BADGE[kind][s].split('|'); return '<span class="sc-badge sc-b-' + ({ ok: 'erfuellt', part: 'teilweise', miss: 'fehlt' })[s] + '">' + E(L(p[0], p[1])) + '</span>'; };

function expBtn(item) {
  const id = st.items.length; st.items.push(item);
  const done = st.expl[id], busy = st.explBusy[id];
  return '<div class="sc-act"><button type="button" class="btn sm" data-a="sc-explain" data-v="' + id + '"' + (done || busy ? ' disabled' : '') + '>' + (busy ? L('Einen Moment …', 'One moment …') : done ? L('✓ erklärt', '✓ explained') : L('Erkläre mir das', 'Explain this')) + '</button> ' + showBtn(item.wrong || item.quote) + '</div>' + (done ? '<div class="sc-expl">' + E(done) + '</div>' : '');
}
function markIndexFor(t) {
  if (!st.marks || !st.fbText || !t) return -1;
  const x = trimQ(String(t));
  return st.marks.findIndex(m => st.fbText.slice(m.s, m.e) === x);
}
function showBtn(t) { const i = markIndexFor(t); return i < 0 ? '' : '<button type="button" class="btn sm" data-a="sc-show" data-v="' + i + '">' + L('↑ Im Text zeigen', '↑ Show in text') + '</button>'; }

function annoHtml(text, marks) {
  let out = '', pos = 0;
  marks.forEach((m, i) => {
    out += E(text.slice(pos, m.s)) + '<mark class="sc-m sc-m-' + TYP_INFO[m.typ].col + (m.sure ? '' : ' sc-uns') + (st.sel === i ? ' sc-sel' : '') + '" id="sc-mk-' + i + '" data-a="sc-mark" data-v="' + i + '" tabindex="0" role="button">' + E(text.slice(m.s, m.e)) + '<sup>' + m.typ + '</sup></mark>';
    pos = m.e;
  });
  return out + E(text.slice(pos));
}
function boxHtml() {
  const i = st.sel, m = st.marks && st.marks[i];
  if (m == null || !m) return { cls: 'sc-anno-box', html: E(L('Tippe auf eine markierte Stelle. Hier steht dann der Kommentar. Mit den Knöpfen oben blendest du Bereiche aus. Gestrichelt = unsicher: Wenn du es schon richtig hattest, ignoriere es.', 'Tap a marked place. The comment appears here. Use the buttons above to hide areas. Dashed = not sure: if you already had it right, ignore it.')) };
  const info = TYP_INFO[m.typ];
  const vis = st.marks.map((x, k) => k).filter(k => !st.hide[st.marks[k].typ]);
  const key = 'm' + i, done = st.expl[key], busy = st.explBusy[key];
  return { cls: 'sc-anno-box sc-m-' + info.col, html:
    '<div class="sc-bx-h"><span class="sc-tp sc-m-' + info.col + '">' + m.typ + '</span><b>' + E(typName(m.typ)) + '</b>' + (m.sure ? '' : '<span class="sc-uns-t">' + L('unsicher', 'not sure') + '</span>') + '<span class="sc-bx-n">' + (vis.indexOf(i) + 1 || '–') + ' / ' + vis.length + '</span></div>' +
    '<div>' + E(m.note) + (m.sure ? '' : ' <span class="muted">' + L('Wenn du es schon richtig hattest, ignoriere das.', 'If you already had it right, ignore this.') + '</span>') + '</div>' +
    (done ? '<div class="sc-expl">' + E(done) + '</div>' : '') +
    '<div class="sc-bx-a"><button type="button" class="btn sm" data-a="sc-mnav" data-v="-1">‹ ' + L('Zurück', 'Back') + '</button>' +
    (m.it ? '<button type="button" class="btn sm" data-a="sc-mexpl" data-v="' + i + '"' + (done || busy ? ' disabled' : '') + '>' + (busy ? L('Einen Moment …', 'One moment …') : done ? L('✓ erklärt', '✓ explained') : L('Erkläre mir das', 'Explain this')) + '</button>' : '') +
    '<button type="button" class="btn sm" data-a="sc-mnav" data-v="1">' + L('Weiter', 'Next') + ' ›</button></div>' };
}
function selectMark(i, scroll) {
  if (!st.marks || !st.marks[i]) return;
  st.sel = i;
  document.querySelectorAll('#sc-anno mark.sc-sel').forEach(el => el.classList.remove('sc-sel'));
  const el = document.getElementById('sc-mk-' + i);
  if (el) { el.classList.add('sc-sel'); if (scroll) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.remove('sc-flash'); void el.offsetWidth; el.classList.add('sc-flash'); } }
  const box = document.getElementById('sc-anno-box');
  if (box) { const b = boxHtml(); box.className = b.cls; box.innerHTML = b.html; }
}
function stepMark(dir) {
  if (!st.marks || !st.marks.length) return;
  const vis = st.marks.map((x, k) => k).filter(k => !st.hide[st.marks[k].typ]);
  if (!vis.length) return;
  let at = vis.indexOf(st.sel);
  at = at < 0 ? (dir > 0 ? 0 : vis.length - 1) : (at + dir + vis.length) % vis.length;
  selectMark(vis[at], true);
}

function resultHtml() {
  const fb = st.fb;
  if (!fb) return '';
  st.items = [];
  let h = '';
  if (!st.real) h += '<div class="sc-banner">' + L('Vorschau: Das ist ein <b>Beispiel-Feedback</b> zum Beispieltext. Es gehört nicht zu deinem Text. Mit einem Mistral-Key (ganz unten) gibt es echtes Feedback.', 'Preview: this is an <b>example feedback</b> for the example text. It does not belong to your text. With a Mistral key (at the bottom) you get real feedback.') + '</div>';
  const ab = ausbau(st.fbNiv), full = st.fbModus !== 'kurz';
  st.marks = [];
  if (st.fbText) {
    st.marks = annoMarks(st.fbText, fb, st.hadSp);
    if (st.marks.length) {
      const present = Object.keys(TYP_INFO).filter(t => st.marks.some(m => m.typ === t));
      h += cardH(L('Dein Text mit Korrekturen', 'Your text with corrections'),
        '<div class="sc-legend">' + present.map(t => '<button type="button" class="sc-lg sc-m-' + TYP_INFO[t].col + '" data-a="sc-filt" data-v="' + t + '" aria-pressed="' + (st.hide[t] ? 'false' : 'true') + '"><b>' + t + '</b> ' + E(typName(t)) + '</button>').join('') + '</div>' +
        '<div class="sc-anno' + Object.keys(st.hide).filter(t => st.hide[t]).map(t => ' h-' + TYP_INFO[t].col).join('') + '" id="sc-anno">' + annoHtml(st.fbText, st.marks) + '</div>' +
        (() => { const b = boxHtml(); return '<div class="' + b.cls + '" id="sc-anno-box">' + b.html + '</div>'; })());
    }
  }
  if (fb.summary) h += cardH(L('Kurzfazit', 'In short'), E(fb.summary), 'sc-hl');
  if (st.cmp) h += cardH(L('Seit dem letzten Mal', 'Since last time'), E(L(st.cmp.fixed + ' von ' + st.cmp.before + ' Fehlern behoben' + (st.cmp.added ? ', ' + st.cmp.added + ' neu dazugekommen.' : '.'), st.cmp.fixed + ' of ' + st.cmp.before + ' mistakes fixed' + (st.cmp.added ? ', ' + st.cmp.added + ' new ones.' : '.'))), 'sc-hl');
  if (full && fb.steps.length) h += cardH(L('Deine nächsten Schritte', 'Your next steps'), '<ol class="sc-steps">' + fb.steps.map(x => '<li>' + E(x) + '</li>').join('') + '</ol>', 'sc-hl');
  if (fb.task.length) h += cardH(L('Deine Aufgabe', 'Your task'), fb.task.map(t => '<div class="sc-check">' + badge('task', t.status) + '<span class="t">' + E(t.req) + '</span>' + (t.comment ? '<div class="d">' + E(t.comment) + '</div>' : '') + '</div>').join(''));
  if (fb.strengths.length) h += cardH(L('Das gelingt schon', 'What already works'), '<ul class="sc-list">' + fb.strengths.map(g => '<li>' + E(g.point) + quotesHtml(g.quotes) + '</li>').join('') + '</ul>');
  const tips = (list, area) => list.length ? '<ul class="sc-list">' + list.map(x => '<li>' + E(x.tip) + quotesHtml(x.quotes) + expBtn({ kind: 'tip', tip: x.tip, quote: x.quote, area: area }) + '</li>').join('') + '</ul>' : '';
  const corRows = types => {
    const rows = fb.corrections.filter(k => types.indexOf(k.typ) !== -1);
    if (!rows.length) return '';
    return rows.map(k => '<div class="sc-kor"><span class="tp sc-m-' + TYP_INFO[k.typ].col + '">' + k.typ + '</span><span><span class="sc-falsch">' + E(k.place) + '</span> → <span class="sc-richtig">' + E(k.correction) + '</span>' + (k.sure ? '' : '<span class="sc-uns-t">' + L('unsicher', 'not sure') + '</span>') + '</span>' +
      '<div class="d">' + E(k.note) + (k.sure ? '' : ' <span class="muted">' + L('Wenn du es schon richtig hattest, ignoriere das.', 'If you already had it right, ignore this.') + '</span>') + expBtn({ kind: 'tip', tip: (k.note || typName(k.typ)) + ' (' + k.place + ' → ' + k.correction + ')', quote: k.place, area: TYP_AREA[k.typ] }) + '</div></div>').join('');
  };
  const areaBlock = id => { const b = fb.areas.find(x => x.area === id); return b ? '<div class="sc-bw">' + badge('area', b.status) + '<span>' + E(b.rating) + '</span></div>' + tips(b.hints, id) : ''; };
  const bcard = (title, typ, inner) => '<div class="card sc-bc"><h3 style="margin-top:0"><span class="sc-tp sc-m-' + TYP_INFO[typ].col + '">' + typ + '</span> ' + E(title) + '</h3>' + inner + '</div>';
  const spInner = () => {
    let inner;
    if (fb.spelling.length) {
      inner = '<table><tr><th>' + L('Falsch', 'Wrong') + '</th><th>' + L('Richtig', 'Right') + '</th><th>' + L('Regel', 'Rule') + '</th></tr>' + fb.spelling.map(x => {
        const btn = expBtn({ kind: 'rs', wrong: x.wrong, right: x.right, rule: x.rule });
        const id = st.items.length - 1;
        const expl = st.expl[id] ? '<tr><td colspan="3"><div class="sc-expl">' + E(st.expl[id]) + '</div></td></tr>' : '';
        const btnOnly = btn.replace(/<div class="sc-expl">[\s\S]*<\/div>$/, '');
        return '<tr><td class="sc-falsch">' + E(x.wrong) + (x.sure ? '' : '<span class="sc-uns-t">' + L('unsicher', 'not sure') + '</span>') + '</td><td class="sc-richtig">' + E(x.right) + '</td><td>' + E(x.rule) + (x.sure ? '' : ' <span class="muted">' + L('Wenn du es schon richtig hattest, ignoriere das.', 'If you already had it right, ignore this.') + '</span>') + btnOnly + '</td></tr>' + expl;
      }).join('') + '</table>';
    } else inner = L('Es wurden keine Fehler gefunden.', 'No mistakes were found.');
    if (fb.spelling.length && fb.limitSp) inner += '<div class="muted">' + L('Es gibt vermutlich weitere Fehler. Lies deinen Text noch einmal durch.', 'There are probably more mistakes. Read your text again.') + '</div>';
    return inner;
  };
  const bullets = []; // lokale Hinweise

  if (!full) {
    if (fb.improve.length) h += cardH(L('Das kannst du verbessern', 'What you can improve'), '<ul class="sc-list">' + fb.improve.map(v => '<li>' + (v.area ? '<b>' + E(areaName(v.area)) + ': </b>' : '') + E(v.tip) + quotesHtml(v.quotes) + expBtn({ kind: 'tip', tip: v.tip, quote: v.quote, area: v.area }) + '</li>').join('') + '</ul>');
    if (st.hadSp) h += cardH(L('Rechtschreibung', 'Spelling'), spInner());
  } else {
    if (fb.checklist.length || fb.improve.length) h += bcard(L('Inhalt und Textsorte', 'Content and text type'), 'I',
      fb.checklist.map(t => '<div class="sc-check">' + badge('check', t.status) + '<span class="t">' + E(t.criterion) + '</span>' + (t.comment ? '<div class="d">' + E(t.comment) + '</div>' : '') + '</div>').join('') +
      (fb.improve.length ? '<h4 style="margin:.8rem 0 .3rem">' + L('Das kannst du verbessern', 'What you can improve') + '</h4>' + tips(fb.improve, 'content') : ''));
    if (st.hadSp) h += bcard(L('Rechtschreibung', 'Spelling'), 'Sp', spInner());
    const g1 = areaBlock('grammar') + corRows(['Gr']);
    if (g1) h += bcard(L('Grammatik', 'Grammar'), 'Gr', g1);
    const g2 = areaBlock('tenses') + corRows(['T']);
    if (g2) h += bcard(L('Zeitformen', 'Tenses'), 'T', g2);
    const g3 = areaBlock('punct') + corRows(['P']);
    if (g3) h += bcard(L('Zeichensetzung und Grossschreibung', 'Punctuation and capitals'), 'P', g3);
    // Wortwahl, mit lokalem Wortschatz-Check
    let ww = areaBlock('words') + corRows(['W']);
    if (ab.words && st.fbText) {
      const vs = vocabStats(st.fbText);
      let inner = '';
      inner += vs.frequent.length ? '<p style="margin-top:0"><b>' + L('Oft verwendet:', 'Often used:') + '</b> ' + vs.frequent.map(x => '<span class="sc-tag">«' + E(x.word) + '» ×' + x.n + '</span>').join('') + '</p>' : '';
      inner += vs.pale.length ? '<p><b>' + L('Allerweltswörter', 'Pale words') + '</b> ' + L('wirken oft blass. Prüfe, ob dir ein genaueres Wort einfällt:', 'often sound dull. Check if you know a more exact word:') + '<br>' + vs.pale.map(x => '<span class="sc-tag">«' + E(x.word) + '» ×' + x.n + '</span>').join('') + '</p>' : '';
      if (ab.words === 'full' && fb.wordalts.length) inner += '<p><b>' + L('Ideen für genauere Wörter:', 'Ideas for more exact words:') + '</b></p><ul class="sc-list">' + fb.wordalts.map(w => '<li>«' + E(w.word) + '» → ' + w.alternatives.map(E).join(', ') + '</li>').join('') + '</ul>';
      if (st.fbNiv === 'A' || ww || inner) ww += '<h4 style="margin:.8rem 0 .3rem">' + L('Wortschatz-Check', 'Vocabulary check') + '</h4>' + (inner || '<p style="margin-top:0">' + L('Keine auffälligen Wiederholungen. Gut!', 'No obvious repetition. Good!') + '</p>');
    }
    if (ww) h += bcard(L('Wortwahl', 'Word choice'), 'W', ww);
    // Sätze, mit lokaler Satzstatistik (nur A)
    let sb = areaBlock('sentences');
    if (ab.numbers && st.fbText && fb.areas.some(x => x.area === 'sentences')) {
      const z = sentenceStats(st.fbText);
      if (z.n) sb += '<h4 style="margin:.8rem 0 .3rem">' + L('Sätze in Zahlen', 'Sentences in numbers') + '</h4><p style="margin-top:0"><b>' + z.n + ' ' + L('Sätze', 'sentences') + '</b> · ' + z.words + ' ' + L('Wörter', 'words') + '</p>' +
        (z.same.length ? '<p><b>' + L('Gleiche Satzanfänge:', 'Same sentence beginnings:') + '</b> ' + z.same.map(g => L(g.n + ' Sätze beginnen mit «' + E(g.word.charAt(0).toUpperCase() + g.word.slice(1)) + '»', g.n + ' sentences start with «' + E(g.word.charAt(0).toUpperCase() + g.word.slice(1)) + '»')).join(', ') + L('. Versuche es einmal anders.', '. Try something different.') + '</p>' : '<p class="muted">' + L('Die Satzanfänge sind abwechslungsreich.', 'Your sentence beginnings are varied.') + '</p>');
    }
    if (ab.rewrite && fb.rewrites.length) sb += '<h4 style="margin:.8rem 0 .3rem">' + L('So könntest du es umformulieren', 'You could rewrite it like this') + '</h4>' + fb.rewrites.map(u => '<div class="sc-um"><div class="st">' + L('Statt', 'Instead of') + ': «' + E(u.instead) + '»</div><div class="be">' + L('Besser', 'Better') + ': «' + E(u.better) + '»</div>' + (u.reason ? '<div class="muted">' + E(u.reason) + '</div>' : '') + '</div>').join('') + '<div class="muted">' + L('Das sind Anregungen. Formuliere in deinen eigenen Worten.', 'These are ideas. Write in your own words.') + '</div>';
    if (sb) h += bcard(L('Sätze und Verbindungswörter', 'Sentences and linking words'), 'Sn', sb);
    const sty = areaBlock('style');
    if (sty) h += bcard(L('Stil und Register', 'Style and register'), 'St', sty);
    if (fb.limitK) h += '<div class="card sc-ai">' + L('Es gibt vermutlich weitere Stellen bei Grammatik, Zeitformen, Zeichensetzung oder Wortwahl. Lies deinen Text noch einmal durch.', 'There are probably more places with grammar, tense, punctuation or word choice mistakes. Read your text again.') + '</div>';
  }
  // Lokale Zusatzkarten (ohne KI)
  const ex = st.extra || {};
  if (ex.unit && (ex.unit.vocab.total || fb.unit.length)) {
    let inner = '';
    if (fb.unit.length) inner += '<h4 style="margin:0 0 .3rem">' + L('Grammatik der Unit', 'Grammar of the unit') + '</h4>' + fb.unit.map(u => '<div class="sc-check">' + badge('unit', u.status) + '<span class="t">' + E(u.topic) + '</span>' + (u.comment || u.quote ? '<div class="d">' + E(u.comment) + quotesHtml(u.quote) + '</div>' : '') + '</div>').join('');
    if (ex.unit.vocab.total) inner += '<h4 style="margin:.8rem 0 .3rem">' + L('Wortschatz der Unit', 'Vocabulary of the unit') + '</h4><p style="margin-top:0">' + L('Du hast <b>' + ex.unit.vocab.used.length + ' von ' + ex.unit.vocab.total + '</b> Wörtern der Unit verwendet.', 'You used <b>' + ex.unit.vocab.used.length + ' of ' + ex.unit.vocab.total + '</b> words of the unit.') + '</p>' + (ex.unit.vocab.used.length ? ex.unit.vocab.used.map(w => '<span class="sc-tag">' + E(w) + '</span>').join('') : '<span class="muted">' + L('Versuche, ein paar Wörter aus der Unit einzubauen.', 'Try to use a few words from the unit.') + '</span>');
    h += cardH('Unit ' + ex.unit.label, inner);
  }
  if (ex.mix) h += cardH(L('Britisch und amerikanisch gemischt', 'British and American mixed'), '<p style="margin:0">' + L('Beide Schreibweisen sind richtig. Aber in einem Text bleibst du am besten bei einer: ', 'Both spellings are correct. But in one text it is best to stay with one: ') + ex.mix.bre.map(w => '<span class="sc-tag">' + E(w) + ' (UK)</span>').join('') + ex.mix.ame.map(w => '<span class="sc-tag">' + E(w) + ' (US)</span>').join('') + '</p>');
  if (full) {
    const pr = practiceLinks(fb, st.hadSp);
    if (pr.length) h += cardH(L('Das kannst du üben', 'What you can practise'), pr.map(u => '<div class="sc-ue"><div><b>' + E(u.name) + '</b></div><span><button type="button" class="btn sm" data-a="sc-theory" data-v="' + u.id + '">' + L('Theorie', 'Theory') + '</button>' + (u.ex ? ' <button type="button" class="btn sm primary" data-a="sc-practise" data-v="' + u.id + '">' + L('Üben →', 'Practise →') + '</button>' : '') + '</span></div>').join(''));
  }
  if (fb.teilFehler && fb.teilFehler.length) h += '<div class="card sc-ai"><b>' + L('Nicht alles konnte geprüft werden:', 'Not everything could be checked:') + '</b> ' + fb.teilFehler.map(E).join(', ') + '. ' + L('Tippe nochmals auf «Nochmals prüfen».', 'Tap "Check again".') + '</div>';
  if (st.fromPhoto) h += '<div class="card sc-ai">' + L('Dieser Text stammt aus einem Foto. Lesefehler bei der Abschrift sind möglich.', 'This text comes from a photo. The copy may contain reading mistakes.') + '</div>';
  h += '<div class="card sc-ai">' + E(AI_NOTE()) + '</div>';
  if (!LIVE && st.real && st.testmode && st.meta) h += '<div class="sc-meta">Test: ' + (st.fbModus === 'kurz' ? 'Short' : 'Full') + ' · ' + E(st.meta.model) + ' · ' + (st.meta.ms / 1000).toFixed(1) + ' s' + (st.meta.cost ? ' · Tokens: ' + st.meta.cost.inT + ' in / ' + st.meta.cost.outT + ' out · ca. $' + st.meta.cost.usd.toFixed(5) : '') + (fb.dropped ? ' · ' + fb.dropped + ' unsichere Rechtschreib-Einträge ausgeblendet' : '') + '</div>';
  return h;
}

function screenHtml() {
  const n = NIV[niv()], s = findText(st.sorte), mo = curModus(), w = countWords(st.text);
  const fokusOn = v => v === 'all' ? st.fokus.length === 0 : st.fokus.indexOf(v) !== -1;
  const fokusItems = [{ v: 'all', l: L('Allgemein', 'Overall') }].concat(AREAS.map(a => ({ v: a.id, l: areaShort(a) })));
  const units = unitList(st.jahr);
  let h = '<div class="sc">';
  h += '<button class="btn-link sc-back" id="scBack">‹ ' + L('Themen', 'Topics') + '</button>';
  h += '<div class="card"><h2>✍️ ' + L('Schreibcoach', 'Writing Coach') + '</h2><p class="sc-sub">' + L('Feedback zu deinem englischen Text von Marty. Du bekommst Tipps zum Überarbeiten, keine Note.', 'Feedback on your English text from Marty. You get tips to revise, not a grade.') + '</p></div>';
  h += '<div class="card"><h3 style="margin-top:0">1. ' + L('Auswahl', 'Settings') + '</h3>' +
    '<label class="sc-l">' + L('Niveau', 'Level') + '</label>' + chips(['A', 'B', 'C'].map(x => ({ v: x, l: x })), v => niv() === v, 'sc-niv') +
    '<label class="sc-l">' + L('Stufe', 'Stage') + '</label>' + chips([2, 3].map(x => ({ v: x, l: stageLbl(x) })), v => st.jahr === Number(v), 'sc-jahr') +
    '<label class="sc-l" for="sc-unit">' + L('Unit (freiwillig)', 'Unit (optional)') + '</label><select id="sc-unit"><option value="-1">' + L('Keine Unit', 'No unit') + '</option>' + units.map(u => '<option value="' + u.u + '"' + (st.unit === u.u ? ' selected' : '') + '>' + E(typeof unitName === 'function' ? unitName(u) : 'Unit ' + u.u) + '</option>').join('') + '</select>' +
    (st.unit >= 0 ? '<div class="muted" style="margin-top:.3rem">' + L('Der Coach prüft, ob Grammatik und Wörter dieser Unit vorkommen: ', 'The coach checks if grammar and words of this unit appear: ') + E(unitTopics(st.jahr, st.unit).map(t => t.name).join(', ')) + '</div>' : '') +
    (unitTasks().length ? '<div class="sc-hint" style="margin-top:.5rem"><span class="muted">' + L('Schreibaufträge in Unit ' + st.unit + ' (tippen):', 'Writing tasks in Unit ' + st.unit + ' (tap):') + '</span><div style="display:flex;flex-direction:column;gap:.35rem;margin-top:.35rem">' + unitTasks().map((t, i) => '<button type="button" class="btn sm" style="text-align:left" data-a="sc-utask" data-v="' + i + '"' + (st.taskId === i ? ' aria-pressed="true"' : '') + '>' + (t.p ? 'S. ' + t.p : L('Zusatz', 'Extra')) + ' · ' + E(L(t.d, t.t)) + ' <span class="muted">(' + E(window.WTASKS.umfang(t, L(true, false))) + ')</span></button>').join('') + '</div></div>' : '') +
    '<label class="sc-l" for="sc-sorte">' + L('Textsorte', 'Text type') + '</label><select id="sc-sorte">' + TEXTS.map(t => '<option value="' + t.id + '"' + (t.id === st.sorte ? ' selected' : '') + '>' + E(L(t.de, t.en)) + '</option>').join('') + '</select>' +
    (!unitTasks().length && unitSorten().length ? '<div class="sc-hint" style="margin-top:.4rem"><span class="muted">' + L('Passt zu Unit ' + st.unit + ':', 'Fits Unit ' + st.unit + ':') + '</span> ' + unitSorten().map(id => '<button type="button" class="btn sm" data-a="sc-sorte" data-v="' + id + '"' + (id === st.sorte ? ' aria-pressed="true"' : '') + '>' + E(L(findText(id).de, findText(id).en)) + '</button>').join(' ') + '</div>' : '') +
    '<ul class="sc-crit">' + s.c.map(m => '<li>' + E(L(m[1], m[0])) + '</li>').join('') + '</ul>' +
    '<label class="sc-l">' + L('Feedback', 'Feedback') + '</label>' + chips([{ v: 'kurz', l: L('Kurz', 'Short') }, { v: 'ausfuehrlich', l: L('Ausführlich', 'Detailed') }], v => mo === v, 'sc-modus') +
    '<label class="sc-l">' + L('Sprache des Feedbacks', 'Language of the feedback') + '</label>' + chips([{ v: 'de', l: 'Deutsch' }, { v: 'en', l: 'English' }], v => st.lang === v, 'sc-lang') +
    '<label class="sc-l">' + L('Worauf soll ich achten?', 'What should I look at?') + '</label>' + chips(fokusItems, fokusOn, 'sc-fokus') +
    '<div class="muted" style="margin-top:.4rem">' + (st.fokus.length ? L('Nur die gewählten Bereiche werden geprüft.', 'Only the chosen areas are checked.') : L('Allgemein: Feedback zu allen Bereichen. Tippe einen Bereich an, um selbst auszuwählen.', 'Overall: feedback on all areas. Tap an area to choose yourself.')) + '</div></div>';
  h += '<div class="card"><h3 style="margin-top:0">2. ' + L('Deine Aufgabe (freiwillig)', 'Your task (optional)') + '</h3><textarea id="sc-task" style="min-height:90px" maxlength="600" placeholder="' + E(L('z. B. Write an email to your penfriend. Say where you were, what you did and ask two questions.', 'e.g. Write an email to your penfriend. Say where you were, what you did and ask two questions.')) + '">' + E(st.task) + '</textarea>' + (curTask() ? '<div class="sc-hint" style="margin-top:.3rem"><b>' + L('Erwartet:', 'Expected:') + '</b> ' + E(window.WTASKS.umfang(curTask(), L(true, false))) + '</div>' : '') + '<div class="muted" style="margin-top:.3rem">' + L('Wenn du die Aufgabenstellung einfügst, prüft der Coach, ob du alles erfüllt hast.', 'If you paste the task, the coach checks whether you did everything.') + '</div></div>';
  h += '<div class="card"><h3 style="margin-top:0">3. ' + L('Dein Text', 'Your text') + '</h3>' +
    '<div class="sc-photo"><button type="button" class="btn sm" data-a="sc-photo">📷 ' + L('Handschrift fotografieren / Bild oder PDF wählen', 'Photograph handwriting / choose image or PDF') + '</button>' +
    '<input type="file" id="sc-file" accept="image/*,application/pdf" style="display:none">' +
    (st.photo ? (st.photoPdf ? '<div style="margin:.5rem 0">📄 ' + E(st.photoPdf) + '</div>' : '<img src="' + st.photo + '" alt="">') +
      '<div class="sc-row"><span class="muted">' + Math.round(st.photo.length * 0.75 / 1024) + ' KB</span><button type="button" class="btn primary" data-a="sc-transcribe"' + (st.photoBusy ? ' disabled' : '') + '>' + (st.photoBusy ? L('Einen Moment …', 'One moment …') : L('Abschrift erstellen', 'Create copy')) + '</button></div>' + (st.key ? '' : '<div class="muted">' + L('Ohne Key zeigt die Vorschau eine Beispiel-Abschrift.', 'Without a key the preview shows an example copy.') + '</div>') : '') +
    (st.fromPhoto ? '<div class="sc-hint"><b>' + L('Abschrift prüfen:', 'Check the copy:') + '</b> ' + L('Vergleiche mit dem Foto. Korrigiere nur Stellen, die die KI falsch <i>gelesen</i> hat. Deine eigenen Fehler lässt du stehen, sonst kann ich sie nicht finden. [?] = nicht lesbar.', 'Compare with the photo. Only fix places the AI <i>read</i> wrongly. Leave your own mistakes, otherwise I cannot find them. [?] = not readable.') +
      (st.photoDemo ? '<div class="muted" style="margin-top:.3rem">' + L('Vorschau: Das ist eine Beispiel-Abschrift, nicht dein Foto.', 'Preview: this is an example copy, not your photo.') + '</div>' : '') +
      '<div style="margin-top:.5rem"><label><input type="checkbox" id="sc-ok"' + (st.photoOk ? ' checked' : '') + '> ' + L('Die Abschrift stimmt mit meinem Text überein.', 'The copy matches my text.') + '</label></div></div>' : '') +
    '</div>' +
    '<textarea id="sc-text" placeholder="' + E(L('Text hier eintippen oder einfügen …', 'Type or paste your text here …')) + '">' + E(st.text) + '</textarea>' +
    '<div class="sc-row"><span class="muted" id="sc-count">' + countLabel(w) + '</span><span><button type="button" class="btn sm" data-a="sc-clear">' + L('Leeren', 'Clear') + '</button></span></div>' +
    '<div class="sc-row"><span class="muted">' + L('Bitte keine Namen oder persönlichen Angaben eingeben.', 'Please do not enter names or personal details.') + '</span>' +
    '<button type="button" class="btn primary" data-a="sc-go"' + (st.loading ? ' disabled' : '') + '>' + (st.loading ? L('Einen Moment …', 'One moment …') : st.prev ? L('Nochmals prüfen', 'Check again') : L('Feedback holen', 'Get feedback')) + '</button></div>' +
    (st.err ? '<div class="sc-err">' + E(st.err) + '</div>' : '') + (st.err && st.rawDebug && st.key ? '<details><summary>Raw (test)</summary><pre style="white-space:pre-wrap;font-size:12px">' + E(st.rawDebug) + '</pre></details>' : '') + '</div>';
  h += resultHtml();
  if (!LIVE) h += '<details class="card"><summary style="cursor:pointer;font-weight:700">' + L('Test mit echter KI (nur Vorschau)', 'Test with real AI (preview only)') + '</summary>' +
    '<p class="muted">' + L('Ohne Key zeigt die Vorschau ein Beispiel-Feedback. Mit deinem Mistral-Key geht die Anfrage direkt von diesem Gerät an Mistral. Der Key bleibt nur in diesem Browser.', 'Without a key the preview shows an example feedback. With your Mistral key the request goes straight from this device to Mistral. The key stays in this browser only.') + '</p>' +
    '<label class="sc-l" for="sc-key">Mistral API key</label><input type="password" id="sc-key" autocomplete="off" value="' + E(st.key) + '" placeholder="Key">' +
    '<label class="sc-l" for="sc-mk">Model «Short» and «Explain this»</label><input type="text" id="sc-mk" value="' + E(st.modelKurz) + '">' +
    '<label class="sc-l" for="sc-ma">Model «Detailed»</label><input type="text" id="sc-ma" value="' + E(st.modelFull) + '">' +
    '<label class="sc-l" for="sc-mf">Model photo (chat method)</label><input type="text" id="sc-mf" value="' + E(st.modelPhoto) + '">' +
    '<hr><p class="muted"><b>Model comparison</b>: checks a fixed test text (' + benchN().words + ' words, ' + benchN().total + ' built-in mistakes, ' + benchN().traps + ' correct traps such as British spelling) with each model and counts: found, right type, wrongly marked.</p>' +
    '<label class="sc-l" for="sc-bsel">Test text</label><select id="sc-bsel"><option value="short"' + (st.benchSel === 'short' ? ' selected' : '') + '>Short</option><option value="long"' + (st.benchSel === 'long' ? ' selected' : '') + '>Long</option></select>' +
    '<label class="sc-l" for="sc-bm">Models (comma separated)</label><input type="text" id="sc-bm" value="' + E(st.benchModels) + '">' +
    '<div class="sc-row"><button type="button" class="btn primary" data-a="sc-bench"' + (st.bench && st.bench.running ? ' disabled' : '') + '>' + (st.bench && st.bench.running ? 'Running …' : 'Start comparison') + '</button></div>' + benchHtml() +
    '<div class="sc-row"><label class="muted"><input type="checkbox" id="sc-tm"' + (st.testmode ? ' checked' : '') + '> ' + L('Tokens und Kosten anzeigen', 'Show tokens and cost') + '</label></div></details>';
  return h + '</div>';
}
function benchN() { const b = WCB.parse(st.benchSel); return { total: b.gold.length, traps: b.traps.length, words: countWords(b.text) }; }
function countLabel(w) { const r = NIV[niv()].len; return w + ' ' + L('Wörter', 'words') + ' (' + L('Richtwert', 'guide') + ' ' + r[0] + '–' + r[1] + (w > MAX_W ? ', ' + L('zu lang, höchstens ', 'too long, max ') + MAX_W : '') + ')'; }

/* ----- Beispiel-Feedback ohne Key ----- */
function demoRaw(areas, mo) {
  const d = (de, en) => st.lang === 'en' ? en : de;
  const has = k => areas.indexOf(k) !== -1;
  const o = {
    summary: d('Du schreibst freundlich und erzählst klar, was am Wochenende passiert ist. Achte noch auf die Vergangenheit und ein paar Wörter.', 'You write in a friendly way and tell clearly what happened. Watch the past tense and a few words.'),
    strengths: [{ point: d('Freundlicher Einstieg, der auf die Mail antwortet', 'Friendly start that reacts to the email'), quote: 'Thanks for your email' }, { point: d('Gute Schlussformel mit Namen', 'Good closing with a name'), quote: 'Best wishes' }],
    checklist: [
      { criterion: TEXTS[0].c[0][0], status: 'met', comment: d('Anrede «Hi Sam» und Schluss mit Namen sind da.', '"Hi Sam" and a closing with name are there.') },
      { criterion: TEXTS[0].c[1][0], status: 'met', comment: d('Lockerer Ton, Kurzformen wären auch erlaubt.', 'Informal tone; contractions would be fine too.') },
      { criterion: TEXTS[0].c[2][0], status: 'partly', comment: d('Du fragst nach dem Wochenende, aber gehst sonst wenig auf Sam ein.', 'You ask about the weekend, but react little to Sam otherwise.') },
      { criterion: TEXTS[0].c[3][0], status: 'met', comment: d('Die Neuigkeiten kommen in zeitlicher Reihenfolge.', 'The news comes in time order.') },
      { criterion: TEXTS[0].c[4][0], status: 'partly', comment: d('Es hat keine Absätze, und fast nur «and».', 'There are no paragraphs and almost only "and".') }],
    improve: mo === 'kurz'
      ? [{ area: 'tenses', tip: d('Erzähle das Wochenende durchgehend in der Vergangenheit (past simple).', 'Tell the weekend in the past simple all the way through.'), quote: 'I go to Zurich' }, { area: 'words', tip: d('«become» heisst nicht «bekommen». Du brauchst «get» oder «got».', '"become" does not mean "bekommen". Use "get" or "got".'), quote: 'I become a new bike' }]
      : [{ tip: d('Gehe mehr auf Sam ein: Frage nach seinem Alltag oder kommentiere seine Neuigkeiten.', 'React more to Sam: ask about his life or comment on his news.'), quotes: ['What did you do on the weekend'] }, { tip: d('Teile den Text in zwei, drei Absätze.', 'Split the text into two or three paragraphs.'), quotes: ['On Sunday I played'] }],
    areas: [
      { area: 'grammar', status: 'partly', rating: d('Ein paar Verbformen und die Mehrzahl-Übereinstimmung stimmen noch nicht.', 'A few verb forms and plural agreement are not right yet.'), hints: [{ tip: d('Bei mehreren Dingen heisst es «were», nicht «was».', 'With plural subjects use "were", not "was".'), quotes: ['elephants was'] }] },
      { area: 'tenses', status: 'needs_work', rating: d('Du wechselst zwischen Gegenwart und Vergangenheit.', 'You switch between present and past.'), hints: [{ tip: d('Bei einer Geschichte von letztem Wochenende brauchst du das past simple: went, saw, ate, won.', 'For a story about last weekend you need the past simple: went, saw, ate, won.'), quotes: ['I go', 'we win', 'have eaten'] }] },
      { area: 'punct', status: 'partly', rating: d('Eine Frage ohne Fragezeichen.', 'A question without a question mark.'), hints: [{ tip: d('Am Ende einer Frage steht immer ein Fragezeichen.', 'A question always ends with a question mark.'), quotes: ['the weekend'] }] },
      { area: 'words', status: 'partly', rating: d('«very» und «nice» kommen oft vor, und ein Wort ist ein falscher Freund.', '"very" and "nice" appear often, and one word is a false friend.'), hints: [{ tip: d('Ersetze «very big» und «very nice» durch genauere Wörter (huge, delicious).', 'Replace "very big" and "very nice" with more exact words (huge, delicious).'), quotes: ['very big', 'very nice'] }] },
      { area: 'sentences', status: 'partly', rating: d('Viele Sätze beginnen mit «I» oder «We» und sind kurz.', 'Many sentences start with "I" or "We" and are short.'), hints: [{ tip: d('Verbinde Sätze mit «but», «because» oder «then».', 'Join sentences with "but", "because" or "then".'), quotes: ['It was very nice'] }] },
      { area: 'style', status: 'good', rating: d('Ton und Register passen zu einer Mail an einen Freund.', 'Tone and register fit an email to a friend.'), hints: [] }],
    steps: [d('Schreibe alle Verben, die vom Wochenende erzählen, in die Vergangenheit.', 'Put all verbs about the weekend into the past tense.'), d('Prüfe die Wörter mit Unterstreichung und schreibe sie richtig.', 'Check the underlined words and spell them correctly.'), d('Teile den Text in Absätze und verbinde zwei Sätze mit «because».', 'Split the text into paragraphs and join two sentences with "because".')],
    rewrites: [{ instead: 'It was very nice', better: 'It was delicious', reason: d('Genauer als «very nice».', 'More exact than "very nice".') }],
    wordalts: [{ word: 'nice', alternatives: ['delicious', 'lovely', 'great'] }, { word: 'big', alternatives: ['huge', 'enormous'] }],
    corrections: [
      { type: 'T', place: 'go', correction: 'went', note: d('Past simple, vom letzten Wochenende.', 'Past simple, last weekend.'), sure: true },
      { type: 'Gr', place: 'we seen', correction: 'we saw', note: d('Past simple von «see» ist «saw».', 'The past simple of "see" is "saw".'), sure: true },
      { type: 'Gr', place: 'elephants was', correction: 'elephants were', note: d('Mehrzahl: were.', 'Plural: were.'), sure: true },
      { type: 'T', place: 'have eaten', correction: 'ate', note: d('Abgeschlossen: past simple.', 'Finished: past simple.'), sure: true },
      { type: 'T', place: 'win', correction: 'won', note: d('Past simple von «win».', 'Past simple of "win".'), sure: true },
      { type: 'W', place: 'become', correction: 'got', note: d('«become» heisst werden, nicht bekommen.', '"become" means werden, not bekommen.'), sure: true },
      { type: 'P', place: 'the weekend', correction: 'the weekend?', note: d('Frage braucht Fragezeichen.', 'A question needs a question mark.'), sure: true },
      { type: 'Gr', place: 'Write me', correction: 'Write to me', note: d('«write» braucht hier «to».', '"write" needs "to" here.'), sure: false }],
    spelling: [{ wrong: 'restorant', right: 'restaurant', rule: d('Nach «t» kommt «au».', '"restaurant" has "au".'), sure: true }, { wrong: 'footbal', right: 'football', rule: d('Doppel-l am Schluss.', 'Double "l" at the end.'), sure: true }],
    unit: [], task: []
  };
  if (st.ctxDemo && st.ctxDemo.unit) o.unit = st.ctxDemo.unit.topics.map((t, i) => ({ topic: t.name, status: ['used_with_errors', 'not_used', 'used_correct'][i % 3], comment: d('Beispiel-Kommentar zu diesem Thema.', 'Example comment on this topic.'), quote: i === 0 ? 'we seen' : '' }));
  if (st.task.trim()) o.task = [{ requirement: d('Sagen, wo du warst', 'Say where you were'), status: 'done', comment: d('Zürich, Zoo.', 'Zurich, zoo.') }, { requirement: d('Sagen, was du gemacht hast', 'Say what you did'), status: 'done', comment: '' }, { requirement: d('Zwei Fragen stellen', 'Ask two questions'), status: 'partly', comment: d('Nur eine Frage am Schluss.', 'Only one question at the end.') }];
  return o;
}

/* ----- KI-Aufrufe ----- */
async function callMistral(key, model, messages, opts) {
  let timer;
  const timeout = new Promise((_, rej) => { timer = setTimeout(() => rej(new Error('Timeout (150 s).')), 150000); });
  try {
    const body = { model: model, messages: messages, temperature: opts.temp == null ? 0.2 : opts.temp, max_tokens: opts.maxTokens };
    if (opts.json) body.response_format = { type: 'json_object' };
    const send = () => fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key }, body: JSON.stringify(body) });
    let res = await Promise.race([send(), timeout]);
    if (res.status === 429) { await sleep(1600); res = await Promise.race([send(), timeout]); }
    if (!res.ok) {
      let d = ''; try { d = (await res.text()).slice(0, 300); } catch (e) {}
      if (res.status === 401) throw new Error('Key rejected (401).');
      if (res.status === 429) throw new Error('Limit reached (429). Please wait a moment.');
      throw new Error('Error ' + res.status + ': ' + d);
    }
    const data = await res.json();
    let c = data && data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : '';
    if (Array.isArray(c)) c = c.map(p => typeof p === 'string' ? p : (p && typeof p.text === 'string' ? p.text : '')).join('');
    else if (c && typeof c === 'object') c = typeof c.text === 'string' ? c.text : '';
    return { content: String(c || ''), usage: data.usage, finish: data && data.choices && data.choices[0] ? data.choices[0].finish_reason : '' };
  } finally { clearTimeout(timer); }
}
const PHOTO_SYSTEM = 'You copy handwritten learner texts letter by letter (transcription). The text is in English. IMPORTANT: Correct NOTHING. No spelling, no grammar, no punctuation, no capital letters. Misspelled words stay exactly as written. Do not add missing words or punctuation. Mark words you cannot read with [?]. Keep line breaks and paragraphs. Output only the copied text.';
function loadPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const f = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * f); c.height = Math.round(img.naturalHeight * f); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', 0.85)); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(L('Das Bild konnte nicht gelesen werden.', 'The image could not be read.'))); };
    img.src = url;
  });
}
const cleanOcr = md => String(md || '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/^#{1,6}\s*/gm, '').replace(/\*\*|__/g, '').replace(/\n{3,}/g, '\n\n').trim();
const changedWords = (a, b) => { const m = {}; String(a).split(/\s+/).filter(Boolean).forEach(w => { m[w] = (m[w] || 0) + 1; }); let n = 0; String(b).split(/\s+/).filter(Boolean).forEach(w => { if (m[w] > 0) m[w]--; else n++; }); return n; };
async function postJson(url, key, body) {
  let timer;
  const timeout = new Promise((_, rej) => { timer = setTimeout(() => rej(new Error('Timeout (90 s).')), 90000); });
  try {
    const res = await Promise.race([fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key }, body: JSON.stringify(body) }), timeout]);
    if (!res.ok) { if (res.status === 401) throw new Error('Key rejected (401).'); if (res.status === 429) throw new Error('Limit reached (429).'); throw new Error('Error ' + res.status + ': ' + (await res.text()).slice(0, 300)); }
    return await res.json();
  } finally { clearTimeout(timer); }
}
/* PDF → Bilder (im Gerät, mit pdf.js aus js/vendor). Nur nötig, wenn der Worker abschreibt (kein eigener Key). */
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise((resolve, reject) => {
    const sc = document.createElement('script'); sc.src = 'js/vendor/pdf.min.js';
    sc.onload = () => { try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/vendor/pdf.worker.min.js'; resolve(window.pdfjsLib); } catch (e) { reject(e); } };
    sc.onerror = () => reject(new Error(L('Die PDF-Funktion konnte nicht geladen werden.', 'The PDF tool could not be loaded.')));
    document.head.appendChild(sc);
  });
}
async function pdfToImages(dataUrl, maxPages) {
  const lib = await loadPdfJs();
  const bin = atob(dataUrl.slice(dataUrl.indexOf(',') + 1)), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const pdf = await lib.getDocument({ data: bytes }).promise;
  const n = Math.min(pdf.numPages, maxPages), out = [];
  for (let i = 1; i <= n; i++) {
    const page = await pdf.getPage(i), v1 = page.getViewport({ scale: 1 });
    const vp = page.getViewport({ scale: Math.min(3, 1600 / Math.max(v1.width, v1.height)) });
    const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: g, viewport: vp }).promise;
    out.push(c.toDataURL('image/jpeg', 0.85));
  }
  return { images: out, total: pdf.numPages };
}
async function transcribe() {
  if (!st.photo || st.photoBusy) return;
  st.photoBusy = true; st.err = ''; draw();
  try {
    let text = '', note = '';
    if (!st.key) {
      st.photoDemo = false;
      if (st.photoPdf) {
        try {
          const d = await callW('foto', { image: st.photo });
          text = cleanOcr(d.content);
        } catch (e0) {
          if (e0 && (e0.code === 'device' || e0.code === 'global' || e0.code === 'ip')) throw e0;
          text = '';
        }
        if (!text) {
        const pj = await pdfToImages(st.photo, 4);
        const parts = [];
        for (const im of pj.images) { const d = await callW('foto', { image: im }); const t = cleanOcr(d.content); if (t) parts.push(t); }
        text = parts.join('\n\n');
        if (text && pj.total > pj.images.length) note = L('Nur die ersten ' + pj.images.length + ' Seiten wurden gelesen.', 'Only the first ' + pj.images.length + ' pages were read.');
        }
      } else {
        const d = await callW('foto', { image: st.photo });
        text = cleanOcr(d.content);
      }
      if (!text) throw new Error(L('Es wurde kein Text erkannt. Bitte ein schärferes Foto versuchen.', 'No text was found. Please try a sharper photo.'));
    } else {
      st.photoDemo = false;
      if (st.photoPdf || st.photoMethod === 'ocr') {
        const d = await postJson('https://api.mistral.ai/v1/ocr', st.key, { model: 'mistral-ocr-latest', document: st.photoPdf ? { type: 'document_url', document_url: st.photo } : { type: 'image_url', image_url: st.photo } });
        text = cleanOcr((d.pages || []).map(p => p.markdown).join('\n\n'));
      } else {
        const d = await postJson(API_URL, st.key, { model: st.modelPhoto, temperature: 0, max_tokens: 1500, messages: [{ role: 'system', content: PHOTO_SYSTEM }, { role: 'user', content: [{ type: 'text', text: 'Copy the text in the photo letter by letter.' }, { type: 'image_url', image_url: st.photo }] }] });
        text = String((d.choices && d.choices[0] && d.choices[0].message ? d.choices[0].message.content : '') || '').trim();
      }
      if (!text) throw new Error(L('Es wurde kein Text erkannt. Bitte ein schärferes Foto versuchen.', 'No text was found. Please try a sharper photo.'));
    }
    st.text = text; st.fromPhoto = true; st.photoOk = false; st.photoOrig = text; st.prev = null; resetResult(); st.err = note;
  } catch (e) { st.err = (e.message || String(e)) + (e instanceof TypeError ? ' (Network error: connection or browser block?)' : ''); }
  st.photoBusy = false; draw();
}


/* ===== Modell-Vergleich (nur Vorschau): fester Testtext mit bekannten Fehlern und Fallen ===== */
const overl = (a, b) => a.s < b.e && a.e > b.s;
function benchScore(gold, traps, text, fb) {
  const marks = annoMarks(text, fb, true).filter(m => ['Sp', 'Gr', 'P', 'T', 'W'].indexOf(m.typ) !== -1);
  const found = [], missed = []; let rightTyp = 0;
  gold.forEach(g => { const hit = marks.filter(m => overl(m, g)); if (hit.length) { found.push(g); if (hit.some(m => m.typ === WCB.BENCH_TYP[g.art])) rightTyp++; } else missed.push(g); });
  const trap = [], extra = [];
  marks.forEach(m => { if (gold.some(g => overl(m, g))) return; const w = text.slice(m.s, m.e); if (traps.some(t => overl(m, t))) trap.push(w); else extra.push(w + ' (' + m.typ + ')'); });
  return { found: found.length, total: gold.length, rightTyp: rightTyp, missed: missed.map(g => g.wrong + ' → ' + g.right), trap: trap, extra: extra };
}
async function runBench() {
  if (st.bench && st.bench.running) return;
  if (!st.key) { st.bench = { running: false, rows: [], status: 'Please enter the Mistral key first.' }; draw(); return; }
  const B = WCB.parse(st.benchSel);
  const models = String(st.benchModels || '').split(',').map(x => x.trim()).filter(Boolean);
  const areas = AREAS.map(a => a.id);
  st.bench = { running: true, rows: [], status: '' }; draw();
  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    st.bench.status = 'Checking ' + model + ' (' + (i + 1) + '/' + models.length + ') …'; draw();
    const t0 = Date.now(), usage = { prompt_tokens: 0, completion_tokens: 0 };
    try {
      const c = { niv: niv(), jahr: 3, sorte: 'diary', sorteObj: sorteObj('diary'), text: B.text, modus: 'ausfuehrlich', areas: areas, lang: st.lang, unit: null, task: '' };
      const pl = await runPipelineKorr(model, c, usage, { noRest: true });
      const fb = cleanFeedback(pl.parsed, B.text, c.niv, 'ausfuehrlich', areas);
      const sc = benchScore(B.gold, B.traps, B.text, fb), cost = estimateCost(model, usage);
      st.bench.rows.push({ model: model, s: Math.round((Date.now() - t0) / 1000), usd: cost ? cost.usd : null, sc: sc, diag: pl.diag, kt: pl.korrText, raw: pl.raw, after: fb.spelling.length + fb.corrections.length });
    } catch (e) { st.bench.rows.push({ model: model, s: Math.round((Date.now() - t0) / 1000), err: e.message || String(e) }); }
    draw();
  }
  st.bench.running = false; st.bench.status = 'Done.'; draw();
}
function benchHtml() {
  const b = st.bench; if (!b) return '';
  let h = '<p class="muted">' + E(b.status || '') + '</p>';
  if (b.rows.length) {
    h += '<div style="overflow-x:auto"><table class="sc-bt"><tr><th>Model</th><th>Time</th><th>Cost</th><th>Found</th><th>Right type</th><th>Wrongly marked</th></tr>' + b.rows.map(r => r.err
      ? '<tr><td>' + E(r.model) + '</td><td colspan="5">' + E(r.err) + '</td></tr>'
      : '<tr><td>' + E(r.model) + '</td><td>' + r.s + ' s</td><td>' + (r.usd == null ? '–' : (r.usd * 100).toFixed(1) + ' Rp.') + '</td><td><b>' + r.sc.found + ' / ' + r.sc.total + '</b></td><td>' + r.sc.rightTyp + ' / ' + r.sc.found + '</td><td>' + r.sc.trap.length + ' in traps, ' + r.sc.extra.length + ' extra</td></tr>').join('') + '</table></div>';
    b.rows.forEach(r => { if (r.err) return;
      h += '<details><summary>' + E(r.model) + ': details</summary><p><b>Steps:</b> ' + E((r.diag || []).map(d => d.name + ': ' + (d.ok ? d.n : 'FAILED')).join(' · ')) + '</p><p><b>Missed:</b> ' + E(r.sc.missed.join('; ') || '–') + '</p><p><b>Marked in traps (should be correct):</b> ' + E(r.sc.trap.join('; ') || '–') + '</p><p><b>Extra marks:</b> ' + E(r.sc.extra.join('; ') || '–') + '</p>' + (r.kt ? '<details><summary>Corrected text of the AI</summary><p style="white-space:pre-wrap">' + E(r.kt) + '</p></details>' : '') + '</details>';
    });
  }
  return h;
}

/* ===== Worker (Cloudflare «tc-ki-proxy», Endpunkt /text, lang=en) ===== */
/* In der echten App läuft alles über den Worker. In der Vorschau gibt es zusätzlich den Test mit eigenem Key.
   WORKER_EN erst auf true setzen, wenn der Worker den englischen Modus (lang=en) kann. */
const LIVE = /github\.io$/i.test(location.hostname) && !/vorschau|preview/i.test(location.pathname);
const WORKER_EN = true;
if (!LIVE) { try { st.key = localStorage.getItem('tfd_key') || ''; } catch (e) {} }
const KI_TEXT_URL = 'https://tc-ki-proxy.novarian-desk.workers.dev/text';
function kiDevice() { try { let d = localStorage.getItem('el-dev'); if (!d) { d = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('el-dev', d); } return d; } catch (e) { return 'x'; } }
/* Nur Daten, die der Worker für seinen Prompt braucht (er baut den Prompt selbst mit WCP und prüft die Längen). */
const ctxW = c => ({ niv: c.niv, jahr: c.jahr, sorteObj: c.sorteObj, areas: c.areas, modus: c.modus, lang: c.lang, unit: c.unit, task: c.task });
async function callW(step, extra) {
  let timer;
  const timeout = new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(L('Zeitüberschreitung (150 s).', 'Timeout (150 s).'))), 150000); });
  try {
    const body = Object.assign({ step: step, lang: 'en', device: kiDevice() }, extra || {});
    const res = await Promise.race([fetch(KI_TEXT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), timeout]);
    let j = null; try { j = await res.json(); } catch (e) {}
    if (!res.ok) { const err = new Error((j && j.error) || ('Error ' + res.status)); err.code = j && j.code; err.status = res.status; throw err; }
    if (j && typeof j.remaining === 'number') st.remaining = j.remaining;
    return { content: String((j && j.content) || ''), usage: null, finish: (j && j.finish) || '' };
  } finally { clearTimeout(timer); }
}
const addUsage = (usage, r) => { if (usage && r && r.usage) { usage.prompt_tokens += r.usage.prompt_tokens || 0; usage.completion_tokens += r.usage.completion_tokens || 0; } };

/* Eine Teilanfrage: zuerst im JSON-Modus, bei unlesbarer Antwort einmal ohne JSON-Modus. */
async function askPart(model, c, t, usage) {
  const msgs = buildMessages(c, t.p);
  const tryOnce = async json => {
    const r = st.key ? await callMistral(st.key, model, msgs, { json: json, maxTokens: t.tok, temp: t.temp == null ? 0.1 : t.temp }) : await callW('part', { ctx: ctxW(c), text: c.text, part: t.p || '', json: json });
    addUsage(usage, r);
    try { return { obj: parseModelJson(r.content), r: r }; } catch (e) { return { err: e, r: r }; }
  };
  const a = await tryOnce(true);
  if (a.obj) return a.obj;
  const b = await tryOnce(false);
  if (b.obj) return b.obj;
  st.rawDebug = 'Part: ' + (t.name || t.p) + ' · end 1st try: ' + (a.r.finish || '?') + ' · end 2nd try: ' + (b.r.finish || '?') + '\n\n' + String(b.r.content || a.r.content || '').slice(0, 800);
  throw new Error('The answer was not valid JSON (part "' + (t.name || t.p) + '", also not after a 2nd try). Please try again.');
}

/* ===== Methode «Korrekturtext + Vergleich» =====
   Die KI schreibt den Text korrigiert neu (Temperatur 0), die App vergleicht Wort für Wort mit dem Original und
   findet so JEDE Änderung mit genauer Stelle. Eine zweite Anfrage ordnet die Änderungen ein (Art + Regel). */
function tokenize(t) {
  const out = []; const re = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu; let m;
  while ((m = re.exec(t))) out.push({ w: m[0], s: m.index, e: m.index + m[0].length });
  return out;
}
function diffTok(a, b) {
  let s0 = 0; while (s0 < a.length && s0 < b.length && a[s0] === b[s0]) s0++;
  let e0 = 0; while (e0 < a.length - s0 && e0 < b.length - s0 && a[a.length - 1 - e0] === b[b.length - 1 - e0]) e0++;
  const A = a.slice(s0, a.length - e0), B = b.slice(s0, b.length - e0);
  const n = A.length, m = B.length, W = m + 1;
  const Lc = new Uint16Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) Lc[i * W + j] = A[i] === B[j] ? Lc[(i + 1) * W + j + 1] + 1 : Math.max(Lc[(i + 1) * W + j], Lc[i * W + j + 1]);
  const edits = []; let i = 0, j = 0, cur = null;
  const flush = () => { if (cur) { edits.push(cur); cur = null; } };
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { flush(); i++; j++; }
    else if (j < m && (i >= n || Lc[i * W + j + 1] >= Lc[(i + 1) * W + j])) { if (!cur) cur = { a0: i + s0, a1: i + s0, b0: j + s0, b1: j + s0 }; j++; cur.b1 = j + s0; }
    else { if (!cur) cur = { a0: i + s0, a1: i + s0, b0: j + s0, b1: j + s0 }; i++; cur.a1 = i + s0; }
  }
  flush(); return edits;
}
function korrItems(text, corrected) {
  const ta = tokenize(text), tb = tokenize(corrected);
  const edits = diffTok(ta.map(x => x.w), tb.map(x => x.w));
  const isP = w => !/[\p{L}\p{N}]/u.test(w);
  let items = []; let tooBig = 0;
  const split = [];
  edits.forEach(ed0 => {
    let ed = ed0;
    const first = () => tb[ed.b0], last = () => tb[ed.b1 - 1];
    while (ed.a1 > ed.a0 && ed.b1 - ed.b0 > 1 && isP(first().w)) { split.push({ a0: ed.a0, a1: ed.a0, b0: ed.b0, b1: ed.b0 + 1 }); ed = { a0: ed.a0, a1: ed.a1, b0: ed.b0 + 1, b1: ed.b1 }; }
    const tail = [];
    while (ed.a1 > ed.a0 && ed.b1 - ed.b0 > 1 && isP(last().w)) { tail.unshift({ a0: ed.a1, a1: ed.a1, b0: ed.b1 - 1, b1: ed.b1 }); ed = { a0: ed.a0, a1: ed.a1, b0: ed.b0, b1: ed.b1 - 1 }; }
    split.push(ed); tail.forEach(t => split.push(t));
  });
  const expanded = [];
  split.forEach(ed => {
    const n = ed.a1 - ed.a0;
    if (n >= 2 && n === ed.b1 - ed.b0) { for (let k = 0; k < n; k++) expanded.push({ a0: ed.a0 + k, a1: ed.a0 + k + 1, b0: ed.b0 + k, b1: ed.b0 + k + 1 }); }
    else expanded.push(ed);
  });
  expanded.forEach(ed => {
    const dels = ta.slice(ed.a0, ed.a1), ins = tb.slice(ed.b0, ed.b1);
    if (dels.length > 6 || ins.length > 8) { tooBig++; return; }
    const insTxt = ins.length ? corrected.slice(ins[0].s, ins[ins.length - 1].e) : '';
    let wrong, right, from, to;
    if (dels.length) {
      wrong = text.slice(dels[0].s, dels[dels.length - 1].e); right = insTxt; from = ed.a0; to = ed.a1 - 1;
      if (!ins.length) {
        const prev = ta[ed.a0 - 1];
        if (dels.every(d => isP(d.w)) && prev) { wrong = text.slice(prev.s, dels[dels.length - 1].e); right = prev.w; from = ed.a0 - 1; }
        else right = '(delete)';
      }
    } else {
      const prev = ta[ed.a0 - 1]; if (!prev) return;
      wrong = prev.w; from = to = ed.a0 - 1;
      right = ins.every(d => isP(d.w)) ? prev.w + insTxt : prev.w + ' ' + insTxt;
    }
    const context = text.slice(ta[Math.max(0, from - 4)].s, ta[Math.min(ta.length - 1, to + 3)].e);
    items.push({ wrong: wrong, right: right, context: context, off: ta[from].s });
  });
  /* Reine Komma-Änderungen: Englisch braucht kaum Kommas. Hinzufügen und Streichen vor Bindewörtern ist Geschmack, kein Fehler. */
  const CONJ = /^(because|but|so|and|or|when|while|although|though|as|after|before|until|then|who|which|if|since|that|whose)$/i;
  items = items.filter(it => {
    const plainW = it.wrong.replace(/,/g, ''), plainR = it.right.replace(/,/g, '');
    if (plainW !== plainR || it.wrong === it.right || it.right === '(delete)') return true;
    if (it.right.split(',').length > it.wrong.split(',').length) return false;
    const nx = (text.slice((it.off || 0) + it.wrong.length).match(/^\s*([A-Za-z]+)/) || [])[1] || '';
    return !CONJ.test(nx);
  });
  return { items: items, tooBig: tooBig };
}

/* Kleine, sichere Regeln als Ergänzung zur KI (Englisch hat kaum Pflichtkommas, darum nur diese Fälle). */
const DAYS_MONTHS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'january', 'february', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const APOS = { dont: "don't", cant: "can't", doesnt: "doesn't", didnt: "didn't", isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't", hasnt: "hasn't", havent: "haven't", hadnt: "hadn't", couldnt: "couldn't", wouldnt: "wouldn't", shouldnt: "shouldn't", im: "I'm", ive: "I've", youre: "you're", theyre: "they're", thats: "that's", whats: "what's" };
function ruleChecks(text, items) {
  const ta = tokenize(text); const out = [];
  const covered = i => items.some(it => it.off != null && it.off === ta[i].s);
  const add = (i, right, art, rule) => out.push({ wrong: ta[i].w, right: right, context: text.slice(ta[Math.max(0, i - 1)].s, ta[Math.min(ta.length - 1, i + 1)].e), off: ta[i].s, preArt: art, preRule: rule });
  ta.forEach((t, i) => {
    if (covered(i)) return;
    const w = t.w, lo = w.toLowerCase();
    const pt = i > 0 ? ta[i - 1].w : '', ppw = i > 1 ? ta[i - 2].w : '', gap = i > 0 ? text.slice(ta[i - 1].e, t.s) : '';
    const startAfterStop = /^[.!?]+$/.test(pt) && /^\s+$/.test(gap) && /\p{L}{3,}/u.test(ppw) && !/^(etc|vs|approx|pm|am)$/i.test(ppw);
    const startOfLine = /^[.!?]+$/.test(pt) && /\n/.test(gap);
    if (w !== 'i' && /^[a-z]/.test(w) && (i === 0 || startAfterStop || startOfLine)) add(i, w[0].toUpperCase() + w.slice(1), 'capital', L('Am Satzanfang schreibt man gross.', 'A sentence starts with a capital letter.'));
    else if (w === 'i') add(i, 'I', 'capital', L('«I» schreibt man immer gross.', '"I" is always a capital letter.'));
    else if (DAYS_MONTHS.indexOf(w) !== -1) add(i, w[0].toUpperCase() + w.slice(1), 'capital', L('Wochentage und Monate schreibt man gross.', 'Days and months start with a capital letter.'));
    else if (APOS[lo] && (w === lo || w === lo[0].toUpperCase() + lo.slice(1))) add(i, w === lo || /^I/.test(APOS[lo]) ? APOS[lo] : APOS[lo][0].toUpperCase() + APOS[lo].slice(1), 'punct', L('Hier fehlt der Apostroph.', 'The apostrophe is missing.'));
  });
  return out;
}

/* Abschnitte für lange Texte: pro Abschnitt bleibt die KI genauer, und es geht schneller. */
const KORR_CHUNK_W = 130;
function splitKorrChunks(text, ziel) {
  const t = String(text || '');
  const raw = t.match(/[^.!?\n]+(?:[.!?]+["»“”')]*)?\s*|\n+/g) || [t];
  const sents = []; let carry = '';
  raw.forEach(x => { const y = carry + x; if (/(\b\d+|\b(?:Mr|Mrs|Ms|Dr|St|Mt|Jr|vs|etc|No|approx|a\.m|p\.m|e\.g|i\.e))\.\s*$/.test(y) && y.trim().length < 400) carry = y; else { sents.push(y); carry = ''; } });
  if (carry) sents.push(carry);
  const out = []; let cur = '';
  sents.forEach(x => { cur += x; if (countWords(cur) >= ziel) { out.push(cur); cur = ''; } });
  if (cur.trim()) { if (out.length && countWords(cur) < ziel / 2) out[out.length - 1] += cur; else out.push(cur); }
  return out.map(x => x.trim()).filter(Boolean);
}
async function korrKlassifiziere(model, items, usage, lang) {
  const out = {}; const batches = [];
  for (let i = 0; i < items.length; i += 30) batches.push(items.slice(i, i + 30).map((x, k) => ({ i: i + k, wrong: x.wrong, right: x.right, context: x.context })));
  const res = await Promise.all(batches.map((b, bi) => sleep(bi * 300).then(async () => {
    const msgs = [{ role: 'system', content: klassSystem(lang) }, { role: 'user', content: JSON.stringify({ corrections: b }) }];
    const r = st.key ? await callMistral(st.key, model, msgs, { json: true, maxTokens: 2500, temp: 0 }) : await callW('klass', { items: b, rlang: lang });
    addUsage(usage, r);
    return parseModelJson(r.content);
  }).catch(() => null)));
  let failed = 0;
  res.forEach(o => { if (!o) { failed++; return; } arr(o.items).forEach(e => { if (e && typeof e.i === 'number') out[e.i] = { type: String(e.type || '').toLowerCase(), rule: String(e.rule || '') }; }); });
  return { map: out, failed: failed };
}
const ART_TYP = { spelling: 'Sp', capital: 'P', punct: 'P', verbform: 'Gr', article: 'Gr', preposition: 'Gr', wordorder: 'Gr', tense: 'T', wordchoice: 'W' };
async function runPipelineKorr(model, c, usage, opt) {
  const text = c.text, areas = c.areas, w = countWords(text), diag = [];
  const needKorr = ['spelling', 'grammar', 'tenses', 'punct', 'words'].some(a => areas.indexOf(a) !== -1);
  const parts = w > KORR_CHUNK_W * 1.4 ? splitKorrChunks(text, KORR_CHUNK_W) : [text];
  const korrJob = !needKorr ? Promise.resolve('') : Promise.all(parts.map((part, pi) => sleep(pi * 200).then(async () => {
    const msgs = [{ role: 'system', content: korrSystem(c.sorteObj) }, { role: 'user', content: part }];
    const r = st.key ? await callMistral(st.key, model, msgs, { json: false, maxTokens: Math.max(1500, countWords(part) * 4), temp: 0 }) : await callW('korr', { ctx: ctxW(c), text: part, chunk: pi, chunks: parts.length });
    addUsage(usage, r);
    return r.content.replace(/^```[a-z]*\n?|\n?```$/g, '').trim();
  }))).then(a => a.join('\n'));
  const restJob = opt && opt.noRest ? Promise.resolve(null) : askPart(model, c, { p: 'rest', tok: 5000, name: 'Content, sentences, words, style', temp: 0.2 }, usage);
  const [korr, rest] = await Promise.all([korrJob, restJob]);
  const parsed = rest ? Object.assign({}, rest) : {};
  /* Inhaltstipps markieren nur kurze Wortstellen (höchstens 4 Wörter, höchstens 2 Mal) und nie ganze Sätze. */
  let marked = 0;
  const shortQ = q => arr(q).map(str).filter(x => x && countWords(x) <= 4);
  if (parsed.improve) parsed.improve = arr(parsed.improve).map(v => { if (v && typeof v === 'object') { delete v.quotes; delete v.quote; } return v; });
  if (parsed.areas) parsed.areas = arr(parsed.areas).map(b => { if (b && typeof b === 'object') arr(b.hints).forEach(h => { if (!h || typeof h !== 'object') return; const cand = shortQ(arr(h.quotes).concat(h.quote ? [h.quote] : [])); if (marked < 2 && str(b.area) !== 'sentences' && cand.length) { marked++; h.quotes = [cand[0]]; delete h.quote; } else { delete h.quotes; delete h.quote; } }); return b; });
  const { items, tooBig } = needKorr ? korrItems(text, korr) : { items: [], tooBig: 0 };
  const kl = await korrKlassifiziere(model, items, usage, c.lang);
  const nAI = items.length; let byRule = 0;
  if (needKorr) ruleChecks(text, items).forEach(e => { items.push(e); byRule++; });
  const sp = [], co = []; let styleN = 0, noType = 0;
  items.forEach((it, i) => {
    const kk = kl.map[i] || {};
    let art = it.preArt || kk.type || ''; const rule = it.preRule || kk.rule || '';
    const lo = x => x.toLowerCase(), plain = x => x.replace(/[.,;:!?'’]/g, '');
    if (lo(it.wrong) === lo(it.right)) art = 'capital';
    else if (plain(it.wrong) === plain(it.right) && it.wrong !== it.right) art = 'punct';
    if (!ART_TYP[art] && art !== 'style') { art = 'spelling'; noType++; }
    if (art === 'style') { styleN++; return; }
    const typ = ART_TYP[art];
    if (areas.indexOf(TYP_AREA[typ]) === -1) return;
    if (typ === 'Sp') sp.push({ wrong: it.wrong, right: it.right, rule: rule, sure: true, off: it.off });
    else co.push({ type: typ.toLowerCase(), place: it.wrong, correction: it.right, note: rule, sure: true, off: it.off });
  });
  if (areas.indexOf('spelling') !== -1) parsed.spelling = sp;
  parsed.corrections = co;
  diag.push({ name: 'Corrected text (' + countWords(korr) + ' words, ' + parts.length + ' part' + (parts.length > 1 ? 's' : '') + ')', g: 'korr', ok: true, n: nAI });
  diag.push({ name: 'Classification (dropped as style: ' + styleN + ', too big: ' + tooBig + ', added by rule: ' + byRule + ', without type: ' + noType + ')', g: 'kl', ok: kl.failed === 0, n: items.length - styleN });
  return { parsed: parsed, teilFehler: kl.failed ? [L('Einordnung', 'Classification')] : [], diag: diag, korrText: korr, raw: sp.length + co.length };
}

async function go() {
  const text = (st.text || '').trim(), w = countWords(text);
  if (w < MIN_W) { st.err = L('Der Text ist zu kurz (mindestens ' + MIN_W + ' Wörter).', 'The text is too short (at least ' + MIN_W + ' words).'); draw(); return; }
  if (w > MAX_W) { st.err = L('Der Text ist zu lang (höchstens ' + MAX_W + ' Wörter).', 'The text is too long (at most ' + MAX_W + ' words).'); draw(); return; }
  if (st.fromPhoto && !st.photoOk) { st.err = L('Bitte die Abschrift prüfen und bestätigen (Häkchen).', 'Please check the copy and tick the box.'); draw(); return; }
  const areas = effAreas(st.fokus), mo = curModus();
  let hadSp = areas.indexOf('spelling') !== -1;
  const unit = st.unit >= 0 ? { nr: st.unit, topics: unitTopics(st.jahr, st.unit) } : null;
  const c = { niv: niv(), jahr: st.jahr, sorte: st.sorte, sorteObj: sorteObj(st.sorte), text: text, modus: mo, areas: areas, lang: st.lang, unit: unit && unit.topics.length ? unit : null, task: (st.task.trim() + (curTask() ? ' Expected length: ' + window.WTASKS.umfang(curTask(), false) + '.' : '')).slice(0, 500) };
  resetResult(); st.loading = true; draw();
  const t0 = Date.now();
  try {
    if (!st.key && !WORKER_EN) {
      await sleep(700);
      st.ctxDemo = { unit: c.unit };
      st.fb = cleanFeedback(demoRaw(areas, mo), EXAMPLE.text, c.niv, mo, areas);
      st.real = false; st.meta = null;
      st.fbText = EXAMPLE.text;
    } else {
      if (st.key) { try { localStorage.setItem('tfd_key', st.key); } catch (e) {} }
      const model = mo === 'kurz' ? st.modelKurz : st.modelFull;
      const usage = { prompt_tokens: 0, completion_tokens: 0 };
      let parsed, partErr = [];
      { const pl = await runPipelineKorr(model, c, usage); parsed = pl.parsed; partErr = pl.teilFehler; st.diag = pl.diag; st.korrText = pl.korrText; }
      st.fb = cleanFeedback(parsed, text, c.niv, mo, areas);
      st.fb.teilFehler = partErr;
      if (partErr.indexOf(L('Rechtschreibung', 'Spelling')) !== -1) hadSp = false;
      st.real = true; st.fbText = text;
      st.meta = { model: model, ms: Date.now() - t0, cost: estimateCost(model, usage) };
      st.cmp = hadSp && st.prev && st.prev.hadSp ? compareRuns(st.prev, text, st.fb.spelling) : null;
      st.prev = { text: text, wrong: st.fb.spelling.map(x => x.wrong), hadSp: hadSp };
    }
    const base = st.real ? text : EXAMPLE.text;
    st.extra = { mix: mixCheck(base), unit: c.unit ? { label: String(c.unit.nr || 'Welcome'), vocab: unitVocabCheck(base, st.jahr, c.unit.nr) } : null };
    st.fbModus = mo; st.hadSp = hadSp; st.fbNiv = c.niv;
    st.ctx = { niv: c.niv, jahr: c.jahr, sorte: c.sorte, text: base, lang: st.lang, key: st.key, model: st.modelKurz, sorteObj: c.sorteObj };
  } catch (e) { st.err = e.message || String(e); }
  st.loading = false; draw();
}

async function explain(id, itemOver) {
  const item = itemOver || st.items[id];
  if (!item || st.expl[id] || st.explBusy[id]) return;
  if (st.explN >= MAX_EXPL) { st.err = L('Du hast für dieses Feedback schon ' + MAX_EXPL + ' Erklärungen geholt.', 'You already asked for ' + MAX_EXPL + ' explanations for this feedback.'); draw(); return; }
  st.explN++; st.explBusy[id] = true; st.err = ''; draw();
  try {
    if (!st.real || !st.ctx || (!st.ctx.key && !WORKER_EN)) {
      await sleep(600);
      st.expl[id] = item.kind === 'rs' ? L('Beispiel-Erklärung: Hier erklärt Marty in drei, vier Sätzen die Regel hinter «' + item.wrong + '» → «' + item.right + '» und gibt ein bis zwei weitere Beispielwörter.', 'Example explanation: here Marty explains the rule behind "' + item.wrong + '" → "' + item.right + '" in three or four sentences and gives one or two more example words.') : L('Beispiel-Erklärung: Hier zeigt Marty in drei, vier Sätzen, wie du diesen Tipp umsetzt, mit einem kurzen Beispiel.', 'Example explanation: here Marty shows in three or four sentences how to follow this tip, with a short example.');
    } else {
      const c = st.ctx;
      const r = c.key ? await callMistral(c.key, c.model, buildExplainMessages(c, item), { maxTokens: 400 }) : await callW('explain', { ctx: { niv: c.niv, jahr: c.jahr, sorteObj: c.sorteObj, lang: c.lang }, text: c.text, item: { kind: item.kind, wrong: item.wrong, right: item.right, rule: item.rule, tip: item.tip, quote: item.quote, area: item.area } });
      st.expl[id] = r.content.trim() || '(no answer)';
    }
  } catch (e) { st.explN--; st.err = e.message || String(e); }
  delete st.explBusy[id]; draw();
}

/* ----- Einbindung in EnglishLab ----- */
function renderWrite(keep) {
  if (st.lang == null) st.lang = niv() === 'A' ? 'en' : 'de'; /* Startwert: A = English, B/C = Deutsch; danach bleibt die Wahl */
  screen = 'write'; topic = null;
  if (!keep) { try { setHeader(); setHH(); } catch (e) {} }
  document.body.classList.add('scw');
  app.innerHTML = screenHtml();
  app.onclick = onClick;
  if (!keep) window.scrollTo(0, 0);
}
function onClick(e) {
  if (e.target.closest('#scBack')) { document.body.classList.remove('scw'); return renderHome(); }
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a, v = b.dataset.v;
  switch (a) {
    case 'sc-niv': S.lvl = v; draw(); break;
    case 'sc-jahr': st.jahr = Number(v); st.unit = -1; st.taskId = -1; draw(); break;
    case 'sc-utask': { const t = unitTasks()[Number(v)]; if (t) { st.taskId = Number(v); st.task = t.e; st.sorte = t.s; resetResult(); draw(); } break; }
    case 'sc-modus': st.modus = v; draw(); break;
    case 'sc-sorte': st.sorte = v; resetResult(); draw(); break;
    case 'sc-lang': st.lang = v; draw(); break;
    case 'sc-fokus': {
      if (v === 'all') st.fokus = [];
      else { const i = st.fokus.indexOf(v); if (i === -1) st.fokus.push(v); else st.fokus.splice(i, 1); if (st.fokus.length === AREAS.length) st.fokus = []; }
      draw(); break;
    }
    case 'sc-example': st.text = EXAMPLE.text; st.sorte = EXAMPLE.sorte; st.prev = null; st.fromPhoto = false; st.photoOk = false; resetResult(); draw(); break;
    case 'sc-clear': st.text = ''; st.prev = null; st.fromPhoto = false; st.photoOk = false; st.photo = ''; st.photoPdf = ''; resetResult(); draw(); break;
    case 'sc-mark': selectMark(Number(v), false); break;
    case 'sc-show': selectMark(Number(v), true); break;
    case 'sc-mnav': stepMark(Number(v)); break;
    case 'sc-mexpl': { const m = st.marks && st.marks[Number(v)]; if (m && m.it) explain('m' + v, m.it); break; }
    case 'sc-filt': { st.hide[v] = !st.hide[v]; const an = document.getElementById('sc-anno'); if (an) an.classList.toggle('h-' + TYP_INFO[v].col, !!st.hide[v]); b.setAttribute('aria-pressed', st.hide[v] ? 'false' : 'true'); break; }
    case 'sc-photo': { const f = document.getElementById('sc-file'); if (f) f.click(); break; }
    case 'sc-transcribe': transcribe(); break;
    case 'sc-go': go(); break;
    case 'sc-bench': runBench(); break;
    case 'sc-explain': explain(Number(v)); break;
    case 'sc-theory': document.body.classList.remove('scw'); topic = TOPICS.find(t => t.id === v); if (topic) renderTheory(); break;
    case 'sc-practise': document.body.classList.remove('scw'); topic = TOPICS.find(t => t.id === v); if (topic) renderPractice(); break;
  }
}
document.addEventListener('input', e => {
  const t = e.target;
  if (!t || !t.id || screen !== 'write') return;
  if (t.id === 'sc-text') { st.text = t.value; const c = document.getElementById('sc-count'); if (c) c.textContent = countLabel(countWords(st.text)); }
  else if (t.id === 'sc-task') st.task = t.value;
  else if (t.id === 'sc-key') st.key = t.value.trim();
  else if (t.id === 'sc-mk') st.modelKurz = t.value.trim() || 'mistral-small-2603';
  else if (t.id === 'sc-ma') st.modelFull = t.value.trim() || 'mistral-small-2603';
  else if (t.id === 'sc-bm') st.benchModels = t.value;
  else if (t.id === 'sc-mf') st.modelPhoto = t.value.trim() || 'mistral-small-2603';
});
document.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.id || screen !== 'write') return;
  if (t.id === 'sc-sorte') { st.sorte = t.value; resetResult(); draw(); }
  else if (t.id === 'sc-unit') { st.unit = Number(t.value); st.taskId = -1; draw(); }
  else if (t.id === 'sc-tm') { st.testmode = t.checked; draw(); }
  else if (t.id === 'sc-bsel') { st.benchSel = t.value; draw(); }
  else if (t.id === 'sc-ok') st.photoOk = t.checked;
  else if (t.id === 'sc-file') {
    const f = t.files && t.files[0];
    if (!f) return;
    if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
      if (f.size > 6 * 1024 * 1024) { st.err = L('Die PDF ist zu gross (höchstens 6 MB).', 'The PDF is too big (max 6 MB).'); draw(); return; }
      const fr = new FileReader();
      fr.onload = () => { st.photo = String(fr.result).replace(/^data:[^;]*;/, 'data:application/pdf;'); st.photoPdf = f.name; st.err = ''; draw(); };
      fr.onerror = () => { st.err = L('Die PDF konnte nicht gelesen werden.', 'The PDF could not be read.'); draw(); };
      fr.readAsDataURL(f);
    } else loadPhoto(f).then(d => { st.photo = d; st.photoPdf = ''; st.err = ''; draw(); }).catch(err => { st.err = err.message; draw(); });
  }
});

window.renderWrite = renderWrite;
window.WC = { korrItems, ruleChecks, runPipelineKorr, splitKorrChunks, benchScore, runBench, tokenize, buildMessages, buildExplainMessages, cleanFeedback, parseModelJson, annoMarks, mixCheck, unitVocabCheck, vocabStats, sentenceStats, TEXTS, AREAS, NIV, EXAMPLE, st };
})();
