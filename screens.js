/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// شاشات مستقلة: كل قسم/تفصيل يفتح وحده من الأعلى، مع زر رجوع بارز،
// ورجوع المتصفح/الهاتف عبر history، واستعادة موضع التمرير ونماذج الشاشة السابقة.
(function(){
"use strict";
const style=document.createElement("style");
style.textContent=`
.back,.screen-back{position:sticky;top:8px;z-index:30;display:inline-block;background:var(--gold);color:#241a05;
 border-color:var(--gold);font-weight:800;font-size:19px;padding:10px 22px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
body.screen-detail .app-logo,body.screen-detail footer.about-app{display:none!important}
#app{min-height:60dvh}
.screen-loading{padding:28px 8px;text-align:center;font-weight:800}
.screen-title{margin-top:10px}
.screen-detail-card{margin-top:14px}
`;
document.head.appendChild(style);

let navStack=[],navIndex=-1,current=null,suppress=false,renderSeq=0,navBusy=false;
const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
function relevantState(){
 return {view:state.view,fileId:state.fileId||null,tab:state.tab||null,
  preview:state.preview||null,bookStudy:state.bookStudy||null,passage:state.passage||null,
  topic:state.topic||null,naveTopic:state.naveTopic==null?null:state.naveTopic,
  chronoDay:state.chronoDay||null,cmpTab:state.cmpTab||null,
  compareSel:state.compareSel||null,chapterSel:state.chapterSel||null,
  searchQuery:state.searchQuery||"",topicQuery:state.topicQuery||"",
  topicListScroll:state.topicListScroll||0,
  restoreTopicScroll:state.restoreTopicScroll==null?null:state.restoreTopicScroll};
}
function stateKey(s){return "state:"+JSON.stringify(s||relevantState());}
function isRootState(s){return (s.view==="home"||s.view==="study")&&!s.topic&&s.naveTopic==null;}
const backHtml=`<button type="button" class="screen-back" data-screen-back="1" aria-label="رجوع إلى الشاشة السابقة">→ رجوع</button>`;

function captureForm(entry){
 if(!entry)return;
 entry.scroll=window.scrollY||0;
 const data={};
 document.querySelectorAll("#app input[id],#app select[id],#app textarea[id],#app [data-plan],#app [data-edit]").forEach(el=>{
  if(el.type==="password"||el.type==="file")return;
  const k=el.id?"#"+el.id:(el.dataset.plan?'[data-plan="'+el.dataset.plan+'"]':'[data-edit="'+el.dataset.edit+'"]');
  data[k]={value:el.value,checked:!!el.checked};
 });
 entry.form=data;
}
function restoreForm(entry){
 if(!entry||!entry.form)return;
 const first=["#ogLang","#book","#pb","#chBook","#cmpBook","#opBook","#ogBook"];
 const entries=Object.entries(entry.form).sort(([a],[b])=>{
  const ia=first.indexOf(a),ib=first.indexOf(b);
  return (ia<0?99:ia)-(ib<0?99:ib);
 });
 for(const [k,v] of entries){
  const el=document.querySelector("#app "+k);
  if(!el)continue;
  if(el.type==="checkbox"||el.type==="radio")el.checked=!!v.checked;
  else if(v.value!=null)el.value=v.value;
  if(first.includes(k))el.dispatchEvent(new Event("change",{bubbles:true}));
 }
 // إعادة القيم بعد أن تعيد قوائم الإصحاحات بناء خياراتها
 for(const [k,v] of entries){
  const el=document.querySelector("#app "+k);
  if(el&&el.type!=="checkbox"&&el.type!=="radio"&&v.value!=null)el.value=v.value;
 }
 for(const [k] of entries){
  if(!k.startsWith("[data-edit"))continue;
  const el=document.querySelector("#app "+k);
  if(el)el.dispatchEvent(new Event("input",{bubbles:true}));
 }
 for(const id of ["bf","topicQ","chronoQ","tlBigQ","varQ","bankQ","fileSearch","lexQ",
   "refSearch","apoSearch","stSearch"]){
  const el=document.querySelector("#app #"+id);
  if(el&&el.value)el.dispatchEvent(new Event("input",{bubbles:true}));
 }
 // تصفيات القوائم: بعد استعادة الاختيار أعد رسم القائمة لتطابق الاختيار الظاهر
 for(const id of ["refCat","apoCat","apoTopic","apoMine","stKind","stTopic","stPlaceF","stMine"]){
  const el=document.querySelector("#app #"+id);
  if(el)el.dispatchEvent(new Event("change",{bubbles:true}));
 }
}
function postProcess(entry,mode){
 const app=$("#app");if(!app)return;
 if(!entry.root&&!app.querySelector(".back,.screen-back"))
  app.insertAdjacentHTML("afterbegin",backHtml);
 const offline=app.querySelector("#offlineCard");
 if(offline&&entry.kind==="state"&&(state.view==="home"||state.view==="study")){
  const html=offline.outerHTML;
  const card=document.createElement("div");card.className="card";
  card.innerHTML=`<h2>⬇️ التحميل دون إنترنت</h2>
   <p class="mut">حمّل بيانات التطبيق على هاتفك لتستخدمه كاملاً بلا إنترنت.</p>
   <button type="button" class="primary" id="openOffline">افتح التحميل دون إنترنت</button>`;
  offline.replaceWith(card);
  card.querySelector("#openOffline").onclick=()=>openScreen("التحميل دون إنترنت",html,
   ()=>{if(typeof wireOffline==="function")wireOffline();},{key:"offline"});
 }
 const q=app.querySelector("#q");
 if(q&&state.searchQuery)q.value=state.searchQuery;
 const staleMsg=app.querySelector("#msg");
 if(staleMsg&&staleMsg.textContent.includes("جارٍ تجهيز ملف العظة"))staleMsg.textContent="";
 restoreForm(entry);
 if(typeof window.__enhanceScreen==="function"){
  try{window.__enhanceScreen(entry,app,mode);}catch(e){console.warn(e);}
 }
}
async function showEntry(entry,mode){
 const seq=++renderSeq;current=entry;navBusy=true;
 if(document.body)document.body.classList.toggle("screen-detail",!entry.root);
 // شاشة مستقلة فعلًا: امسح محتوى الشاشة السابقة فورًا واصعد للأعلى قبل أي رسم غير متزامن
 const appEl=$("#app");
 if(appEl){appEl.innerHTML=(entry.root?"":backHtml)+'<p class="screen-loading" aria-live="polite">جارٍ فتح الشاشة…</p>';appEl.dataset.screenKey=entry.key||"";}
 window.scrollTo({top:mode==="restore"||mode==="preserve"?(entry.scroll||0):0,behavior:"instant"});
 // الكتم للاستدعاء المتزامن الأول فقط (حتى لا تُسجَّل العروض الداخلية مرتين)،
 // ولا يبتلع نقرة مستخدم أثناء اكتمال رسم غير متزامن.
 suppress=true;
 let renderPromise;
 try{renderPromise=entry.render();}
 finally{suppress=false;}
 await renderPromise;
 if(seq!==renderSeq){
  // رسم قديم غير متزامن كتب فوق شاشة أحدث (رجوع سريع): أعد عرض الحالية
  if(current&&current!==entry&&!entry.__raceFixed){entry.__raceFixed=true;await showEntry(current,"restore");}
  return;
 }
 postProcess(entry,mode);
 navBusy=false;
 const y=mode==="restore"||mode==="preserve"?(entry.scroll||0):0;
 if(mode==="top"){
  const target=document.querySelector("#app .screen-back,#app .back,#app h1");
  if(target&&target.focus)setTimeout(()=>target.focus({preventScroll:true}),0);
 }
 requestAnimationFrame(()=>window.scrollTo({top:y,behavior:"instant"}));
 setTimeout(()=>{if(seq===renderSeq)window.scrollTo({top:y,behavior:"instant"});},60);
 setTimeout(()=>{if(seq===renderSeq)window.scrollTo({top:y,behavior:"instant"});},250);
}
function commit(entry,replace){
 if(current&&current!==entry)captureForm(current);
 if(replace&&navIndex>=0){
  entry.historyPushed=!!(current&&current.historyPushed);
  navStack[navIndex]=entry;
  try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
 }else{
  navStack=navStack.slice(0,navIndex+1);
  navStack.push(entry);navIndex=navStack.length-1;
  try{history.pushState({__screenIndex:navIndex},"","#/screen/"+navIndex);entry.historyPushed=true;}
  catch(e){entry.historyPushed=false;}
 }
 current=entry;
 return entry;
}
async function jumpToExisting(key){
 for(let i=navIndex-1;i>=0;i--){
  if(navStack[i]&&navStack[i].key===key){
   captureForm(current);navIndex=i;
   navStack=navStack.slice(0,i+1);
   try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
   await showEntry(navStack[navIndex],"restore");
   return true;
  }
 }
 return false;
}
const _renderUnderlying=render;
function makeStateEntry(snap){
 const entry={kind:"state",key:stateKey(snap),root:isRootState(snap),scroll:0,
  stateSnapshot:clone(snap)};
 entry.render=async()=>{state=clone(snap);await _renderUnderlying();};
 return entry;
}
async function openScreen(title,html,wire,opts){
 opts=opts||{};
 if(opts.key&&current&&current.key===opts.key&&!opts.replace){
  await showEntry(current,"preserve");return current;
 }
 if(opts.key&&await jumpToExisting(opts.key))return current;
 const entry={kind:"custom",key:opts.key||("custom:"+title+":"+Date.now()),
  title:title,root:false,scroll:0,underlyingKey:current?current.key:null,
  returnOnRender:!!opts.returnOnRender,stateSnapshot:clone(relevantState())};
 entry.render=async()=>{
  const app=$("#app");
  app.innerHTML=backHtml+(title?`<h1 class="screen-title">${esc(title)}</h1>`:"");
  if(html instanceof Node)app.appendChild(html);
  else if(Array.isArray(html))html.forEach(n=>{if(n instanceof Node)app.appendChild(n);});
  else app.insertAdjacentHTML("beforeend",html||"");
  if(wire)await wire(app);
 };
 commit(entry,!!opts.replace);
 entry.returnScroll=(navStack[navIndex-1]&&navStack[navIndex-1].scroll)||0;
 await showEntry(entry,"top");
 return entry;
}
window.openScreen=openScreen;

render=async function(){
 if(suppress)return _renderUnderlying();
 const snap=relevantState(),key=stateKey(snap);
 if(current&&current.kind==="state"&&current.key===key){
  captureForm(current);current.stateSnapshot=clone(snap);
  await showEntry(current,"preserve");return;
 }
 // الذهاب إلى الرئيسية/الدراسة من داخل قسم: شاشة مستقلة جديدة بزر رجوع،
 // لا قفزة تقطع المكدس وتضيّع مكان المستخدم.
 const rootFromDetail=isRootState(snap)&&current&&(!current.root||current.key!==key);
 // القفز لشاشة سابقة بنفس المفتاح للجذور فقط؛ وإلا انهار المكدس
 // ورجع المستخدم متخطيًا الشاشة التي فتح منها التفصيل.
 if(!rootFromDetail&&isRootState(snap)&&await jumpToExisting(key))return;
 if(current&&current.kind==="custom"&&current.returnOnRender&&current.underlyingKey===key){
  const entry=makeStateEntry(snap);entry.scroll=current.returnScroll||0;
  // إعادة رسم للرئيسية/الدراسة من داخل قسم: تبقى شاشة مستقلة بزر رجوع
  // ما دام مكدس التنقل أعمق من الجذر، حتى لا يختفي الرجوع فجأة.
  if(entry.root&&navIndex>0){entry.root=false;entry.isRootView=true;}
  commit(entry,true);await showEntry(entry,"restore");return;
 }
 const entry=makeStateEntry(snap);
 if(rootFromDetail){entry.root=false;entry.isRootView=true;}
 commit(entry);
 await showEntry(entry,"top");
};

function wrapDirect(name,keyFn){
 const orig=window[name];
 if(typeof orig!=="function")return;
 window[name]=async function(app){
  if(suppress)return orig(app);
  const snap=relevantState(),key=keyFn(snap);
  if(current&&current.key===key){
   captureForm(current);current.stateSnapshot=clone(snap);
   await showEntry(current,"preserve");return;
  }
  const entry={kind:"direct",key:key,root:false,scroll:0,stateSnapshot:clone(snap)};
  entry.render=async()=>{state=clone(snap);await orig($("#app"));};
  commit(entry);await showEntry(entry,"top");
 };
}
wrapDirect("renderCompare",s=>"direct:compare:"+JSON.stringify([s.cmpTab,s.compareSel]));
wrapDirect("renderChrono",s=>"direct:chrono:"+JSON.stringify(s.chronoDay));
wrapDirect("renderTimelineBig",()=>"direct:timelineBig");
wrapDirect("renderVariants",()=>"direct:variants");

const _doSearchUnderlying=doSearch;
doSearch=async function(raw){
 state.searchQuery=raw||"";
 if(norm(raw).length<2){toast("اكتب كلمة من حرفين على الأقل.");return;}
 // البحث يُعاد تشغيله عند كل عرض للشاشة (ومنها الرجوع إليها) فلا تبقى «جارٍ البحث…»
 await openScreen("نتائج البحث",
  `<div class="card"><h2>نتائج البحث عن «${esc(raw)}»</h2><div id="searchOut"><p class="mut">جارٍ البحث…</p></div></div>`,
  async()=>{await _doSearchUnderlying(raw);},{key:"search:"+raw});
};

const _offlineCoreFilesScreens=offlineCoreFiles;
offlineCoreFiles=function(){
 const list=_offlineCoreFilesScreens();
 return list.concat(["screens.js","ui.js","ai.js"].filter(x=>!list.includes(x)));
};

async function goBack(){
 if(navIndex<=0||navBusy)return false;
 if(current&&current.historyPushed&&history.state&&history.state.__screenIndex===navIndex){
  navBusy=true;
  history.back();
  // إن لم يصل popstate (حالة تاريخ غير متطابقة) اصعد داخليًا حتى لا يعلق الرجوع
  setTimeout(async()=>{
   if(navBusy&&history.state&&history.state.__screenIndex===navIndex){
    navBusy=false;
    captureForm(current);navIndex--;
    try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
    await showEntry(navStack[navIndex],"restore");
   }
  },350);
  return true;
 }
 captureForm(current);navIndex--;
 try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
 await showEntry(navStack[navIndex],"restore");
 return true;
}
window.screenBack=goBack;
document.addEventListener("click",e=>{
 const b=e.target.closest?e.target.closest(".back,.screen-back,#cmpBack,#origBack,#chronoBack"):null;
 if(!b||navIndex<=0)return;
 e.preventDefault();e.stopPropagation();goBack();
},true);
window.addEventListener("popstate",async e=>{
 const pulpit=document.querySelector("#pulpit");
 const target=e.state&&typeof e.state.__screenIndex==="number"?e.state.__screenIndex:null;
 if(pulpit&&target===navIndex){
  const close=document.querySelector("#pClose");
  if(close)close.click();else pulpit.remove();
  return;
 }
 if(target==null||target===navIndex||!navStack[target]){navBusy=false;return;}
 captureForm(current);navIndex=target;
 await showEntry(navStack[navIndex],"restore");
});
window.addEventListener("hashchange",async()=>{
 const m=String(location.hash||"").match(/^#\/screen\/(\d+)$/);
 if(!m)return;
 const target=+m[1];
 if(target===navIndex)return;
 if(!navStack[target]){
  try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
  return;
 }
 captureForm(current);navIndex=target;
 try{history.replaceState({__screenIndex:navIndex},"","#/screen/"+navIndex);}catch(e){}
 await showEntry(navStack[navIndex],"restore");
});
// وضع المنبر: طبقة كاملة، وزر رجوع الهاتف يغلقها وحدها
if(window.MutationObserver){
 const mo=new MutationObserver(muts=>{
  for(const m of muts)for(const n of m.addedNodes)
   if(n&&n.id==="pulpit"){
    try{history.pushState({__screenIndex:navIndex,pulpit:true},"","#/screen/"+navIndex);}catch(e){}
   }
 });
 mo.observe(document.body,{childList:true});
 document.addEventListener("click",e=>{
  if(e.target&&e.target.id==="pClose")
   setTimeout(()=>{try{history.back();}catch(err){}},0);
 },true);
}
// البطاقات القابلة للطي (كلمات/شواهد/فروق/حقوق) تفتح شاشة مستقلة لا أسفل المحتوى
document.addEventListener("click",e=>{
 const sum=e.target.closest?e.target.closest("details>summary"):null;
 if(!sum||sum.closest("[data-screen-detail]"))return;
 if(e.target.closest("button,a,input,select,textarea"))return;
 e.preventDefault();e.stopPropagation();
 const d=sum.parentElement.cloneNode(true);
 d.open=true;d.setAttribute("data-screen-detail","1");
 const title=(sum.textContent||"").replace(/\s+/g," ").trim().slice(0,90);
 openScreen(title,d.outerHTML,root=>{
  if(typeof wireStudyLinks==="function")wireStudyLinks(root);
  if(typeof wireOriginal==="function")wireOriginal(root);
  if(typeof origWireVerseLists==="function")origWireVerseLists(root);
  if(typeof wireSermonRef==="function")wireSermonRef(root);
  root.querySelectorAll("[data-sermonref2]").forEach(b=>b.onclick=async()=>{
   const [code,ch,from,to]=b.dataset.sermonref2.split("|");
   const f=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"عظة أحد",focus:""});
   files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);
  });
  root.querySelectorAll("[data-cmpcompare]").forEach(b=>b.onclick=()=>{
   const [code,ch,v]=b.dataset.cmpcompare.split("|");
   state.compareSel={code,ch:+ch,from:+v,to:+v};state.view="compare";render();window.scrollTo(0,0);
  });
  root.querySelectorAll("[data-copyword]").forEach(b=>b.onclick=async()=>{
   const w=(typeof _wordCards!=="undefined")?_wordCards[+b.dataset.copyword]:null;
   if(w&&typeof wordCardText==="function"){await navigator.clipboard.writeText(wordCardText(w));toast("نُسخت بطاقة الكلمة");}
  });
 },{key:"detail:"+title+":"+Date.now()});
},true);

const initial=makeStateEntry(relevantState());
navStack=[initial];navIndex=0;current=initial;
try{history.replaceState({__screenIndex:0},"","#/screen/0");initial.historyPushed=true;}
catch(e){initial.historyPushed=false;}
showEntry(initial,"top");
window.__screens={openScreen,goBack,stack:()=>navStack.map(x=>x.key),index:()=>navIndex};
})();
