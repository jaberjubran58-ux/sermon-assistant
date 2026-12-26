/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// ---------- بيانات موسعة: شواهد متقاطعة + مواضيع Nave + قاموس سترونج الكامل ----------
// المصادر والتراخيص موثقة في SOURCES.md وفي ملفات meta بجانب البيانات.
// الأعداد الحقيقية المحققة (لا ادعاءات):
const BIG_COUNTS={xrefs:344799,topics:22212,topicRefs:77800,strongH:8674,strongG:5523};
const BOOK_CODES=["GEN","EXO","LEV","NUM","DEU","JOS","JDG","RUT","1SA","2SA","1KI","2KI","1CH","2CH","EZR","NEH","EST","JOB","PSA","PRO","ECC","SNG","ISA","JER","LAM","EZK","DAN","HOS","JOL","AMO","OBA","JON","MIC","NAM","HAB","ZEP","HAG","ZEC","MAL","MAT","MRK","LUK","JHN","ACT","ROM","1CO","2CO","GAL","EPH","PHP","COL","1TH","2TH","1TI","2TI","TIT","PHM","HEB","JAS","1PE","2PE","1JN","2JN","3JN","JUD","REV"];
const VERSE_COUNTS=[[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26],[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38],[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34],[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13],[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12],[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33],[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25],[22,23,18,22],[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13],[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25],[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53],[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30],[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30],[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23],[11,70,13,24,17,22,28,36,15,44],[11,20,32,23,19,19,73,18,38,39,36,47,31],[22,23,15,17,14,14,10,17,32,3],[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17],[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6],[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31],[18,26,22,16,20,12,29,17,18,20,10,14],[17,17,11,16,16,13,13,14],[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24],[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34],[22,22,66,22,22],[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35],[21,49,30,37,31,28,28,27,27,21,45,13],[11,23,5,19,15,11,16,14,17,15,12,14,16,9],[20,32,21],[15,16,15,13,27,14,17,14,15],[21],[17,10,10,11],[16,13,12,13,15,16,20],[15,13,19],[17,20,19],[18,15,20],[15,23],[21,13,10,14,11,15,14,23,17,12,17,14,9,21],[14,17,18,6],[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20],[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20],[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53],[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25],[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31],[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27],[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24],[24,17,18,18,21,18,16,24,15,18,33,21,14],[24,21,29,31,26,18],[23,22,21,32,33,24],[30,30,21,23],[29,23,25,18],[10,20,13,18,28],[12,17,18],[20,15,16,16,25,22],[18,26,17,22],[16,15,15],[25],[14,18,19,16,14,20,28,13,28,39,40,29,25],[27,26,18,17,20],[25,25,22,19,14],[21,22,18],[10,29,24,21,21],[13],[15],[25],[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]];
let _chOffsets=null;
function chapterOffsets(){
 if(_chOffsets)return _chOffsets;
 _chOffsets=[];let acc=0;
 for(const book of VERSE_COUNTS){const offs=[];for(const n of book){offs.push(acc);acc+=n;}_chOffsets.push(offs);}
 return _chOffsets;
}
function idxToRef(idx){
 const offs=chapterOffsets();
 let lo=0,hi=BOOK_CODES.length-1,bi=0;
 while(lo<=hi){const mid=(lo+hi)>>1;
  if(offs[mid][0]<=idx){bi=mid;lo=mid+1;}else hi=mid-1;}
 const chOffs=offs[bi];let ci=0;
 for(let i=0;i<chOffs.length;i++){if(chOffs[i]<=idx)ci=i;else break;}
 return {code:BOOK_CODES[bi],ch:ci+1,v:idx-chOffs[ci]+1};
}
function refNameOf(r){
 const b=(typeof books!=="undefined")?books.find(x=>x.code===r.code):null;
 return (b?shortName(b):r.code)+" "+r.ch+": "+r.v;
}
function idxLabel(idx,endIdx){
 const a=idxToRef(idx);
 if(endIdx==null||endIdx===idx)return refNameOf(a);
 const b=idxToRef(endIdx);
 if(a.code===b.code&&a.ch===b.ch)return refNameOf(a)+"-"+b.v;
 return refNameOf(a)+" – "+refNameOf(b);
}
function idxPassageAttr(idx,endIdx){
 const a=idxToRef(idx),b=idxToRef(endIdx==null?idx:endIdx);
 if(a.code!==b.code||a.ch!==b.ch)return a.code+"|"+a.ch+"|"+a.v+"|"+a.v;
 return a.code+"|"+a.ch+"|"+a.v+"|"+b.v;
}

