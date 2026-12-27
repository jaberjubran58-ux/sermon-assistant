/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// تحديث v8: تحرير كامل، اقتراحات مسجوعة، Word/PDF، تثبيت، بحث سريع، تفاسير بروابط،
// نطق، خرائط وخط زمني تفاعليان، موضوعات، تسجيل صوتي، وضع منبر، خطة سنوية،
// بنك مقدمات وأمثلة، فحص ترابط، مشاركة، بحث صوتي بالشاهد، نسخ احتياطي.
(function(){
"use strict";
const style=document.createElement("style");
style.textContent=`
.editbox{width:100%;line-height:1.9}
.wc{font-size:15px;color:var(--mut)}
.rhyme{color:var(--gold);font-weight:800;text-decoration:underline}
.sugg{cursor:pointer}
.banner{border:1px solid var(--gold);border-radius:14px;padding:12px 14px;margin:12px 0;background:var(--card2)}
.warn{border-right:4px solid var(--red);padding:6px 12px;margin:8px 0;background:var(--card2);border-radius:10px}
.okbox{border-right:4px solid var(--green);padding:6px 12px;margin:8px 0;background:var(--card2);border-radius:10px}
#pulpit{position:fixed;inset:0;background:#100b06;color:var(--txt);z-index:50;overflow:auto;padding:22px 18px 90px;font-size:30px;line-height:1.9}
#pulpit h2{font-size:38px}#pulpit .axis-title{font-size:34px}
#pulpitBar{position:fixed;bottom:0;right:0;left:0;background:#241a10;padding:10px;display:flex;gap:8px;justify-content:center;z-index:51;flex-wrap:wrap}
.mapwrap{position:relative}.mapwrap svg{width:100%;background:#1d2b3a;border:1px solid var(--line);border-radius:14px}
.pt{cursor:pointer}.pt circle{fill:#e0a83c;stroke:#17110b;stroke-width:.4}.pt.sel circle{fill:#ff7a6b}
.tlvis{position:relative;margin:10px 0}.tlvis::before{content:"";position:absolute;top:0;bottom:0;right:17px;width:4px;background:var(--gold);border-radius:4px}
.tlitem{position:relative;padding:10px 48px 10px 6px;cursor:pointer}
.tlitem::before{content:"";position:absolute;right:10px;top:20px;width:18px;height:18px;border-radius:50%;background:var(--gold);border:3px solid var(--bg)}
.tlitem.nt::before{background:var(--green)}.tlitem.church::before{background:var(--blue)}
.tlitem .det{display:none}.tlitem.open .det{display:block}
audio{width:100%;margin:8px 0}
`;
document.head.appendChild(style);

const LS_LAST="sermon-last-passage", LS_BACKUP="sermon-last-backup", LS_SNAP="sermon-snapshots",
      LS_PLAN="sermon-annual-plan", LS_BANK="sermon-my-bank", LS_REMIND="sermon-plan-remind";
const countWords=s=>String(s||"").trim().split(/\s+/).filter(Boolean).length;
const minutesFor=w=>Math.max(1,Math.round(w/110*10)/10);

/* ---------- 1) التحرير الكامل بصوته ---------- */
function editedOf(f){
 if(!f.edited){
  f.edited={title:(f.titles[f.chosenTitle]||"").replace(/[«»]/g,""),
   intro:f.intros[f.chosenIntro]||"",central:f.central||"",
   axes:(f.axes||[]).map(a=>({title:a.title,ref:a.ref,body:a.body,app:a.app})),
   conclusion:f.conclusion||"",
   prayer:"يا رب، ثبّت كلمتك في قلوبنا، واجعلنا عاملين بها لا سامعين فقط. بارك كل من سمع اليوم، وامنحنا أن نعيش ما سمعناه. باسم يسوع، آمين."};
 }
 return f.edited;
}
function structureWords(f){const e=editedOf(f);
 const parts={title:countWords(e.title),intro:countWords(e.intro),central:countWords(e.central),
  axes:e.axes.reduce((n,a)=>n+countWords(a.title)+countWords(a.body)+countWords(a.app),0),
  conclusion:countWords(e.conclusion),prayer:countWords(e.prayer)};
 parts.total=Object.values(parts).reduce((a,b)=>a+b,0);return parts;}
const _structureText=structureText;
structureText=function(f){const e=editedOf(f);
 return [e.title,`${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)} — فاندايك`,"",
 "المقدمة:",e.intro,"","الفكرة المحورية:",e.central,"",
 ...e.axes.flatMap((a,i)=>[`${i+1}. ${a.title} (${a.ref})`,a.body,"التطبيق: "+a.app,""]),
 "الخاتمة والدعوة:",e.conclusion,"","الصلاة:",e.prayer,"","— Gado · مساعد بناء العظات · فكرة Samuel Samaan"].join("\n");};

/* ---------- 2) اقتراحات مسجوعة متجددة ---------- */
const RHYME_FAMILIES=[
 {rhyme:"ان",words:["الإيمان","الاطمئنان","الخسران","الأحزان","الوجدان","الإنسان","الأمان","الحنان","الغفران","الرجحان"]},
 {rhyme:"يد",words:["أكيد","جديد","سديد","بعيد","شديد","يبيد","يزيد","وحيد","مجيد","حميد"]},
 {rhyme:"ور",words:["النور","السرور","الحضور","العبور","الظهور","البذور","الجسور","الدهور"]},
 {rhyme:"يم",words:["عظيم","كريم","رحيم","مستقيم","سليم","حكيم","قديم","نعيم"]},
 {rhyme:"اب",words:["الباب","الجواب","الصواب","الاقتراب","الحساب","الغياب","التراب","السحاب"]},
 {rhyme:"اة",words:["الحياة","النجاة","الصلاة","المعاناة","المواساة","المناجاة","المساواة","المحاكاة"]},
 {rhyme:"ير",words:["تحرير","تقرير","تغيير","تبرير","تطهير","تنوير","تدبير","تفسير"]},
 {rhyme:"ّر",words:["يحرّر","يقرّر","يغيّر","يطهّر","يبرّر","يدمّر","يقدّر","يذكّر"]},
];
const TITLE_T=[["كلمةٌ","تُحيي"],["وعدٌ","يرفع"],["قلبٌ","يقبل"],["نورٌ","يبدّد"],["حقٌّ","يُغيّر"],
 ["ربٌّ","يمنح"],["صوتٌ","يوقظ"],["بابٌ","يفتح"],["يدٌ","تمسح"],["فجرٌ","يُشرق"]];
const TITLE_T3=[["كلمةٌ قريبةٌ","وخلاصٌ"],["إيمانٌ صادقٌ","ووعدٌ"],["قلبٌ مؤمنٌ","واعترافٌ"],
 ["مسيحٌ قائمٌ","ورجاءٌ"],["نورٌ ثابتٌ","وطريقٌ"],["وعدٌ أمينٌ","وقلبٌ"]];
const AXIS_T=[["كلمةٌ","تُحيي"],["قلبٌ","يقبل"],["وعدٌ","يرفع"],["حقٌّ","يُغيّر"],["نورٌ","يبدّد"],
 ["صوتٌ","يوقظ"],["بابٌ","يفتح"],["يدٌ","تمسح"],["ربٌّ","يمنح"],["فجرٌ","يُشرق"],["روحٌ","يُجدّد"],["حبٌّ","يغلب"]];
function seededRand(seed){let x=seed*2654435761%4294967296;return()=>{x=(x*1664525+1013904223)%4294967296;return x/4294967296;};}
function shuffled(arr,rnd){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function suggestBatch(f){
 f.suggSeed=(f.suggSeed||0)+1;
 const rnd=seededRand(f.suggSeed*97+countWords(f.central||"")+f.chapter);
 const fam=RHYME_FAMILIES[Math.floor(rnd()*RHYME_FAMILIES.length)];
 const words=shuffled(fam.words,rnd);
 const verbFam=fam.rhyme==="ّر";
 const tPool=verbFam?[["ربٌّ","عظيمٌ"],["مسيحٌ","قائمٌ"],["روحٌ","قدوسٌ"],["قلبٌ","جديدٌ"],["وعدٌ","أمينٌ"],["نورٌ","ثابتٌ"]]:TITLE_T;
 const t3Pool=verbFam?[["ربٌّ عظيمٌ","وقلبٌ"],["مسيحٌ قائمٌ","وروحٌ"],["وعدٌ أمينٌ","وقلبٌ"]]:TITLE_T3;
 const prev=new Set(f.lastSugg||[]);
 let titles=[];
 for(const t of shuffled(tPool,rnd)){if(titles.length>=3)break;
  const cand=`${t[0]} ${t[1]} ${words[titles.length%words.length]}`;
  if(!prev.has(cand))titles.push(cand);}
 for(const t of shuffled(t3Pool,rnd)){if(titles.length>=5)break;
  const cand=`${t[0]} ${t[1]} ${words[titles.length%words.length]}`;
  if(!prev.has(cand)&&!titles.includes(cand))titles.push(cand);}
 const fam2=RHYME_FAMILIES[Math.floor(rnd()*RHYME_FAMILIES.length)];
 const w2=shuffled(fam2.words,rnd);
 const at=shuffled(fam2.rhyme==="ّر"?[["ربٌّ","عظيمٌ"],["مسيحٌ","قائمٌ"],["روحٌ","قدوسٌ"],["قلبٌ","جديدٌ"],["وعدٌ","أمينٌ"]]:AXIS_T,rnd);
 const axes=[0,1,2].map(i=>`${at[i][0]} ${at[i][1]} ${w2[i%w2.length]}`);
 f.lastSugg=titles.concat(axes);saveFiles();
 return {titles,axes,rhyme:fam.rhyme,axisRhyme:fam2.rhyme};
}
function rhymeHtml(t){const p=String(t).trim().split(/\s+/);const last=p.pop();
 return esc(p.join(" "))+(p.length?" ":"")+`<span class="rhyme">${esc(last)}</span>`;}
function validTitleWords(t){const n=countWords(String(t).replace(/[«»]/g,""));return n>=3&&n<=5;}
function rhymeKey(t){const w=String(t).replace(/[ً-ٰٟ«»]/g,"").trim().split(/\s+/).pop()||"";
 return w.slice(-2);}

/* ---------- هيكل العظة: تحرير + اقتراحات + فحص + بنك + تسجيل ---------- */
const _tabStructure=tabStructure;
tabStructure=async function(f){
 const e=editedOf(f),w=structureWords(f);
 const base=await _tabStructure(f);
 const wc=(k,label)=>`<span class="wc" data-wc="${k}">${label}: ${w[k]} كلمة</span>`;
 const editor=`<div class="card" id="editorCard"><h2>✍️ هيكلي بصوتي — تحرير كامل</h2>
 <p class="mut">عدّل كل قسم بصوتك؛ يُحفظ تلقائياً على هاتفك أثناء الكتابة، وملاحظاتك لا تُمس. الإلقاء الهادئ نحو 110 كلمات بالدقيقة.</p>
 <p><b class="gold" data-wc="total">مجموع الهيكل: ${w.total} كلمة — إلقاء تقديري نحو ${minutesFor(w.total)} دقيقة</b></p>
 <label>العنوان الرئيسي (3-5 كلمات) ${wc("title","")}</label>
 <input class="editbox" data-edit="title" value="${esc(e.title)}">
 <label>المقدمة ${wc("intro","")}</label>
 <textarea class="editbox" data-edit="intro" rows="5">${esc(e.intro)}</textarea>
 <label>الفكرة المحورية / الرسالة المركزية ${wc("central","")}</label>
 <textarea class="editbox" data-edit="central" rows="2">${esc(e.central)}</textarea>
 ${e.axes.map((a,i)=>`<h3 class="axis-title">المحور ${i+1} (${esc(a.ref)})</h3>
 <label>عنوان المحور (3 كلمات)</label>
 <input class="editbox" data-edit="axisTitle${i}" value="${esc(a.title)}">
 <label>شرح المحور</label>
 <textarea class="editbox" data-edit="axisBody${i}" rows="5">${esc(a.body)}</textarea>
 <label>التطبيق</label>
 <textarea class="editbox" data-edit="axisApp${i}" rows="3">${esc(a.app)}</textarea>`).join("")}
 <p>${wc("axes","المحاور كلها")}</p>
 <label>الخاتمة والدعوة ${wc("conclusion","")}</label>
 <textarea class="editbox" data-edit="conclusion" rows="4">${esc(e.conclusion)}</textarea>
 <label>الصلاة الختامية ${wc("prayer","")}</label>
 <textarea class="editbox" data-edit="prayer" rows="3">${esc(e.prayer)}</textarea>
 <div style="margin-top:10px">
 <button id="restoreOrig">↩️ استعادة النص الأصلي</button>
 <button id="coherenceBtn">🔎 فحص ترابط العظة</button>
 </div></div>
 <div class="card"><h2>🎵 اقتراحات أخرى بالسجع</h2>
 <p class="mut">دفعات جديدة كل مرة، ملتزمة بقاعدتك: عنوان 3-5 كلمات، محور 3 كلمات، نفس الوزن ونفس القافية، وكلمة القافية بالذهبي. اضغط أي اقتراح ليثبت في هيكلك.</p>
 <button class="primary" id="moreSugg">اقتراحات أخرى</button>
 <p class="mut">تفتح الاقتراحات في شاشة مستقلة مع زر رجوع.</p></div>
 <div class="card"><h2>📤 تنزيل ومشاركة وطباعة</h2>
 <button class="primary" id="dlWord">تنزيل Word بتنسيقي</button>
 <button id="printPdf">طباعة / حفظ PDF</button>
 <button id="printCard">بطاقة إلقاء للطباعة</button>
 <button id="pulpitBtn">🎤 وضع المنبر</button>
 <div style="margin-top:8px">
 <label style="display:inline-block;color:var(--txt)"><input type="checkbox" id="shareNotes" style="width:auto"> تضمين ملاحظاتي الخاصة (الافتراضي: استبعادها)</label><br>
 <button id="shareFile">مشاركة ملف العظة مع خادم آخر</button>
 <button id="shareText">مشاركة كنص</button>
 </div></div>
 <div class="card"><h2>🎙️ تسجيل العظة بصوتي</h2>
 <p class="mut">سجّل تدريبك أو عظتك من داخل التطبيق؛ يُحفظ التسجيل على هاتفك لكل ملف (IndexedDB) ولا يغادره. سيطلب المتصفح إذن الميكروفون أول مرة.</p>
 <button class="primary" id="recBtn">● ابدأ التسجيل</button>
 <span class="gold" id="recTime">00:00</span>
 <div id="recList"></div></div>
 <div class="card"><h2>🏺 من بنك المقدمات والأمثلة</h2>
 <div id="bankSuggest"></div>
 <button id="openBank">افتح البنك كاملاً</button></div>`;
 return editor+base;
};

/* ---------- 5) فحص الترابط ---------- */
async function coherenceCheck(f){
 const e=editedOf(f),out=[];
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 const textNorm=norm(vs.join(" "));
 const stop=new Set("في من الى علي ان ما لا لم هو هي كان الذي التي هذا هذه مع عند بعد قبل بين كل قد اما او ثم بل لكن اذا عن غير دون نحو فيه فيها منه منها به بها له لها لهم".split(" "));
 const textWords=new Set(textNorm.split(/[^؀-ۿ]+/).filter(x=>x.length>2&&!stop.has(x)));
 if(!validTitleWords(e.title))out.push(["العنوان "+countWords(e.title)+" كلمات، وقاعدتك 3-5 كلمات.","اختصر العنوان أو اضغط «اقتراحات أخرى» واختر عنواناً ملتزماً."]);
 const axisTitles=e.axes.map(a=>a.title);
 axisTitles.forEach((t,i)=>{if(countWords(t)!==3)out.push([`عنوان المحور ${i+1} «${t}» ${countWords(t)} كلمات، وقاعدتك 3 كلمات.`,"اجعله ثلاث كلمات على وزن إخوته."]);});
 const keys=axisTitles.map(rhymeKey);
 if(new Set(keys).size>1)out.push(["عناوين المحاور ليست على قافية واحدة ("+axisTitles.join(" / ")+").","وحّد الكلمة الأخيرة قافيةً؛ زر «اقتراحات أخرى» يعطيك ثلاثية مسجوعة جاهزة."]);
 e.axes.forEach((a,i)=>{
  const bodyWords=norm(a.title+" "+a.body).split(/[^؀-ۿ]+/).filter(x=>x.length>2&&!stop.has(x));
  const shared=bodyWords.filter(x=>textWords.has(x)||[...textWords].some(t=>t.startsWith(x.slice(0,4))||x.startsWith(t.slice(0,4))));
  if(shared.length<3)out.push([`المحور ${i+1} «${a.title}» قليل الصلة اللفظية بكلمات النص (${shared.length} كلمة مشتركة)؛ قد يكون خرج عن النص.`,"اربط الشرح بكلمة أو آية محددة من المقطع واذكرها صراحة في أول الشرح."]);
  if(countWords(a.app)<8)out.push([`تطبيق المحور ${i+1} ناقص أو قصير جداً.`,"اكتب خطوة عملية محددة: ماذا يفعل السامع هذا الأسبوع، وأين، ومع من؟"]);
  if(countWords(a.body)<40)out.push([`شرح المحور ${i+1} قصير (${countWords(a.body)} كلمة) قياساً ببقية الهيكل.`,"وسّعه من سياق النص وشاهد مكمل ومثال من الحياة."]);
 });
 const trans=(f.delivery&&f.delivery.transitions)||[];
 if(trans.length<e.axes.length-1)out.push(["انتقالات بين المحاور ناقصة.","أضف جملة رابطة مسجوعة بين كل محور والذي يليه من تبويب فن الإلقاء."]);
 else trans.forEach((t,i)=>{if(countWords(t)<4)out.push([`الانتقالة ${i+1} ضعيفة/قصيرة: «${t}»`,"اجعلها جملة كاملة تلخص ما مضى وتفتح ما يأتي."]);});
 if(countWords(e.intro)<30)out.push(["المقدمة قصيرة جداً.","ابدأ بمشهد من الحياة وسؤال يمس السامع ثم ادخل إلى النص."]);
 if(!/صل|يا رب|آمين/.test(e.prayer))out.push(["الصلاة الختامية غير واضحة.","اختم بصلاة قصيرة تجمع رسالة العظة."]);
 const w=structureWords(f);
 if(w.total<800)out.push([`الهيكل كله ${w.total} كلمة (نحو ${minutesFor(w.total)} دقيقة)؛ أقصر من عظة كاملة.`,"وسّع شرح المحاور وأمثلتها حتى نحو 2500-3300 كلمة لعظة 25-30 دقيقة."]);
 return out;
}

/* ---------- 3) Word / PDF / بطاقة إلقاء بتنسيقه ---------- */
async function sermonDocHtml(f,opts){
 opts=opts||{};const e=editedOf(f);
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 const words=await matchWords(f.book,f.chapter,f.from,f.to);
 let refsHtml="";
 for(const r of (f.refs||[]).slice(0,8)){const b=bookByCode(r.code);
  refsHtml+=`<h3>${esc(b?shortName(b):r.code)} ${r.ch}: ${r.v}</h3><p class="verse">${esc(await refText(r.code,r.ch,r.v))}</p><p>${esc(r.note||"")}</p>`;}
 const ill=typeof illustrationsFor==="function"?illustrationsFor(vs.join(" ")+" "+(f.focus||"")):[];
 const w=structureWords(f);
 return `<!DOCTYPE html><html lang="ar-SA" dir="rtl"><head><meta charset="utf-8">
<title>${esc(e.title)}</title><style>
@page{size:A4;margin:1.2cm 1.4cm}
body{direction:rtl;text-align:right;font-family:"Traditional Arabic","Amiri",Tahoma,Arial,sans-serif;font-size:17pt;line-height:1.95;color:#111}
h1{color:#c00000;text-align:center;font-size:26pt;margin:6pt 0}
h2{color:#c00000;font-size:20pt;margin:16pt 0 6pt}
h3{color:#1e7a34;font-size:18pt;margin:14pt 0 4pt}
.verse{color:#1455a5}
.ref{text-align:center;color:#555;font-size:14pt}
p{margin:6pt 0;text-align:justify}
.app b{color:#8a5a00}
.meta{text-align:center;color:#555;font-size:13pt}
.wm{position:fixed;top:42%;left:0;right:0;text-align:center;font-size:96pt;font-weight:bold;letter-spacing:10pt;color:rgba(224,168,60,.10);transform:rotate(-24deg);pointer-events:none;z-index:0}
.gado-foot{margin-top:28pt;padding-top:8pt;border-top:1pt solid #e0a83c;text-align:center;color:#8a5a00;font-size:13pt}
.gado-foot b{letter-spacing:3pt}
</style></head><body>
<div class="wm" aria-hidden="true">Gado</div>
<h1>${esc(e.title)}</h1>
<p class="ref">${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ترجمة فاندايك${f.occasion?" · "+esc(f.occasion):""}</p>
<p class="meta">نحو ${w.total} كلمة — إلقاء تقديري ${minutesFor(w.total)} دقيقة</p>
<h2>مقدمة</h2><p>${esc(e.intro)}</p>
<h2>النص الكتابي</h2>
${vs.map((v,i)=>`<p class="verse"><b>${f.from+i}</b> ${esc(v)}</p>`).join("")}
<p class="ref">(${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)})</p>
<h2>الفكرة المحورية</h2><p>${esc(e.central)}</p>
${e.axes.map((a,i)=>`<h3>${i+1}. ${esc(a.title)} (${esc(a.ref)})</h3><p>${esc(a.body)}</p><p class="app"><b>التطبيق:</b> ${esc(a.app)}</p>`).join("")}
${ill.length?`<h2>أمثلة تقرّب النص</h2>${ill.map(([k,v])=>`<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}`:""}
<h2>الخاتمة والدعوة</h2><p>${esc(e.conclusion)}</p>
<h2>الصلاة</h2><p>${esc(e.prayer)}</p>
${refsHtml?`<h2>شواهد مرتبطة</h2>${refsHtml}`:""}
${words.length?`<h2>كلمات من اللغات الأصلية</h2>${words.slice(0,21).map(x=>`<p><b>${esc(x.form)}</b> (${esc(x.tr||"")} — ${esc(x.lang||"")}، سترونج ${esc(x.strong||"")}): ${esc(x.meaning||"")}${x.use?" — "+esc(x.use):""}</p>`).join("")}`:""}
${opts.includeNotes&&f.notes?`<h2>ملاحظاتي</h2><p>${esc(f.notes)}</p>`:""}
<p class="gado-foot"><b>Gado</b> · S.R.S · مساعد بناء العظات · فكرة Samuel Samaan</p>
</body></html>`;
}
function downloadBlob(blob,name){const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},4000);}
async function downloadWord(f,includeNotes){
 const html=await sermonDocHtml(f,{includeNotes});
 downloadBlob(new Blob(["\ufeff"+html],{type:"application/msword"}),
  "عظة-"+editedOf(f).title.replace(/[\\/:*?"<>|«»]/g,"").trim()+".doc");
 toast("نُزّل ملف Word بتنسيقك (آيات زرقاء، عناوين حمراء، محاور خضراء، من اليمين)");}
async function printSermon(f){
 const html=await sermonDocHtml(f,{});
 const win=window.open("","_blank");
 if(!win){toast("اسمح بالنوافذ المنبثقة للطباعة، أو نزّل Word");return;}
 win.document.write(html+"<script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script>");
 win.document.close();}
function pulpitCardHtml(f){
 const e=editedOf(f),d=f.delivery||{},trans=d.transitions||[];
 const per=Math.max(3,Math.round((minutesFor(structureWords(f).total)-10)/3));
 return `<!DOCTYPE html><html lang="ar-SA" dir="rtl"><head><meta charset="utf-8"><title>بطاقة إلقاء</title><style>
@page{size:A4;margin:1.2cm}body{direction:rtl;text-align:right;font-family:Tahoma,Arial,sans-serif;font-size:16pt;line-height:1.8;color:#111}
h1{color:#c00000;text-align:center;font-size:24pt}h2{color:#c00000;font-size:18pt;margin:12pt 0 4pt}
.axis{color:#1e7a34;font-size:19pt;font-weight:bold}.gold{color:#8a5a00;font-weight:bold}
table{width:100%;border-collapse:collapse}td,th{border:1px solid #999;padding:6pt;text-align:right}
.wm{position:fixed;top:42%;left:0;right:0;text-align:center;font-size:84pt;font-weight:bold;letter-spacing:10pt;color:rgba(224,168,60,.12);transform:rotate(-24deg);pointer-events:none;z-index:0}
.gado-foot{margin-top:20pt;padding-top:6pt;border-top:1pt solid #e0a83c;text-align:center;color:#8a5a00;font-size:12pt}.gado-foot b{letter-spacing:3pt}
</style></head><body>
<div class="wm" aria-hidden="true">Gado</div>
<h1>${esc(e.title)}</h1>
<p style="text-align:center">${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — فاندايك</p>
<h2>الرسالة المركزية</h2><p>${esc(e.central)}</p>
<h2>المحاور والانتقالات</h2>
${e.axes.map((a,i)=>`<p class="axis">${i+1}. ${esc(a.title)} <span style="color:#1455a5">(${esc(a.ref)})</span></p>
<p><b>التطبيق:</b> ${esc(a.app)}</p>
${trans[i]?`<p class="gold">⇐ انتقالة: ${esc(trans[i])}</p>`:""}`).join("")}
${d.refrain?`<p class="gold">اللازمة: ${esc(d.refrain)}</p>`:""}
<h2>التوقيت</h2><table><tr><th>الجزء</th><th>الدقائق</th></tr>
<tr><td>مقدمة وقراءة النص</td><td>6</td></tr>
${e.axes.map((a,i)=>`<tr><td>المحور ${i+1}: ${esc(a.title)}</td><td>${per}</td></tr>`).join("")}
<tr><td>خاتمة ودعوة وصلاة</td><td>6</td></tr></table>
<p class="gado-foot"><b>Gado</b> · S.R.S · مساعد بناء العظات · فكرة Samuel Samaan</p>
</body></html>`;}
function printCard(f){const win=window.open("","_blank");
 if(!win){toast("اسمح بالنوافذ المنبثقة للطباعة");return;}
 win.document.write(pulpitCardHtml(f)+"<script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script>");
 win.document.close();}

/* ---------- 6) مشاركة دون ملاحظات خاصة ---------- */
function sharePayload(f,includeNotes){
 const c=JSON.parse(JSON.stringify(f));
 if(!includeNotes){delete c.notes;}
 delete c.suggSeed;delete c.lastSugg;
 return {app:"sermon-assistant",version:9,watermark:"Gado",logo:"S.R.S",idea:"فكرة Samuel Samaan",files:[c]};}
async function shareSermonFile(f,includeNotes){
 const payload=JSON.stringify(sharePayload(f,includeNotes),null,1);
 const name="عظة-"+editedOf(f).title.replace(/[\\/:*?"<>|«»]/g,"").trim()+".json";
 const file=new File([payload],name,{type:"application/json"});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  await navigator.share({files:[file],title:editedOf(f).title,
   text:"ملف عظة من مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan"+(includeNotes?"":" (دون ملاحظات خاصة)")});
 }else{downloadBlob(new Blob([payload],{type:"application/json"}),name);
  toast("نُزّل ملف المشاركة"+(includeNotes?"":" دون ملاحظاتك الخاصة")+" — أرسله لمن تشاء، ويستورده من التطبيق بدمج لا يحذف ملفاته");}}

/* ---------- تسجيل صوتي IndexedDB ---------- */
function idb(){return new Promise((res,rej)=>{
 const r=indexedDB.open("sermon-recordings",1);
 r.onupgradeneeded=()=>r.result.createObjectStore("rec",{keyPath:"id"});
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function recSave(rec){const db=await idb();return new Promise((res,rej)=>{
 const tx=db.transaction("rec","readwrite");tx.objectStore("rec").put(rec);
 tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}
async function recList(fileId){const db=await idb();return new Promise((res,rej)=>{
 const rq=db.transaction("rec").objectStore("rec").getAll();
 rq.onsuccess=()=>res(rq.result.filter(r=>r.fileId===fileId).sort((a,b)=>b.date-a.date));
 rq.onerror=()=>rej(rq.error);});}
async function recDelete(id){const db=await idb();return new Promise((res,rej)=>{
 const tx=db.transaction("rec","readwrite");tx.objectStore("rec").delete(id);
 tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}
let _rec=null,_recTimer=null,_recStream=null,_recStarting=false;
function micErrorText(e){
 const n=(e&&e.name)||String(e||"");
 if(n==="NotAllowedError"||n==="SecurityError")return "رُفض إذن الميكروفون. الحل: اضغط أيقونة القفل/الإعدادات بجانب رابط الموقع في Chrome، فعّل «الميكروفون» لهذا الموقع، ثم أعد المحاولة. وإن كنت داخل التطبيق المثبّت: إعدادات الهاتف ← التطبيقات ← Chrome/المتصفح ← الأذونات ← الميكروفون ← سماح.";
 if(n==="NotFoundError"||n==="OverconstrainedError")return "لا ميكروفون متاحًا على الجهاز أو مشغول بتطبيق آخر. أغلق أي مكالمة/تسجيل آخر، انزع سماعة البلوتوث إن علقت، ثم أعد المحاولة.";
 if(n==="NotReadableError"||n==="AbortError")return "تعذّرت قراءة الميكروفون (قد يكون مشغولًا أو محجوبًا من النظام). أغلق التطبيقات التي تستعمل الصوت وأعد المحاولة، أو أعد تشغيل المتصفح.";
 if(n==="TypeError")return "المتصفح لا يتيح الميكروفون هنا؛ افتح رابط التطبيق في Chrome مباشرة (لا داخل متصفح تطبيق آخر) وتأكد أن الرابط يبدأ بـ https.";
 return "تعذّر بدء التسجيل ("+n+"). أعد المحاولة، وإن تكرر افتح التطبيق في Chrome وفعّل إذن الميكروفون من إعدادات الموقع.";
}
async function refreshRecList(f){
 const box=$("#recList");if(!box)return;
 try{const list=await recList(f.id);
  box.innerHTML=list.length?list.map(r=>`<div class="card" style="background:var(--card2)">
   <b class="gold">${new Date(r.date).toLocaleString("ar")}</b> — ${Math.round(r.duration)} ثانية، ${(r.blob.size/1048576).toFixed(1)} ميغابايت
   <audio controls src="${URL.createObjectURL(r.blob)}"></audio>
   <button data-recdel="${r.id}" class="danger">حذف التسجيل</button></div>`).join("")
  :'<p class="mut">لا تسجيلات لهذا الملف بعد.</p>';
  box.querySelectorAll("[data-recdel]").forEach(b=>b.onclick=async()=>{
   if(confirm("حذف هذا التسجيل نهائياً؟")){await recDelete(b.dataset.recdel);refreshRecList(f);}});
 }catch(e){box.innerHTML='<p class="mut">تعذّر فتح مخزن التسجيلات: '+esc(e.message)+'</p>';}
}
async function toggleRecord(f){
 const btn=$("#recBtn"),time=$("#recTime");
 const msg=t=>{let m=$("#recMsg");if(!m&&btn){m=document.createElement("p");m.id="recMsg";m.className="mut";m.setAttribute("aria-live","polite");btn.after(m);}if(m)m.textContent=t;};
 if(_rec){try{_rec.stop();}catch(e){}return;}
 if(_recStarting)return;
 if(!window.isSecureContext){msg("التسجيل يحتاج رابطًا آمنًا https؛ افتح رابط التطبيق الرسمي في Chrome.");return;}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){
  msg("التسجيل غير مدعوم في هذا المتصفح؛ افتح رابط التطبيق في Chrome على الهاتف ثم أعد المحاولة.");return;}
 _recStarting=true;if(btn){btn.disabled=true;btn.textContent="🎤 بانتظار إذن الميكروفون…";}
 msg("سيطلب المتصفح إذن الميكروفون الآن؛ اضغط «سماح» ليبدأ التسجيل.");
 let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}
 catch(e){_recStarting=false;if(btn){btn.disabled=false;btn.textContent="● ابدأ التسجيل";}msg(micErrorText(e));toast("لم يبدأ التسجيل — اقرأ سبب الحل أسفل الزر");return;}
 _recStream=stream;
 const chunks=[],t0=Date.now();
 const mime=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(m=>{try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}});
 try{_rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);}
 catch(e){stream.getTracks().forEach(t=>t.stop());_recStarting=false;if(btn){btn.disabled=false;btn.textContent="● ابدأ التسجيل";}msg(micErrorText(e));return;}
 _rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
 _rec.onerror=e=>{msg("حدث خطأ أثناء التسجيل؛ أوقف وحاول من جديد. إن تكرر، أغلق تطبيقات الصوت الأخرى.");};
 _rec.onstop=async()=>{
  clearInterval(_recTimer);stream.getTracks().forEach(t=>t.stop());_recStream=null;
  const blob=new Blob(chunks,{type:(_rec&&_rec.mimeType)||mime||"audio/webm"});
  _rec=null;_recStarting=false;
  if(btn){btn.disabled=false;btn.textContent="● ابدأ التسجيل";}
  if(time)time.textContent="00:00";
  if(!blob.size){msg("لم يُلتقط أي صوت؛ تأكد أن الميكروفون غير مكتوم وقرّب الهاتف ثم أعد المحاولة.");return;}
  try{await recSave({id:"r"+Date.now(),fileId:f.id,date:Date.now(),duration:(Date.now()-t0)/1000,blob});
   msg("حُفظ التسجيل على هاتفك.");toast("حُفظ التسجيل على هاتفك");refreshRecList(f);}
  catch(e){msg("سُجّل الصوت لكن تعذّر حفظه (قد تكون مساحة الهاتف ممتلئة): "+e.message);}
 };
 try{_rec.start(1000);}catch(e){stream.getTracks().forEach(t=>t.stop());_rec=null;_recStarting=false;
  if(btn){btn.disabled=false;btn.textContent="● ابدأ التسجيل";}msg(micErrorText(e));return;}
 _recStarting=false;
 if(btn){btn.disabled=false;btn.textContent="■ أوقف واحفظ";}
 msg("🔴 يُسجَّل الآن… تكلّم، ثم اضغط «أوقف واحفظ».");
 _recTimer=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);
  if(time)time.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");},500);
}

/* ---------- وضع المنبر ---------- */
let _wakeLock=null;
async function openPulpit(f){
 const e=editedOf(f),d=f.delivery||{},trans=d.transitions||[];
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 const sections=[
  `<div class="title-big" style="font-size:42px">${rhymeHtml(e.title)}</div>
   <p style="text-align:center" class="mut">${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)}</p>
   <h2>المقدمة</h2><p>${esc(e.intro)}</p>`,
  `<h2>النص</h2>${vs.map((v,i)=>`<p class="verse" style="font-size:32px"><b class="gold">${f.from+i}</b> ${esc(v)}</p>`).join("")}
   <h2>الرسالة المركزية</h2><p>${esc(e.central)}</p>`,
  ...e.axes.map((a,i)=>`<h3 class="axis-title">${i+1}. ${rhymeHtml(a.title)} <span class="verse">(${esc(a.ref)})</span></h3>
   <p>${esc(a.body)}</p><p><b class="gold">التطبيق:</b> ${esc(a.app)}</p>
   ${trans[i]?`<p class="gold">⇐ ${esc(trans[i])}</p>`:""}`),
  `<h2>الخاتمة والدعوة</h2><p>${esc(e.conclusion)}</p><h2>الصلاة</h2><p>${esc(e.prayer)}</p>`];
 let idx=0,sec=0,timer=null;
 const div=document.createElement("div");div.id="pulpit";
 div.innerHTML=`<div id="pulpitBody"></div>
 <div id="pulpitBar"><button id="pPrev">→ السابق</button>
 <span class="gold" id="pTime">00:00</span><span class="mut" id="pPos"></span>
 <button id="pNext">التالي ←</button><button id="pClose">✕ إغلاق</button></div>`;
 document.body.appendChild(div);
 const show=()=>{$("#pulpitBody").innerHTML=sections[idx];
  $("#pPos").textContent=(idx+1)+" / "+sections.length;div.scrollTop=0;};
 show();
 timer=setInterval(()=>{sec++;const el=$("#pTime");if(el)el.textContent=
  String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");},1000);
 try{if(navigator.wakeLock)_wakeLock=await navigator.wakeLock.request("screen");}catch(e){}
 const close=()=>{clearInterval(timer);div.remove();
  if(_wakeLock){_wakeLock.release().catch(()=>{});_wakeLock=null;}};
 $("#pClose").onclick=close;
 $("#pNext").onclick=()=>{if(idx<sections.length-1){idx++;show();}};
 $("#pPrev").onclick=()=>{if(idx>0){idx--;show();}};
 let tx=null;
 div.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});
 div.addEventListener("touchend",e=>{if(tx===null)return;
  const dx=e.changedTouches[0].clientX-tx;tx=null;
  if(dx<-60&&idx<sections.length-1){idx++;show();}
  if(dx>60&&idx>0){idx--;show();}},{passive:true});
}

/* ---------- 6) تفاسير لكل مقطع مع روابط المصادر ---------- */
function commentatorUrl(src,code,ch){
 if(!src||!src.urlPattern)return "";
 if(typeof commentaryUrl==="function")return commentaryUrl(src.key,code,ch)||"";
 const slug=(src.slugs&&src.slugs[code])||code.toLowerCase();
 return src.urlPattern.replace("{book}",slug).replace("{ch}",ch);
}
function commentaryForPassage(code,ch,from,to,bookName){
 const key=code+"|"+ch+"|"+from+"|"+to;
 const exact=(typeof COMMENTARY_PASSAGES!=="undefined"&&COMMENTARY_PASSAGES[key])||null;
 const sources=(typeof COMMENTATOR_SOURCES!=="undefined")?COMMENTATOR_SOURCES:[];
 return sources.map(src=>{
  const url=commentatorUrl(src,code,ch);
  const text=exact&&exact[src.key]?exact[src.key]:null;
  const full=src.fullText===true;
  return {src,url,text,full,
   label:full
     ?(text?"ملخص عربي بتصرف عن منهج المفسر وتركيزه — ليس اقتباساً حرفياً؛ النص الكامل لشرح هذا الإصحاح من زر «النص الكامل»"
            :"لا ملخص محفوظاً لهذا المقطع عندنا؛ النص الكامل لشرح "+(bookName||"")+" "+ch+" عند هذا المفسر من زر «النص الكامل»، ولا تنسب إليه كلاماً لم تقرأه")
     :(text?"ملخص عربي بتصرف فقط — ليس اقتباساً حرفياً، ولا نص كامل لهذا المفسر هنا لأنه محمي بحقوق النشر"
            :"لا ملخص محفوظاً لهذا المقطع عندنا، ولا نص كامل لهذا المفسر هنا لأنه محمي بحقوق النشر؛ يُراجع شرحه في كتابه المطبوع أو الإلكتروني المشترى، ولا تنسب إليه كلاماً لم تقرأه")};
 });
}
function commentariesHtml(code,ch,from,to,bookName){
 const rows=commentaryForPassage(code,ch,from,to,bookName);
 return `<div class="card"><h2>تفاسير هذا المقطع — السبعة المعتمدون</h2>
 <p class="mut">أمانة صارمة: لا اقتباس مختلق. هنري وجيل وبارنز وكلارك نصوصهم الأصلية مشاع عام وتُقرأ كاملة من روابطهم؛ كوزيك متاح مجاناً على موقعه بحقوقه؛ ماكدونالد وناشد حنا محميان بحقوق فلا نقل حرفي منهما. الشروح العربية هنا بتصرف أمين موسوم، والنص الكتابي هو الأساس.</p>
 ${rows.map(({src,url,text,label,full})=>`<h3>${esc(src.name)}</h3>
 <small class="src">${esc(src.work)} — ${esc(src.rights)}</small>
 ${text?`<p>${esc(text)}</p>`:""}
 <p class="mut">${esc(label)}</p>
 ${src.accessNote?`<p class="mut">${esc(src.accessNote)}</p>`:""}
 ${url?(full
   ?`<p><a href="${esc(url)}" target="_blank" rel="noopener" style="display:inline-block;padding:8px 16px;border:1px solid var(--gold);border-radius:8px;color:var(--gold);text-decoration:none;font-weight:bold">📖 النص الكامل — ${esc(src.name)}: ${esc(bookName||"")} ${ch}</a></p>`
   :`<p><a href="${esc(url)}" target="_blank" rel="noopener" style="color:var(--gold)">🔗 ${src.key==="nashid"?"صفحة المؤلف لدى الناشر":"صفحة الناشر"} — لا نص كامل هنا: ${esc(src.name)}</a></p>`):""}
 ${src.note?`<p class="mut">${esc(src.note)}</p>`:""}`).join("")}
 <h3>مقارنة المناهج وورقة عمل</h3>${commentaryCompareHtml()}
 ${typeof COMMENTARY_WORKSHEET!=="undefined"?`<table class="cmp"><tr><th>المفسر</th><th>سؤالك لشرحه</th><th>يمتاز / احذر</th></tr>${COMMENTARY_WORKSHEET.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`:""}
 </div>`;
}
tabCommentary=function(f){return commentariesHtml(f.book,f.chapter,f.from,f.to,f.bookName)
 +`<div class="card"><h2>الشروح الحرفية للمقطع</h2><p class="mut">شروح الكلاسيكيين الأربعة بنصها الحرفي المشاع، وملخصات المعاصرين الثلاثة مع روابط مصادرها.</p>
 <button class="primary" id="literalCommBtn">افتح الشروح الحرفية</button></div>`;};
document.addEventListener("click",async e=>{
 if(e.target&&e.target.id==="literalCommBtn"){
  const f=(typeof files!=="undefined"?files:[]).find(x=>x.id===state.fileId);
  if(!f||typeof literalCommentariesHtml!=="function")return;
  const html=await literalCommentariesHtml(f.book,f.chapter,f.from,f.to,f.commentaries||[]);
  if(typeof openScreen==="function")await openScreen("الشروح الحرفية للمقطع",`<div class="card"><h2>الشروح الحرفية — ${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)}</h2>${html}</div>`,null,{key:"literal:"+f.id});
 }});

/* ---------- 7) نطق الكلمات الأصلية مربوطة بآيتها ---------- */
const _wordCardHtml=wordCardHtml;
wordCardHtml=function(w,i,open){
 let html=_wordCardHtml(w,i,open);
 const verseBadge=(w.verses&&w.verses.length)
  ?`<span class="badge" style="font-size:17px">آية ${w.verses.join("، ")}</span>`:"";
 html=html.replace("</summary>",
  `${verseBadge} <button data-speak="${i}" type="button">🔊 انطق الكلمة</button></summary>`);
 return html;
};
const _wireOriginal=wireOriginal;
wireOriginal=function(root){
 _wireOriginal(root);
 root.querySelectorAll("[data-speak]").forEach(b=>b.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  const w=_wordCards[+b.dataset.speak];if(!w)return;
  speakWord(w);});
};
function loadVoices(){
 return new Promise(res=>{
  if(!window.speechSynthesis)return res([]);
  let v=speechSynthesis.getVoices();
  if(v&&v.length)return res(v);
  let done=false;const fin=()=>{if(!done){done=true;res(speechSynthesis.getVoices()||[]);}};
  speechSynthesis.addEventListener("voiceschanged",fin,{once:true});
  setTimeout(fin,1500);
 });
}
function pickVoice(voices,lang){
 const L=lang.toLowerCase(),pre=L.slice(0,2);
 return voices.find(v=>(v.lang||"").toLowerCase()===L)
  ||voices.find(v=>(v.lang||"").toLowerCase().startsWith(pre+"-"))
  ||voices.find(v=>(v.lang||"").toLowerCase().startsWith(pre))
  ||null;
}
function speakText(text,lang,voice,rate){
 return new Promise((res,rej)=>{
  const u=new SpeechSynthesisUtterance(text);
  u.lang=lang;if(voice)u.voice=voice;u.rate=rate||0.8;u.pitch=1;
  let settled=false;const ok=()=>{if(!settled){settled=true;res(true);}};
  u.onend=ok;u.onerror=e=>{if(!settled){settled=true;
   if(e.error==="interrupted"||e.error==="canceled")res(false);else rej(new Error(e.error||"speech-error"));}};
  try{speechSynthesis.cancel();speechSynthesis.resume();speechSynthesis.speak(u);}catch(e){rej(e);return;}
  setTimeout(()=>{if(!settled&&!speechSynthesis.speaking&&!speechSynthesis.pending)ok();},4000);
 });
}
function speakHelpBox(w,langName,translit,closeVoice){
 let box=$("#speakHelp");if(box)box.remove();
 box=document.createElement("div");box.id="speakHelp";box.className="card";
 box.setAttribute("role","dialog");box.setAttribute("aria-live","polite");
 box.style.cssText="position:fixed;inset:auto 12px 12px 12px;z-index:9999;max-height:75vh;overflow:auto;box-shadow:0 8px 40px rgba(0,0,0,.45)";
 box.innerHTML=`<h3>🔊 نطق الكلمة ${langName==="يوناني"?"اليونانية":"العبرية"}</h3>
 <p><b class="gold" style="font-size:24px">${esc(w.form||"")}</b></p>
 <p>النطق المكتوب صوتيًا: <b dir="ltr">${esc(translit||"—")}</b>${w.pron&&w.tr&&w.pron!==w.tr?` <span class="mut">(${esc(w.pron)})</span>`:""}</p>
 <p class="mut">لا صوت ${langName} مثبّت على هذا الهاتف، فلا يستطيع التطبيق نطق الحروف الأصلية بنفسه. البديل الآن: نطق الكتابة الصوتية بصوت قريب متاح (تقريبي، لا يغني عن الصوت الأصلي)، أو تثبيت الصوت ${langName} مرة واحدة:</p>
 <ol style="line-height:1.9">
 <li>افتح <b>إعدادات الهاتف</b> ← <b>إمكانية الوصول</b> (أو الإدارة العامة) ← <b>تحويل النص إلى كلام</b>.</li>
 <li>اختر محرك <b>Google لتحويل النص إلى كلام</b> ← أيقونة الترس ⚙️ ← <b>تثبيت بيانات الصوت</b>.</li>
 <li>اختر <b>${langName==="يوناني"?"اليونانية (Ελληνικά)":"العبرية (עברית)"}</b> ونزّل صوتها، ثم ارجع للتطبيق واضغط «انطق الكلمة» من جديد.</li>
 </ol>
 <p class="mut">إن لم تجد الخيار: حدّث تطبيق «خدمات الصوت من Google» من متجر Play، أو جرّب من Chrome بدل متصفح آخر.</p>
 ${closeVoice?'<button class="primary" id="speakCloseVoice">انطق الكتابة الصوتية بصوت قريب (تقريبي)</button>':""}
 <button id="speakHelpClose">إغلاق</button>`;
 document.body.appendChild(box);
 box.querySelector("#speakHelpClose").onclick=()=>box.remove();
 const cb=box.querySelector("#speakCloseVoice");
 if(cb)cb.onclick=async()=>{try{await speakText(translit,closeVoice.lang,closeVoice,0.75);
  toast("نُطقت الكتابة الصوتية بصوت "+(closeVoice.lang||"")+" — نطق تقريبي");}
  catch(e){toast("تعذّر النطق القريب أيضًا؛ ارفع صوت الهاتف وأعد المحاولة");}};
 return box;
}
async function speakWord(w){
 const isHeb=(w.lang||"").includes("عبرية")||(w.lang||"").includes("آرامية");
 const lang=isHeb?"he-IL":"el-GR",langName=isHeb?"عبري":"يوناني";
 const translit=w.tr||w.pron||w.form||"";
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
  toast("النطق الصوتي غير مدعوم في هذا المتصفح؛ النطق المكتوب: "+translit);
  speakHelpBox(w,langName,translit,null);return;}
 const voices=await loadVoices();
 const voice=pickVoice(voices,lang);
 if(voice){
  try{await speakText(w.form,lang,voice,0.75);
   toast("نُطقت الكلمة بصوت "+langName+" ("+(voice.name||voice.lang)+") — النطق المكتوب: "+translit);}
  catch(e){toast("تعذّر إخراج الصوت؛ ارفع صوت الهاتف، أوقف أي صوت آخر، واضغط «انطق الكلمة» من جديد");
   speakHelpBox(w,langName,translit,pickVoice(voices,"ar")||pickVoice(voices,"en"));}
  return;
 }
 const close=pickVoice(voices,"ar")||pickVoice(voices,"en")||voices[0]||null;
 speakHelpBox(w,langName,translit,close);
 toast("لا صوت "+langName+" على الهاتف؛ النطق المكتوب: "+translit+" — انظر البدائل أسفل الشاشة");
 if(close){try{await speakText(translit,close.lang,close,0.75);}catch(e){}}
}

/* ---------- 8) خرائط تفاعلية وخط زمني بصري ---------- */
function allPlaces(){return PLACES.concat((typeof PLACES_EXTRA!=="undefined"?PLACES_EXTRA:[])
 .filter(p=>!PLACES.some(x=>x[0]===p[0])));}
function haversineKm(a,b){const R=6371,dLa=(b.lat-a.lat)*Math.PI/180,dLo=(b.lon-a.lon)*Math.PI/180;
 const h=Math.sin(dLa/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLo/2)**2;
 return Math.round(2*R*Math.asin(Math.sqrt(h)));}
let _mapZoom=1,_mapSel=null;
renderPlaces=async function(app){
 await loadBooks();
 const places=allPlaces();
 const coords=(typeof PLACE_COORDS!=="undefined")?PLACE_COORDS:{};
 const withC=places.filter(p=>coords[p[0]]);
 const lats=withC.map(p=>coords[p[0]].lat),lons=withC.map(p=>coords[p[0]].lon);
 const minLa=Math.min(...lats),maxLa=Math.max(...lats),minLo=Math.min(...lons),maxLo=Math.max(...lons);
 const X=lon=>6+(lon-minLo)/Math.max(1,(maxLo-minLo))*88;
 const Y=lat=>94-(lat-minLa)/Math.max(1,(maxLa-minLa))*88;
 const pts=withC.map(p=>{const c=coords[p[0]];
  return `<g class="pt" data-place="${esc(p[0])}"><circle cx="${X(c.lon).toFixed(1)}" cy="${Y(c.lat).toFixed(1)}" r="1.7"/>
  <text x="${X(c.lon).toFixed(1)}" y="${(Y(c.lat)-2.6).toFixed(1)}" fill="#f3e9d7" font-size="3.1" text-anchor="middle">${esc(p[0])}</text></g>`;}).join("");
 app.innerHTML=`<button class="back" id="back">→ رجوع</button><h1>الأماكن الكتابية — خريطة تفاعلية</h1>
 <div class="card"><div>
 <button id="zoomIn">＋ تكبير</button><button id="zoomOut">－ تصغير</button>
 <span class="mut">انقر أي مكان لوصفه وشواهده ومسافته؛ وانقر مكاناً ثانياً لحساب المسافة بينهما.</span></div>
 <div class="mapwrap"><svg id="placeMap" viewBox="0 0 100 100" role="img" aria-label="خريطة أماكن تفاعلية">
 <rect x="0" y="0" width="100" height="100" fill="#1d2b3a"/>
 <text x="8" y="50" fill="#8fc3ff" font-size="4" transform="rotate(-90 8 50)">البحر المتوسط غرباً</text>
 <g id="mapG">${pts}</g></svg></div>
 <p class="mut">مواضع بإحداثيات تقريبية حقيقية (${withC.length} مكاناً) للتصور الوعظي والمسافات التقريبية، لا للملاحة.</p>
 <p class="mut">اختر مكاناً من الخريطة أو القائمة فيفتح في شاشة مستقلة.</p></div>
 <div class="card"><h2>كل الأماكن</h2>
 ${places.map(p=>`<button data-placebtn="${esc(p[0])}">${esc(p[0])}</button>`).join("")}</div>`;
 $("#back").onclick=()=>{state.view="study";render();};
 const applyZoom=()=>{const g=$("#mapG");if(g)g.setAttribute("transform",
  `translate(${50-50*_mapZoom} ${50-50*_mapZoom}) scale(${_mapZoom})`);};
 $("#zoomIn").onclick=()=>{_mapZoom=Math.min(4,_mapZoom*1.4);applyZoom();};
 $("#zoomOut").onclick=()=>{_mapZoom=Math.max(1,_mapZoom/1.4);applyZoom();};
 applyZoom();
 if(_mapSel)app.querySelectorAll(".pt").forEach(g=>g.classList.toggle("sel",g.dataset.place===_mapSel));
 async function showPlace(name){
  const p=places.find(x=>x[0]===name);if(!p)return;
  const c=coords[name],jer=coords["أورشليم"];
  let dist="";
  if(c&&jer&&name!=="أورشليم")dist=`<p><b class="gold">المسافة التقريبية من أورشليم:</b> نحو ${haversineKm(jer,c)} كم خطاً مستقيماً.</p>`;
  if(c&&_mapSel&&_mapSel!==name&&coords[_mapSel])
   dist+=`<p><b class="gold">من ${esc(_mapSel)} إلى ${esc(name)}:</b> نحو ${haversineKm(coords[_mapSel],c)} كم خطاً مستقيماً (الطريق الفعلي أطول).</p>`;
  _mapSel=name;
  app.querySelectorAll(".pt").forEach(g=>g.classList.toggle("sel",g.dataset.place===name));
  let refs="";
  for(const [code,ch,v] of p[4]){const b=bookByCode(code);
   refs+=`<p class="verse">${esc(await refText(code,ch,v))} <span class="gold">(${esc(b?shortName(b):code)} ${ch}: ${v})</span></p>
   <button data-passage="${code}|${ch}|${v}|${v}">ادرس الشاهد</button>
   <button data-sermonref="${code}|${ch}|${v}|${v}">جهّز عظة من الشاهد</button>`;}
  const detailHtml=`<div class="card"><h2>📍 ${esc(p[0])}</h2><p>${esc(p[1])}</p>${dist}${refs}</div>`;
  if(typeof openScreen==="function")await openScreen("مكان كتابي: "+p[0],detailHtml,
   root=>{wireStudyLinks(root);wireSermonRef(root);},{key:"place:"+p[0]});
 }
 app.querySelectorAll("[data-place]").forEach(g=>g.onclick=()=>showPlace(g.dataset.place));
 app.querySelectorAll("[data-placebtn]").forEach(b=>b.onclick=()=>showPlace(b.dataset.placebtn));
};
function wireSermonRef(root){
 root.querySelectorAll("[data-sermonref]").forEach(b=>b.onclick=async()=>{
  const [code,ch,from,to]=b.dataset.sermonref.split("|");
  const f=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"بدون مناسبة محددة",focus:""});
  files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);});
}
renderTimeline=async function(app){
 const all=TIMELINE.concat(typeof TIMELINE_EXTRA!=="undefined"?TIMELINE_EXTRA:[]);
 app.innerHTML=`<button class="back" id="back">→ رجوع</button><h1>الخط الزمني البصري</h1>
 <div class="card"><input id="tlQ" placeholder="صفِّ الخط الزمني: إبراهيم، سبي، قيامة...">
 <p class="mut"><span class="badge">ذهبي: عهد قديم</span> <span class="badge conf">أخضر: عهد جديد</span> <span class="badge">أزرق: كنيسة مبكرة</span> — انقر أي محطة لتفاصيلها.</p>
 <div class="tlvis" id="tlList">
 ${all.map((t,i)=>{const era=/ق\.?\s?م|قبل الميلاد/.test(t[0])?"ot":(/م$|ميلاد|القرن/.test(t[0])&&i>all.length*0.75?"church":"nt");
  return `<div class="tlitem ${era}" data-tl="${esc(norm(t.join(" ")))}" data-tlidx="${i}">
  <b class="gold">${esc(t[0])}</b> — ${esc(t[1])}
  <div class="det"><p class="mut">${esc(t[2]||"")}</p></div></div>`;}).join("")}
 </div></div>`;
 $("#back").onclick=()=>{state.view="study";render();};
 app.querySelectorAll(".tlitem").forEach(el=>el.onclick=()=>{
  const t=all[+el.dataset.tlidx];if(!t)return;
  if(typeof openScreen==="function")openScreen("محطة في الخط الزمني",
   `<div class="card"><h2>${esc(t[0])} — ${esc(t[1])}</h2><p>${esc(t[2]||"")}</p></div>`,
   null,{key:"timeline:"+el.dataset.tlidx});
 });
 $("#tlQ").oninput=e=>{const q=norm(e.target.value);
  app.querySelectorAll(".tlitem").forEach(el=>el.style.display=!q||el.dataset.tl.includes(q)?"":"none");};
};

/* ---------- 9) موضوعات موسعة بشواهد جاهزة ---------- */
function allTopics(){
 const seen=new Map();
 for(const t of TOPICS.concat(typeof TOPICS_EXTRA!=="undefined"?TOPICS_EXTRA:[],
   typeof TOPICS_V8!=="undefined"?TOPICS_V8:[]))
  if(!seen.has(t[0]))seen.set(t[0],t);
  else{const cur=seen.get(t[0]);const ids=new Set(cur[1].map(r=>r.join("|")));
   for(const r of t[1])if(!ids.has(r.join("|")))cur[1].push(r);}
 return [...seen.values()];
}
renderTopics=async function(app){
 const sel=state.topic;
 if(sel){
  // شاشة مستقلة: لا قائمة فهرس فوق التفاصيل ولا تحتها
  app.innerHTML=`<button class="back screen-back" id="back">→ رجوع</button>
  <h1>موضوع كتابي</h1><div id="topicBody"><p class="mut">جارٍ تحميل الموضوع…</p></div>`;
  window.scrollTo(0,0);
  $("#back").onclick=()=>{state.topic=null;state.naveTopic=null;state.view="topics";
   state.restoreTopicScroll=state.topicListScroll||0;render();};
  const bodyEl=$("#topicBody");
  await loadBooks();
  const t=allTopics().find(x=>x[0]===sel);
  let body="";
  if(t){body=`<div class="card"><h2>موضوع: ${esc(t[0])} (${t[1].length} شاهداً)</h2>`;
   for(const [c,ch,v] of t[1]){const b=bookByCode(c);
    body+=`<h3>${esc(b?shortName(b):c)} ${ch}: ${v}</h3><p class="verse">${esc(await refText(c,ch,v))}</p>
    <button data-passage="${c}|${ch}|${v}|${v}">ادرس هذا الشاهد</button>
    <button data-sermonref="${c}|${ch}|${v}|${v}">جهّز عظة من الشاهد</button>`;}
   body+="</div>";}
  if(!document.contains(bodyEl)||state.topic!==sel)return;
  bodyEl.innerHTML=body||'<div class="card"><p>لم يُعثر على هذا الموضوع في الفهرس.</p></div>';
  wireStudyLinks(bodyEl);wireSermonRef(bodyEl);
  return;
 }
 await loadBooks();
 const ALL=allTopics();
 app.innerHTML=`<button class="back screen-back" id="back">→ رجوع</button><h1>فهرس المواضيع الكتابية (${ALL.length} موضوعاً)</h1>
 <div class="card"><input id="topicQ" placeholder="ابحث بموضوع: صبر، غفران، رجاء...">
 <div id="topicBtns" style="margin-top:10px">${ALL.map(t=>`<button data-topic="${esc(t[0])}">${esc(t[0])} (${t[1].length})</button>`).join("")}</div></div>`;
 $("#back").onclick=()=>{state.view="study";render();};
 wireStudyLinks(app);wireSermonRef(app);
 app.querySelectorAll("[data-topic]").forEach(b=>b.onclick=()=>{
  state.topicListScroll=window.scrollY||0;
  state.topic=b.dataset.topic;state.naveTopic=null;state.view="topics";render();
 });
 if(state.restoreTopicScroll!=null){
  const y=state.restoreTopicScroll;state.restoreTopicScroll=null;
  requestAnimationFrame(()=>window.scrollTo(0,y));
  setTimeout(()=>window.scrollTo(0,y),60);
 }
 $("#topicQ").oninput=e=>{const q=norm(e.target.value);
  app.querySelectorAll("[data-topic]").forEach(b=>b.style.display=!q||norm(b.dataset.topic).includes(q)?"":"none");};
};

/* ---------- 5) بحث شامل مفهرس سريع ---------- */
let _searchIndex=null,_searchBuilding=null;
async function buildSearchIndex(){
 if(_searchIndex)return _searchIndex;
 if(_searchBuilding)return _searchBuilding;
 _searchBuilding=(async()=>{
  await loadBooks();
  const verses=[];
  for(const b of books){const data=await loadBook(b.code);
   data.forEach((ch,ci)=>ch.forEach((v,vi)=>verses.push([b.code,ci+1,vi+1,v,norm(v)])));}
  const studies=books.map(b=>({code:b.code,
   text:norm(shortName(b)+" "+JSON.stringify(STUDY_BOOKS[b.code]||{})+" "+
     JSON.stringify(deepStudy(b.code)||{}))}));
  _searchIndex={verses,studies};return _searchIndex;})();
 return _searchBuilding;
}
function searchScore(normText,q){
 if(!normText||!q||!normText.includes(q))return -1;
 let count=0,pos=normText.indexOf(q),first=pos;
 while(pos>=0&&count<20){count++;pos=normText.indexOf(q,pos+q.length);}
 const words=normText.split(/\s+/).filter(Boolean);
 const exactWord=words.includes(q)?18:0;
 const starts=normText.startsWith(q)?14:0;
 const early=Math.max(0,12-Math.floor(first/18));
 const brevity=Math.max(0,10-Math.floor(words.length/6));
 return count*22+exactWord+starts+early+brevity;
}
function highlightSearch(text,rawQuery){
 const q=norm(rawQuery||"");if(q.length<2)return esc(text);
 // خريطة من النص المطبّع إلى مواضع النص الأصلي حتى يبقى التشكيل كما هو
 const src=String(text||"");let flat="";const map=[];
 for(let i=0;i<src.length;i++){const c=norm(src[i]);
  for(const ch of c){flat+=ch;map.push(i);}}
 let out="",last=0,pos=flat.indexOf(q),hits=0;
 while(pos>=0&&hits<12){
  const a=map[pos],b=map[pos+q.length-1]+1;
  out+=esc(src.slice(last,a))+"<mark>"+esc(src.slice(a,b))+"</mark>";
  last=b;hits++;pos=flat.indexOf(q,pos+q.length);
 }
 return out+esc(src.slice(last));
}
doSearch=async function(raw){
 const out=$("#searchOut"),q=norm(raw);
 if(q.length<2){out.innerHTML='<p class="mut">اكتب كلمة من حرفين على الأقل.</p>';return;}
 const t0=performance.now();
 const idx=await buildSearchIndex();
 let html="";
 const m=raw.match(/(\d+)\s*[:：]\s*(\d+)/);
 const bk=books.find(b=>q.includes(norm(shortName(b)))||norm(shortName(b)).includes(q.split(" ")[0]));
 if(m&&bk)html+=`<h3>دراسة مقطع</h3><button class="result" data-passage="${bk.code}|${m[1]}|${m[2]}|${m[2]}">🔍 دراسة ${esc(shortName(bk))} ${m[1]}: ${m[2]} معمقة</button>`;
 const tp=allTopics().filter(t=>norm(t[0]).includes(q)||q.includes(norm(t[0])))
  .sort((a,b)=>searchScore(norm(b[0]),q)-searchScore(norm(a[0]),q));
 if(tp.length)html+=`<h3>مواضيع (${tp.length})</h3>`+tp.slice(0,12).map(t=>`<button class="result" data-topic="${esc(t[0])}">🗂️ موضوع: ${highlightSearch(t[0],raw)} (${t[1].length} شاهداً)</button>`).join("");
 const bs=idx.studies.map(s=>({s,score:searchScore(s.text,q)})).filter(x=>x.score>=0)
  .sort((a,b)=>b.score-a.score).slice(0,8);
 if(bs.length)html+=`<h3>دراسات خلفية أسفار</h3>`+bs.map(({s})=>{const b=bookByCode(s.code);
  return `<button class="result" data-book="${s.code}">📖 دراسة سفر ${esc(shortName(b))} — ${highlightSearch((BOOK_INFO[s.code]||[])[2]||"",raw)}</button>`;}).join("");
 const fs=files.map(f=>({f,score:searchScore(norm(JSON.stringify(f)),q)})).filter(x=>x.score>=0)
  .sort((a,b)=>b.score-a.score);
 if(fs.length)html+=`<h3>ملفات عظاتك (${fs.length})</h3>`+fs.map(({f})=>`<button class="result" data-file="${f.id}">✍️ ${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${highlightSearch((f.edited&&f.edited.title)||f.titles[f.chosenTitle]||"",raw)}</button>`).join("");
 const lx=lexSearch(raw);
 if(lx.length)html+=`<h3>قاموس اللغات الأصلية (${lx.length})</h3>`+lx.slice(0,10).map(w=>`<button class="result" data-lex="${esc(w.strong)}">${esc(w.form)} <span dir="ltr">${esc(w.tr)}</span> — ${esc(w.lang)} سترونج ${esc(w.strong)}: ${highlightSearch(w.meaning,raw)}</button>`).join("");
 const pl=allPlaces().filter(p=>norm(p[0]).includes(q)||norm(p[1]).includes(q))
  .sort((a,b)=>searchScore(norm(b[0]+" "+b[1]),q)-searchScore(norm(a[0]+" "+a[1]),q));
 if(pl.length)html+=`<h3>أماكن كتابية (${pl.length})</h3>`+pl.slice(0,6).map(p=>`<button class="result" data-go2="places">📍 ${highlightSearch(p[0],raw)} — ${highlightSearch(p[1],raw)}</button>`).join("");
 // آيات فاندايك: كل النتائج مرتبة بالأهمية، مع تصفية بالعهد/السفر وعرض المزيد
 const bookOrder=new Map(books.map((b,i)=>[b.code,i]));
 const allVerses=[];
 for(const e of idx.verses){
  const score=searchScore(e[4],q);
  if(score>=0)allVerses.push({code:e[0],ch:e[1],v:e[2],text:e[3],score,
   order:bookOrder.get(e[0])||0});
 }
 allVerses.sort((a,b)=>b.score-a.score||a.order-b.order||a.ch-b.ch||a.v-b.v);
 const ms=Math.round(performance.now()-t0);
 const verseSection=allVerses.length?`<h3>آيات من فاندايك (<span id="verseCount">${allVerses.length}</span>) — مرتبة بالأهمية</h3>
  <div class="row">
   <div><label>العهد</label><select id="searchTestament">
    <option value="">العهدان معًا</option><option value="old">العهد القديم</option>
    <option value="new">العهد الجديد</option></select></div>
   <div><label>السفر</label><select id="searchBook">
    <option value="">كل الأسفار</option>
    ${books.map(b=>`<option value="${b.code}">${esc(shortName(b))}</option>`).join("")}
   </select></div>
  </div>
  <div id="verseResults"></div>
  <button id="verseMore" class="primary" style="display:none"></button>`:"";
 out.innerHTML=(html||verseSection?html+verseSection:
  '<p class="mut">لا نتائج. جرّب كلمة أخرى أو شاهداً مثل: رومية 10: 9</p>')
  +`<p class="mut">بحث مفهرس في ${idx.verses.length} آية و66 دراسة — ${ms} مللي ثانية. الترتيب بالأهمية: تكرار الكلمة ودقتها وقربها وقصر الآية.</p>`;
 wireStudyLinks(out);
 if(allVerses.length){
  const PAGE=60;let shown=PAGE;
  const box=out.querySelector("#verseResults"),more=out.querySelector("#verseMore"),
   countEl=out.querySelector("#verseCount"),
   testamentSel=out.querySelector("#searchTestament"),bookSel=out.querySelector("#searchBook");
  const filtered=()=>allVerses.filter(x=>
   (!testamentSel.value||(testamentSel.value==="old"?x.order<39:x.order>=39))&&
   (!bookSel.value||x.code===bookSel.value));
  const renderVerses=()=>{
   const list=filtered();
   countEl.textContent=list.length;
   box.innerHTML=list.slice(0,shown).map(x=>{const b=bookByCode(x.code);
    return `<button class="result" data-passage="${x.code}|${x.ch}|${x.v}|${x.v}"><span class="verse">${highlightSearch(x.text,raw)}</span><br><span class="gold">(${esc(shortName(b))} ${x.ch}: ${x.v})</span> — اضغط لدراسة معمقة</button>`;}).join("")
    ||'<p class="mut">لا آيات مطابقة لهذه التصفية.</p>';
   wireStudyLinks(box);
   const left=list.length-shown;
   more.style.display=left>0?"":"none";
   if(left>0)more.textContent=`عرض المزيد (${left} آية باقية)`;
  };
  more.onclick=()=>{shown+=PAGE;renderVerses();};
  testamentSel.onchange=()=>{shown=PAGE;renderVerses();};
  bookSel.onchange=()=>{shown=PAGE;renderVerses();};
  renderVerses();
 }
};
/* ---------- بحث بالشاهد الصوتي/المكتوب ---------- */
// محلل شواهد واسع: أسماء الأسفار الـ66 بصيغها الشائعة والمختصرة والبديلة إملائيًا،
// أرقام عربية ومشرقية ومكتوبة بالحروف، وترتيبات (إصحاح/فصل/آية/عدد) وفواصل مختلفة.
const AR_NUM={"صفر":0,"واحد":1,"واحدة":1,"احد":1,"إحدى":1,"اثنان":2,"اثنين":2,"اتنين":2,"اثنتان":2,"اثنتين":2,"تنين":2,"ثلاثة":3,"تلاتة":3,"ثلاث":3,"تلات":3,
"أربعة":4,"اربعة":4,"أربع":4,"اربع":4,"خمسة":5,"خمس":5,"ستة":6,"ست":6,"سبعة":7,"سبع":7,"ثمانية":8,"ثماني":8,"تمانية":8,"تماني":8,
"تسعة":9,"تسع":9,"عشرة":10,"عشر":10,"اثنا":12,"اثني":12,"عشرون":20,"عشرين":20,
"ثلاثون":30,"ثلاثين":30,"تلاتين":30,"أربعون":40,"أربعين":40,"اربعين":40,"خمسون":50,"خمسين":50,"ستون":60,"ستين":60,"سبعون":70,"سبعين":70,
"ثمانون":80,"ثمانين":80,"تمانين":80,"تسعون":90,"تسعين":90,"مئة":100,"مائة":100,"مية":100,"ميه":100};
const AR_ORD={"الأول":1,"الأولى":1,"الاول":1,"الاولى":1,"أول":1,"اولى":1,"الثاني":2,"الثانية":2,"ثاني":2,"ثانية":2,
"الثالث":3,"الثالثة":3,"ثالث":3,"ثالثة":3,"الرابع":4,"الرابعة":4,"رابع":4,"رابعة":4,"الخامس":5,"الخامسة":5,"خامس":5,"خامسة":5,
"السادس":6,"السادسة":6,"سادس":6,"سادسة":6,"السابع":7,"السابعة":7,"سابع":7,"سابعة":7,"الثامن":8,"الثامنة":8,"ثامن":8,"ثامنة":8,
"التاسع":9,"التاسعة":9,"تاسع":9,"تاسعة":9,"العاشر":10,"العاشرة":10,"عاشر":10,"عاشرة":10};
function refNorm(s){
 return String(s||"")
  .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))
  .replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d))
  .replace(/[ً-ٰٟ]/g,"").replace(/ٱ/g,"ا").replace(/[إأآ]/g,"ا")
  .replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
  .replace(/ـ/g,"").toLowerCase().trim();
}
const AR_NUM_N={},AR_ORD_N={};
for(const k in AR_NUM)AR_NUM_N[refNorm(k)]=AR_NUM[k];
for(const k in AR_ORD)AR_ORD_N[refNorm(k)]=AR_ORD[k];
function refTokens(text){
 return refNorm(text).replace(/[:：،,؛;.\/\\|()\[\]{}«»"“”'’\-–—_+=<>]/g," ").split(/\s+/).filter(Boolean);
}
function parseArabicNumberWords(words){
 // يقرأ عددًا واحدًا من بداية words: أحد عشر / ثلاثة وعشرون / مئة وخمسون / الرابع...
 const toks=words.map(w=>refNorm(w));
 const val=t=>AR_NUM_N[t]!==undefined?AR_NUM_N[t]:(AR_ORD_N[t]!==undefined?AR_ORD_N[t]:undefined);
 if(!toks.length)return null;
 let i=0,cur=val(toks[0]);
 if(cur===undefined&&toks[0].startsWith("و")&&toks[0].length>1){cur=val(toks[0].slice(1));}
 if(cur===undefined)return null;
 i=1;
 // أحد عشر / اثنا عشر / ثلاثة عشر ... تسعة عشر
 if(cur>=1&&cur<=9&&toks[i]==="عشر"){return {value:cur+10,used:i+1};}
 if(cur===12&&toks[i]==="عشر"){return {value:12,used:i+1};}
 // ثلاثة وعشرون / واحد وعشرون / مئة وخمسون / مئة وواحد
 const nextRaw=toks[i]||"";
 const hasW=nextRaw==="و"||nextRaw.startsWith("و");
 const nextTok=nextRaw==="و"?(toks[i+1]||""):(nextRaw.startsWith("و")?nextRaw.slice(1):nextRaw);
 const nextVal=val(nextTok);
 if(hasW&&nextVal!==undefined&&cur>=1&&cur<=9&&nextVal>=20&&nextVal<100&&nextVal%10===0){
  return {value:cur+nextVal,used:i+(nextRaw==="و"?2:1)};}
 if(hasW&&nextVal!==undefined&&cur===100&&nextVal>=1&&nextVal<100){
  // مئة وخمسون=150، مئة وواحد=101، مئة وثلاثة وعشرون=123
  const rest=parseArabicNumberWords(words.slice(i+(nextRaw==="و"?1:0)).map((w,j)=>j===0&&nextRaw!=="و"?nextTok:w));
  if(rest&&rest.value<100)return {value:100+rest.value,used:i+(nextRaw==="و"?1:0)+rest.used};
  return {value:100+nextVal,used:i+(nextRaw==="و"?2:1)};}
 return {value:cur,used:i};
}
// أسماء بديلة لكل سفر: الشائع والمختصر والبديل إملائيًا وما يخطئ فيه التعرف الصوتي
const REF_ALIASES={
GEN:["التكوين","تكوين","سفر التكوين"],EXO:["الخروج","خروج","سفر الخروج"],
LEV:["اللاويين","لاويين","لاوين","الاويين"],NUM:["العدد","عدد","سفر العدد"],
DEU:["التثنية","تثنية","تثنيه"],JOS:["يشوع","سفر يشوع"],
JDG:["القضاة","قضاة","قضاه"],RUT:["راعوث","راعوت"],
"1SA":["صموئيل الأول","صموئيل الاول","1 صموئيل","الأول صموئيل","صموئيل"],
"2SA":["صموئيل الثاني","2 صموئيل","الثاني صموئيل"],
"1KI":["الملوك الأول","الملوك الاول","1 الملوك","ملوك الأول"],
"2KI":["الملوك الثاني","2 الملوك","ملوك الثاني"],
"1CH":["أخبار الأيام الأول","اخبار الايام الاول","1 أخبار الأيام","الأخبار الأول","أخبار الأول"],
"2CH":["أخبار الأيام الثاني","اخبار الايام الثاني","2 أخبار الأيام","الأخبار الثاني","أخبار الثاني"],
EZR:["عزرا"],NEH:["نحميا","نحميه"],EST:["أستير","استير","استر"],
JOB:["أيوب","ايوب"],PSA:["المزامير","مزامير","المزمور","مزمور","مزמור","مزامير داود"],
PRO:["الأمثال","أمثال","امثال"],ECC:["الجامعة","جامعة","جامعه"],
SNG:["نشيد الأنشاد","نشيد الانشاد","النشيد","نشيد","أنشاد","انشاد"],
ISA:["إشعياء","اشعياء","أشعياء","اشعيا","إشعيا"],JER:["إرميا","ارميا","أرميا"],
LAM:["مراثي إرميا","مراثي ارميا","المراثي","مراثي"],EZK:["حزقيال","حزقياء"],
DAN:["دانيال","دانيآل"],HOS:["هوشع"],JOL:["يوئيل","يوييل","يويل"],
AMO:["عاموس"],OBA:["عوبديا","عوبديه"],JON:["يونان"],MIC:["ميخا"],
NAM:["ناحوم"],HAB:["حبقوق"],ZEP:["صفنيا","صفنيه"],HAG:["حجي","حجاي"],
ZEC:["زكريا","زكريه"],MAL:["ملاخي"],
MAT:["إنجيل متى","انجيل متى","متى","متي"],MRK:["إنجيل مرقس","انجيل مرقس","مرقس"],
LUK:["إنجيل لوقا","انجيل لوقا","لوقا"],
JHN:["إنجيل يوحنا","انجيل يوحنا","يوحنا"],
ACT:["أعمال الرسل","اعمال الرسل","الأعمال","اعمال","أعمال"],
ROM:["رومية","روميه","روما","أهل رومية","اهل روميه","رسالة رومية","رساله روميه"],
"1CO":["كورنثوس الأولى","كورنثوس الاولى","1 كورنثوس","الأولى كورنثوس","أهل كورنثوس الأولى","كورنثوس","كورنتوس","كورنثس"],
"2CO":["كورنثوس الثانية","كورنثوس الثانيه","2 كورنثوس","الثانية كورنثوس","أهل كورنثوس الثانية"],
GAL:["غلاطية","غلاطيه","أهل غلاطية"],EPH:["أفسس","افسس","أهل أفسس"],
PHP:["فيلبي","فيليبي","فيلبيين","فيليبى","فليبي","أهل فيلبي","رسالة فيلبي"],
COL:["كولوسي","كولوسيين","أهل كولوسي","كولوس"],
"1TH":["تسالونيكي الأولى","تسالونيكي الاولى","1 تسالونيكي","تسالونيكي","تسالونيك"],
"2TH":["تسالونيكي الثانية","تسالونيكي الثانيه","2 تسالونيكي"],
"1TI":["تيموثاوس الأولى","تيموثاوس الاولى","1 تيموثاوس","تيموثاوس","تيموثاوث"],
"2TI":["تيموثاوس الثانية","تيموثاوس الثانيه","2 تيموثاوس"],
TIT:["تيطس","تيتس"],PHM:["فليمون"],
HEB:["العبرانيين","عبرانيين","عبرانيون","الرسالة إلى العبرانيين","رسالة العبرانيين"],
JAS:["رسالة يعقوب","يعقوب"],
"1PE":["بطرس الأولى","بطرس الاولى","1 بطرس","رسالة بطرس الأولى","بطرس"],
"2PE":["بطرس الثانية","بطرس الثانيه","2 بطرس","رسالة بطرس الثانية"],
"1JN":["يوحنا الأولى","يوحنا الاولى","1 يوحنا","رسالة يوحنا الأولى","رساله يوحنا الاولى"],
"2JN":["يوحنا الثانية","يوحنا الثانيه","2 يوحنا","رسالة يوحنا الثانية"],
"3JN":["يوحنا الثالثة","يوحنا الثالثه","3 يوحنا","رسالة يوحنا الثالثة"],
JUD:["رسالة يهوذا","يهوذا"],
REV:["رؤيا يوحنا اللاهوتي","رؤيا يوحنا","رويا يوحنا","سفر الرؤيا","الرؤيا","رؤيا","رويا","الرؤيه"]
};
let _refAliasIndex=null;
function refAliasIndex(){
 if(_refAliasIndex)return _refAliasIndex;
 const idx=[];
 for(const code in REF_ALIASES)for(const a of REF_ALIASES[code]){
  const toks=refTokens(a);if(toks.length)idx.push({code,toks,len:toks.length,chars:toks.join(" ").length});}
 // الأطول أولًا حتى تسبق «يوحنا الأولى» على «يوحنا» و«نشيد الأنشاد» على «نشيد»
 idx.sort((x,y)=>y.len-x.len||y.chars-x.chars);
 return _refAliasIndex=idx;
}
function refBookDisplay(code){
 const b=typeof bookByCode==="function"?bookByCode(code):null;
 if(!b)return code;
 // اسم قصير مألوف من أول اسم بديل واضح
 const a=(REF_ALIASES[code]||[])[0];
 return a||shortName(b);
}
function refEditDist(a,b){
 const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 99;
 const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
 for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 return d[m][n];
}
function refSuggestBook(toks){
 // أقرب اسم سفر لما قيل/كُتب، عند عدم الفهم
 let best=null,bestScore=1e9;
 const cand=toks.filter(t=>!/^\d+$/.test(t)&&AR_NUM_N[t]===undefined&&AR_ORD_N[t]===undefined);
 for(const e of refAliasIndex()){
  for(const t of cand){
   const joined=e.toks.join(" ");
   const score=Math.min(refEditDist(t,e.toks[e.toks.length-1]),refEditDist(cand.join(" "),joined));
   if(score<bestScore){bestScore=score;best=e.code;}
  }
 }
 return bestScore<=2?best:null;
}
const REF_FILLER=new Set(["اصحاح","الاصحاح","فصل","الفصل","ايه","الايه","آيه","عدد","العدد","رقم","من","الى","حتى","سفر","رساله","انجيل","في","عند","باب","الباب"]);
async function parseVoiceRef(text){
 await loadBooks();
 const raw=String(text||"").trim();
 const toks=refTokens(raw);
 const heard=raw?("سمعت/قرأت: «"+raw+"». "):"";
 if(!toks.length)return {error:"لم أسمع/أقرأ شاهدًا بعد؛ قل أو اكتب مثل: فيلبي 4: 7، أو رومية عشرة تسعة."};
 // مطابقة اسم السفر: أطول اسم بديل يظهر في الكلام، وعند التساوي الأبكر
 let match=null;
 for(const e of refAliasIndex()){
  for(let i=0;i+e.len<=toks.length;i++){
   let ok=true;for(let j=0;j<e.len;j++)if(toks[i+j]!==e.toks[j]){ok=false;break;}
   if(ok){if(!match||e.len>match.len||(e.len===match.len&&e.chars>match.chars)||
        (e.len===match.len&&e.chars===match.chars&&i<match.at))match={code:e.code,at:i,len:e.len,chars:e.chars};}
  }
  if(match&&match.len===e.len&&e.len>=3)break;
 }
 const rest=toks.filter((_,i)=>!match||i<match.at||i>=match.at+match.len);
 // استخراج الأعداد: أرقام أو كلمات، مع تجاهل كلمات الترتيب (إصحاح/آية/عدد...)
 const nums=[];
 for(let i=0;i<rest.length&&nums.length<3;i++){
  const t=rest[i];
  if(/^\d+$/.test(t)){nums.push(+t);continue;}
  if(REF_FILLER.has(t))continue;
  const p=parseArabicNumberWords(rest.slice(i));
  if(p&&p.value>0){nums.push(p.value);i+=p.used-1;}
 }
 if(!match){
  const sug=refSuggestBook(toks);
  const sugTxt=sug?("أقرب شاهد محتمل: "+refBookDisplay(sug)+(nums.length>=2?(" "+nums[0]+": "+nums[1]):nums.length===1?(" "+nums[0]):" 1: 1")+" — إن كان هو المقصود اكتبه أو قله بهذه الصيغة."):"جرّب مثل: فيلبي 4: 7، أو رومية عشرة تسعة، أو مزمور ٢٣: ١.";
  return {error:heard+"لم أتعرّف على اسم السفر. "+sugTxt};
 }
 const bk=bookByCode(match.code);
 const name=refBookDisplay(match.code);
 if(!nums.length)return {error:heard+"فهمت السفر «"+name+"» لكن لم أسمع رقم الإصحاح والآية؛ قل مثل: "+name+" 1: 1."};
 let ch,from,to;
 if(bk.chapters===1&&nums.length===1){ch=1;from=nums[0];to=from;}
 else{ch=nums[0];from=nums.length>=2?nums[1]:1;to=nums.length>=3?nums[2]:(nums.length>=2?from:null);}
 if(ch<1||ch>bk.chapters){
  const near=Math.min(Math.max(ch,1),bk.chapters);
  return {error:heard+"سفر "+name+" فيه "+bk.chapters+(bk.chapters===1?" إصحاح واحد":bk.chapters===2?" إصحاحان":" إصحاحات")+" فقط، فلا يوجد إصحاح "+ch+". أقرب شاهد محتمل: "+name+" "+near+": "+(from||1)+"."};
 }
 const data=await loadBook(bk.code),n=(data[ch-1]||[]).length;
 if(from<1||from>n){
  const near=Math.min(Math.max(from,1),n);
  return {error:heard+name+" "+ch+" فيه "+n+" آية فقط، فلا توجد آية "+from+". أقرب شاهد محتمل: "+name+" "+ch+": "+near+"."};
 }
 if(to===null)to=n; // إصحاح كامل عند ذكر رقمه وحده
 to=Math.min(Math.max(to,from),n);
 return {code:bk.code,ch,from,to};
}
function voiceRefHtml(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 return `<div class="card"><h2>🎤 بحث بالشاهد الصوتي</h2>
 <p class="mut">قل أو اكتب الشاهد: «فيلبي 4: 7» أو «رومية عشرة تسعة» أو «مزمور ٢٣: ١» أو «يوحنا الأولى 4: 8»، فيفتح النص ودراسته.${SR?" سيطلب المتصفح إذن الميكروفون أول مرة؛ اضغط «سماح».":" التعرف الصوتي غير متاح في هذا المتصفح، فاستخدم الكتابة أو افتح التطبيق في Chrome."}</p>
 <div class="row"><input id="voiceRefQ" placeholder="فيلبي 4: 7">
 ${SR?'<button id="voiceRefBtn" class="primary" style="flex:0 0 auto">🎤 تحدّث</button>':""}</div>
 <button id="voiceRefGo">افتح النص ودراسته</button>
 <div id="voiceRefMsg" class="mut" aria-live="polite"></div></div>`;
}
let _voiceRec=null;
function wireVoiceRef(){
 const qEl=()=>$("#voiceRefQ");
 const msg=t=>{const m=$("#voiceRefMsg");if(m)m.textContent=t;};
 let opening=false;
 const go=async()=>{
  if(opening)return;
  const q=qEl(),val=q?q.value.trim():"";
  if(!val){msg("اكتب الشاهد أو اضغط «تحدّث» وقل الشاهد أولًا.");if(q)q.focus();return;}
  opening=true;
  try{
   const p=await parseVoiceRef(val);
   if(!p||p.error){msg(p&&p.error?p.error:("سمعت/قرأت: «"+val+"». لم أفهم الشاهد؛ جرّب: فيلبي 4: 7، أو رومية عشرة تسعة."));if(q)q.focus();return;}
   saveLastPassage(p);state.passage=p;state.view="passageStudy";render();window.scrollTo(0,0);
  }catch(e){
   msg("سمعت/قرأت: «"+val+"»، لكن تعذّر فتح النص الآن؛ أعد الضغط على «افتح النص ودراسته» أو تحقق من الاتصال لتحميل بيانات السفر.");
  }finally{opening=false;}
 };
 const g=$("#voiceRefGo");if(g)g.onclick=go;
 const q0=qEl();if(q0)q0.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go();}});
 const b=$("#voiceRefBtn");
 if(!b)return;
 const errText=err=>{
  if(err==="not-allowed"||err==="service-not-allowed")return "رُفض إذن الميكروفون. الحل: أيقونة القفل/الإعدادات بجانب رابط الموقع في Chrome ← فعّل «الميكروفون»، ثم اضغط «تحدّث» من جديد. أو اكتب الشاهد في الخانة.";
  if(err==="no-speech")return "لم أسمع صوتًا؛ قرّب الهاتف وتكلّم بوضوح بعد ظهور «أستمع»، أو اكتب الشاهد.";
  if(err==="audio-capture")return "تعذّر الوصول للميكروفون؛ أغلق أي مكالمة/تسجيل آخر وتأكد أن الميكروفون غير مكتوم، ثم أعد المحاولة أو اكتب الشاهد.";
  if(err==="network")return "تعذّر الوصول لخدمة التعرف الصوتي: التعرف في Chrome يحتاج إنترنت فعليًا يصل لخدمة Google، حتى لو بدا الاتصال يعمل. تحقق من الاتصال، وجرّب إيقاف VPN إن كان يعمل فقد يعيق خدمة التعرف، ثم أعد المحاولة، أو اكتب الشاهد في الخانة واضغط «افتح النص ودراسته».";
  if(err==="language-not-supported")return "لغة التعرف غير مدعومة هنا؛ جرّبنا بديلًا عربيًا آخر، وإن استمر اكتب الشاهد أو حدّث Chrome وخدمات الصوت من Google.";
  if(err==="aborted")return "أُوقف الاستماع؛ اضغط «تحدّث» للمحاولة من جديد أو اكتب الشاهد.";
  return "تعذّر التعرف الصوتي ("+err+")؛ أعد المحاولة أو اكتب الشاهد في الخانة.";
 };
 b.onclick=()=>{
  if(_voiceRec){try{_voiceRec.stop();}catch(e){}return;}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){msg("التعرف الصوتي غير متاح في هذا المتصفح؛ اكتب الشاهد أو افتح التطبيق في Chrome.");return;}
  if(!window.isSecureContext){msg("التعرف الصوتي يحتاج رابطًا آمنًا https؛ افتح رابط التطبيق الرسمي في Chrome، أو اكتب الشاهد.");return;}
  const langs=["ar-SY","ar-SA","ar-EG","ar"];let li=0,netRetries=0,heard="",settled=false,userStopped=false;
  const keepHeard=async(text,final)=>{
   text=String(text||"").trim();if(!text)return;
   heard=text;const q=qEl();if(q)q.value=text; // لا يضيع ما سُمع أبدًا
   if(final){settled=true;msg("سمعت: «"+text+"» — أفتح النص…");await go();}
   else msg("🎤 أستمع… "+text);
  };
  const start=()=>{
   const rec=new SR();_voiceRec=rec;
   rec.lang=langs[li];rec.interimResults=true;rec.maxAlternatives=3;rec.continuous=false;
   b.textContent="■ أوقف الاستماع";msg("🎤 أستمع الآن… قل الشاهد، مثل: فيليبي أربعة سبعة");
   rec.onresult=async e=>{
    // اجمع كل البدائل واختر أول بديل يُفهم شاهدًا، وإلا الأول
    let interim="",finals=[];
    for(const r of e.results){
     if(r.isFinal){for(let i=0;i<r.length;i++)if(r[i]&&r[i].transcript)finals.push(r[i].transcript.trim());}
     else if(r[0])interim+=r[0].transcript;
    }
    if(finals.length){
     let chosen=finals[0];
     for(const cand of finals){try{const p=await parseVoiceRef(cand);if(p&&!p.error){chosen=cand;break;}}catch(err){}}
     await keepHeard(chosen,true);
    }else if(interim.trim())await keepHeard(interim,false);
   };
   rec.onerror=async e=>{
    if(e.error==="language-not-supported"&&li<langs.length-1){li++;_voiceRec=null;start();return;}
    if(heard){ // سمعنا نصًا قبل الخطأ: يبقى في الخانة ويُحلَّل ويُفتح إن فُهم
     const q=qEl();if(q)q.value=heard;
     if(!settled){settled=true;msg("سمعت: «"+heard+"» — أفتح النص…");await go();}
     return;
    }
    if(e.error==="network"&&netRetries<2){
     netRetries++;_voiceRec=null;
     msg("انقطع الاتصال بخدمة التعرف؛ أعيد المحاولة تلقائيًا ("+netRetries+" من 2)… تكلّم من جديد عند ظهور «أستمع».");
     setTimeout(()=>{if(!_voiceRec&&!settled)start();},700*netRetries);
     return;
    }
    settled=true;msg(errText(e.error));
   };
   rec.onend=()=>{
    if(_voiceRec===rec)_voiceRec=null;b.textContent="🎤 تحدّث";
    if(heard&&!settled){settled=true;const q=qEl();if(q)q.value=heard;go();return;}
    if(!settled&&!heard&&$("#voiceRefMsg")&&$("#voiceRefMsg").textContent.startsWith("🎤 أستمع"))
     msg("انتهى الاستماع دون شاهد واضح؛ اضغط «تحدّث» وحاول من جديد أو اكتب الشاهد.");
   };
   try{rec.start();}
   catch(e){_voiceRec=null;b.textContent="🎤 تحدّث";if(!heard)msg(errText("aborted"));}
  };
  start();
 };
}

/* ---------- تثبيت + آخر نص + نسخ احتياطي ---------- */
let _installPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();_installPrompt=e;
 const b=$("#installBtn");if(b)b.style.display="";});
function saveLastPassage(p){try{localStorage.setItem(LS_LAST,JSON.stringify(p));}catch(e){}}
function lastPassage(){try{return JSON.parse(localStorage.getItem(LS_LAST));}catch(e){return null;}}
function backupSnapshot(){
 try{const today=new Date().toISOString().slice(0,10);
  let snaps=JSON.parse(localStorage.getItem(LS_SNAP)||"[]");
  if(!snaps.some(s=>s.date===today)){
   snaps.unshift({date:today,data:JSON.stringify({files,deleted:tombstones()})});
   snaps=snaps.slice(0,3);localStorage.setItem(LS_SNAP,JSON.stringify(snaps));}
 }catch(e){}
}
function backupCardHtml(){
 const last=localStorage.getItem(LS_BACKUP);
 const days=last?Math.floor((Date.now()-+last)/86400000):null;
 const due=days===null||days>=7;
 return `<div class="${due?"banner":"card"}"><h3>💾 النسخ الاحتياطي</h3>
 <p class="mut">${last?`آخر نسخة نزّلتها: ${new Date(+last).toLocaleString("ar")} (قبل ${days} يوم).`:"لم تنزّل نسخة احتياطية بعد."}
 ${due?" يُنصح بتنزيل نسخة الآن وحفظها خارج الهاتف.":""}
 تُحفظ أيضاً لقطة تلقائية يومية داخل التطبيق (آخر 3 أيام) دون أن تغادر هاتفك.</p>
 <button class="primary" id="backupNow">نزّل نسخة ملفاتي وملاحظاتي الآن</button></div>`;
}
const _renderHome=renderHome;
renderHome=async function(app){
 await _renderHome(app);
 backupSnapshot();
 const last=lastPassage();
 if(last){const bs=$("#book"),cs=$("#chapter");
  if(bs&&bookByCode(last.code)){bs.value=last.code;bs.dispatchEvent(new Event("change"));
   if(cs)cs.value=String(last.ch);
   if($("#from"))$("#from").value=last.from;
   if($("#to"))$("#to").value=last.to;}}
 const saveSel=()=>{const bs=$("#book"),cs=$("#chapter");
  if(bs&&cs)saveLastPassage({code:bs.value,ch:+cs.value,
   from:+($("#from")||{}).value||1,to:+($("#to")||{}).value||1});};
 ["book","chapter","from","to"].forEach(id=>{const el=$("#"+id);
  if(el)el.addEventListener("change",saveSel);});
 const mk=$("#make"),pv=$("#preview");
 if(mk)mk.addEventListener("click",saveSel);
 if(pv)pv.addEventListener("click",saveSel);
 const standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 app.querySelectorAll("[data-home-extra]").forEach(n=>n.remove());
 const extra=document.createElement("div");extra.dataset.homeExtra="1";
 extra.innerHTML=`
 ${standalone?'<div class="card"><p class="gold">✅ التطبيق مثبّت ويعمل وحده على هاتفك.</p></div>'
 :`<div class="card"><h3>📲 تثبيت التطبيق</h3>
   <button class="primary" id="installBtn">تثبيت «مساعد بناء العظات» على الهاتف</button>
   <p class="mut" id="installHelp">إن لم يظهر زر التثبيت من المتصفح: افتح الرابط في Chrome، اضغط ⋮ ثم «تثبيت التطبيق».</p></div>`}
 ${voiceRefHtml()}
 <div class="card"><h3>🗓️ وبنوك جاهزة</h3>
 <button class="filebtn" id="goPlan">🗓️ خطة القراءة والوعظ السنوية — آحاد السنة ومناسباتها</button>
 <button class="filebtn" id="goBank">🏺 بنك العظات — 864 نصًا: مقدمات وأمثلة وقصص وأمثال وشبهات</button></div>
 ${planReminderHtml()}
 ${backupCardHtml()}`;
 app.appendChild(extra);
 wireVoiceRef();
 const ib=$("#installBtn");
 if(ib)ib.onclick=async()=>{
  if(_installPrompt){_installPrompt.prompt();
   const r=await _installPrompt.userChoice;
   toast(r.outcome==="accepted"?"جارٍ التثبيت… سيظهر باسم «مساعد بناء العظات»":"أُلغي التثبيت؛ يمكنك المحاولة لاحقاً من Chrome ⋮");
   _installPrompt=null;}
  else{$("#installHelp").innerHTML="<b class='gold'>من Chrome:</b> افتح رابط التطبيق، اضغط ⋮ أعلى الشاشة، ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»، فيظهر باسم «مساعد بناء العظات» ويفتح وحده.";}};
 $("#goPlan").onclick=()=>{state.view="plan";render();window.scrollTo(0,0);};
 $("#goBank").onclick=()=>{state.view="bank";render();window.scrollTo(0,0);};
 const bn=$("#backupNow");
 if(bn)bn.onclick=()=>{
  if(window.__features&&window.__features.backupScreen){window.__features.backupScreen();return;}
  downloadBlob(new Blob([JSON.stringify({files,deleted:tombstones()},null,1)],{type:"application/json"}),
   "نسخة-عظاتي-"+new Date().toISOString().slice(0,10)+".json");
  try{localStorage.setItem(LS_BACKUP,String(Date.now()));}catch(e){}
  toast("نُزّلت النسخة الاحتياطية؛ احفظها خارج الهاتف أيضاً");render();};
};
const _renderStudy=renderStudy;
renderStudy=async function(app){
 await _renderStudy(app);
 // البحث صريح بزر «ابحث» أو Enter حتى تفتح النتائج شاشة مستقلة لا أسفل الصفحة
 app.querySelectorAll("[data-study-extra]").forEach(n=>n.remove());
 const extra=document.createElement("div");extra.dataset.studyExtra="1";
 extra.innerHTML=voiceRefHtml()+
 `<div class="card"><h2>أقسام إضافية</h2>
 <button class="filebtn" id="goPlan2">🗓️ خطة القراءة والوعظ السنوية</button>
 <button class="filebtn" id="goBank2">🏺 بنك العظات — 864 نصًا: مقدمات وأمثلة وقصص وأمثال وشبهات</button></div>`;
 app.appendChild(extra);wireVoiceRef();
 $("#goPlan2").onclick=()=>{state.view="plan";render();window.scrollTo(0,0);};
 $("#goBank2").onclick=()=>{state.view="bank";render();window.scrollTo(0,0);};
 buildSearchIndex().catch(()=>{});
};

/* ---------- خطة سنوية ---------- */
function annualPlan(){
 try{const p=JSON.parse(localStorage.getItem(LS_PLAN));
  if(Array.isArray(p)&&p.length)return p;}catch(e){}
 return JSON.parse(JSON.stringify(typeof ANNUAL_PLAN!=="undefined"?ANNUAL_PLAN:[]));
}
function saveAnnualPlan(p){localStorage.setItem(LS_PLAN,JSON.stringify(p));}
function nextSunday(from){const d=new Date(from||Date.now());d.setHours(9,0,0,0);
 const add=(7-d.getDay())%7;if(add===0&&Date.now()>d.getTime())d.setDate(d.getDate()+7);
 else d.setDate(d.getDate()+add);return d;}
function weekOfYear(d){const start=new Date(d.getFullYear(),0,1);
 return Math.min(52,Math.floor((d-start)/604800000)+1);}
function planReminderHtml(){
 if(localStorage.getItem(LS_REMIND)==="off")return "";
 const plan=annualPlan();if(!plan.length)return "";
 const sun=nextSunday(),wk=weekOfYear(sun);
 const item=plan.find(p=>p.week===wk)||plan[wk-1];
 if(!item)return "";
 const days=Math.ceil((sun-Date.now())/86400000);
 return `<div class="banner"><h3>🗓️ أحد هذا الأسبوع (${sun.toLocaleDateString("ar")})</h3>
 <p><b class="gold">${esc(item.occasion)}</b> — ${esc(item.theme||"")}<br>
 النص المقترح: ${esc(item.bookName||(bookByCode(item.code)?shortName(bookByCode(item.code)):item.code))} ${item.ch}: ${verseRange(item.from,item.to)}
 ${days<=3?"<br><b>الخدمة قريبة؛ جهّز عظتك من الآن.</b>":""}</p>
 <p class="mut">تنبيه داخل التطبيق عند فتحه؛ لا إشعارات خلفية مضمونة دون فتح التطبيق.</p>
 <button data-plan-sermon="${item.code}|${item.ch}|${item.from}|${item.to}">جهّز عظة أحد هذا الأسبوع</button>
 <button id="planRemindOff">إيقاف هذا التنبيه</button></div>`;
}
async function renderPlan(app){
 await loadBooks();
 const plan=annualPlan(),sun=nextSunday(),curWk=weekOfYear(sun);
 app.innerHTML=`<button class="back" id="back">→ رجوع</button><h1>خطة القراءة والوعظ السنوية</h1>
 <p class="mut">نص لكل أحد من آحاد السنة ومناسباتها. عدّل أي أسبوع (المناسبة والموضوع والنص) ويُحفظ على هاتفك، وجهّز عظة من نص الأحد بضغطة. التنبيه يظهر داخل التطبيق قبل الخدمة؛ لا نعد بإشعارات خلفية.</p>
 <button id="planReset">استعادة الخطة الأصلية</button>
 ${plan.map((p,i)=>{const b=bookByCode(p.code);
  return `<div class="card" ${p.week===curWk?'style="border-color:var(--gold)"':""}>
  <h3>الأسبوع ${p.week}${p.week===curWk?" — أحد هذا الأسبوع ⭐":""}</h3>
  <label>المناسبة</label><input data-plan="${i}|occasion" value="${esc(p.occasion)}">
  <label>الموضوع</label><input data-plan="${i}|theme" value="${esc(p.theme||"")}">
  <div class="row"><div><label>السفر</label><select data-plan="${i}|code">
   ${books.map(x=>`<option value="${x.code}" ${x.code===p.code?"selected":""}>${esc(shortName(x))}</option>`).join("")}</select></div>
  <div><label>إصحاح</label><input type="number" min="1" data-plan="${i}|ch" value="${p.ch}"></div>
  <div><label>من</label><input type="number" min="1" data-plan="${i}|from" value="${p.from}"></div>
  <div><label>إلى</label><input type="number" min="1" data-plan="${i}|to" value="${p.to}"></div></div>
  <p class="verse" id="planVerse${i}"></p>
  <button data-plan-sermon="${p.code}|${p.ch}|${p.from}|${p.to}">جهّز عظة من نص هذا الأحد</button>
  <button data-passage="${p.code}|${p.ch}|${p.from}|${p.to}">ادرس النص</button></div>`;}).join("")}`;
 $("#back").onclick=()=>{state.view="home";render();};
 $("#planReset").onclick=()=>{if(confirm("استعادة الخطة الأصلية وحذف تعديلاتك عليها؟")){
  localStorage.removeItem(LS_PLAN);render();}};
 app.querySelectorAll("[data-plan]").forEach(el=>{
  el.onchange=()=>{const [i,k]=el.dataset.plan.split("|");const plan2=annualPlan();
   plan2[+i][k]=(k==="ch"||k==="from"||k==="to")?+el.value:el.value;
   saveAnnualPlan(plan2);toast("حُفظ تعديل الخطة");render();};});
 wireStudyLinks(app);
 app.querySelectorAll("[data-plan-sermon]").forEach(b=>b.onclick=async()=>{
  const [code,ch,from,to]=b.dataset.planSermon.split("|");
  const f=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"عظة أحد",focus:""});
  files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);});
 for(let i=0;i<plan.length;i++){const p=plan[i];const el=$("#planVerse"+i);
  if(el)el.textContent=await refText(p.code,p.ch,p.from);}
}

/* ---------- بنك مقدمات وأمثلة ---------- */
function myBank(){try{return JSON.parse(localStorage.getItem(LS_BANK)||"[]");}catch(e){return[];}}
function bankAll(){
 const intros=(typeof INTRO_BANK!=="undefined"?INTRO_BANK:[]).map(x=>({...x,kind:"مقدمة"}));
 const exs=(typeof EXAMPLE_BANK!=="undefined"?EXAMPLE_BANK:[]).map(x=>({...x,kind:"مثال"}));
 return intros.concat(exs,myBank());
}
function bankSuggestFor(f){
 const text=norm((f.central||"")+" "+(f.focus||"")+" "+editedOf(f).axes.map(a=>a.title+" "+a.body).join(" "));
 return bankAll().map(item=>{
  const kw=norm(item.keywords||"").split(/\s+/).filter(Boolean);
  const score=kw.filter(k=>text.includes(k)).length+(text.includes(norm(item.topic))?2:0);
  return {item,score};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.item);
}
async function renderBank(app){
 const all=bankAll();
 const topics=[...new Set(all.map(x=>x.topic))];
 app.innerHTML=`<button class="back" id="back">→ رجوع</button><h1>بنك المقدمات والأمثلة السورية</h1>
 <p class="mut">${all.length} مادة مصنّفة بالموضوع. من داخل ملف العظة يقترح التطبيق المناسب لنصك ويدرجه في هيكلك؛ وهنا تضيف موادك الخاصة.</p>
 <div class="card"><h2>أضف مادة من عندك</h2>
 <div class="row"><div><label>النوع</label><select id="bankKind"><option>مقدمة</option><option>مثال</option></select></div>
 <div><label>الموضوع</label><input id="bankTopic" placeholder="رجاء"></div></div>
 <label>النص</label><textarea id="bankText" rows="4"></textarea>
 <label>كلمات مفتاحية للمطابقة</label><input id="bankKw" placeholder="رجاء خوف انتظار">
 <label>وسوم (اختياري)</label><input id="bankTags" placeholder="عائلة شباب تعزية">
 <label>النص المرتبط (اختياري)</label><input id="bankRef" placeholder="فيلبي 4: 7">
 <p class="mut">موادّك تُحفظ على جهازك فقط ولا تُنشر تلقائيًا؛ صدّرها من «بنك بصمة سوري حي» إن أردت مشاركتها.</p>
 <button class="primary" id="bankAdd">أضف إلى بنكي</button></div>
 <div class="card"><input id="bankQ" placeholder="ابحث بالموضوع أو الكلمة...">
 <div style="margin-top:8px">${topics.map(t=>`<button data-banktopic="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
 <div id="bankList">${all.map((x,i)=>`<div class="card" data-bankitem="${esc(norm(x.topic+" "+x.text+" "+(x.keywords||"")))}">
  <span class="badge">${esc(x.kind)}</span> <span class="badge conf">${esc(x.topic)}</span>
  ${x.mine?'<span class="badge">⭐ من عندي</span>':""}
  ${x.ref?`<span class="badge">${esc(x.ref)}</span>`:""}
  ${x.tags?String(x.tags).split(/[\s،,]+/).filter(Boolean).map(t=>`<span class="chip">#${esc(t)}</span>`).join(" "):""}
  <p>${esc(x.text)}</p>
  <button data-bankcopy="${i}">نسخ</button>
  ${x.mine?`<button data-bankdel="${x.id}" class="danger">حذف</button>`:""}</div>`).join("")}</div>`;
 $("#back").onclick=()=>{state.view="home";render();};
 $("#bankAdd").onclick=()=>{
  const text=$("#bankText").value.trim(),topic=$("#bankTopic").value.trim();
  if(!text||!topic){toast("اكتب الموضوع والنص");return;}
  const mine=myBank();mine.unshift({id:"b"+Date.now(),mine:true,
   kind:$("#bankKind").value,topic,text,keywords:$("#bankKw").value.trim()});
  localStorage.setItem(LS_BANK,JSON.stringify(mine));toast("أُضيفت إلى بنكك");render();};
 app.querySelectorAll("[data-bankcopy]").forEach(b=>b.onclick=async()=>{
  await navigator.clipboard.writeText(all[+b.dataset.bankcopy].text);toast("نُسخت المادة");});
 app.querySelectorAll("[data-bankdel]").forEach(b=>b.onclick=()=>{
  localStorage.setItem(LS_BANK,JSON.stringify(myBank().filter(x=>x.id!==b.dataset.bankdel)));render();});
 const filter=q=>app.querySelectorAll("[data-bankitem]").forEach(el=>
  el.style.display=!q||el.dataset.bankitem.includes(q)?"":"none");
 $("#bankQ").oninput=e=>filter(norm(e.target.value));
 app.querySelectorAll("[data-banktopic]").forEach(b=>b.onclick=()=>filter(norm(b.dataset.banktopic)));
}

/* ---------- ربط ملف العظة ---------- */
const _renderFile=renderFile;
renderFile=async function(app){
 await _renderFile(app);
 const f=files.find(x=>x.id===state.fileId);if(!f)return;
 // تحرير وحفظ تلقائي وعداد كلمات
 let deb=null;
 app.querySelectorAll("[data-edit]").forEach(el=>{
  el.addEventListener("input",()=>{
   const e=editedOf(f),k=el.dataset.edit;
   if(k.startsWith("axisTitle"))e.axes[+k.slice(9)].title=el.value;
   else if(k.startsWith("axisBody"))e.axes[+k.slice(8)].body=el.value;
   else if(k.startsWith("axisApp"))e.axes[+k.slice(7)].app=el.value;
   else e[k]=el.value;
   clearTimeout(deb);deb=setTimeout(()=>{saveFiles();
    const w=structureWords(f);
    app.querySelectorAll("[data-wc]").forEach(s=>{const key=s.dataset.wc;
     s.textContent=key==="total"
      ?`مجموع الهيكل: ${w.total} كلمة — إلقاء تقديري نحو ${minutesFor(w.total)} دقيقة`
      :`${key==="axes"?"المحاور كلها":""}: ${w[key]} كلمة`;});
    const tb=app.querySelector(".title-big");if(tb)tb.textContent=e.title;
   },350);});});
 const ro=$("#restoreOrig");
 if(ro)ro.onclick=()=>{if(confirm("استعادة هيكل العظة الأصلي؟ تعديلاتك على الهيكل ستُستبدل، وملاحظاتك لن تُمس.")){
  delete f.edited;editedOf(f);saveFiles();render();toast("استُعيد النص الأصلي وملاحظاتك باقية");}};
 const cb=$("#coherenceBtn");
 if(cb)cb.onclick=async()=>{const issues=await coherenceCheck(f);
  const cohHtml=issues.length
   ?`<h3>تنبيهات الترابط (${issues.length})</h3>`+issues.map(([p,fix])=>
     `<div class="warn"><b>${esc(p)}</b><br><span class="gold">إصلاح مقترح:</span> ${esc(fix)}</div>`).join("")
   :'<div class="okbox"><b>الهيكل مترابط:</b> العنوان والمحاور على القاعدة، وكل محور مربوط بكلمات النص وله تطبيق، والانتقالات موجودة.</div>';
  if(typeof openScreen==="function")await openScreen("فحص ترابط العظة",
   `<div class="card">${cohHtml}</div>`,null,{key:"coherence:"+f.id,returnOnRender:true});};
 const ms=$("#moreSugg");
 if(ms)ms.onclick=()=>{
  const batch=suggestBatch(f);
  const suggHtml=`<h3>عناوين رئيسية — قافية «${esc(batch.rhyme)}»</h3>
  ${batch.titles.map(t=>`<div class="opt sugg" data-suggtitle="${esc(t)}"><span class="dot"></span>
   <span style="color:var(--red);font-weight:700">${rhymeHtml(t)}</span>
   <span class="wc">${countWords(t)} كلمات</span></div>`).join("")}
  <h3>محاور مسجوعة — قافية «${esc(batch.axisRhyme)}» (اضغط محوراً ليثبت في مكانه)</h3>
  ${batch.axes.map((t,i)=>`<div class="opt sugg" data-suggaxis="${i}|${esc(t)}"><span class="dot"></span>
   <span class="axis-title">${i+1}. ${rhymeHtml(t)}</span></div>`).join("")}
  <button id="adoptAxes">اعتماد المحاور الثلاثة</button>`;
  const wireSugg=root=>{
  root.querySelectorAll("[data-suggtitle]").forEach(el=>el.onclick=()=>{
   editedOf(f).title=el.dataset.suggtitle;saveFiles();render();
   toast("ثُبّت العنوان في هيكلك");});
  root.querySelectorAll("[data-suggaxis]").forEach(el=>el.onclick=()=>{
   const [i,t]=el.dataset.suggaxis.split("|");
   editedOf(f).axes[+i].title=t;saveFiles();render();
   toast("ثُبّت عنوان المحور "+(+i+1));});
  const aa=root.querySelector("#adoptAxes");
  if(aa)aa.onclick=()=>{batch.axes.forEach((t,i)=>editedOf(f).axes[i].title=t);
   saveFiles();render();toast("ثُبّتت المحاور الثلاثة المسجوعة");};};
  if(typeof openScreen==="function")openScreen("اقتراحات أخرى بالسجع",
   `<div class="card">${suggHtml}</div>`,wireSugg,{key:"suggestions:"+f.id+":"+batch.rhyme,returnOnRender:true});
 };
 const dw=$("#dlWord");if(dw)dw.onclick=()=>downloadWord(f,false);
 const pp=$("#printPdf");if(pp)pp.onclick=()=>printSermon(f);
 const pc=$("#printCard");if(pc)pc.onclick=()=>printCard(f);
 const pb=$("#pulpitBtn");if(pb)pb.onclick=()=>openPulpit(f);
 const sf=$("#shareFile");if(sf)sf.onclick=()=>shareSermonFile(f,$("#shareNotes").checked);
 const st=$("#shareText");if(st)st.onclick=async()=>{
  const text=structureText(f)+( $("#shareNotes").checked&&f.notes?"\n\nملاحظاتي:\n"+f.notes:"")+"\n\n— مساعد بناء العظات · Gado · S.R.S · فكرة Samuel Samaan";
  if(navigator.share)await navigator.share({title:editedOf(f).title,text});
  else{await navigator.clipboard.writeText(text);toast("نُسخ نص العظة للمشاركة"+($("#shareNotes").checked?"":" دون ملاحظاتك"));}};
 const rb=$("#recBtn");if(rb){rb.onclick=()=>toggleRecord(f);refreshRecList(f);}
 const bs=$("#bankSuggest");
 if(bs){const sugg=bankSuggestFor(f);
  bs.innerHTML=sugg.length?sugg.map((x,i)=>`<div class="card" style="background:var(--card2)">
   <span class="badge">${esc(x.kind)}</span> <span class="badge conf">${esc(x.topic)}</span>
   <p>${esc(x.text)}</p>
   <button data-bankins="${i}">أدرج في هيكلي</button></div>`).join("")
   :'<p class="mut">لا اقتراح مطابقاً من البنك لهذا النص بعد؛ افتح البنك واختر بنفسك.</p>';
  bs.querySelectorAll("[data-bankins]").forEach(b=>b.onclick=()=>{
   const x=sugg[+b.dataset.bankins],e=editedOf(f);
   if(x.kind==="مقدمة")e.intro=x.text+"\n\n"+e.intro;
   else e.axes[0].body+="\n\nمثال: "+x.text;
   saveFiles();render();toast("أُدرجت المادة في هيكلك — عدّلها بصوتك");});}
 const ob=$("#openBank");if(ob)ob.onclick=()=>{state.view="bank";render();window.scrollTo(0,0);};
 app.querySelectorAll("[data-plan-sermon]").forEach(b=>b.onclick=async()=>{
  const [code,ch,from,to]=b.dataset.planSermon.split("|");
  const nf=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"عظة أحد",focus:""});
  files.unshift(nf);saveFiles();state.fileId=nf.id;state.tab="structure";state.view="file";render();});
 const pro=$("#planRemindOff");
 if(pro)pro.onclick=()=>{localStorage.setItem(LS_REMIND,"off");render();};
};
/* تنبيه الخطة وزرها في الرئيسية */
document.addEventListener("click",async e=>{
 const b=e.target.closest&&e.target.closest("[data-plan-sermon]");
 if(!b||state.view==="plan"||state.view==="file")return;
 const [code,ch,from,to]=b.dataset.planSermon.split("|");
 const f=await generateFile({code,ch:+ch,from:+from,to:+to,occasion:"عظة أحد",focus:""});
 files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);
});
document.addEventListener("click",e=>{
 if(e.target&&e.target.id==="planRemindOff"){
  localStorage.setItem(LS_REMIND,"off");render();}});

/* ---------- توجيه العروض الجديدة ---------- */
const _render=render;
render=async function(){
 const app=$("#app");
 if(state.view==="plan")return renderPlan(app);
 if(state.view==="bank")return renderBank(app);
 return _render();
};
/* دراسة المقطع: تفاسير بروابط بدل ملخصات المنهج */
const _passageStudyHtml=passageStudyHtml;
passageStudyHtml=async function(p){
 let html=await _passageStudyHtml(p);
 await loadBooks();const b=bookByCode(p.code);
 const comm=commentariesHtml(p.code,p.ch,p.from,p.to,b?shortName(b):p.code);
 html=html.replace(/<div class="card"><h2>تفاسير معتمدة — مقارنة<\/h2>[\s\S]*?<\/div>\s*(?=<div class="card"><h2>أسئلة دراسة)/,comm);
 return html;
};
window.__v8={parseVoiceRef,parseArabicNumberWords,suggestBatch,coherenceCheck,sermonDocHtml,pulpitCardHtml,
 sharePayload,commentariesHtml,allTopics,allPlaces,haversineKm,annualPlan,bankAll,bankSuggestFor,
 editedOf,structureWords,countWords,validTitleWords,rhymeKey,buildSearchIndex};
render();
})();
