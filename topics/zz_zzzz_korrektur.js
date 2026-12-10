/* Korrekturen Zeitformen (10. Dez. 2026): Als «falsch» geführte Varianten, die richtiges Englisch waren.
   Muss vor dem Tense Trainer geladen werden. Zeile: Thema|Satz|richtig oder leer|falsch/falsch|neuer Satz oder leer */
(()=>{
 const F=`zpast|I ___ TV at eight.||was watch/were watching
zpast|They ___ football at five.||was playing/were play
zpast|She ___ a book.||were reading/was read
zpast|We ___ dinner.||was having/were have
zpast|It ___ at noon.||were raining/was rain
zpast|He ___ in the garden.||were working/was work
zpast|When he called, I ___.||was cook/were cooking
zpast|She ___ a shower when the phone rang.||was takeing/were taking
zpast|I ___ to school when I saw an accident.||was walk/were walking
zpast|While we ___, it started to rain.||was playing/were play
zpast|He broke his arm while he ___.||was ski/were skiing
zpast|The phone rang while she ___.||was sleep/were sleeping
zpc|She ___ to music.||is listen/are listening
zpc|We ___ lunch.||are eat/is eating
zpc|He ___ a book.||is read/are reading
zpc|I ___ for the bus.||am wait/is waiting
zpc|You ___ too fast.||are talk/is talking
zpc|He ___ a photo.||is takeing/is take
zpc|She ___ a letter.||is writeing/is write
zpc|They ___ on the sofa.||are siting/is sitting
zpc|The dog ___ in the park.||is runing/are running
zpc|She ___ to Spain next week.||is fly/are flying
zpc|I ___ at my aunt's this week.||am stay/is staying
zpc|He ___ a lot of mistakes at the moment.||is makeing/are making
zpc|The sun ___.||is shineing/is shine
zpf|How long ___ English?||do you learn/are you learned
zpf|Mozart ___ many songs.||has written/writed
zpf|She ___ her key. She still can't find it.||has lose/have lost
zpf|She ___ her phone. She can't call you.||has lose/lose
zpf|It is only seven and he has ___ gone to bed.||yet/ago
zpas|I ___ at home.||were/be
zpas|He ___ at the door.||knockt/knocking
zpas|The plane ___ at six.||landing/landet
zpas|She ___ the car in front of the house.||parkt/parking
zpas|She ___ her homework.|studied|studyed/studys|She ___ for the test.
zpas|___ you see the match?||Were/Was
zpas|___ they win the game?||Were/Was
zps|Tom never ___ late.|is never|never be/does never be|Tom ___ late.
zps|She ___ meat.|doesn't eat/does not eat|is not eat/do not eat
zfut|We ___ to Rome on Friday. The tickets are booked.||are fly/is flying
zfut|I ___ Anna at five. We have arranged it.||am meet/is meeting
zfut|They ___ a party next Saturday. The invitations are sent.||are have/is having
zfut|We ___ our new flat next month. It is all organised.||are move into/moving into
zpp|Tom ___ been ill since Monday.||have/was`;
 const n=s=>s.replace(/\s+([.,!?;:])/g,'$1').replace(/\s+/g,' ').trim();
 F.split('\n').forEach(l=>{
  const [id,s,ok,bad,neu]=l.split('|');if(!bad)return;
  const t=TOPICS.find(x=>x.id===id);if(!t||!t.data)return;
  t.data.bank.forEach(b=>{
   if(n(b.s)!==s)return;
   /* nur die Zeile mit (not) für «She ___ meat.» anfassen */
   if(id==='zps'&&s==='She ___ meat.'&&!b.ok.includes("doesn't not eat"))return;
   b.bad=bad.split('/');if(ok)b.ok=ok.split('/');if(neu){b.s=neu;if(neu==='Tom ___ late.')b.h='(be) + never'}
  });
 });
 const e=TOPICS.find(x=>x.id==='zbe'),p=TOPICS.find(x=>x.id==='zpast');
 const swap=(t,from,to)=>t&&t.data.err.forEach(x=>{const i=x[1].indexOf(from);if(i>=0)x[1][i]=to});
 swap(e,'You are tired?','Is you tired?');swap(e,'She is your friend?','Is she you friend?');
 swap(p,'While I cooked, he was calling.','While I were cooking, he called.');
})();
