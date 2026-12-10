/* ===== Test-Werkstatt (nur Lehrpersonen): Blöcke zu einem Ablauf zusammenstellen, beamen, drucken. Speichern: js/flowsync.js ===== */
const FL={mix:50,de:true,unit:'',tid:'zpf',lvl:'A',counts:{},countsFor:'',per:(()=>{try{return +localStorage.getItem('el-flper')===5?5:1}catch(e){return 1}})(),flows:null,cur:null,editing:null,open:new Set(),lib:false,slides:[],si:0,shown:false};
const FL_KEY='el-flows';
const flT=id=>TOPICS.find(t=>t.id===id&&hasEx(t));
const flNew=()=>({id:'f'+Date.now(),title:'',blocks:[]});
function flSave(){fsyncSave()}
function flLoad(){
 if(!FL.flows){
  FL.flows=fsyncRead().filter(f=>f.blocks.every(b=>flT(b.tid)));if(!FL.flows.length)FL.flows=[flNew()];FL.cur=FL.flows[0];
 }
 fsyncStart();
}
/* Verbformen: Anteil und Deutsch-Anzeige gehören zum Block */
function flVf(b,fn){const m=VF.mix,d=VF.de;VF.mix=b.mix;VF.de=b.de;try{return fn()}finally{VF.mix=m;VF.de=d}}
function flWith(tid,lvl,fn){const t0=topic,l0=S.lvl;topic=flT(tid);S.lvl=lvl;try{return fn(topic)}finally{topic=t0;S.lvl=l0}}
/* Tense Trainer: Zeiten wählbar */
const flTenses=()=>flT('ztt').subs();
const flTypes=(tid,lvl)=>flWith(tid,lvl,t=>t.types().filter(x=>!x.A||lvl==='A'));
/* Umformen: Zeit geht nur, wenn die Auswahl mindestens zwei passende Zeiten hat */
const flCanTense=list=>{const st=ST.ztt,s0=st.subs;st.subs=list;try{return flT('ztt').canTense()}finally{st.subs=s0}};
const flRwType=k=>k==='rwform'||k==='rwtense';
/* eine Aufgabe zu einer bestimmten Zeit; Fehlersuche kommt direkt aus dem Zeit-Thema.
   Beim Umformen ist die Zeit das Ziel, Ausgangszeiten sind alle gewählten. */
function flTense(b,k,used,tense){
 const own=k==='errors'||k==='rewrite',rw=flRwType(k),st=ST.ztt,s0=st.subs,sel=b.tenses||flTenses().map(x=>x.k);st.subs=rw?sel:[tense];st.sel=sel;
 try{return flWith(own?tense:'ztt',b.lvl,t=>{
  for(let i=0;i<150;i++){
   const it=t.gen[k](rw?tense:undefined);if(!it)return null;
   const id=seenId(it);if(used.has(id))continue;used.add(id);it.kind=k;it.tense=tense;
   if(it.type==='fill'&&!it.instr)it.instr=t.fillInstr();
   return it;
  }
  return null;
 })}finally{st.subs=s0;delete st.sel}
}
/* die gewählte Zeit, die im Block am seltensten vorkommt (bei Gleichstand zufällig) */
function flNextTense(b,k,items,skip){
 const ok=b.tenses.filter(id=>!skip.has(id));
 const n=id=>items.filter(x=>x.tense===id).length,kn=id=>items.filter(x=>x.tense===id&&x.kind===k).length;
 return shuffle(ok.slice()).sort((x,y)=>n(x)-n(y)||kn(x)-kn(y))[0];
}
function flItem(b,k,used,old){
 if(b.tid==='ztt'&&old&&old.tense)return flTense(b,k,used,old.tense);
 if(b.tid==='ztt'){b.tenses=b.tenses||flTenses().map(x=>x.k);const t=flNextTense(b,k,b.items,new Set());return t?flTense(b,k,used,t):null}
 if(b.tid==='zvf')return flVf(b,()=>{const u=new Set(b.items.map(x=>x.v));return vfItem(vfPick(!!old.irr,u),k)});
 return flWith(b.tid,b.lvl,t=>{
  for(let i=0;i<150;i++){
   const it=t.gen[k](),id=seenId(it);if(used.has(id))continue;used.add(id);it.kind=k;
   if(it.type==='fill'&&!it.instr)it.instr=t.fillInstr?t.fillInstr():L('Setze das passende Wort ein.','Fill in the correct word.');
   return it;
  }
  return null;
 });
}
/* Aufgaben nach gewählter Anzahl je Fragetyp, nach Typ geordnet; vorhandene Sätze bleiben */
function flFill(b,counts){
 const old={};b.forms.forEach(k=>old[k]=b.items.filter(x=>x.kind===k).slice(0,counts[k]));
 const kept=b.forms.flatMap(k=>old[k]);
 if(b.tid==='zvf')return flVf(b,()=>{
  const need=b.forms.reduce((a,k)=>a+counts[k]-old[k].length,0),total=need+kept.length;
  const irr=Math.max(0,Math.min(need,Math.round(total*VF.mix/100)-kept.filter(x=>x.irr).length));
  const flags=shuffle(Array.from({length:need},(_,i)=>i<irr)),used=new Set(kept.map(x=>x.v));
  b.items=b.forms.flatMap(k=>old[k].concat(Array.from({length:counts[k]-old[k].length},()=>vfItem(vfPick(flags.pop(),used),k))));
 });
 const used=new Set(kept.map(seenId));
 if(b.tid==='ztt'){
  const all=kept.slice(),by={};b.forms.forEach(k=>by[k]=old[k]);
  /* Zeit umformen zuerst verteilen, weil es nicht jede Zeit gibt */
  [...b.forms].sort((x,y)=>(y==='rwtense')-(x==='rwtense')).forEach(k=>{const skip=new Set();while(by[k].length<counts[k]){const t=flNextTense(b,k,all,skip);if(!t)break;const it=flTense(b,k,used,t);if(!it){skip.add(t);continue}by[k].push(it);all.push(it)}});
  b.items=b.forms.flatMap(k=>by[k]);return;
 }
 b.items=b.forms.flatMap(k=>{const a=old[k];while(a.length<counts[k]){const it=flItem(b,k,used);if(!it)break;a.push(it)}return a});
}
const flCounts=b=>b.forms.reduce((o,k)=>(o[k]=b.items.filter(x=>x.kind===k).length,o),{});
const flIntro=b=>b.intro??(b.tid!=='ztt');
const flLabel=(b,i)=>flIntro(b)?flT(b.tid).name():L('Teil ','Part ')+(i+1);
/* Ohne Titelfolie soll der Auftrag die Zeit nicht verraten */
function flNeutral(b,it){
 if(flIntro(b))return it;
 let instr=String(it.instr||'').replace(/\s*\[[^\]]*\]\s*$/,'');
 if(it.type==='fill'&&/present|past|future|perfect|continuous|simple|zukunft/i.test(instr))instr=L('Setze die richtige Form ein.','Fill in the correct form.');
 return {...it,instr};
}

