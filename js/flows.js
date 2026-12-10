/* ===== Übungsfolien (nur Lehrpersonen): Blöcke zu einem Ablauf zusammenstellen, beamen, drucken ===== */
const FL={mix:50,de:true,unit:'',tid:'zpf',lvl:'B',forms:new Set(),count:10,own:'',flows:null,cur:null,editing:null,open:new Set(),del:false,slides:[],si:0,shown:false};
const FL_KEY='el-flows';
const flT=id=>TOPICS.find(t=>t.id===id&&hasEx(t));
const flNew=()=>({id:'f'+Date.now(),title:'',blocks:[]});
const flSave=()=>{try{localStorage.setItem(FL_KEY,JSON.stringify(FL.flows.filter(f=>f.blocks.length||f.title)))}catch(e){}};
function flLoad(){
 if(FL.flows)return;
 let a=[];try{a=JSON.parse(localStorage.getItem(FL_KEY))||[]}catch(e){}
 FL.flows=a.filter(f=>f.blocks.every(b=>flT(b.tid)));if(!FL.flows.length)FL.flows=[flNew()];FL.cur=FL.flows[0];
}
/* Fragetypen und Aufgaben kommen direkt aus den Themen; Thema und Niveau der Schüleransicht bleiben unverändert */
/* Verbformen: Anteil und Deutsch-Anzeige gehören zum Block */
function flVf(b,fn){const m=VF.mix,d=VF.de;VF.mix=b.mix;VF.de=b.de;try{return fn()}finally{VF.mix=m;VF.de=d}}
function flWith(tid,lvl,fn){const t0=topic,l0=S.lvl;topic=flT(tid);S.lvl=lvl;try{return fn(topic)}finally{topic=t0;S.lvl=l0}}
const flTypes=(tid,lvl)=>flWith(tid,lvl,t=>t.types().filter(x=>!x.A||lvl==='A'));
function flItem(b,k,used,old){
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
/* n Aufgaben gleichmässig auf die Typen verteilen, nach Typ geordnet; vorhandene Sätze bleiben */
function flFill(b,n){
 n=Math.max(1,Math.min(60,n|0));
 if(b.tid==='zvf'){b.items=flVf(b,()=>vfBuild(n,b.forms,b.items));return}
 const used=new Set(b.items.map(seenId)),by={},full=new Set();
 b.forms.forEach(k=>by[k]=[]);
 const old={};b.forms.forEach(k=>old[k]=b.items.filter(x=>x.kind===k));
 let left=n;
 for(let i=0;left&&full.size<b.forms.length;i++){
  const k=b.forms[i%b.forms.length];if(full.has(k))continue;
  const it=old[k].shift()||flItem(b,k,used);
  if(!it){full.add(k);continue}by[k].push(it);left--;
 }
 b.items=b.forms.flatMap(k=>by[k]);
}
const flIntro=b=>b.intro??(b.tid!=='ztt');
const flLabel=(b,i)=>flIntro(b)?flT(b.tid).name():L('Teil ','Part ')+(i+1);
/* Ohne Titelfolie soll der Auftrag die Zeit nicht verraten */
function flNeutral(b,it){
 if(flIntro(b))return it;
 let instr=String(it.instr||'').replace(/\s*\[[^\]]*\]\s*$/,'');
 if(it.type==='fill'&&/present|past|future|perfect|continuous|simple|zukunft/i.test(instr))instr=L('Setze die richtige Form ein.','Fill in the correct form.');
 return {...it,instr};
}
const flShort=it=>it.type==='forms'?vfShort(it):it.type==='order'?it.words.join(' / '):it.type==='match'?it.left.join(' · '):it.src?String(it.src).replace(/<[^>]*>/g,' '):it.stem?it.stem:it.before!==undefined?it.before+'___'+it.after:it.opts.join(' / ');

