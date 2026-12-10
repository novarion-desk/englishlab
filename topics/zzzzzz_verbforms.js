/* Verbformen: Grundform, past simple und past participle. Die Verbenliste kommt aus js/verbs.js (VERBS, wird erst beim Üben gelesen). */
const VF={mix:50,de:true}; /* mix = Anteil unregelmässiger Verben in Prozent */
const VF_KEYS=['vfb','vfd','vf1','vf2'];
const VF_EXTRA={get:[[],[],['gotten']],travel:[[],['traveled'],['traveled']],practise:[['practice'],['practiced'],['practiced']]}; /* weitere richtige Schreibweisen */
const vfCols=()=>[L('Grundform','Base form'),'Past simple','Past participle'];
const vfForms=v=>[v.b,v.past,v.pp];
const vfDe=v=>v.de.replace(/\s*\(AmE:[^)]*\)/,'');
const vfSol=v=>vfForms(v).join(' – ');
const vfAllowed=(v,i)=>vfForms(v)[i].split('/').map(x=>x.trim().toLowerCase()).concat((VF_EXTRA[v.b]||[[],[],[]])[i]);
/* «was», «were», «was / were», «was, were» zählen alle */
function vfOk(v,i,val){
 let s=String(val).toLowerCase().trim().replace(/[.!]+$/,'');if(i===0)s=s.replace(/^to\s+/,'');
 const t=s.split(/[\s,\/]+/).filter(x=>x&&x!=='or'&&x!=='oder'),a=vfAllowed(v,i);
 return !!t.length&&t.every(x=>a.includes(x));
}
const vfMeanings=v=>vfDe(v).split(',').map(x=>x.trim());
const vfBare=m=>m.replace(/\([^)]*\)/g,'').trim();
/* Alle Verben, die zur Vorgabe passen (z. B. «sagen»: say und tell) */
function vfAlts(v,given){
 if(given.some(Boolean))return VERBS.filter(c=>c===v||given.every((g,i)=>!g||vfForms(c)[i]===vfForms(v)[i]));
 const own=vfMeanings(v).filter(m=>!m.includes('('));
 return VERBS.filter(c=>c===v||vfMeanings(c).some(m=>own.includes(vfBare(m))));
}
function vfItem(v,k){
 let given=[true,false,false];
 if(k==='vfd')given=[false,false,false];
 else if(k==='vf1'){const i=Math.floor(Math.random()*3);given=[0,1,2].map(x=>x===i)}
 else if(k==='vf2'){const i=Math.floor(Math.random()*3);given=[0,1,2].map(x=>x!==i)}
 const instr=k==='vfd'?L('Schreibe die drei englischen Formen.','Write the three English forms.'):k==='vf2'?L('Schreibe die fehlende Form.','Write the missing form.'):L('Schreibe die zwei fehlenden Formen.','Write the two missing forms.');
 return {type:'forms',kind:k,instr,given,v:v.b,irr:v.irr,forms:vfForms(v),de:vfDe(v),showDe:k==='vfd'||VF.de,sol:vfSol(v),
  why:v.irr?L('Unregelmässiges Verb: Diese Formen lernt man auswendig.','Irregular verb: learn these forms by heart.'):L('Regelmässiges Verb: past simple und past participle enden auf -ed (Schreibweise beachten).','Regular verb: past simple and past participle end in -ed (watch the spelling).')};
}
const vfVerb=it=>VERBS.find(v=>v.b===it.v);
/* Am längsten nicht geübte Verben zuerst */
function vfPick(irr,used){
 let pool=VERBS.filter(v=>!!v.irr===irr&&!used.has(v.b));
 if(!pool.length){used.clear();pool=VERBS.filter(v=>!!v.irr===irr)}
 const age=v=>seenMem.m[seenId({sol:vfSol(v)})]||0;
 const v=shuffle(pool).sort((a,b)=>age(a)-age(b))[0];used.add(v.b);return v;
}
/* n Aufgaben im gewählten Verhältnis; vorhandene Aufgaben (Übungsfolien) bleiben */
function vfBuild(n,kinds,keep=[]){
 if(!kinds.length)kinds=['vfb'];
 const exact=n*VF.mix/100,nIrr=Math.floor(exact)+(Math.random()<exact%1?1:0);
 const oi=keep.filter(x=>x.irr).slice(0,nIrr),or=keep.filter(x=>!x.irr).slice(0,n-nIrr);
 const used=new Set(oi.concat(or).map(x=>x.v));
 const flags=shuffle(Array.from({length:n-oi.length-or.length},(_,i)=>i<nIrr-oi.length));
 let bag=[];
 return oi.concat(or,flags.map(irr=>{if(!bag.length)bag=shuffle(kinds);return vfItem(vfPick(irr,used),bag.pop())}));
}
(()=>{
 const types=()=>[
  {k:'vfb',icon:'1️⃣',label:L('Grundform steht','Base form given'),desc:L('go → went, gone','go → went, gone')},
  {k:'vfd',icon:'🇩🇪',label:L('Nur Deutsch','German only'),desc:L('gehen → go, went, gone','gehen → go, went, gone')},
  {k:'vf1',icon:'🎲',label:L('Irgendeine Form steht','Any one form given'),desc:L('went → die zwei anderen','went → the other two')},
  {k:'vf2',icon:'🧩',label:L('Zwei Formen stehen','Two forms given'),desc:L('go, gone → went','go, gone → went')}];
 const gen={};VF_KEYS.forEach(k=>gen[k]=()=>vfBuild(1,[k])[0]);
 TOPICS.push({id:'zvf',grp:'zeiten',ord:6,ic:'🔤',feat:1,types,typeDef:['vfb'],gen,subs:()=>[],
  name:()=>L('Verbformen','Verb forms'),desc:()=>L('go – went – gone: die drei Formen üben','go – went – gone: practise the three forms'),
  lvDesc:()=>'',build:vfBuild,custom:()=>vfSetup(),
  rules:()=>[
   [L('Die drei Formen','The three forms'),'<table><tr><th>'+vfCols().join('</th><th>')+'</th></tr><tr><td>go</td><td>went</td><td>gone</td></tr><tr><td>work</td><td>worked</td><td>worked</td></tr></table>',L('Past simple: <i>I <b>went</b> home yesterday.</i> Past participle: <i>I have <b>gone</b> home.</i>','Past simple: <i>I <b>went</b> home yesterday.</i> Past participle: <i>I have <b>gone</b> home.</i>')],
   [L('Regelmässige Verben','Regular verbs'),L('Sie bekommen <b>-ed</b>. Achte auf die Schreibweise.','They take <b>-ed</b>. Watch the spelling.'),'live → lived · study → studied · stop → stopped'],
   [L('Unregelmässige Verben','Irregular verbs'),L('Sie haben eigene Formen, die man auswendig lernt. Die ganze Liste findest du oben unter «Verben».','They have their own forms, which you learn by heart. You find the full list under «Verbs» at the top.'),'see – saw – seen · buy – bought – bought']
  ]});
})();
const vfMixHtml=m=>`<input type="range" class="vf-range" min="0" max="100" step="10" value="${m}" aria-label="${L('Anteil unregelmässiger Verben','Share of irregular verbs')}"><div class="vf-mixlab">${vfMixLab(m)}</div>`;
const vfMixLab=m=>`<b>${m} %</b> ${L('unregelmässig','irregular')} · <b>${100-m} %</b> ${L('regelmässig','regular')}`;
const vfDeBtn=on=>`<button class="chip ${on?'on':''}" data-vfde="1">${on?'☑':'☐'} ${L('Deutsche Bedeutung anzeigen','Show German meaning')}</button>`;
function vfSetup(){
 screen='prac';items=[];setHeader();
 const st=ST.zvf,g=grpOf(topic);
 app.innerHTML=`<button class="btn-link" id="homeBtn">‹ ${topic.name()}</button>
 <div class="thead" style="--c:${g.c}"><span class="ic">${topic.ic}</span><div><h1>${L('Üben','Practise')}: ${topic.name()}</h1><p>${topic.desc()}</p></div></div>${tabsBar('prac')}
 <div class="card"><h2>1 · ${L('Welche Verben?','Which verbs?')}</h2>${vfMixHtml(VF.mix)}</div>
 <div class="card"><h2>2 · ${L('Was steht da?','What is given?')}</h2>
  <div class="modes">${topic.types().map(m=>`<button class="mode ${st.types.includes(m.k)?'on':''}" data-m="${m.k}"><b>${m.icon} ${m.label}</b><small>${m.desc}</small></button>`).join('')}</div>
  <div class="chips" style="margin-top:10px">${vfDeBtn(VF.de)}</div></div>
 <div class="card"><h2>3 · ${L('Anzahl Aufgaben','Number of exercises')}</h2>
  <div class="seg">${[5,10,20,0].map(n=>`<button class="${S.count===n?'on':''}" data-n="${n}">${n||'∞'}</button>`).join('')}</div>
  <label class="cntown">${L('oder eigene Zahl:','or your own number:')} <input id="cntIn" type="number" inputmode="numeric" min="1" max="200" placeholder="z. B. 12" value="${[5,10,20,0].includes(S.count)?'':S.count}"></label></div>
 <button class="primary" id="start">${L("Los geht's →","Let's go →")}</button>
 <button class="secondary" id="sheetBtn" style="margin-top:10px">${L('🖨 Arbeitsblatt (Vorschau, PDF / Druck)','🖨 Worksheet (preview, PDF / print)')}</button>
 <p class="err" id="err"></p>`;
 app.querySelector('.vf-range').oninput=e=>{VF.mix=+e.target.value;app.querySelector('.vf-mixlab').innerHTML=vfMixLab(VF.mix)};
 app.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='homeBtn')return renderSetup();
  if(b.dataset.m){const k=b.dataset.m;st.types=st.types.includes(k)?st.types.filter(x=>x!==k):VF_KEYS.filter(x=>x===k||st.types.includes(x))}
  else if(b.dataset.vfde)VF.de=!VF.de;
  else if(b.dataset.n!==undefined)S.count=+b.dataset.n;
  else if(b.id==='start')return start();
  else if(b.id==='sheetBtn')return openSheet();
  else return;
  const y=window.scrollY;vfSetup();window.scrollTo(0,y);
 };
}
/* --- Aufgabe am Bildschirm --- */
function vfTaskHtml(it){
 const c=vfCols();
 return `<p class="instr">${it.instr}</p>${it.showDe?`<p class="vf-de">${esc(it.de)}</p>`:''}<div class="vf-grid">${it.forms.map((f,i)=>`<label class="vf-cell"><small>${c[i]}</small>${it.given[i]?`<b>${esc(f)}</b>`:`<input class="tin" data-vf="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`}</label>`).join('')}</div>`;
}
function vfBindTask(){
 const a=[...app.querySelectorAll('[data-vf]')];
 a.forEach((x,k)=>x.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();if(answered)return next();if(a[k+1])a[k+1].focus();else check()});
 if(FINE&&a[0])a[0].focus();
}
function vfCheck(it){
 const inps=[...app.querySelectorAll('[data-vf]')];
 if(!inps.some(x=>x.value.trim())){inps[0].focus();return}
 const hits=v=>inps.filter(x=>vfOk(v,+x.dataset.vf,x.value)).length;
 /* das passendste Verb zählt; alle Felder müssen zum selben Verb gehören */
 let best=vfVerb(it);vfAlts(best,it.given).forEach(c=>{if(hits(c)>hits(best))best=c});
 const ok=hits(best)===inps.length;
 if(!(testMode&&!UT.fb))inps.forEach(x=>x.classList.add(vfOk(best,+x.dataset.vf,x.value)?'right':'wrong'));
 inps.forEach(x=>x.readOnly=true);
 const got=hits(best);
 done(ok,it.forms.map((f,i)=>{const x=inps.find(y=>+y.dataset.vf===i);return x?(x.value.trim()||'…'):f}).join(' – '));
 results[results.length-1].got=got; /* Teilpunkte im Test */
}
/* --- Arbeitsblatt und Beamer --- */
const vfSheet=(it,n,p)=>`<div class="t vfs"><div class="vfr vfh"><span></span>${vfCols().map(x=>`<span>${x}</span>`).join('')}<span>${L('Deutsch','German')}</span></div><div class="vfr"><span><span class="n">${n}.</span></span>${it.forms.map((f,i)=>it.given[i]?`<b>${esc(f)}</b>`:'<i></i>').join('')}<em>${it.showDe?esc(it.de):''}${p?` <b>(${p} ${L('P.','pts')})</b>`:''}</em></div></div>`;
const vfSlide=(it,shown)=>(it.showDe?`<p class="fl-ins">${esc(it.de)}</p>`:'')+`<div class="vf-grid vf-big">${it.forms.map((f,i)=>`<div class="vf-cell"><small>${vfCols()[i]}</small>${it.given[i]?`<b>${esc(f)}</b>`:shown?`<b class="vf-sol">${esc(f)}</b>`:'<b>______</b>'}</div>`).join('')}</div>`;
const vfShort=it=>it.forms.map((f,i)=>it.given[i]?f:'___').join(' – ')+(it.showDe?' ('+it.de+')':'');

