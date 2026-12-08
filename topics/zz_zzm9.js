/* Modalverben und Vergleiche */
(()=>{
 const SC=window.MODAL_SC;
 if(SC){
  const W={
   can:'can = Fähigkeit oder Erlaubnis.|can = ability or permission.',
   cant:"can't = nicht können oder nicht dürfen.|can't = not able or not allowed.",
   could:'could = Fähigkeit früher oder höfliche Bitte.|could = past ability or polite request.',
   should:"should = Rat, shouldn't = Rat, etwas nicht zu tun.|should = advice, shouldn't = advice not to.",
   mustnt:"mustn't = Verbot.|mustn't = prohibition.",
   have:'have to / has to = Pflicht oder Regel.|have to / has to = obligation or rule.',
   dont:"don't / doesn't have to = nicht nötig.|don't / doesn't have to = not necessary.",
   had:'Vergangenheit von must / have to: had to.|Past of must / have to: had to.',
   must:'must = starke Pflicht.|must = strong obligation.'
  };
  const G={can:'can',cant:'can',could:'can',should:'should',mustnt:'must',have:'must',dont:'must',had:'must',must:'must'};
  /* Niveau|Art|Satz|Antwort|falsch/falsch */
  `1|can|My sister ___ play the violin. She is very good.|can|mustn't/has to
1|can|Penguins are birds, but they swim well. They ___ stay under water for minutes.|can|mustn't/has to
1|can|___ I borrow your pencil, please?|Can|Am/Do
1|can|I ___ see the sea from my window. It is beautiful.|can|mustn't/have to
1|can|Parrots ___ copy human voices.|can|mustn't/has to
1|cant|It is too dark. I ___ see anything.|can't|mustn't have to/don't have to
1|cant|He has broken his leg, so he ___ walk.|can't|should/has to
1|cant|This box is much too heavy. I ___ lift it.|can't|don't have to/should
1|cant|She ___ ride a bike yet. She is only two.|can't|must/has to
1|cant|The music is so loud that I ___ hear you.|can't|don't have to/should
1|should|Your room is a mess. You ___ tidy it.|should|can't/mustn't
1|should|It's cold outside. You ___ wear a jacket.|should|mustn't/can't
1|should|You have a test tomorrow. You ___ study tonight.|should|shouldn't/mustn't
1|should|He has toothache. He ___ go to the dentist.|should|shouldn't/mustn't
1|should|This book is great. You ___ read it.|should|shouldn't/mustn't
1|should|You ___ go to bed so late. You are always tired.|shouldn't|should/can
1|should|We ___ drop litter in the street.|shouldn't|should/have to
1|should|You ___ drink so much cola. It isn't healthy.|shouldn't|should/can
1|mustnt|The sign says no swimming. You ___ swim here.|mustn't|don't have to/should
1|mustnt|It is a secret. You ___ tell anyone.|mustn't|don't have to/can
1|mustnt|You ___ cross the road when the light is red.|mustn't|don't have to/can
1|mustnt|Visitors ___ feed the animals. It is forbidden.|mustn't|don't have to/can
1|have|It is a school rule: we ___ be on time.|have to|don't have to/can't
1|have|My mum starts work at six, so she ___ get up very early.|has to|have to/don't have to
1|have|In Britain you ___ drive on the left. It is the law.|have to|don't have to/mustn't
1|have|Tom ___ wear glasses. He can't read without them.|has to|have to/mustn't
1|have|Do you ___ do homework at the weekend?|have to|must/has to
1|have|Does your brother ___ help at home?|have to|must/has to
1|dont|The museum is free. You ___ buy a ticket.|don't have to|mustn't/can't
1|dont|It's a holiday. I ___ go to school.|don't have to|mustn't/should
1|dont|We have lots of time. We ___ hurry.|don't have to|mustn't/can't
1|dont|My dad works at home. He ___ take the train.|doesn't have to|mustn't/don't have to
2|could|When my grandpa was young, he ___ run very fast.|could|can/has to
2|could|___ you tell me the way to the station, please?|Could|Are/Must
2|could|At the age of four she ___ already read.|could|can/should
2|could|I called, but I ___ hear anything. The line was bad.|couldn't|can't/mustn't
2|could|He was so tired that he ___ keep his eyes open.|couldn't|can't/mustn't
2|had|We missed the bus, so we ___ walk home yesterday.|had to|must/have to
2|had|She was ill last week, so she ___ stay in bed.|had to|must/has to
2|had|Our car broke down and Dad ___ call a mechanic.|had to|must/has to
2|had|Last night I ___ finish a project before bedtime.|had to|must/have to
2|mustnt|You ___ take photos inside. It is not allowed.|mustn't|don't have to/should
2|mustnt|Drivers ___ use a phone while driving. It is against the law.|mustn't|don't have to/can
2|dont|You ___ finish it today. Tomorrow is fine.|don't have to|mustn't/can't
2|dont|Students ___ wear a uniform at our school. They can wear what they like.|don't have to|mustn't/can't
2|dont|She ___ cook tonight because we are eating out.|doesn't have to|mustn't/can't
2|have|Why does she ___ leave so early?|have to|must/has to
2|have|If you want to drive, you ___ pass a test first.|have to|mustn't/has to
2|should|You ___ have seen the film first before you judge it. – No: You ___ judge a film you haven't seen.|shouldn't|should/have to
2|should|I think people ___ be kinder to each other.|should|can't/mustn't
2|cant|You ___ be on this train without a ticket.|can't|don't have to/should to
2|must|All passengers ___ show their passports. It is the law.|must|can't/don't have to
3|must|I ___ remember to phone Grandma. It is important to me.|must|mustn't/can't
3|must|The rule is clear: helmets ___ be worn on the building site.|must|can't/should to
3|could|I'm afraid I ___ come yesterday because I was ill.|couldn't|can't/mustn't
3|could|___ you speak a bit more slowly, please? I'm still learning.|Could|Must/Are
3|had|Did you ___ pay extra for the bag?|have to|had to/must
3|had|He didn't ___ wait long. The doctor saw him at once.|have to|had to/must
3|dont|You ___ shout. I can hear you perfectly well.|don't have to|can't to/haven't to
3|dont|We ___ get up early last Sunday, so we slept until ten.|didn't have to|mustn't/hadn't to
3|mustnt|You ___ forget your passport, or they won't let you on the plane.|mustn't|don't have to/can
3|have|Will you ___ take the exam again?|have to|must/has to
3|should|___ we invite the neighbours, do you think?|Should|Do/Are
3|should|You look exhausted. Perhaps you ___ take a break.|should|mustn't/can't
3|cant|They ___ get in without a key, and the key is lost.|can't|don't have to/shouldn't to
3|have|Our dog ___ stay outside when we eat. That's our rule.|has to|have to/can to`
  .split('\n').forEach(l=>{
   const [lv,k,s,a,bad]=l.split('|');
   if(s.indexOf('___')!==s.lastIndexOf('___'))return;
   if(SC.some(x=>x[0]===s))return;
   SC.push([s,a,bad.split('/'),+lv,G[k],W[k]]);
  });
 }
 /* Vergleiche: Niveau|Satz mit {richtig}|falsch/falsch */
 window.CMP_MEHR=MEHR_PARSE(`
1|My bag is {heavier} than yours.|heavyer/more heavy
1|This film is {better} than the last one.|gooder/more good
1|Today is {colder} than yesterday.|more cold/coldest
1|Your room is {bigger} than mine.|biger/more big
1|A bike is {cheaper} than a car.|more cheap/cheapest
1|My brother is {younger} than me.|more young/youngest
1|This test was {easier} than the first one.|easyer/more easy
1|Her hair is {longer} than mine.|more long/longest
1|The weather is {worse} today.|badder/more bad
1|A tiger is {stronger} than a dog.|more strong/strongest
1|Math is {more difficult} than art for me.|difficulter/most difficult
1|This chair is {more comfortable} than that one.|comfortabler/most comfortable
1|Summer days are {longer} than winter days.|more long/longest
1|He runs {faster} than his sister.|more fast/fastest
1|This is the {biggest} room in the house.|bigest/most big
1|She is the {youngest} child in the family.|most young/younger
1|It was the {best} day of my life.|goodest/most good
1|That was the {worst} film ever.|baddest/most bad
1|He is the {tallest} boy in our class.|most tall/taller
1|This is the {oldest} house in the village.|most old/older
1|The test was {as} easy as the last one.|so than/than
1|I am {not as} tall as my dad.|not so than/not more
1|London is bigger {than} Bern.|as/that
1|My phone is the same price {as} yours.|than/like to
2|Gold is {more expensive} than silver.|expensiver/most expensive
2|This book is {more interesting} than that one.|interestinger/most interesting
2|Is a shark {more dangerous} than a bear?|dangerouser/most dangerous
2|The new song is {more popular} than the old one.|popularer/most popular
2|This puzzle is {funnier} than I thought.|funnyer/more funny
2|Today I feel {happier} than last week.|happyer/more happy
2|It is {hotter} in July than in May.|hoter/more hot
2|That is the {most beautiful} garden in town.|beautifulest/more beautiful
2|Chinese is one of the {most difficult} languages.|difficultest/more difficult
2|Football is the {most popular} sport here.|popularest/more popular
2|It was the {most boring} lesson of the week.|boringest/more boring
2|This is the {easiest} exercise of all.|most easy/easyest
2|February is the {shortest} month of the year.|most short/shorter
2|My grandma is the {nicest} person I know.|most nice/nicer
2|The blue bag is {less} expensive than the red one.|fewer/least
2|A scooter isn't {as} fast as a motorbike.|so than/more
2|He is {just as} clever as his sister.|just so than/more than
2|She sings {better} than me.|gooder/more well
2|The more you practise, the {better} you get.|best/more good
2|Which is {warmer} , Rome or Oslo?|more warm/warmest
2|Of all my friends, Leo lives the {nearest} to school.|most near/more near
2|This road is {narrower} than the other one.|most narrow/narrowest
3|Geneva is {further/farther} from Zurich than Bern is.|more far/farrer
3|That's the {furthest/farthest} I have ever walked.|most far/farrest
3|It is getting {colder and colder} .|more and more cold/coldest and coldest
3|Phones are becoming {more and more expensive} .|expensiver and expensiver/most and most expensive
3|The {sooner} we leave, the better.|soonest/more soon
3|This is {by far} the best pizza in town.|by more/very much more
3|Her second book is {much} better than her first.|very/many
3|I have {less} time than you.|fewer/least
3|There are {fewer} people here than yesterday.|less number/fewest than
3|He has the {most} points in the team.|more/much
3|Of the two jackets, I prefer the {cheaper} one.|cheapest/more cheap
3|It's the {least interesting} programme on TV.|less interesting/lesser interesting
3|My new school is {far} bigger than my old one.|very/more
3|The exam wasn't {nearly as hard} as I expected.|nearly so hard than/near as hard
`).map(b=>{if(/the \{(?:[a-z]+est|most|least|best|worst)/.test(b.s)||/\b(the|one of the) ___/.test(b.s))b.sup=1;if(/ as /.test(b.s))b.as=1;return b});
})();
/* Kein Leerschlag zwischen Lücke und Satzzeichen (auch bei älteren Sätzen). */
TOPICS.forEach(t=>{if(t.data&&t.data.bank)t.data.bank.forEach(b=>{b.s=b.s.replace(/___ +([.,!?])/g,'___$1')})});
