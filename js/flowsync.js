/* ===== Abläufe der Test-Werkstatt speichern: immer auf dem Gerät, mit Lehrer-Login zusätzlich im Konto =====
   Firestore: users/{uid}/englishlabFlows/{id} = {u: Änderungszeit, del: gelöscht, json: Ablauf}. Die neuere Fassung gewinnt. */
const FS_KEY='el-flows',FS_DEL='el-flows-del',FS_OWN='el-flows-owner';
const FSY={uid:null,ref:null,unsub:null,state:'local',err:'',sig:{},loading:false};
const fsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const fsPut=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fsSig=f=>JSON.stringify([f.title,f.blocks]);
function fsyncRead(){const a=fsGet(FS_KEY,[]);a.forEach(f=>{f.u=f.u||1;FSY.sig[f.id]=fsSig(f)});return a}
function fsyncSave(){
 if(!FL.flows)return;
 const keep=FL.flows.filter(f=>f.blocks.length||f.title||f.u),changed=[];
 keep.forEach(f=>{const s=fsSig(f);if(FSY.sig[f.id]!==s){FSY.sig[f.id]=s;f.u=Date.now();changed.push(f)}});
 fsPut(FS_KEY,keep);changed.forEach(fsPush);
}
function fsyncDelete(f){
 if(!f.u&&!f.blocks.length&&!f.title)return;
 const del=fsGet(FS_DEL,{}),u=Date.now();del[f.id]=u;fsPut(FS_DEL,del);delete FSY.sig[f.id];
 fsWrite(f.id,{u,del:true,json:''});
}
const fsPush=f=>fsWrite(f.id,{u:f.u,del:false,json:JSON.stringify(f)});
function fsWrite(id,data){
 if(!FSY.ref)return;
 FSY.ref.doc(id).set(data).then(()=>fsState('ok')).catch(e=>fsState('err',e.code||e.message));
}
function fsState(s,err){FSY.state=s;FSY.err=err||'';const el=document.getElementById('flSync');if(el)el.textContent=fsyncText()}
function fsyncText(){
 if(!T.user)return L('💾 Nur auf diesem Gerät gespeichert (ohne Login).','💾 Saved on this device only (not logged in).');
 if(FSY.state==='ok')return L('☁️ In deinem Lehrer-Konto gespeichert.','☁️ Saved in your teacher account.');
 if(FSY.state==='err')return L('⚠️ Speichern im Konto klappt nicht','⚠️ Saving to your account failed')+(FSY.err?' ('+FSY.err+')':'')+L('. Auf diesem Gerät ist alles gespeichert.','. Everything is saved on this device.');
 return L('… Verbinde mit deinem Konto','… Connecting to your account');
}
/* Firestore wird erst für angemeldete Lehrpersonen geladen */
function fsLib(){
 if(firebase.firestore)return Promise.resolve();
 return new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/firebase-firestore-compat.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('offline'))};document.head.appendChild(s)});
}
function fsyncStop(){if(FSY.unsub)FSY.unsub();FSY.unsub=FSY.ref=FSY.uid=null;FSY.state='local'}
function fsyncStart(){
 if(!T.user||T.demo){fsyncStop();return}
 const uid=T.user.uid;if(FSY.uid===uid&&FSY.unsub)return;if(FSY.loading)return;
 fsyncStop();FSY.loading=true;fsState('wait');
 /* anderes Konto auf demselben Gerät: dessen Abläufe nicht übernehmen */
 const owner=fsGet(FS_OWN,'');
 if(owner&&owner!==uid){fsPut(FS_KEY+'-'+owner,fsGet(FS_KEY,[]));fsPut(FS_KEY,fsGet(FS_KEY+'-'+uid,[]));fsPut(FS_DEL,{});FSY.sig={};FL.flows=fsyncRead();if(!FL.flows.length)FL.flows=[flNew()];FL.cur=FL.flows[0];FL.editing=null;if(screen==='flows')setTimeout(renderFlows,0)}
 fsPut(FS_OWN,uid);
 fsLib().then(()=>{
  FSY.loading=false;if(!T.user||T.user.uid!==uid)return;
  FSY.uid=uid;FSY.ref=firebase.firestore().collection('users').doc(uid).collection('englishlabFlows');
  FSY.unsub=FSY.ref.onSnapshot({includeMetadataChanges:true},fsMerge,e=>{fsState('err',e.code||e.message);FSY.unsub=null});
 }).catch(e=>{FSY.loading=false;fsState('err',e.message)});
}
function fsMerge(snap){
 if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
 const del=fsGet(FS_DEL,{}),remote={};snap.forEach(d=>remote[d.id]=d.data());
 let changed=false;
 Object.entries(remote).forEach(([id,r])=>{
  const i=FL.flows.findIndex(f=>f.id===id),loc=FL.flows[i];
  if(r.del){if(loc&&(loc.u||0)<=r.u){FL.flows.splice(i,1);delete FSY.sig[id];changed=true}return}
  if((del[id]||0)>=r.u){fsWrite(id,{u:del[id],del:true,json:''});return}
  if(loc&&(loc.u||0)>=r.u)return;
  let f;try{f=JSON.parse(r.json)}catch(e){return}
  if(!f.blocks.every(b=>flT(b.tid)))return;
  f.u=r.u;FSY.sig[id]=fsSig(f);if(loc)FL.flows[i]=f;else FL.flows.push(f);changed=true;
 });
 /* was nur hier oder hier neuer ist, ins Konto schreiben */
 FL.flows.filter(f=>f.u&&(!remote[f.id]||remote[f.id].u<f.u)).forEach(fsPush);
 fsState('ok');
 if(!changed)return;
 /* leere Platzhalter entfernen und den bisher offenen Ablauf behalten */
 const curId=FL.cur&&FL.cur.id,curEmpty=FL.cur&&!FL.cur.u&&!FL.cur.blocks.length&&!FL.cur.title;
 if(FL.flows.length>1&&curEmpty)FL.flows=FL.flows.filter(f=>f!==FL.cur);
 if(!FL.flows.length)FL.flows=[flNew()];
 FL.cur=FL.flows.find(f=>f.id===curId)||FL.flows[0];FL.editing=null;FL.open.clear();
 fsPut(FS_KEY,FL.flows.filter(f=>f.blocks.length||f.title||f.u));
 if(screen==='flows'&&!document.getElementById('flShow'))renderFlows();
}
