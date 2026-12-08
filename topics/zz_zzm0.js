/* Zusätzliche Übungssätze (Dez. 2026). Kompakte Schreibweise, eine Zeile pro Satz:
   Niveau[:Unterthema]|Satz mit {richtig/auch richtig}|falsch/falsch|(Hinweis)
   Muss vor zzz_tensetrainer.js geladen werden. */
function MEHR_PARSE(text){
 return text.split('\n').map(x=>x.trim()).filter(Boolean).map(line=>{
  const [head,s,bad,h]=line.split('|'),[lv,sb]=head.split(':'),m=s.match(/\{([^}]*)\}/);
  return {s:s.replace(m[0],'___').replace(/ +([.,!?])/g,'$1'),ok:m[1].split('/'),bad:bad.split('/'),lv:+lv,sub:sb||'',h:h||'',w:''};
 });
}
function MEHR(id,text){
 const t=TOPICS.find(x=>x.id===id);if(!t||!t.data||!t.data.bank)return;
 const bank=t.data.bank,key=b=>b.s.replace('___',b.ok[0]).toLowerCase().replace(/\s+/g,' ').trim();
 const have=new Set(bank.map(key));
 MEHR_PARSE(text).forEach(b=>{
  if(have.has(key(b)))return;have.add(key(b));
  const same=bank.find(x=>x.sub===b.sub&&x.w);if(same)b.w=same.w;
  bank.push(b);
 });
}