(()=>{const s=document.createElement('style');s.textContent=`
.tile.feat[data-topic="zvf"]{background:linear-gradient(135deg,#0f766e,#2bb3a3)!important}
.vf-range{width:100%;height:32px;accent-color:var(--accent)}.vf-mixlab{text-align:center}
.vf-de{margin:0 0 10px;font-size:20px;font-weight:700}
.vf-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}
.vf-cell{display:flex;flex-direction:column;gap:4px;min-width:0}.vf-cell small{color:var(--muted);font-size:13px;line-height:1.2;min-height:2.4em}
.vf-cell b{font-size:20px;padding:8px 4px;overflow-wrap:anywhere}
.vf-cell input{width:100%;box-sizing:border-box;font:inherit;font-size:19px;border:0;border-bottom:3px solid var(--accent);background:#f1f4fe;border-radius:6px 6px 0 0;padding:8px 6px;color:var(--ink)}
.vf-cell input.right{border-color:var(--ok);background:var(--okbg)}.vf-cell input.wrong{border-color:var(--bad);background:var(--badbg)}
.vf-big{gap:3vw;margin-top:.8em}.vf-big small{font-size:clamp(14px,2vw,24px)}.vf-big b{font-size:clamp(24px,4.6vw,58px)}.vf-big .vf-sol{color:var(--ok)}
.vfs{margin:0 0 6px!important}.vfr{display:grid;grid-template-columns:2.2em repeat(3,1fr) 1.1fr;gap:10px;align-items:end;min-height:1.9em}
.vfr i{border-bottom:1px solid #555;height:1.4em}.vfr em{font-size:12px;color:#555;font-style:normal}.vfr .n{margin:0}
.vfh{font-size:11px;font-weight:700;color:#555;text-transform:uppercase}.vfs+.vfs .vfh{display:none}
`;document.head.appendChild(s)})();
