/* Writing Coach: Testtexte mit bekannten Fehlern (nur Vorschau).
   Markup: [[falsch|richtig|art]] = eingebauter Fehler, {{Text}} = korrekte Falle (soll NICHT markiert werden).
   Arten: spelling, capital, verbform, tense, article, preposition, wordorder, punct, wordchoice. */
(function (root) {
'use strict';
const BENCH_SHORT = [
  'Hi Tom,',
  'Last [[saturday|Saturday|capital]] [[i|I|capital]] [[go|went|tense]] to the zoo with my [[freinds|friends|spelling]]. We [[meet|met|tense]] at the station [[in|at|preposition]] nine o\'clock. The weather [[were|was|verbform]] {{grey}} and cold, but we had a lot of fun. I [[dont|don\'t|punct]] go to the zoo very often, so it was a special day.',
  'First we [[see|saw|tense]] the elephants. They [[is|are|verbform]] really big. My [[favorit|favourite|spelling]] animal is the monkey, [[becouse|because|spelling]] it [[play|plays|verbform]] all day. My {{mum}} [[buyed|bought|verbform]] us an ice cream [[in|at|preposition]] lunchtime. It {{didn\'t}} take long to eat it.',
  'In the afternoon [[saw we|we saw|wordorder]] the lions. [[Than|Then|spelling]] it [[start|started|tense]] to rain, so we [[runned|ran|verbform]] to the bus. At home I [[became|got|wordchoice]] a text from my friend Anna. She [[ask|asked|tense]] me if I [[want|wanted|tense]] to play football on Sunday.',
  'I [[am|was|tense]] very tired but happy [[becuase|because|spelling]] it was a [[grate|great|spelling]] day. [[Whats|What\'s|punct]] your news? {{Write me}} soon!',
  'Your friend,',
  'Sam'
].join('\n\n');
const BENCH_LONG = [
  'Last summer my family and I [[travel|travelled|tense]] to Scotland for [[tow|two|spelling]] weeks. We [[flied|flew|verbform]] from Zurich to [[edinburgh|Edinburgh|capital]] and [[take|took|tense]] a taxi to our hotel. The hotel [[were|was|verbform]] {{near the centre}} and had a {{lovely garden}}. [[Its|It\'s|punct]] a very old city, [[an|and|spelling]] there are many castles. We [[was|were|verbform]] very tired, so [[in|on|preposition]] the first evening we [[goed|went|verbform]] to a [[restorant|restaurant|spelling]] next to the hotel.',
  'On [[monday|Monday|capital]] we [[visit|visited|tense]] the castle. It stands on a big [[hil|hill|spelling]] and you can see the whole city. The guide [[tell|told|tense]] us many [[intresting|interesting|spelling]] stories about the {{colour}} of the old flags. [[Their|There|spelling]] were also many [[tourist|tourists|verbform]]. My father [[buyed|bought|verbform]] [[a|an|article]] umbrella because it [[rain|rained|tense]] in the afternoon. My {{mum}} [[laugh|laughed|tense]] at him because he [[lose|lost|tense]] it on the bus the next day.',
  '[[At|On|preposition]] Tuesday we [[drive|drove|tense]] to the Highlands. The [[wether|weather|spelling]] [[were|was|verbform]] terrible, but we [[sing|sang|tense]] songs in the car. [[Arrived we|We arrived|wordorder]] at a small village after two hours. [[Than|Then|spelling]] we [[seen|saw|verbform]] a [[beautifull|beautiful|spelling]] lake. My sister [[takes|took|tense]] many photos and I [[are|was|verbform]] very happy. The mountains were {{grey}} and green, and the air [[smell|smelled|tense]] fresh.',
  'The people in Scotland [[is|are|verbform]] very friendly. In a small cafe I [[became|got|wordchoice]] a traditional breakfast. My brother [[eated|ate|verbform]] [[much|many|wordchoice]] sausages. [[Everbody|Everybody|spelling]] [[laugh|laughed|tense]] when he asked for a second plate. We [[learn|learned|tense]] some Scottish words and in the evening we [[play|played|tense]] cards. My parents [[was|were|verbform]] happy too. My [[favourit|favourite|spelling]] dinner was the fish and chips, and we [[go|went|tense]] to bed early.',
  'On the last day we [[must|had to|tense]] pack our bags. I [[want|wanted|tense]] to stay [[more|longer|wordchoice]] because Scotland is [[a|an|article]] amazing country. I [[dont|don\'t|punct]] think I will [[forgett|forget|spelling]] this trip. If we [[will go|go|verbform]] again, [[i|I|capital]] will bring my [[camara|camera|spelling]] and a warm jacket. {{On the weekend}} I will show the photos to my [[freinds|friends|spelling]].'
].join('\n\n');
const BENCH_TYP = { spelling: 'Sp', capital: 'P', punct: 'P', verbform: 'Gr', article: 'Gr', preposition: 'Gr', wordorder: 'Gr', tense: 'T', wordchoice: 'W' };
function parse(sel) {
  const src = sel === 'long' ? BENCH_LONG : BENCH_SHORT;
  let text = '', pos = 0; const gold = [], traps = [];
  const re = /\[\[([^|\]]*)\|([^|\]]*)\|(\w+)\]\]|\{\{([^}]*)\}\}/g; let m;
  while ((m = re.exec(src))) {
    text += src.slice(pos, m.index); pos = m.index + m[0].length;
    if (m[4] !== undefined) { traps.push({ s: text.length, e: text.length + m[4].length, w: m[4] }); text += m[4]; }
    else { gold.push({ s: text.length, e: text.length + m[1].length, wrong: m[1], right: m[2], art: m[3] }); text += m[1]; }
  }
  text += src.slice(pos);
  return { text: text, gold: gold, traps: traps };
}
const WCB = { BENCH_SHORT, BENCH_LONG, BENCH_TYP, parse };
root.WCB = WCB;
if (typeof module !== 'undefined' && module.exports) module.exports = WCB;
})(typeof window !== 'undefined' ? window : globalThis);