/* Bibliothek: alle gespeicherten Abläufe, neueste zuerst */
const flTime=f=>f.u>1?f.u:+String(f.id).slice(1)||0;
const flDate=f=>{const d=new Date(flTime(f));return d.getDate()+'.'+(d.getMonth()+1)+'.'};
const flName=f=>{
 if(f.title)return f.title;
 const n=[...new Set(f.blocks.map(b=>flT(b.tid).name()))];
 return n.length?n.slice(0,2).join(' + ')+(n.length>2?' …':'')+', '+flDate(f):L('Neuer Ablauf','New sequence');
};
const flSaved=()=>FL.flows.filter(x=>x.blocks.length||x.title).sort((a,b)=>flTime(b)-flTime(a));
function flLibHtml(){
 const list=flSaved();
 return `<h2>📚 ${L('Bibliothek','Library')} · ${list.length}</h2>
  <div class="fl-row"><button class="fl-mini" data-lib="0">‹ ${L('Zurück zum Ablauf','Back to the sequence')}</button><button class="fl-mini" id="flNewBtn">＋ ${L('Neuer Ablauf','New sequence')}</button></div>
  ${list.map(x=>{const n=x.blocks.reduce((a,b)=>a+b.items.length,0);return `<div class="fl-blk ${x===FL.cur?'ed':''}">
   <div class="fl-bt" data-open="${x.id}"><b>${esc(flName(x))}</b><small>${n} ${L('Aufgaben','tasks')} · ${flDate(x)}</small></div>
   <div class="fl-row fl-end"><button class="fl-mini" data-open="${x.id}">${L('Öffnen','Open')}</button><button class="fl-mini" data-play="${x.id}" ${n?'':'disabled'}>▶️ ${L('Beamen','Project')}</button><button class="fl-mini" data-copy="${x.id}">${L('Kopieren','Copy')}</button><button class="fl-mini" data-del="${x.id}">🗑</button></div></div>`}).join('')||`<div class="fl-empty">${L('Noch nichts gespeichert.','Nothing saved yet.')}</div>`}`;
}
function flOpen(x){FL.cur=x;FL.lib=false;FL.editing=null;FL.open.clear()}
function flFresh(){
 let x=FL.flows.find(f=>!f.blocks.length&&!f.title);
 if(!x){x=flNew();FL.flows.push(x)}
 flOpen(x);
}
function flTopicList(){
 if(FL.unit==='')return TOPICS.filter(hasEx);
 return [...new Set(UNITS[FL.unit].t)].map(flT).filter(Boolean);
}
function renderFlows(){
 if(!teacher())return renderHome();
 screen='flows';flLoad();topic=null;testMode=false;setHeader();
 const f=FL.cur,list=flTopicList();
 /* früheres «Umformen» im Tense Trainer heisst jetzt «Umformen: Satzform» */
 f.blocks.forEach(b=>{if(b.tid==='ztt'&&b.forms.includes('rewrite')){b.forms=b.forms.map(k=>k==='rewrite'?'rwform':k);b.items.forEach(x=>{if(x.kind==='rewrite')x.kind='rwform'})}});
 if(!list.some(t=>t.id===FL.tid))FL.tid=list[0].id;
 if(FL.editing&&!f.blocks.includes(FL.editing))FL.editing=null;
 const types=flTypes(FL.tid,FL.lvl);
 if(FL.countsFor!==FL.tid){FL.countsFor=FL.tid;FL.counts={}}
 const tn=FL.tid==='ztt'?flTenses():null;
 if(tn&&!FL.tenses)FL.tenses=tn.map(x=>x.k);
 const noTc=tn&&!flCanTense(FL.tenses);if(noTc)delete FL.counts.rwtense;
 const chosen=types.filter(x=>FL.counts[x.k]>0),nsum=chosen.reduce((a,x)=>a+FL.counts[x.k],0);
 const opt=t=>`<option value="${t.id}" ${t.id===FL.tid?'selected':''}>${esc(t.name())}</option>`;
 const topics=FL.unit===''?GROUPS.map(g=>{const ts=list.filter(t=>t.grp===g.id);return ts.length?`<optgroup label="${esc(g.n())}">${ts.map(opt).join('')}</optgroup>`:''}).join(''):list.map(opt).join('');
 const units=[2,3].map(s=>`<optgroup label="${esc(stageName(s))}">${UNITS.map((u,i)=>u.s===s?`<option value="${i}" ${FL.unit===String(i)?'selected':''}>${unitName(u)} · ${stageName(s)}</option>`:'').join('')}</optgroup>`).join('');
 const sum=f.blocks.reduce((a,b)=>a+b.items.length,0);
 const blocks=f.blocks.map((b,i)=>{const t=flT(b.tid),ty=flTypes(b.tid,b.lvl);return `<div class="fl-blk ${b===FL.editing?'ed':''}" data-i="${i}">
  <div class="fl-row"><button class="fl-grip" aria-label="${L('verschieben','move')}">⠿</button>
   <div class="fl-bt" data-ed="${i}"><b>${i+1}. ${esc(t.name())}</b><small>${b.tid==='zvf'?b.mix+' % '+L('unregelmässig','irregular'):L('Niveau','Level')+' '+b.lvl}${b.tenses&&b.tenses.length<flTenses().length?' · '+b.tenses.map(id=>esc(flT(id).name())).join(', '):''} · ${b.forms.map(k=>flCounts(b)[k]+'× '+esc((ty.find(x=>x.k===k)||{label:k}).label)).join(', ')} · ✏️ ${L('ändern','edit')}</small></div>
   <b class="fl-total">${b.items.length}</b></div>
  <div class="fl-row fl-end"><button class="fl-mini fl-tgl" data-ti="${i}" ${t.slides?'':'style="visibility:hidden"'}>${flIntro(b)?'☑':'☐'} ${L('Titelfolie','Title slide')}</button><button class="fl-mini" data-op="${i}">${FL.open.has(b)?'▾':'▸'} ${L('Sätze','Sentences')}</button><button class="fl-mini" data-up="${i}" ${i?'':'disabled'}>↑</button><button class="fl-mini" data-dn="${i}" ${i<f.blocks.length-1?'':'disabled'}>↓</button><button class="fl-mini" data-rm="${i}">✕</button></div>
  ${FL.open.has(b)?`<ul class="fl-sl">${b.items.map((it,j)=>`<li>${flCheck(b,it,j)}<button class="fl-mini" data-re="${i}:${j}" title="${L('anderer Satz','another sentence')}">🔄</button><button class="fl-mini" data-ri="${i}:${j}">✕</button></li>`).join('')}</ul>`:''}</div>`}).join('');
 const y=window.scrollY;
 app.innerHTML=`<button class="btn-link" id="flHome">${L('‹ Themen','‹ Topics')}</button>
 <div class="hero"><h1>🛠 ${L('Test-Werkstatt','Test workshop')}</h1><p>${L('Übungen zusammenstellen, dann beamen oder drucken.','Put exercises together, then project or print.')}</p><p class="fl-sync" id="flSync">${fsyncText()}</p></div>
 <div class="fl-cols">
 <div class="card ${FL.editing?'fl-editing':''}" id="flBuild">
  <h2>1 · ${L('Unit und Thema','Unit and topic')}</h2><div class="fl-row"><select class="fl-f" id="flUnit"><option value="">${L('Alle Units','All units')}</option>${units}</select><select class="fl-f" id="flTopic">${topics}</select></div>
  ${FL.tid==='zvf'?`<h2>2 · ${L('Welche Verben?','Which verbs?')}</h2>${vfMixHtml(FL.mix)}<div class="chips">${vfDeBtn(FL.de)}</div>`:`<h2>2 · ${L('Niveau','Level')}</h2><div class="seg">${['C','B','A'].map(l=>`<button data-lv="${l}" class="${FL.lvl===l?'on':''}">${l}</button>`).join('')}</div>`}
  ${tn?`<h2>3 · ${L('Welche Zeiten?','Which tenses?')}</h2><div class="chips">${tn.map(x=>`<button class="chip ${FL.tenses.includes(x.k)?'on':''}" data-tense="${x.k}">${FL.tenses.includes(x.k)?'☑':'☐'} ${esc(x.n)}</button>`).join('')}</div>`:''}
  <h2>${tn?4:3} · ${L('Anzahl pro Fragetyp','Number per task type')}</h2>${types.map(x=>{const n=FL.counts[x.k]||0;return `<div class="fl-ty ${n?'on':''}"><span>${x.icon} ${esc(x.label)}</span><button class="fl-mini" data-minus="${x.k}" ${n?'':'disabled'} aria-label="−">−</button><input class="fl-n" type="number" inputmode="numeric" min="0" max="60" value="${n}" data-ty="${x.k}" ${noTc&&x.k==='rwtense'?'disabled':''} aria-label="${esc(x.label)}"><button class="fl-mini" data-plus="${x.k}" aria-label="+" ${noTc&&x.k==='rwtense'?'disabled':''}>+</button></div>`}).join('')}
  <button class="primary" id="flAdd" style="margin-top:12px" ${nsum?'':'disabled'}>${flAddText(nsum)}</button>
  ${FL.editing?`<button class="secondary" id="flCancel" style="margin-top:6px">${L('Abbrechen','Cancel')}</button>`:''}
 </div>
 <div class="card" id="flSeq">${FL.lib?flLibHtml():`<h2>${L('Ablauf','Sequence')}${sum?' · '+sum+' '+L('Aufgaben','tasks'):''}</h2>
  <div class="fl-row"><button class="fl-mini" id="flNewBtn">＋ ${L('Neuer Ablauf','New sequence')}</button><button class="fl-mini" data-lib="1">📚 ${L('Bibliothek','Library')} (${flSaved().length})</button></div>
  <input class="fl-f" id="flTitle" maxlength="100" placeholder="${f.blocks.length?esc(flName({...f,title:''})):L('Titel, z. B. Wiederholung Unit 5','Title, e.g. Unit 5 review')}" value="${esc(f.title)}">
  <div id="flList">${blocks||`<div class="fl-empty">${L('Noch leer. Thema wählen und «＋ Zum Ablauf» antippen.','Still empty. Choose a topic and tap «＋ Add to sequence».')}</div>`}</div>
  <div class="fl-row"><span>${L('Beamen: Aufgaben pro Folie','Project: tasks per slide')}</span><div class="seg">${[1,5].map(n=>`<button data-per="${n}" class="${FL.per===n?'on':''}">${n}</button>`).join('')}</div></div>
  <button class="primary" id="flBeam" ${f.blocks.length?'':'disabled'}>${L('▶️ Beamen','▶️ Project')}</button>
  <button class="secondary" id="flPaper" style="margin-top:10px" ${f.blocks.length?'':'disabled'}>${L('🖨 Arbeitsblatt mit Lösungen','🖨 Worksheet with answers')}</button>`}
 </div></div>`;
 window.scrollTo(0,y);flSave();flBind();
}
const flAddText=n=>!n?L('Wähle mindestens eine Aufgabe','Choose at least one task'):FL.editing?L('✓ Block ändern','✓ Update block')+' ('+n+')':L('＋ Zum Ablauf','＋ Add to sequence')+' ('+n+')';
function flBind(){
 const $=id=>document.getElementById(id),f=FL.cur,B=f.blocks,R=renderFlows;
 const stop=()=>{FL.editing=null};
 $('flUnit').onchange=e=>{FL.unit=e.target.value;R()};
 $('flTopic').onchange=e=>{FL.tid=e.target.value;R()};
 const rg=app.querySelector('.vf-range');if(rg)rg.oninput=e=>{FL.mix=+e.target.value;app.querySelector('.vf-mixlab').innerHTML=vfMixLab(FL.mix)};
 const clamp=v=>Math.max(0,Math.min(60,parseInt(v,10)||0));
 app.querySelectorAll('[data-ty]').forEach(i=>i.oninput=()=>{FL.counts[i.dataset.ty]=clamp(i.value);const n=[...app.querySelectorAll('[data-ty]')].reduce((a,x)=>a+clamp(x.value),0),add=$('flAdd');add.disabled=!n;add.textContent=flAddText(n);i.closest('.fl-ty').classList.toggle('on',clamp(i.value)>0)});
 if($('flTitle'))$('flTitle').onchange=e=>{f.title=e.target.value.trim();flSave()};
 app.onclick=e=>{
  const ed=e.target.closest('[data-ed]');
  if(ed){const b=B[ed.dataset.ed];Object.assign(FL,{editing:b,unit:'',tid:b.tid,lvl:b.lvl,countsFor:b.tid,counts:flCounts(b)});if(b.tid==='ztt')FL.tenses=(b.tenses||flTenses().map(x=>x.k)).slice();if(b.tid==='zvf'){FL.mix=b.mix;FL.de=b.de}R();return document.getElementById('flBuild').scrollIntoView({behavior:'smooth',block:'nearest'})}
  const op=e.target.closest('[data-open]'),byId=id=>FL.flows.find(x=>x.id===id);
  if(op){flOpen(byId(op.dataset.open));return R()}
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.lib){FL.lib=d.lib==='1';return R()}
  if(b.id==='flNewBtn'){flFresh();return R()}
  if(d.play){flOpen(byId(d.play));R();return flBeam()}
  if(d.copy){const s=byId(d.copy),c=JSON.parse(JSON.stringify(s));c.id='f'+Date.now();delete c.u;c.title=(flName(s)+' ('+L('Kopie','copy')+')').slice(0,100);FL.flows.push(c);flOpen(c);return R()}
  if(d.del){
   if(!b.dataset.sure){b.dataset.sure=1;b.textContent=L('Löschen?','Delete?');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='🗑'}},3000);return}
   const x=byId(d.del);fsyncDelete(x);FL.flows=FL.flows.filter(y=>y!==x);
   if(x===FL.cur){FL.editing=null;FL.cur=flSaved()[0];if(!FL.cur){FL.cur=flNew();FL.flows.push(FL.cur)}}
   return R();
  }
  if(b.id==='flHome')return renderHome();
  if(b.id==='flBeam')return flBeam();
  if(b.id==='flPaper')return flPaper();
  if(b.id==='flCancel'){stop();FL.countsFor='';return R()}
  if(b.id==='flAdd'){
   const nb={tid:FL.tid,lvl:FL.lvl,forms:flTypes(FL.tid,FL.lvl).map(x=>x.k).filter(k=>FL.counts[k]>0),items:[]};
   if(!nb.forms.length)return;
   if(nb.tid==='zvf'){nb.mix=FL.mix;nb.de=FL.de}
   if(nb.tid==='ztt')nb.tenses=flTenses().map(x=>x.k).filter(k=>FL.tenses.includes(k));
   const x=FL.editing;if(x&&x.tid===nb.tid&&x.lvl===nb.lvl&&x.de===nb.de)nb.items=x.items.filter(it=>nb.forms.includes(it.kind)&&(!nb.tenses||(it.tense?nb.tenses.includes(it.tense):nb.tenses.length===flTenses().length)));
   flFill(nb,FL.counts);if(!nb.items.length)return;if(x){Object.assign(x,nb);stop()}else B.push(nb);FL.countsFor='';FL.lib=false;return R();
  }
  if(d.lv)FL.lvl=d.lv;
  else if(d.vfde)FL.de=!FL.de;
  else if(d.tense){const on=FL.tenses.includes(d.tense);if(on&&FL.tenses.length===1)return;FL.tenses=on?FL.tenses.filter(k=>k!==d.tense):FL.tenses.concat(d.tense)}
  else if(d.minus)FL.counts[d.minus]=Math.max(0,(FL.counts[d.minus]||0)-1);
  else if(d.plus)FL.counts[d.plus]=Math.min(60,(FL.counts[d.plus]||0)+1);
  else if(d.per){FL.per=+d.per;try{localStorage.setItem('el-flper',d.per)}catch(_){}}
  else if(d.ti!==undefined)B[d.ti].intro=!flIntro(B[d.ti]);
  else if(d.op!==undefined){const x=B[d.op];FL.open.has(x)?FL.open.delete(x):FL.open.add(x)}
  else if(d.up!==undefined){const i=+d.up;[B[i-1],B[i]]=[B[i],B[i-1]]}
  else if(d.dn!==undefined){const i=+d.dn;[B[i+1],B[i]]=[B[i],B[i+1]]}
  else if(d.rm!==undefined)B.splice(+d.rm,1);
  else if(d.re){const [i,j]=d.re.split(':').map(Number),x=B[i],n=flItem(x,x.items[j].kind,new Set(x.items.map(seenId)),x.items[j]);if(n)x.items[j]=n}
  else if(d.ri){const [i,j]=d.ri.split(':').map(Number);B[i].items.splice(j,1);if(!B[i].items.length)B.splice(i,1)}
  else return;
  R();
 };
 /* Ziehen am Griff (Maus und Finger) */
 const list=$('flList');
 if(list)list.onpointerdown=e=>{
  const g=e.target.closest('.fl-grip');if(!g)return;e.preventDefault();
  const el=g.closest('.fl-blk');el.classList.add('drag');
  const move=ev=>{const after=[...list.children].filter(c=>c!==el).find(c=>{const r=c.getBoundingClientRect();return ev.clientY<r.top+r.height/2});
   if(after){if(el.nextElementSibling!==after)list.insertBefore(el,after)}else if(list.lastElementChild!==el)list.appendChild(el)};
  const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);f.blocks=[...list.children].map(c=>B[+c.dataset.i]);renderFlows()};
  addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 };
}