function flTopicList(){
 if(FL.unit==='')return TOPICS.filter(hasEx);
 return [...new Set(UNITS[FL.unit].t)].map(flT).filter(Boolean);
}
function renderFlows(){
 if(!teacher())return renderHome();
 flLoad();screen='flows';topic=null;testMode=false;setHeader();
 const f=FL.cur,list=flTopicList();
 if(!list.some(t=>t.id===FL.tid))FL.tid=list[0].id;
 if(FL.editing&&!f.blocks.includes(FL.editing))FL.editing=null;
 const types=flTypes(FL.tid,FL.lvl);
 FL.forms=new Set([...FL.forms].filter(k=>types.some(x=>x.k===k)));
 const opt=t=>`<option value="${t.id}" ${t.id===FL.tid?'selected':''}>${esc(t.name())}</option>`;
 const topics=FL.unit===''?GROUPS.map(g=>{const ts=list.filter(t=>t.grp===g.id);return ts.length?`<optgroup label="${esc(g.n())}">${ts.map(opt).join('')}</optgroup>`:''}).join(''):list.map(opt).join('');
 const units=[2,3].map(s=>`<optgroup label="${esc(stageName(s))}">${UNITS.map((u,i)=>u.s===s?`<option value="${i}" ${FL.unit===String(i)?'selected':''}>${unitName(u)} · ${stageName(s)}</option>`:'').join('')}</optgroup>`).join('');
 const sum=f.blocks.reduce((a,b)=>a+b.items.length,0);
 const blocks=f.blocks.map((b,i)=>{const t=flT(b.tid),ty=flTypes(b.tid,b.lvl);return `<div class="fl-blk ${b===FL.editing?'ed':''}" data-i="${i}">
  <div class="fl-row"><button class="fl-grip" aria-label="${L('verschieben','move')}">⠿</button>
   <div class="fl-bt" data-ed="${i}"><b>${i+1}. ${esc(t.name())}</b><small>${b.tid==='zvf'?b.mix+' % '+L('unregelmässig','irregular'):L('Niveau','Level')+' '+b.lvl} · ${b.forms.map(k=>esc((ty.find(x=>x.k===k)||{label:k}).label)).join(', ')} · ✏️ ${L('ändern','edit')}</small></div>
   <input class="fl-n" type="number" inputmode="numeric" min="1" max="60" value="${b.items.length}" data-cnt="${i}" aria-label="${L('Anzahl','Number')}"></div>
  <div class="fl-row fl-end"><button class="fl-mini fl-tgl" data-ti="${i}" ${t.slides?'':'style="visibility:hidden"'}>${flIntro(b)?'☑':'☐'} ${L('Titelfolie','Title slide')}</button><button class="fl-mini" data-op="${i}">${FL.open.has(b)?'▾':'▸'} ${L('Sätze','Sentences')}</button><button class="fl-mini" data-up="${i}" ${i?'':'disabled'}>↑</button><button class="fl-mini" data-dn="${i}" ${i<f.blocks.length-1?'':'disabled'}>↓</button><button class="fl-mini" data-rm="${i}">✕</button></div>
  ${FL.open.has(b)?`<ul class="fl-sl">${b.items.map((it,j)=>`<li><span>${esc(flShort(it))}</span><button class="fl-mini" data-re="${i}:${j}" title="${L('anderer Satz','another sentence')}">🔄</button><button class="fl-mini" data-ri="${i}:${j}">✕</button></li>`).join('')}</ul>`:''}</div>`}).join('');
 const y=window.scrollY;
 app.innerHTML=`<button class="btn-link" id="flHome">${L('‹ Themen','‹ Topics')}</button>
 <div class="hero"><h1>🧩 ${L('Übungsfolien','Practice slides')}</h1><p>${L('Blöcke zusammenstellen, dann beamen oder drucken. Gespeichert wird auf diesem Gerät.','Put blocks together, then project or print. Saved on this device.')}</p></div>
 <div class="fl-cols">
 <div class="card ${FL.editing?'fl-editing':''}" id="flBuild">
  <h2>1 · ${L('Unit und Thema','Unit and topic')}</h2><div class="fl-row"><select class="fl-f" id="flUnit"><option value="">${L('Alle Units','All units')}</option>${units}</select><select class="fl-f" id="flTopic">${topics}</select></div>
  ${FL.tid==='zvf'?`<h2>2 · ${L('Welche Verben?','Which verbs?')}</h2>${vfMixHtml(FL.mix)}<div class="chips">${vfDeBtn(FL.de)}</div>`:`<h2>2 · ${L('Niveau','Level')}</h2><div class="seg">${['C','B','A'].map(l=>`<button data-lv="${l}" class="${FL.lvl===l?'on':''}">${l}</button>`).join('')}</div>`}
  <h2>3 · ${L('Fragetypen','Task types')}</h2><div class="chips"><button class="chip ${FL.forms.size===types.length?'on':''}" data-all="1">${L('Alle Typen','All types')}</button>${types.map(x=>`<button class="chip ${FL.forms.has(x.k)?'on':''}" data-form="${x.k}">${x.icon} ${esc(x.label)}</button>`).join('')}</div>
  <h2>4 · ${L('Anzahl','Number')}</h2><div class="seg">${[5,10,20].map(n=>`<button data-num="${n}" class="${!FL.own&&FL.count===n?'on':''}">${n}</button>`).join('')}</div>
  <input class="fl-f" id="flOwn" type="number" inputmode="numeric" min="1" max="60" placeholder="${L('oder eigene Zahl','or your own number')}" value="${FL.own}" style="margin-top:6px">
  <button class="primary" id="flAdd" style="margin-top:12px" ${FL.forms.size?'':'disabled'}>${!FL.forms.size?L('Wähle mindestens einen Fragetyp','Choose at least one task type'):FL.editing?L('✓ Block ändern','✓ Update block'):L('＋ Zum Ablauf','＋ Add to sequence')}</button>
  ${FL.editing?`<button class="secondary" id="flCancel" style="margin-top:6px">${L('Abbrechen','Cancel')}</button>`:''}
 </div>
 <div class="card"><h2>${L('Ablauf','Sequence')}${sum?' · '+sum+' '+L('Aufgaben','tasks'):''}</h2>
  <div class="fl-row"><select class="fl-f" id="flSel">${FL.flows.map(x=>`<option value="${x.id}" ${x===f?'selected':''}>${esc(x.title||(x.blocks.length?L('Ohne Titel','Untitled'):L('＋ Neuer Ablauf','＋ New sequence')))}</option>`).join('')}${f.blocks.length||f.title?`<option value="new">${L('＋ Neuer Ablauf','＋ New sequence')}</option>`:''}</select><button class="fl-mini" id="flDel">${FL.del?L('Löschen?','Delete?'):'🗑'}</button></div>
  <input class="fl-f" id="flTitle" maxlength="100" placeholder="${L('Titel, z. B. Wiederholung Unit 5','Title, e.g. Unit 5 review')}" value="${esc(f.title)}">
  <div id="flList">${blocks||`<div class="fl-empty">${L('Noch leer. Thema wählen und «＋ Zum Ablauf» antippen.','Still empty. Choose a topic and tap «＋ Add to sequence».')}</div>`}</div>
  <button class="primary" id="flBeam" ${f.blocks.length?'':'disabled'}>${L('▶️ Beamen','▶️ Project')}</button>
  <button class="secondary" id="flPaper" style="margin-top:10px" ${f.blocks.length?'':'disabled'}>${L('🖨 Arbeitsblatt mit Lösungen','🖨 Worksheet with answers')}</button>
 </div></div>`;
 window.scrollTo(0,y);flSave();flBind();
}
function flBind(){
 const $=id=>document.getElementById(id),f=FL.cur,B=f.blocks,R=renderFlows;
 const stop=()=>{FL.editing=null;FL.own='';FL.count=10};
 $('flUnit').onchange=e=>{FL.unit=e.target.value;R()};
 $('flTopic').onchange=e=>{FL.tid=e.target.value;R()};
 const rg=app.querySelector('.vf-range');if(rg)rg.oninput=e=>{FL.mix=+e.target.value;app.querySelector('.vf-mixlab').innerHTML=vfMixLab(FL.mix)};
 $('flOwn').oninput=e=>{FL.own=e.target.value;app.querySelectorAll('[data-num]').forEach(x=>x.classList.toggle('on',!FL.own&&+x.dataset.num===FL.count))};
 $('flSel').onchange=e=>{stop();FL.open.clear();if(e.target.value==='new'){FL.cur=flNew();FL.flows.push(FL.cur)}else FL.cur=FL.flows.find(x=>x.id===e.target.value);R()};
 $('flTitle').onchange=e=>{f.title=e.target.value.trim();flSave();const o=$('flSel').selectedOptions[0];if(o&&f.title)o.textContent=f.title};
 app.querySelectorAll('[data-cnt]').forEach(i=>i.onchange=()=>{flFill(B[i.dataset.cnt],+i.value||1);R()});
 app.onclick=e=>{
  const ed=e.target.closest('[data-ed]');
  if(ed){const b=B[ed.dataset.ed],n=b.items.length;Object.assign(FL,{editing:b,unit:'',tid:b.tid,lvl:b.lvl,forms:new Set(b.forms),count:n,own:[5,10,20].includes(n)?'':String(n)});if(b.tid==='zvf'){FL.mix=b.mix;FL.de=b.de}R();return document.getElementById('flBuild').scrollIntoView({behavior:'smooth',block:'nearest'})}
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(b.id==='flHome')return renderHome();
  if(b.id==='flBeam')return flBeam();
  if(b.id==='flPaper')return flPaper();
  if(b.id==='flCancel'){stop();return R()}
  if(b.id==='flAdd'){
   const nb={tid:FL.tid,lvl:FL.lvl,forms:flTypes(FL.tid,FL.lvl).map(x=>x.k).filter(k=>FL.forms.has(k)),items:[]},n=+FL.own||FL.count;
   if(nb.tid==='zvf'){nb.mix=FL.mix;nb.de=FL.de}
   const x=FL.editing;if(x&&x.tid===nb.tid&&x.lvl===nb.lvl&&x.de===nb.de)nb.items=x.items.filter(it=>nb.forms.includes(it.kind));
   flFill(nb,n);if(x){Object.assign(x,nb);stop()}else B.push(nb);return R();
  }
  if(b.id==='flDel'){
   if(!FL.del){FL.del=true;b.textContent=L('Löschen?','Delete?');setTimeout(()=>{FL.del=false;if(b.isConnected)b.textContent='🗑'},3000);return}
   FL.del=false;stop();FL.flows=FL.flows.filter(x=>x!==f);if(!FL.flows.length)FL.flows=[flNew()];FL.cur=FL.flows[0];return R();
  }
  if(d.lv)FL.lvl=d.lv;
  else if(d.vfde)FL.de=!FL.de;
  else if(d.all){const t=flTypes(FL.tid,FL.lvl);FL.forms=new Set(FL.forms.size===t.length?[]:t.map(x=>x.k))}
  else if(d.form)FL.forms.has(d.form)?FL.forms.delete(d.form):FL.forms.add(d.form);
  else if(d.num){FL.count=+d.num;FL.own=''}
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
 list.onpointerdown=e=>{
  const g=e.target.closest('.fl-grip');if(!g)return;e.preventDefault();
  const el=g.closest('.fl-blk');el.classList.add('drag');
  const move=ev=>{const after=[...list.children].filter(c=>c!==el).find(c=>{const r=c.getBoundingClientRect();return ev.clientY<r.top+r.height/2});
   if(after){if(el.nextElementSibling!==after)list.insertBefore(el,after)}else if(list.lastElementChild!==el)list.appendChild(el)};
  const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);f.blocks=[...list.children].map(c=>B[+c.dataset.i]);renderFlows()};
  addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 };
}