// ---------- الشواهد المتقاطعة لكل آية ----------
const _xrefCache={};
async function loadXrefs(code){
 if(_xrefCache[code])return _xrefCache[code];
 try{
  const r=await fetch("xrefs/"+code+".json");
  if(!r.ok)throw new Error("HTTP "+r.status);
  _xrefCache[code]=await r.json();
 }catch(e){_xrefCache[code]={};}
 return _xrefCache[code];
}
async function xrefVerseHtml(code,ch,v){
 const data=await loadXrefs(code);
 const list=data[ch+":"+v]||[];
 if(!list.length)return "";
 const top=list.slice(0,8),rest=list.slice(8);
 let html=`<h3>شواهد ${esc(refNameOf({code,ch,v}))} — ${list.length} شاهداً</h3>`;
 for(const item of top){
  const idx=item[0],votes=item[1],endIdx=item.length>2?item[2]:null;
  const r=idxToRef(idx);
  html+=`<p class="verse">${esc(await refText(r.code,r.ch,r.v))} <span class="gold">(${esc(idxLabel(idx,endIdx))})</span>${votes?` <span class="badge">${votes}</span>`:""}</p>
  <button data-passage="${idxPassageAttr(idx,endIdx)}">ادرس الشاهد</button>
  <button data-sermonref2="${idxPassageAttr(idx,endIdx)}">جهّز عظة من الشاهد</button>`;
 }
 if(rest.length){
  html+=`<details class="wordcard"><summary>بقية الشواهد (${rest.length}) — مرتبة بالأهمية</summary><div style="margin-top:8px">`+
   rest.map(item=>{const idx=item[0],endIdx=item.length>2?item[2]:null;
    return `<button data-passage="${idxPassageAttr(idx,endIdx)}">${esc(idxLabel(idx,endIdx))}</button>`;}).join("")+
   `</div></details>`;
 }
 return html;
}
async function xrefCardHtml(code,ch,from,to){
 await loadBooks();
 const verses=[];
 for(let v=from;v<=to&&verses.length<30;v++)verses.push(v);
 let body="";
 for(const v of verses)body+=await xrefVerseHtml(code,ch,v);
 const truncated=(to-from+1)>30?`<p class="mut">عُرضت شواهد أول 30 آية من المقطع؛ ادرس آية بعينها لشواهدها كاملة.</p>`:"";
 return `<div class="card"><h2>الشواهد المتقاطعة — ادرس الكتاب بالكتاب</h2>
 <p class="mut">${BIG_COUNTS.xrefs.toLocaleString("ar")} شاهداً متقاطعاً في التطبيق، مرتبة بالأهمية، ونص كل شاهد من فاندايك حرفياً. الشاهد يضيء النص ولا يغني عن سياقه؛ اقرأ موضعه قبل الاستشهاد به.</p>
 ${body||"<p>لا شواهد متقاطعة مسجلة لهذه الآيات في المجموعة.</p>"}${truncated}
 <p class="mut">المصدر: شواهد OpenBible.info المتقاطعة (CC BY 4.0)، مرتبة بأصوات القراء؛ الرقم بجانب الشاهد عدد الأصوات.</p></div>`;
}
const _passageStudyHtmlBig=passageStudyHtml;
passageStudyHtml=async function(p){
 const html=await _passageStudyHtmlBig(p);
 const card=await xrefCardHtml(p.code,p.ch,p.from,p.to);
 const marker='<div class="card"><h2>تفاسير معتمدة';
 return html.includes(marker)?html.replace(marker,card+marker):html+card;
};
const _tabRefsBig=tabRefs;
tabRefs=async function(f){
 const html=await _tabRefsBig(f);
 return html+await xrefCardHtml(f.book,f.chapter,f.from,f.to);
};
// زر تجهيز عظة من شاهد (تفويض عام لأن بعض الصفحات لا توصّله)
document.addEventListener("click",async e=>{
 const b=e.target.closest?e.target.closest("[data-sermonref2]"):null;
 if(!b)return;
 const [code,ch,from,to]=b.dataset.sermonref2.split("|");
 const f=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"عظة أحد",focus:""});
 files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);
});

