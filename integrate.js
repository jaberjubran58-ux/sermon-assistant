/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// ---------- دمج الأقسام المكتملة: لغات أصلية متقدمة + خرائط/صور إصحاحات + مقارنة/قراءة زمنية ----------
const _renderOrigViews=render;
render=async function(){
 const app=$("#app");
 if(state.view==="orig"&&typeof renderOrig==="function")return renderOrig(app);
 if(state.view==="chapter"&&typeof renderChapter==="function")return renderChapter(app);
 if(state.view==="compare"&&typeof renderCompare==="function")return renderCompare(app);
 if(state.view==="chrono"&&typeof renderChrono==="function")return renderChrono(app);
 if(state.view==="timelineBig"&&typeof renderTimelineBig==="function")return renderTimelineBig(app);
 if(state.view==="variants"&&typeof renderVariants==="function")return renderVariants(app);
 return _renderOrigViews();
};
const _renderStudyAll=renderStudy;
renderStudy=async function(app){
 await _renderStudyAll(app);
 app.querySelectorAll("[data-study-deep]").forEach(n=>n.remove());
 const card=document.createElement("div");card.dataset.studyDeep="1";
 card.className="card";
 card.innerHTML=`<h2>دراسة أعمق — اكتملت الأقسام</h2>
 <button class="filebtn" data-goall="orig">🔡 كلمة بكلمة وبحث جذري ونحوي — النص الأصلي موسوماً صرفياً</button>
 <button class="filebtn" data-goall="chapter">🗺️ خرائط الإصحاحات وصورها — أماكن كل إصحاح بإحداثيات حقيقية</button>
 <button class="filebtn" data-goall="compare">📖 مقارنة الترجمات — فاندايك مقابل KJV آية بآية</button>
 <button class="filebtn" data-goall="chrono">📅 قراءة زمنية 365 يوماً — الكتاب كله بترتيب الأحداث</button>
 <button class="filebtn" data-goall="timelineBig">⏳ الخط الزمني الموسع — 247 حدثاً بدرجات ثقة</button>
 <button class="filebtn" data-goall="variants">📜 ملاحظات فروق نصية — النص المستلم والنقدي موثقاً</button>
 <p class="mut">كلها من مصادر حرة مرخّصة موثقة داخل كل قسم، وتُحمّل عند الطلب وتُحفظ مع التحميل دون إنترنت.</p>`;
 app.appendChild(card);
 card.querySelectorAll("[data-goall]").forEach(b=>b.onclick=()=>{state.view=b.dataset.goall;render();window.scrollTo(0,0);});
};
const _passageStudyHtmlAll=passageStudyHtml;
passageStudyHtml=async function(p){
 let html=await _passageStudyHtmlAll(p);
 try{ if(typeof origPassageHtml==="function") html+=await origPassageHtml(p.code,p.ch,p.from,p.to); }catch(e){}
 try{ if(typeof chapterCardHtml==="function") html+=await chapterCardHtml(p.code,p.ch); }catch(e){}
 return html;
};
const _offlineCoreFilesAll=offlineCoreFiles;
offlineCoreFiles=function(){
 const codes=(typeof BOOK_CODES!=="undefined")?BOOK_CODES:[];
 return _offlineCoreFilesAll().concat(
  ["orig.js","chapter.js","compare.js","integrate.js",
   "chapter-places.json","chapter-places-meta.json","chapter-images.json",
   "chrono.json","variants.json","orig/index.json","orig/meta.json","kjv/meta.json"],
  codes.map(c=>"orig/"+c+".json"),
  codes.map(c=>"kjv/"+c+".json"));
};
