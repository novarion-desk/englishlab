/* «Umformen» für die übrigen Themen (Dez. 2026). Eine Zeile pro Aufgabe: Niveau|Vorgabe|Satz|Antwort/Antwort
   Kurzformen mit n't, 'm, 're, 've, 'll werden beim Prüfen automatisch gleichgesetzt (nrmA in js/core.js). */
(()=>{
 const lv=()=>S.lvl==='A'?3:S.lvl==='B'?2:1;
 const I={
  q:['Mache daraus eine Frage.','Make a question.'],
  n:['Verneine den Satz.','Make the sentence negative.'],
  pac:['Schreibe den Satz im Past Continuous.','Write the sentence in the Past Continuous.'],
  when:['Verbinde die Sätze mit «when».','Join the sentences with “when”.'],
  while:['Verbinde die Sätze mit «while».','Join the sentences with “while”.'],
  pp:['Schreibe den Satz im Past Perfect.','Write the sentence in the Past Perfect.'],
  after:['Verbinde die Sätze mit «after».','Join the sentences with “after”.'],
  bec:['Verbinde die Sätze mit «because».','Join the sentences with “because”.'],
  so:['Verbinde die Sätze mit «so».','Join the sentences with “so”.'],
  but:['Verbinde die Sätze mit «but».','Join the sentences with “but”.'],
  alth:['Verbinde die Sätze mit «although».','Join the sentences with “although”.'],
  who:['Verbinde die Sätze mit «who».','Join the sentences with “who”.'],
  which:['Verbinde die Sätze mit «which».','Join the sentences with “which”.'],
  where:['Verbinde die Sätze mit «where».','Join the sentences with “where”.'],
  whose:['Verbinde die Sätze mit «whose».','Join the sentences with “whose”.'],
  ger:['Beginne den Satz mit der -ing-Form.','Begin the sentence with the -ing form.'],
  it:['Beginne den Satz mit «It is …».','Begin the sentence with “It is …”.'],
  tag:['Ergänze das passende Frageanhängsel und schreibe den ganzen Satz.','Add the question tag and write the whole sentence.'],
  agree:['Stimme zu und sag dasselbe von dir, mit «So … I» oder «Neither … I».','Agree with “So … I.” or “Neither … I.”'],
  must:['Schreibe den Satz mit «must».','Rewrite with “must”.'],
  cant:["Schreibe den Satz mit «can't».","Rewrite with “can't”."],
  might:['Schreibe den Satz mit «might».','Rewrite with “might”.'],
  should:['Gib den Rat mit «should» oder «shouldn\'t».','Give the advice with “should” or “shouldn\'t”.'],
  ought:['Schreibe den Satz mit «ought to».','Rewrite with “ought to”.'],
  better:['Schreibe den Satz mit «had better».','Rewrite with “had better”.'],
  shh:["Schreibe den Satz mit «should have» oder «shouldn't have».","Rewrite with “should have” or “shouldn't have”."],
  perc:['Mache einen Satz daraus (Verb der Wahrnehmung + -ing).','Make one sentence (verb of perception + -ing).'],
  used:['Schreibe den Satz mit «used to».','Rewrite with “used to”.'],
  wlike:['Schreibe den Satz mit «would like».','Rewrite with “would like”.'],
  rather:['Schreibe den Satz mit «would rather».','Rewrite with “would rather”.'],
  gen:["Schreibe den Satz mit 's oder s'.","Rewrite using 's or s'."],
  mine:['Ersetze den Schluss durch ein Pronomen wie «mine» oder «yours».','Replace the end with a pronoun like “mine” or “yours”.'],
  pron:['Ersetze die Wörter in Grossbuchstaben durch ein Pronomen.','Replace the words in capitals with a pronoun.'],
  to:['Schreibe den Satz mit «to» (give it to me).','Rewrite with “to” (give it to me).'],
  noto:['Schreibe den Satz ohne «to» (give me the book).','Rewrite without “to” (give me the book).'],
  notany:['Schreibe den Satz mit «not … any…».','Rewrite with “not … any…”.'],
  no:['Schreibe den Satz mit «nobody», «nothing» oder «nowhere».','Rewrite with “nobody”, “nothing” or “nowhere”.'],
  howm:['Frage nach der Menge mit «How much» oder «How many».','Ask about the amount with “How much” or “How many”.'],
  self:['Schreibe den Satz mit «by …self».','Rewrite with “by …self”.'],
  adv:['Schreibe den Satz mit einem Adverb.','Rewrite using an adverb.'],
  adj:['Schreibe den Satz mit einem Adjektiv und einem Nomen.','Rewrite using an adjective and a noun.'],
  ed:['Beginne mit der Person und verwende das Adjektiv mit -ed.','Begin with the person and use the -ed adjective.'],
  ing:['Beginne mit der Sache und verwende das Adjektiv mit -ing.','Begin with the thing and use the -ing adjective.']
 };
 const add=(id,wde,wen,text)=>{
  const t=TOPICS.find(x=>x.id===id);if(!t||!t.gen||!t.types||t.gen.rewrite)return;
  const d={w:[wde,wen],b:[]};
  text.trim().split('\n').forEach(l=>{
   const [lvl,k,s,a]=l.split('|'),ans=a.split('/');
   /* mit «after» ist auch das Past Simple richtig, bei -ed/-ing auch die Vergangenheit */
   if(k==='after')ans.slice().forEach(x=>{const y=x.replace(/(After (he|she|they|I)( had|'d)|after (he|she|they|I)( had|'d))/,m=>m.replace(/ had|'d/,''));if(!ans.includes(y))ans.push(y)});
   /* bei «used to» darf der zweite Halbsatz («but I don't now») stehen bleiben */
   const rest=k==='used'&&s.match(/, but .*$/);
   if(rest)ans.slice().forEach(x=>{if(!x.includes(', but'))ans.push(x.replace(/\.$/,'')+rest[0])});
   if(k==='ing')ans.slice().forEach(x=>{const y=x.replace(/ is /,' was ');if(!ans.includes(y))ans.push(y)});
   d.b.push([s,k,ans,+lvl]);
  });
  const old=t.types;
  t.types=()=>old().concat([{k:'rewrite',icon:'🔄',label:L('Umformen','Rewrite'),desc:L('den Satz nach Vorgabe umschreiben','rewrite the sentence as asked')}]);
  t.gen.rewrite=()=>{
   const p=d.b.filter(x=>x[3]<=lv()),b=rnd(p.length?p:d.b);
   return mkText(b[0],L(I[b[1]][0],I[b[1]][1]),b[2],d.w[LANG==='de'?0:1]);
  };
  window.UMFORMEN_DATA[id]=d;
 };

add('zpast','Past Continuous: was / were + Verb mit -ing. Frage durch Umstellen, Verneinung mit not.','Past continuous: was / were + -ing. Swap for questions, add not for negatives.',`
1|q|He was sleeping.|Was he sleeping?
1|q|They were playing football.|Were they playing football?
1|q|She was cooking dinner.|Was she cooking dinner?
1|q|You were waiting for me.|Were you waiting for me?
1|n|I was listening.|I wasn't listening.
1|n|We were watching TV.|We weren't watching TV.
1|n|It was raining.|It wasn't raining.
1|pac|I read a book.|I was reading a book.
1|pac|They walk home.|They were walking home.
1|pac|He does his homework.|He was doing his homework.
1|pac|We have lunch.|We were having lunch.
2|pac|The dog runs in the garden.|The dog was running in the garden.
2|pac|She writes an email.|She was writing an email.
2|pac|The children swim in the lake.|The children were swimming in the lake.
2|q|Your brother was using my laptop.|Was your brother using my laptop?
2|n|The sun was shining.|The sun wasn't shining.
2|n|My parents were working.|My parents weren't working.
2|when|I was having a shower. The phone rang.|I was having a shower when the phone rang./When the phone rang, I was having a shower./When I was having a shower, the phone rang./The phone rang when I was having a shower.
2|when|We were walking home. It started to rain.|We were walking home when it started to rain./When it started to rain, we were walking home./When we were walking home, it started to rain./It started to rain when we were walking home.
3|when|She was crossing the road. She saw the accident.|She was crossing the road when she saw the accident./When she saw the accident, she was crossing the road./When she was crossing the road, she saw the accident./She saw the accident when she was crossing the road.
3|while|Dad was cooking. I was laying the table.|Dad was cooking while I was laying the table./While Dad was cooking, I was laying the table./While I was laying the table, Dad was cooking./I was laying the table while Dad was cooking.
3|while|Tom was reading. His sister was drawing.|Tom was reading while his sister was drawing./While Tom was reading, his sister was drawing./While his sister was drawing, Tom was reading./His sister was drawing while Tom was reading.
3|q|The students were talking during the test.|Were the students talking during the test?
3|n|He was telling the truth.|He wasn't telling the truth.
3|pac|They lie on the beach.|They were lying on the beach.
`);

add('zpp','Past Perfect: had + 3. Form. Es beschreibt, was vor etwas anderem in der Vergangenheit geschehen ist.','Past perfect: had + past participle, for what happened before something else in the past.',`
1|pp|I saw the film.|I had seen the film./I'd seen the film.
1|pp|She left the house.|She had left the house./She'd left the house.
1|pp|They ate lunch.|They had eaten lunch./They'd eaten lunch.
1|pp|He lost his key.|He had lost his key./He'd lost his key.
1|pp|We finished our work.|We had finished our work./We'd finished our work.
1|q|She had gone home.|Had she gone home?
1|q|They had met before.|Had they met before?
1|q|You had done your homework.|Had you done your homework?
1|n|I had been there.|I hadn't been there.
1|n|He had told me.|He hadn't told me.
2|pp|The train arrived.|The train had arrived.
2|pp|I forgot my password.|I had forgotten my password./I'd forgotten my password.
2|pp|Mum made a cake.|Mum had made a cake.
2|q|The film had started.|Had the film started?
2|q|Your friends had left.|Had your friends left?
2|n|We had booked a table.|We hadn't booked a table.
2|n|She had seen snow before.|She hadn't seen snow before./She had never seen snow before.
2|after|He had breakfast. Then he left for school.|After he had had breakfast, he left for school./He left for school after he had had breakfast./After he'd had breakfast, he left for school./He left for school after he'd had breakfast./After having breakfast, he left for school./He left for school after having breakfast.
3|after|She finished her homework. Then she watched TV.|After she had finished her homework, she watched TV./She watched TV after she had finished her homework./After she'd finished her homework, she watched TV./She watched TV after she'd finished her homework./After finishing her homework, she watched TV./She watched TV after finishing her homework.
3|after|They sold their car. Then they bought bikes.|After they had sold their car, they bought bikes./They bought bikes after they had sold their car./After they'd sold their car, they bought bikes./They bought bikes after they'd sold their car./After selling their car, they bought bikes./They bought bikes after selling their car.
3|after|I locked the door. Then I went to bed.|After I had locked the door, I went to bed./I went to bed after I had locked the door./After I'd locked the door, I went to bed./I went to bed after I'd locked the door./After locking the door, I went to bed./I went to bed after locking the door.
3|pp|Somebody broke the window.|Somebody had broken the window.
3|q|He had already paid the bill.|Had he already paid the bill?/Had he paid the bill yet?
3|n|The guests had already arrived.|The guests hadn't arrived yet./The guests had not yet arrived./The guests hadn't arrived.
`);

add('g','Die -ing-Form kann Subjekt sein (Swimming is fun). Nach «It is + Adjektiv» steht to + Grundform.','The -ing form can be the subject (Swimming is fun). After “It is + adjective” use to + base form.',`
1|ger|It is fun to swim.|Swimming is fun.
1|ger|It is boring to wait.|Waiting is boring.
1|ger|It is healthy to walk.|Walking is healthy.
1|ger|It is difficult to cook.|Cooking is difficult.
1|ger|It is relaxing to read.|Reading is relaxing.
1|ger|It is dangerous to smoke.|Smoking is dangerous.
1|it|Dancing is fun.|It is fun to dance./It's fun to dance.
1|it|Skiing is expensive.|It is expensive to ski./It's expensive to ski./It is expensive to go skiing./It's expensive to go skiing.
1|it|Singing is easy.|It is easy to sing./It's easy to sing.
1|it|Camping is exciting.|It is exciting to camp./It's exciting to camp./It is exciting to go camping./It's exciting to go camping.
2|ger|It is important to eat fruit.|Eating fruit is important.
2|ger|It is hard to learn Chinese.|Learning Chinese is hard.
2|ger|It is great to see you.|Seeing you is great.
2|ger|It is nice to sit in the sun.|Sitting in the sun is nice.
2|it|Making new friends is not easy.|It is not easy to make new friends./It's not easy to make new friends./It isn't easy to make new friends.
2|it|Getting up early is hard.|It is hard to get up early./It's hard to get up early.
2|it|Riding a horse is exciting.|It is exciting to ride a horse./It's exciting to ride a horse.
3|ger|It is impossible to please everybody.|Pleasing everybody is impossible.
3|ger|It is forbidden to park here.|Parking here is forbidden.
3|ger|It is useful to speak several languages.|Speaking several languages is useful.
3|it|Travelling alone can be fun.|It can be fun to travel alone.
3|it|Forgetting a birthday is embarrassing.|It is embarrassing to forget a birthday./It's embarrassing to forget a birthday.
3|it|Swimming in this river is not safe.|It is not safe to swim in this river./It's not safe to swim in this river./It isn't safe to swim in this river.
3|ger|It is tiring to run uphill.|Running uphill is tiring.
`);

add('t','Frageanhängsel: Hilfsverb des Satzes, positiv wird negativ und umgekehrt. Ohne Hilfsverb: do / does / did.','Question tags: repeat the auxiliary, positive becomes negative and the other way round. Without one use do / does / did.',`
1|tag|You are tired.|You are tired, aren't you?
1|tag|She is your sister.|She is your sister, isn't she?
1|tag|He can swim.|He can swim, can't he?
1|tag|They are not here.|They are not here, are they?
1|tag|It isn't cold.|It isn't cold, is it?
1|tag|You like pizza.|You like pizza, don't you?
1|tag|She plays tennis.|She plays tennis, doesn't she?
1|tag|We can't stay.|We can't stay, can we?
1|tag|He was at home.|He was at home, wasn't he?
1|tag|They don't smoke.|They don't smoke, do they?
2|tag|Tom went to Rome.|Tom went to Rome, didn't he?
2|tag|You didn't call me.|You didn't call me, did you?
2|tag|Your parents have a car.|Your parents have a car, don't they?/Your parents have a car, haven't they?
2|tag|She has finished.|She has finished, hasn't she?
2|tag|We will be late.|We will be late, won't we?
2|tag|The children were noisy.|The children were noisy, weren't they?
2|tag|He doesn't eat meat.|He doesn't eat meat, does he?
2|tag|You haven't seen my keys.|You haven't seen my keys, have you?
3|tag|Anna should see a doctor.|Anna should see a doctor, shouldn't she?
3|tag|There is a bank near here.|There is a bank near here, isn't there?
3|tag|Nobody phoned.|Nobody phoned, did they?
3|tag|Let's go home.|Let's go home, shall we?
3|tag|You wouldn't lie to me.|You wouldn't lie to me, would you?
3|tag|This is your bag.|This is your bag, isn't it?
`);

add('sn','Zustimmen: So + Hilfsverb + I (positiv), Neither / Nor + Hilfsverb + I (negativ).','Agreeing: So + auxiliary + I (positive), Neither / Nor + auxiliary + I (negative).',`
1|agree|I am hungry.|So am I.
1|agree|I like chocolate.|So do I.
1|agree|I can swim.|So can I.
1|agree|I'm not tired.|Neither am I./Nor am I.
1|agree|I don't like spiders.|Neither do I./Nor do I.
1|agree|I can't sing.|Neither can I./Nor can I.
1|agree|I have a dog.|So do I./So have I.
1|agree|I was late.|So was I.
1|agree|I wasn't there.|Neither was I./Nor was I.
1|agree|I love holidays.|So do I.
2|agree|I went to the cinema.|So did I.
2|agree|I didn't understand it.|Neither did I./Nor did I.
2|agree|I have finished.|So have I.
2|agree|I haven't eaten.|Neither have I./Nor have I.
2|agree|I will help.|So will I.
2|agree|I won't be at the party.|Neither will I./Nor will I.
2|agree|I'm going to learn Italian.|So am I.
3|agree|I would like a drink.|So would I.
3|agree|I couldn't sleep.|Neither could I./Nor could I.
3|agree|I should study more.|So should I.
3|agree|I've never been to Japan.|Neither have I./Nor have I.
3|agree|I never eat fish.|Neither do I./Nor do I.
3|agree|I had seen it before.|So had I.
3|agree|I wouldn't do that.|Neither would I./Nor would I.
`);

add('dd',"Vermutungen: must (fast sicher), can't (fast sicher nicht), might (vielleicht), jeweils + Grundform.","Deductions: must (almost sure), can't (almost sure not), might (perhaps), each + base form.",`
1|must|I am sure he is tired.|He must be tired.
1|must|I am sure she is at home.|She must be at home.
1|must|I am sure they are rich.|They must be rich.
1|cant|I am sure he is not hungry.|He can't be hungry.
1|cant|I am sure that is not true.|That can't be true.
1|cant|I am sure she is not ten years old.|She can't be ten years old.
1|might|Perhaps it is in your bag.|It might be in your bag.
1|might|Perhaps he is ill.|He might be ill.
1|might|Perhaps they are in the garden.|They might be in the garden.
1|must|I am sure you are very happy.|You must be very happy.
2|must|I am sure she likes music.|She must like music.
2|must|I am sure they have a dog.|They must have a dog.
2|cant|I am sure he doesn't work here.|He can't work here.
2|might|Perhaps she knows the answer.|She might know the answer.
2|might|Perhaps it will snow.|It might snow.
2|cant|I am sure this is not his car.|This can't be his car.
2|might|Perhaps we will come later.|We might come later.
3|must|I am sure he is sleeping.|He must be sleeping.
3|might|Perhaps she is waiting outside.|She might be waiting outside.
3|cant|I am sure they are not working now.|They can't be working now.
3|might|Perhaps he doesn't know.|He might not know.
3|must|I am sure it costs a lot.|It must cost a lot.
3|cant|I am sure you don't mean that.|You can't mean that.
3|might|Perhaps they won't come.|They might not come.
`);

add('hb',"Rat geben: should / ought to + Grundform, had better ('d better) + Grundform, wenn es dringend ist.","Advice: should / ought to + base form, had better ('d better) + base form when it is urgent.",`
1|should|It is a good idea for you to sleep.|You should sleep.
1|should|It is a good idea for you to drink water.|You should drink water.
1|should|It is a bad idea for you to smoke.|You shouldn't smoke.
1|should|It is a good idea for him to see a doctor.|He should see a doctor.
1|should|It is a bad idea for her to stay up late.|She shouldn't stay up late.
1|should|It is a good idea for us to leave now.|We should leave now.
1|should|It is a good idea for them to study.|They should study.
1|should|It is a bad idea for you to eat so many sweets.|You shouldn't eat so many sweets.
1|should|It is a good idea for you to take an umbrella.|You should take an umbrella.
1|should|It is a bad idea for him to drive so fast.|He shouldn't drive so fast.
2|ought|You should apologise.|You ought to apologise./You ought to apologize.
2|ought|She should work harder.|She ought to work harder.
2|ought|We should help them.|We ought to help them.
2|ought|He should be more careful.|He ought to be more careful.
2|ought|They should call the police.|They ought to call the police.
2|better|You should hurry or you will miss the bus.|You had better hurry or you will miss the bus./You'd better hurry or you'll miss the bus.
2|better|We should go now.|We had better go now./We'd better go now.
3|better|You should not be late again.|You had better not be late again./You'd better not be late again.
3|better|He should not touch my phone.|He had better not touch my phone./He'd better not touch my phone.
3|better|I should phone my parents.|I had better phone my parents./I'd better phone my parents.
3|ought|You should have breakfast.|You ought to have breakfast.
3|should|Why don't you ask your teacher?|You should ask your teacher.
3|should|If I were you, I wouldn't buy it.|You shouldn't buy it.
3|better|She should take her medicine.|She had better take her medicine./She'd better take her medicine.
`);

add('sh',"should have + 3. Form: Es wäre richtig gewesen, ist aber nicht passiert. shouldn't have: Es ist passiert, war aber falsch.","should have + past participle: it was a good idea but did not happen. shouldn't have: it happened but was wrong.",`
1|shh|I didn't study. That was a mistake.|I should have studied.
1|shh|I ate too much. That was a mistake.|I shouldn't have eaten too much./I shouldn't have eaten so much.
1|shh|She didn't call. That was a mistake.|She should have called.
1|shh|He shouted. That was a mistake.|He shouldn't have shouted.
1|shh|We didn't wait. That was a mistake.|We should have waited.
1|shh|You lied. That was a mistake.|You shouldn't have lied.
1|shh|They didn't help. That was a mistake.|They should have helped.
1|shh|I stayed up late. That was a mistake.|I shouldn't have stayed up late.
1|shh|He didn't listen. That was a mistake.|He should have listened.
1|shh|She sold her bike. That was a mistake.|She shouldn't have sold her bike.
2|shh|I didn't take a coat. That was a mistake.|I should have taken a coat.
2|shh|You didn't tell me. That was a mistake.|You should have told me.
2|shh|We bought that car. That was a mistake.|We shouldn't have bought that car.
2|shh|He drove so fast. That was a mistake.|He shouldn't have driven so fast.
2|shh|She didn't bring her passport. That was a mistake.|She should have brought her passport.
2|shh|They left the door open. That was a mistake.|They shouldn't have left the door open.
2|shh|I didn't go to bed earlier. That was a mistake.|I should have gone to bed earlier.
3|shh|We didn't leave home earlier. That was a mistake.|We should have left home earlier.
3|shh|You spent all your money. That was a mistake.|You shouldn't have spent all your money.
3|shh|I didn't write down the address. That was a mistake.|I should have written down the address./I should have written the address down.
3|shh|He swam in the cold river. That was a mistake.|He shouldn't have swum in the cold river.
3|shh|She didn't think about it. That was a mistake.|She should have thought about it.
3|shh|I said that to my mum. That was a mistake.|I shouldn't have said that to my mum.
3|shh|They didn't choose a better hotel. That was a mistake.|They should have chosen a better hotel.
`);

add('wp','see / hear / watch / feel + Person + -ing: Man erlebt einen Teil der laufenden Handlung.','see / hear / watch / feel + person + -ing: you notice part of an action in progress.',`
1|perc|Tom was singing. I heard him.|I heard Tom singing./I heard him singing.
1|perc|Anna was dancing. I saw her.|I saw Anna dancing./I saw her dancing.
1|perc|The dog was barking. We heard it.|We heard the dog barking./We heard it barking.
1|perc|The boys were playing. She watched them.|She watched the boys playing./She watched them playing.
1|perc|A man was shouting. I heard him.|I heard a man shouting./I heard him shouting.
1|perc|My dad was cooking. I saw him.|I saw my dad cooking./I saw him cooking.
1|perc|The baby was crying. They heard it.|They heard the baby crying./They heard it crying.
1|perc|A cat was climbing the tree. We watched it.|We watched a cat climbing the tree./We watched it climbing the tree.
1|perc|She was laughing. I heard her.|I heard her laughing.
1|perc|He was running. I saw him.|I saw him running.
2|perc|Somebody was knocking at the door. I heard it.|I heard somebody knocking at the door./I heard someone knocking at the door.
2|perc|The children were swimming in the lake. He watched them.|He watched the children swimming in the lake./He watched them swimming in the lake.
2|perc|Something was moving under the bed. I saw it.|I saw something moving under the bed.
2|perc|Our neighbours were arguing. We heard them.|We heard our neighbours arguing./We heard our neighbors arguing./We heard them arguing.
2|perc|Lisa was talking on the phone. I saw her.|I saw Lisa talking on the phone./I saw her talking on the phone.
2|perc|The leaves were falling. We watched them.|We watched the leaves falling./We watched them falling.
2|perc|Something was burning. I could smell it.|I could smell something burning./I smelled something burning.
3|perc|A spider was walking up my arm. I felt it.|I felt a spider walking up my arm./I felt it walking up my arm.
3|perc|The house was shaking. We felt it.|We felt the house shaking./We felt it shaking.
3|perc|The students were whispering at the back. The teacher noticed them.|The teacher noticed the students whispering at the back./The teacher noticed them whispering at the back.
3|perc|Two men were carrying a sofa down the stairs. I watched them.|I watched two men carrying a sofa down the stairs./I watched them carrying a sofa down the stairs.
3|perc|My heart was beating fast. I could feel it.|I could feel my heart beating fast./I could feel it beating fast./I felt my heart beating fast./I felt it beating fast.
3|perc|Someone was playing the piano upstairs. We could hear it.|We could hear someone playing the piano upstairs./We could hear somebody playing the piano upstairs./We heard somebody playing the piano upstairs.
3|perc|The bus was leaving. I saw it.|I saw the bus leaving./I saw it leaving.
`);

add('us',"used to + Grundform: früher so, heute nicht mehr. Verneinung: didn't use to, Frage: Did … use to …?","used to + base form: true in the past, not now. Negative: didn't use to, question: Did … use to …?",`
1|used|I played football, but I don't now.|I used to play football.
1|used|She lived in Bern, but she doesn't now.|She used to live in Bern.
1|used|He had long hair, but he doesn't now.|He used to have long hair.
1|used|We walked to school, but we don't now.|We used to walk to school.
1|used|They were friends, but they aren't now.|They used to be friends.
1|used|I was shy, but I am not now.|I used to be shy.
1|used|My dad smoked, but he doesn't now.|My dad used to smoke.
1|used|She hated vegetables, but she doesn't now.|She used to hate vegetables.
1|used|We had a cat, but we don't now.|We used to have a cat.
1|used|He worked in a shop, but he doesn't now.|He used to work in a shop.
2|used|I didn't like coffee, but I do now.|I didn't use to like coffee./I never used to like coffee./I used not to like coffee.
2|used|She didn't wear glasses, but she does now.|She didn't use to wear glasses./She never used to wear glasses./She used not to wear glasses.
2|used|They didn't have a car, but they do now.|They didn't use to have a car./They never used to have a car./They used not to have a car.
2|used|He didn't get up early, but he does now.|He didn't use to get up early./He never used to get up early./He used not to get up early.
2|q|You used to play the piano.|Did you use to play the piano?
2|q|She used to be a teacher.|Did she use to be a teacher?
2|q|They used to live here.|Did they use to live here?
3|used|There was a cinema here, but there isn't now.|There used to be a cinema here.
3|used|I went swimming every day, but I don't now.|I used to go swimming every day.
3|used|We didn't eat out often, but we do now.|We didn't use to eat out often./We never used to eat out often./We used not to eat out often.
3|q|Your grandfather used to drive a truck.|Did your grandfather use to drive a truck?
3|n|He used to talk a lot.|He didn't use to talk a lot./He never used to talk a lot./He used not to talk a lot.
3|used|My brother was afraid of dogs, but he isn't now.|My brother used to be afraid of dogs.
3|used|People wrote letters, but now they send messages.|People used to write letters, but now they send messages./People used to write letters.
`);

add('wl',"would like to + Grundform = höflich wollen. would rather + Grundform (ohne to) = lieber.","would like to + base form = polite want. would rather + base form (no to) = prefer.",`
1|wlike|I want a glass of water.|I would like a glass of water./I'd like a glass of water.
1|wlike|I want to go home.|I would like to go home./I'd like to go home.
1|wlike|She wants a new bike.|She would like a new bike./She'd like a new bike.
1|wlike|We want to see the film.|We would like to see the film./We'd like to see the film.
1|wlike|He wants to play.|He would like to play./He'd like to play.
1|wlike|They want some help.|They would like some help./They'd like some help.
1|rather|I prefer to walk.|I would rather walk./I'd rather walk.
1|rather|She prefers to stay at home.|She would rather stay at home./She'd rather stay at home.
1|rather|We prefer to eat later.|We would rather eat later./We'd rather eat later.
1|q|You would like a sandwich.|Would you like a sandwich?
2|q|She would like to come with us.|Would she like to come with us?
2|q|You would rather have tea.|Would you rather have tea?
2|n|I would like to move.|I wouldn't like to move.
2|n|I would rather go by bus.|I would rather not go by bus./I'd rather not go by bus.
2|rather|He prefers reading a book to watching TV.|He would rather read a book than watch TV./He'd rather read a book than watch TV.
2|rather|I don't want to talk about it.|I would rather not talk about it./I'd rather not talk about it.
2|wlike|What do you want to drink?|What would you like to drink?
3|rather|They prefer cycling to driving.|They would rather cycle than drive./They'd rather cycle than drive.
3|rather|She doesn't want to stay here.|She would rather not stay here./She'd rather not stay here.
3|wlike|Do you want me to help you?|Would you like me to help you?
3|wlike|My parents want me to study.|My parents would like me to study.
3|wlike|Where does he want to live?|Where would he like to live?
3|rather|We don't want to wait.|We would rather not wait./We'd rather not wait.
3|rather|Do you prefer to sit outside?|Would you rather sit outside?
`);

add('lw','because gibt den Grund an, so die Folge, but und although einen Gegensatz.','because gives the reason, so the result, but and although a contrast.',`
1|bec|I stayed at home. I was ill.|I stayed at home because I was ill./Because I was ill, I stayed at home.
1|bec|She is happy. It is her birthday.|She is happy because it is her birthday./Because it is her birthday, she is happy./She is happy because it's her birthday.
1|bec|We took a taxi. We were late.|We took a taxi because we were late./Because we were late, we took a taxi.
1|bec|He went to bed. He was tired.|He went to bed because he was tired./Because he was tired, he went to bed.
1|so|It was cold. I put on a coat.|It was cold, so I put on a coat./It was cold so I put on a coat.
1|so|I was hungry. I made a sandwich.|I was hungry, so I made a sandwich./I was hungry so I made a sandwich.
1|so|The shop was closed. We went home.|The shop was closed, so we went home./The shop was closed so we went home.
1|but|I like apples. I don't like bananas.|I like apples, but I don't like bananas./I like apples but I don't like bananas./I like apples but not bananas.
1|but|He is small. He is very strong.|He is small, but he is very strong./He is small but he is very strong./He is small but very strong.
1|but|I called her. She didn't answer.|I called her, but she didn't answer./I called her but she didn't answer.
2|bec|They didn't play. It was raining.|They didn't play because it was raining./Because it was raining, they didn't play.
2|so|She missed the bus. She walked to school.|She missed the bus, so she walked to school./She missed the bus so she walked to school.
2|alth|It was raining. We went for a walk.|Although it was raining, we went for a walk./We went for a walk although it was raining.
2|alth|He is rich. He isn't happy.|Although he is rich, he isn't happy./He isn't happy although he is rich.
2|alth|I was tired. I finished my homework.|Although I was tired, I finished my homework./I finished my homework although I was tired.
2|alth|The test was difficult. She passed.|Although the test was difficult, she passed./She passed although the test was difficult.
2|so|My phone was dead. I couldn't call you.|My phone was dead, so I couldn't call you./My phone was dead so I couldn't call you.
3|alth|They don't have much money. They travel a lot.|Although they don't have much money, they travel a lot./They travel a lot although they don't have much money.
3|alth|She had never cooked before. The meal was great.|Although she had never cooked before, the meal was great./The meal was great although she had never cooked before.
3|bec|I can't come. I have to look after my brother.|I can't come because I have to look after my brother./Because I have to look after my brother, I can't come.
3|so|The traffic was terrible. We arrived an hour late.|The traffic was terrible, so we arrived an hour late./The traffic was terrible so we arrived an hour late.
3|but|I wanted to buy the shoes. They were too expensive.|I wanted to buy the shoes, but they were too expensive./I wanted to buy the shoes but they were too expensive.
3|alth|He practises every day. He is not very good yet.|Although he practises every day, he is not very good yet./He is not very good yet although he practises every day./Although he practices every day, he is not very good yet./He is not very good yet although he practices every day.
3|bec|We were worried. He didn't phone.|We were worried because he didn't phone./Because he didn't phone, we were worried.
`);

add('r',"who für Personen, which für Dinge und Tiere, where für Orte, whose für Besitz. that geht oft anstelle von who / which.","who for people, which for things and animals, where for places, whose for possession. that often replaces who / which.",`
1|who|I have a friend. She lives in Bern.|I have a friend who lives in Bern./I have a friend that lives in Bern.
1|who|That is the man. He helped me.|That is the man who helped me./That is the man that helped me./That's the man who helped me.
1|who|She has a brother. He plays the drums.|She has a brother who plays the drums./She has a brother that plays the drums.
1|who|I know a girl. She can speak Japanese.|I know a girl who can speak Japanese./I know a girl that can speak Japanese.
1|which|I have a dog. It can open doors.|I have a dog which can open doors./I have a dog that can open doors.
1|which|This is the bus. It goes to the station.|This is the bus which goes to the station./This is the bus that goes to the station.
1|which|He bought a phone. It was very cheap.|He bought a phone which was very cheap./He bought a phone that was very cheap.
1|which|We saw a film. It was really funny.|We saw a film which was really funny./We saw a film that was really funny.
1|who|There is the teacher. She teaches us music.|There is the teacher who teaches us music./There is the teacher that teaches us music.
1|which|I like books. They have happy endings.|I like books which have happy endings./I like books that have happy endings.
2|where|This is the town. I was born here.|This is the town where I was born./This is the town in which I was born.
2|where|That is the park. We play football there.|That is the park where we play football./That's the park where we play football.
2|where|I know a café. You can get great cake there.|I know a café where you can get great cake./I know a cafe where you can get great cake.
2|which|The cake was delicious. My mum made it.|The cake which my mum made was delicious./The cake that my mum made was delicious./The cake my mum made was delicious.
2|who|The boy is my cousin. He is wearing a red cap.|The boy who is wearing a red cap is my cousin./The boy that is wearing a red cap is my cousin.
2|which|The shoes are new. I am wearing them.|The shoes which I am wearing are new./The shoes that I am wearing are new./The shoes I am wearing are new./The shoes I'm wearing are new.
3|whose|I have a friend. His father is a pilot.|I have a friend whose father is a pilot.
3|whose|That is the woman. Her car was stolen.|That is the woman whose car was stolen.
3|whose|We met a girl. Her mother is a famous singer.|We met a girl whose mother is a famous singer.
3|whose|He is the boy. His dog bit me.|He is the boy whose dog bit me.
3|where|This is the shop. I bought my bike here.|This is the shop where I bought my bike./This is the shop in which I bought my bike.
3|who|The people were very kind. We met them in Spain.|The people who we met in Spain were very kind./The people that we met in Spain were very kind./The people we met in Spain were very kind./The people whom we met in Spain were very kind.
3|which|The letter has not arrived. I sent it last week.|The letter which I sent last week has not arrived./The letter that I sent last week has not arrived./The letter I sent last week has not arrived.
`);

add('o',"Besitz bei Personen: 's, nach Plural-s nur ein Apostroph. mine, yours, his, hers, ours, theirs stehen ohne Nomen.","Possession with people: 's, after a plural s only an apostrophe. mine, yours, his, hers, ours, theirs stand alone.",`
1|gen|This is the bike of my brother.|This is my brother's bike.
1|gen|This is the bag of Anna.|This is Anna's bag.
1|gen|That is the car of my dad.|That is my dad's car./That's my dad's car.
1|gen|The name of the dog is Max.|The dog's name is Max.
1|gen|The room of my sister is small.|My sister's room is small.
1|mine|This book is my book.|This book is mine.
1|mine|That pen is your pen.|That pen is yours.
1|mine|This jacket is her jacket.|This jacket is hers.
1|mine|That house is our house.|That house is ours.
1|mine|These keys are his keys.|These keys are his.
2|gen|The house of my grandparents is old.|My grandparents' house is old.
2|gen|The toys of the children are everywhere.|The children's toys are everywhere.
2|gen|This is the classroom of the girls.|This is the girls' classroom.
2|gen|The car of the neighbours is red.|The neighbours' car is red./The neighbors' car is red.
2|mine|Those seats are their seats.|Those seats are theirs.
2|mine|Is this phone your phone?|Is this phone yours?
2|mine|My bike is faster than your bike.|My bike is faster than yours.
3|gen|The office of the boss is upstairs.|The boss's office is upstairs./The boss' office is upstairs.
3|gen|The shoes of the men are by the door.|The men's shoes are by the door.
3|gen|The bedroom of Tom and Ben is messy.|Tom and Ben's bedroom is messy.
3|mine|Her marks are better than my marks.|Her marks are better than mine.
3|mine|Our garden is bigger than their garden.|Our garden is bigger than theirs.
3|gen|The opinions of the students are important.|The students' opinions are important.
3|gen|The birthday of my best friend is in May.|My best friend's birthday is in May.
`);

add('ob','Objektpronomen: me, you, him, her, it, us, them. give someone something = give something to someone.','Object pronouns: me, you, him, her, it, us, them. give someone something = give something to someone.',`
1|pron|I know TOM.|I know him.
1|pron|She likes ANNA.|She likes her.
1|pron|We visit OUR GRANDPARENTS.|We visit them.
1|pron|He reads THE BOOK.|He reads it.
1|pron|Can you help MY SISTER AND ME?|Can you help us?
1|pron|I am waiting for MY DAD.|I am waiting for him./I'm waiting for him.
1|pron|Look at THE PHOTOS.|Look at them.
1|pron|This present is for MUM.|This present is for her.
1|pron|Do you remember MR BROWN?|Do you remember him?
1|pron|Put THE MILK in the fridge.|Put it in the fridge.
2|to|Give me the book.|Give the book to me.
2|to|She sent him a message.|She sent a message to him.
2|to|He showed us his photos.|He showed his photos to us.
2|to|I lent her my bike.|I lent my bike to her.
2|noto|Pass the salt to me.|Pass me the salt.
2|noto|They told the story to us.|They told us the story.
2|noto|I wrote a letter to him.|I wrote him a letter.
3|to|Can you bring me a glass of water?|Can you bring a glass of water to me?
3|to|My uncle sold them his old car.|My uncle sold his old car to them.
3|noto|The teacher gave the tests to the students.|The teacher gave the students the tests.
3|noto|Did you offer a seat to the old lady?|Did you offer the old lady a seat?
3|pron|Don't tell THE BOYS about the surprise.|Don't tell them about the surprise.
3|pron|This is a secret between you and THE OTHER GIRL.|This is a secret between you and her.
3|noto|We read a story to the children.|We read the children a story.
`);

add('ip','nobody = not anybody, nothing = not anything, nowhere = not anywhere. Nie zwei Verneinungen zusammen.','nobody = not anybody, nothing = not anything, nowhere = not anywhere. Never use two negatives together.',`
1|notany|There is nobody here.|There isn't anybody here./There isn't anyone here.
1|notany|I know nothing.|I don't know anything.
1|notany|He ate nothing.|He didn't eat anything.
1|notany|We went nowhere.|We didn't go anywhere.
1|notany|I can see nobody.|I can't see anybody./I can't see anyone.
1|notany|There is nothing in the box.|There isn't anything in the box.
1|no|There isn't anybody at home.|There is nobody at home./There is no one at home./There's nobody at home./There's no one at home.
1|no|I haven't got anything to wear.|I have got nothing to wear./I have nothing to wear.
1|no|She didn't say anything.|She said nothing.
1|no|They didn't go anywhere.|They went nowhere.
2|notany|She told nobody.|She didn't tell anybody./She didn't tell anyone.
2|notany|They have done nothing.|They haven't done anything.
2|notany|I will go nowhere without you.|I won't go anywhere without you.
2|no|I don't want anything.|I want nothing.
2|no|He didn't speak to anybody.|He spoke to nobody./He spoke to no one.
2|no|There isn't anything to eat.|There is nothing to eat./There's nothing to eat.
2|q|Someone is at the door.|Is anyone at the door?/Is anybody at the door?/Is someone at the door?/Is somebody at the door?
3|notany|I heard nothing strange.|I didn't hear anything strange.
3|notany|I have been nowhere this summer.|I haven't been anywhere this summer.
3|no|We haven't found anywhere to park.|We have found nowhere to park./We've found nowhere to park.
3|no|She didn't give me anything.|She gave me nothing.
3|notany|He could find his glasses nowhere.|He couldn't find his glasses anywhere.
3|no|I didn't meet anyone interesting.|I met nobody interesting./I met no one interesting.
3|notany|There was nobody waiting for us.|There wasn't anybody waiting for us./There wasn't anyone waiting for us.
`);

add('n','some in bejahten Sätzen, any in Fragen und Verneinungen. How much + unzählbar, How many + zählbar.','some in positive sentences, any in questions and negatives. How much + uncountable, How many + countable.',`
1|n|I have some money.|I don't have any money./I haven't got any money./I have no money./I have got no money./I haven't any money.
1|n|There is some milk.|There isn't any milk./There is no milk./There's no milk.
1|n|We need some eggs.|We don't need any eggs.
1|n|She has some friends here.|She doesn't have any friends here./She hasn't got any friends here./She has no friends here./She has got no friends here.
1|q|There is some bread.|Is there any bread?/Is there some bread?
1|q|There are some apples in the bag.|Are there any apples in the bag?/Are there some apples in the bag?
1|howm|I have three sisters.|How many sisters do you have?/How many sisters have you got?
1|howm|We need two litres of milk.|How much milk do you need?/How much milk do we need?/How many litres of milk do you need?/How many litres of milk do we need?
1|howm|There are ten students.|How many students are there?
1|howm|The bag costs five francs.|How much does the bag cost?/How much is the bag?/How many francs does the bag cost?
2|n|He bought some new clothes.|He didn't buy any new clothes./He bought no new clothes.
2|n|There were some mistakes.|There weren't any mistakes./There were no mistakes.
2|q|He has some homework.|Does he have any homework?/Has he got any homework?/Does he have some homework?/Has he got some homework?
2|howm|She drinks four cups of tea a day.|How many cups of tea does she drink a day?/How many cups of tea does she drink every day?/How much tea does she drink a day?/How much tea does she drink every day?/How much tea does she drink per day?/How much tea does she drink each day?/How many cups of tea does she drink per day?/How many cups of tea does she drink each day?
2|howm|I spent twenty francs.|How much did you spend?/How much money did you spend?/How many francs did you spend?
2|howm|He has got a lot of time.|How much time has he got?/How much time does he have?
2|howm|They invited fifty people.|How many people did they invite?
3|n|We have seen some interesting places.|We haven't seen any interesting places.
3|q|You took some photos.|Did you take any photos?/Did you take some photos?
3|howm|She needs three days.|How many days does she need?
3|howm|I put two spoons of sugar in my tea.|How much sugar do you put in your tea?/How many spoons of sugar do you put in your tea?
3|n|She gave me some good advice.|She didn't give me any good advice./She gave me no good advice.
3|q|There was some information on the website.|Was there any information on the website?/Was there some information on the website?
3|howm|We have read six books this term.|How many books have you read this term?/How many books have we read this term?
`);

add('rf','by myself / yourself / himself … = allein, ohne Hilfe.','by myself / yourself / himself … = alone, without help.',`
1|self|I did it alone.|I did it by myself.
1|self|She lives alone.|She lives by herself.
1|self|He went there alone.|He went there by himself.
1|self|We cooked dinner without help.|We cooked dinner by ourselves.
1|self|They built the house without help.|They built the house by themselves.
1|self|You can't carry that alone.|You can't carry that by yourself.
1|self|Tom travels alone.|Tom travels by himself.
1|self|Anna walked home alone.|Anna walked home by herself.
1|self|I like being alone.|I like being by myself.
1|self|The boys went camping alone.|The boys went camping by themselves.
2|self|My little sister can dress without help.|My little sister can dress by herself.
2|self|Did you paint your room without help?|Did you paint your room by yourself?
2|self|We want to be alone.|We want to be by ourselves.
2|self|He learned to swim without help.|He learned to swim by himself./He learnt to swim by himself.
2|self|The old man sat alone on the bench.|The old man sat by himself on the bench.
2|self|I can't solve this without help.|I can't solve this by myself.
2|self|Do the children walk to school alone?|Do the children walk to school by themselves?
3|self|Our cat can open the door without help. It is a female cat.|Our cat can open the door by itself./Our cat can open the door by herself.
3|self|The machine starts without anybody doing anything.|The machine starts by itself.
3|self|Mia and I organised the party without help.|Mia and I organised the party by ourselves./Mia and I organized the party by ourselves.
3|self|You and your brother must tidy up without help.|You and your brother must tidy up by yourselves.
3|self|My grandmother still does her shopping alone.|My grandmother still does her shopping by herself.
3|self|He did the project without help.|He did the project by himself.
3|self|The door closed and nobody touched it.|The door closed by itself.
`);

add('ad','Adjektiv beschreibt ein Nomen, Adverb ein Verb. Meist Adjektiv + -ly, aber good → well, fast → fast, hard → hard.','An adjective describes a noun, an adverb a verb. Usually adjective + -ly, but good → well, fast → fast, hard → hard.',`
1|adv|She is a careful driver.|She drives carefully.
1|adv|He is a slow runner.|He runs slowly.
1|adv|They are quiet workers.|They work quietly.
1|adv|He is a good singer.|He sings well.
1|adv|She is a beautiful dancer.|She dances beautifully.
1|adv|You are a fast swimmer.|You swim fast./You swim quickly.
1|adv|He is a bad cook.|He cooks badly.
1|adj|She speaks clearly.|She is a clear speaker./She's a clear speaker.
1|adj|He drives dangerously.|He is a dangerous driver./He's a dangerous driver.
1|adj|They play well.|They are good players./They're good players.
2|adv|She is a hard worker.|She works hard.
2|adv|He is a heavy sleeper.|He sleeps heavily./He sleeps deeply.
2|adv|My dad is an early riser.|My dad rises early./My dad gets up early.
2|adv|Tom is a happy player.|Tom plays happily.
2|adj|He swims fast.|He is a fast swimmer./He is a quick swimmer.
2|adj|She learns quickly.|She is a quick learner./She's a quick learner./She is a fast learner.
2|adj|Anna writes badly.|Anna is a bad writer./Anna's a bad writer.
3|adv|There was a sudden change in the weather. (The weather changed …)|The weather changed suddenly.
3|adv|He gave an angry answer. (He answered …)|He answered angrily.
3|adv|She had a polite way of asking. (She asked …)|She asked politely.
3|adv|They had an easy win. (They won …)|They won easily.
3|adj|He paints terribly.|He is a terrible painter./He's a terrible painter.
3|adv|There was heavy rain. (It rained …)|It rained heavily.
3|adv|He is a nervous speaker. (He speaks …)|He speaks nervously.
`);

add('pa','-ed beschreibt, wie sich jemand fühlt, -ing beschreibt, was dieses Gefühl auslöst.','-ed describes how someone feels, -ing describes what causes the feeling.',`
1|ed|The film is boring for me.|I am bored by the film./I am bored with the film./I am bored of the film.
1|ed|The game is exciting for him.|He is excited about the game./He is excited by the game./He's excited about the game.
1|ing|I am interested in this book.|This book is interesting.
1|ing|She is bored by the lesson.|The lesson is boring.
1|ing|We are excited about the trip.|The trip is exciting.
1|ing|He is surprised by the news.|The news is surprising.
1|ing|They are tired after the walk.|The walk is tiring./The walk was tiring.
1|ing|I am confused by the map.|The map is confusing.
1|ing|She is frightened of the story.|The story is frightening.
1|ing|He is annoyed by the noise.|The noise is annoying.
2|ed|The news was surprising to us.|We were surprised by the news./We were surprised at the news.
2|ed|The journey was tiring for them.|They were tired after the journey./They were tired by the journey./They were tired from the journey.
2|ed|History is interesting to me.|I am interested in history./I'm interested in history.
2|ed|The instructions were confusing to her.|She was confused by the instructions./She was confused about the instructions.
2|ed|The result was disappointing for the team.|The team was disappointed by the result./The team was disappointed with the result./The team were disappointed by the result./The team were disappointed with the result./The team was disappointed about the result./The team were disappointed about the result./The team was disappointed at the result./The team were disappointed at the result.
2|ed|Spiders are frightening to him.|He is frightened of spiders./He's frightened of spiders./He is frightened by spiders.
2|ing|We were shocked by the accident.|The accident was shocking.
3|ed|His behaviour was embarrassing to me.|I was embarrassed by his behaviour./I was embarrassed by his behavior./I was embarrassed about his behaviour.
3|ed|The long wait was annoying for the passengers.|The passengers were annoyed by the long wait./The passengers were annoyed about the long wait./The passengers were annoyed at the long wait.
3|ed|The view was amazing to us.|We were amazed by the view./We were amazed at the view.
3|ing|She was relaxed after her holiday.|Her holiday was relaxing.
3|ing|I am fascinated by space.|Space is fascinating.
3|ed|The exam results were worrying for his parents.|His parents were worried about the exam results./His parents were worried by the exam results.
3|ing|He was exhausted after the match.|The match was exhausting.
`);
})();