// ---------- مواضيع Nave الموسعة ----------
let _naveTopics=null,_naveLoading=null;
async function loadNaveTopics(){
 if(_naveTopics)return _naveTopics;
 if(_naveLoading)return _naveLoading;
 _naveLoading=(async()=>{
  const r=await fetch("topics-nave.json");
  if(!r.ok)throw new Error("HTTP "+r.status);
  _naveTopics=await r.json();
  return _naveTopics;
 })();
 return _naveLoading;
}
async function naveTopicBodyHtml(topic){
 const [name,refs]=topic;
 let html=`<div class="card"><h2 dir="ltr" style="text-align:right">${esc(name)}</h2>
 <p class="mut">${refs.length} شاهداً — من فهرس Nave الموضوعي، والنص من فاندايك حرفياً.</p>`;
 const top=refs.slice(0,40),rest=refs.slice(40);
 for(const item of top){
  const idx=Array.isArray(item)?item[0]:item,endIdx=Array.isArray(item)?item[1]:null;
  const r=idxToRef(idx);
  html+=`<p class="verse">${esc(await refText(r.code,r.ch,r.v))} <span class="gold">(${esc(idxLabel(idx,endIdx))})</span></p>
  <button data-passage="${idxPassageAttr(idx,endIdx)}">ادرس الشاهد</button>
  <button data-sermonref2="${idxPassageAttr(idx,endIdx)}">جهّز عظة من الشاهد</button>`;
 }
 if(rest.length){
  html+=`<details class="wordcard"><summary>بقية الشواهد (${rest.length})</summary><div style="margin-top:8px">`+
   rest.map(item=>{const idx=Array.isArray(item)?item[0]:item,endIdx=Array.isArray(item)?item[1]:null;
    return `<button data-passage="${idxPassageAttr(idx,endIdx)}">${esc(idxLabel(idx,endIdx))}</button>`;}).join("")+
   `</div></details>`;
 }
 return html+"</div>";
}
function arabicTopics(){
 const seen=new Map();
 for(const t of TOPICS.concat(typeof TOPICS_EXTRA!=="undefined"?TOPICS_EXTRA:[],
   typeof TOPICS_V8!=="undefined"?TOPICS_V8:[]))
  if(!seen.has(t[0]))seen.set(t[0],JSON.parse(JSON.stringify(t)));
  else{const cur=seen.get(t[0]);const ids=new Set(cur[1].map(r=>r.join("|")));
   for(const r of t[1])if(!ids.has(r.join("|")))cur[1].push(r);}
 return [...seen.values()];
}
renderTopics=async function(app){
 const sel=state.topic,naveSel=state.naveTopic;
 if(sel||naveSel!=null){
  // شاشة مستقلة تماماً: تُستبدل قائمة الفهرس فوراً قبل أي تحميل،
  // فلا تظهر تفاصيل الموضوع أسفل القائمة ولا فوقها في أي لحظة.
  app.innerHTML=`<button class="back screen-back" id="back">→ رجوع</button>
  <h1>موضوع كتابي</h1><div id="topicBody"><p class="mut">جارٍ تحميل الموضوع…</p></div>`;
  window.scrollTo(0,0);
  const backBtn=$("#back");
  if(backBtn)backBtn.onclick=()=>{state.topic=null;state.naveTopic=null;state.view="topics";
   state.restoreTopicScroll=state.topicListScroll||0;render();};
  const bodyEl=$("#topicBody");
  const still=()=>bodyEl&&document.contains(bodyEl)&&state.view==="topics"&&
   state.topic===sel&&state.naveTopic===naveSel;
  try{
   await loadBooks();
   let body="";
   if(naveSel!=null){
    await loadNaveTopics();
    if(_naveTopics[naveSel])body=await naveTopicBodyHtml(_naveTopics[naveSel]);
   }else{
    const t=arabicTopics().find(x=>x[0]===sel);
    if(t){body=`<div class="card"><h2>موضوع: ${esc(t[0])} (${t[1].length} شاهداً)</h2>`;
     for(const [c,ch,v] of t[1]){const b=bookByCode(c);
      body+=`<h3>${esc(b?shortName(b):c)} ${ch}: ${v}</h3><p class="verse">${esc(await refText(c,ch,v))}</p>
    <button data-passage="${c}|${ch}|${v}|${v}">ادرس هذا الشاهد</button>
    <button data-sermonref2="${c}|${ch}|${v}|${v}">جهّز عظة من الشاهد</button>`;}
     body+="</div>";}
   }
   if(!still())return;
   bodyEl.innerHTML=body||'<div class="card"><p>لم يُعثر على هذا الموضوع في الفهرس.</p></div>';
   wireStudyLinks(bodyEl);
  }catch(e){
   if(still())bodyEl.innerHTML='<p class="mut">تعذّر تحميل الموضوع؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت من قسم التحميل.</p>';
  }
  return;
 }
 await loadBooks();
 const ALL=arabicTopics();
 app.innerHTML=`<button class="back screen-back" id="back">→ رجوع</button>
 <h1>فهرس المواضيع الكتابية</h1>
 <p class="mut">مواضيع عربية مختارة بشواهد جاهزة في المقدمة، وفهرس Nave الموضوعي الكامل: ${BIG_COUNTS.topics.toLocaleString("ar")} موضوعاً و${BIG_COUNTS.topicRefs.toLocaleString("ar")} شاهداً (أسماء المواضيع بالإنجليزية كما في المصدر، والشواهد بنص فاندايك).</p>
 <div class="card"><input id="topicQ" value="${esc(state.topicQuery||"")}" placeholder="ابحث بموضوع عربي أو إنجليزي: صبر، غفران، CONFESSION, LOVE...">
 <div id="topicBtns" style="margin-top:10px">${ALL.map(t=>`<button data-topic="${esc(t[0])}">${esc(t[0])} (${t[1].length})</button>`).join("")}</div>
 <div id="naveOut" style="margin-top:10px"><p class="mut">جارٍ تحميل فهرس Nave…</p></div></div>`;
 $("#back").onclick=()=>{state.view="study";render();};
 wireStudyLinks(app);
 app.querySelectorAll("[data-topic]").forEach(b=>b.onclick=()=>{
  state.topicListScroll=window.scrollY||0;
  state.topic=b.dataset.topic;state.naveTopic=null;state.view="topics";render();
 });
 if(state.restoreTopicScroll!=null){
  const y=state.restoreTopicScroll;state.restoreTopicScroll=null;
  requestAnimationFrame(()=>window.scrollTo(0,y));
  setTimeout(()=>window.scrollTo(0,y),60);
 }
 const naveOut=$("#naveOut");
 const renderNaveList=(q)=>{
  if(!document.contains(naveOut))return;
  if(!_naveTopics){naveOut.innerHTML='<p class="mut">جارٍ تحميل فهرس Nave…</p>';return;}
  const qq=(q||"").trim().toLowerCase();
  let matches;
  if(!qq)matches=_naveTopics.slice(0,60).map((t,i)=>[t,i]);
  else matches=_naveTopics.map((t,i)=>[t,i]).filter(([t])=>t[0].toLowerCase().includes(qq)).slice(0,80);
  naveOut.innerHTML=`<p class="mut">فهرس Nave${qq?` — ${matches.length} نتيجة`:" — أول المواضيع، وابحث بالإنجليزية للبقية"}:</p>`+
   (matches.length?matches.map(([t,i])=>`<button data-nave="${i}" dir="ltr">${esc(t[0])} (${t[1].length})</button>`).join("")
    :'<p class="mut">لا موضوع إنجليزي بهذا الاسم؛ جرّب كلمة أخرى مثل LOVE أو FAITH.</p>');
  naveOut.querySelectorAll("[data-nave]").forEach(b=>b.onclick=()=>{
   state.topicListScroll=window.scrollY||0;
   state.naveTopic=+b.dataset.nave;state.topic=null;state.view="topics";render();
  });
 };
 loadNaveTopics().then(()=>{
  const qEl=$("#topicQ");if(!qEl||!document.contains(naveOut))return;
  renderNaveList(qEl.value);
  const q0=norm(state.topicQuery||"");
  if(q0)app.querySelectorAll("[data-topic]").forEach(b=>b.style.display=norm(b.dataset.topic).includes(q0)?"":"none");
 }).catch(()=>{if(document.contains(naveOut))naveOut.innerHTML='<p class="mut">تعذّر تحميل فهرس Nave؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت من قسم التحميل.</p>';});
 $("#topicQ").oninput=e=>{
  state.topicQuery=e.target.value;
  const q=norm(e.target.value);
  app.querySelectorAll("[data-topic]").forEach(b=>b.style.display=!q||norm(b.dataset.topic).includes(q)?"":"none");
  renderNaveList(e.target.value);
 };
};

