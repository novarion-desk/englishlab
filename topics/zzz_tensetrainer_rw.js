/* Tense Trainer: «Umformen» in zwei Arten (Dez. 2026).
   rwform  = Satzform ändern (bejaht, verneint, Frage), Zeit bleibt.
   rwtense = Zeit ändern, Satzform bleibt. Ausgangs- und Zielzeit nur aus den gewählten Zeiten.
   Die Sätze werden aus Bausteinen gebildet, ohne Zeitwörter, damit sie in jeder Zeit passen. */
(()=>{
 const t=TOPICS.find(x=>x.id==='ztt');if(!t)return;
 /* Grundform, he/she, Past, 3. Form, -ing, Rest */
 const V=`play,plays,played,played,playing,football
play,plays,played,played,playing,the piano
watch,watches,watched,watched,watching,TV
choose,chooses,chose,chosen,choosing,a present
write,writes,wrote,written,writing,an email
cook,cooks,cooked,cooked,cooking,dinner
do,does,did,done,doing,the shopping
make,makes,made,made,making,a cake
clean,cleans,cleaned,cleaned,cleaning,the kitchen
wash,washes,washed,washed,washing,the car
ride,rides,rode,ridden,riding,a bike
swim,swims,swam,swum,swimming,in the lake
eat,eats,ate,eaten,eating,an apple
drink,drinks,drank,drunk,drinking,tea
buy,buys,bought,bought,buying,bread
visit,visits,visited,visited,visiting,Grandma
work,works,worked,worked,working,in the garden
learn,learns,learned,learned,learning,French
study,studies,studied,studied,studying,history
run,runs,ran,run,running,in the park
sing,sings,sang,sung,singing,a song
dance,dances,danced,danced,dancing,at the party
paint,paints,painted,painted,painting,the fence
repair,repairs,repaired,repaired,repairing,the bike
feed,feeds,fed,fed,feeding,the dog
open,opens,opened,opened,opening,the window
close,closes,closed,closed,closing,the door
take,takes,took,taken,taking,photos
send,sends,sent,sent,sending,a message
wear,wears,wore,worn,wearing,a jacket
build,builds,built,built,building,a snowman
bake,bakes,baked,baked,baking,bread
carry,carries,carried,carried,carrying,the bags
meet,meets,met,met,meeting,friends
tidy,tidies,tidied,tidied,tidying,the garage
wait,waits,waited,waited,waiting,for the bus
listen,listens,listened,listened,listening,to music
draw,draws,drew,drawn,drawing,a picture
sell,sells,sold,sold,selling,old books
sleep,sleeps,slept,slept,sleeping,on the sofa
sit,sits,sat,sat,sitting,in the front row
speak,speaks,spoke,spoken,speaking,English
drive,drives,drove,driven,driving,to the city
fly,flies,flew,flown,flying,to London
get,gets,got,got,getting,up early`.split('\n').map(l=>l.split(','));
 const BE=['at home','at school','in the garden','in London','very tired','happy','late','hungry','busy','ready','nervous','outside','in the kitchen','very quiet'];
 /* Subjekt, Subjekt mitten im Satz, Einzahl */
 const SU=[['He','he',1],['She','she',1],['Tom','Tom',1],['Anna','Anna',1],['My brother','my brother',1],['They','they',0],['We','we',0],['My parents','my parents',0],['The children','the children',0],['Ben and Lisa','Ben and Lisa',0]];
 const TN={pres:'Present simple',presc:'Present continuous',past:'Past simple',pastc:'Past continuous',perf:'Present perfect',fut:'Future (will / going to)'};
 const ID={zbe:'pres',zps:'pres',zpc:'presc',zpas:'past',zpast:'pastc',zpf:'perf',zfut:'fut'};
 const WHY={
  pres:['Present simple: Grundform (he / she / it mit -s). Verneinung und Frage mit do / does.','Present simple: base form (he / she / it + -s). Negatives and questions with do / does.'],
  presc:['Present continuous: am / is / are + Verb mit -ing.','Present continuous: am / is / are + verb-ing.'],
  past:['Past simple: 2. Form. Verneinung und Frage mit did + Grundform.','Past simple: past form. Negatives and questions with did + base form.'],
  pastc:['Past continuous: was / were + Verb mit -ing.','Past continuous: was / were + verb-ing.'],
  perf:['Present perfect: have / has + 3. Form.','Present perfect: have / has + past participle.'],
  fut:['Future: will + Grundform oder am / is / are going to + Grundform.','Future: will + base form or am / is / are going to + base form.']};
 const beWhy=['be: am / is / are, was / were, have / has been, will be. Frage durch Umstellen, Verneinung mit not.','be: am / is / are, was / were, have / has been, will be. Questions by swapping, negatives with not.'];
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 /* Hilfsverb + Rest zu bejaht (a), verneint (n) oder Frage (q); NOT = Kurzform der Verneinung */
 const NOT={am:'am not',is:"isn't",are:"aren't",was:"wasn't",were:"weren't",has:"hasn't",have:"haven't",will:"won't",do:"don't",does:"doesn't",did:"didn't"};
 const aux=(S,a,rest,f)=>f==='a'?S[0]+' '+a+' '+rest+'.':f==='n'?S[0]+' '+NOT[a]+' '+rest+'.':cap(a)+' '+S[1]+' '+rest+'?';
 /* alle richtigen Sätze für Zeit tn und Satzform f; bei Future: [will, going to] */
 function sent(x,tn,f){
  const S=x.s,one=S[2],be=one?'is':'are',was=one?'was':'were',has=one?'has':'have';
  if(x.be!==undefined){
   const c=x.be;
   if(tn==='pres')return [aux(S,be,c,f)];
   if(tn==='past')return [aux(S,was,c,f)];
   if(tn==='perf')return [aux(S,has,'been '+c,f)];
   if(tn==='fut')return [aux(S,'will','be '+c,f),aux(S,be,'going to be '+c,f)];
   return null;
  }
  const [b,s3,p,pp,ing,r]=x.v;
  if(tn==='pres')return [f==='a'?S[0]+' '+(one?s3:b)+' '+r+'.':aux(S,one?'does':'do',b+' '+r,f)];
  if(tn==='past')return [f==='a'?S[0]+' '+p+' '+r+'.':aux(S,'did',b+' '+r,f)];
  if(tn==='presc')return [aux(S,be,ing+' '+r,f)];
  if(tn==='pastc')return [aux(S,was,ing+' '+r,f)];
  if(tn==='perf')return [aux(S,has,pp+' '+r,f)];
  return [aux(S,'will',b+' '+r,f),aux(S,be,'going to '+b+' '+r,f)];
 }
 const BT=['pres','past','perf','fut'];
 /* gewählte Zeiten: für Tätigkeitsverben und für be getrennt */
 function avail(){
  const sel=sub('ztt'),ids=sel.length?sel:Object.keys(ID);
  const act=[...new Set(ids.filter(i=>i!=='zbe').map(i=>ID[i]))];
  const be=ids.includes('zbe')?BT.filter(k=>k==='pres'||act.includes(k)):[];
  return {act,be,ids};
 }
 /* Kann man mit dieser Auswahl die Zeit wechseln (allenfalls in die Zielzeit)? */
 function tensePairs(target){
  const {act,be}=avail(),out=[];
  [[0,act],[1,be]].forEach(([isBe,list])=>{if(list.length<2)return;list.forEach(to=>{
   if(target&&(to!==ID[target]||(target==='zbe'&&!isBe)||(target==='zps'&&isBe)))return;
   list.forEach(from=>{if(from!==to)out.push([isBe,from,to])})})});
  return out;
 }
 const make=isBe=>isBe?{s:rnd(SU),be:rnd(BE)}:{s:rnd(SU),v:rnd(V)};
 const FN={a:['bejahten Satz','affirmative sentence'],n:['verneinten Satz','negative sentence'],q:['Frage','question']};
 t.gen.rwform=target=>{
  const {act,be,ids}=avail();let list=[];
  act.forEach(k=>list.push([0,k]));be.forEach(k=>{if(k==='pres'||ids.includes('zbe'))list.push([1,k])});
  if(target){const k=ID[target];list=list.filter(([b,x])=>x===k&&(target==='zbe'?b:target==='zps'?!b:true))}
  if(!list.length)return null;
  const [isBe,tn]=rnd(list),x=make(isBe),from=rnd(['a','n','q']),to=rnd(['a','n','q'].filter(f=>f!==from));
  const v=tn==='fut'?rnd([0,1]):0;
  const instr=to==='q'?L('Mache daraus eine Frage.','Make it a question.'):to==='n'?L('Verneine den Satz.','Make the sentence negative.'):L('Mache daraus einen bejahten Satz.','Make it an affirmative sentence.');
  return mkText(sent(x,tn,from)[v],instr,[sent(x,tn,to)[v]],(isBe?beWhy:WHY[tn])[LANG==='de'?0:1]);
 };
 t.gen.rwtense=target=>{
  const pairs=tensePairs(target);
  if(!pairs.length)return target?null:t.gen.rwform();
  /* erst die Zielzeit, dann die Ausgangszeit wählen, damit alle gleich oft vorkommen */
  const to=rnd([...new Set(pairs.map(p=>p[2]))]),p=rnd(pairs.filter(p=>p[2]===to)),[isBe,from]=p;
  const x=make(isBe),f=rnd(['a','a','n','q']),a=sent(x,from,f),ans=sent(x,to,f);
  const instr=L('Schreibe den Satz im '+TN[to]+'.','Write the sentence in the '+TN[to]+'.')+(f==='q'?L(' Es bleibt eine Frage.',' It stays a question.'):f==='n'?L(' Er bleibt verneint.',' It stays negative.'):'');
  return mkText(rnd(a),instr,ans,(isBe?beWhy:WHY[to])[LANG==='de'?0:1]);
 };
 t.canTense=()=>tensePairs().length>0;
 const old=t.types;
 t.types=()=>old().concat([
  {k:'rwform',icon:'🔄',label:L('Umformen: Satzform (bejaht, verneint, Frage)','Rewrite: sentence form (affirmative, negative, question)'),desc:L('die Zeit bleibt gleich','the tense stays the same')},
  {k:'rwtense',icon:'⏳',label:L('Umformen: Zeit','Rewrite: tense'),desc:L('in eine andere gewählte Zeit setzen','change into another chosen tense')}]);
})();