/* --- Beamen: Titelfolie, 1 oder 5 Aufgaben pro Folie, Lösungsfolie am Blockende --- */
/* Bei 5 pro Folie: nur gleiche Fragetypen zusammen, Zuordnen bleibt allein */
function flPages(b){
 if(FL.per===1)return b.items.map((it,j)=>({it,j}));
 const out=[];b.items.forEach((it,j)=>{const p=out[out.length-1];if(p&&p.list.length<FL.per&&it.type!=='match'&&p.list[0].kind===it.kind)p.list.push(it);else out.push({list:[it],j})});
 return out.map(p=>p.list.length===1?{it:p.list[0],j:p.j}:p);
}
function flRow(it,shown){
 let h;
 if(it.type==='forms')h=(it.showDe?`<small>${esc(it.de)}</small> `:'')+it.forms.map((f,i)=>it.given[i]?`<b>${esc(f)}</b>`:shown?`<b class="fl-g">${esc(f)}</b>`:'______').join(' – ');
 else if(it.type==='fill')h=esc(it.before)+'______'+esc(it.after)+(it.hint?` <small>${esc(it.hint)}</small>`:'');
 else if(it.type==='choice')h=(it.stem?esc(it.stem)+' ':'')+`<span class="fl-ch">${it.opts.map((v,k)=>`<span class="${shown&&k===it.correct?'fl-g':''}">${esc(v)}</span>`).join(' / ')}</span>`;
 else if(it.type==='order')h=it.words.map(esc).join(' / ');
 else h=String(it.src);
 return h+(shown&&it.type!=='choice'&&it.type!=='forms'?`<div class="fl-g">${esc(flSol(it))}</div>`:'');
}
/* Kontrollansicht in der Satzliste: links die Aufgabe, rechts die Lösung */
function flCheck(b,raw,j){
 const it=flNeutral(b,raw);let q,a;
 if(it.type==='match'){q=it.left.map((l,k)=>(k+1)+'. '+esc(l)).join('<br>')+'<div class="fl-opts">'+it.right.map((r,k)=>ML[k]+'. '+esc(r)).join(' · ')+'</div>';
  a=it.correct.map((c,k)=>(k+1)+' → '+ML[c]+' '+esc(it.right[c])).join('<br>')}
 else{q=flRow(it,false);
  if(it.type==='forms')a=it.forms.filter((f,k)=>!it.given[k]).map(esc).join(' – ');
  else if(it.type==='choice')a=esc(it.opts[it.correct]);
  else if(it.type==='fill')a=it.answers.map(esc).join(' / ');
  else a=esc(it.sol)+alsoOk(it)}
 return `<div class="fl-q"><small class="fl-qi">${j+1}. ${it.instr||''}</small>${q}</div><div class="fl-a">${a}</div>`;
}
const flSol=it=>it.type==='match'?it.correct.map((c,i)=>(i+1)+' → '+ML[c]).join(' · '):it.sol;
function flBeam(){
 FL.slides=FL.cur.blocks.flatMap((b,i)=>[...(flIntro(b)&&flT(b.tid).slides?[{b,i,kind:'intro'}]:[]),...flPages(b).map(p=>({b,i,...p})),{b,i,kind:'end'}]);
 FL.slides.unshift({kind:'title'});
 FL.si=0;FL.shown=false;flClose();
 const o=document.createElement('div');o.id='flShow';
 o.innerHTML=`<div class="fl-bar"><button class="secondary" data-s="x">✕ ${L('Schliessen','Close')}</button><span id="flPos"></span><button class="secondary" data-s="fs">⛶ ${L('Vollbild','Full screen')}</button></div>
 <div class="fl-stage"><div class="fl-in" id="flSlide"></div></div>
 <div class="fl-bar"><button class="secondary" data-s="prev">‹ ${L('Zurück','Back')}</button><button class="primary" data-s="rev" id="flRev"></button><button class="secondary" data-s="next">${L('Weiter','Next')} ›</button></div>`;
 document.body.appendChild(o);
 o.onclick=e=>{const s=(e.target.closest('[data-s]')||{dataset:{}}).dataset.s;
  if(s==='x')return flClose();
  if(s==='prev')return flStep(-1);
  if(s==='next')return flStep(1);
  if(s==='rev'){FL.shown=!FL.shown;return flSlide()}
  if(s==='fs'){try{(document.fullscreenElement?document.exitFullscreen():o.requestFullscreen()).catch(()=>{})}catch(_){}}};
 let sx=null,sy=0;
 o.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
 o.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)flStep(dx<0?1:-1)},{passive:true});
 flSlide();
}
function flClose(){const o=document.getElementById('flShow');if(!o)return;o.remove();try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
function flStep(n){const i=FL.si+n;if(i<0||i>=FL.slides.length)return;FL.si=i;FL.shown=false;flSlide()}
function flSlide(){
 const o=document.getElementById('flShow');if(!o)return;
 const x=FL.slides[FL.si],{b,i,kind}=x,t=b&&flT(b.tid);let h;
 if(kind==='title'){
  h=`<p class="fl-big fl-title">${esc(flName(FL.cur))}</p>`;
 }else if(kind==='intro'){
  const first=flWith(b.tid,b.lvl,tp=>tp.slides()[0]);
  h=`<p class="fl-big">${t.ic} ${esc(t.name())}</p><div class="fl-rule">${first.h}</div>`;
 }else if(kind==='end'){
  h=`<p class="fl-big">${L('Lösungen','Answers')}</p>`+(FL.shown?`<ol class="fl-sols">${b.items.map(it=>`<li>${esc(flSol(it))}</li>`).join('')}</ol>`:`<p class="fl-ins">${L('Zuerst vergleichen, dann alle Lösungen zeigen.','Compare first, then show all answers.')}</p>`);
 }else if(x.list){
  const l=x.list.map(it=>flNeutral(b,it)),same=l.every(it=>it.instr===l[0].instr);
  h=(same?`<p class="fl-ins">${l[0].instr||''}</p>`:'')+`<ol class="fl-many" start="${x.j+1}">${l.map(it=>`<li>${same?'':`<small>${it.instr||''}</small><br>`}${flRow(it,FL.shown)}</li>`).join('')}</ol>`;
 }else{
  const it=flNeutral(b,x.it);
  h=`<p class="fl-ins">${it.instr||''}${it.hint?' '+esc(it.hint):''}</p>`;
  if(it.type==='forms')h+=vfSlide(it,FL.shown);
  else if(it.type==='fill')h+=`<p class="fl-big">${esc(it.before)}______${esc(it.after)}</p>`;
  else if(it.type==='choice')h+=(it.stem?`<p class="fl-big">${esc(it.stem)}</p>`:'')+`<div${it.stem?'':' style="display:grid"'}>${it.opts.map((v,k)=>`<span class="fl-opt ${FL.shown&&k===it.correct?'ok':''}">${esc(v)}</span>`).join('')}</div>`;
  else if(it.type==='order')h+=`<div>${it.words.map(w=>`<span class="fl-opt">${esc(w)}</span>`).join('')}</div>`;
  else if(it.type==='match')h+=`<div class="fl-match"><div>${it.left.map((l,k)=>`<p class="fl-opt">${k+1}. ${esc(l)}</p>`).join('')}</div><div>${it.right.map((r,k)=>`<p class="fl-opt">${ML[k]}. ${esc(r)}</p>`).join('')}</div></div>`;
  else h+=`<div class="fl-big">${it.src}</div>`;
  if(FL.shown&&it.type!=='choice'&&it.type!=='forms')h+=`<p class="fl-sol">${esc(flSol(it))}</p>`;
 }
 document.getElementById('flSlide').innerHTML=h;
 document.getElementById('flPos').textContent=kind==='title'?'':flLabel(b,i)+' · '+(kind==='intro'?L('Einstieg','Intro'):kind==='end'?L('Lösungen','Answers'):(x.list?(x.j+1)+'–'+(x.j+x.list.length):x.j+1)+' / '+b.items.length);
 const rev=document.getElementById('flRev');rev.style.visibility=kind==='intro'||kind==='title'?'hidden':'';
 rev.textContent=kind==='end'?(FL.shown?L('Lösungen ausblenden','Hide answers'):L('Alle Lösungen zeigen','Show all answers')):(FL.shown?L('Lösung ausblenden','Hide answer'):L('Lösung zeigen','Show answer'));
 o.querySelector('[data-s=prev]').disabled=!FL.si;o.querySelector('[data-s=next]').disabled=FL.si===FL.slides.length-1;
 o.querySelector('.fl-stage').scrollTop=0;
}
addEventListener('keydown',e=>{if(!document.getElementById('flShow'))return;if(e.key==='ArrowRight'||e.key==='PageDown')flStep(1);else if(e.key==='ArrowLeft'||e.key==='PageUp')flStep(-1);else if(e.key==='Escape')flClose()});

/* --- Arbeitsblatt --- */
function flPaper(){
 screen='flsheet';setHeader();
 const title='EnglishLab – '+(FL.cur.title||L('Übungsblatt','Worksheet'));let n=0,m=0;
 const body=FL.cur.blocks.map((b,i)=>`<h2 class="tsec">${esc(flLabel(b,i))}</h2>`+b.items.map(it=>sheetTask(flNeutral(b,it),++n)).join('')).join('');
 const sol=FL.cur.blocks.map((b,i)=>`<h2 class="tsec">${esc(flLabel(b,i))}</h2><div class="sol-list">${b.items.map(it=>`<div><b>${++m}.</b> ${esc(it.sol)}</div>`).join('')}</div>`).join('');
 app.innerHTML=`<div class="sheetbar"><button class="btn-link" id="flBack">${L('‹ Zurück','‹ Back')}</button><button class="primary" id="flPrint">${L('🖨 Drucken','🖨 Print')}</button><button class="secondary" data-pdf="1">${L('📄 PDF speichern','📄 Save PDF')}</button></div>
 <div class="sheet"><h1>${esc(title)}</h1><div class="meta"><span>Name:</span><span>${L('Datum:','Date:')}</span></div>${body}</div>
 <div class="sheet sol"><h1>${L('Lösungen','Answers')}</h1><p class="sub">${esc(title)}</p>${sol}</div>`;
 app.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='flBack')return renderFlows();if(b.id==='flPrint')return doPrint()};
 window.scrollTo({top:0});
}