// ---------- قاموس سترونج الكامل ----------
let _strongLex=null,_strongLoading=null;
async function loadStrongLex(){
 if(_strongLex)return _strongLex;
 if(_strongLoading)return _strongLoading;
 _strongLoading=(async()=>{
  const r=await fetch("lexicon-strong.json");
  if(!r.ok)throw new Error("HTTP "+r.status);
  _strongLex=await r.json();
  return _strongLex;
 })();
 return _strongLoading;
}
function normTr(x){
 return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/ç/g,"s").replace(/ch/g,"h").replace(/[^a-z]/g,"");
}
function strongSearch(lex,raw){
 const q=String(raw||"").trim();
 if(q.length<2)return [];
 const out=[];
 const m=q.match(/^([HGhg])\s*0*(\d+)$/);
 const ql=q.toLowerCase();
 for(const lang of ["H","G"]){
  if(m&&lang!==m[1].toUpperCase())continue;
  for(const e of lex[lang]||[]){
   const [num,lemma,tr,pron,def]=e;
   let hit=false;
   if(m)hit=(num===+m[2]);
   else hit=lemma.includes(q)||normTr(tr).includes(normTr(q))||
     def.toLowerCase().split(/[^a-z]+/).includes(ql);
   if(hit){out.push({lang,num,lemma,tr,pron,def});if(out.length>=60)return out;}
  }
 }
 return out;
}
function strongCardHtml(e){
 const rich=lexAll().some(w=>String(w.strong).toUpperCase()===e.lang+e.num);
 return `<details class="wordcard"><summary>
 <b class="gold" style="font-size:23px">${esc(e.lemma)}</b>
 <span dir="ltr">${esc(e.tr)}</span>${e.pron?` <span class="mut" dir="ltr">(${esc(e.pron)})</span>`:""}
 <span class="badge">${e.lang}${e.num}</span>
 <span class="mut">${e.lang==="H"?"عبرية/آرامية":"يونانية"}</span></summary>
 <p dir="ltr" style="text-align:left">${esc(e.def)}</p>
 <p class="mut">التعريف بالإنجليزية من قاموس سترونج (مصدر حر موثّق)؛ راجع السياق قبل بناء نقطة وعظية على كلمة واحدة.${rich?" لهذه الكلمة بطاقة عربية غنية في البحث العربي أعلاه.":""}</p>
 </details>`;
}
const _renderLexiconBig=renderLexicon;
renderLexicon=async function(app){
 await _renderLexiconBig(app);
 const total=BIG_COUNTS.strongH+BIG_COUNTS.strongG;
 const card=document.createElement("div");
 card.className="card";
 card.innerHTML=`<h2>قاموس سترونج الكامل — ${total.toLocaleString("ar")} مدخلاً</h2>
 <p class="mut">كل مداخل سترونج العبرية (${BIG_COUNTS.strongH.toLocaleString("ar")}) واليونانية (${BIG_COUNTS.strongG.toLocaleString("ar")}) بالنطق والتعريف الإنجليزي الأصلي، بجانب البطاقات العربية الغنية للكلمات الأساسية أعلاه. ابحث برقم سترونج أو الكلمة الأصلية أو نطقها أو كلمة إنجليزية من التعريف.</p>
 <input id="strongQ" placeholder="مثال: H2617 أو G4102 أو hesed أو agape أو love">
 <div style="margin-top:10px"><button class="primary" id="strongGo">ابحث في سترونج الكامل</button></div>
 <p class="mut">تفتح النتائج في شاشة مستقلة مع زر رجوع.</p>`;
 app.appendChild(card);
 const go=async()=>{
  const q=$("#strongQ").value;
  let html;
  try{
   const lex=await loadStrongLex();
   const res=strongSearch(lex,q);
   html=res.length?`<p class="mut">${res.length} نتيجة${res.length>=60?" (أول 60)":""} — افتح أي مدخل لشاشته المستقلة</p>`+res.map(strongCardHtml).join("")
    :"<p>لا نتيجة. جرّب رقم سترونج مثل H2617 أو G4102، أو نطقاً مثل hesed.</p>";
  }catch(e){html='<p class="mut">تعذّر تحميل القاموس؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت.</p>';}
  if(typeof openScreen==="function")await openScreen("نتائج قاموس سترونج الكامل",
   `<div class="card"><h2>نتائج «${esc(q)}»</h2>${html}</div>`,null,{key:"strong:"+q});
 };
 $("#strongGo").onclick=go;
 $("#strongQ").onkeydown=e=>{if(e.key==="Enter")go();};
};

