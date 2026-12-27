/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan.
   طبقة الشكل والهاتف والتنقل: كل خيار في شاشة مستقلة مع رجوع. */
(function(){
"use strict";
const THEME_KEY="sermon-theme";
const root=document.documentElement;
function preferredTheme(){
 try{const saved=localStorage.getItem(THEME_KEY);if(saved==="light"||saved==="dark")return saved;}catch(e){}
 return window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";
}
function applyTheme(theme,persist){
 root.dataset.theme=theme;
 root.style.colorScheme=theme;
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.setAttribute("content",theme==="light"?"#f7efe0":"#17110b");
 const btn=document.querySelector("#themeToggle");
 if(btn){
  btn.setAttribute("aria-pressed",theme==="light"?"true":"false");
  btn.setAttribute("aria-label",theme==="light"?"التبديل إلى الوضع الداكن":"التبديل إلى الوضع الفاتح");
  btn.innerHTML=theme==="light"?"🌙 <span>داكن</span>":"☀️ <span>فاتح</span>";
 }
 if(persist){try{localStorage.setItem(THEME_KEY,theme);}catch(e){}}
}
applyTheme(preferredTheme(),false);

const style=document.createElement("style");
style.textContent=`
:root{color-scheme:dark;--focus:#ffd166;--shadow:0 10px 30px rgba(0,0,0,.28)}
html[data-theme="light"]{color-scheme:light;--bg:#f7efe0;--card:#fffaf0;--card2:#f3e5c8;--line:#c9a86a;
 --txt:#2b1d0e;--mut:#6d5636;--gold:#9a6200;--red:#b42318;--blue:#175cd3;--green:#067647;--focus:#7a4d00;
 --shadow:0 10px 28px rgba(91,61,18,.16)}
html{overflow-x:clip;scroll-behavior:auto}
body{min-height:100dvh;overflow-x:clip;-webkit-tap-highlight-color:transparent}
main{width:min(1120px,100%);max-width:1120px;padding:16px max(14px,env(safe-area-inset-right)) calc(76px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}
body.screen-detail main{max-width:920px}
.card,.hero{box-shadow:var(--shadow);overflow-wrap:anywhere}
html[data-theme="light"] .hero{background:linear-gradient(160deg,#fff8e8,#f3e5c8)}
html[data-theme="light"] .title-big,html[data-theme="light"] h2{color:var(--red)}
html[data-theme="light"] h3,html[data-theme="light"] .axis-title{color:var(--green)}
button,input,select,textarea,summary,.opt,.tlitem{touch-action:manipulation}
button,summary,.opt,.tlitem{min-height:48px}
button{line-height:1.45;max-width:100%;overflow-wrap:anywhere}
input,select,textarea{min-height:52px;max-width:100%}
textarea{line-height:1.8}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,
.opt:focus-visible,.tlitem:focus-visible,a:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
img,svg,video{max-width:100%;height:auto}
.row{flex-wrap:wrap}.row>*{min-width:min(150px,100%)}
.tabs{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;padding:4px 2px 10px;scroll-snap-type:x proximity;
 scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.tabs>button{flex:0 0 auto;scroll-snap-align:start;white-space:nowrap}
.table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:12px}
.table-scroll table{min-width:620px}
#themeToggle{position:fixed;top:calc(10px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left));
 z-index:60;display:inline-flex;align-items:center;gap:6px;min-height:48px;padding:8px 14px;
 background:var(--card);color:var(--txt);border:1px solid var(--gold);box-shadow:var(--shadow);font-weight:800}
.back,.screen-back{top:calc(8px + env(safe-area-inset-top));min-height:52px}
#toTop{bottom:calc(18px + env(safe-area-inset-bottom));left:calc(18px + env(safe-area-inset-left))}
.toast{bottom:calc(22px + env(safe-area-inset-bottom));max-width:calc(100vw - 32px);text-align:center}
.gado-wm{bottom:calc(12px + env(safe-area-inset-bottom));right:calc(14px + env(safe-area-inset-right));
 opacity:.58;text-shadow:0 1px 8px rgba(0,0,0,.35)}
.screen-menu{display:grid;grid-template-columns:1fr;gap:10px;margin:16px 0}
.screen-menu>h2{grid-column:1/-1;margin:12px 0 2px}
.screen-menu .filebtn,.screen-menu>button{margin:0;text-align:right;min-height:58px}
.menu-note{color:var(--mut);margin:4px 0 10px}
.mainnav button{opacity:.72;transition:opacity .18s ease,transform .18s ease,box-shadow .18s ease}
.mainnav button.on{opacity:1;background:var(--gold);color:#241a05;font-weight:900;border:2px solid var(--gold);box-shadow:0 6px 20px rgba(224,168,60,.38);transform:translateY(-2px)}
.mode-banner{max-width:760px;margin:2px auto 12px;text-align:center;background:var(--card2);border:1px solid var(--gold);border-radius:999px;padding:8px 16px;font-size:17px;animation:modeIn .35s ease}
@keyframes modeIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.file-actions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
button[aria-disabled="true"]{opacity:.55;filter:grayscale(.6);cursor:not-allowed}
.word-counter{position:sticky;top:calc(64px + env(safe-area-inset-top));z-index:25;background:var(--card2);border:2px solid var(--gold);border-radius:14px;padding:12px 14px;margin:12px 0;font-weight:900;font-size:20px;text-align:center;box-shadow:var(--shadow)}
.word-counter.in-range{border-color:var(--green);color:var(--green)}
.ai-draft-banner{border:1px solid var(--gold);background:var(--card2);border-radius:14px;padding:12px 14px;margin:12px 0}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media (min-width:760px){
 main{padding-top:24px}
 .screen-menu{grid-template-columns:repeat(2,minmax(0,1fr))}
 .mainnav{max-width:760px;margin-inline:auto}
 .card{padding:20px}
}
@media (max-width:560px){
 body{font-size:18px}
 main{padding-inline:12px}
 h1{font-size:28px}.hero h2{font-size:27px}.title-big{font-size:27px}
 .mainnav{gap:8px}.mainnav button{font-size:19px;padding:14px 6px}
 .row{gap:8px}.row>*{flex:1 1 140px}
 button{padding-inline:14px}
 #themeToggle span{display:none}
 #themeToggle{padding-inline:12px}
 .app-logo{width:118px;height:118px}
}
@media (prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}
}
@media print{
 #themeToggle,#toTop,.gado-wm,.back,.screen-back,.toast,footer.about-app{display:none!important}
 body{background:#fff;color:#111}main{max-width:none;padding:0}
}
`;
document.head.appendChild(style);

const themeBtn=document.createElement("button");
themeBtn.id="themeToggle";themeBtn.type="button";
themeBtn.onclick=()=>applyTheme(root.dataset.theme==="light"?"dark":"light",true);
document.body.appendChild(themeBtn);
applyTheme(root.dataset.theme||preferredTheme(),false);

const live=document.createElement("div");
live.id="screenLive";live.className="sr-only";live.setAttribute("aria-live","polite");
document.body.appendChild(live);
try{console.info("© 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan — https://jaberjubran58-ux.github.io/sermon-assistant/");}catch(e){}

// منع تكرار نفس الملف عند الحفظ (دون حذف أي ملف مختلف)
if(typeof saveFiles==="function"&&typeof files!=="undefined"){
 const _saveFiles=saveFiles;
 saveFiles=function(){
  const seen=new Set();
  files=files.filter(f=>{if(!f||!f.id)return true;
   if(seen.has(f.id))return false;seen.add(f.id);return true;});
  return _saveFiles();
 };
}
const sectionCache=new Map();
const cleanText=s=>String(s||"").replace(/\s+/g," ").trim();
function titleOf(node,fallback){
 const h=node.querySelector&&node.querySelector("h1,h2,h3");
 return cleanText(h?h.textContent:fallback)||fallback||"قسم";
}
function makeMenu(heading){
 const menu=document.createElement("div");
 menu.className="screen-menu";menu.setAttribute("aria-label",heading||"خيارات الشاشة");
 if(heading){const h=document.createElement("h2");h.textContent=heading;menu.appendChild(h);}
 return menu;
}
function launcher(label,onClick,className){
 const b=document.createElement("button");
 b.type="button";b.className=className||"filebtn";b.textContent=label;
 b.onclick=onClick;return b;
}
function openSection(title,nodes,key,opts){
 const box=document.createElement("div");
 box.dataset.screenSection=key||title;
 (Array.isArray(nodes)?nodes:[nodes]).forEach(n=>{if(n)box.appendChild(n);});
 const cacheKey=opts&&opts.cache?key:null;
 if(cacheKey&&sectionCache.has(cacheKey)){
  return window.openScreen(title,sectionCache.get(cacheKey),null,
   {key:"section:"+key,returnOnRender:true});
 }
 if(cacheKey)sectionCache.set(cacheKey,box);
 return window.openScreen(title,box,null,{key:"section:"+(key||title),returnOnRender:true});
}
function sectionButton(menu,title,nodes,key,opts){
 const arr=Array.isArray(nodes)?nodes:[nodes];
 arr.forEach(n=>{if(n&&n.parentNode)n.parentNode.removeChild(n);});
 const b=launcher(title,()=>openSection(title,arr,key||title,opts));
 menu.appendChild(b);return b;
}
function flattenButtons(menu,card){
 const buttons=[...card.querySelectorAll(":scope .filebtn,:scope button.filebtn")];
 if(!buttons.length)return false;
 buttons.forEach(b=>{b.classList.add("filebtn");menu.appendChild(b);});
 card.remove();return true;
}
function aboutButton(menu){
 const footer=document.querySelector("footer.about-app .card");
 if(!footer||menu.querySelector("[data-about-launcher]"))return;
 const b=launcher("ℹ️ حول التطبيق والحقوق والترخيص",()=>{
  const clone=footer.cloneNode(true);
  if(window.__features&&window.__features.sealHtml){
   const seal=document.createElement("div");
   seal.innerHTML=window.__features.sealHtml();
   clone.prepend(seal);
  }
  window.openScreen("حول التطبيق والحقوق",clone,null,{key:"about",returnOnRender:true});
 });
 b.dataset.aboutLauncher="1";menu.appendChild(b);
}
function fileSearchText(f){
 if(!f)return "";
 const title=(f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"";
 return [f.bookName,f.book,f.chapter,f.from,f.to,title,f.occasion,f.focus,f.central]
  .filter(x=>x!=null).join(" ");
}
function wireSavedFiles(app){
 const input=app.querySelector("#fileSearch");
 const saved=app.querySelector("#saved");
 if(!input||!saved)return;
 const buttons=[...saved.querySelectorAll("[data-open]")];
 // تمييز الملفات ذات العنوان نفسه بتركيزها، وإخفاء المطابق تمامًا في العرض فقط
 const byLabel=new Map(),seenSig=new Map();
 buttons.forEach(b=>{
  const f=(typeof files!=="undefined")?files.find(x=>x.id===b.dataset.open):null;
  const label=cleanText(b.textContent);
  if(!byLabel.has(label))byLabel.set(label,[]);
  byLabel.get(label).push([b,f]);
  const sig=f?JSON.stringify([f.book,f.chapter,f.from,f.to,f.occasion||"",f.focus||"",
   (f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"",f.central||""]):b.dataset.open;
  if(seenSig.has(sig)){b.dataset.duplicateHidden="1";}
  else seenSig.set(sig,b);
 });
 byLabel.forEach(group=>{
  if(group.length<2)return;
  group.forEach(([b,f])=>{
   if(f&&f.focus&&!b.textContent.includes(f.focus))
    b.textContent=cleanText(b.textContent)+" — تركيز: "+f.focus;
  });
 });
 let empty=saved.parentElement.querySelector("#fileSearchEmpty");
 if(!empty){
  empty=document.createElement("p");
  empty.id="fileSearchEmpty";empty.className="mut";empty.style.display="none";
  empty.textContent="لا ملفات مطابقة لبحثك. جرّب اسم سفر أو عنوانًا أو تركيزًا آخر.";
  saved.after(empty);
 }
 const apply=()=>{
  const q=(typeof norm==="function"?norm(input.value):input.value.trim());
  let shown=0;
  buttons.forEach(b=>{
   const f=(typeof files!=="undefined")?files.find(x=>x.id===b.dataset.open):null;
   const hay=(typeof norm==="function"?norm(fileSearchText(f)):fileSearchText(f));
   const show=!b.dataset.duplicateHidden&&(!q||hay.includes(q));
   b.style.display=show?"":"none";
   if(show)shown++;
  });
  empty.style.display=shown?"none":"";
 };
 input.oninput=apply;
 apply();
}
function dedupeSearchResults(app){
 const out=app.querySelector("#searchOut");
 if(!out)return;
 const run=()=>{
  const seen=new Map(),byLabel=new Map();
  const items=[...out.querySelectorAll("[data-file]")].map(b=>{
   const f=(typeof files!=="undefined")?files.find(x=>x.id===b.dataset.file):null;
   const sig=f?JSON.stringify([f.book,f.chapter,f.from,f.to,f.occasion||"",f.focus||"",
    (f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"",f.central||""])
    :cleanText(b.textContent);
   return {b,f,sig,label:cleanText(b.textContent).replace(/ — تركيز:.*$/,"")};
  });
  items.forEach(it=>{
   if(seen.has(it.sig)){it.b.style.display="none";it.hidden=true;}
   else{seen.set(it.sig,it);it.b.style.display="";}
  });
  items.filter(it=>!it.hidden).forEach(it=>{
   if(!byLabel.has(it.label))byLabel.set(it.label,[]);
   byLabel.get(it.label).push(it);
  });
  byLabel.forEach(group=>{
   if(group.length<2)return;
   group.forEach(it=>{
    if(it.f&&it.f.focus&&!it.b.textContent.includes(it.f.focus))
     it.b.textContent=it.label+" — تركيز: "+it.f.focus;
   });
  });
 };
 run();
 if(!out.dataset.uiDedupeObserved){
  out.dataset.uiDedupeObserved="1";
  new MutationObserver(run).observe(out,{childList:true});
 }
}
function enhanceA11y(scope){
 scope.querySelectorAll("table.cmp").forEach(t=>{
  if(t.parentElement&&t.parentElement.classList.contains("table-scroll"))return;
  const wrap=document.createElement("div");wrap.className="table-scroll";
  t.parentNode.insertBefore(wrap,t);wrap.appendChild(t);
 });
 let n=0;
 scope.querySelectorAll("label:not([for])").forEach(label=>{
  if(label.querySelector("input,select,textarea"))return;
  let control=label.nextElementSibling;
  if(control&&!control.matches("input,select,textarea"))
   control=control.querySelector&&control.querySelector("input,select,textarea");
  if(!control)return;
  if(!control.id)control.id="field-"+Date.now()+"-"+(++n);
  label.htmlFor=control.id;
 });
 scope.querySelectorAll(".opt,.tlitem").forEach(el=>{
  if(!el.hasAttribute("tabindex"))el.tabIndex=0;
  if(!el.hasAttribute("role"))el.setAttribute("role","button");
  if(!el.dataset.keyWired){
   el.dataset.keyWired="1";
   el.addEventListener("keydown",e=>{
    if(e.key==="Enter"||e.key===" "){e.preventDefault();el.click();}
   });
  }
 });
 scope.querySelectorAll("button").forEach(b=>{
  if(!cleanText(b.textContent)&&!b.getAttribute("aria-label"))
   b.setAttribute("aria-label","زر");
 });
}

function menuifyRoot(app,entry){
 const isHome=state.view==="home";
 const menu=makeMenu(isHome?"اختر ما تريد":"اختر قسم الدراسة");
 const note=document.createElement("p");
 note.className="menu-note";
 note.textContent="كل خيار يفتح في شاشة مستقلة، وزر الرجوع يعيدك إلى هنا.";
 menu.appendChild(note);
 const children=[...app.children];
 let inserted=false;
 const insertMenu=()=>{
  if(inserted)return;
  const nav=app.querySelector(".mainnav");
  const font=app.querySelector(".fontbar");
  const anchor=font||nav;
  if(anchor&&anchor.parentNode===app)anchor.after(menu);
  else app.appendChild(menu);
  inserted=true;
 };
 insertMenu();
 for(let i=0;i<children.length;i++){
  const node=children[i];
  if(!node.parentNode||node===menu)continue;
  if(node.querySelector&&node.querySelector(".mainnav"))continue;
  if(node.classList&&node.classList.contains("mainnav"))continue;
  if(node.classList&&node.classList.contains("fontbar"))continue;
  if(node.tagName==="H2"&&cleanText(node.textContent).includes("ملفات عظات")){
   const group=[node];
   if(children[i+1])group.push(children[i+1]);
   if(children[i+2])group.push(children[i+2]);
   i+=2;
   sectionButton(menu,"🗂️ ملفات عظات محفوظة",group,"saved-files");
   continue;
  }
  if(node.id==="offlineCard"||node.querySelector&&node.querySelector("#openOffline")){
   const open=node.querySelector("#openOffline");
   if(open){open.className="filebtn";open.textContent="⬇️ التحميل دون إنترنت";menu.appendChild(open);node.remove();continue;}
  }
  if(node.querySelector&&node.querySelector("#aiKey")){
   const b=launcher("🤖 الذكاء الاصطناعي المسيحي المدقق",()=>{
    if(typeof window.openAIScreen==="function")window.openAIScreen();
   });
   node.remove();menu.appendChild(b);continue;
  }
  if(node.children&&node.children.length>1&&!node.classList.contains("card")){
   const inner=[...node.children];
   let handled=false;
   inner.forEach(child=>{
    if(child.classList&&child.classList.contains("card")&&flattenButtons(menu,child)){handled=true;return;}
    if(child.classList&&(child.classList.contains("card")||child.classList.contains("banner"))){
     const t=titleOf(child,"قسم");
     const key=t.includes("شاهد")?"voice-ref":t;
     sectionButton(menu,t,child,key,{cache:t.includes("شاهد")});
     handled=true;
    }
   });
   if(handled){node.remove();continue;}
  }
  if(node.classList&&(node.classList.contains("card")||node.classList.contains("banner"))){
   const t=titleOf(node,"قسم");
   if(/أقسام الدراسة|أقسام إضافية|دراسة أعمق|وبنوك جاهزة/.test(t)&&flattenButtons(menu,node))continue;
   const key=t.includes("حدّد نص")?"sermon-form":
    t.includes("بحث شامل")?"global-search":
    t.includes("شاهد")?"voice-ref":t;
   const label=t.includes("حدّد نص")?"✍️ تحديد نص العظة وتجهيز ملفها":
    t.includes("بحث شامل")?"🔍 بحث شامل":t==="نسخ احتياطي"?"💾 تصدير واستيراد ملفاتي":t;
   sectionButton(menu,label,node,key,{cache:["sermon-form","global-search","voice-ref"].includes(key)});
   continue;
  }
  if(node.tagName==="H1"||node.tagName==="H2"){
   const next=children[i+1];
   if(next){sectionButton(menu,cleanText(node.textContent),[node,next],cleanText(node.textContent));i++;}
  }
 }
 if(window.__features)window.__features.rootButtons(menu,isHome);
 aboutButton(menu);
}

function menuifyCards(app,heading,keep){
 const menu=makeMenu(heading);
 const cards=[...app.children].filter(n=>n.classList&&n.classList.contains("card"));
 if(!cards.length)return;
 const first=cards[0];
 first.before(menu);
 cards.forEach((card,idx)=>{
  if(keep&&keep(card,idx))return;
  let t=titleOf(card,"قسم "+(idx+1));
  if(card.querySelector("#lexSearchQ"))t="🔤 بحث البطاقات العربية الغنية";
  if(card.querySelector("#strongQ"))t="🔡 قاموس سترونج الكامل";
  sectionButton(menu,t,card,"card:"+state.view+":"+idx+":"+t);
 });
 return menu;
}


// هيكل العظة: كل قسم زر يفتح شاشة مستقلة فيها زر رجوع، لا أقسام مكدسة
function structureMenu(nodes){
 const wrap=document.createElement("div");
 const menu=makeMenu("أقسام هيكل العظة");
 const note=document.createElement("p");note.className="menu-note";
 note.textContent="افتح أي قسم وحده — تحرير، عناوين، محاور، خاتمة، تنزيل، تسجيل، بنك — ثم ارجع إلى هنا.";
 menu.appendChild(note);wrap.appendChild(menu);
 const cards=nodes.filter(n=>n.classList&&n.classList.contains("card"));
 const others=nodes.filter(n=>!cards.includes(n));
 cards.forEach((card,idx)=>{
  const title=titleOf(card,"قسم "+(idx+1));
  const holder=document.createElement("div");holder.appendChild(card);
  menu.appendChild(launcher(title,()=>{
   window.openScreen(title,holder,null,
    {key:"structure-section:"+state.fileId+":"+idx,returnOnRender:true});
  }));
 });
 const f=(typeof files!=="undefined")?files.find(x=>x.id===state.fileId):null;
 if(f&&typeof structureText==="function"){
  menu.appendChild(launcher("📋 نسخ هيكل العظة كاملاً",async()=>{
   try{await navigator.clipboard.writeText(structureText(f));
    if(typeof toast==="function")toast("نُسخ هيكل العظة كاملاً");}
   catch(e){if(typeof toast==="function")toast("تعذّر النسخ؛ افتح قسم التحرير وانسخ يدويًا");}
  }));
 }
 others.forEach(n=>wrap.appendChild(n));
 return wrap;
}
function enhanceFile(app,entry){
 const tabs=app.querySelector(".tabs");
 if(!tabs)return;
 const tabButtons=[...tabs.querySelectorAll("[data-tab]")];
 const active=tabButtons.find(b=>b.classList.contains("on"))||tabButtons[0];
 const activeLabel=active?cleanText(active.textContent):"ملف العظة";
 const notesCard=[...app.querySelectorAll(":scope > .card")]
  .find(c=>cleanText(c.querySelector("h2")?.textContent).includes("ملاحظاتي"));
 const bodyNodes=[];
 let n=tabs.nextElementSibling;
 while(n&&n!==notesCard){const next=n.nextElementSibling;bodyNodes.push(n);n=next;}
 const detailRequested=!!window.__nextFileDetail||entry.uiMode==="detail";
 window.__nextFileDetail=false;
 entry.uiMode=detailRequested?"detail":"menu";
 if(entry.uiMode==="detail"){
  const title=app.querySelector(".title-big");
  if(title){title.classList.remove("title-big");title.className="mut";title.style.textAlign="center";}
  app.querySelectorAll("#del,#dup,#copyFile").forEach(b=>b.remove());
  tabs.remove();
  if(notesCard)notesCard.remove();
  const h=document.createElement("h1");h.textContent=activeLabel;
  const back=app.querySelector(".back,.screen-back");
  if(back)back.after(h);else app.prepend(h);
  if(state.tab==="structure"){
   bodyNodes.forEach(n=>{if(n.parentNode)n.parentNode.removeChild(n);});
   h.after(structureMenu(bodyNodes));
  }
  return;
 }
 const bodyBox=document.createElement("div");
 bodyNodes.forEach(node=>bodyBox.appendChild(node));
 const notesBox=document.createElement("div");
 if(notesCard)notesBox.appendChild(notesCard);
 window.__currentFileSections={body:bodyBox,notes:notesBox,tab:state.tab,label:activeLabel};
 const menu=makeMenu("أقسام ملف العظة");
 const note=document.createElement("p");note.className="menu-note";
 note.textContent="افتح أي قسم وحده، ثم ارجع إلى ملف العظة.";
 menu.appendChild(note);
 tabButtons.forEach(b=>{
  const label=cleanText(b.textContent);
  const item=launcher(label,()=>{
   if(b.dataset.tab===state.tab){
    if(state.tab==="structure"){
     if(!bodyBox.dataset.structureMenu){
      bodyBox.dataset.structureMenu="1";
      const nodes=[...bodyBox.children];
      bodyBox.innerHTML="";bodyBox.appendChild(structureMenu(nodes));
     }
     window.openScreen(label,bodyBox,null,{key:"file-tab:"+state.fileId+":"+state.tab,returnOnRender:true});
    }else{
     window.openScreen(label,bodyBox,null,{key:"file-tab:"+state.fileId+":"+state.tab,returnOnRender:true});
    }
   }else{
    window.__nextFileDetail=true;
    b.click();
   }
  });
  if(b.classList.contains("on"))item.classList.add("on");
  menu.appendChild(item);
 });
 const fileForFull=(typeof files!=="undefined")?files.find(x=>x.id===state.fileId):null;
 if(fileForFull&&typeof window.openFullSermon==="function"){
  menu.appendChild(launcher("✍️ اكتب عظة كاملة وفق النص (3000–3500 كلمة)",()=>{
   window.openFullSermon(fileForFull);
  }));
 }
 if(fileForFull&&window.__features)window.__features.fileButtons(menu,fileForFull);
 if(notesCard){
  menu.appendChild(launcher("📝 ملاحظاتي على العظة",()=>{
   window.openScreen("ملاحظاتي على العظة",notesBox,null,
    {key:"file-notes:"+state.fileId,returnOnRender:true});
  }));
 }
 const f=(typeof files!=="undefined")?files.find(x=>x.id===state.fileId):null;
 if(f&&f.aiGenerated){
  const banner=document.createElement("div");
  banner.className="ai-draft-banner";
  banner.innerHTML="<b>مسودة بمساعدة ذكاء اصطناعي مدقق.</b> راجع الشواهد والتفسير والتطبيق قبل الوعظ؛ لا تغني عن دراستك ومراجعة خادم أو راعٍ.";
  tabs.before(banner);
 }
 tabs.replaceWith(menu);
 const actions=[...app.querySelectorAll("#del,#dup,#copyFile")];
 if(actions.length){
  const row=document.createElement("div");row.className="file-actions";
  actions[0].before(row);actions.forEach(b=>row.appendChild(b));
 }
}

function enhanceBookStudy(app){
 const toc=app.querySelector(".toc");
 const cards=[...app.children].filter(n=>n.classList&&n.classList.contains("card"));
 const sectionCards=cards.filter(c=>c!==toc&&/^(\d+)\./.test(cleanText(c.querySelector("h2")?.textContent)));
 const menu=makeMenu("أقسام دراسة السفر");
 const hero=app.querySelector(".hero");
 if(hero)hero.after(menu);else app.prepend(menu);
 cards.forEach(card=>{
  if(card===toc||sectionCards.includes(card))return;
  sectionButton(menu,titleOf(card,"قسم"),card,"book:"+state.bookStudy+":"+titleOf(card,"قسم"));
 });
 if(toc){
  const tocBox=document.createElement("div");tocBox.appendChild(toc);
  const items=[...toc.querySelectorAll(":scope > div")];
  items.forEach((item,idx)=>{
   const card=sectionCards[idx];if(!card)return;
   const title=titleOf(card,cleanText(item.textContent));
   const holder=document.createElement("div");holder.appendChild(card);
   const b=launcher(cleanText(item.textContent),()=>{
    window.openScreen(title,holder,null,{key:"book-section:"+state.bookStudy+":"+idx,returnOnRender:true});
   },"filebtn");
   item.replaceWith(b);
  });
  menu.appendChild(launcher("📑 محتويات الدراسة",()=>{
   window.openScreen("محتويات الدراسة",tocBox,null,{key:"book-toc:"+state.bookStudy,returnOnRender:true});
  }));
 }else{
  sectionCards.forEach((card,idx)=>sectionButton(menu,titleOf(card,"قسم"),card,"book-section:"+state.bookStudy+":"+idx));
 }
 const actions=[...app.querySelectorAll("#toSermon,#toPassage")];
 actions.forEach(b=>{b.className="filebtn";menu.appendChild(b);});
}

function enhancePlan(app){
 const cards=[...app.children].filter(n=>n.classList&&n.classList.contains("card"));
 if(!cards.length)return;
 const search=document.createElement("input");
 search.type="search";search.placeholder="ابحث برقم الأسبوع أو المناسبة أو الموضوع...";
 search.setAttribute("aria-label","بحث في خطة القراءة والوعظ");
 const menu=makeMenu("أسابيع الخطة");
 cards[0].before(search);search.after(menu);
 cards.forEach((card,idx)=>{
  const title=titleOf(card,"الأسبوع "+(idx+1));
  const occasion=card.querySelector('[data-plan$="|occasion"]')?.value||"";
  const theme=card.querySelector('[data-plan$="|theme"]')?.value||"";
  const label=title+(occasion?" — "+occasion:"")+(theme?" · "+theme:"");
  const b=sectionButton(menu,label,card,"plan-week:"+idx);
  b.dataset.planSearch=(label+" "+idx).toLowerCase();
 });
 search.oninput=()=>{
  const q=search.value.trim().toLowerCase();
  menu.querySelectorAll("button").forEach(b=>b.style.display=!q||b.dataset.planSearch.includes(q)?"":"none");
 };
}

function enhanceBank(app){
 // كل قسم فرعي في البنك شاشة مستقلة: إضافة، بحث، كل موضوع، كل المواد، وكل مادة.
 const cards=[...app.children].filter(n=>n.classList&&n.classList.contains("card"));
 const addCard=cards.find(c=>titleOf(c,"").includes("أضف مادة"));
 const searchCard=cards.find(c=>c.querySelector("#bankQ"));
 const list=app.querySelector("#bankList");
 const items=[];
 if(list){
  [...list.children].forEach((card,idx)=>{
   if(!card.classList.contains("card"))return;
   const badges=[...card.querySelectorAll(".badge")].map(x=>cleanText(x.textContent)).join(" · ");
   const topic=cleanText(card.querySelector(".badge.conf")?.textContent);
   const kind=cleanText(card.querySelector(".badge:not(.conf)")?.textContent);
   const text=cleanText(card.querySelector("p")?.textContent);
   const holder=document.createElement("div");holder.appendChild(card);
   items.push({idx,badges,topic,kind,text,holder,
    search:card.dataset.bankitem||""});
  });
  list.remove();
 }
 const itemButton=(it)=>{
  const b=launcher((it.badges?it.badges+" — ":"")+it.text.slice(0,110),()=>{
   window.openScreen(it.badges||"مادة من البنك",it.holder,null,
    {key:"bank-item:"+it.idx,returnOnRender:true});
  },"filebtn");
  b.dataset.bankitem=it.search;
  return b;
 };
 const itemsBox=(subset)=>{
  const box=document.createElement("div");
  const note=document.createElement("p");note.className="menu-note";
  note.textContent=subset.length+" مادة — اضغط أي مادة لتفتح وحدها في شاشة مستقلة.";
  box.appendChild(note);
  subset.forEach(it=>box.appendChild(itemButton(it)));
  return box;
 };
 const topics=[...new Set(items.map(x=>x.topic).filter(Boolean))];
 const kinds=[...new Set(items.map(x=>x.kind).filter(Boolean))];
 const openTopic=(topic)=>{
  window.openScreen("موضوع: "+topic,itemsBox(items.filter(x=>x.topic===topic)),null,
   {key:"bank-topic:"+topic,returnOnRender:true});
 };
 const menu=makeMenu("بنك المقدمات والأمثلة");
 if(window.__features)window.__features.bankButtons(menu);
 const anchor=addCard||searchCard||app.querySelector("h1");
 if(anchor)anchor.after(menu);else app.appendChild(menu);
 if(addCard)sectionButton(menu,"➕ أضف مادة من عندك",addCard,"bank-add");
 // بحث مستقل بنتائجه، وكل نتيجة تفتح مادتها وحدها
 const searchBox=document.createElement("div");
 const searchInput=document.createElement("input");
 searchInput.id="bankQ";searchInput.type="search";
 searchInput.placeholder="ابحث بالموضوع أو الكلمة...";
 searchInput.setAttribute("aria-label","بحث في بنك المقدمات والأمثلة");
 const results=document.createElement("div");
 const renderResults=()=>{
  const q=(typeof norm==="function"?norm(searchInput.value):searchInput.value.trim());
  const subset=q?items.filter(x=>x.search.includes(q)):items;
  results.replaceChildren(itemsBox(subset));
 };
 searchInput.oninput=renderResults;
 renderResults();
 searchBox.append(searchInput,results);
 if(searchCard)searchCard.remove();
 menu.appendChild(launcher("🔍 ابحث في البنك",()=>{
  window.openScreen("بحث في البنك",searchBox,null,{key:"bank-search",returnOnRender:true});
 }));
 kinds.forEach(kind=>{
  const kindLabel=kind==="مقدمة"?"مقدمات":kind==="مثال"?"أمثلة":kind;
  menu.appendChild(launcher("🗂️ "+kindLabel+" البنك ("+items.filter(x=>x.kind===kind).length+")",()=>{
   window.openScreen(kindLabel+" البنك",itemsBox(items.filter(x=>x.kind===kind)),null,
    {key:"bank-kind:"+kind,returnOnRender:true});
  }));
 });
 const topicsHead=document.createElement("h2");
 topicsHead.textContent="المواضيع — كل موضوع شاشة مستقلة";
 menu.appendChild(topicsHead);
 topics.forEach(topic=>{
  menu.appendChild(launcher("📌 "+topic+" ("+items.filter(x=>x.topic===topic).length+")",
   ()=>openTopic(topic)));
 });
 menu.appendChild(launcher("📚 كل مواد البنك ("+items.length+")",()=>{
  window.openScreen("كل مواد البنك",itemsBox(items),null,
   {key:"bank-all",returnOnRender:true});
 }));
}

function enhancePlaces(app){
 const cards=[...app.children].filter(n=>n.classList&&n.classList.contains("card"));
 if(cards.length<2)return;
 const menu=makeMenu("أقسام الأماكن الكتابية");
 cards[0].before(menu);
 cards.forEach((card,idx)=>{
  const t=card.querySelector("#placeMap")?"🗺️ الخريطة التفاعلية":titleOf(card,"قسم "+(idx+1));
  sectionButton(menu,t,card,"places:"+idx+":"+t);
 });
}
function enhanceBooks(app){
 const list=app.querySelector("#blist");
 if(!list)return;
 const groups=[];
 let cur=null;
 [...list.children].forEach(n=>{
  if(n.tagName==="H2"){cur={title:cleanText(n.textContent),nodes:[n]};groups.push(cur);}
  else if(cur)cur.nodes.push(n);
 });
 if(groups.length<2)return;
 const menu=makeMenu("أقسام خلفيات الأسفار");
 list.before(menu);
 groups.forEach((g,idx)=>{
  const box=document.createElement("div");
  g.nodes.forEach(n=>box.appendChild(n));
  menu.appendChild(launcher("📖 "+g.title+" ("+(g.nodes.length-1)+" سفرًا)",()=>{
   window.openScreen(g.title,box,null,{key:"books-group:"+idx,returnOnRender:true});
  }));
 });
 list.remove();
 const searchInput=app.querySelector("#bf");
 if(searchInput){
  const allButtons=groups.flatMap(g=>g.nodes.filter(n=>n.dataset&&n.dataset.book));
  const box=document.createElement("div");
  const input=document.createElement("input");
  input.type="search";input.placeholder="صفِّ الأسفار بالاسم أو الموضوع...";
  input.setAttribute("aria-label","بحث في خلفيات الأسفار");
  const results=document.createElement("div");
  const renderResults=()=>{
   const q=(typeof norm==="function"?norm(input.value):input.value.trim());
   results.replaceChildren();
   allButtons.filter(b=>!q||(typeof norm==="function"?norm(b.textContent):b.textContent).includes(q))
    .forEach(b=>{
     const item=launcher(cleanText(b.textContent),()=>b.click());
     results.appendChild(item);
    });
   if(!results.children.length)results.innerHTML='<p class="mut">لا سفر مطابقًا لبحثك.</p>';
  };
  input.oninput=renderResults;renderResults();
  box.append(input,results);
  searchInput.remove();
  menu.prepend(launcher("🔍 ابحث في الأسفار",()=>{
   window.openScreen("بحث في خلفيات الأسفار",box,null,{key:"books-search",returnOnRender:true});
  }));
 }
}

function buttonifyTimelineBig(scope){
 scope.querySelectorAll("#tlBigList .tl > div").forEach((event,idx)=>{
  if(event.dataset.uiButtonified)return;
  event.dataset.uiButtonified="1";
  const clone=event.cloneNode(true);
  const study=clone.querySelector("[data-cmpstudy]");
  const title=cleanText(event.querySelector("b")?.textContent)+" — "+
   cleanText(event.childNodes[event.childNodes.length-1]?.textContent||"حدث");
  const b=launcher(cleanText(event.textContent).slice(0,220),()=>{
   window.openScreen(title||"حدث في الخط الزمني",clone,root=>{
    root.querySelectorAll("[data-cmpstudy]").forEach(x=>x.onclick=()=>{
     const [code,ch,from,to]=x.dataset.cmpstudy.split("|");
     state.passage={code,ch:+ch,from:+from,to:+to};state.view="passageStudy";render();window.scrollTo(0,0);
    });
   },{key:"timeline-big:"+idx+":"+title,returnOnRender:true});
  },"result");
  event.replaceWith(b);
 });
}

window.__buttonifyTimelineBig=buttonifyTimelineBig;
window.__enhanceScreen=function(entry,app,mode){
 if(!app)return;
 const footer=document.querySelector("footer.about-app");
 if(footer)footer.style.display=entry.root?"":"none";
 // لا نمسح uiMode عند الاستعادة: تبويب ملف العظة يجب أن يعود تبويبًا لا قائمة أقسام
 const marker=app.firstElementChild;
 if(marker&&marker.dataset&&marker.dataset.uiEnhanced===entry.key){
  wireSavedFiles(app);dedupeSearchResults(app);enhanceA11y(app);return;
 }
 if(marker&&marker.dataset)marker.dataset.uiEnhanced=entry.key;
 enhanceA11y(app);
 if(entry.kind==="state"){
  if(!entry.root&&!entry.isRootView)app.querySelectorAll(".mainnav").forEach(n=>n.remove());
  if((entry.root||entry.isRootView)&&(state.view==="home"||state.view==="study"))menuifyRoot(app,entry);
  else if(state.view==="file")enhanceFile(app,entry);
  else if(state.view==="bookStudy")enhanceBookStudy(app);
  else if(state.view==="passageStudy")menuifyCards(app,"أقسام دراسة المقطع");
  else if(state.view==="lexicon")menuifyCards(app,"أدوات القاموس");
  else if(state.view==="orig")menuifyCards(app,"أدوات اللغات الأصلية");
  else if(state.view==="chapter")menuifyCards(app,"خرائط الإصحاحات");
  else if(state.view==="plan")enhancePlan(app);
  else if(state.view==="bank")enhanceBank(app);
  else if(state.view==="places")enhancePlaces(app);
  else if(state.view==="books")enhanceBooks(app);
 }
 if(entry.kind==="direct"||["compare","chrono","timelineBig","variants"].includes(state.view)){
  app.querySelectorAll(".mainnav,.tabs").forEach(n=>{
   if(n.querySelector("[data-cmptab]")||n.classList.contains("mainnav"))n.remove();
  });
  if(app.querySelector("#cmpGo"))menuifyCards(app,"أدوات المقارنة");
  if(app.querySelector("#chronoQ"))menuifyCards(app,"القراءة الزمنية");
  buttonifyTimelineBig(app);
  const list=app.querySelector("#tlBigList");
  if(list&&!list.dataset.uiObserved){
   list.dataset.uiObserved="1";
   new MutationObserver(()=>buttonifyTimelineBig(app)).observe(list,{childList:true,subtree:true});
  }
 }
 wireSavedFiles(app);
 dedupeSearchResults(app);
 enhanceA11y(app);
 const heading=app.querySelector("h1,h2");
 if(heading)live.textContent=cleanText(heading.textContent);
};

document.addEventListener("click",e=>{
 const chronoBack=e.target.closest&&e.target.closest("#chronoBack");
 if(chronoBack&&typeof window.screenBack==="function"){
  e.preventDefault();e.stopPropagation();window.screenBack();
 }
},true);
})();
