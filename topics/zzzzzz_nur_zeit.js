/* Nur die gewählte Zeit (10. Dez. 2026): Sätze, deren Lösung in einer anderen Zeit steht, werden markiert.
   b.need = diese zweite Zeit. Filter: needOk() in js/core.js. */
(()=>{
 const T=id=>TOPICS.find(t=>t.id===id);
 const WAS=/^(was|were|wasn't|weren't)\b/i;
 const test={
  zbe:(a)=>WAS.test(a)&&'zpas',
  zpc:(a)=>['think','smells',"don't know","doesn't want",'Do','does'].includes(a)&&'zps',
  zpast:(a)=>['went','fell','called','rang','saw',"didn't see",'happened','did'].includes(a)&&'zpas',
  zpf:(a,s)=>!/\b(have|has|haven't|hasn't)\b|'ve\b/i.test(s+' '+a)&&'zpas',
  zfut:(a,s)=>/\b(if|when|as soon as|before|until|unless)\b/i.test(s)&&/\bwill\b|\bwon't\b|^Call me/.test(s)&&!/will|'ll|won't|going|shall|should|can|might|ing\b|^meet$/i.test(a)&&'zps'
 };
 const clean=s=>s.replace(/\s*\[[^\]]*\]\s*$/,'');
 const mark=(b,id)=>{const n=test[id]&&test[id](b.ok[0],clean(b.s));if(n)b.need=n;return n};
 Object.keys(test).forEach(id=>{const t=T(id);if(t)t.data.bank.forEach(b=>mark(b,id))});
 const z=T('ztt'),order=['zbe','zps','zpc','zpas','zpast','zpf','zfut'];
 if(z){
  z.data.bank.forEach(b=>{const n=mark(b,b.sub);
   /* Hinweis in Klammern nennt beide Zeiten, damit er nicht in die Irre führt */
   if(n){const two=[b.sub,n].sort((x,y)=>order.indexOf(x)-order.indexOf(y)).map(i=>T(i).name()).join(' / ');b.s=clean(b.s)+'  ['+two+']'}});
  order.forEach(id=>{const t=T(id);if(t)t.data.err.forEach(e=>{e[3]=id})});
 }
 /* «be» in der Gegenwart: Umformen und Zuordnen ohne was / were; Present simple ohne Wechsel ins Past */
 const redo=(id,k,bad)=>{const t=T(id),g=t&&t.gen&&t.gen[k];if(!g)return;t.gen[k]=(...x)=>{let it;for(let i=0;i<200;i++){it=g(...x);if(!it||!bad(it))break}return it}};
 const past=it=>/Past Simple/i.test(it.instr||'');
 /* nur Aufgabe und Lösung prüfen, nicht die Erklärung */
 redo('zbe','rewrite',it=>past(it)||/\b(was|were|wasn't|weren't)\b/i.test(JSON.stringify(Object.assign({},it,{why:''}))));
 redo('zbe','match',it=>it.left.some(x=>/\b(was|were)\b/i.test(x)));
 redo('zps','rewrite',past);
})();