/* --- Beamen: Titelfolie, ein Satz pro Folie, Lösungsfolie am Blockende --- */
const flSol=it=>it.type==='match'?it.correct.map((c,i)=>(i+1)+' → '+ML[c]).join(' · '):it.sol;
function flBeam(){
 FL.slides=FL.cur.blocks.flatMap((b,i)=>[...(flIntro(b)&&flT(b.tid).slides?[{b,i,kind:'intro'}]:[]),...b.items.map((it,j)=>({b,i,it,j})),{b,i,kind:'end'}]);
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
 const x=FL.slides[FL.si],{b,i,kind}=x,t=flT(b.tid);let h;
 if(kind==='intro'){
  const first=flWith(b.tid,b.lvl,tp=>tp.slides()[0]);
  h=`<p class="fl-big">${t.ic} ${esc(t.name())}</p><div class="fl-rule">${first.h}</div>`;
 }else if(kind==='end'){
  h=`<p class="fl-big">${L('Lösungen','Answers')}</p>`+(FL.shown?`<ol class="fl-sols">${b.items.map(it=>`<li>${esc(flSol(it))}</li>`).join('')}</ol>`:`<p class="fl-ins">${L('Zuerst vergleichen, dann alle Lösungen zeigen.','Compare first, then show all answers.')}</p>`);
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
 document.getElementById('flPos').textContent=flLabel(b,i)+' · '+(kind==='intro'?L('Einstieg','Intro'):kind==='end'?L('Lösungen','Answers'):(x.j+1)+' / '+b.items.length);
 const rev=document.getElementById('flRev');rev.style.visibility=kind==='intro'?'hidden':'';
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
.fl-sl{margin:8px 0 0;padding:0;list-style:none;border-top:1px solid var(--line)}.fl-sl li{display:flex;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px}.fl-sl span{flex:1}
.fl-empty{color:var(--muted);font-size:14px;border:2px dashed var(--line);border-radius:12px;padding:18px;text-align:center;margin-bottom:8px}
#flShow{position:fixed;inset:0;z-index:9000;background:#fff;color:#1d2433;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.fl-bar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 14px}.fl-bar button{width:auto;margin:0}
.fl-stage{flex:1;overflow:auto;display:flex;padding:10px 6vw;touch-action:pan-y}
.fl-in{margin:auto;width:100%;max-width:1100px;text-align:center}.fl-ins{color:var(--muted);font-size:clamp(18px,2.4vw,28px)}
.fl-big{font-size:clamp(28px,4.6vw,60px);font-weight:700;line-height:1.35;margin:.5em 0}
.fl-opt{font-size:clamp(22px,3vw,38px);border:2px solid var(--line);border-radius:14px;padding:10px 22px;margin:8px;display:inline-block}.fl-opt.ok{border-color:var(--ok);background:var(--okbg)}
.fl-match{display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:left}.fl-match p{display:block}
.fl-sol{color:var(--ok);font-size:clamp(24px,3.6vw,46px);font-weight:700;margin-top:.6em}
.fl-sols{text-align:left;font-size:clamp(18px,2.4vw,30px);display:inline-block}.fl-sols li{margin:.3em 0}
.fl-rule{font-size:clamp(18px,2.2vw,26px);max-width:900px;margin:0 auto;text-align:left}.fl-rule .rv{opacity:1;visibility:visible;transform:none}
`;document.head.appendChild(s)})();