// ---------- دون إنترنت: ضم البيانات الموسعة ----------
const _offlineCoreFilesBig=offlineCoreFiles;
offlineCoreFiles=function(){
 return _offlineCoreFilesBig().concat(
  ["bigdata.js","topics-nave.json","topics-nave-meta.json","lexicon-strong.json","lexicon-strong-meta.json","xrefs/meta.json"],
  BOOK_CODES.map(c=>"xrefs/"+c+".json"));
};

// ---------- بطاقة أعداد في قسم الدراسة ----------
const _renderStudyBig=renderStudy;
renderStudy=async function(app){
 await _renderStudyBig(app);
 app.querySelectorAll("[data-study-counts]").forEach(n=>n.remove());
 const card=document.createElement("div");card.dataset.studyCounts="1";
 card.className="card";
 card.innerHTML=`<h2>غنى الدراسة بالأعداد الحقيقية</h2>
 <p>🔗 <b class="gold">${BIG_COUNTS.xrefs.toLocaleString("ar")}</b> شاهداً متقاطعاً لكل آية في دراسة المقطع وتبويب الشواهد.<br>
 🗂️ <b class="gold">${BIG_COUNTS.topics.toLocaleString("ar")}</b> موضوعاً في فهرس Nave مع المواضيع العربية المختارة.<br>
 🔤 <b class="gold">${(BIG_COUNTS.strongH+BIG_COUNTS.strongG).toLocaleString("ar")}</b> مدخل سترونج عبرياً ويونانياً مع البطاقات العربية الغنية.<br>
 📖 السياق والخلفية والنقاط الرئيسية أولاً كما هي، والسجع وفن الإلقاء بصمة العظة.</p>
 <p class="mut">كلها من مصادر حرة مرخّصة موثقة داخل التطبيق، وتُحمّل عند الطلب وتُحفظ مع التحميل دون إنترنت.</p>`;
 app.appendChild(card);
};