(()=>{const s=document.createElement('style');s.textContent=`
.fl-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:start}
@media(min-width:900px){.fl-cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:min(1100px,94vw);margin-left:50%;transform:translateX(-50%)}}
.fl-cols h2{margin-top:14px}.fl-cols h2:first-child{margin-top:0}.fl-cols .seg{display:inline-flex}.fl-cols input.fl-f{display:block}
.fl-row{display:flex;gap:8px;align-items:center;margin-bottom:8px}.fl-end{justify-content:flex-end;margin:6px 0 0}
.fl-f{font:inherit;width:100%;min-width:0;flex:1;padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);margin-bottom:0}
#flTitle{margin-bottom:8px}
.fl-editing,.fl-blk.ed{border:2px solid var(--accent)}
.fl-blk{border:1px solid var(--line);border-radius:12px;padding:8px;margin-bottom:8px;background:#fff}.fl-blk.drag{border-color:var(--accent);box-shadow:0 6px 18px rgba(0,0,0,.14)}
.fl-blk>.fl-row:first-child{margin:0}
.fl-grip{touch-action:none;cursor:grab;border:0;background:none;font-size:20px;padding:6px 8px;color:var(--ink)}
.fl-bt{flex:1;min-width:0;line-height:1.3;cursor:pointer}.fl-bt small{display:block;color:var(--muted)}
.fl-n{font:inherit;width:62px;padding:6px;border:1px solid var(--line);border-radius:8px}
.fl-mini{font-weight:600;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:9px;padding:5px 10px}.fl-mini:disabled{opacity:.4}
.fl-tgl{margin-right:auto;font-size:14px}
.fl-sl{margin:8px 0 0;padding:0;list-style:none;border-top:1px solid var(--line)}.fl-sl li{display:flex;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px}.fl-q{flex:1.2;min-width:0;overflow-wrap:anywhere}.fl-qi{display:block;color:var(--muted)}.fl-opts{color:var(--muted);margin-top:4px}.fl-q .fl-ch{display:block;color:var(--muted)}.fl-a{flex:1;min-width:0;color:var(--ok);font-weight:600;overflow-wrap:anywhere}
@media(max-width:600px){.fl-sl li{flex-wrap:wrap;justify-content:flex-end}.fl-sl .fl-q,.fl-sl .fl-a{flex:1 0 100%}}
.fl-empty{color:var(--muted);font-size:14px;border:2px dashed var(--line);border-radius:12px;padding:18px;text-align:center;margin-bottom:8px}
#flShow{position:fixed;inset:0;z-index:9000;background:#fff;color:#1d2433;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.fl-bar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 14px}.fl-bar button{width:auto;margin:0}
.fl-stage{flex:1;overflow:auto;display:flex;padding:10px 6vw;touch-action:pan-y}
.fl-in{margin:auto;width:100%;max-width:1100px;text-align:center}.fl-ins{color:var(--muted);font-size:clamp(18px,2.4vw,28px)}
.fl-big{font-size:clamp(28px,4.6vw,60px);font-weight:700;line-height:1.35;margin:.5em 0}
.fl-opt{font-size:clamp(22px,3vw,38px);border:2px solid var(--line);border-radius:14px;padding:10px 22px;margin:8px;display:inline-block}.fl-opt.ok{border-color:var(--ok);background:var(--okbg)}
.fl-match{display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:left}.fl-match p{display:block}
.fl-title{font-size:clamp(36px,6.5vw,88px);overflow-wrap:anywhere}
.fl-sol{color:var(--ok);font-size:clamp(24px,3.6vw,46px);font-weight:700;margin-top:.6em}
.fl-sols{text-align:left;font-size:clamp(18px,2.4vw,30px);display:inline-block}.fl-sols li{margin:.3em 0}
.fl-ty{display:flex;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid var(--line)}.fl-ty span{flex:1;min-width:0;color:var(--muted)}.fl-ty.on span{color:var(--ink);font-weight:700}.fl-ty .fl-n{text-align:center;width:54px}.fl-ty .fl-mini{min-width:40px;min-height:40px;font-size:18px}
.fl-total{min-width:2em;text-align:center}.fl-sync{font-size:13px;color:var(--muted);margin:4px 0 0}
.fl-many{text-align:left;font-size:clamp(20px,2.8vw,36px);line-height:1.4;margin:0;padding-left:1.6em}.fl-many li{margin:.55em 0}.fl-many small{color:var(--muted);font-size:.65em}.fl-g{color:var(--ok);font-weight:700}
.fl-rule{font-size:clamp(18px,2.2vw,26px);max-width:900px;margin:0 auto;text-align:left}.fl-rule .rv{opacity:1;visibility:visible;transform:none}
`;document.head.appendChild(s)})();
