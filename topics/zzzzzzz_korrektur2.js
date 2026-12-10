/* Korrekturen nach dem Gegenlesen der Grammatikthemen (10. Dez. 2026).
   Lückensätze, bei denen eine «falsche» Auswahl auch richtig war, und weitere richtige Lösungen beim Umformen.
   Zeile: Thema|Satz|richtig oder leer|falsch/falsch|neuer Satz oder leer */
(()=>{
 const F=`g|She called me ___ about the party.||for ask/for asking|
g|Tom saved money ___ a new bike.||for buy/to buying|
g|He is saving money ___ a new phone.||for get/to getting|
g|She switched on the TV ___ the news.||for watch/to watching|
g|She is saving money ___ a laptop.||for buy/to buying|
g|They came here ___ English.||for learn/to learning|
k|___ it rains, we will have a picnic.||when/because|I love picnics. We will have one tomorrow ___ it rains.
c2|Suppose you ___ invisible, where would you go?||becomes/would become|
pv|English ___ spoken in many countries.||are/be|
pv|These cars ___ made in Germany.||is/be|
pv|The room ___ cleaned every day.||are/be|
pv|Cheese ___ made from milk.||are/be|
pv|Many books ___ sold in this shop.||is/be|
pv|Rice ___ grown in Asia.||are/be|
pv|Football ___ played all over the world.||are/be|
pv|The windows ___ cleaned every week.||is/be|
pv|The museum ___ visited by thousands of people every year.||are/be|
pv|Our English homework ___ checked by the teacher.||are/be|
pv|The thieves ___ caught by the police.||was/be|
pv|The cake ___ eaten by the children.||were/be|
pv|We ___ invited to the party.||was/be|
pv|The bridge ___ built by Roman soldiers.||were/be|
pv|Two men ___ arrested after the robbery.||was/be|
sn|She has a bike. – So ___ her brother.|does/has|do/is|
sn|I have a dog. – So ___ I.|do/have|am/is|
sh|It's raining and I'm wet. I ___ taken an umbrella.||should/should had|
sh|The test was easy. You ___ have worried so much.||shouldn't had/needn't had|
sh|You ___ have said that. It was unkind.||shouldn't had/mustn't to|
sh|You ___ have bought that car. It was too expensive.||shouldn't had/mustn't to|
wp|I can smell something ___.||to burn/burns|
wp|Can you smell the onions ___?||to fry/fries|
us|I ___ to play with dolls when I was little.||use/using|
us|We ___ to live in Bern, but now we live in Zurich.||use/using|
us|She ___ to have long hair.||use/using|
us|My grandfather ___ to tell us stories every evening.||use/using|
us|There ___ to be a cinema here, but it closed.||use/using|
us|I ___ to be afraid of the dark, but now I'm not.||use/using|
us|Children ___ to play outside more.||use/using|
us|My dad ___ to go fishing every Sunday.||use/using|
us|People ___ to write letters. Now they write emails.||use/using|
wl|I'd ___ a glass of water, please.||liked/would|
wl|What would you ___ to drink?||liked/likes|
lw|I like pizza. I like pasta, ___.||either/neither|
lw|She speaks English. She ___ speaks French.||either/neither|
lw|She watched TV ___ she had finished her homework.||until/during|
o|Look at the cat! ___ eating its food.||Its/It|
ob|My aunt left her piano ___ me in her will.||of/at|
n|I need ___ to write with.||anything/any of|
n|I have ___ to tell you.||anything/any of|
rf|One of the girls hurt ___ during training.||themselves/hers|
ad|Have you seen him ___?||latest/latly|
p|He moved to Bern two years ___.||for/since|
p|Don't use your phone ___ the lesson.||while/at|
p|I'll wait ___ five o'clock.||since/by|
p|She walked ___ the room and sat down.||on/at|
p|I arrived ___ Zurich at noon.||to/on|
p|He arrived ___ the station late.||to/on|
p|I'm worried ___ the test.||of/at|`;
 const n=s=>s.replace(/\s+([.,!?;:])/g,'$1').replace(/\s+/g,' ').trim();
 const topic=id=>TOPICS.find(x=>x.id===id);
 for(const line of F.split('\n')){
  const [id,s,ok,bad,neu]=line.split('|'),t=topic(id);
  if(t&&t.data&&t.data.bank)for(const b of t.data.bank)if(n(b.s)===s){b.bad=bad.split('/');if(ok)b.ok=ok.split('/');if(neu)b.s=neu}
 }
 /* «Falsche» Sätze in den Fehler-Aufgaben, die richtiges Englisch waren */
 const swap=(id,from,to)=>{const t=topic(id);for(const e of (t&&t.data&&t.data.err)||[]){const i=e[1].indexOf(from);if(i>=0)e[1][i]=to}};
 swap('ir','They said they would come tomorrow.','They said they would came the next day.');
 swap('ip','Is there someone here?','Are there anyone here?');
 /* Weitere richtige Lösungen beim Umformen */
 const more=(id,src,list)=>{const d=window.UMFORMEN_DATA&&window.UMFORMEN_DATA[id];if(d)for(const b of d.b)if(b[0]===src)for(const a of list)if(!b[2].includes(a))b[2].push(a)};
 more('ia','Dad said to us: “Please don\'t make noise.”',['Dad asked us not to make any noise.','Dad told us not to make noise.','Dad told us not to make any noise.']);
 more('ia','Mum said to Tom: “Don\'t be late.”',['Mum asked Tom not to be late.']);
 more('ia','The guard said to the visitors: “Don\'t touch the machine!”',['The guard asked the visitors not to touch the machine.']);
 more('ia','The teacher said to the class: “Open your books.”',['The teacher asked the class to open their books.']);
 more('ir','They said: “We don\'t like fish.”',['They said that they did not like fish.']);
 more('ad','He swims fast.',['He\'s a fast swimmer.','He\'s a quick swimmer.']);
})();
