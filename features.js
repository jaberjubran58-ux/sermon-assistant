/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan.
   تحديث 20 تراكمي يشمل تحديث 19 كله، وبصمة الإصدار الظاهرة فوق وفي التذييل
   «الإصدار ٢١ · Gado·SRS·v21». محتوى مدقق يتفق مع ما يقوله النص:
   كهنوت كل المؤمنين، وتسمية البركات «بركات الكتاب» فقط، دون إشارة لأي
   انتماء بالاسم. يضيف قسمي «صلاوات الكتاب» و«بركات الكتاب».
   العناوين بالفصحى والآيات حرفيًا من فاندايك. */
(function(){
"use strict";
const VERSION="21";
const VERSION_AR="٢٠";
const DIALECT_KEY="sermon-dialect-v1";
const MY_BANK_KEY="sermon-my-bank";
const escF=s=>String(s??"").replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const E=typeof esc==="function"?esc:escF;
const stripDia=s=>String(s||"").replace(/[ً-ٰٟ]/g,"");
function normMap(text){
 const s0=String(text||"");let s="";const map=[];
 for(let i=0;i<s0.length;i++){let c=s0[i];
  if(/[ً-ٰٟ]/.test(c))continue;
  if("إأآ".includes(c))c="ا";else if(c==="ة")c="ه";else if(c==="ى")c="ي";
  else if(c==="ؤ")c="و";else if(c==="ئ")c="ي";
  const d="٠١٢٣٤٥٦٧٨٩".indexOf(c);if(d>=0)c=String(d);
  s+=c;map.push(i);}
 return {s,map};
}
const normF=s=>normMap(s).s.replace(/\s+/g," ").trim();
const normCmp=s=>normF(s).replace(/[«»"“”.,،؛:!?؟()\[\]{}|/\\\-–—*_#]/g," ").replace(/\s+/g," ").trim();
const countW=s=>String(s||"").trim().split(/\s+/).filter(Boolean).length;
function card(html){return `<div class="card">${html}</div>`;}
function openScr(title,html,wire,key){
 if(typeof window!=="undefined"&&typeof window.openScreen==="function")
  return window.openScreen(title,html,wire,{key:key||("feat:"+title+":"+Date.now()),returnOnRender:true});
}
function toastF(m){if(typeof toast==="function")toast(m);}

/* ================= ختم الملكية الظاهر ================= */
function sealHtml(){
 return card(`<div style="text-align:center">
 <div class="gold" style="font-size:24px;letter-spacing:2px">Gado · S.R.S</div>
 <h2>مساعد بناء العظات</h2>
 <p>عمل خدمة أصلي بهوية واضحة: هيكلية عظة من مقدمة وربط بالنص وسياق عند الحاجة
 وثلاثة محاور مسجوعة وخاتمة، وآيات مقتبسة حرفيًا من ترجمة فاندايك العربية حصرًا،
 ومرجعية الكتاب المقدس وحده،
 وبنك مقدمات وأمثلة من الحياة السورية.</p>
 <p><span class="badge">الإصدار ${VERSION_AR}</span>
 <span class="badge conf">بصمة الإصدار: Gado·SRS·v${VERSION}</span></p>
 <p class="mut">المحتوى الأصلي (التصميم والبناء والهيكلية وبنك المقدمات والأمثلة
 والشعار S.R.S والعلامة Gado) محمي بحقوق النشر؛ لا يجوز نسخه أو إعادة نشره أو بيعه دون إذن.
 مشاركة الرابط الأصلي ومشاركة عظة أعددتها بنفسك مرحّب بهما دائمًا.
 المصادر الحرة بتراخيصها كما في صفحة الحقوق والترخيص.</p>
 <p class="mut" dir="ltr">https://jaberjubran58-ux.github.io/sermon-assistant/</p></div>`);
}

/* ================= 1) ميزان النص ================= */
const MANUAL_ALIASES={PHP:["فيلبي","فيليبي","فيلبّي"],ROM:["رومية","روما"],PSA:["مزمور","مزامير","المزامير"],
 GEN:["تكوين","التكوين"],EXO:["خروج","الخروج"],MAT:["متى"],MRK:["مرقس"],LUK:["لوقا"],JHN:["يوحنا"],
 ACT:["أعمال الرسل","الأعمال","اعمال الرسل"],REV:["رؤيا يوحنا","الرؤيا","رؤيا"],"1CO":["1 كورنثوس","كورنثوس الأولى","الاولى كورنثوس"],
 "2CO":["2 كورنثوس","كورنثوس الثانية"],HEB:["عبرانيين","العبرانيين"],JAS:["يعقوب"],ISA:["إشعياء","اشعياء"],
 JER:["إرميا","ارميا"],DAN:["دانيال"],HOS:["هوشع"],MIC:["ميخا"],ZEC:["زكريا"],MAL:["ملاخي"],
 DEU:["تثنية","التثنية"],JOS:["يشوع"],RUT:["راعوث"],JOB:["أيوب","ايوب"],PRO:["أمثال","الامثال"],
 ECC:["جامعة","الجامعة"],SNG:["نشيد الأنشاد","النشيد"],LAM:["مراثي","مراثي إرميا"],GAL:["غلاطية"],
 EPH:["أفسس","افسس"],COL:["كولوسي"],"1TH":["1 تسالونيكي","تسالونيكي الأولى"],"2TH":["2 تسالونيكي","تسالونيكي الثانية"],
 "1TI":["1 تيموثاوس","تيموثاوس الأولى"],"2TI":["2 تيموثاوس","تيموثاوس الثانية"],TIT:["تيطس"],PHM:["فليمون"],
 "1PE":["1 بطرس","بطرس الأولى"],"2PE":["2 بطرس","بطرس الثانية"],"1JN":["1 يوحنا","يوحنا الأولى"],
 "2JN":["2 يوحنا","يوحنا الثانية"],"3JN":["3 يوحنا","يوحنا الثالثة"],JUD:["يهوذا"]};
async function bookAliases(){
 await loadBooks();
 const list=[];
 for(const b of books){
  const names=new Set([stripDia(b.name),typeof shortName==="function"?shortName(b):"",...(MANUAL_ALIASES[b.code]||[])]);
  for(const n of names){const nn=normF(n);if(nn.length>=3)list.push({alias:nn,code:b.code,name:typeof shortName==="function"?shortName(b):stripDia(b.name)});}
 }
 return list.sort((a,b)=>b.alias.length-a.alias.length);
}
function extractRefsWith(text,aliases){
 const {s,map}=normMap(text);const out=[];const taken=[];
 for(const a of aliases){
  const re=new RegExp("(^|[^\\u0600-\\u06FF0-9])("+a.alias.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")\\s+(\\d{1,3})\\s*[:：]\\s*(\\d{1,3})(?:\\s*[-–]\\s*(\\d{1,3}))?","g");
  let m;while((m=re.exec(s))){
   const start=map[m.index+m[1].length],end=map[m.index+m[0].length-1]+1;
   if(taken.some(t=>start<t[1]&&end>t[0]))continue;
   taken.push([start,end]);
   out.push({code:a.code,name:a.name,ch:+m[3],from:+m[4],to:m[5]?+m[5]:+m[4],
    start,end,raw:String(text).slice(start,end)});
  }
 }
 return out.sort((x,y)=>x.start-y.start);
}
function extractQuotes(text){
 const out=[];const s=String(text||"");
 const re=/«([^»]{3,})»|“([^”]{3,})”|"([^"\n]{10,})"/g;let m;
 while((m=re.exec(s)))out.push({text:(m[1]||m[2]||m[3]||"").trim(),start:m.index,end:m.index+m[0].length,raw:m[0]});
 return out;
}
const INFER_MARKERS=["نستنتج","يستنتج","يبدو أن","يبدو ان","إذن","اذن","لذلك نرى","يعني أن","يعني ان","من هنا نفهم","الاستنتاج"];
const OPINION_MARKERS=["برأيي","أرى أن","ارى ان","أعتقد","اعتقد","ربما","قد يكون","في رأيي","اجتهاد","تقليد يقول","يُقال","يقال"];
const ABSOLUTE_MARKERS=["دائمًا","دائما","أبدًا","ابدا","حتمًا","حتما","لا يوجد أي","كل المؤمنين","جميع الناس بلا استثناء","مستحيل أن"];
function classifySentences(text){
 const parts=String(text||"").split(/(?<=[.!؟?\n])\s+/).map(x=>x.trim()).filter(x=>countW(x)>=4);
 return parts.map(sent=>{
  const n=normF(sent);
  const hasQuote=/«|“|"/.test(sent);
  const hasRef=/\d{1,3}\s*[:：]\s*\d{1,3}/.test(sent);
  let kind="ادعاء يحتاج سندًا مذكورًا";
  if(OPINION_MARKERS.some(k=>n.includes(normF(k))))kind="رأي / اجتهاد";
  else if(INFER_MARKERS.some(k=>n.includes(normF(k))))kind="استنتاج";
  else if(hasQuote||hasRef)kind="نص / مسند بشاهد مذكور";
  const absolute=ABSOLUTE_MARKERS.some(k=>n.includes(normF(k)));
  return {sent,kind,absolute,hasRef,hasQuote};
 });
}
async function balanceText(text,opts){
 opts=opts||{};
 const aliases=opts.aliases||await bookAliases();
 const refs=extractRefsWith(text,aliases);
 const quotes=extractQuotes(text);
 const verseProvider=opts.verseProvider||(async(code,ch,from,to)=>versesOf(code,ch,from,to));
 const quoteChecks=[];
 for(const q of quotes){
  const near=refs.filter(r=>Math.abs(r.start-q.end)<=140||Math.abs(q.start-r.end)<=140)
   .sort((a,b)=>Math.min(Math.abs(a.start-q.end),Math.abs(q.start-a.end))-Math.min(Math.abs(b.start-q.end),Math.abs(q.start-b.end)))[0];
  let status="غير قابل للتحقق: اقتباس بلا شاهد مذكور بجانبه",correct="",ref=near||null;
  if(near){
   try{
    const vs=await verseProvider(near.code,near.ch,near.from,near.to);
    correct=(vs||[]).join(" ");
    const a=normCmp(q.text),b=normCmp(correct);
    if(b&&(a===b||b.includes(a)))status="مطابق حرفيًا لفاندايك ✓";
    else{
     const aw=new Set(a.split(" ")),bw=new Set(b.split(" "));
     const shared=[...aw].filter(w=>bw.has(w)).length;
     status=(aw.size&&shared/aw.size>=0.6)
      ?"غير مطابق حرفيًا — قريب من النص لكنه معدّل أو ناقص؛ استبدله بالنص الصحيح أدناه"
      :"غير مطابق — لا يطابق نص الشاهد المذكور في فاندايك؛ راجعه أو احذف علامتي الاقتباس";
    }
   }catch(e){status="تعذّر جلب نص الشاهد للتحقق منه";correct="";}
  }else if(opts.passageVerses&&opts.passageVerses.length){
   const b=normCmp(opts.passageVerses.join(" "));
   if(b.includes(normCmp(q.text)))status="مطابق حرفيًا لنص مقطع العظة (فاندايك) ✓";
  }
  quoteChecks.push({quote:q.text,ref,status,correct});
 }
 const refChecks=[];
 for(const r of refs){
  let ok=true,note="شاهد موجود في بيانات الكتاب";
  try{
   const b=await loadBook(r.code);const chs=b.length;
   if(r.ch<1||r.ch>chs){ok=false;note=`الإصحاح ${r.ch} غير موجود؛ ${r.name} فيه ${chs} إصحاحًا`;}
   else{const nv=(b[r.ch-1]||[]).length;
    if(r.from<1||r.from>nv||r.to>nv){ok=false;note=`الآية خارج النطاق؛ ${r.name} ${r.ch} فيه ${nv} آية`;}
    else if(r.to<r.from){ok=false;note="مدى الآيات معكوس";}
   }
  }catch(e){ok=false;note="تعذّر التحقق من هذا الشاهد";}
  refChecks.push({...r,ok,note});
 }
 const sentences=classifySentences(text);
 const warnings=[];
 quoteChecks.forEach(c=>{if(!c.status.includes("مطابق حرفيًا"))warnings.push("اقتباس: «"+c.quote.slice(0,80)+"…» — "+c.status);});
 refChecks.forEach(r=>{if(!r.ok)warnings.push("شاهد "+r.raw+": "+r.note);});
 sentences.forEach(s=>{if(s.absolute&&!s.hasRef&&!s.hasQuote)
  warnings.push("ادعاء مطلق بلا سند مذكور: "+s.sent.slice(0,110));});
 if(!quotes.length)warnings.push("لا اقتباسات بين علامتي « » في النص؛ إن نقلت آية فضعها بين علامتين مع شاهدها ليتحقق منها الميزان.");
 if(!refs.length)warnings.push("لا شواهد مذكورة بصيغة (السفر الإصحاح: الآية)؛ أضف شاهدًا لكل ادعاء كتابي.");
 return {quotes:quoteChecks,refs:refChecks,sentences,warnings,
  summary:{quotes:quoteChecks.length,
   matched:quoteChecks.filter(c=>c.status.includes("مطابق حرفيًا")).length,
   refs:refChecks.length,refsOk:refChecks.filter(r=>r.ok).length,
   text:sentences.filter(s=>s.kind.startsWith("نص")).length,
   infer:sentences.filter(s=>s.kind==="استنتاج").length,
   opinion:sentences.filter(s=>s.kind.startsWith("رأي")).length,
   unsourced:sentences.filter(s=>s.kind.startsWith("ادعاء")).length}};
}
function balanceHtml(rep){
 const s=rep.summary;
 return `<h2>⚖️ تقرير ميزان النص</h2>
 <p><span class="badge">اقتباسات مطابقة: ${s.matched}/${s.quotes}</span>
 <span class="badge conf">شواهد سليمة: ${s.refsOk}/${s.refs}</span>
 <span class="badge">نص/مسند: ${s.text}</span><span class="badge">استنتاج: ${s.infer}</span>
 <span class="badge">رأي/اجتهاد: ${s.opinion}</span><span class="badge">بلا سند مذكور: ${s.unsourced}</span></p>
 ${rep.warnings.length?`<h3>تنبيهات صريحة (${rep.warnings.length})</h3>`+
  rep.warnings.map(w=>`<div class="warn">${E(w)}</div>`).join("")
  :'<div class="okbox"><b>لا تنبيهات:</b> كل اقتباس مذكور بشاهده مطابق، وكل شاهد موجود.</div>'}
 <h3>الاقتباسات</h3>${rep.quotes.length?rep.quotes.map(c=>`<div class="${c.status.includes("مطابق حرفيًا")?"okbox":"warn"}">
  <b>${E(c.status)}</b>${c.ref?` — الشاهد: ${E(c.ref.raw)}`:""}<br>«${E(c.quote)}»
  ${c.correct&&!c.status.includes("مطابق حرفيًا")?`<br><span class="verse">النص الصحيح من فاندايك: «${E(c.correct)}»</span>`:""}</div>`).join("")
  :'<p class="mut">لا اقتباسات بين علامتين.</p>'}
 <h3>الشواهد المذكورة</h3>${rep.refs.length?rep.refs.map(r=>
  `<p>${r.ok?"✅":"⚠️"} ${E(r.raw)} — ${E(r.note)}</p>`).join(""):'<p class="mut">لا شواهد مذكورة.</p>'}
 <h3>تمييز الكلام: نص / استنتاج / رأي</h3>
 ${rep.sentences.slice(0,40).map(x=>`<p><span class="badge">${E(x.kind)}</span> ${E(x.sent.slice(0,220))}</p>`).join("")}
 <p class="mut"><b>حدود الميزان بصراحة:</b> يفحص محليًا الاقتباسات بين علامتي « » والشواهد المذكورة
 بصيغة (السفر الإصحاح: الآية) ويقارنها ببيانات فاندايك داخل التطبيق، ويميز صياغات الاستنتاج والرأي
 بعلامات لغوية. لا يحكم على صحة التفسير أو العقيدة، ولا يكتشف اقتباسًا بلا علامتين أو بلا شاهد،
 ولا يغني عن دراسة الخادم ومراجعة راعٍ. مرجعية الحكم: ما يقوله النص الكتابي.</p>`;
}
function balanceScreen(prefill,passageVerses){
 const saved=(typeof files!=="undefined"?files:[]);
 const html=card(`<h2>⚖️ ميزان النص</h2>
 <p class="mut">افحص عظتك أو هيكلك قبل الاعتماد: مطابقة كل اقتباس حرفيًا لفاندايك، سلامة الشواهد،
 وتمييز النص من الاستنتاج والرأي، مع تنبيهات صريحة. الفحص محلي على جهازك ولا يُرسل شيء.</p>
 <label>حمّل من ملف عظة محفوظ</label>
 <select id="balFile"><option value="">— اختر ملفًا أو الصق النص أسفل —</option>
 ${saved.map((f,i)=>`<option value="${i}">${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E((f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"")}</option>`).join("")}</select>
 <label>نص العظة أو الهيكل</label>
 <textarea id="balText" rows="14" placeholder="الصق العظة هنا… ضع الآيات بين « » وبجانبها شاهدها مثل (فيلبي 4: 7)">${E(prefill||"")}</textarea>
 <button class="primary" id="balRun">⚖️ افحص بميزان النص</button>
 <p id="balMsg" class="mut" aria-live="polite"></p><div id="balOut"></div>`);
 return openScr("ميزان النص",html,root=>{
  const ta=root.querySelector("#balText"),msg=root.querySelector("#balMsg"),out=root.querySelector("#balOut");
  root.querySelector("#balFile").onchange=e=>{
   const f=saved[+e.target.value];if(!f)return;
   ta.value=typeof structureText==="function"?structureText(f):"";
   msg.textContent="حُمّل هيكل الملف؛ اضغط الفحص.";
  };
  root.querySelector("#balRun").onclick=async()=>{
   if(!ta.value.trim()){msg.textContent="الصق نصًا أو حمّل ملف عظة أولًا.";ta.focus();return;}
   msg.textContent="جارٍ الفحص محليًا…";
   try{const rep=await balanceText(ta.value,{passageVerses});
    out.innerHTML=balanceHtml(rep);msg.textContent="اكتمل الفحص.";
    out.scrollIntoView({behavior:"smooth"});
   }catch(e){msg.textContent="تعذّر الفحص: "+e.message;}
  };
 },"balance:"+Date.now());
}

/* ================= 2) بنك بصمة سوري حي ================= */
function bankItems(){
 if(typeof window!=="undefined"&&window.__v8&&window.__v8.bankAll)return window.__v8.bankAll();
 const intros=(typeof INTRO_BANK!=="undefined"?INTRO_BANK:[]).map(x=>({...x,kind:"مقدمة"}));
 const exs=(typeof EXAMPLE_BANK!=="undefined"?EXAMPLE_BANK:[]).map(x=>({...x,kind:"مثال"}));
 let mine=[];try{mine=JSON.parse(localStorage.getItem(MY_BANK_KEY)||"[]");}catch(e){}
 return intros.concat(exs,mine);
}
function tagsOf(item){
 const raw=[item.topic||"",item.tags||"",item.keywords||""].join(" ");
 return [...new Set(raw.split(/[\s،,؛;]+/).map(x=>x.trim()).filter(x=>x.length>=2))];
}
function bankFilter(items,f){
 f=f||{};const q=normF(f.q||"");
 return items.filter(x=>{
  if(f.kind&&x.kind!==f.kind)return false;
  if(f.topic&&x.topic!==f.topic)return false;
  if(f.mineOnly&&!x.mine)return false;
  if(f.tag&&!tagsOf(x).some(t=>normF(t)===normF(f.tag)))return false;
  if(f.ref&&normF(x.ref||"")!==normF(f.ref))return false;
  if(q&&!normF([x.topic,x.kind,x.text,x.keywords,x.tags,x.ref].join(" ")).includes(q))return false;
  return true;});
}
function myBankList(){try{return JSON.parse(localStorage.getItem(MY_BANK_KEY)||"[]");}catch(e){return[];}}
function exportMyBank(){
 const data={app:"sermon-assistant",kind:"my-bank",version:VERSION,
  watermark:"Gado · S.R.S",items:myBankList()};
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:"application/json"}));
 a.download="بنك-موادي-السورية.json";document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},3000);
 return data.items.length;
}
function importMyBankData(raw){
 const inc=Array.isArray(raw)?raw:(raw&&Array.isArray(raw.items)?raw.items:null);
 if(!inc)throw new Error("ملف غير صالح");
 const mine=myBankList();let added=0,skipped=0;
 for(const x of inc){
  if(!x||!x.text||!x.topic){skipped++;continue;}
  const id=x.id||("b"+Date.now()+"-"+added);
  if(mine.some(y=>y.id===id||(normF(y.text)===normF(x.text)&&y.topic===x.topic))){skipped++;continue;}
  mine.unshift({id,mine:true,kind:x.kind==="مثال"?"مثال":"مقدمة",topic:String(x.topic),
   text:String(x.text),keywords:String(x.keywords||""),tags:String(x.tags||""),ref:String(x.ref||"")});
  added++;}
 safeLocalSet(MY_BANK_KEY,JSON.stringify(mine),"مواد البنك الخاصة");
 return {added,skipped};
}
function bankFingerprintScreen(){
 const items=bankItems();
 const topics=[...new Set(items.map(x=>x.topic).filter(Boolean))];
 const tags=[...new Set(items.flatMap(tagsOf))].sort((a,b)=>a.localeCompare(b,"ar"));
 const refs=[...new Set(items.map(x=>x.ref).filter(Boolean))];
 const html=card(`<h2>🏺 بنك بصمة سوري حي — وسوم وتصفية</h2>
 <p class="mut">${items.length} مادة (${items.filter(x=>x.mine).length} من عندك) مصنّفة بالموضوع والوسوم
 والنص المرتبط. موادّك محفوظة على جهازك فقط ولا تُنشر تلقائيًا؛ صدّرها بنفسك إن أردت مشاركتها.</p>
 <label>بحث</label><input id="bfQ" type="search" placeholder="كلمة أو موضوع أو وسم…">
 <div class="row"><div><label>النوع</label><select id="bfKind"><option value="">الكل</option><option>مقدمة</option><option>مثال</option></select></div>
 <div><label>الموضوع</label><select id="bfTopic"><option value="">كل المواضيع</option>${topics.map(t=>`<option>${E(t)}</option>`).join("")}</select></div></div>
 <div class="row"><div><label>الوسم</label><select id="bfTag"><option value="">كل الوسوم</option>${tags.map(t=>`<option>${E(t)}</option>`).join("")}</select></div>
 <div><label>النص المرتبط</label><select id="bfRef"><option value="">كل النصوص</option>${refs.map(t=>`<option>${E(t)}</option>`).join("")}</select></div></div>
 <label style="display:block"><input type="checkbox" id="bfMine" style="width:auto"> موادّي فقط</label>
 <div id="bfOut"></div>
 <h3>موادّي: تصدير واستيراد</h3>
 <button id="bfExport">⬇️ تصدير موادّي JSON</button>
 <button id="bfImportBtn">⬆️ استيراد مواد JSON</button>
 <input id="bfImport" type="file" accept=".json,application/json" style="display:none">
 <p id="bfMsg" class="mut" aria-live="polite"></p>`);
 return openScr("بنك بصمة سوري حي",html,root=>{
  const out=root.querySelector("#bfOut"),msg=root.querySelector("#bfMsg");
  const renderList=()=>{
   const subset=bankFilter(bankItems(),{q:root.querySelector("#bfQ").value,
    kind:root.querySelector("#bfKind").value,topic:root.querySelector("#bfTopic").value,
    tag:root.querySelector("#bfTag").value,ref:root.querySelector("#bfRef").value,
    mineOnly:root.querySelector("#bfMine").checked});
   out.innerHTML=`<p class="mut">${subset.length} مادة مطابقة — اضغط أي مادة لتفتح وحدها.</p>
   <div class="screen-menu">${subset.slice(0,120).map((x,i)=>
    `<button class="filebtn" data-bf="${i}">${x.mine?"⭐ من عندي · ":""}${E(x.kind)} · ${E(x.topic)}${x.ref?" · "+E(x.ref):""} — ${E(x.text.slice(0,90))}…</button>`).join("")}</div>`;
   out.querySelectorAll("[data-bf]").forEach(b=>b.onclick=()=>{
    const x=subset[+b.dataset.bf];
    openScr(x.kind+" — "+x.topic,card(`<p><span class="badge">${E(x.kind)}</span>
     <span class="badge conf">${E(x.topic)}</span>${x.mine?'<span class="badge">⭐ من عندي</span>':""}
     ${x.ref?`<span class="badge">${E(x.ref)}</span>`:""}</p>
     <p>${tagsOf(x).map(t=>`<span class="chip">#${E(t)}</span>`).join(" ")}</p>
     <p>${E(x.text)}</p><button class="primary" id="bfCopy">نسخ المادة</button>`),
     r=>{r.querySelector("#bfCopy").onclick=async()=>{
      await navigator.clipboard.writeText(x.text);toastF("نُسخت المادة");};},
     "bank-fp-item:"+Date.now()+":"+b.dataset.bf);
   });
  };
  ["#bfQ","#bfKind","#bfTopic","#bfTag","#bfRef","#bfMine"].forEach(sel=>{
   const el=root.querySelector(sel);el.addEventListener("input",renderList);el.addEventListener("change",renderList);});
  renderList();
  root.querySelector("#bfExport").onclick=()=>{
   const n=exportMyBank();msg.textContent=n?`صُدّرت ${n} مادة من موادّك.`:"لا مواد خاصة بعد لتصديرها؛ أضف مادة من البنك أولًا.";};
  const imp=root.querySelector("#bfImport");
  root.querySelector("#bfImportBtn").onclick=()=>imp.click();
  imp.onchange=async e=>{try{
    const r=importMyBankData(JSON.parse(await e.target.files[0].text()));
    msg.textContent=`تم الاستيراد: أُضيفت ${r.added} مادة، وتُركت ${r.skipped} (مكررة أو ناقصة). لم يُنشر شيء تلقائيًا.`;
    renderList();
   }catch(err){msg.textContent="تعذّر الاستيراد: "+err.message;}};
 },"bank-fingerprint:"+Date.now());
}

/* ================= 4) ذاكرة الخادم ================= */
function fileTitle(f){return (f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"";}
function fileAxes(f){
 if(f.edited&&f.edited.axes)return f.edited.axes;
 return f.axes||[];
}
function fileTextAll(f){
 try{return typeof structureText==="function"?structureText(f):JSON.stringify(f);}
 catch(e){return JSON.stringify(f);}
}
function memoryCheckPure(candidate,allFiles,fullList){
 const out=[];
 const candAxes=(candidate.axes||[]).map(a=>normF(a.title||"")).filter(Boolean);
 const candExamples=candidate.examples||[];
 for(const f of allFiles||[]){
  if(candidate.id&&f.id===candidate.id)continue;
  const samePassage=f.book===candidate.book&&+f.chapter===+candidate.chapter&&
   +f.from===+candidate.from&&+f.to===+candidate.to;
  const overlap=f.book===candidate.book&&+f.chapter===+candidate.chapter&&
   +f.from<=+candidate.to&&+candidate.from<=+f.to;
  if(samePassage)out.push({type:"نص مكرر",file:f,
   detail:`وعظت من النص نفسه من قبل: «${fileTitle(f)}» (${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)}).`});
  else if(overlap)out.push({type:"نص متداخل",file:f,
   detail:`نص قريب متداخل مع عظة سابقة: «${fileTitle(f)}» (${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)}).`});
  for(const a of fileAxes(f)){
   if(a.title&&candAxes.includes(normF(a.title)))
    out.push({type:"محور مكرر",file:f,detail:`عنوان المحور «${a.title}» مستعمل في «${fileTitle(f)}».`});
  }
  const txt=normF(fileTextAll(f));
  for(const ex of candExamples){
   const key=normF(String(ex).slice(0,70));
   if(key.length>25&&txt.includes(key))
    out.push({type:"مثال مكرر",file:f,detail:`المثال نفسه ظهر في «${fileTitle(f)}»: ${String(ex).slice(0,90)}…`});
  }
 }
 for(const x of fullList||[]){
  if(candidate.ref&&x.ref===candidate.ref)
   out.push({type:"عظة كاملة سابقة",file:null,
    detail:`عظة كاملة محفوظة من النص نفسه: «${x.title}» (${x.ref}).`});
 }
 return out;
}
function newAngles(candidate){
 const ref=candidate.ref||"";
 return [
  `زاوية السياق الأوسع: اقرأ ما قبل ${ref} وما بعدها واجعل التوتر في القصة محور العظة.`,
  `زاوية الشخصية: تتبّع شخصًا واحدًا في النص أو مخاطَبًا واحدًا، واجعل السامع يرى نفسه مكانه.`,
  `زاوية الوعد والدعوة: فرّق بين ما وعد به الله وما دعا إليه، وابنِ المحاور على هذا الفرق.`,
  `زاوية البيت السوري: طبّق النص على مائدة العائلة والعمل والجيرة بأمثلة جديدة من البنك.`,
  `زاوية السؤال الصعب: ابدأ باعتراض السامع الحقيقي على النص، ثم أجب منه لا من خارجه.`];
}
function memoryScreen(candidate){
 const all=(typeof files!=="undefined"?files:[]);
 let full=[];try{full=JSON.parse(localStorage.getItem("sermon-full-sermons-v1")||"[]");}catch(e){}
 const cand=candidate||(all[0]?{id:all[0].id,book:all[0].book,chapter:all[0].chapter,
  from:all[0].from,to:all[0].to,axes:fileAxes(all[0]),
  ref:`${all[0].bookName} ${all[0].chapter}: ${verseRange(all[0].from,all[0].to)}`}:null);
 const hits=cand?memoryCheckPure(cand,all,full):[];
 const html=card(`<h2>🧠 ذاكرة الخادم</h2>
 <p class="mut">تنبيه محلي من عظاتك المحفوظة على هذا الجهاز فقط: تكرار نص أو محور أو مثال،
 مع اقتراح زاوية جديدة من النص نفسه. لا تُرسل بياناتك لأي جهة.</p>
 ${cand?`<p>الفحص عن: <b class="gold">${E(cand.ref||"")}</b></p>`:'<p>لا ملفات عظات محفوظة بعد؛ جهّز ملف عظة أولًا.</p>'}
 ${hits.length?`<h3>تنبيهات تكرار (${hits.length})</h3>`+hits.map(h=>
   `<div class="warn"><b>${E(h.type)}:</b> ${E(h.detail)}</div>`).join("")
  :'<div class="okbox"><b>لا تكرار ظاهر:</b> لم أجد نصًا أو محورًا أو مثالًا مكررًا في عظاتك المحفوظة.</div>'}
 <h3>زوايا جديدة من النص نفسه</h3>
 ${newAngles(cand||{}).map(a=>`<p>• ${E(a)}</p>`).join("")}
 <h3>عظاتك المحفوظة (${all.length})</h3>
 ${all.map(f=>`<p>• ${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</p>`).join("")||'<p class="mut">لا عظات بعد.</p>'}`);
 return openScr("ذاكرة الخادم",html,null,"memory:"+Date.now());
}

/* ================= 5) أحد هذا الأسبوع ================= */
function nextSundayOf(from){
 const d=new Date(from||Date.now());d.setHours(9,0,0,0);
 const add=(7-d.getDay())%7;
 if(add===0&&Date.now()>d.getTime())d.setDate(d.getDate()+7);else d.setDate(d.getDate()+add);
 return d;
}
function weekOfYearOf(d){
 const start=new Date(d.getFullYear(),0,1);
 return Math.min(52,Math.floor((d-start)/604800000)+1);
}
function sundayItemFor(date,plan){
 const sun=nextSundayOf(date),wk=weekOfYearOf(sun);
 const p=plan||(()=>{try{const x=JSON.parse(localStorage.getItem("sermon-annual-plan"));
   if(Array.isArray(x)&&x.length)return x;}catch(e){}
   return typeof ANNUAL_PLAN!=="undefined"?ANNUAL_PLAN:[];})();
 return {sun,week:wk,item:p.find(x=>x.week===wk)||p[wk-1]||null};
}
async function sundayScreen(){
 await loadBooks();
 const {sun,week,item}=sundayItemFor();
 if(!item){openScr("أحد هذا الأسبوع",card("<p>لا خطة سنوية متاحة.</p>"),null,"sunday:"+Date.now());return;}
 const b=bookByCode(item.code),name=b?shortName(b):item.code;
 const vs=await versesOf(item.code,item.ch,item.from,item.to);
 const ref=`${name} ${item.ch}: ${verseRange(item.from,item.to)}`;
 let structure=null;
 try{structure=await generateLocal({code:item.code,ch:item.ch,from:item.from,to:item.to,
  occasion:item.occasion,focus:item.theme||""});}catch(e){}
 const bank=bankItems();
 const themeWords=normF((item.theme||"")+" "+(item.occasion||"")).split(/\s+/).filter(w=>w.length>2);
 const intro=bank.filter(x=>x.kind==="مقدمة")
  .map(x=>({x,score:themeWords.filter(w=>normF(x.topic+" "+(x.keywords||"")).includes(w)).length}))
  .sort((a,b2)=>b2.score-a.score)[0];
 const readings=[];
 if(item.ch>1)readings.push([`الاثنين — سياق قبل النص`,`${name} ${item.ch-1} (قراءة الإصحاح السابق لفهم التسلسل)`]);
 readings.push([`الثلاثاء — النص نفسه ببطء`,`${ref} — اقرأه بصوت مسموع ودوّن الكلمات المكررة`]);
 readings.push([`الأربعاء — النص مع شواهده`,`${ref} مع الشواهد المرتبطة في ملف العظة`]);
 if(b&&item.ch<b.chapters)readings.push([`الخميس — ما بعد النص`,`${name} ${item.ch+1} (كيف يكمل الكاتب فكرته)`]);
 readings.push([`الجمعة — صلاة بالنص`,`${ref} — صلِّ بكل آية لأسماء محددة من جماعتك`]);
 readings.push([`السبت — مراجعة وإلقاء`,`اقرأ هيكلك بصوت مسموع واضبط التوقيت`]);
 readings.push([`الأحد — الخدمة`,`${ref} — «سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي» (المزمور 119: 105)`]);
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>🗓️ أحد هذا الأسبوع</h2>
 <p class="mut">${E(sun.toLocaleDateString("ar"))} — الأسبوع ${week} من الخطة السنوية</p></div>
 <h3>${E(item.occasion)} — ${E(item.theme||"")}</h3>
 <p><b class="gold">نص الأحد: ${E(ref)} — فاندايك</b></p>
 ${vs.map((v,i)=>`<p class="verse"><b>${item.from+i}</b> ${E(v)}</p>`).join("")}
 <p class="mut">(${E(ref)}) — الآيات حرفيًا من ترجمة فاندايك العربية.</p>
 ${structure?`<h3>هيكلية جاهزة بهوية التطبيق</h3>
 <p class="title-big">${E((structure.titles[0]||"").replace(/[«»]/g,""))}</p>
 <p><b>المقدمة:</b> ${E(structure.intros[0]||"")}</p>
 <p><b>الربط بالنص:</b> ${E(structure.central||"")}</p>
 ${structure.axes.map((a,i)=>`<h3 class="axis-title">المحور ${i+1}: ${E(a.title)} (${E(a.ref)})</h3>
 <p>${E(a.body)}</p><p><b>التطبيق:</b> ${E(a.app)}</p>`).join("")}
 <p><b>الخاتمة والدعوة:</b> ${E(structure.conclusion||"")}</p>`:""}
 ${intro&&intro.x?`<h3>مقدمة سورية من البنك (${E(intro.x.topic)})</h3><p>${E(intro.x.text)}</p>`:""}
 <h3>خطة قراءة الأسبوع</h3>
 ${readings.map(r=>`<p><b>${E(r[0])}:</b> ${E(r[1])}</p>`).join("")}
 <button class="primary" id="sunMake">جهّز ملف عظة أحد هذا الأسبوع</button>
 <button id="sunPath">ابدأ مسار «من النص إلى المنبر» بهذا النص</button>
 <p id="sunMsg" class="mut" aria-live="polite"></p>`);
 return openScr("أحد هذا الأسبوع",html,root=>{
  root.querySelector("#sunMake").onclick=async()=>{
   const f=await generateFile({code:item.code,ch:item.ch,from:item.from,to:item.to,
    occasion:item.occasion,focus:item.theme||""});
   files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();
  };
  root.querySelector("#sunPath").onclick=()=>pathScreen({code:item.code,ch:item.ch,
   from:item.from,to:item.to,focus:item.theme||""});
 },"sunday:"+Date.now());
}

/* ================= 7) العامية السورية =================
   القاعدة الصارمة: العناوين كلها بالفصحى، والآيات كلها بالفصحى حرفيًا
   من فاندايك العربية دون أي تغيير؛ الجسم وحده بالعامية. */
const HEADING_RE=/^\s*(#{1,6}\s|المقدمة|من المقدمة|الربط بالنص|سياق النص|السياق|الفكرة المحورية|الرسالة المركزية|المحور\s|الخاتمة|الدعوة|الصلاة|التطبيق|العنوان|النص الكتابي|هيكلية|عدّاد الكلمات)/;
function protectSegments(text,protectedTitles){
 const store=[];let s=String(text||"");
 const put=m=>{store.push(m);return "⟦"+(store.length-1)+"⟧";};
 // 1) الاقتباسات كلها محمية: آيات فاندايك لا تُمس
 s=s.replace(/«[^»]+»|“[^”]+”|"[^"\n]{10,}"/g,put);
 // 2) الشواهد محمية كما هي
 s=s.replace(/[\u0600-\u06FF][\u0600-\u06FF\s]{0,24}?\d{1,3}\s*[:：]\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?/g,m=>{
  // لا نحمي إلا ما يشبه شاهدًا: اسم قصير قبل الرقم
  return m.trim().split(/\s+/).length<=5?put(m):m;});
 // 3) عناوين معروفة (رئيسي ومحاور) محمية بالفصحى
 for(const t of protectedTitles||[]){
  const clean=String(t||"").replace(/[«»]/g,"").trim();
  if(clean.length>=3)s=s.split(clean).join(put(clean));
 }
 // 4) أسطر العناوين والأقسام محمية سطرًا كاملًا
 s=s.split("\n").map(line=>HEADING_RE.test(line)&&line.trim().length<=90?put(line):line).join("\n");
 return {text:s,store};
}
function restoreSegments(text,store){
 let out=String(text||"");
 for(let n=0;n<6&&/⟦\d+⟧/.test(out);n++)
  out=out.replace(/⟦(\d+)⟧/g,(m,i)=>store[+i]!=null?store[+i]:m);
 return out;
}
const DIALECT_PHRASES=[
 ["من أجل ذلك","كرمال هيك"],["من أجل","كرمال"],["لذلك","كرمال هيك"],["بسبب ذلك","بسبب هيك"],
 ["عندما","لما"],["حينما","لما"],["قبل أن","قبل ما"],["بعد أن","بعد ما"],["لكي","لحتى"],
 ["لا يوجد","ما في"],["ليس هناك","ما في"],["يجب أن","لازم"],["ينبغي أن","لازم"],["ينبغي","لازم"],
 ["سوف","رح"],["لقد ",""],["إنّ","إنو"],["أنّ","إنو"],["لأنّ","لأنو"],["لأن","لأنو"],
 ["الذين","اللي"],["الذي","اللي"],["التي","اللي"],["هذا","هادا"],["هذه","هاي"],["ذلك","هاداك"],["تلك","هاديك"],
 ["نحن","نحنا"],["أنتم","إنتو"],["أنتَ","إنت"],["أنتِ","إنتي"],["هم","هنن"],["هنّ","هنن"],
 ["الآن","هلأ"],["كثيرًا","كتير"],["كثيرا","كتير"],["جدًا","كتير"],["جدا","كتير"],["أيضًا","كمان"],["أيضا","كمان"],
 ["فقط","بس"],["ليس","مو"],["ليست","مو"],["ماذا","شو"],["لماذا","ليش"],["أين","وين"],["متى","إيمتى"],
 ["هنا","هون"],["هناك","هونيك"],["معًا","سوا"],["معا","سوا"],["قليلًا","شوي"],["قليلا","شوي"],
 ["دائمًا","دايمًا"],["دائما","دايمًا"],["حقًا","عن جد"],["حقا","عن جد"],["إذن","يعني"],["اذن","يعني"],
 ["أريد","بدي"],["نريد","بدنا"],["تريد","بدك"],["يريد","بدو"],["تريدون","بدكن"],
 ["يوجد","في"],["يكون","بيكون"],["تكون","بتكون"],["نكون","منكون"],["أكون","بكون"],
 ["يقول","بيقول"],["تقول","بتقول"],["نقول","منقول"],["أقول","بقول"],
 ["يعرف","بيعرف"],["نعرف","منعرف"],["أعرف","بعرف"],["يرى","بيشوف"],["نرى","منشوف"],
 ["يأتي","بيجي"],["تأتي","بتجي"],["نأتي","منجي"],["يذهب","بيروح"],["نذهب","منروح"],
 ["يفعل","بيعمل"],["نفعل","منعمل"],["يعطي","بيعطي"],["يأخذ","بياخد"],["يستطيع","بيقدر"],["نستطيع","منقدر"],
 ["يحب","بيحب"],["نحب","منحب"],["يخاف","بيخاف"],["نخاف","منخاف"],["ينتظر","بينطر"],["ننتظر","مننطر"],
 ["جميعًا","كلنا"],["جميعا","كلنا"],["كل واحد منا","كل واحد فينا"],["في حياتنا","بحياتنا"],
 ["في قلوبنا","بقلوبنا"],["في بيوتنا","ببيوتنا"],["إلى الله","لالله"],["مع الله","مع الله"],
 ["يا أحباء","يا أحبّا"],["أيها الأحباء","يا أحبّا"],["دعونا","خلّينا"],["لنصلِّ","خلّينا نصلّي"],
 ["فلن","خلّينا "],["انظروا","شوفوا"],["اسمعوا","اسمعوا"],["تأملوا","تأمّلوا"],
 ["كلمة الله","كلمة الله"],["هذا الأسبوع","هالأسبوع"],["اليوم","اليوم"]];
function dialectConvertLocal(text,protectedTitles){
 const {text:prot,store}=protectSegments(text,protectedTitles);
 let s=prot;
 for(const [a,b] of DIALECT_PHRASES){
  const re=new RegExp("(^|[^\\u0600-\\u06FF⟦])("+a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?=$|[^\\u0600-\\u06FF⟧])","g");
  s=s.replace(re,(m,p1)=>p1+b);
 }
 // لم + مضارع -> ما + مضارع (تقريب محلي حذر)
 s=s.replace(/(^|\s)لم\s+(ي|ت|ن|أ)/g,"$1ما $2");
 s=s.replace(/(^|\s)لن\s+(ي|ت|ن|أ)/g,"$1ما رح $2");
 return restoreSegments(s,store);
}
async function dialectConvert(text,opts){
 opts=opts||{};
 const titles=opts.protectedTitles||[];
 const ai=typeof window!=="undefined"?window.SERMON_AI:null;
 if(ai&&ai.aiReady&&ai.aiReady()&&!opts.localOnly){
  const {text:prot,store}=protectSegments(text,titles);
  const prompt=`حوّل جسم نص العظة التالي إلى عامية سورية مفهومة ودافئة قريبة من الناس، مع الحفاظ على المعنى والهيكلية والترتيب وعدد الفقرات تقريبًا.
قواعد صارمة لا تُخالف:
1. العناوين كلها تبقى بالفصحى كما هي تمامًا: العنوان الرئيسي وعناوين المحاور والأقسام. لا تحوّل أي عنوان إلى العامية.
2. الآيات كلها تبقى بالفصحى حرفيًا من ترجمة فاندايك العربية دون أي تغيير. كل ما بين ⟦ ⟧ محمي: أبقه كما هو حرفيًا برقمه، لا تحذفه ولا تغيّره ولا تشرحه.
3. الشواهد تبقى كما هي تمامًا.
4. حوّل جسم الشرح والتطبيق والدعوة فقط إلى عامية سورية طبيعية (شو، ليش، هلأ، كرمال، رح، بدنا، خلّينا…) دون إسفاف ودون تغيير المعنى أو إضافة أفكار جديدة أو حذف أفكار.
5. أعد النص المحوّل فقط دون مقدمة أو شرح منك.

النص:
${prot}`;
  const out=await ai.callAI([{role:"user",content:prompt}],{retries:3,
   onRetry:opts.onRetry});
  const converted=String(out||"").trim();
  const missing=store.map((_,i)=>"⟦"+i+"⟧").filter(p=>!converted.includes(p));
  if(missing.length)throw new Error("الناتج أسقط أجزاء محمية (عناوين/آيات)؛ لم أعتمده حفاظًا على النص");
  return {text:restoreSegments(converted,store),method:"ذكاء مفعّل بتعليمات صارمة: العناوين بالفصحى والآيات حرفيًا من فاندايك"};
 }
 return {text:dialectConvertLocal(text,titles),
  method:"تحويل محلي بقاموس عامية سورية (حدوده بصراحة: يبدّل الكلمات والتراكيب الشائعة ويحمي العناوين والآيات والشواهد، لكنه لا يعيد صياغة الجمل المعقدة كالذكاء؛ راجعه بصوتك)"};
}
function dialectSaved(){try{return JSON.parse(localStorage.getItem(DIALECT_KEY)||"[]");}catch(e){return[];}}
function dialectScreen(prefill,file){
 const saved=(typeof files!=="undefined"?files:[]);
 const titlesOf=f=>f?[(f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"",
  ...fileAxes(f).map(a=>a.title)]:[];
 let currentFile=file||null;
 const html=card(`<h2>🗣️ نسخة بالعامية السورية</h2>
 <p class="mut"><b>القاعدة الصارمة:</b> جسم العظة بالعامية السورية الدافئة،
 <b>العناوين كلها بالفصحى</b> (الرئيسي والمحاور والأقسام)،
 و<b>الآيات كلها بالفصحى حرفيًا من ترجمة فاندايك العربية</b> دون أي تغيير، والشواهد كما هي.
 التحويل صياغة للتبسيط والتقريب، <b>ليس نصًا كتابيًا</b> ولا يغني عن النص الأصلي.</p>
 <label>حمّل من ملف عظة محفوظ</label>
 <select id="diaFile"><option value="">— اختر ملفًا أو الصق النص أسفل —</option>
 ${saved.map((f,i)=>`<option value="${i}" ${file&&f.id===file.id?"selected":""}>${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}</select>
 <label>النص الأصلي (بالفصحى)</label>
 <textarea id="diaSrc" rows="12" placeholder="الصق العظة أو الهيكل هنا…">${E(prefill||"")}</textarea>
 <button class="primary" id="diaRun">🗣️ حوّل الجسم للعامية السورية</button>
 <button id="diaLocal">تحويل محلي دون ذكاء</button>
 <p id="diaMsg" class="mut" aria-live="polite"></p>
 <div id="diaOutBox" style="display:none">
 <label>النسخة العامية (العناوين والآيات بالفصحى)</label>
 <textarea id="diaOut" rows="14"></textarea>
 <button class="primary" id="diaCopy">نسخ النسخة العامية</button>
 <button id="diaSave">حفظ النسخة العامية</button>
 <button id="diaOrig">↩️ الرجوع للنص الأصلي</button>
 <p id="diaMethod" class="mut"></p></div>`);
 return openScr("نسخة بالعامية السورية",html,root=>{
  const src=root.querySelector("#diaSrc"),msg=root.querySelector("#diaMsg"),
   box=root.querySelector("#diaOutBox"),out=root.querySelector("#diaOut");
  root.querySelector("#diaFile").onchange=e=>{
   const f=saved[+e.target.value];if(!f)return;currentFile=f;
   src.value=typeof structureText==="function"?structureText(f):"";
   msg.textContent="حُمّل هيكل الملف؛ اضغط التحويل.";
  };
  const run=async localOnly=>{
   if(!src.value.trim()){msg.textContent="الصق نصًا أو حمّل ملف عظة أولًا.";src.focus();return;}
   msg.textContent=localOnly?"جارٍ التحويل المحلي…":"جارٍ التحويل… إن لم يكن الذكاء مفعّلًا سيتم محليًا.";
   try{
    const r=await dialectConvert(src.value,{protectedTitles:titlesOf(currentFile),localOnly,
     onRetry:info=>{msg.textContent=`الخدمة مضغوطة؛ إعادة محاولة تلقائية ${info.attempt} من ${info.total}… النص الأصلي محفوظ.`;}});
    out.value=r.text;box.style.display="";
    root.querySelector("#diaMethod").textContent="طريقة التحويل: "+r.method+
     " — راجع النسخة بصوتك قبل الوعظ؛ العناوين والآيات بقيت بالفصحى حرفيًا.";
    msg.textContent="جهزت النسخة العامية.";
    box.scrollIntoView({behavior:"smooth"});
   }catch(e){
    try{const r=await dialectConvert(src.value,{protectedTitles:titlesOf(currentFile),localOnly:true});
     out.value=r.text;box.style.display="";
     root.querySelector("#diaMethod").textContent="تعذّر التحويل بالذكاء ("+e.message+") فاستُعمل التحويل المحلي: "+r.method;
     msg.textContent="جهزت نسخة عامية محلية.";
    }catch(e2){msg.textContent="تعذّر التحويل: "+e2.message;}
   }
  };
  root.querySelector("#diaRun").onclick=()=>run(false);
  root.querySelector("#diaLocal").onclick=()=>run(true);
  root.querySelector("#diaCopy").onclick=async()=>{
   await navigator.clipboard.writeText(out.value);toastF("نُسخت النسخة العامية");};
  root.querySelector("#diaSave").onclick=()=>{
   const list=dialectSaved();
   list.unshift({id:"dia"+Date.now(),at:Date.now(),
    title:currentFile?fileTitle(currentFile):"نسخة عامية",
    ref:currentFile?`${currentFile.bookName} ${currentFile.chapter}: ${verseRange(currentFile.from,currentFile.to)}`:"",
    original:src.value,dialect:out.value});
   safeLocalSet(DIALECT_KEY,JSON.stringify(list.slice(0,30)),"نسخة العامية");
   if(currentFile){currentFile.dialectText=out.value;if(typeof saveFiles==="function")saveFiles();}
   msg.textContent="حُفظت النسخة العامية على هذا الجهاز"+(currentFile?" وفي ملف العظة":"")+".";
  };
  root.querySelector("#diaOrig").onclick=()=>{
   box.style.display="none";src.focus();
   msg.textContent="رجعت للنص الأصلي بالفصحى؛ النسخة العامية لم تُحذف من الحفظ إن كنت حفظتها.";};
 },"dialect:"+Date.now());
}

/* ================= 3) من النص إلى المنبر ================= */
function progressHtml(step){
 const labels=["اختيار المقطع","دراسة","هيكلية ثلاثية","عظة كاملة","المنبر والتوقيت"];
 return `<p>${labels.map((l,i)=>`<span class="badge${i===step?" conf":""}">${i<step?"✓ ":i===step?"● ":""}${i+1}. ${l}</span>`).join(" ")}</p>
 <div style="height:10px;background:var(--card2);border-radius:999px;overflow:hidden">
 <div style="height:100%;width:${(step+1)*20}%;background:var(--gold)"></div></div>`;
}
async function pathScreen(preset){
 preset=preset||{};
 await loadBooks();
 const session="path"+Date.now();
 const opts=books.map(b=>`<option value="${b.code}" ${b.code===(preset.code||"ROM")?"selected":""}>${E(shortName(b))}</option>`).join("");
 const html=card(`${progressHtml(0)}<h2>🧭 من النص إلى المنبر — 1) اختيار المقطع</h2>
 <p class="mut">مسار واحد موجّه: مقطع، دراسة، هيكلية ثلاثية مسجوعة، عظة كاملة، ثم المنبر والتوقيت.
 كل خطوة شاشة مستقلة وزر الرجوع يعيدك للخطوة السابقة دون حلقة.</p>
 <label>السفر</label><select id="pathBook">${opts}</select>
 <div class="row"><div><label>الإصحاح</label><input id="pathCh" type="number" min="1" value="${preset.ch||10}"></div>
 <div><label>من آية</label><input id="pathFrom" type="number" min="1" value="${preset.from||8}"></div>
 <div><label>إلى آية</label><input id="pathTo" type="number" min="1" value="${preset.to||11}"></div></div>
 <label>تركيز العظة (اختياري)</label><input id="pathFocus" value="${E(preset.focus||"")}" placeholder="مثال: الرجاء في وقت الخوف">
 <button class="primary" id="pathNext">التالي: دراسة المقطع ←</button>
 <p id="pathMsg" class="mut" aria-live="polite"></p>`);
 return openScr("من النص إلى المنبر",html,root=>{
  root.querySelector("#pathNext").onclick=async()=>{
   const sel={code:root.querySelector("#pathBook").value,
    ch:+root.querySelector("#pathCh").value,from:+root.querySelector("#pathFrom").value,
    to:+root.querySelector("#pathTo").value,focus:root.querySelector("#pathFocus").value.trim(),
    occasion:"عظة أحد عادية"};
   const msg=root.querySelector("#pathMsg");
   try{
    const b=await loadBook(sel.code);const nv=(b[sel.ch-1]||[]).length;
    if(!nv||sel.from<1||sel.to<sel.from||sel.to>nv){
     msg.textContent=`تنبيه: إصحاح ${sel.ch} فيه ${nv} آية؛ صحّح أرقام الآيات.`;return;}
   }catch(e){msg.textContent="تعذّر جلب النص؛ تحقق من الاتصال أو التحميل دون إنترنت.";return;}
   pathStudy(session,sel);
  };
 },session+":1");
}
async function pathStudy(session,sel){
 const b=bookByCode(sel.code),name=b?shortName(b):sel.code;
 const vs=await versesOf(sel.code,sel.ch,sel.from,sel.to);
 const ref=`${name} ${sel.ch}: ${verseRange(sel.from,sel.to)}`;
 const info=(typeof BOOK_INFO!=="undefined"&&BOOK_INFO[sel.code])||[];
 const cand={book:sel.code,chapter:sel.ch,from:sel.from,to:sel.to,axes:[],ref};
 const hits=memoryCheckPure(cand,typeof files!=="undefined"?files:[],[]);
 const bank=bankItems().filter(x=>x.kind==="مقدمة");
 const intro=bank.map(x=>({x,score:(sel.focus?normF(sel.focus).split(/\s+/):[])
   .filter(w=>w.length>2&&normF(x.topic+" "+(x.keywords||"")).includes(w)).length}))
  .sort((a,b2)=>b2.score-a.score)[0];
 const html=card(`${progressHtml(1)}<h2>📖 دراسة المقطع — ${E(ref)}</h2>
 ${vs.map((v,i)=>`<p class="verse"><b>${sel.from+i}</b> ${E(v)}</p>`).join("")}
 <p class="mut">(${E(ref)}) — حرفيًا من ترجمة فاندايك العربية.</p>
 ${info.length?`<h3>سياق السفر</h3><p>الكاتب: ${E(info[0]||"")} · المخاطَبون: ${E(info[1]||"")}<br>
 الموضوع العام: ${E(info[2]||"")} · المسرح: ${E(info[3]||"")}</p>`:""}
 ${hits.length?`<h3>🧠 ذاكرة الخادم تنبّهك</h3>`+hits.map(h=>
   `<div class="warn"><b>${E(h.type)}:</b> ${E(h.detail)}</div>`).join("")+
   `<p><b>زاوية جديدة مقترحة:</b> ${E(newAngles(cand)[0])}</p>`
  :'<div class="okbox">🧠 ذاكرة الخادم: لا تكرار ظاهر لهذا النص في عظاتك المحفوظة.</div>'}
 ${intro&&intro.x?`<h3>مقدمة سورية مقترحة من البنك (${E(intro.x.topic)})</h3><p>${E(intro.x.text)}</p>`:""}
 <button class="primary" id="pathNext2">التالي: الهيكلية الثلاثية المسجوعة ←</button>
 <button id="pathDeep">دراسة معمقة للمقطع</button>`);
 return openScr("دراسة المقطع",html,root=>{
  root.querySelector("#pathNext2").onclick=()=>pathStructure(session,sel);
  root.querySelector("#pathDeep").onclick=()=>{
   state.passage={code:sel.code,ch:sel.ch,from:sel.from,to:sel.to};
   state.view="passageStudy";render();window.scrollTo(0,0);};
 },session+":2");
}
async function pathStructure(session,sel){
 const f=await generateLocal(sel);
 const ref=`${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)}`;
 const html=card(`${progressHtml(2)}<h2>🏛️ الهيكلية الثلاثية المسجوعة — ${E(ref)}</h2>
 <p class="title-big">${E((f.titles[0]||"").replace(/[«»]/g,""))}</p>
 <p><b>المقدمة:</b> ${E(f.intros[0]||"")}</p>
 <p><b>الربط بالنص:</b> ${E(f.central||"")}</p>
 ${f.axes.map((a,i)=>`<h3 class="axis-title">المحور ${i+1}: ${E(a.title)} (${E(a.ref)})</h3>
 <p>${E(a.body)}</p><p><b>التطبيق:</b> ${E(a.app)}</p>`).join("")}
 <p><b>الخاتمة والدعوة:</b> ${E(f.conclusion||"")}</p>
 <button class="primary" id="pathSave">حفظ ملف العظة والمتابعة للعظة الكاملة ←</button>
 <button id="pathBalance">⚖️ افحص الهيكل بميزان النص</button>
 <button id="pathDialect">🗣️ نسخة بالعامية السورية</button>
 <p id="pathMsg" class="mut" aria-live="polite"></p>`);
 return openScr("الهيكلية الثلاثية",html,root=>{
  root.querySelector("#pathSave").onclick=()=>{
   if(!files.some(x=>x.id===f.id)){files.unshift(f);saveFiles();}
   pathFull(session,f);};
  root.querySelector("#pathBalance").onclick=async()=>{
   const vs=await versesOf(sel.code,sel.ch,sel.from,sel.to);
   balanceScreen(typeof structureText==="function"?structureText(f):"",vs);};
  root.querySelector("#pathDialect").onclick=()=>
   dialectScreen(typeof structureText==="function"?structureText(f):"",f);
 },session+":3");
}
function pathFull(session,f){
 const html=card(`${progressHtml(3)}<h2>✍️ العظة الكاملة 3000–3500 كلمة</h2>
 <p><b>${E(fileTitle(f))}</b> — ${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)}</p>
 <p class="mut">افتح شاشة العظة الكاملة لكتابتها بعدّاد كلمات وحفظ مسودة واستئناف وإعادة محاولة تلقائية عند ضغط الخدمة،
 ثم ارجع هنا بزر الرجوع لتكمل إلى المنبر. دون مفتاح ذكاء ستجد الهيكل الموسع المحلي موسومًا بصدق أنه ليس عظة مكتملة.</p>
 <button class="primary" id="pathFullBtn">اكتب عظة كاملة وفق النص (3000–3500 كلمة)</button>
 <button id="pathNext4">التالي: المنبر والتوقيت ←</button>`);
 return openScr("العظة الكاملة",html,root=>{
  root.querySelector("#pathFullBtn").onclick=()=>{
   if(typeof window.openFullSermon==="function")window.openFullSermon(f);};
  root.querySelector("#pathNext4").onclick=()=>pathPulpit(session,f);
 },session+":4");
}
function pathPulpit(session,f){
 const e=(window.__v8&&window.__v8.editedOf)?window.__v8.editedOf(f):null;
 const axes=e?e.axes:fileAxes(f);
 const total=e&&window.__v8?window.__v8.structureWords(f).total:0;
 const mins=total?Math.max(1,Math.round(total/110*10)/10):30;
 const per=Math.max(3,Math.round((mins-10)/3));
 const sections=[
  {t:"المقدمة وقراءة النص",m:6,body:(e?e.intro:"")},
  ...axes.map((a,i)=>({t:`المحور ${i+1}: ${a.title} (${a.ref})`,m:per,body:a.body+"\nالتطبيق: "+a.app})),
  {t:"الخاتمة والدعوة والصلاة",m:6,body:(e?e.conclusion+"\n"+e.prayer:"")}];
 const html=card(`${progressHtml(4)}<h2>🎤 المنبر والتوقيت</h2>
 <p class="title-big">${E(e?e.title:fileTitle(f))}</p>
 <p style="text-align:center" class="mut">${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — فاندايك
 ${total?`· الهيكل ${total} كلمة · إلقاء تقديري نحو ${mins} دقيقة (110 كلمات/دقيقة)`:""}</p>
 <h3>خطة التوقيت</h3>
 ${sections.map(s=>`<p><b>${E(s.t)}:</b> نحو ${s.m} دقائق</p>`).join("")}
 <button class="primary" id="pathPulpitBtn">🎤 افتح وضع المنبر بخط كبير ومؤقّت</button>
 <button id="pathFile">افتح ملف العظة كاملًا</button>
 <button id="pathBalance2">⚖️ ميزان النص قبل المنبر</button>
 <button id="pathDialect2">🗣️ نسخة بالعامية السورية</button>
 <p class="mut">بارك الرب خدمتك. راجع الشواهد بميزان النص، وصلِّ بالنص قبل أن تعظ به.</p>`);
 return openScr("المنبر والتوقيت",html,root=>{
  root.querySelector("#pathPulpitBtn").onclick=()=>pulpitOverlay(f,sections);
  root.querySelector("#pathFile").onclick=()=>{
   state.fileId=f.id;state.tab="structure";state.view="file";render();window.scrollTo(0,0);};
  root.querySelector("#pathBalance2").onclick=async()=>{
   const vs=await versesOf(f.book,f.chapter,f.from,f.to);
   balanceScreen(typeof structureText==="function"?structureText(f):"",vs);};
  root.querySelector("#pathDialect2").onclick=()=>
   dialectScreen(typeof structureText==="function"?structureText(f):"",f);
 },session+":5");
}
function pulpitOverlay(f,sections){
 let idx=0,sec=0;
 const div=document.createElement("div");div.id="pulpit";
 div.innerHTML=`<div id="pulpitBody"></div>
 <div id="pulpitBar"><button id="pPrev2">→ السابق</button>
 <span class="gold" id="pTime2">00:00</span><span class="mut" id="pPos2"></span>
 <button id="pNext2">التالي ←</button><button id="pClose2">✕ إغلاق</button></div>`;
 document.body.appendChild(div);
 const show=()=>{const s=sections[idx];
  div.querySelector("#pulpitBody").innerHTML=
   `<h2>${E(s.t)}</h2><p class="mut">التوقيت المقترح: نحو ${s.m} دقائق</p>`+
   String(s.body||"").split("\n").map(p=>`<p>${E(p)}</p>`).join("");
  div.querySelector("#pPos2").textContent=(idx+1)+" / "+sections.length;div.scrollTop=0;};
 show();
 const timer=setInterval(()=>{sec++;
  const el=div.querySelector("#pTime2");if(el)el.textContent=
   String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");},1000);
 div.querySelector("#pClose2").onclick=()=>{clearInterval(timer);div.remove();};
 div.querySelector("#pNext2").onclick=()=>{if(idx<sections.length-1){idx++;show();}};
 div.querySelector("#pPrev2").onclick=()=>{if(idx>0){idx--;show();}};
}


/* ================= 8) نبض المنبر ================= */
function pulpitPulse(text,axes){
 const words=countW(text);
 const minutes=Math.max(1,Math.round(words/110*10)/10);
 const axisInfo=(axes||[]).map((a,i)=>{
  const w=countW((a.title||"")+" "+(a.body||"")+" "+(a.app||""));
  return {i:i+1,title:a.title||("المحور "+(i+1)),words:w,
   minutes:Math.max(0.5,Math.round(w/110*10)/10)};});
 const avg=axisInfo.length?axisInfo.reduce((n,a)=>n+a.words,0)/axisInfo.length:0;
 const warnings=[];
 axisInfo.forEach(a=>{
  if(avg&&a.words>avg*1.5)warnings.push(`المحور ${a.i} «${a.title}» أطول من إخوته بوضوح (${a.words} كلمة مقابل متوسط ${Math.round(avg)}؛ نحو ${a.minutes} دقائق). اختصر شرحه أو انقل مثالًا لمحور أقصر.`);
  if(avg&&a.words<avg*0.5)warnings.push(`المحور ${a.i} «${a.title}» أقصر بكثير من إخوته (${a.words} كلمة مقابل متوسط ${Math.round(avg)}). وسّعه من آياته أو تطبيقه.`);
 });
 if(words>0&&words<1200)warnings.push(`النص ${words} كلمة (نحو ${minutes} دقيقة)؛ أقصر من عظة أحد كاملة عادة.`);
 if(words>3800)warnings.push(`النص ${words} كلمة (نحو ${minutes} دقيقة)؛ أطول من نطاق 3000–3500، راجع التوقيت مع خدمتك.`);
 const sentences=String(text||"").split(/(?<=[.!؟?])\s+/).map(x=>x.trim()).filter(x=>countW(x)>=4);
 const keySentences=sentences.filter(x=>/[؟?]/.test(x)||/الله|يسوع|المسيح|الروح القدس/.test(x))
  .sort((a,b)=>countW(a)-countW(b)).slice(0,6);
 const pauses=[];
 sentences.forEach((x,i)=>{
  if(/[؟?]/.test(x))pauses.push({after:x.slice(0,90),kind:"وقفة سؤال: اترك صمتًا قصيرًا بعد السؤال ليفكر السامع"});
 });
 extractQuotes(text).forEach(q=>pauses.push({after:q.text.slice(0,90),
  kind:"وقفة بعد الآية: صمت وتنفس قبل الشرح، فالكلمة تُسمَع أولًا"}));
 const breathEvery=120;
 const breaths=Math.floor(words/breathEvery);
 return {words,minutes,axisInfo,warnings,keySentences,pauses:pauses.slice(0,10),
  breaths,breathEvery,
  plan:axisInfo.map(a=>`المحور ${a.i} «${a.title}»: نحو ${a.minutes} دقائق (${a.words} كلمة)`),
  delivery:[
   "ابدأ بصوت قريب هادئ، ولا ترفع صوتك إلا عند الجملة المفتاحية.",
   "تنفس بعمق عند نهاية كل فقرة، ونحو كل "+breathEvery+" كلمة خذ وقفة تنفس قصيرة.",
   "شدّد على الجمل المفتاحية أدناه بتكرار هادئ أو وقفة قبلها وبعدها، لا بالصراخ.",
   "بطّئ في الخاتمة والدعوة، واترك صمتًا قبل الصلاة."]};
}
function pulseScreen(prefill,file){
 const saved=(typeof files!=="undefined"?files:[]);
 const html=card(`<h2>💓 نبض المنبر</h2>
 <p class="mut">تقدير محلي لزمن الإلقاء (نحو 110 كلمات بالدقيقة) وتوزيع الوقفات والتنفس
 والتشديد على الجمل المفتاحية، وتنبيه إن محور أطول من إخوته. من نص عظتك أو هيكلك فقط.</p>
 <label>حمّل من ملف عظة محفوظ</label>
 <select id="pulseFile"><option value="">— اختر ملفًا أو الصق النص أسفل —</option>
 ${saved.map((f,i)=>`<option value="${i}" ${file&&f.id===file.id?"selected":""}>${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}</select>
 <label>نص العظة أو الهيكل</label>
 <textarea id="pulseText" rows="12">${E(prefill||"")}</textarea>
 <button class="primary" id="pulseRun">💓 احسب نبض المنبر</button>
 <div id="pulseOut"></div>`);
 return openScr("نبض المنبر",html,root=>{
  let cur=file||null;
  const ta=root.querySelector("#pulseText"),out=root.querySelector("#pulseOut");
  root.querySelector("#pulseFile").onchange=e=>{
   const f=saved[+e.target.value];if(!f)return;cur=f;
   ta.value=typeof structureText==="function"?structureText(f):"";};
  root.querySelector("#pulseRun").onclick=()=>{
   if(!ta.value.trim()){out.innerHTML='<p class="mut">الصق نصًا أو حمّل ملف عظة أولًا.</p>';return;}
   const p=pulpitPulse(ta.value,cur?fileAxes(cur):[]);
   out.innerHTML=`<h3>الزمن التقديري: نحو ${p.minutes} دقيقة (${p.words} كلمة)</h3>
   ${p.plan.length?`<h3>توزيع المحاور</h3>${p.plan.map(x=>`<p>• ${E(x)}</p>`).join("")}`:""}
   ${p.warnings.length?`<h3>تنبيهات التوازن</h3>${p.warnings.map(w=>`<div class="warn">${E(w)}</div>`).join("")}`
    :'<div class="okbox">المحاور متوازنة تقريبًا، ولا تنبيه طول.</div>'}
   <h3>جمل مفتاحية للتشديد</h3>${p.keySentences.map(x=>`<p>⭐ ${E(x)}</p>`).join("")||'<p class="mut">لا جمل مفتاحية واضحة.</p>'}
   <h3>وقفات وتنفس</h3><p>نحو ${p.breaths} وقفة تنفس (كل ${p.breathEvery} كلمة تقريبًا).</p>
   ${p.pauses.map(x=>`<p>⏸️ بعد «${E(x.after)}…» — ${E(x.kind)}</p>`).join("")}
   <h3>إرشادات إلقاء</h3>${p.delivery.map(x=>`<p>• ${E(x)}</p>`).join("")}`;
  };
 },"pulse:"+Date.now());
}

/* ================= 9) نسخة للسامع ================= */
function listenerSheetText(f,verses){
 const e=(typeof window!=="undefined"&&window.__v8&&window.__v8.editedOf)?window.__v8.editedOf(f):null;
 const title=e?e.title:fileTitle(f);
 const axes=e?e.axes:fileAxes(f);
 const ref=`${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)}`;
 const questions=[
  `ما الجملة التي لمست قلبك أكثر من نص ${ref}؟ ولماذا؟`,
  ...axes.map((a,i)=>`في المحور ${i+1} «${a.title}»: ما الخطوة العملية التي ستأخذها هذا الأسبوع؟`),
  "مع من ستشارك ما سمعته اليوم، ومتى؟",
  "ما الذي ستضعه في صلاتك هذا الأسبوع استجابة لهذه الكلمة؟"];
 const lines=[title,`${ref} — ترجمة فاندايك العربية`,"",
  "النص الكتابي:",
  ...(verses||[]).map((v,i)=>`${f.from+i} ${v}`),
  `(${ref})`,"",
  "محاور العظة:",
  ...axes.map((a,i)=>`${i+1}. ${a.title} (${a.ref})\n   التطبيق: ${a.app||""}`),"",
  "أسئلة للمناقشة والتأمل:",
  ...questions.map((q,i)=>`${i+1}. ${q}`),"",
  verses&&verses.length?`آية للحفظ: «${verses[0]}» (${f.bookName} ${f.chapter}: ${f.from})`:"",
  "",
  e&&e.prayer?("صلاة: "+e.prayer):"صلاة: يا رب، ثبّت كلمتك في قلوبنا واجعلنا عاملين بها. باسم يسوع، آمين.",
  "","— ورقة متابعة من مساعد بناء العظات · Gado · S.R.S"];
 return {title,ref,questions,text:lines.join("\n")};
}
async function listenerScreen(file){
 const saved=(typeof files!=="undefined"?files:[]);
 const f=file||saved[0];
 if(!f){openScr("نسخة للسامع",card("<p>جهّز ملف عظة أولًا ثم عد إلى هنا.</p>"),null,"listener:"+Date.now());return;}
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 const sheet=listenerSheetText(f,vs);
 const html=card(`<h2>📄 نسخة للسامع — ورقة متابعة للكنيسة</h2>
 <p class="mut">من نفس عظتك: النص والعناوين بالفصحى، والآيات حرفيًا من فاندايك،
 وأسئلة مناقشة وآية للحفظ. جاهزة للطباعة والنسخ والإرسال، دون شواهد مختلقة.</p>
 <textarea id="lisText" rows="20">${E(sheet.text)}</textarea>
 <button class="primary" id="lisPrint">🖨️ طباعة ورقة المتابعة</button>
 <button id="lisCopy">نسخ</button>
 <button id="lisShare">إرسال / مشاركة</button>
 <p id="lisMsg" class="mut" aria-live="polite"></p>`);
 return openScr("نسخة للسامع",html,root=>{
  const ta=root.querySelector("#lisText"),msg=root.querySelector("#lisMsg");
  root.querySelector("#lisCopy").onclick=async()=>{
   await navigator.clipboard.writeText(ta.value);toastF("نُسخت ورقة المتابعة");};
  root.querySelector("#lisShare").onclick=async()=>{
   if(navigator.share)await navigator.share({title:sheet.title,text:ta.value});
   else{await navigator.clipboard.writeText(ta.value);msg.textContent="نُسخت الورقة؛ الصقها في أي تطبيق مراسلة.";}};
  root.querySelector("#lisPrint").onclick=()=>{
   const w=window.open("","_blank");
   if(!w){msg.textContent="اسمح بالنوافذ المنبثقة للطباعة، أو انسخ الورقة.";return;}
   w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
   <title>${E(sheet.title)}</title><style>body{font-family:Tahoma,Arial,sans-serif;
   font-size:17px;line-height:1.9;margin:32px;color:#111}h1{text-align:center;color:#b42318}
   pre{white-space:pre-wrap;font:inherit}</style></head><body>
   <pre>${E(ta.value)}</pre>
   <script>window.onload=function(){window.print();}<\/script></body></html>`);
   w.document.close();};
 },"listener:"+f.id+":"+Date.now());
}

/* ================= 10) وضع خلوة ================= */
function retreatItemFor(date,plan){
 const d=new Date(date||Date.now());
 const start=new Date(d.getFullYear(),0,0);
 const day=Math.floor((d-start)/86400000);
 const p=plan||(typeof ANNUAL_PLAN!=="undefined"?ANNUAL_PLAN:[]);
 if(!p.length)return {day,item:null};
 return {day,item:p[day%p.length]};
}
async function retreatScreen(){
 await loadBooks();
 const {day,item}=retreatItemFor();
 if(!item){openScr("وضع خلوة",card("<p>لا بيانات خطة متاحة.</p>"),null,"retreat:"+Date.now());return;}
 const b=bookByCode(item.code),name=b?shortName(b):item.code;
 const vs=await versesOf(item.code,item.ch,item.from,item.to);
 const ref=`${name} ${item.ch}: ${verseRange(item.from,item.to)}`;
 const html=`<div class="card" style="text-align:center;padding:28px 20px">
 <span class="badge">Gado · S.R.S</span>
 <h2>🕊️ وضع خلوة</h2>
 <p class="mut">${E(new Date().toLocaleDateString("ar"))} — نص اليوم بهدوء، بلا استعجال.</p>
 <p class="verse" style="font-size:24px">«سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي»</p>
 <p class="mut">المزمور 119: 105 — فاندايك</p></div>
 ${card(`<h3>نص اليوم: ${E(ref)} — ${E(item.theme||item.occasion||"")}</h3>
 ${vs.map((v,i)=>`<p class="verse"><b>${item.from+i}</b> ${E(v)}</p>`).join("")}
 <p class="mut">(${E(ref)}) — الآيات حرفيًا من ترجمة فاندايك العربية.</p>
 <h3>تأمل قصير</h3>
 <p>اقرأ النص مرة ثانية ببطء، وتوقف عند كلمة واحدة تلمس قلبك اليوم.
 موضوع هذا النص «${E(item.theme||"")}»: اسأل نفسك أين ترى هذا الحق في يومك،
 وما الذي يدعوك الله أن تصدّقه أو تطيعه أو تسلّمه له الآن.
 مرجعيتنا: الكتاب المقدس وحده في فهمه وتطبيقه؛
 والتأمل هنا دعوة للسماع والطاعة، لا بديل عن دراسة النص في سياقه.</p>
 <h3>أسئلة هدوء</h3>
 <p>• ما الذي أعلنه الله عن نفسه في هذا النص؟</p>
 <p>• ما الذي أشكره عليه اليوم تحديدًا؟</p>
 <p>• ما خطوة الطاعة الصغيرة التي سآخذها قبل نهاية اليوم؟</p>
 <h3>صلاة</h3>
 <p>يا رب، كلمتك سراج لرجلي ونور لسبيلي. افتح قلبي لنص اليوم (${E(ref)})،
 وثبّت حقّه فيّ، وعلّمني أن أطيع ما سمعته بمحبة وفرح. بارك بيتي وكنيستي،
 واحفظني في سلامك. باسم يسوع، آمين.</p>
 <button class="primary" id="retSermon">جهّز عظة من نص اليوم</button>
 <button id="retPath">ابدأ مسار «من النص إلى المنبر» بهذا النص</button>`)}`;
 return openScr("وضع خلوة",html,root=>{
  root.querySelector("#retSermon").onclick=async()=>{
   const f=await generateFile({code:item.code,ch:item.ch,from:item.from,to:item.to,
    occasion:"خلوة شخصية",focus:item.theme||""});
   files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();};
  root.querySelector("#retPath").onclick=()=>pathScreen({code:item.code,ch:item.ch,
   from:item.from,to:item.to,focus:item.theme||""});
 },"retreat:"+Date.now());
}


/* ================= تحديث 13: خريطة الكنيسة ================= */
const BOOK_GROUPS=[
 ["أسفار موسى",0,4],["الأسفار التاريخية",5,16],["الشعر والحكمة",17,21],
 ["الأنبياء الكبار",22,26],["الأنبياء الصغار",27,38],["الأناجيل",39,42],
 ["أعمال الرسل",43,43],["رسائل بولس",44,56],["الرسائل العامة",57,64],["الرؤيا",65,65]];
const CHURCH_TOPICS=[
 ["إيمان",["ايمان","ثقه","تصديق","يقين"]],["رجاء",["رجاء","امل","انتظار","قيامه"]],
 ["سلام",["سلام","طمأنينه","راحه","هدوء"]],["محبة",["محبه","حب","رحمه","عطاء"]],
 ["توبة",["توبه","رجوع","اعتراف","ندم"]],["صلاة",["صلاه","دعاء","تضرع","شفاعه"]],
 ["غفران",["غفران","مسامحه","صفح"]],["خوف وقلق",["خوف","قلق","هم","اضطراب"]],
 ["حزن وتعزية",["حزن","تعزيه","الم","وجع","دموع"]],["شكر",["شكر","امتنان","حمد"]],
 ["عائلة",["عائله","بيت","اولاد","زواج","تربيه"]],["خدمة وقيادة",["خدمه","قياده","رعايه","امانه"]],
 ["عمل ورزق",["عمل","رزق","مال","فقر","غنى"]],["خلاص ونعمة",["خلاص","نعمه","فداء","صليب"]],
 ["روح قدس وثمر",["روح قدس","ثمر الروح","قداسه","سلوك"]],["كنيسة وشركة",["كنيسه","شركه","جماعه","وحده"]]];
function entryDate(x){
 const raw=x&&(x.at||x.createdAt||x.updatedAt||x.date);
 if(raw){const d=new Date(raw);if(!isNaN(d))return d.getTime();}
 const m=String((x&&x.id)||"").match(/(\d{12,})/);
 if(m){const n=+m[1];if(n>946684800000&&n<4102444800000)return n;}
 return null;
}
function classifyChurchTopics(text){
 const n=normF(text);
 return CHURCH_TOPICS.filter(([,keys])=>keys.some(k=>n.includes(normF(k)))).map(([t])=>t);
}
function churchEntries(allFiles,fullList,bookList){
 const byCode={};(bookList||[]).forEach((b,i)=>byCode[b.code]={...b,index:i,
  name:typeof shortName==="function"?shortName(b):stripDia(b.name)});
 const entries=[],fileIds=new Set();
 for(const f of allFiles||[]){
  if(!f||!byCode[f.book])continue;fileIds.add(f.id);
  const text=[fileTitle(f),f.focus,f.occasion,f.central,
   ...fileAxes(f).map(a=>a.title+" "+a.body+" "+a.app)].join(" ");
  entries.push({source:"ملف عظة",id:f.id,code:f.book,bookName:f.bookName||byCode[f.book].name,
   chapter:+f.chapter,from:+f.from,to:+f.to,title:fileTitle(f),focus:f.focus||"",
   occasion:f.occasion||"",date:entryDate(f),topics:classifyChurchTopics(text),
   ref:`${f.bookName||byCode[f.book].name} ${f.chapter}: ${verseRange(f.from,f.to)}`});
 }
 for(const x of fullList||[]){
  if(!x||(x.fileId&&fileIds.has(x.fileId)))continue;
  let code=x.code||x.book;
  if(!code&&x.ref){const hit=Object.values(byCode).find(b=>normF(x.ref).startsWith(normF(b.name)));
   if(hit)code=hit.code;}
  if(!code||!byCode[code])continue;
  const m=String(x.ref||"").match(/(\d{1,3})\s*[:：]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/);
  entries.push({source:"عظة كاملة",id:x.id,code,bookName:byCode[code].name,
   chapter:m?+m[1]:1,from:m?+m[2]:1,to:m&&m[3]?+m[3]:(m?+m[2]:1),
   title:x.title||"",focus:x.focus||"",occasion:x.occasion||"",date:entryDate(x),
   topics:classifyChurchTopics((x.title||"")+" "+(x.focus||"")+" "+String(x.text||"").slice(0,4000)),
   ref:x.ref||`${byCode[code].name} ${m?m[1]:1}: ${m?verseRange(m[2],m[3]||m[2]):1}`});
 }
 return entries.sort((a,b)=>(b.date||0)-(a.date||0));
}
function churchMapPure(allFiles,fullList,bookList,plan,opts){
 opts=opts||{};const now=opts.now||Date.now(),period=opts.period||"all";
 const all=churchEntries(allFiles,fullList,bookList);
 let entries=all,unknownDate=0;
 if(period!=="all"){
  const from=period==="year"?new Date(new Date(now).getFullYear(),0,1).getTime():now-365*86400000;
  entries=all.filter(e=>{if(!e.date){unknownDate++;return false;}return e.date>=from&&e.date<=now;});
 }
 const stats=(bookList||[]).map((b,i)=>({code:b.code,index:i,
  name:typeof shortName==="function"?shortName(b):stripDia(b.name),chapters:b.chapters,
  testament:i<39?"العهد القديم":"العهد الجديد",count:0,chaptersPreached:new Set(),lastDate:null,entries:[]}));
 const byCode={};stats.forEach(s=>byCode[s.code]=s);
 entries.forEach(e=>{const s=byCode[e.code];if(!s)return;s.count++;s.entries.push(e);
  if(e.chapter)s.chaptersPreached.add(e.chapter);
  if(e.date&&(!s.lastDate||e.date>s.lastDate))s.lastDate=e.date;});
 stats.forEach(s=>{s.chaptersCount=s.chaptersPreached.size;delete s.chaptersPreached;});
 const untouched=stats.filter(s=>!s.count);
 const ot=entries.filter(e=>byCode[e.code]&&byCode[e.code].index<39).length;
 const nt=entries.length-ot;
 const groups=BOOK_GROUPS.map(([name,a,b])=>{const gs=stats.slice(a,b+1);
  return {name,books:gs.length,touched:gs.filter(s=>s.count).length,
   sermons:gs.reduce((n,s)=>n+s.count,0)};});
 const topics=CHURCH_TOPICS.map(([name])=>({name,
  count:entries.filter(e=>e.topics.includes(name)).length}))
  .sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name,"ar"));
 const passageMap={};
 entries.forEach(e=>{const k=`${e.code}|${e.chapter}|${e.from}|${e.to}`;
  passageMap[k]=passageMap[k]||{ref:e.ref,count:0,titles:[]};
  passageMap[k].count++;if(e.title)passageMap[k].titles.push(e.title);});
 const repeated=Object.values(passageMap).filter(x=>x.count>1).sort((a,b)=>b.count-a.count);
 const topicGap=new Set(topics.filter(t=>!t.count).map(t=>t.name));
 const planItems=(plan||[]).filter(p=>byCode[p.code]).map(p=>{
  const s=byCode[p.code],pTopics=classifyChurchTopics((p.theme||"")+" "+(p.occasion||""));
  let score=(s.count===0?100:Math.max(0,40-s.count*10));
  if(pTopics.some(t=>topicGap.has(t)))score+=25;
  if(entries.length&&ot/entries.length<0.35&&s.index<39)score+=15;
  if(entries.length&&nt/entries.length<0.35&&s.index>=39)score+=15;
  return {...p,bookName:s.name,bookCount:s.count,topics:pTopics,score,
   ref:`${s.name} ${p.ch}: ${verseRange(p.from,p.to)}`,
   reason:s.count===0?`سفر ${s.name} لم يُلمس بعد في عظاتك المحفوظة`:
    `سفر ${s.name} وُعظ منه ${s.count} مرة فقط`,
   structure:["مقدمة دافئة من حياة الناس","ربط المقدمة بالنص ودخوله بسلاسة",
    "سياق النص إن لزم باختصار","ثلاثة محاور مسجوعة من النص نفسه","خاتمة ودعوة وصلاة"]};
 }).sort((a,b)=>b.score-a.score||a.week-b.week);
 const suggestions=[];const seenBooks=new Set();
 for(const s of planItems){if(seenBooks.has(s.code))continue;seenBooks.add(s.code);
  suggestions.push(s);if(suggestions.length>=6)break;}
 return {period,entries,total:entries.length,allTotal:all.length,unknownDate,
  touchedBooks:stats.filter(s=>s.count).length,untouched,stats,groups,topics,
  topicGaps:topics.filter(t=>!t.count),testaments:{ot,nt,
   otPct:entries.length?Math.round(ot*100/entries.length):0,
   ntPct:entries.length?Math.round(nt*100/entries.length):0},
  repeated,suggestions,
  balanceNote:!entries.length?"لا عظات محفوظة بعد لبناء خريطة صادقة.":
   ot===0?"كل عظاتك المحفوظة من العهد الجديد؛ جرّب نصًا من العهد القديم يمهّد للمسيح.":
   nt===0?"كل عظاتك المحفوظة من العهد القديم؛ اربط الغذاء بنص من العهد الجديد.":
   Math.min(ot,nt)/entries.length<0.25?"أحد العهدين أقل حضورًا بوضوح؛ الاقتراحات تراعي سد هذه الفجوة.":
   "حضور العهدين متقارب نسبيًا في عظاتك المحفوظة."};
}
function barHtml(label,value,max,suffix){
 const pct=max?Math.max(2,Math.round(value*100/max)):0;
 return `<p><b>${E(label)}:</b> ${value}${suffix||""}</p>
 <div style="height:12px;background:var(--card2);border-radius:999px;overflow:hidden;margin:4px 0 10px">
 <div style="height:100%;width:${pct}%;background:var(--gold)"></div></div>`;
}
function churchSuggestionsHtml(map){
 return `<h2>اقتراحات سد الفجوات</h2>
 <p class="mut">النصوص من خطة التطبيق السنوية الموجودة أصلًا، لا شواهد مختلقة.
 الهيكلية بهوية صاحب التطبيق، وزر البدء يفتح مسار «من النص إلى المنبر» ليولّد المحاور من النص نفسه.</p>
 ${map.suggestions.map((s,i)=>card(`<h3>${E(s.ref)} — ${E(s.theme||s.occasion||"")}</h3>
 <p>${E(s.reason)}${s.topics.length?` · مواضيع قريبة: ${E(s.topics.join("، "))}`:""}</p>
 <p><b>هيكلية البدء:</b> ${s.structure.map(E).join(" ← ")}</p>
 <button class="primary" data-church-suggest="${i}">ابدأ من النص إلى المنبر بهذا النص</button>`)).join("")||
 "<p>لا اقتراحات متاحة.</p>"}`;
}
function wireChurchSuggestions(root,map){
 root.querySelectorAll("[data-church-suggest]").forEach(b=>b.onclick=()=>{
  const s=map.suggestions[+b.dataset.churchSuggest];
  pathScreen({code:s.code,ch:s.ch,from:s.from,to:s.to,focus:s.theme||""});});
}
function churchBodyHtml(map){
 const maxTopic=Math.max(1,...map.topics.map(t=>t.count));
 return `<p><span class="badge">عظات محسوبة: ${map.total}</span>
 <span class="badge conf">أسفار مُلمست: ${map.touchedBooks}/66</span>
 <span class="badge">أسفار لم تُلمس: ${map.untouched.length}</span></p>
 ${map.period!=="all"&&map.unknownDate?`<p class="mut">استُبعدت ${map.unknownDate} عظة بلا تاريخ معروف من هذا النطاق الزمني، حتى لا نخمّن تاريخها.</p>`:""}
 <h3>توازن العهدين</h3>
 ${barHtml("العهد القديم",map.testaments.ot,Math.max(1,map.total),` عظة (${map.testaments.otPct}٪)`)}
 ${barHtml("العهد الجديد",map.testaments.nt,Math.max(1,map.total),` عظة (${map.testaments.ntPct}٪)`)}
 <div class="okbox">${E(map.balanceNote)}</div>
 <h3>مجموعات الأسفار</h3>
 ${map.groups.map(g=>barHtml(g.name,g.touched,g.books,`/${g.books} سفرًا · ${g.sermons} عظة`)).join("")}
 <h3>أكثر الأسفار حضورًا</h3>
 ${map.stats.filter(s=>s.count).sort((a,b)=>b.count-a.count).slice(0,8)
  .map(s=>`<p>• <b>${E(s.name)}</b>: ${s.count} عظة من ${s.chaptersCount} إصحاحًا</p>`).join("")||
  '<p class="mut">لا عظات محفوظة بعد.</p>'}
 <h3>المواضيع</h3>
 ${map.topics.slice(0,8).map(t=>barHtml(t.name,t.count,maxTopic," عظة")).join("")}
 ${map.repeated.length?`<h3>نصوص مكررة</h3>${map.repeated.map(r=>
  `<div class="warn"><b>${E(r.ref)}</b> وُعظ ${r.count} مرات${r.titles.length?`: ${E(r.titles.join("؛ "))}`:""}</div>`).join("")}`:""}
 <div class="screen-menu">
 <button class="filebtn" data-church-sub="untouched">الأسفار التي لم تُلمس بعد (${map.untouched.length})</button>
 <button class="filebtn" data-church-sub="topics">المواضيع والتوازن والفجوات</button>
 <button class="filebtn" data-church-sub="suggest">اقتراحات نصوص لسد الفجوات</button>
 <button class="filebtn" data-church-sub="register">سجل النصوص الموعظة</button>
 </div>`;
}
async function churchMapScreen(){
 await loadBooks();
 const allFiles=typeof files!=="undefined"?files:[];
 let full=[];try{full=JSON.parse(localStorage.getItem("sermon-full-sermons-v1")||"[]");}catch(e){}
 const plan=(()=>{try{const x=JSON.parse(localStorage.getItem("sermon-annual-plan"));
  if(Array.isArray(x)&&x.length)return x;}catch(e){}
  return typeof ANNUAL_PLAN!=="undefined"?ANNUAL_PLAN:[];})();
 let period="all";
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>خريطة الكنيسة</h2></div>
 <p class="mut">صورة غذاء جمهورك عبر السنة من عظاتك المحفوظة على هذا الجهاز فقط:
 النصوص والأسفار والمواضيع، والأسفار التي لم تُلمس، وتوازن العهدين، واقتراحات لسد الفجوات.
 لا تُرسل بياناتك لأي جهة، ولا تُحسب عظة كاملة مرتين إن كانت مرتبطة بملفها.</p>
 <label>النطاق الزمني</label>
 <select id="churchPeriod"><option value="all">كل العظات المحفوظة</option>
 <option value="12m">آخر 12 شهرًا</option><option value="year">السنة الحالية</option></select>
 <div id="churchBody"></div>`);
 return openScr("خريطة الكنيسة",html,root=>{
  const body=root.querySelector("#churchBody");
  const render=()=>{
   const map=churchMapPure(allFiles,full,books,plan,{period});
   body.innerHTML=churchBodyHtml(map);
   body.querySelectorAll("[data-church-sub]").forEach(b=>b.onclick=()=>{
    const kind=b.dataset.churchSub;
    if(kind==="untouched")openScr("الأسفار التي لم تُلمس",card(`<h2>الأسفار التي لم تُلمس بعد</h2>
     <p class="mut">بحسب عظاتك المحفوظة في النطاق المختار فقط.</p>
     ${map.untouched.map(s=>`<p>• <b>${E(s.name)}</b> — ${E(s.testament)} · ${s.chapters} إصحاحًا</p>`).join("")||
     '<div class="okbox">كل الأسفار الستة والستين مُلمست في هذا النطاق.</div>'}`),
     null,"church-untouched:"+Date.now());
    else if(kind==="topics")openScr("المواضيع والتوازن",card(`<h2>المواضيع والتوازن والفجوات</h2>
     ${map.topics.map(t=>barHtml(t.name,t.count,Math.max(1,...map.topics.map(x=>x.count))," عظة")).join("")}
     <h3>مواضيع غائبة</h3><p>${map.topicGaps.length?E(map.topicGaps.map(t=>t.name).join("، ")):"لا موضوع غائب من قائمة الخريطة."}</p>
     <p class="mut">التصنيف تقريبي من عنوان العظة وتركيزها ومناسبتها ومحاورها، لا حكم على مضمونها الكامل.</p>`),
     null,"church-topics:"+Date.now());
    else if(kind==="suggest")openScr("اقتراحات سد الفجوات",
     card(churchSuggestionsHtml(map)),r=>wireChurchSuggestions(r,map),
     "church-suggest:"+Date.now());
    else openScr("سجل النصوص الموعظة",card(`<h2>سجل النصوص الموعظة</h2>
     ${map.entries.map(e=>`<p>• <b>${E(e.ref)}</b> — ${E(e.title||"بلا عنوان")}
     <span class="mut">(${E(e.source)}${e.date?" · "+E(new Date(e.date).toLocaleDateString("ar")):" · بلا تاريخ معروف"}
     ${e.topics.length?" · "+E(e.topics.join("، ")):""})</span></p>`).join("")||
     '<p class="mut">لا عظات في هذا النطاق.</p>'}`),null,"church-register:"+Date.now());
   });
  };
  root.querySelector("#churchPeriod").onchange=e=>{period=e.target.value;render();};
  render();
 },"church-map:"+Date.now());
}

/* ================= تحديث 13: كنز الأمثال السورية ================= */
const SYRIAN_PROVERBS=[
 {id:"p1",text:"اللي بيزرع بيحصد",topic:"عمل ورزق",meaning:"ثمرة التعب تأتي في وقتها، والكسل لا يصنع حصادًا.",use:"افتح به حديث الأمانة في العمل وانتظار ثمر الطاعة.",code:"GAL",ch:6,from:7,to:9,keywords:"زرع حصاد تعب امانة"},
 {id:"p2",text:"الصبر مفتاح الفرج",topic:"رجاء",meaning:"الانتظار الواثق يفتح بابًا لا يفتحه الاستعجال.",use:"اربطه بانتظار الرب دون يأس أو تذمر.",code:"PSA",ch:27,from:14,to:14,keywords:"صبر فرج انتظار رجاء"},
 {id:"p3",text:"جارك القريب ولا أخوك البعيد",topic:"محبة",meaning:"القريب الحاضر وقت الحاجة نعمة تستحق الشكر والمحبة العملية.",use:"قدّم به محبة الجار وصنع الرحمة القريبة.",code:"LUK",ch:10,from:36,to:37,keywords:"جار قريب محبة رحمة"},
 {id:"p4",text:"الكلمة الحلوة بتطلع الحية من وكرها",topic:"سلام",meaning:"اللطف في الكلام يلين القلوب ويفتح باب المصالحة.",use:"استعمله عند الكلام عن اللسان وصنع السلام.",code:"PRO",ch:15,from:1,to:1,keywords:"كلمة لطف سلام لسان"},
 {id:"p5",text:"العلم في الصغر كالنقش على الحجر",topic:"عائلة",meaning:"ما يتعلمه الأولاد باكرًا يثبت ويرافقهم العمر كله.",use:"اربطه بتربية الأولاد على كلمة الله من الصغر.",code:"PRO",ch:22,from:6,to:6,keywords:"علم صغر اولاد تربية"},
 {id:"p6",text:"القناعة كنز لا يفنى",topic:"سلام",meaning:"القلب الراضي غني ولو قلّ ما في اليد.",use:"قدّم به الاكتفاء بالمسيح وسط ضغط المقارنة.",code:"PHP",ch:4,from:11,to:13,keywords:"قناعة رضا اكتفاء كنز"},
 {id:"p7",text:"من حفر حفرة لأخيه وقع فيها",topic:"غفران",meaning:"الشر الذي نجهزه لغيرنا يرتد علينا.",use:"استعمله تحذيرًا من الانتقام ودعوة لترك الحكم لله.",code:"PRO",ch:26,from:27,to:27,keywords:"حفرة شر انتقام"},
 {id:"p8",text:"الصديق وقت الضيق",topic:"محبة",meaning:"المحبة الحقيقية تظهر حين تشتد الأيام لا حين تبتسم.",use:"اربطه بحضور الكنيسة بجانب المتألم.",code:"PRO",ch:17,from:17,to:17,keywords:"صديق ضيق وفاء محبة"},
 {id:"p9",text:"إيد وحدة ما بتصفق",topic:"كنيسة وشركة",meaning:"العمل المشترك أقوى من الجهد المنفرد.",use:"قدّم به الشركة وتوزيع المواهب في جسد المسيح.",code:"ECC",ch:4,from:9,to:12,keywords:"يد شركة تعاون كنيسة"},
 {id:"p10",text:"الوقت كالسيف إن لم تقطعه قطعك",topic:"خدمة وقيادة",meaning:"الأيام تمضي، والحكمة أن نستثمرها قبل فواتها.",use:"اربطه بإحصاء الأيام واغتنام الفرص للخدمة.",code:"PSA",ch:90,from:12,to:12,keywords:"وقت ايام حكمة فرصة"},
 {id:"p11",text:"خير الكلام ما قل ودل",topic:"خدمة وقيادة",meaning:"الوضوح والاختصار يوصلان المعنى دون إطالة مربكة.",use:"ذكّر به الخادم أن العظة الواضحة تخدم السامع.",code:"ECC",ch:5,from:2,to:2,keywords:"كلام اختصار وضوح"},
 {id:"p12",text:"اللي ما إلو كبير يشتري كبير",topic:"عائلة",meaning:"الإنسان يحتاج مرشدًا حكيمًا يرجع إليه.",use:"قدّم به قيمة المشورة والرعاية والتلمذة.",code:"PRO",ch:11,from:14,to:14,keywords:"كبير مشورة حكمة ارشاد"},
 {id:"p13",text:"بعد الشدة فرج",topic:"حزن وتعزية",meaning:"الضيق مهما طال ليس الكلمة الأخيرة.",use:"استعمله بتعزية هادئة دون وعد بموعد لم يقله النص.",code:"PSA",ch:42,from:5,to:5,keywords:"شدة فرج حزن رجاء"},
 {id:"p14",text:"الرزق على الله",topic:"عمل ورزق",meaning:"العمل واجبنا والاتكال على عناية الله راحتنا.",use:"وازن به بين الاجتهاد والقلق على الغد.",code:"MAT",ch:6,from:33,to:34,keywords:"رزق اتكال قلق عناية"},
 {id:"p15",text:"اللسان ما إلو عظم",topic:"سلام",meaning:"الكلمة سهلة الخروج لكن أثرها قد يكسر قلبًا.",use:"اربطه بضبط اللسان وسرعة الاستماع.",code:"JAS",ch:1,from:19,to:19,keywords:"لسان كلام استماع غضب"},
 {id:"p16",text:"من جد وجد ومن زرع حصد",topic:"إيمان",meaning:"المثابرة الصادقة تثمر، والتمني وحده لا يكفي.",use:"قدّم به الجهاد الروحي اليومي لا الخلاص بالأعمال.",code:"HEB",ch:11,from:6,to:6,keywords:"جد مثابرة ايمان"},
 {id:"p17",text:"البيت اللي ما فيه ضيف ما فيه بركة",topic:"محبة",meaning:"الضيافة تفتح البيت والقلب للناس.",use:"اربطه بضيافة المؤمنين وفتح البيوت للشركة.",code:"HEB",ch:13,from:2,to:2,keywords:"ضيف ضيافة بيت بركة"},
 {id:"p18",text:"الغالي بيضل غالي",topic:"محبة",meaning:"قيمة الإنسان لا تنقص بتغير الظروف.",use:"ذكّر به أن كل نفس غالية عند الله.",code:"ISA",ch:43,from:4,to:4,keywords:"غالي قيمة محبة انسان"},
 {id:"p19",text:"الدنيا دولاب",topic:"رجاء",meaning:"الأحوال تتبدل، فلا يأس في النزول ولا كبرياء في الصعود.",use:"قدّم به تقلب المواسم وثبات وعد الله.",code:"ECC",ch:3,from:1,to:1,keywords:"دنيا تبدل مواسم رجاء"},
 {id:"p20",text:"العين بصيرة والإيد قصيرة",topic:"حزن وتعزية",meaning:"نرى الحاجة ونعجز أحيانًا عن سدها وحدنا.",use:"اربطه بالاعتراف بالعجز وطلب معونة الله والكنيسة.",code:"2CO",ch:12,from:9,to:9,keywords:"عجز ضعف معونة نعمة"},
 {id:"p21",text:"أنا وأخي على ابن عمي وأنا وابن عمي على الغريب",topic:"كنيسة وشركة",meaning:"المثل يصف تضامن الأقارب، لكن الإنجيل يوسع المحبة حتى للغريب والعدو.",use:"استعمله مثالًا يقارن به اتساع محبة المسيح لا قاعدة للخصومة.",code:"MAT",ch:5,from:44,to:45,keywords:"اخ غريب محبة عدو"},
 {id:"p22",text:"اللي بيخاف من العفريت بيطلعلو",topic:"خوف وقلق",meaning:"الخوف المتخيل يكبر حين نغذيه بالتفكير وحده.",use:"قدّم به مواجهة القلق بكلمة الله والصلاة.",code:"PHP",ch:4,from:6,to:7,keywords:"خوف قلق صلاة سلام"},
 {id:"p23",text:"شو بدنا بالحكي، الفعل بيحكي",topic:"إيمان",meaning:"الأعمال الصادقة تشهد أكثر من الكلام الكثير.",use:"اربطه بإيمان يظهر في المحبة والخدمة.",code:"JAS",ch:2,from:17,to:18,keywords:"فعل عمل ايمان شهادة"},
 {id:"p24",text:"الجار قبل الدار",topic:"عائلة",meaning:"اختيار الجيرة الصالحة جزء من حكمة السكن والحياة.",use:"قدّم به أثر الرفقة والجيرة في البيت والإيمان.",code:"PRO",ch:27,from:10,to:10,keywords:"جار دار بيت جيرة"}];
function proverbFilter(query,topic){
 const q=normF(query||"");
 return SYRIAN_PROVERBS.filter(p=>(!topic||p.topic===topic)&&
  (!q||normF(p.text+" "+p.topic+" "+p.meaning+" "+p.use+" "+p.keywords).includes(q)));
}
function proverbRef(p,bookName){return `${bookName||p.code} ${p.ch}: ${verseRange(p.from,p.to)}`;}
function proverbInsertText(p,verseText,ref){
 return `مثل سوري يقول: «${p.text}» — وهذه حكمة شعبية لا نص كتابي. ${p.meaning}\n`+
  `أما كلمة الله فتقول: «${verseText}» (${ref} — فاندايك حرفيًا).`;
}
function insertProverbIntoFile(f,p,place,verseText,ref){
 if(!f||!p)throw new Error("اختر ملف عظة ومثلًا أولًا");
 const e=(typeof window!=="undefined"&&window.__v8&&window.__v8.editedOf)
  ?window.__v8.editedOf(f):(f.edited=f.edited||{title:fileTitle(f),
   intro:(f.intros&&f.intros[f.chosenIntro])||"",central:f.central||"",
   axes:fileAxes(f).map(a=>({...a})),conclusion:f.conclusion||"",prayer:""});
 const block=proverbInsertText(p,verseText,ref);
 let label="المقدمة";
 if(place==="conclusion"){label="الخاتمة والدعوة";
  if(!e.conclusion.includes(p.text))e.conclusion=(e.conclusion+"\n\n"+block).trim();}
 else if(/^axis[0-2]$/.test(place||"")){
  const i=+place.slice(4);label=`المحور ${i+1}: ${(e.axes[i]&&e.axes[i].title)||""}`;
  if(e.axes[i]&&!e.axes[i].body.includes(p.text))
   e.axes[i].body=(e.axes[i].body+"\n\n"+block).trim();
 }else if(!e.intro.includes(p.text))e.intro=(e.intro+"\n\n"+block).trim();
 if(typeof saveFiles==="function")saveFiles();
 return label;
}
async function proverbDetailScreen(p,file){
 await loadBooks();
 const b=bookByCode(p.code),name=b?shortName(b):p.code,ref=proverbRef(p,name);
 const vs=await versesOf(p.code,p.ch,p.from,p.to),verseText=vs.join(" ");
 const allFiles=typeof files!=="undefined"?files:[];
 const html=card(`<span class="badge">حكمة شعبية سورية — ليست نصًا كتابيًا</span>
 <h2>كنز الأمثال السورية</h2>
 <p class="title-big">«${E(p.text)}»</p>
 <p><b>الموضوع:</b> ${E(p.topic)}</p>
 <p><b>المعنى:</b> ${E(p.meaning)}</p>
 <p><b>مكانه في العظة:</b> ${E(p.use)}</p>
 <h3>النص الكتابي المناسب</h3>
 <p class="verse">«${E(verseText)}»</p>
 <p class="mut">(${E(ref)}) — الآية حرفيًا من ترجمة فاندايك العربية؛ المثل وحده حكمة شعبية.</p>
 <button id="provCopy">نسخ المثل مع الآية</button>
 <h3>إدراجه بمكانه في العظة</h3>
 ${file?`<p>ملف العظة: <b>${E(fileTitle(file))}</b> — ${E(file.bookName)} ${file.chapter}: ${verseRange(file.from,file.to)}</p>`
 :`<label>اختر ملف عظة محفوظًا</label><select id="provFile">
   ${allFiles.map((f,i)=>`<option value="${i}">${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}
   </select>`}
 <label>مكان الإدراج</label>
 <select id="provPlace"><option value="intro">المقدمة</option>
 <option value="axis0">المحور الأول</option><option value="axis1">المحور الثاني</option>
 <option value="axis2">المحور الثالث</option><option value="conclusion">الخاتمة والدعوة</option></select>
 <button class="primary" id="provInsert">أدرج المثل في العظة</button>
 <p id="provMsg" class="mut" aria-live="polite"></p>`);
 return openScr("مثل سوري",html,root=>{
  const msg=root.querySelector("#provMsg");
  root.querySelector("#provCopy").onclick=async()=>{
   const text=proverbInsertText(p,verseText,ref);
   try{await navigator.clipboard.writeText(text);msg.textContent="نُسخ المثل مع الآية والتمييز الصريح.";}
   catch(e){msg.textContent=text;}};
  root.querySelector("#provInsert").onclick=()=>{
   const target=file||allFiles[+root.querySelector("#provFile").value];
   if(!target){msg.textContent="لا ملف عظة محفوظًا؛ جهّز ملفًا أولًا.";return;}
   try{const label=insertProverbIntoFile(target,p,root.querySelector("#provPlace").value,verseText,ref);
    msg.textContent=`أُدرج المثل في ${label} وحُفظ محليًا على هذا الجهاز.`;}
   catch(e){msg.textContent="تعذّر الإدراج: "+e.message;}};
 },"proverb:"+p.id+":"+Date.now());
}
function proverbsScreen(file){
 const topics=[...new Set(SYRIAN_PROVERBS.map(p=>p.topic))];
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>كنز الأمثال السورية</h2></div>
 <p class="mut">أمثال وحكم سورية بذوق دافئ، مربوطة بمواضيع ونصوص كتابية مناسبة.
 <b>المثل حكمة شعبية لا نص كتابي</b>، وأي آية مقتبسة حرفيًا من فاندايك فقط، والعناوين بالفصحى.</p>
 <label>ابحث في الكنز</label><input id="provSearch" placeholder="مثال: صبر، جار، زرع، خوف">
 <label>التصنيف</label><select id="provTopic"><option value="">كل المواضيع</option>
 ${topics.map(t=>`<option>${E(t)}</option>`).join("")}</select>
 <p id="provCount" class="mut" aria-live="polite"></p>
 <div id="provList" class="screen-menu"></div>`);
 return openScr("كنز الأمثال السورية",html,root=>{
  const list=root.querySelector("#provList"),count=root.querySelector("#provCount");
  const render=()=>{
   const found=proverbFilter(root.querySelector("#provSearch").value,
    root.querySelector("#provTopic").value);
   count.textContent=`${found.length} مثلًا`;
   list.innerHTML=found.map(p=>`<button class="filebtn" data-prov="${p.id}">
    «${E(p.text)}» — ${E(p.topic)}</button>`).join("")||
    '<p class="mut">لا مثل مطابق؛ جرّب كلمة أخرى.</p>';
   list.querySelectorAll("[data-prov]").forEach(b=>b.onclick=()=>
    proverbDetailScreen(SYRIAN_PROVERBS.find(p=>p.id===b.dataset.prov),file));
  };
  root.querySelector("#provSearch").oninput=render;
  root.querySelector("#provTopic").onchange=render;render();
 },"proverbs:"+Date.now());
}

/* ================= أدوات نص العظة: نهر / ظل / حارس ================= */
function sermonSentences(text){
 return String(text||"").split(/(?<=[.!؟?])\s+|\n+/).map(s=>s.trim())
  .filter(s=>countW(s)>=3);
}
function textToolScreen(kind,prefill,file){
 const titles={river:"نهر النص",shadow:"ظل المنبر",guardian:"حارس الكلمة"};
 const intros={
  river:"عرض بصري للعظة كنهر: المنبع النص، والمجرى المحاور الثلاثة، والمصب الدعوة، مع تنبيه الأفكار خارج المجرى والانحراف عن النص. التحليل محلي من نص العظة أو الهيكل.",
  shadow:"محاكاة سامعين: شيخ تعبان، وأم قلقانة، وشاب شكاك؛ أين يضيع كل واحد أو ينجرح أو يتنفس، مع اقتراحات تعديل. هذه محاكاة تربوية لا ادعاء معرفة قلوب حقيقية، وبمرجعية الكتاب المقدس وحده.",
  guardian:"تنبيه فوري على جمل تجرح فئة أو تعمم أو تعد بما لم يعد به النص، مع السبب واقتراح صياغة أرحم وأدق. لا حذف تلقائي ولا تعديل دون قرارك."};
 const saved=typeof files!=="undefined"?files:[];
 const html=card(`<h2>${titles[kind]}</h2><p class="mut">${intros[kind]}</p>
 <label>حمّل من ملف عظة محفوظ</label>
 <select id="toolFile"><option value="">— اختر ملفًا أو الصق النص أسفل —</option>
 ${saved.map((f,i)=>`<option value="${i}" ${file&&f.id===file.id?"selected":""}>${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}</select>
 <label>نص العظة أو الهيكل</label>
 <textarea id="toolText" rows="14" placeholder="الصق العظة أو الهيكل هنا…">${E(prefill||"")}</textarea>
 <button class="primary" id="toolRun">افحص الآن</button>
 <p id="toolMsg" class="mut" aria-live="polite"></p><div id="toolOut"></div>`);
 return openScr(titles[kind],html,root=>{
  const ta=root.querySelector("#toolText"),msg=root.querySelector("#toolMsg"),
   out=root.querySelector("#toolOut");let currentFile=file||null;
  root.querySelector("#toolFile").onchange=e=>{
   const f=saved[+e.target.value];if(!f)return;currentFile=f;
   ta.value=typeof structureText==="function"?structureText(f):"";
   msg.textContent="حُمّل هيكل الملف؛ اضغط الفحص.";};
  root.querySelector("#toolRun").onclick=()=>{
   if(!ta.value.trim()){msg.textContent="الصق نصًا أو حمّل ملف عظة أولًا.";ta.focus();return;}
   out.innerHTML=kind==="river"?riverHtml(riverAnalyze(ta.value,currentFile)):
    kind==="shadow"?shadowHtml(shadowAnalyze(ta.value)):
    guardianHtml(guardianCheck(ta.value));
   msg.textContent="اكتمل الفحص محليًا على هذا الجهاز.";
   out.scrollIntoView({behavior:"smooth"});};
 },kind+":"+Date.now());
}
const DRIFT_TOPICS=["سياسه","حزب","انتخابات","بورصه","استثمار مضمون","ثراء سريع","حظك اليوم","طالع","كره قدم","موضه"];
function riverAnalyze(text,file){
 const raw=String(text||"");
 const coreText=file?[fileTitle(file),file.focus,file.central,
  ...fileAxes(file).map(a=>a.title)].join(" "):raw.split(/\n/).slice(0,4).join(" ");
 const stop=new Set("في من الى علي ان ما لا لم هو هي كان الذي التي هذا هذه مع عند بعد قبل بين كل قد اما او ثم بل لكن اذا عن غير دون نحو فيه فيها منه منها به بها له لها لهم الله الرب يسوع المسيح النص العظة".split(" "));
 const core=new Set(normF(coreText).split(/[^؀-ۿ]+/)
  .filter(w=>w.length>2&&!stop.has(w)));
 const paras=raw.split(/\n{2,}|\n(?=المحور|الخاتمة|المقدمة)/).map(s=>s.trim()).filter(Boolean);
 const sections=paras.map((p,i)=>{
  const words=normF(p).split(/[^؀-ۿ]+/).filter(w=>w.length>2&&!stop.has(w));
  const shared=words.filter(w=>core.has(w)).length;
  const relevance=words.length?shared/Math.max(8,words.length):0;
  const drift=DRIFT_TOPICS.filter(t=>normF(p).includes(normF(t)));
  const heading=(p.split(/\n/)[0]||"").slice(0,80);
  return {index:i,heading,text:p,words:countW(p),shared,relevance,drift,
   outside:drift.length>0||(countW(p)>=45&&shared===0)};});
 const axes=file?fileAxes(file).map(a=>({title:a.title,ref:a.ref,
   words:countW(a.body+" "+a.app)})):
  sections.filter(s=>/المحور/.test(s.heading)).slice(0,3)
   .map(s=>({title:s.heading,ref:"",words:s.words}));
 while(axes.length<3)axes.push({title:`المحور ${axes.length+1} غير ظاهر في النص الملصق`,ref:"",words:0});
 const source=file?`${file.bookName} ${file.chapter}: ${verseRange(file.from,file.to)} — فاندايك`:
  (raw.match(/[؀-ۿ ]+\d{1,3}\s*[:：]\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?/)||["النص غير مذكور بصيغة شاهد واضحة"])[0];
 return {source,axes:axes.slice(0,3),sections,
  outside:sections.filter(s=>s.outside),
  mouth:sections.filter(s=>/الخاتمة|الدعوة|الصلاة/.test(s.heading)).slice(-1)[0]||null,
  totalWords:countW(raw)};
}
function riverHtml(r){
 const max=Math.max(1,...r.axes.map(a=>a.words));
 return `<h2>نهر النص</h2>
 <div class="okbox" style="text-align:center"><b>المنبع: النص</b><br>${E(r.source)}</div>
 <div style="text-align:center;font-size:28px" aria-hidden="true">↓</div>
 ${r.axes.map((a,i)=>`<div class="card" style="border-inline-start:8px solid var(--gold)">
  <h3>المجرى ${i+1}: ${E(a.title)}${a.ref?` (${E(a.ref)})`:""}</h3>
  ${barHtml("حجم المحور",a.words,max," كلمة")}</div>
  <div style="text-align:center;font-size:28px" aria-hidden="true">↓</div>`).join("")}
 <div class="okbox" style="text-align:center"><b>المصب: الدعوة</b><br>
 ${r.mouth?E(r.mouth.text.slice(0,500)):"لم تظهر خاتمة أو دعوة واضحة في النص؛ أضف مصبًا يجمع النهر في استجابة وصلاة."}</div>
 <h3>أفكار خارج المجرى</h3>
 ${r.outside.length?r.outside.map(s=>`<div class="warn"><b>تنبيه انحراف محتمل:</b>
  ${s.drift.length?`موضوع جانبي ظاهر (${E(s.drift.join("، "))}). `:"فقرة طويلة بلا صلة لفظية ظاهرة بعنوان العظة وتركيزها ومحاورها. "}
  <br>${E(s.text.slice(0,360))}<br><b>الاقتراح:</b> اربطها بآية محددة من النص أو اختصرها أو احذفها بقرارك.</div>`).join("")
  :'<div class="okbox">لا انحراف ظاهر بحسب هذا الفحص المحلي؛ الفقرات متصلة بموضوع العظة ومحاورها.</div>'}
 <p class="mut">حدود النهر: قياس محلي لصلة الفقرات بعنوان العظة وتركيزها ومحاورها وكلماتها،
 لا حكم نهائي على التفسير. راجع كل تنبيه في سياق النص، فالآيات بفاندايك حرفيًا والعناوين بالفصحى.</p>`;
}
const JARGON=["إسكاتولوجي","هيرمينوطيقا","سوتيريولوجي","كريستولوجي","بنوماتولوجي","إكليسيولوجي","أنثروبولوجيا","ميتافيزيقيا","براديغم","ديالكتيك"];
function shadowAnalyze(text){
 const sents=sermonSentences(text);
 const long=sents.filter(s=>countW(s)>=38);
 const jargon=sents.filter(s=>JARGON.some(j=>normF(s).includes(normF(j))));
 const harsh=sents.filter(s=>/(عار عليك|فاشل|كسول|ايمانك ضعيف|الله غاضب منك|لا تستحق)/.test(normF(s)));
 const comfort=sents.filter(s=>/(سلام|تعزيه|رحمه|محبه|رجاء|لا تخف|معك|قريب)/.test(normF(s)));
 const questions=sents.filter(s=>/[؟?]/.test(s));
 const doubt=sents.filter(s=>/(لماذا|اين الله|شك|اعتراض|الم|ظلم|صمت الله)/.test(normF(s)));
 const personas=[
  {name:"الشيخ التعبان",icon:"👴",
   loses:long[0]||jargon[0]||"",breathes:comfort[0]||"",
   note:long.length?`قد يضيع عند ${long.length} جملة طويلة؛ قسّمها واترك وقفة بعد كل فكرة.`:
    "الجمل ليست طويلة بصورة مرهقة بحسب الفحص.",
   fix:"كرر الفكرة المحورية بجملة قصيرة بعد كل محور، وارفع صوتك عند الآية لا عند الشرح."},
  {name:"الأم القلقانة",icon:"🤱",
   loses:harsh[0]||"",breathes:comfort[0]||"",
   note:harsh.length?"قد تنجرح من صياغة قاسية أو لوم مباشر؛ قدّم النعمة قبل الدعوة للتغيير.":
    "لا صياغة جارحة ظاهرة؛ حافظ على نبرة الرحمة عند التطبيق.",
   fix:"سمِّ خوفها بلطف، واربط الطمأنينة بوعد النص نفسه لا بوعد عام."},
  {name:"الشاب الشكاك",icon:"🧑",
   loses:jargon[0]||long[0]||"",breathes:questions[0]||doubt[0]||"",
   note:questions.length||doubt.length?"يتنفس حين يسمع سؤاله معترفًا به؛ أجب من النص وميّز النص من الاستنتاج والرأي.":
    "قد يضيع إن لم يسمع سؤاله الحقيقي؛ أضف اعتراضًا صادقًا وأجب عنه من سياق النص.",
   fix:"اذكر الشاهد، واعرض ما يقوله النص صراحة وما هو استنتاج، بلا تهرب أو تعميم."}];
 return {personas,long:long.length,jargon:jargon.length,harsh:harsh.length,
  comfort:comfort.length,questions:questions.length};
}
function shadowHtml(r){
 return `<h2>ظل المنبر</h2>
 <p class="mut">محاكاة تربوية لسامعين افتراضيين، لا ادعاء معرفة قلوب حقيقية.
 المرجعية: الكتاب المقدس وحده؛ والآيات بفاندايك حرفيًا والعناوين بالفصحى.</p>
 ${r.personas.map(p=>card(`<h3>${p.icon} ${E(p.name)}</h3>
 <p><b>أين يضيع أو ينجرح:</b> ${E(p.note)}</p>
 ${p.loses?`<div class="warn">${E(p.loses.slice(0,360))}</div>`:""}
 <p><b>أين يتنفس:</b> ${p.breathes?E(p.breathes.slice(0,360)):"لم تظهر جملة تعزية أو سؤال يفتح له بابًا؛ أضف لحظة رحمة أو سؤالًا صادقًا."}</p>
 <p><b>اقتراح تعديل:</b> ${E(p.fix)}</p>`)).join("")}
 <p><span class="badge">جمل طويلة: ${r.long}</span><span class="badge">مصطلحات ثقيلة: ${r.jargon}</span>
 <span class="badge">صياغات قاسية: ${r.harsh}</span><span class="badge">جمل تعزية: ${r.comfort}</span>
 <span class="badge">أسئلة: ${r.questions}</span></p>`;
}
const GUARDIAN_RULES=[
 {kind:"تعميم يجرح فئة",re:/(كل|جميع)\s+(الشباب|النساء|الرجال|الامهات|الاباء|الاغنياء|الفقراء|الخدام|المؤمنين)\s+(دايما|ابدا|كسول|فاشل|اناني|ضعيف|لا يفهم|لا يصلح)/,
  reason:"التعميم ينسب صفة قاسية لفئة كاملة، وقد يغلق قلب سامع لا تنطبق عليه الصفة.",
  fix:"استبدله بوصف محدد وسلوك قابل للتغيير، مثل: «بعضنا قد يقع في…» ثم ادعُ إلى التوبة والنعمة."},
 {kind:"لوم المتألم",re:/(ايمانك ضعيف|لو كنت مؤمنا حقا|مرضك بسبب خطيتك|المك لانك بعيد|الله يعاقبك)/,
  reason:"يربط الألم مباشرة بضعف الإيمان أو خطية محددة دون سند صريح من النص.",
  fix:"قل: «لا نعرف كل أسباب الألم، لكن النص يعلن حضور الله ورحمته» وادعُ للصلاة والمرافقة."},
 {kind:"وعد لم يعده النص",re:/(ستشفى حتما|لن تمرض ابدا|ستصبح غنيا|سيزول كل الم فورا|لن تخسر ابدا|الله سيعطيك كل ما تطلب)/,
  reason:"يحوّل الرجاء إلى ضمان زمني أو مادي لم يصرح به النص الموعظ.",
  fix:"قل: «نصلي واثقين برحمة الله وحكمته، ونتمسك بما وعد به النص صراحة» دون تحديد نتيجة أو موعد."},
 {kind:"إدانة قاسية",re:/(عار عليك|انت فاشل|لا تستحق رحمه|الله غاضب منك|مكانك الجحيم)/,
  reason:"صياغة تدين الشخص بدل أن تدين الخطية وتفتح باب التوبة.",
  fix:"سمِّ الخطية بوضوح واربطها بدعوة المسيح للرجوع، مثل: «الرب يدعوك اليوم أن ترجع إليه»."},
 {kind:"ادعاء مطلق بلا سند",re:/(دايما|ابدا|حتما|مستحيل ان|لا يوجد اي مؤمن)/,
  reason:"كلمات الإطلاق تحتاج شاهدًا صريحًا وسياقًا دقيقًا حتى لا تتجاوز النص.",
  fix:"خفف الإطلاق أو أضف الشاهد وسياقه، وميّز ما يقوله النص مما تستنتجه."}];
function guardianCheck(text){
 const findings=[];
 for(const sent of sermonSentences(text)){
  const n=normF(sent);
  for(const rule of GUARDIAN_RULES){
   if(rule.re.test(n))findings.push({kind:rule.kind,sentence:sent,
    reason:rule.reason,fix:rule.fix});
  }
 }
 return {findings,total:findings.length};
}
function guardianHtml(r){
 return `<h2>حارس الكلمة</h2>
 ${r.findings.length?`<p><span class="badge">تنبيهات: ${r.total}</span></p>`+
  r.findings.map(f=>`<div class="warn"><b>${E(f.kind)}:</b> ${E(f.sentence)}
  <br><b>السبب:</b> ${E(f.reason)}
  <br><b>صياغة أرحم وأدق:</b> ${E(f.fix)}</div>`).join("")
  :'<div class="okbox"><b>لا تنبيهات ظاهرة:</b> لم يجد الحارس تعميمًا جارحًا أو وعدًا متجاوزًا أو لومًا للمتألم في هذا النص.</div>'}
 <p class="mut">الحارس ينبه ولا يحذف ولا يعدّل تلقائيًا؛ القرار للخادم بعد مراجعة النص وسياقه.
 الآيات بفاندايك حرفيًا والعناوين بالفصحى، والمرجعية الكتاب المقدس وحده.</p>`;
}


/* ================= تحديث 14: صوت القرى ================= */
const VILLAGE_STORIES=[
 {id:"v1",title:"بذرة تنتظر المطر",topic:"رجاء وصبر",story:"في قريتنا يحرث الفلاح أرضه ويبذر القمح ثم ينظر إلى السماء؛ لا يستطيع أن يصنع المطر، لكنه لا يترك الأرض بلا بذار. هكذا يزرع المؤمن كلمة الله وخدمته، ويثق أن الرب يعطي النمو في وقته.",use:"يصلح لمقدمة عن الرجاء أو محور عن الصبر والانتظار.",code:"JAS",ch:5,from:7,to:8,keywords:"مطر بذار قمح حصاد صبر رجاء فلاح"},
 {id:"v2",title:"المنجل لا يستعجل السنبلة",topic:"حصاد ونمو",story:"حين يصفرّ القمح قليلًا يتحمس الشباب للحصاد، لكن الكبار يمررون السنبلة بين أصابعهم ويقولون: بعد بدها أيام. الحصاد المبكر يخسر الحبة، والمتأخر يبعثرها الريح؛ للحصاد وقت يعرفه من عاش مع الأرض.",use:"يربط بنضج الإيمان وتوقيت الله وعدم استعجال الثمر.",code:"MRK",ch:4,from:26,to:29,keywords:"حصاد سنبلة منجل قمح نمو وقت"},
 {id:"v3",title:"بيت الحجر الدافئ",topic:"بيت وعائلة",story:"بيوت الحجر القديمة في ريفنا باردة من الخارج في الشتاء، لكن جدرانها السميكة تحفظ دفء الموقد حتى الصباح. البيت لا يدفأ بالحجر وحده، بل بالنار التي تُغذّى كل مساء وبمن يجلس حولها معًا.",use:"مثال لبيت مؤمن تحفظه كلمة الله والصلاة المشتركة.",code:"JOS",ch:24,from:15,to:15,keywords:"بيت حجر دفء موقد عائلة شتاء"},
 {id:"v4",title:"القهوة المرة للضيف",topic:"ضيافة ومحبة",story:"حين يطرق غريب باب بيت في القرية، تُغلى القهوة المرة قبل أن يُسأل عن اسمه وحاجته. الضيافة عندنا لا تنتظر معرفة الضيف، بل تبدأ بفتح الباب ووضع كرسي قرب النار.",use:"يقدم ضيافة المؤمنين ومحبة الغريب عمليًا.",code:"HEB",ch:13,from:1,to:2,keywords:"ضيف ضيافة قهوة باب غريب محبة"},
 {id:"v5",title:"عين الماء في الصيف",topic:"عطش وحياة",story:"في أشهر الصيف تجف الينابيع الصغيرة، وتبقى عين القرية مقصد النساء والأولاد بالجرار. من يعرف الطريق إلى العين لا يخاف العطش، لكنه يحمل الماء أيضًا لمن لا يقدر على المشي.",use:"يربط بالمسيح ماء الحياة وبخدمة العطاش روحيًا وجسديًا.",code:"JHN",ch:4,from:13,to:14,keywords:"ماء عين جرة عطش صيف حياة"},
 {id:"v6",title:"الزيتونة التي قاومت الجفاف",topic:"ثبات وتعب",story:"زيتونة عتيقة على طرف الحقل مرت عليها سنوات جفاف وقطع وحريق صغير، فظن الناس أنها ماتت، ثم أخرجت في الربيع أغصانًا خضراء من جذعها. الحياة العميقة الجذور لا تموت من أول موسم قاسٍ.",use:"يصلح لتعزية المتعبين والثبات بعد الخسارة.",code:"JOB",ch:14,from:7,to:9,keywords:"زيتون جفاف جذور ثبات تعب رجاء"},
 {id:"v7",title:"الجار الذي أصلح السطح",topic:"محبة عملية",story:"قبل أول مطر، صعد جار إلى سطح أرملة في حارتنا وسدّ الشقوق بالطين والقش دون أن يخبر أحدًا. حين هطل المطر نامت مطمئنة، وعرفت أن المحبة الحقيقية تصلح السطح قبل أن تعظ عن المطر.",use:"مثال لمحبة عملية تسبق الكلام.",code:"1JN",ch:3,from:17,to:18,keywords:"جار سطح مطر ارملة محبة عمل"},
 {id:"v8",title:"الطريق الترابي بعد المطر",topic:"توبة ورجوع",story:"بعد المطر يصير طريق القرية وحلًا يعلق بالحذاء، فيمشي الناس على حافته الحجرية خطوة خطوة. الرجوع عن طريق خاطئ لا يكون بقفزة، بل بخطوات ثابتة ويد تمسك يدًا حتى تصل إلى الأرض اليابسة.",use:"يربط بالتوبة التدريجية ومرافقة الكنيسة للتائب.",code:"PSA",ch:40,from:1,to:3,keywords:"طريق وحل مطر توبة رجوع خطوات"},
 {id:"v9",title:"الخبز على الصاج",topic:"شكر وعناية",story:"رائحة خبز الصاج تجمع الأولاد حول أمهم قبل أن ينضج الرغيف الأول. هي تعجن وتخبز وتعطي كل واحد نصيبه، فلا يبقى أحد خارج الدائرة. عناية الله تشبه مائدة مفتوحة لمن يقترب بثقة.",use:"يقدم شكرًا لعناية الله اليومية وخبز الحياة.",code:"JHN",ch:6,from:35,to:35,keywords:"خبز صاج ام شكر عناية مائدة"},
 {id:"v10",title:"الكرمة والسور الحجري",topic:"حماية وخدمة",story:"يبني الفلاح سورًا حجريًا حول كرمته لا ليخفيها عن الناس، بل ليحمي العناقيد من العبث حتى تنضج. الحماية الحكيمة لا تمنع الثمر، بل تحفظه ليصل إلى وقته.",use:"يربط بحدود صحية في الخدمة والعائلة والشباب.",code:"ISA",ch:5,from:1,to:2,keywords:"كرمة سور حجر حماية عنب ثمر"},
 {id:"v11",title:"الليل في الحقل",topic:"خوف وسلام",story:"من نام ليلة في الحقل يعرف أصوات الريح بين القمح ونباح الكلاب البعيد. الخوف يكبر في العتمة، لكن أول ضوء يكشف أن الطريق كان أقرب مما ظن. حضور الله لا يلغي الليل دائمًا، لكنه يرافقنا فيه.",use:"يصلح لعظة عن الخوف والقلق وسلام المسيح.",code:"PSA",ch:23,from:4,to:4,keywords:"ليل حقل خوف سلام عتمة قمح"},
 {id:"v12",title:"المونة قبل الشتاء",topic:"حكمة واستعداد",story:"في الخريف تملأ بيوت القرية الخوابي بالبرغل والزيت والمكدوس، لا خوفًا من الغد بل حكمة تعلمتها من الشتاءات الماضية. الاستعداد الهادئ يختلف عن القلق؛ الأول يعمل ويثق، والثاني يخاف ويتوقف.",use:"يربط بالحكمة والاستعداد دون قلق.",code:"PRO",ch:6,from:6,to:8,keywords:"مونة شتاء خريف برغل زيت حكمة استعداد"},
 {id:"v13",title:"العرس في ساحة القرية",topic:"فرح وشركة",story:"في عرس القرية لا يجلس أهل العريس وحدهم؛ تمتد الطاولات في الساحة ويشارك الجيران بالدبكة والزغاريد والخدمة. الفرح الذي يُشارك يكبر، والحزن الذي يُحمل معًا يخف.",use:"مثال لشركة الكنيسة وفرحها المشترك.",code:"ROM",ch:12,from:15,to:15,keywords:"عرس فرح ساحة قرية شركة جيران"},
 {id:"v14",title:"الطاحونة القديمة",topic:"تعب ورزق",story:"كانت الطاحونة تدور بالماء وتطحن قمح القرية كلها، حبة حبة. لم يكن أحد يرى تعب الماء، لكن الخبز على الموائد كان يشهد له. خدمة صامتة كثيرة تصنع حياة لا يراها الناس إلا في ثمرها.",use:"يشجع الخدام الصامتين والأمانة في العمل.",code:"COL",ch:3,from:23,to:24,keywords:"طاحونة قمح ماء تعب رزق خدمة"},
 {id:"v15",title:"الثلج على السطح",topic:"غفران ونقاء",story:"حين يغطي الثلج أسطح القرية تختفي الشقوق والغبار تحت بياض واحد، لكن الربيع يكشف ما تحت الثلج. غفران الله لا يغطي الخطية مؤقتًا، بل يطهر القلب ويجدد الحياة من الداخل.",use:"يربط بالغفران والتطهير لا بالتغطية الظاهرية.",code:"PSA",ch:51,from:7,to:10,keywords:"ثلج سطح غفران نقاء قلب شتاء"},
 {id:"v16",title:"الغيمة التي مرت ولم تمطر",topic:"خيبة ورجاء",story:"كم مرة نظر أهل القرية إلى غيمة سوداء فظنوها مطرًا، ثم مرت وتركت الأرض عطشى. الخيبة تعلّم الفلاح ألا يبني رجاءه على غيمة، بل على من يرسل المطر في وقته.",use:"يصلح لخيبات الانتظار والرجاء الثابت بالله.",code:"LAM",ch:3,from:22,to:24,keywords:"غيمة مطر خيبة رجاء عطش انتظار"},
 {id:"v17",title:"اليد التي تحمل الحطب",topic:"خدمة وتواضع",story:"في الشتاء يحمل الشاب الحطب لبيت جده قبل بيته، ويعود بيدين متسختين وقلب دافئ. الخدمة الحقيقية لا تنتظر منصة؛ تبدأ بحمل ما يحتاجه بيت قريب.",use:"مثال لخدمة متواضعة على مثال المسيح.",code:"MRK",ch:10,from:43,to:45,keywords:"حطب يد خدمة تواضع جد شتاء"},
 {id:"v18",title:"البئر العميقة والحبل القصير",topic:"عجز ومعونة",story:"حين جف ماء البئر القريبة، أنزل الناس دلوًا بحبل قصير فلم يصل. احتاجوا حبلًا أطول وأيديًا أكثر. أحيانًا لا ينقصنا الإيمان، بل أن نعترف بعجزنا ونطلب معونة الله وإخوتنا.",use:"يربط بالاعتراف بالضعف وطلب المعونة.",code:"2CO",ch:12,from:9,to:10,keywords:"بئر حبل دلو عجز معونة ضعف"},
 {id:"v19",title:"العنب الذي صار زبيبًا",topic:"ألم وثمر",story:"يُترك العنب تحت الشمس حتى يذبل ويصغر، فيظن الناظر أنه خسر، لكنه يصير زبيبًا حلوًا يحفظ للشتاء. بعض الآلام لا تنقص قيمة الإنسان عند الله، بل تصنع حلاوة وعمقًا لم يكونا من قبل.",use:"يصلح بحذر لتعزية المتألمين دون تبرير الألم.",code:"ROM",ch:8,from:28,to:28,keywords:"عنب زبيب شمس الم ثمر حلاوة"},
 {id:"v20",title:"السراج في النافذة",topic:"شهادة ونور",story:"كانت أم تترك سراجًا في نافذة بيت الحجر حتى يعود ابنها من الحقل بعد العتمة. لم يكن السراج كبيرًا، لكنه كان يقول له: البيت قريب وأنت منتظر. شهادة المؤمن نور صغير يهدي تائهًا إلى البيت.",use:"يربط بشهادة المؤمن وانتظار الله للضال.",code:"MAT",ch:5,from:14,to:16,keywords:"سراج نافذة نور بيت شهادة ليل"}];
function villageFilter(query,topic){
 const q=normF(query||"");
 return VILLAGE_STORIES.filter(x=>(!topic||x.topic===topic)&&
  (!q||normF(x.title+" "+x.topic+" "+x.story+" "+x.use+" "+x.keywords).includes(q)));
}
function villageInsertText(x,verseText,ref){
 return `من صوت قرانا — ${x.title}: ${x.story}\n`+
  `هذا مثال من حياة الريف السوري للتوضيح، لا نص كتابي. أما كلمة الله فتقول: «${verseText}» (${ref} — فاندايك حرفيًا).`;
}
function insertBlockIntoFile(f,block,place,marker){
 if(!f||!block)throw new Error("اختر ملف عظة أولًا");
 const e=(typeof window!=="undefined"&&window.__v8&&window.__v8.editedOf)
  ?window.__v8.editedOf(f):(f.edited=f.edited||{title:fileTitle(f),
   intro:(f.intros&&f.intros[f.chosenIntro])||"",central:f.central||"",
   axes:fileAxes(f).map(a=>({...a})),conclusion:f.conclusion||"",prayer:""});
 let label="المقدمة";
 const add=(cur)=>cur&&cur.includes(marker)?cur:(String(cur||"")+"\n\n"+block).trim();
 if(place==="conclusion"){label="الخاتمة والدعوة";e.conclusion=add(e.conclusion);}
 else if(/^axis[0-2]$/.test(place||"")){
  const i=+place.slice(4);label=`المحور ${i+1}: ${(e.axes[i]&&e.axes[i].title)||""}`;
  if(e.axes[i])e.axes[i].body=add(e.axes[i].body);
 }else e.intro=add(e.intro);
 if(typeof saveFiles==="function"){
  const ok=saveFiles();
  if(ok===false)throw new Error("تعذّر الحفظ المحلي؛ نزّل نسخة احتياطية وحرّر مساحة ثم أعد المحاولة");
 }
 return label;
}
function insertVillageIntoFile(f,x,place,verseText,ref){
 return insertBlockIntoFile(f,villageInsertText(x,verseText,ref),place,x.title);
}
async function villageDetailScreen(x,file){
 await loadBooks();
 const b=bookByCode(x.code),name=b?shortName(b):x.code;
 const ref=`${name} ${x.ch}: ${verseRange(x.from,x.to)}`;
 const vs=await versesOf(x.code,x.ch,x.from,x.to),verseText=vs.join(" ");
 const allFiles=typeof files!=="undefined"?files:[];
 const html=card(`<span class="badge">مثال من الريف السوري — ليس نصًا كتابيًا</span>
 <h2>${E(x.title)}</h2>
 <p><b>الموضوع:</b> ${E(x.topic)}</p>
 <p>${E(x.story)}</p>
 <p><b>مكانه في العظة:</b> ${E(x.use)}</p>
 <h3>النص الكتابي المناسب</h3>
 <p class="verse">«${E(verseText)}»</p>
 <p class="mut">(${E(ref)}) — الآية حرفيًا من ترجمة فاندايك العربية؛ المثال وحده من حياة قرانا.</p>
 <button id="vilCopy">نسخ المثال مع الآية</button>
 <h3>إدراجه بمكانه في العظة</h3>
 ${file?`<p>ملف العظة: <b>${E(fileTitle(file))}</b> — ${E(file.bookName)} ${file.chapter}: ${verseRange(file.from,file.to)}</p>`
 :`<label>اختر ملف عظة محفوظًا</label><select id="vilFile">
   ${allFiles.map((f,i)=>`<option value="${i}">${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}
   </select>`}
 <label>مكان الإدراج</label>
 <select id="vilPlace"><option value="intro">المقدمة</option>
 <option value="axis0">المحور الأول</option><option value="axis1">المحور الثاني</option>
 <option value="axis2">المحور الثالث</option><option value="conclusion">الخاتمة والدعوة</option></select>
 <button class="primary" id="vilInsert">أدرج المثال في العظة</button>
 <p id="vilMsg" class="mut" aria-live="polite"></p>`);
 return openScr("صوت القرى",html,root=>{
  const msg=root.querySelector("#vilMsg");
  root.querySelector("#vilCopy").onclick=async()=>{
   const text=villageInsertText(x,verseText,ref);
   try{await navigator.clipboard.writeText(text);msg.textContent="نُسخ المثال مع الآية والتمييز الصريح.";}
   catch(e){msg.textContent=text;}};
  root.querySelector("#vilInsert").onclick=()=>{
   const target=file||allFiles[+root.querySelector("#vilFile").value];
   if(!target){msg.textContent="لا ملف عظة محفوظًا؛ جهّز ملفًا أولًا.";return;}
   try{const label=insertVillageIntoFile(target,x,root.querySelector("#vilPlace").value,verseText,ref);
    msg.textContent=`أُدرج المثال في ${label} وحُفظ محليًا على هذا الجهاز.`;}
   catch(e){msg.textContent="تعذّر الإدراج: "+e.message;}};
 },"village:"+x.id+":"+Date.now());
}
function villageScreen(file){
 const topics=[...new Set(VILLAGE_STORIES.map(x=>x.topic))];
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>صوت القرى</h2></div>
 <p class="mut">أمثلة وقصص من الريف السوري الحقيقي: حصاد ومطر وبيت حجر وضيافة،
 مصنفة بمواضيع ونصوص كتابية مناسبة. <b>المثال للتوضيح لا نص كتابي</b>،
 وأي آية مقتبسة حرفيًا من فاندايك فقط، والعناوين بالفصحى.</p>
 <label>ابحث في صوت القرى</label><input id="vilSearch" placeholder="مثال: مطر، حصاد، ضيف، بيت حجر">
 <label>التصنيف</label><select id="vilTopic"><option value="">كل المواضيع</option>
 ${topics.map(t=>`<option>${E(t)}</option>`).join("")}</select>
 <p id="vilCount" class="mut" aria-live="polite"></p>
 <div id="vilList" class="screen-menu"></div>`);
 return openScr("صوت القرى",html,root=>{
  const list=root.querySelector("#vilList"),count=root.querySelector("#vilCount");
  const render=()=>{
   const found=villageFilter(root.querySelector("#vilSearch").value,
    root.querySelector("#vilTopic").value);
   count.textContent=`${found.length} مثالًا`;
   list.innerHTML=found.map(x=>`<button class="filebtn" data-vil="${x.id}">
    🌾 ${E(x.title)} — ${E(x.topic)}</button>`).join("")||
    '<p class="mut">لا مثال مطابق؛ جرّب كلمة أخرى.</p>';
   list.querySelectorAll("[data-vil]").forEach(b=>b.onclick=()=>
    villageDetailScreen(VILLAGE_STORIES.find(x=>x.id===b.dataset.vil),file));
  };
  root.querySelector("#vilSearch").oninput=render;
  root.querySelector("#vilTopic").onchange=render;render();
 },"village:"+Date.now());
}

/* ================= تحديث 14: حجر الزاوية ================= */
const CHRIST_MARKERS=["يسوع","المسيح","الصليب","القيامة","قام من","الإنجيل","الانجيل",
 "الخلاص","المخلص","الفداء","دم المسيح","ابن الله","الرب يسوع","نعمة المسيح",
 "التوبة والإيمان","التوبه والايمان","آمن بالمسيح","امن بالمسيح","حجر الزاوية"];
function cornerstoneAnalyze(text,opts){
 opts=opts||{};
 const raw=String(text||"").trim();
 const conclusionMatch=raw.match(/(?:الخاتمة والدعوة|الخاتمة|الدعوة الختامية)\s*[:：]?\s*([\s\S]*)$/);
 const ending=conclusionMatch?conclusionMatch[1].trim():
  raw.slice(Math.floor(raw.length*0.72)).trim();
 const normEnding=normF(ending),normAll=normF(raw);
 const foundInEnding=CHRIST_MARKERS.filter(m=>normEnding.includes(normF(m)));
 const foundAnywhere=CHRIST_MARKERS.filter(m=>normAll.includes(normF(m)));
 const hasExplicit=foundInEnding.length>0;
 const hasAnywhere=foundAnywhere.length>0;
 const invitation=/تعال|اقبل|آمن|امن|تب |توب|سلّم|سلم|صلِّ|صل |ادع|دعوة/.test(ending);
 return {hasExplicit,hasAnywhere,invitation,foundInEnding,foundAnywhere,ending,
  verdict:hasExplicit?"مربوطة بالمسيح صراحة في الخاتمة":
   hasAnywhere?"المسيح مذكور في العظة، لكن الخاتمة لا تربط به صراحة":
   "لا يظهر ربط صريح بالمسيح في الخاتمة",
  warning:hasExplicit?"":
   "تنبيه: قد تخرج العظة أخلاقية أو تعليمية دون إنجيل. اربط الخاتمة بالمسيح صراحة من النص نفسه، دون اختلاق شاهد."};
}
function cornerstoneSuggestion(passageVerses,ref,central){
 const verse=(passageVerses||[]).filter(Boolean).join(" ").trim();
 const lines=["حجر الزاوية — خاتمة مقترحة من النص",
  "وفي الختام، لا نقف عند فكرة جميلة أو نصيحة أخلاقية، بل نأتي إلى المسيح نفسه، حجر الزاوية، الذي فيه يثبت البناء كله. ما سمعناه من النص يقودنا إليه: إلى صليبه وقيامته ونعمته، وإلى توبة صادقة وإيمان حي به."];
 if(verse)lines.push(`وكلمة الله التي بنينا عليها تقول: «${verse}» (${ref||"النص الكتابي"} — فاندايك حرفيًا).`);
 if(central)lines.push(`فليكن جوابنا العملي اليوم: ${String(central).trim()}`);
 lines.push("إن كنت بعيدًا، فتعال إلى المسيح الآن بتوبة وإيمان؛ وإن كنت مؤمنًا، فاثبت فيه واعمل بكلمته. له المجد وحده. آمين.");
 return lines.join("\n\n");
}
async function cornerstoneScreen(file){
 const allFiles=typeof files!=="undefined"?files:[];
 let current=file||allFiles[0]||null;
 const initial=current&&typeof structureText==="function"?structureText(current):"";
 const html=card(`<span class="badge">Gado · S.R.S</span>
 <h2>حجر الزاوية</h2>
 <p class="mut">فحص ختام العظة: هل يربط السامع بالمسيح صراحة، أم تنتهي العظة
 بنصيحة أخلاقية دون إنجيل؟ الاقتراح يُبنى من نص العظة نفسه، والآية حرفيًا من فاندايك،
 ولا يُختلق أي شاهد.</p>
 <label>اختر ملف عظة محفوظًا</label>
 <select id="csFile">${allFiles.map((f,i)=>`<option value="${i}" ${current&&f.id===current.id?"selected":""}>${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}</select>
 <label>أو الصق نص العظة / خاتمتها</label>
 <textarea id="csText" rows="10" placeholder="الصق نص العظة أو خاتمتها هنا...">${E(initial)}</textarea>
 <button class="primary" id="csCheck">افحص ربط الخاتمة بالمسيح</button>
 <div id="csOut" aria-live="polite"></div>`);
 return openScr("حجر الزاوية",html,root=>{
  const sel=root.querySelector("#csFile"),ta=root.querySelector("#csText"),
   out=root.querySelector("#csOut");
  sel.onchange=()=>{current=allFiles[+sel.value]||null;
   if(current&&typeof structureText==="function")ta.value=structureText(current);};
  root.querySelector("#csCheck").onclick=async()=>{
   if(!ta.value.trim()){out.innerHTML='<p class="warn">الصق نصًا أو اختر ملف عظة أولًا.</p>';return;}
   const rep=cornerstoneAnalyze(ta.value);
   let verses=[],ref="",central="";
   if(current){
    try{await loadBooks();verses=await versesOf(current.book,current.chapter,current.from,current.to);
     ref=`${current.bookName} ${current.chapter}: ${verseRange(current.from,current.to)}`;
     central=(current.edited&&current.edited.central)||current.central||"";}catch(e){}
   }
   const suggestion=rep.hasExplicit?"":cornerstoneSuggestion(verses,ref,central);
   out.innerHTML=`<div class="${rep.hasExplicit?"okbox":"warn"}">
    <h3>${E(rep.verdict)}</h3>
    ${rep.foundInEnding.length?`<p>علامات صريحة في الخاتمة: ${rep.foundInEnding.map(E).join("، ")}</p>`:""}
    ${rep.warning?`<p>${E(rep.warning)}</p>`:""}
    <p class="mut">الدعوة العملية في الخاتمة: ${rep.invitation?"ظاهرة":"غير ظاهرة بوضوح"}.
    الفحص محلي من الكلمات الصريحة، والقرار الأخير للخادم بعد مراجعة النص.</p></div>
    ${suggestion?`<h3>خاتمة مقترحة من النص نفسه</h3>
     <textarea id="csSugg" rows="9">${E(suggestion)}</textarea>
     <button id="csCopy">نسخ الخاتمة المقترحة</button>
     ${current?'<button class="primary" id="csInsert">أضفها إلى خاتمة ملف العظة</button>':""}
     <p id="csMsg" class="mut" aria-live="polite"></p>`:""}`;
   const copy=out.querySelector("#csCopy"),ins=out.querySelector("#csInsert"),
    msg=out.querySelector("#csMsg");
   if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.querySelector("#csSugg").value);
    msg.textContent="نُسخت الخاتمة المقترحة.";}catch(e){msg.textContent=out.querySelector("#csSugg").value;}};
   if(ins)ins.onclick=()=>{try{
     const label=insertBlockIntoFile(current,out.querySelector("#csSugg").value,"conclusion","حجر الزاوية — خاتمة مقترحة من النص");
     msg.textContent=`أُضيفت الخاتمة إلى ${label} وحُفظت محليًا. راجعها بصوتك قبل الخدمة.`;
    }catch(e){msg.textContent="تعذّر الإدراج: "+e.message;}};
  };
 },"cornerstone:"+Date.now());
}

/* ================= تحديث 14: حماية عظات الخادم ================= */
const BACKUP_LAST_KEY="sermon-last-backup";
const BACKUP_KEYS={files:"sermon-assistant-v1",deleted:"sermon-deleted-v1",
 fullSermons:"sermon-full-sermons-v1",draft:"sermon-full-sermon-draft-v1",
 myBank:"sermon-my-bank",myStories:"sermon-my-stories",myApologetics:"sermon-my-apologetics",dialect:"sermon-dialect-v1",annualPlan:"sermon-annual-plan",series:"sermon-series-v1"};
function storageAlert(message){
 const text=message||"تعذّر الحفظ المحلي على هذا الجهاز؛ قد تكون المساحة ممتلئة. نزّل نسخة احتياطية كاملة الآن وحرّر مساحة، ثم أعد المحاولة. لم يُحذف شيء تلقائيًا.";
 try{toastF("⚠️ "+text);}catch(e){}
 try{
  if(typeof document!=="undefined"&&document.body){
   let banner=document.querySelector("#storageAlertBanner");
   if(!banner){banner=document.createElement("div");banner.id="storageAlertBanner";
    banner.setAttribute("role","alert");
    banner.style.cssText="position:fixed;inset-inline:12px;bottom:76px;z-index:999;background:#5a1f16;color:#fff;border:2px solid #ff7a6b;border-radius:14px;padding:14px;font-weight:700;line-height:1.7";
    document.body.appendChild(banner);}
   banner.textContent="⚠️ "+text;
   clearTimeout(banner._hideTimer);
   banner._hideTimer=setTimeout(()=>{banner.remove();},12000);
  }
 }catch(e){}
 return false;
}
function safeLocalSet(key,value,label){
 try{localStorage.setItem(key,value);return true;}
 catch(e){return storageAlert(`تعذّر حفظ ${label||"البيانات"} محليًا؛ قد تكون مساحة المتصفح ممتلئة. نزّل نسخة احتياطية كاملة وحرّر مساحة ثم أعد المحاولة.`);}
}
function readLocalJson(key,fallback){
 try{const x=JSON.parse(localStorage.getItem(key)||"null");
  return x===null||x===undefined?fallback:x;}catch(e){return fallback;}
}
function currentBackupState(){
 return {files:typeof files!=="undefined"?files:readLocalJson(BACKUP_KEYS.files,[]),
  deleted:typeof tombstones==="function"?tombstones():readLocalJson(BACKUP_KEYS.deleted,[]),
  fullSermons:readLocalJson(BACKUP_KEYS.fullSermons,[]),
  draft:readLocalJson(BACKUP_KEYS.draft,null),
  myBank:readLocalJson(BACKUP_KEYS.myBank,[]),
  myStories:readLocalJson(BACKUP_KEYS.myStories,[]),
  myApologetics:readLocalJson(BACKUP_KEYS.myApologetics,[]),
  dialect:readLocalJson(BACKUP_KEYS.dialect,[]),
  annualPlan:readLocalJson(BACKUP_KEYS.annualPlan,null)};
}
function buildBackupData(state,now){
 state=state||currentBackupState();
 const at=now?new Date(now):new Date();
 return {app:"sermon-assistant",kind:"full-backup",version:VERSION,
  exportedAt:at.toISOString(),
  files:Array.isArray(state.files)?state.files:[],
  deleted:Array.isArray(state.deleted)?state.deleted:[],
  fullSermons:Array.isArray(state.fullSermons)?state.fullSermons:[],
  draft:state.draft||null,
  myBank:Array.isArray(state.myBank)?state.myBank:[],
  myStories:Array.isArray(state.myStories)?state.myStories:[],
  myApologetics:Array.isArray(state.myApologetics)?state.myApologetics:[],
  dialect:Array.isArray(state.dialect)?state.dialect:[],
  annualPlan:state.annualPlan||null,
  series:Array.isArray(state.series)?state.series:[]};
}
function mergeById(current,incoming,deletedSet){
 const out=Array.isArray(current)?current.slice():[];
 const seen=new Set(out.map(x=>x&&x.id).filter(Boolean));
 let added=0,skipped=0;
 for(const x of (Array.isArray(incoming)?incoming:[])){
  if(!x||!x.id||seen.has(x.id)||(deletedSet&&deletedSet.has(x.id))){skipped++;continue;}
  out.push(x);seen.add(x.id);added++;
 }
 return {items:out,added,skipped};
}
function mergeBackupData(current,incoming){
 if(!incoming||typeof incoming!=="object")throw new Error("ملف نسخة غير صالح");
 const incFiles=Array.isArray(incoming)?incoming:incoming.files;
 if(!Array.isArray(incFiles))throw new Error("لا ملفات عظات في هذه النسخة");
 const deleted=[...new Set([...(current.deleted||[]),
  ...(Array.isArray(incoming.deleted)?incoming.deleted:[])])];
 const deletedSet=new Set(deleted);
 const keptFiles=(current.files||[]).filter(f=>f&&!deletedSet.has(f.id));
 const mf=mergeById(keptFiles,incFiles,deletedSet);
 const mFull=mergeById(current.fullSermons||[],incoming.fullSermons||[],null);
 const mBank=mergeById(current.myBank||[],incoming.myBank||[],null);
 const mStories=mergeById(current.myStories||[],incoming.myStories||[],null);
 const mApo=mergeById(current.myApologetics||[],incoming.myApologetics||[],null);
 const mDialect=mergeById(current.dialect||[],incoming.dialect||[],null);
 const mSeries=mergeById(current.series||[],incoming.series||[],null);
 return {state:{files:mf.items,deleted,fullSermons:mFull.items,
   draft:current.draft||incoming.draft||null,myBank:mBank.items,myStories:mStories.items,myApologetics:mApo.items,
   dialect:mDialect.items,annualPlan:current.annualPlan||incoming.annualPlan||null,series:mSeries.items},
  report:{filesAdded:mf.added,filesSkipped:mf.skipped,
   fullAdded:mFull.added,bankAdded:mBank.added,storiesAdded:mStories.added,apologeticsAdded:mApo.added,dialectAdded:mDialect.added,
   deletedKept:deleted.length}};
}
function backupReminderDue(lastBackupAt,now,fileCount){
 if(!fileCount)return false;
 if(!lastBackupAt)return true;
 return ((now||Date.now())-lastBackupAt)>=7*86400000;
}
function backupFileName(date){
 const d=date?new Date(date):new Date();
 return "نسخة-عظاتي-الكاملة-"+d.toISOString().slice(0,10)+".json";
}
function downloadBackup(){
 const data=buildBackupData();
 const blob=new Blob([JSON.stringify(data,null,1)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=backupFileName(data.exportedAt);a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 safeLocalSet(BACKUP_LAST_KEY,String(Date.now()),"تاريخ النسخة الاحتياطية");
 return data;
}
function applyBackupImport(raw){
 const merged=mergeBackupData(currentBackupState(),raw);
 const st=merged.state;let ok=true;
 if(typeof files!=="undefined")files=st.files;
 ok=safeLocalSet(BACKUP_KEYS.files,JSON.stringify(st.files),"ملفات العظات")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.deleted,JSON.stringify(st.deleted),"سجل المحذوفات")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.fullSermons,JSON.stringify(st.fullSermons),"العظات الكاملة")&&ok;
 if(st.draft)ok=safeLocalSet(BACKUP_KEYS.draft,JSON.stringify(st.draft),"مسودة العظة")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.myBank,JSON.stringify(st.myBank),"مواد البنك الخاصة")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.myStories,JSON.stringify(st.myStories||[]),"قصصك الخاصة")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.myApologetics,JSON.stringify(st.myApologetics||[]),"أسئلتك الدفاعية الخاصة")&&ok;
 ok=safeLocalSet(BACKUP_KEYS.dialect,JSON.stringify(st.dialect),"نسخ العامية")&&ok;
 if(st.annualPlan)ok=safeLocalSet(BACKUP_KEYS.annualPlan,JSON.stringify(st.annualPlan),"الخطة السنوية")&&ok;
 if(st.series)ok=safeLocalSet(BACKUP_KEYS.series,JSON.stringify(st.series),"سلاسل العظات")&&ok;
 if(!ok)throw new Error("تم الدمج في الذاكرة لكن تعذّر حفظ بعضه محليًا؛ حرّر مساحة ثم أعد الاستيراد");
 return merged.report;
}
function backupScreen(){
 const st=currentBackupState();
 const last=+localStorage.getItem(BACKUP_LAST_KEY)||0;
 const due=backupReminderDue(last,Date.now(),(st.files||[]).length);
 const html=card(`<span class="badge">Gado · S.R.S</span>
 <h2>حماية عظات الخادم</h2>
 <p class="mut">ملف واحد بتاريخ اليوم يضم ملفات العظات والعظات الكاملة والمسودة
 ومواد بنكك وقصصك وأسئلتك الدفاعية الخاصة ونسخ العامية والخطة السنوية. احفظه خارج الهاتف أيضًا.
 الاستيراد يدمج فقط ولا يحذف ملفًا حاليًا، والمحذوف سابقًا لا يعود.</p>
 ${due?'<div class="warn"><b>تذكير لطيف:</b> لم تنزّل نسخة كاملة منذ أسبوع أو أكثر. نزّلها الآن قبل أن يضيع تعبك بضياع الهاتف أو مسح المتصفح.</div>'
 :`<p class="mut">آخر نسخة كاملة: ${last?new Date(last).toLocaleString("ar"):"لا نسخة بعد"}.</p>`}
 <p><span class="badge">ملفات عظة: ${(st.files||[]).length}</span>
 <span class="badge">عظات كاملة: ${(st.fullSermons||[]).length}</span>
 <span class="badge">مواد خاصة: ${(st.myBank||[]).length}</span></p>
 <button class="primary" id="bkExport">⬇️ نزّل نسخة احتياطية كاملة بتاريخ اليوم</button>
 <h3>استيراد آمن بالدمج</h3>
 <button id="bkImportBtn">⬆️ اختر ملف النسخة الاحتياطية</button>
 <input id="bkImport" type="file" accept=".json,application/json" style="display:none">
 <p id="bkMsg" class="mut" aria-live="polite"></p>
 <p class="mut">إن فشل الحفظ المحلي أو امتلأت المساحة سيظهر تنبيه صريح بدل الصمت،
 ولن يُحذف شيء تلقائيًا.</p>`);
 return openScr("حماية عظات الخادم",html,root=>{
  const msg=root.querySelector("#bkMsg");
  root.querySelector("#bkExport").onclick=()=>{
   try{const d=downloadBackup();
    msg.textContent=`نُزّلت نسخة كاملة بتاريخ ${d.exportedAt.slice(0,10)}: ${d.files.length} ملف عظة و${d.fullSermons.length} عظة كاملة. احفظها خارج الهاتف أيضًا.`;}
   catch(e){msg.textContent="تعذّر التصدير: "+e.message;}};
  const input=root.querySelector("#bkImport");
  root.querySelector("#bkImportBtn").onclick=()=>input.click();
  input.onchange=async e=>{
   try{const raw=JSON.parse(await e.target.files[0].text());
    const r=applyBackupImport(raw);
    msg.textContent=`تم الدمج الآمن: أُضيف ${r.filesAdded} ملف عظة و${r.fullAdded} عظة كاملة و${r.bankAdded} مادة خاصة و${r.storiesAdded||0} قصة خاصة و${r.apologeticsAdded||0} سؤال دفاعي خاص، وتُرك ${r.filesSkipped} ملفًا موجودًا أو محذوفًا. لم يُحذف أي ملف حالي. حدّث الصفحة لرؤية الكل.`;
   }catch(err){msg.textContent="تعذّر الاستيراد: "+err.message;}
  };
 },"backup:"+Date.now());
}



/* ================= تحديث 15: قصص للعظة ================= */
const MY_STORIES_KEY="sermon-my-stories";
const STORY_PLACES={intro:"المقدمة",axis:"أحد المحاور",conclusion:"الخاتمة والدعوة"};
const SERMON_STORIES=[
 {id:"s1",kind:"كتابية",title:"الابن الضال وقلب الآب",topic:"توبة وغفران",place:"conclusion",story:"طلب الابن الأصغر نصيبه وابتعد وبدّد ماله، ثم رجع نادمًا يعترف بخطيته. لم ينتظره أبوه عند الباب بعتاب، بل رآه من بعيد وركض إليه واحتضنه وأعاد إليه مكانته، بينما وقف الابن الأكبر خارج فرح البيت.",use:"خاتمة ودعوة للرجوع، أو محور عن قلب الآب والغفران.",code:"LUK",ch:15,from:20,to:24,keywords:"ابن ضال اب توبة غفران رجوع"},
 {id:"s2",kind:"كتابية",title:"السامري الصالح والقريب الحقيقي",topic:"محبة عملية",place:"axis",story:"سقط رجل بين لصوص وتركه كاهن ولاوي دون معونة، أما السامري فرحمه وضمّد جراحه وحمله واعتنى به ودفع عنه. علّم يسوع أن القريب ليس من نختاره، بل من نصير له قريبًا بالرحمة.",use:"محور عن المحبة العملية وكسر الحواجز.",code:"LUK",ch:10,from:33,to:37,keywords:"سامري قريب رحمة محبة جريح"},
 {id:"s3",kind:"كتابية",title:"زكا على الشجرة",topic:"خلاص وتغيير",place:"intro",story:"صعد زكا، رئيس العشارين قصير القامة، إلى شجرة ليرى يسوع، فناداه يسوع باسمه ودخل بيته. تغيّر قلب زكا فأعطى الفقراء وردّ أضعافًا لمن ظلمهم، فصار الخلاص ثمرًا ظاهرًا في حياته.",use:"مقدمة عن بحث الإنسان عن يسوع، أو خاتمة عن ثمر التوبة.",code:"LUK",ch:19,from:5,to:10,keywords:"زكا شجرة خلاص توبة رد حقوق"},
 {id:"s4",kind:"كتابية",title:"المرأة نازفة الدم ولمسة الإيمان",topic:"شفاء وإيمان",place:"axis",story:"عانت امرأة من نزف اثنتي عشرة سنة وأنفقت كل ما عندها دون شفاء، فتقدمت وسط الزحام ولمست ثوب يسوع بإيمان فشُفيت. لم يدعها يسوع تختفي في الزحام، بل دعاها ابنة وأعلن أن إيمانها خلّصها.",use:"محور عن الإيمان الشخصي وسط الزحام والألم الطويل.",code:"MRK",ch:5,from:27,to:34,keywords:"امراة نزف لمسة ايمان شفاء"},
 {id:"s5",kind:"كتابية",title:"بطرس يمشي على الماء",topic:"خوف وثقة",place:"axis",story:"دعا يسوع بطرس أن يأتي إليه على الماء، فمشى بطرس ما دام ناظرًا إلى يسوع، وحين نظر إلى الريح خاف وبدأ يغرق وصرخ طالبًا النجدة. مدّ يسوع يده وأمسكه، فتعلم أن الثقة تنظر إلى الرب لا إلى العاصفة.",use:"محور عن الخوف والثقة في العواصف.",code:"MAT",ch:14,from:28,to:31,keywords:"بطرس ماء ريح خوف ثقة"},
 {id:"s6",kind:"كتابية",title:"أرملة صرفة وكف الدقيق",topic:"عناية وثقة",place:"intro",story:"في المجاعة لم يبقَ عند أرملة صرفة إلا كف دقيق وقليل زيت، ومع ذلك أطاعت كلمة الله وأطعمت إيليا أولًا. لم ينفد الدقيق ولا نقص الزيت طوال أيام الجفاف، فصارت قصتها شهادة لعناية الله في الضيق.",use:"مقدمة عن عناية الله، أو محور عن الطاعة في القلة.",code:"1KI",ch:17,from:13,to:16,keywords:"ارملة صرفة دقيق زيت مجاعة عناية"},
 {id:"s7",kind:"كتابية",title:"الفتية الثلاثة وأتون النار",topic:"ثبات وأمانة",place:"axis",story:"رفض شدرخ وميشخ وعبدنغو السجود لتمثال الملك، معلنين أن إلههم قادر أن ينجيهم، وإن لم يفعل فلن يعبدوا غيره. أُلقي بهم في الأتون فحفظهم الرب، فصارت أمانتهم شهادة أمام الملك.",use:"محور عن الثبات وإن لم ينجِّنا الله كما نتوقع.",code:"DAN",ch:3,from:17,to:18,keywords:"فتية اتون نار ثبات امانة دانيال"},
 {id:"s8",kind:"كتابية",title:"يوسف يغفر لإخوته",topic:"غفران ومصالحة",place:"conclusion",story:"بعد سنين من البيع والسجن والرفعة، وقف إخوة يوسف أمامه خائفين من انتقامه، فطمأنهم وقال إنهم قصدوا شرًا أما الله فقصد خيرًا. لم ينكر يوسف الألم، لكنه اختار الغفران وحفظ الحياة بدل الانتقام.",use:"خاتمة عن الغفران وقصد الله في الألم.",code:"GEN",ch:50,from:19,to:21,keywords:"يوسف اخوة غفران مصالحة شر خير"},
 {id:"s9",kind:"كتابية",title:"داود وجليات",topic:"شجاعة وإيمان",place:"intro",story:"وقف جليات يعيّر جيش إسرائيل أربعين يومًا، فتقدم داود الفتى لا بسيف ورمح بل باسم رب الجنود. لم تكن قوته في المقلاع، بل في ثقته أن المعركة للرب.",use:"مقدمة عن مواجهة المخاوف الكبيرة بإيمان.",code:"1SA",ch:17,from:45,to:47,keywords:"داود جليات شجاعة مقلاع معركة"},
 {id:"s10",kind:"كتابية",title:"نعمان والأردن",topic:"تواضع وطاعة",place:"axis",story:"جاء نعمان القائد العظيم يطلب الشفاء من برصه، فغضب حين طُلب منه أن يغتسل سبع مرات في الأردن البسيط. حين تواضع وأطاع، عاد لحمه نقيًا كالطفل، فعرف أن نعمة الله تُنال بالتواضع لا بالمكانة.",use:"محور عن التواضع وطاعة كلمة الله البسيطة.",code:"2KI",ch:5,from:13,to:14,keywords:"نعمان اردن برص تواضع طاعة"},
 {id:"s11",kind:"كتابية",title:"يونان والمدينة التائبة",topic:"رحمة ورسالة",place:"axis",story:"هرب يونان من دعوة الله إلى نينوى، فأعاده الرب من بطن الحوت إلى الرسالة. حين نادى بالدينونة تابت المدينة كلها، فتعلّم يونان أن رحمة الله أوسع من حدوده وضيقه.",use:"محور عن رحمة الله للأمم وطاعة الدعوة.",code:"JON",ch:3,from:5,to:10,keywords:"يونان نينوى توبة رحمة حوت"},
 {id:"s12",kind:"كتابية",title:"راعوث ووفاء المحبة",topic:"وفاء وعائلة",place:"conclusion",story:"بعد موت زوجها، رفضت راعوث ترك حماتها نعمي ورجعت معها إلى بيت لحم فقيرة غريبة. وفاؤها الصامت قادها إلى فداء وعائلة جديدة، ودخل اسمها في سلسلة نسب المسيح.",use:"خاتمة عن الوفاء، أو محور عن عناية الله بالغرباء.",code:"RUT",ch:1,from:16,to:17,keywords:"راعوث نعمي وفاء غريبة عائلة"},
 {id:"s13",kind:"توضيحية",title:"مصباح عامل المنارة",topic:"أمانة وشهادة",place:"intro",story:"يُروى للتوضيح عن عامل منارة كان يصعد كل ليلة ليشعل المصباح، ولو لم يرَ سفينة واحدة. سأله ابنه: لمن تضيء؟ فقال: لمن لا أراهم. أمانة صغيرة ثابتة قد تنقذ حياة لا نعرفها.",use:"مقدمة عن الأمانة الصامتة والشهادة.",code:"MAT",ch:5,from:14,to:16,keywords:"منارة مصباح امانة نور شهادة"},
 {id:"s14",kind:"توضيحية",title:"حقيبة المسافر الثقيلة",topic:"غفران وتحرر",place:"axis",story:"يُروى للتوضيح عن مسافر حمل حقيبة مليئة بحجارة كتب على كل حجر اسم من أساء إليه. كلما طال الطريق ثقلت الحقيبة عليه وحده، حتى وضعها عند النهر وترك الحجارة واحدًا واحدًا ومضى خفيفًا.",use:"محور عن الغفران وتحرير القلب من المرارة.",code:"EPH",ch:4,from:31,to:32,keywords:"حقيبة حجارة غفران مرارة تحرر"},
 {id:"s15",kind:"توضيحية",title:"مفتاح البيت القديم",topic:"رجوع وبيت",place:"conclusion",story:"يُروى للتوضيح عن رجل احتفظ بمفتاح بيت أبيه سنين طويلة وهو بعيد، يظن أن الباب أُغلق نهائيًا. حين عاد أخيرًا، وجد أن أباه لم يغيّر القفل قط، بل كان ينتظر صوت المفتاح.",use:"خاتمة ودعوة للرجوع إلى الآب.",code:"LUK",ch:15,from:20,to:20,keywords:"مفتاح بيت اب رجوع باب"},
 {id:"s16",kind:"توضيحية",title:"كوب الماء في السباق",topic:"خدمة وتشجيع",place:"axis",story:"يُروى للتوضيح عن عدّاء كاد ينسحب قبل خط النهاية، فمدّت طفلة على جانب الطريق كوب ماء وقالت: بقي القليل. لم تصنع الطفلة فوزه، لكن كوبها الصغير أعاده إلى السباق.",use:"محور عن التشجيع والخدمات الصغيرة.",code:"HEB",ch:12,from:1,to:2,keywords:"سباق ماء تشجيع خدمة صغيرة"},
 {id:"s17",kind:"توضيحية",title:"رسالة لم تُرسل",topic:"مصالحة",place:"conclusion",story:"يُروى للتوضيح عن أخ كتب رسالة اعتذار لأخيه واحتفظ بها في الدرج سنوات خوفًا من الرفض. حين أرسلها أخيرًا، اكتشف أن أخاه كان ينتظر كلمة واحدة منذ زمن. المصالحة تبدأ غالبًا بخطوة أولى شجاعة.",use:"خاتمة عن المصالحة والمبادرة.",code:"MAT",ch:5,from:23,to:24,keywords:"رسالة اعتذار مصالحة اخوة"},
 {id:"s18",kind:"توضيحية",title:"شجرة فناء المدرسة",topic:"نمو وصبر",place:"intro",story:"يُروى للتوضيح عن تلاميذ زرعوا شجرة صغيرة في فناء مدرستهم وتناوبوا على سقيها. كبروا وتخرجوا، وبقيت الشجرة تظلل أجيالًا بعدهم. ما يُزرع بأمانة اليوم يظلل من لا نعرفهم غدًا.",use:"مقدمة عن زرع الخير والصبر على الثمر.",code:"GAL",ch:6,from:9,to:9,keywords:"شجرة مدرسة نمو صبر ثمر"},
 {id:"s19",kind:"توضيحية",title:"قارب الصياد والموج",topic:"سلام في العاصفة",place:"axis",story:"يُروى للتوضيح عن صياد عجوز قال لحفيده في الموج: لا تقاتل البحر كله، وجّه مقدمة القارب نحو الموجة القادمة وثق بمن يعرف الشاطئ. السلام ليس غياب الموج، بل يد ثابتة على الدفة.",use:"محور عن سلام المسيح في التجارب.",code:"JHN",ch:14,from:27,to:27,keywords:"قارب صياد موج سلام عاصفة"},
 {id:"s20",kind:"توضيحية",title:"خيط الطائرة الورقية",topic:"حرية وطاعة",place:"axis",story:"يُروى للتوضيح عن طفل ظن أن خيط طائرته يقيّدها فقطعه، فهوت إلى الأرض. الخيط لم يكن سجنًا بل ما يحملها في وجه الريح. حدود الله لا تخنق الحياة، بل تحفظها لتحلّق.",use:"محور عن وصايا الله والحرية الحقيقية.",code:"JHN",ch:8,from:31,to:32,keywords:"طائرة خيط حرية طاعة حدود"},
 {id:"s21",kind:"توضيحية",title:"المقعد الفارغ",topic:"ضيافة وكنيسة",place:"intro",story:"يُروى للتوضيح عن كنيسة صغيرة تركت دائمًا مقعدًا فارغًا قرب الباب، لا لأنه زائد، بل تذكيرًا أن مكانًا محفوظًا لمن لم يأتِ بعد. الكنيسة الحية تبقي مقعدًا للغريب قبل أن تعرف اسمه.",use:"مقدمة عن الضيافة ودعوة الآخرين.",code:"HEB",ch:13,from:1,to:2,keywords:"مقعد كنيسة ضيافة غريب باب"},
 {id:"s22",kind:"توضيحية",title:"ساعة الجد المتوقفة",topic:"وقت وأولويات",place:"intro",story:"يُروى للتوضيح عن ساعة جدّ توقفت عند لحظة وداع، فاحتفظ بها الحفيد تذكارًا. قال له جده قبل رحيله: الساعة لا تصنع الوقت، لكنها تذكّرك أن تصنع به شيئًا يستحق. أيامنا أمانة لا تُسترد.",use:"مقدمة عن قيمة الوقت والأولويات.",code:"PSA",ch:90,from:12,to:12,keywords:"ساعة جد وقت اولويات ايام"},
 {id:"s23",kind:"توضيحية",title:"جسر القرية الخشبي",topic:"مصالحة وعبور",place:"axis",story:"يُروى للتوضيح عن قريتين يفصلهما نهر، بنى أهلهما جسرًا خشبيًا لوحًا لوحًا من الضفتين حتى التقيا في الوسط. المصالحة لا يقوم بها طرف واحد؛ كل ضفة تمدّ لوحًا نحو الأخرى.",use:"محور عن المصالحة وبناء الجسور.",code:"2CO",ch:5,from:18,to:19,keywords:"جسر نهر مصالحة قرية عبور"},
 {id:"s24",kind:"توضيحية",title:"بذرة في شق الصخر",topic:"رجاء وحياة",place:"conclusion",story:"يُروى للتوضيح عن بذرة سقطت في شق صخرة فظنها المارة ميتة، ثم جاء الربيع فخرج منها غصن أخضر يبحث عن النور. حيث يرى الناس نهاية، يرى الله بداية حياة.",use:"خاتمة عن الرجاء وقيامة الحياة من الضيق.",code:"JHN",ch:12,from:24,to:24,keywords:"بذرة صخر رجاء حياة ربيع"}];
function myStoriesList(){try{return JSON.parse(localStorage.getItem(MY_STORIES_KEY)||"[]");}catch(e){return[];}}
function allStories(){return SERMON_STORIES.concat(myStoriesList());}
function storyFilter(items,f){
 f=f||{};const q=normF(f.q||"");
 return (items||allStories()).filter(x=>{
  if(f.topic&&x.topic!==f.topic)return false;
  if(f.kind&&x.kind!==f.kind)return false;
  if(f.place&&x.place!==f.place)return false;
  if(f.mineOnly&&!x.mine)return false;
  if(q&&!q.split(" ").every(w=>normF([x.title,x.topic,x.kind,x.story,x.use,x.keywords,x.ref].join(" ")).includes(w)))return false;
  return true;});
}
function storyInsertText(x,verseText,ref){
 const head=x.kind==="كتابية"
  ?`قصة كتابية — ${x.title} (${ref}): ${x.story}\nأما كلمة الله فتقول: «${verseText}» (${ref} — فاندايك حرفيًا).`
  :`قصة توضيحية — ${x.title}: ${x.story}\nهذه قصة للتوضيح لا نص كتابي، ولا تُنسب وقائعها لأشخاص حقيقيين. أما كلمة الله فتقول: «${verseText}» (${ref} — فاندايك حرفيًا).`;
 return head;
}
function insertStoryIntoFile(f,x,place,verseText,ref){
 return insertBlockIntoFile(f,storyInsertText(x,verseText,ref),place,x.title);
}
function addMyStory(data){
 const title=String(data.title||"").trim(),story=String(data.story||"").trim();
 if(!title||!story)throw new Error("اكتب عنوان القصة ونصها");
 const mine=myStoriesList();
 if(mine.some(y=>normF(y.title)===normF(title)&&normF(y.story)===normF(story)))
  throw new Error("هذه القصة محفوظة عندك من قبل");
 const item={id:"ms"+Date.now(),mine:true,kind:data.kind==="كتابية"?"كتابية":"توضيحية",
  title,topic:String(data.topic||"عام").trim()||"عام",story,
  place:STORY_PLACES[data.place]?data.place:"axis",
  use:String(data.use||"").trim(),ref:String(data.ref||"").trim(),
  code:String(data.code||"").trim().toUpperCase(),ch:+data.ch||0,
  from:+data.from||0,to:+data.to||+data.from||0,
  keywords:String(data.keywords||"").trim(),source:String(data.source||"").trim()};
 mine.unshift(item);
 if(!safeLocalSet(MY_STORIES_KEY,JSON.stringify(mine),"قصصك الخاصة"))
  throw new Error("تعذّر حفظ القصة محليًا؛ حرّر مساحة ثم أعد المحاولة");
 return item;
}
function deleteMyStory(id){
 const mine=myStoriesList().filter(x=>x.id!==id);
 if(!safeLocalSet(MY_STORIES_KEY,JSON.stringify(mine),"قصصك الخاصة"))
  throw new Error("تعذّر الحذف محليًا");
 return mine.length;
}
function exportMyStories(){
 const data={app:"sermon-assistant",kind:"my-stories",version:VERSION,
  watermark:"Gado · S.R.S",items:myStoriesList()};
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:"application/json"}));
 a.download="قصصي-للعظة.json";document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},3000);
 return data.items.length;
}
function importMyStoriesData(raw){
 const inc=Array.isArray(raw)?raw:(raw&&Array.isArray(raw.items)?raw.items:null);
 if(!inc)throw new Error("ملف غير صالح");
 const mine=myStoriesList();let added=0,skipped=0;
 for(const x of inc){
  if(!x||!x.title||!x.story){skipped++;continue;}
  const id=x.id||("ms"+Date.now()+"-"+added);
  if(mine.some(y=>y.id===id||(normF(y.title)===normF(x.title)&&normF(y.story)===normF(x.story)))){skipped++;continue;}
  mine.unshift({id,mine:true,kind:x.kind==="كتابية"?"كتابية":"توضيحية",
   title:String(x.title),topic:String(x.topic||"عام"),story:String(x.story),
   place:STORY_PLACES[x.place]?x.place:"axis",use:String(x.use||""),
   ref:String(x.ref||""),code:String(x.code||"").toUpperCase(),ch:+x.ch||0,
   from:+x.from||0,to:+x.to||+x.from||0,keywords:String(x.keywords||""),
   source:String(x.source||"")});
  added++;}
 if(!safeLocalSet(MY_STORIES_KEY,JSON.stringify(mine),"قصصك الخاصة"))
  throw new Error("تعذّر حفظ القصص المستوردة محليًا");
 return {added,skipped};
}
async function storyVerse(x){
 if(x.code&&x.ch&&x.from){
  await loadBooks();
  const b=bookByCode(x.code),name=b?shortName(b):x.code;
  const ref=`${name} ${x.ch}: ${verseRange(x.from,x.to||x.from)}`;
  const vs=await versesOf(x.code,x.ch,x.from,x.to||x.from);
  return {ref,verseText:vs.join(" ")};
 }
 return {ref:x.ref||"بلا شاهد محدد",verseText:""};
}
async function storyDetailScreen(x,file){
 const {ref,verseText}=await storyVerse(x);
 const allFiles=typeof files!=="undefined"?files:[];
 const html=card(`<span class="badge">${x.mine?"⭐ قصتي · ":""}قصة ${E(x.kind)}${x.kind==="توضيحية"?" — ليست نصًا كتابيًا":" — تُروى بأمانة مع شاهدها"}</span>
 <h2>${E(x.title)}</h2>
 <p><b>الموضوع:</b> ${E(x.topic)} · <b>الموضع المقترح:</b> ${E(STORY_PLACES[x.place]||"أحد المحاور")}</p>
 <p>${E(x.story)}</p>
 ${x.use?`<p><b>استخدامها في سياق العظة:</b> ${E(x.use)}</p>`:""}
 ${x.source?`<p class="mut"><b>المصدر:</b> ${E(x.source)}</p>`:""}
 ${verseText?`<h3>النص الكتابي المناسب</h3>
 <p class="verse">«${E(verseText)}»</p>
 <p class="mut">(${E(ref)}) — الآية حرفيًا من ترجمة فاندايك العربية؛ القصة ${x.kind==="كتابية"?"ملخص أمين لروايتها الكتابية":"توضيحية لا نص كتابي ولا تُنسب وقائعها لأشخاص حقيقيين دون مصدر"}.</p>`
 :`<p class="mut">الشاهد المرتبط: ${E(ref)} — أضف رمز السفر والإصحاح والآية عند تحرير قصتك لعرض الآية حرفيًا من فاندايك.</p>`}
 <button id="stCopy">نسخ القصة مع الآية</button>
 <h3>إدراجها بمكانها في العظة</h3>
 ${file?`<p>ملف العظة: <b>${E(fileTitle(file))}</b> — ${E(file.bookName)} ${file.chapter}: ${verseRange(file.from,file.to)}</p>`
 :`<label>اختر ملف عظة محفوظًا</label><select id="stFile">
   ${allFiles.map((f,i)=>`<option value="${i}">${E(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — ${E(fileTitle(f))}</option>`).join("")}
   </select>`}
 <label>مكان الإدراج</label>
 <select id="stPlace"><option value="intro">المقدمة</option>
 <option value="axis0">المحور الأول</option><option value="axis1">المحور الثاني</option>
 <option value="axis2">المحور الثالث</option><option value="conclusion">الخاتمة والدعوة</option></select>
 <button class="primary" id="stInsert">أدرج القصة في العظة</button>
 ${x.mine?'<button id="stDelete">🗑️ حذف قصتي هذه</button>':""}
 <p id="stMsg" class="mut" aria-live="polite"></p>`);
 return openScr("قصص للعظة",html,root=>{
  const msg=root.querySelector("#stMsg");
  const placeSel=root.querySelector("#stPlace");
  placeSel.value=x.place==="conclusion"?"conclusion":(x.place==="intro"?"intro":"axis0");
  root.querySelector("#stCopy").onclick=async()=>{
   const text=storyInsertText(x,verseText,ref);
   try{await navigator.clipboard.writeText(text);msg.textContent="نُسخت القصة مع الآية والتمييز الصريح.";}
   catch(e){msg.textContent=text;}};
  root.querySelector("#stInsert").onclick=()=>{
   const target=file||allFiles[+root.querySelector("#stFile").value];
   if(!target){msg.textContent="لا ملف عظة محفوظًا؛ جهّز ملفًا أولًا.";return;}
   try{const label=insertStoryIntoFile(target,x,placeSel.value,verseText,ref);
    msg.textContent=`أُدرجت القصة في ${label} وحُفظت محليًا على هذا الجهاز.`;}
   catch(e){msg.textContent="تعذّر الإدراج: "+e.message;}};
  const del=root.querySelector("#stDelete");
  if(del)del.onclick=()=>{try{deleteMyStory(x.id);
   msg.textContent="حُذفت قصتك من هذا الجهاز؛ ارجع لقائمة القصص.";}
   catch(e){msg.textContent="تعذّر الحذف: "+e.message;}};
 },"story:"+x.id+":"+Date.now());
}
function storyAddScreen(file){
 const html=card(`<h2>أضف قصتك الخاصة</h2>
 <p class="mut">قصتك محفوظة على جهازك فقط ومميزة بـ⭐، ولا تُنشر تلقائيًا.
 إن كانت عن أشخاص حقيقيين فاذكر مصدرها في خانة المصدر، ولا تنسب وقائع لأحد دون مصدر.
 القصة الكتابية تُروى بأمانة مع شاهدها.</p>
 <label>العنوان بالفصحى</label><input id="saTitle" placeholder="مثال: باب لم يُغلق">
 <label>النوع</label><select id="saKind"><option>توضيحية</option><option>كتابية</option></select>
 <label>الموضوع</label><input id="saTopic" placeholder="مثال: غفران ومصالحة">
 <label>الموضع المقترح في العظة</label><select id="saPlace">
 <option value="intro">المقدمة</option><option value="axis" selected>أحد المحاور</option>
 <option value="conclusion">الخاتمة والدعوة</option></select>
 <label>نص القصة</label><textarea id="saStory" rows="6" placeholder="اكتب القصة باختصار ودفء…"></textarea>
 <label>استخدامها في سياق العظة</label><input id="saUse" placeholder="أين تصلح وكيف تربط بالنص؟">
 <label>المصدر (إن كانت عن أشخاص حقيقيين)</label><input id="saSource" placeholder="كتاب أو مرجع أو شهادة موثقة">
 <label>الشاهد المرتبط نصًا</label><input id="saRef" placeholder="مثال: لوقا 15: 20">
 <div class="row"><div><label>رمز السفر</label><input id="saCode" placeholder="LUK" dir="ltr"></div>
 <div><label>الإصحاح</label><input id="saCh" type="number" min="1"></div></div>
 <div class="row"><div><label>من آية</label><input id="saFrom" type="number" min="1"></div>
 <div><label>إلى آية</label><input id="saTo" type="number" min="1"></div></div>
 <label>كلمات مفتاحية للبحث</label><input id="saKw" placeholder="كلمات مفصولة بمسافات">
 <button class="primary" id="saSave">حفظ قصتي على هذا الجهاز</button>
 <p id="saMsg" class="mut" aria-live="polite"></p>`);
 return openScr("أضف قصتك الخاصة",html,root=>{
  const msg=root.querySelector("#saMsg"),v=id=>root.querySelector(id).value;
  root.querySelector("#saSave").onclick=()=>{
   try{const item=addMyStory({title:v("#saTitle"),kind:v("#saKind"),topic:v("#saTopic"),
     place:v("#saPlace"),story:v("#saStory"),use:v("#saUse"),source:v("#saSource"),
     ref:v("#saRef"),code:v("#saCode"),ch:v("#saCh"),from:v("#saFrom"),to:v("#saTo"),
     keywords:v("#saKw")});
    msg.textContent=`حُفظت قصتك «${item.title}» ⭐ على هذا الجهاز. ارجع لقائمة القصص لتراها وتدرجها.`;}
   catch(e){msg.textContent="تعذّر الحفظ: "+e.message;}};
 },"story-add:"+Date.now());
}
function storiesScreen(file){
 const items=allStories();
 const topics=[...new Set(items.map(x=>x.topic))];
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>قصص للعظة</h2></div>
 <p class="mut">مكتبة قصص مصنفة بمواضيع ونصوص مناسبة وموضع مقترح في العظة:
 قصص كتابية تُروى بأمانة مع شاهدها، وقصص توضيحية <b>ليست نصًا كتابيًا</b>
 ولا تُنسب وقائعها لأشخاص حقيقيين دون مصدر. الآيات حرفيًا من فاندايك والعناوين بالفصحى.
 قصصك ⭐ محفوظة على جهازك فقط.</p>
 <label>ابحث في القصص</label><input id="stSearch" placeholder="مثال: غفران، ابن ضال، مصباح، رجاء">
 <div class="row"><div><label>النوع</label><select id="stKind">
 <option value="">الكل</option><option>كتابية</option><option>توضيحية</option></select></div>
 <div><label>الموضوع</label><select id="stTopic"><option value="">كل المواضيع</option>
 ${topics.map(t=>`<option>${E(t)}</option>`).join("")}</select></div></div>
 <div class="row"><div><label>الموضع المقترح</label><select id="stPlaceF">
 <option value="">كل المواضع</option><option value="intro">المقدمة</option>
 <option value="axis">أحد المحاور</option><option value="conclusion">الخاتمة والدعوة</option></select></div>
 <div><label style="display:block"><input type="checkbox" id="stMine" style="width:auto"> قصصي فقط ⭐</label></div></div>
 <p id="stCount" class="mut" aria-live="polite"></p>
 <div id="stList" class="screen-menu"></div>
 <h3>قصصي الخاصة</h3>
 <button id="stAdd">➕ أضف قصتي الخاصة</button>
 <button id="stExport">⬇️ تصدير قصصي JSON</button>
 <button id="stImportBtn">⬆️ استيراد قصص JSON</button>
 <input id="stImport" type="file" accept=".json,application/json" style="display:none">
 <p id="stMsg" class="mut" aria-live="polite"></p>`);
 return openScr("قصص للعظة",html,root=>{
  const list=root.querySelector("#stList"),count=root.querySelector("#stCount"),
   msg=root.querySelector("#stMsg");
  const render=()=>{
   const found=storyFilter(allStories(),{q:root.querySelector("#stSearch").value,
    kind:root.querySelector("#stKind").value,topic:root.querySelector("#stTopic").value,
    place:root.querySelector("#stPlaceF").value,mineOnly:root.querySelector("#stMine").checked});
   count.textContent=`${found.length} قصة`;
   list.innerHTML=found.map(x=>`<button class="filebtn" data-story="${x.id}">
    ${x.mine?"⭐":"📖"} ${E(x.title)} — ${E(x.topic)} · ${E(x.kind)} · ${E(STORY_PLACES[x.place]||"")}</button>`).join("")||
    '<p class="mut">لا قصة مطابقة؛ جرّب كلمة أخرى.</p>';
   list.querySelectorAll("[data-story]").forEach(b=>b.onclick=()=>
    storyDetailScreen(allStories().find(x=>x.id===b.dataset.story),file));
  };
  ["#stSearch"].forEach(s=>root.querySelector(s).oninput=render);
  ["#stKind","#stTopic","#stPlaceF","#stMine"].forEach(s=>root.querySelector(s).onchange=render);
  root.querySelector("#stAdd").onclick=()=>storyAddScreen(file);
  root.querySelector("#stExport").onclick=()=>{
   const n=exportMyStories();msg.textContent=n?`صُدّرت ${n} قصة من قصصك.`:"لا قصص خاصة بعد لتصديرها.";};
  const input=root.querySelector("#stImport");
  root.querySelector("#stImportBtn").onclick=()=>input.click();
  input.onchange=async e=>{
   try{const raw=JSON.parse(await e.target.files[0].text());
    const r=importMyStoriesData(raw);
    msg.textContent=`تم الاستيراد بالدمج: أُضيفت ${r.added} قصة وتُركت ${r.skipped} موجودة أو غير صالحة.`;
    render();}
   catch(err){msg.textContent="تعذّر الاستيراد: "+err.message;}};
  render();
 },"stories:"+Date.now());
}

/* ================= تحديث 15: مكتبة مراجع ================= */
const REFERENCE_CATEGORIES=["قاموس وموسوعة وفهرس","علم الوعظ وفن الوعظ والتفسير","إعداد درس كتابي فعال","دفاعيات وشبهات"];
const REFERENCE_LIBRARY=[
 {id:"r1",cat:REFERENCE_CATEGORIES[0],title:"قاموس الكتاب المقدس — بطرس عبد الملك",
  desc:"قاموس عربي مرجعي لأسماء الكتاب المقدس وأماكنه ومصطلحاته، صفحة الكتاب في المكتبة المسيحية.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ محتوى الكتاب داخل التطبيق. راجع شروط الموقع قبل التنزيل أو إعادة النشر.",
  url:"https://www.christianlib.com/22814.html/%d9%82%d8%a7%d9%85%d9%88%d8%b3-%d8%a7%d9%84%d9%83%d8%aa%d8%a7%d8%a8-%d8%a7%d9%84%d9%85%d9%82%d8%af%d8%b3-%d8%a8%d8%b7%d8%b1%d8%b3-%d8%b9%d8%a8%d8%af-%d8%a7%d9%84%d9%85%d9%84%d9%83/"},
 {id:"r2",cat:REFERENCE_CATEGORIES[0],title:"قاموس الكتاب المقدس — نسخة PDF",
  desc:"نسخة PDF من قاموس الكتاب المقدس مستضافة على أرشيف الإنترنت للاطلاع والبحث.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ محتوى الكتاب داخل التطبيق. تحقق من ترخيص النسخة قبل إعادة توزيعها.",
  url:"https://ia903207.us.archive.org/23/items/GLOB09/A00833.pdf"},
 {id:"r3",cat:REFERENCE_CATEGORIES[0],title:"موسوعة الكتاب المقدس — مدخل ومخططات",
  desc:"ملف PDF من كلمة الحياة يقدم مدخلًا ومخططات موسوعية لأسفار الكتاب المقدس ومواضيعه.",
  rights:"توزيع مجاني لا بيع كما هو معلن من الناشر؛ رابط خارجي فقط ولا يُنسخ المحتوى داخل التطبيق.",
  url:"https://www.kalimatalhayat.com/images/stories/pdf/new/outlines/outlines-bible-entrance.pdf"},
 {id:"r4",cat:REFERENCE_CATEGORIES[0],title:"تنزيلات مرجعية ملكية عامة",
  desc:"صفحة تنزيلات كتابية مجانية من الملكية العامة: قواميس وفهارس ومراجع للدراسة.",
  rights:"مواد ملكية عامة بحسب إعلان الموقع؛ رابط خارجي فقط، وراجع ترخيص كل ملف قبل إعادة نشره.",
  url:"https://www.biblebookprofiler.com/ar/free-biblical-downloads.html"},
 {id:"r5",cat:REFERENCE_CATEGORIES[1],title:"الوعظ التفسيري — دنيس لين",
  desc:"كتاب PDF في علم الوعظ التفسيري: كيف يخرج الوعظ من النص الكتابي وسياقه بأمانة.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ محتوى الكتاب داخل التطبيق.",
  url:"http://merf-arabiclibrary.com/Books/AlWa3z.pdf"},
 {id:"r6",cat:REFERENCE_CATEGORIES[1],title:"الوعظ التفسيري — ديفيد هيلم",
  desc:"كتاب «كيف نتكلم بكلمة الله اليوم» PDF عن فن الوعظ التفسيري المرتكز على النص.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ محتوى الكتاب داخل التطبيق.",
  url:"http://ar.thegospelcoalition.org/wp-content/uploads/files/Alwz-Altfsyry-Kyf-Ntklm-Bklmt-Allah-Alywm-Expositional-Preaching-David-Helm-1.pdf"},
 {id:"r7",cat:REFERENCE_CATEGORIES[2],title:"إعداد العظات الكرازية — رفيق إبراهيم",
  desc:"منشور تعليمي على فيسبوك في إعداد العظة الكرازية ودرس كتابي فعال يوصل الرسالة بوضوح.",
  rights:"رابط خارجي فقط؛ المحتوى لصاحبه على منصته، ولا يُنسخ داخل التطبيق. قد يتطلب فتحه حساب فيسبوك.",
  url:"https://www.facebook.com/pastorrafiki/posts/pfbid0Wp74xixDXFdx8GBySiabQkKTXf4GZ8XVSoTtmHLnFJ77PyTpNmRQTYHDRYYLpmz7l"},
 {id:"r8",cat:REFERENCE_CATEGORIES[3],title:"شبهات وهمية حول الكتاب المقدس — القس منيس عبد النور",
  desc:"كتاب دفاعي مرتب حسب أسفار الكتاب المقدس من التكوين إلى الرؤيا، مع مقدمة عن التناقض والأسفار المفقودة والأبوكريفا والسند والمخطوطات. استُخدمت بنيته ومواضيعه مرجعًا لتصنيف أسئلة هذا القسم بصياغة أصلية دون نسخ نصه.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ محتوى الكتاب داخل التطبيق.",
  url:"https://www.christianlib.com/13946.html/%d9%83%d8%aa%d8%a7%d8%a8-%d8%b4%d8%a8%d9%87%d8%a7%d8%aa-%d9%88%d9%87%d9%85%d9%8a%d8%a9-%d8%ad%d9%88%d9%84-%d8%a7%d9%84%d9%83%d8%aa%d8%a7%d8%a8-%d8%a7%d9%84%d9%85%d9%82%d8%af%d8%b3-pdf/"},
 {id:"r9",cat:REFERENCE_CATEGORIES[3],title:"تطبيق كلام Kalam.app — مكتبة مسيحية عربية",
  desc:"مكتبة مسيحية عربية مجانية فيها تفاسير ولاهوت وتاريخ كنيسة ودفاعيات وحياة مسيحية بشراكة دور نشر.",
  rights:"رابط خارجي فقط؛ المحتوى لأصحابه ودور النشر الشريكة، ولا يُنسخ داخل التطبيق.",
  url:"https://www.kalam.app/en"},
 {id:"r10",cat:REFERENCE_CATEGORIES[3],title:"شبهات حول صحة الكتاب المقدس — الكلمة",
  desc:"صفحة دفاعية عربية تعالج شبهات حول صحة الكتاب المقدس وموثوقيته.",
  rights:"رابط خارجي فقط؛ حقوق النشر لأصحابها، ولا يُنسخ المحتوى داخل التطبيق.",
  url:"https://www.alkalema.net/articl/shobhat.html"},
 {id:"r11",cat:REFERENCE_CATEGORIES[3],title:"الدكتور غالي — مقالات دفاعية (فيديو)",
  desc:"مرجع دفاعي رئيسي: رد على شبهات ونقد نصي وقانونية ورد على إلحاد، بتصنيفات ومواضيع استُند إليها بصياغة أصلية دون نسخ نصوصه.",
  rights:"رابط خارجي فقط؛ حقوق النشر لصاحب الموقع، ولا يُنسخ المحتوى داخل التطبيق.",
  url:"https://drghaly.com/articles?category=2&media=video"},
 {id:"r12",cat:REFERENCE_CATEGORIES[3],title:"مقدمة علم اللاهوت الدفاعي — الدكتور غالي",
  desc:"مقدمة في علم اللاهوت الدفاعي ومنهجه من موقع الدكتور غالي.",
  rights:"رابط خارجي فقط؛ حقوق النشر لصاحب الموقع، ولا يُنسخ المحتوى داخل التطبيق.",
  url:"https://drghaly.com/articles/12021/print"}];
function referenceFilter(query,cat){
 const q=normF(query||"");
 return REFERENCE_LIBRARY.filter(r=>(!cat||r.cat===cat)&&
  (!q||q.split(" ").every(w=>normF(r.title+" "+r.cat+" "+r.desc).includes(w))));
}
function referenceDetailScreen(r){
 const html=card(`<span class="badge">مرجع خارجي — روابط فقط</span>
 <h2>${E(r.title)}</h2>
 <p><b>التصنيف:</b> ${E(r.cat)}</p>
 <p>${E(r.desc)}</p>
 <div class="warn"><b>تنبيه الحقوق:</b> ${E(r.rights)}</div>
 <p class="mut" dir="ltr" style="word-break:break-all">${E(r.url)}</p>
 <a class="filebtn" href="${E(r.url)}" target="_blank" rel="noopener noreferrer">🌐 افتح المرجع في موقع خارجي</a>
 <button id="refCopy">نسخ الرابط</button>
 <p id="refMsg" class="mut" aria-live="polite"></p>`);
 return openScr("مكتبة مراجع",html,root=>{
  const msg=root.querySelector("#refMsg");
  root.querySelector("#refCopy").onclick=async()=>{
   try{await navigator.clipboard.writeText(r.url);msg.textContent="نُسخ رابط المرجع.";}
   catch(e){msg.textContent=r.url;}};
 },"reference:"+r.id+":"+Date.now());
}
function referencesScreen(){
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>مكتبة مراجع</h2></div>
 <p class="mut">روابط خارجية مصنفة لقاموس وموسوعة وفهرس الكتاب المقدس،
 وعلم الوعظ وفن الوعظ والتفسير، وإعداد درس كتابي فعال.
 <b>روابط فقط</b>: لا يُنسخ محتوى أي كتاب داخل التطبيق، وحقوق كل مرجع لأصحابه كما في تنبيهه.</p>
 <label>ابحث في المراجع</label><input id="refSearch" placeholder="مثال: قاموس، وعظ تفسيري، موسوعة">
 <label>التصنيف</label><select id="refCat"><option value="">كل التصنيفات</option>
 ${REFERENCE_CATEGORIES.map(c=>`<option>${E(c)}</option>`).join("")}</select>
 <p id="refCount" class="mut" aria-live="polite"></p>
 <div id="refList" class="screen-menu"></div>`);
 return openScr("مكتبة مراجع",html,root=>{
  const list=root.querySelector("#refList"),count=root.querySelector("#refCount");
  const render=()=>{
   const found=referenceFilter(root.querySelector("#refSearch").value,
    root.querySelector("#refCat").value);
   count.textContent=`${found.length} مرجعًا`;
   list.innerHTML=found.map(r=>`<button class="filebtn" data-ref="${r.id}">
    📚 ${E(r.title)} — ${E(r.cat)}</button>`).join("")||
    '<p class="mut">لا مرجع مطابق؛ جرّب كلمة أخرى.</p>';
   list.querySelectorAll("[data-ref]").forEach(b=>b.onclick=()=>
    referenceDetailScreen(REFERENCE_LIBRARY.find(r=>r.id===b.dataset.ref)));
  };
  root.querySelector("#refSearch").oninput=render;
  root.querySelector("#refCat").onchange=render;render();
 },"references:"+Date.now());
}


/* ================= تحديث 16: الشبهات والدفاعيات ================= */
const MY_APO_KEY="sermon-my-apologetics";
const APO_CATS=["شبهات حول الكتاب المقدس","دفاعيات","أسئلة العقيدة المسيحية"];
const APO_SOURCES=[
 {title:"شبهات وهمية حول الكتاب المقدس — القس منيس عبد النور (بنية ومواضيع مرتبة حسب الأسفار)",
  url:"https://www.christianlib.com/13946.html/%d9%83%d8%aa%d8%a7%d8%a8-%d8%b4%d8%a8%d9%87%d8%a7%d8%aa-%d9%88%d9%87%d9%85%d9%8a%d8%a9-%d8%ad%d9%88%d9%84-%d8%a7%d9%84%d9%83%d8%aa%d8%a7%d8%a8-%d8%a7%d9%84%d9%85%d9%82%d8%af%d8%b3-pdf/"},
 {title:"الدكتور غالي — مقالات دفاعية: رد على شبهات ونقد نصي وقانونية ورد على إلحاد",
  url:"https://drghaly.com/articles?category=2&media=video"},
 {title:"مقدمة علم اللاهوت الدفاعي — الدكتور غالي",url:"https://drghaly.com/articles/12021/print"},
 {title:"تطبيق كلام Kalam.app — مكتبة مسيحية عربية مجانية",url:"https://www.kalam.app/en"},
 {title:"شبهات حول صحة الكتاب المقدس — الكلمة",url:"https://www.alkalema.net/articl/shobhat.html"}];
const APOLOGETICS=[{"id":"a1","cat":"شبهات حول الكتاب المقدس","topic":"التحريف والمخطوطات","title":"هل حُرّف الكتاب المقدس؟","question":"يُقال إن النص الأصلي ضاع وتغيّر عبر القرون، فكيف نثق بما بين أيدينا؟","textSays":"الكتاب يعلن ثبات كلمة الله، وتاريخ النص يُدرس بالمخطوطات والترجمات القديمة والاقتباسات الآبائية، لا بالادعاء وحده.","answer":"وجود اختلافات نسخية صغيرة بين المخطوطات أمر معروف ومعلن في الدراسات النصية، وأغلبها إملائي أو ترتيب كلمات، ولا يبني عقيدة وحده. كثرة المخطوطات وقدمها وقرب بعضها من زمن الكتابة يجعل إعادة بناء النص عملية قابلة للفحص، لا قفزة عمياء. السؤال الدقيق ليس: هل توجد فروق؟ بل: هل يوجد فرق يغيّر رسالة الكتاب؟ والجواب المدروس: لا.","distinguish":"نص صريح: ثبات الكلمة. استنتاج تاريخي: موثوقية النقل بالمقارنة. رأي: أي اتهام بتحريف مقصود يحتاج دليلًا نصيًا محددًا.","conclusion":"نثق بالنص بوعي لا بسذاجة، وندرس الفروق بهدوء واحترام.","code":"ISA","ch":40,"from":8,"to":8,"keywords":"تحريف مخطوطات نص أصلي"},{"id":"a2","cat":"شبهات حول الكتاب المقدس","topic":"التناقضات المزعومة","title":"هل في الكتاب تناقضات؟","question":"تُعرض أعداد وروايات مختلفة للحدث نفسه ويُقال إنها تناقضات تهدم الثقة.","textSays":"الكتاب يقدّم شهادات متعددة من زوايا مختلفة، ويطلب قراءة السياق والغرض قبل الحكم.","answer":"كثير مما يُسمى تناقضًا هو اختلاف تفصيل أو اختصار أو ترتيب أو تقريب عدد أو نسخ رقم في مخطوطة. الشهادات المستقلة تتفق في الجوهر وتختلف في بعض التفاصيل، وهذا متوقع في الرواية الصادقة. تبقى مواضع صعبة تستحق دراسة لغوية وتاريخية، والاعتراف بصعوبتها أصدق من إنكارها أو تضخيمها.","distinguish":"نص: الروايات كما هي. استنتاج: التوفيق المحتمل بينها. رأي: تفسير كل موضع صعب على حدة.","conclusion":"لا نبني إيماننا على تجاهل الأسئلة، بل على قراءة أمينة للكل.","code":"2TI","ch":3,"from":16,"to":17,"keywords":"تناقض اختلاف روايات أعداد"},{"id":"a3","cat":"شبهات حول الكتاب المقدس","topic":"التناقضات المزعومة","title":"لماذا تختلف روايات الأناجيل؟","question":"الأناجيل الأربعة لا تروي كل حدث بالكلمات نفسها، فهل أخطأ أحدها؟","textSays":"كل إنجيل شهادة موجهة لجمهور وغرض، ويوحنا يصرّح أنه اختار من آيات كثيرة ما كُتب ليؤمن القارئ.","answer":"الاختلاف في الاختيار والترتيب والتأكيد ليس كذبًا؛ أربعة شهود لحدث واحد يذكر كل منهم ما رآه وسمعه. الاتفاق على شخص يسوع وموته وقيامته هو القلب، والتفاصيل المتنوعة تكمّل الصورة. حين يبدو تعارض زمني أو عددي ندرسه في لغته وسياقه قبل إصدار حكم.","distinguish":"نص: تعدد الشهادات. استنتاج: أغراض الكتّاب. رأي: ترتيب بعض الأحداث بدقة.","conclusion":"أربع عدسات لشخص واحد، لا أربع قصص متناحرة.","code":"JHN","ch":20,"from":30,"to":31,"keywords":"أناجيل اختلاف شهود رواية"},{"id":"a4","cat":"شبهات حول الكتاب المقدس","topic":"العلم والتاريخ","title":"هل أخطأ الكتاب علميًا؟","question":"تُذكر عبارات عن الشمس والأرض ويُقال إنها تناقض العلم الحديث.","textSays":"الكتاب كتاب إعلان وخلاص يستخدم لغة البشر الظاهرية كما نقول اليوم: طلعت الشمس، دون ادعاء بحث فلكي.","answer":"يجب التمييز بين وصف ظاهري أو شعري وبين تعليم علمي مقصود. الكتاب لا يقدّم نفسه مرجع فيزياء، لكنه يعلن أن الخالق واحد وأن الخليقة منظمة وقابلة للفهم، وهو أساس شجع البحث العلمي تاريخيًا. بعض التأويلات القديمة أخطأت حين حمّلت النص ما لا يقوله، وخطأ المفسّر ليس خطأ النص.","distinguish":"نص: لغة وصفية في سياقها. استنتاج: علاقة الإيمان بالعلم. رأي: تأويل كل عبارة كونية.","conclusion":"نقرأ النص بنوعه الأدبي، ونحترم العلم في مجاله.","code":"PSA","ch":19,"from":1,"to":1,"keywords":"علم شمس أرض أخطاء علمية"},{"id":"a5","cat":"شبهات حول الكتاب المقدس","topic":"العلم والتاريخ","title":"هل الخروج وأريحا تاريخيان؟","question":"يُقال إن آثار الخروج وسقوط أريحا غير حاسمة، فهل القصة أسطورة؟","textSays":"الكتاب يربط إيمان إسرائيل بعمل الله في التاريخ، ويقدّم أسماء وأماكن وذاكرة جماعية طويلة.","answer":"الأدلة الأثرية للعصور القديمة جزئية بطبيعتها، وغياب دليل قاطع ليس دليل غياب. توجد نقاشات علمية حول التاريخ والحجم والمسار، ويجب عرضها بأمانة دون مبالغة من أي طرف. مركز الرسالة أن الله يحرر المستعبَدين ويدعوهم للعهد، وهو معنى لا يقوم على معول أثري واحد.","distinguish":"نص: رواية الخروج والعهد. استنتاج: قراءات أثرية متنافسة. رأي: تاريخ وحجم الحدث بدقة.","conclusion":"نميّز بين يقين الإيمان وحدود الحفريات.","code":"EXO","ch":20,"from":2,"to":2,"keywords":"خروج أريحا آثار تاريخ"},{"id":"a6","cat":"شبهات حول الكتاب المقدس","topic":"العنف والحروب","title":"كيف يأمر إله محبة بالحرب؟","question":"في العهد القديم حروب وأوامر قاسية، فكيف يتوافق ذلك مع محبة الله؟","textSays":"الكتاب يقدّم الله قدوسًا وعادلًا ورحيمًا معًا، ويروي تاريخ شعب في عالم عنيف، لا وصفة حرب لكل زمن.","answer":"أوامر الحرب في سياقها مرتبطة بعهد وأرض ودينونة محددة، وليست رخصة عامة للمؤمنين اليوم؛ فالعهد الجديد يأمر بمحبة الأعداء ويرفض الانتقام الشخصي. يبقى النص صعبًا أخلاقيًا ولا نجمّله، لكن قراءته ضمن إعلان متدرج يبلغ ذروته في المسيح تمنع تحويله إلى تبرير للعنف المعاصر.","distinguish":"نص: أوامر تاريخية محددة ومحبة الأعداء. استنتاج: تدرج الإعلان. رأي: تفاصيل كل حرب.","conclusion":"لا نستخدم الكتاب لتبرير كراهية أحد اليوم.","code":"MAT","ch":5,"from":43,"to":44,"keywords":"عنف حرب عهد قديم محبة أعداء"},{"id":"a7","cat":"شبهات حول الكتاب المقدس","topic":"العنف والحروب","title":"إبادة الكنعانيين: أين الرحمة؟","question":"أمر إبادة مدن كنعانية يبدو قاسيًا خصوصًا مع الأطفال، فكيف يُفهم؟","textSays":"النص يربط الدينونة بفساد طويل وعبادة أصنام، ويعلن أن الله لا يسرّ بموت الشرير بل برجوعه.","answer":"هذا من أصعب نصوص الكتاب ولا يصح التعامل معه بخفة. لاحظ أن اللغة الحربية القديمة تستخدم تعبيرات شاملة، وأن شعوبًا قيل إنها أُبيدت بقيت موجودة في الرواية نفسها، مما يدعو لقراءة أدبية حذرة. كما أن إسرائيل نفسها نالت الدينونة حين فسدت، فالمعيار ليس عرقيًا. يبقى سؤال الألم قائمًا ونعترف بحدود فهمنا.","distinguish":"نص: دينونة ورحمة معلنتان. استنتاج: لغة الحرب القديمة. رأي: حجم التنفيذ التاريخي.","conclusion":"نقرأ النص الصعب بتواضع، ولا نحوّله لسلاح ضد الناس.","code":"EZK","ch":33,"from":11,"to":11,"keywords":"كنعانيين إبادة رحمة دينونة"},{"id":"a8","cat":"شبهات حول الكتاب المقدس","topic":"المرأة","title":"هل يمنع الكتاب المرأة من الكلام؟","question":"نصوص عن صمت النساء تُستخدم لإسكات المرأة، فهل هذا تعليم دائم؟","textSays":"الكتاب نفسه يذكر نساء تنبأن وصلّين وعلّمن وخدمن، وبولس يوصي بنساء شريكات في الخدمة.","answer":"أوامر الصمت وردت في سياق كنائس محددة واضطراب وتعلّم، وتُقرأ مع بقية الشواهد لا ضدها. التفسيرات تختلف بين الكنائس، لكن إهانة المرأة أو اعتبارها أقل قيمة يناقض خلقها على صورة الله وكرامتها في المسيح. نعرض الخلاف بأمانة ولا نقدّم رأيًا كنسيًا كأنه النص نفسه.","distinguish":"نص: نساء خادمات ونصوص نظام محددة. استنتاج: سياق كورنثوس. رأي: حدود الدور الكنسي اليوم.","conclusion":"كرامة المرأة ثابتة، والخلاف التفسيري يُدار باحترام.","code":"GAL","ch":3,"from":28,"to":28,"keywords":"مرأة صمت خدمة بولس"},{"id":"a9","cat":"شبهات حول الكتاب المقدس","topic":"المرأة","title":"هل خضوع المرأة يعني دونيتها؟","question":"يُقال إن تعليم الخضوع يجعل المرأة أقل من الرجل في القيمة والحقوق.","textSays":"النص يربط العلاقة الزوجية بمحبة المسيح الباذلة للكنيسة، ويأمر الرجل أن يحب ويضحي لا أن يتسلط.","answer":"الخضوع في سياقه ليس إلغاء عقل أو كرامة أو أمان، ولا يبرر عنفًا أو إكراهًا أبدًا. الصورة الكتابية شراكة وتكامل ومسؤولية متبادلة أمام الله، وأي استخدام للنص لتبرير الإيذاء انحراف عنه. تختلف الكنائس في تطبيق الأدوار، لكنها لا تملك أن تنقص قيمة المرأة.","distinguish":"نص: محبة باذلة وكرامة الخلق. استنتاج: شكل الشراكة. رأي: تطبيقات كنسية مختلفة.","conclusion":"لا كرامة تُنتقص باسم النص.","code":"EPH","ch":5,"from":25,"to":25,"keywords":"مرأة خضوع زواج كرامة"},{"id":"a10","cat":"شبهات حول الكتاب المقدس","topic":"العبودية والمجتمع","title":"لماذا لم يلغِ الكتاب العبودية فورًا؟","question":"توجد قوانين تنظم العبودية ورسائل تخاطب العبيد، فهل يقرّها الله؟","textSays":"الخلق على صورة الله والخروج من العبودية ومساواة المؤمنين في المسيح بذور تهدم منطق الاستعباد.","answer":"الكتاب تعامل مع واقع اجتماعي قائم فنظّم وحدّ من القسوة وفتح باب الحرية، ورسالة فليمون تعيد العبد أخًا محبوبًا لا أداة. الإلغاء التاريخي احتاج قرونًا ومؤمنين استندوا لهذه البذور. الاعتراف بأن النص لم يصدر قانون إلغاء فوري أصدق من ادعاء أنه فعل، وقراءته الكاملة تدفع لكرامة كل إنسان.","distinguish":"نص: كرامة الإنسان والأخوة. استنتاج: مسار تاريخي للإلغاء. رأي: سرعة التغيير الاجتماعي.","conclusion":"من صورة الله تبدأ حرية الإنسان وكرامته.","code":"PHM","ch":1,"from":16,"to":16,"keywords":"عبودية عبيد حرية فليمون"},{"id":"a11","cat":"شبهات حول الكتاب المقدس","topic":"المرأة","title":"تعدد الزوجات في العهد القديم؟","question":"آباء وملوك تزوجوا أكثر من واحدة، فهل هذا مثال يُقتدى به؟","textSays":"الخلق يقدّم رجلًا وامرأة جسدًا واحدًا، ويسوع يرجع لهذا الأصل حين يُسأل عن الزواج.","answer":"رواية الكتاب لفعل لا تعني إقراره؛ قصص التعدد مليئة بالغيرة والألم والانقسام. الناموس نظّم واقعًا قائمًا وحدّ من ظلمه، لكن المثال المعلن من البدء وحدة الزواج وأمانته. نقرأ القصص بثمارها لا بعناوينها فقط.","distinguish":"نص: أصل الزواج الواحد. استنتاج: ثمار التعدد في الروايات. رأي: تفاصيل قانونية قديمة.","conclusion":"ما رواه الكتاب ليس دائمًا ما أوصى به.","code":"GEN","ch":2,"from":24,"to":24,"keywords":"تعدد زوجات زواج"},{"id":"a12","cat":"شبهات حول الكتاب المقدس","topic":"المرأة","title":"ماذا يقول الكتاب عن الطلاق؟","question":"هل الطلاق ممنوع مطلقًا، وماذا عن العنف والخيانة والهجر؟","textSays":"يسوع يشدد على قدسية العهد ويرجع لأصل الخلق، والرسائل تعالج حالات هجر وانكسار واقعية.","answer":"المبدأ: الزواج عهد لا يُكسر بخفة. لكن سلامة الإنسان ليست ثانوية، والعنف خطية تستوجب حماية وتدخلًا لا صمتًا. تختلف الكنائس في حدود السماح بالطلاق والزواج ثانية، فيُعرض الخلاف بأمانة وتُعالج كل حالة رعويًا وقانونيًا بحكمة.","distinguish":"نص: قدسية العهد. استنتاج: معالجة الحالات المنكسرة. رأي: حدود التطبيق الكنسي.","conclusion":"نحمي العهد ونحمي الإنسان معًا.","code":"MAT","ch":19,"from":6,"to":6,"keywords":"طلاق زواج عنف هجر"},{"id":"a13","cat":"شبهات حول الكتاب المقدس","topic":"الألم والشر","title":"هل الجحيم عقاب أبدي ظالم؟","question":"كيف يكون عقابًا أبديًا على حياة محدودة، وهل يتوافق مع محبة الله؟","textSays":"الكتاب يحذر من دينونة حقيقية وانفصال عن الله، ويعلن أن الله لا يشاء هلاك أحد بل توبته.","answer":"الصور الكتابية عن الجحيم قوية ورمزية جزئيًا، وتفسير طبيعته ومدته موضع خلاف بين المؤمنين أنفسهم. القلب المعلن: رفض الله له عواقب خطيرة، والله عادل ومحب ويقدّم الخلاص. لا نستخدم الجحيم للتهديد والتلاعب، ولا نخفف تحذير النص حتى يختفي.","distinguish":"نص: دينونة ورغبة الله في التوبة. استنتاج: طبيعة العقاب. رأي: تفاصيل رمزية ومدة.","conclusion":"نعلن العدل والرحمة معًا دون تخويف رخيص.","code":"2PE","ch":3,"from":9,"to":9,"keywords":"جحيم عقاب أبدي دينونة"},{"id":"a14","cat":"شبهات حول الكتاب المقدس","topic":"الألم والشر","title":"لماذا يتألم الأبرياء؟","question":"أطفال ومرضى ومظلومون يتألمون، فأين الله العادل المحب؟","textSays":"الكتاب لا يقدّم معادلة باردة، بل يصرخ مع المتألم في المزامير وأيوب، ويقدّم مسيحًا متألمًا معنا.","answer":"الألم ثمرة عالم منكسر وحرية بشرية وطبيعة ساقطة، وليس دائمًا عقابًا شخصيًا؛ يسوع رفض ربط كل مصيبة بخطية صاحبها. لا نملك تفسيرًا لكل حالة، والجواب المسيحي حضور ومواساة ورجاء قيامة قبل أن يكون شرحًا. من يقول للمتألم كلامًا قاسيًا باسم الله يسيء لله وللإنسان.","distinguish":"نص: صراخ المتألم وحضور المسيح. استنتاج: أسباب عامة للألم. رأي: سبب حالة بعينها.","conclusion":"عند الألم نقدّم الحضور قبل التفسير.","code":"JHN","ch":9,"from":3,"to":3,"keywords":"ألم أبرياء مرض ظلم أيوب"},{"id":"a15","cat":"شبهات حول الكتاب المقدس","topic":"الألم والشر","title":"من أين جاء الشر إن كان الله صالحًا؟","question":"إن خلق الله كل شيء، فهل خلق الشر أيضًا؟","textSays":"الخلق وُصف بأنه حسن، والشر دخل بعصيان وحرية مخلوقات رفضت الخير.","answer":"الشر في الفهم المسيحي ليس مادة خلقها الله، بل فساد للخير وانحراف إرادة. حرية حقيقية تعني إمكان الرفض، ولو منع الله كل رفض لانتفت المحبة الحرة. يبقى توقيت سماح الله وحدوده سرًا جزئيًا، لكن الصليب يعلن أن الله لا يقف بعيدًا عن الشر بل يواجهه ويغلبه.","distinguish":"نص: خلق حسن وعصيان الإنسان. استنتاج: طبيعة الشر كفساد. رأي: تفاصيل نشأة الشر الملائكي.","conclusion":"الله مصدر الخير، والشر دخيل سيُهزم.","code":"GEN","ch":1,"from":31,"to":31,"keywords":"شر أصل خطية حرية"},{"id":"a16","cat":"شبهات حول الكتاب المقدس","topic":"الخلق والعلم","title":"الخلق أم التطور؟","question":"هل يجب الاختيار بين الكتاب والعلم في أصل الإنسان والكون؟","textSays":"الكتاب يعلن أن الله الخالق وأن الإنسان على صورته وله كرامة ومسؤولية، وهو إعلان معنى وغاية.","answer":"المؤمنون يختلفون: خلق خاص، تطور موجّه، قراءات أدبية لأيام التكوين. العلم يصف آليات قابلة للقياس، والإيمان يجيب عن المصدر والغاية والقيمة. لا نقدّم رأيًا واحدًا كأنه عقيدة خلاص، ولا نجعل الإنسان مجرد صدفة بلا معنى. الحوار الصادق يحترم النص والمختبر معًا.","distinguish":"نص: الله خالق والإنسان مكرّم. استنتاج: علاقة الآلية بالغاية. رأي: نموذج الأصل وتوقيته.","conclusion":"الخلاف في الآلية لا يلغي الخالق ولا كرامة الإنسان.","code":"GEN","ch":1,"from":27,"to":27,"keywords":"خلق تطور أصل إنسان"},{"id":"a17","cat":"شبهات حول الكتاب المقدس","topic":"الخلق والعلم","title":"أيام التكوين وعمر الأرض؟","question":"هل الأيام حرفية وعمر الأرض آلاف السنين فقط؟","textSays":"تكوين 1 نص منظم شعري البنية يعلن سيادة الله وترتيب الخليقة ويوم الراحة.","answer":"قراءات متعددة: أيام حرفية، عصور طويلة، إطار أدبي. النص لا يقدّم تاريخًا جيولوجيًا مفصلًا، والأنساب لا تُستخدم دائمًا كآلة حاسبة. العقيدة الثابتة: الله خلق وكل شيء له وبه، أما العمر والآلية فموضع بحث واجتهاد.","distinguish":"نص: الله خالق الكل. استنتاج: بنية النص الأدبية. رأي: طول الأيام وعمر الأرض.","conclusion":"لا نحوّل اجتهادًا زمنيًا إلى امتحان إيمان.","code":"COL","ch":1,"from":16,"to":16,"keywords":"أيام تكوين عمر أرض"},{"id":"a18","cat":"شبهات حول الكتاب المقدس","topic":"الخلق والعلم","title":"هل حدث طوفان عالمي؟","question":"رواية الطوفان تشبه قصص شعوب أخرى، فهل هي أسطورة مقتبسة؟","textSays":"الكتاب يقدّم الطوفان دينونة ورحمة وعهدًا مع نوح والخليقة.","answer":"تشابه روايات الطوفان في الشرق القديم معروف، والتفسيرات تختلف: حدث عالمي، إقليمي واسع، أو رواية لاهوتية بلغة عصرها. لا نخترع أدلة جيولوجية ولا نهرب من الأسئلة. رسالة النص الثابتة: الله يدين الشر ويحفظ حياة ويقيم عهدًا، وهي رسالة تُقرأ مع دراسة التاريخ بأمانة.","distinguish":"نص: دينونة وعهد. استنتاج: علاقة الروايات القديمة. رأي: نطاق الطوفان الجغرافي.","conclusion":"نميّز رسالة النص عن حدود إعادة بناء الحدث.","code":"GEN","ch":9,"from":13,"to":13,"keywords":"طوفان نوح أسطورة"},{"id":"a19","cat":"شبهات حول الكتاب المقدس","topic":"المعجزات","title":"يونان والحوت: معقول؟","question":"ابتلاع حوت لإنسان وبقاؤه حيًا يبدو مستحيلًا، فهل القصة رمزية؟","textSays":"يسوع أشار لآية يونان وربطها بموته وقيامته، والنص يقدّم يونان نبيًا مرسلًا لنينوى.","answer":"النص يقول سمكة عظيمة لا يحدد نوعها علميًا. إن كان الله موجودًا فالمعجزة ممكنة من حيث المبدأ، وإن لم يكن فكل معجزة مستحيلة سلفًا؛ الخلاف فلسفي قبل أن يكون بيولوجيًا. بعضهم يقرأ السفر تعليميًا رمزيًا، لكن إشارة يسوع تجعل التعامل معه بجدية واجبًا.","distinguish":"نص: إشارة يسوع ليونان. استنتاج: إمكان المعجزة. رأي: نوع السمكة وتفاصيل البقاء.","conclusion":"السؤال الأعمق: هل يوجد إله يقدر؟","code":"MAT","ch":12,"from":40,"to":40,"keywords":"يونان حوت سمكة معجزة"},{"id":"a20","cat":"شبهات حول الكتاب المقدس","topic":"المعجزات","title":"هل المعجزات خرافة؟","question":"العلم يفسر الظواهر بقوانين، فلماذا نصدق معجزات قديمة؟","textSays":"الكتاب يقدّم المعجزة علامة على ملكوت الله، لا استعراضًا ولا بديلًا عن الطب والعقل.","answer":"القانون الطبيعي يصف المعتاد، والمعجزة ادعاء حدث استثنائي بفعل الله، فلا تُدحض بمجرد تسميتها مستحيلة. تُفحص الشهادات تاريخيًا، ولا تُقبل كل قصة عجيبة بلا تمييز. الإيمان المسيحي يقوم على قيامة يسوع أولًا، لا على كل رواية شعبية.","distinguish":"نص: علامات الملكوت. استنتاج: إمكان الاستثناء الإلهي. رأي: كل رواية معجزة بعينها.","conclusion":"نصدق بتمييز، لا بسذاجة ولا بإنكار مسبق.","code":"ACT","ch":2,"from":22,"to":22,"keywords":"معجزات خرافة علم"},{"id":"a21","cat":"شبهات حول الكتاب المقدس","topic":"النبوات","title":"هل كُتبت النبوات بعد الحدث؟","question":"يُقال إن نبوات دقيقة كُتبت بعد وقوعها لتظهر إعجازية.","textSays":"الكتاب يربط النبوة بأمانة الله ووعوده، وبعض النصوص مؤرخة قبل أحداثها بمخطوطات وشهادات.","answer":"كل نبوة تُدرس على حدة: تاريخ النص، وضوح الإشارة، وسياقها الأصلي، واحتمال تحققها الذاتي. التعميم من الطرفين ضعيف. مخطوطات البحر الميت أثبتت قدم نصوص كثيرة قبل المسيح، لكنها لا تحسم كل تفسير. الأمانة تقتضي عرض القوي والضعيف معًا.","distinguish":"نص: وعود الله. استنتاج: تأريخ المخطوطات. رأي: تطبيق نبوة بعينها.","conclusion":"لا نبالغ في الدليل ولا نهرب منه.","code":"ISA","ch":46,"from":10,"to":10,"keywords":"نبوات بعد حدث مخطوطات"},{"id":"a22","cat":"شبهات حول الكتاب المقدس","topic":"القيامة","title":"تناقض شهود القيامة؟","question":"روايات القيامة تختلف في عدد النساء والملائكة والترتيب، فهل اختُلقت؟","textSays":"كل الروايات تتفق أن القبر وُجد فارغًا وأن يسوع ظهر حيًا لتلاميذه.","answer":"اختلاف التفاصيل مع اتفاق الجوهر نمط شهادات مستقلة، لا نص منسوخ متفق عليه. شهادة النساء أولًا كانت محرجة ثقافيًا، فاختلاقها غير مرجح. تبقى محاولات ترتيب صباح القيامة اجتهادية، لكن قلب الادعاء واحد وقابل للفحص التاريخي.","distinguish":"نص: قبر فارغ وظهورات. استنتاج: استقلال الشهادات. رأي: ترتيب الزيارات الدقيق.","conclusion":"اتفاق الجوهر أهم من تطابق كل تفصيل.","code":"1CO","ch":15,"from":3,"to":4,"keywords":"قيامة شهود نساء ملائكة"},{"id":"a23","cat":"شبهات حول الكتاب المقدس","topic":"القيامة","title":"جسد القيامة: مادي أم روحي؟","question":"هل قام يسوع بجسد حقيقي أم ظهر كروح ورؤيا؟","textSays":"الأناجيل تذكر جسدًا يُلمس ويأكل، وبولس يتكلم عن جسد ممجد غير فاسد.","answer":"القيامة المسيحية ليست عودة لحياة عادية ولا هروب روح من جسد، بل جسد حقيقي متحوّل. لذلك هي رجاء للخليقة كلها لا للروح فقط. تفاصيل طبيعة الجسد الممجد تتجاوز خبرتنا، والنص يستخدم تشبيه البذرة ليقرّب لا ليشرح كل شيء.","distinguish":"نص: جسد حقيقي ممجد. استنتاج: استمرارية وتحول. رأي: فيزياء الجسد الممجد.","conclusion":"القيامة انتصار للحياة لا هروب منها.","code":"1CO","ch":15,"from":42,"to":44,"keywords":"جسد قيامة روح مادي"},{"id":"a24","cat":"شبهات حول الكتاب المقدس","topic":"لاهوت المسيح","title":"هل قال يسوع أنا الله؟","question":"لا توجد عبارة حرفية بهذه الصيغة، فهل لاهوته اختراع لاحق؟","textSays":"يسوع غفر الخطايا، وقبل السجود، وتكلم بسلطان الشريعة، واستخدم أنا هو، وأعلن وحدته مع الآب.","answer":"السؤال ليس عن صيغة واحدة بل عن مجموع الأقوال والأعمال ورد فعل سامعيه الذين فهموا ادعاءه وحاولوا رجمه. الكنيسة صاغت لاحقًا لغة دقيقة لما آمنت به من البدء. نعرض الشواهد بسياقها ولا ننتقي آية واحدة معزولة.","distinguish":"نص: أقوال يسوع وأعماله. استنتاج: فهم السامعين. رأي: صياغات لاهوتية لاحقة.","conclusion":"لاهوت المسيح يُقرأ من الصورة الكاملة.","code":"JHN","ch":10,"from":30,"to":30,"keywords":"يسوع الله أنا هو لاهوت"},{"id":"a25","cat":"شبهات حول الكتاب المقدس","topic":"الثالوث","title":"الثالوث: واحد أم ثلاثة؟","question":"كيف يكون الله واحدًا وثلاثة دون تناقض رياضي؟","textSays":"الكتاب يعلن إلهًا واحدًا، ويقدّم الآب والابن والروح القدس أشخاصًا متميزين يعملون معًا.","answer":"الثالوث لا يعني ثلاثة آلهة ولا إلهًا واحدًا بثلاثة أقنعة. اللغة البشرية تقرّب سرًا: جوهر واحد وثلاثة أقانيم. التشبيهات كلها ناقصة وتُستخدم بحذر. العقيدة وُلدت من قراءة النص كله: وحدانية الله ولاهوت الابن والروح وتمايزهما.","distinguish":"نص: وحدانية وتمايز الآب والابن والروح. استنتاج: صياغة الأقانيم. رأي: التشبيهات التوضيحية.","conclusion":"سرّ يُعبد بتواضع لا معادلة تُختزل.","code":"DEU","ch":6,"from":4,"to":4,"keywords":"ثالوث واحد ثلاثة أقانيم"},{"id":"a26","cat":"شبهات حول الكتاب المقدس","topic":"لاهوت المسيح","title":"ابن الله: هل وُلد من الله جسديًا؟","question":"لقب ابن الله يُفهم أحيانًا ولادة جسدية، فما معناه الكتابي؟","textSays":"الكتاب ينفي تشبيه الله بالبشر، ويقدّم الابن أزليًا مع الآب، مولودًا لا مخلوقًا في صياغة الكنيسة.","answer":"ابن في اللغة الكتابية قد تعني الطبيعة والمكانة والعلاقة، لا تناسلًا جسديًا. ميلاد يسوع من مريم هو تجسد الابن الأزلي إنسانًا، لا بداية وجوده. احترام معتقدات الآخرين يقتضي شرح ما نؤمن به فعلًا لا ما يُنسب إلينا خطأ.","distinguish":"نص: أزلية الكلمة وتجسده. استنتاج: معنى البنوة. رأي: مصطلحات شرحية.","conclusion":"بنوة المسيح علاقة أزلية لا ولادة جسدية.","code":"JHN","ch":1,"from":1,"to":1,"keywords":"ابن الله ولادة تجسد"},{"id":"a27","cat":"شبهات حول الكتاب المقدس","topic":"الخلاص","title":"لماذا الصليب والدم؟","question":"لماذا لا يغفر الله بكلمة دون موت المسيح؟","textSays":"الكتاب يقدّم الصليب محبة وعدلًا معًا: الله يتحمل كلفة الغفران بدل أن يتجاهل الشر.","answer":"الغفران الحقيقي ليس إنكار الأذى؛ من يغفر يتحمل الخسارة. في الصليب لا يعاقب الله بريئًا غريبًا، بل الله نفسه في المسيح يحمل خطية العالم. نظريات الكفارة متعددة الصور: فداء ومصالحة وانتصار وذبيحة، وكلها تشير لعمل واحد. الدم لغة حياة مبذولة لا تعطش للعنف.","distinguish":"نص: محبة الله وبذل المسيح. استنتاج: صور الكفارة. رأي: ترتيب النظريات.","conclusion":"الصليب عدل لا يلغي الرحمة ورحمة لا تلغي العدل.","code":"ROM","ch":5,"from":8,"to":8,"keywords":"صليب دم كفارة غفران"},{"id":"a28","cat":"شبهات حول الكتاب المقدس","topic":"الخلاص","title":"إيمان بلا أعمال: رخصة للخطية؟","question":"إن كان الخلاص بالإيمان، فلماذا يعمل المؤمن صالحًا؟","textSays":"بولس يعلن التبرير بالإيمان، ويعقوب يحذر من إيمان ميت بلا ثمر.","answer":"الإيمان الحي يثمر أعمالًا كما تثمر الشجرة الحية؛ الأعمال نتيجة الخلاص ودليله لا ثمنه. من يستخدم النعمة رخصة للشر لم يفهم النعمة. بولس ويعقوب يعالجان خطأين متقابلين: الاتكال على الأعمال، وادعاء إيمان بلا تغيير.","distinguish":"نص: تبرير بالإيمان وثمر الأعمال. استنتاج: علاقة السبب بالنتيجة. رأي: صياغات مدارس لاهوتية.","conclusion":"نخلص بالإيمان وحده، والإيمان الحي لا يبقى وحده.","code":"JAS","ch":2,"from":17,"to":17,"keywords":"إيمان أعمال نعمة يعقوب"},{"id":"a29","cat":"شبهات حول الكتاب المقدس","topic":"الخلاص","title":"أعمال غير المؤمن الصالحة؟","question":"إنسان صالح لا يؤمن بالمسيح، هل تذهب أعماله سدى؟","textSays":"الكتاب يكرم الخير أين وجد، ويعلن أن الخلاص عطية الله بالمسيح لا أجر استحقاق.","answer":"لا نحتقر خير أحد ولا نحكم على مصير شخص بعينه؛ الدينونة لله العادل الرحيم. السؤال الكتابي أعمق من مقارنة أخلاقية: حاجة الإنسان لمصالحة مع الله وتجديد قلب. نعرض الإيمان باحترام دون ادعاء أن المؤمنين أفضل أخلاقيًا دائمًا.","distinguish":"نص: الخلاص عطية والدينونة لله. استنتاج: قيمة الخير العام. رأي: مصير أفراد بعينهم.","conclusion":"نكرم الخير ونترك الحكم الأخير لله.","code":"EPH","ch":2,"from":8,"to":9,"keywords":"أعمال صالحة غير مؤمن خلاص"},{"id":"a30","cat":"شبهات حول الكتاب المقدس","topic":"المعمودية","title":"معمودية الأطفال أم المؤمنين؟","question":"هل تُعمَّد الأطفال أم فقط من يؤمن ويعترف؟","textSays":"العهد الجديد يربط المعمودية بالتوبة والإيمان والاعتراف، وتُمارس بالتغطيس للمؤمنين.","answer":"رأي آخر يستند لعهد الختان وعماد بيوت كاملة، وهو رأي/اجتهاد. الخلاف قديم ومحترم بين مؤمنين، لكن ما يقوله النص عندنا: معمودية المؤمن بالتغطيس طاعة وشهادة لا وسيلة خلاص بذاتها. لا نجعل الخلاف سبب احتقار لأي كنيسة.","distinguish":"نص: إيمان ثم معمودية في أمثلة كثيرة. استنتاج: ممارسة الكنيسة الأولى. رأي: عماد الأطفال.","conclusion":"المعمودية شهادة إيمان حي.","code":"ACT","ch":8,"from":36,"to":37,"keywords":"معمودية أطفال تغطيس مؤمنين"},{"id":"a31","cat":"شبهات حول الكتاب المقدس","topic":"القانونية","title":"أسفار محذوفة وأبوكريفا؟","question":"هل حذفت الكنيسة أسفارًا من الكتاب تخفي الحقيقة؟","textSays":"قانون العهد الجديد تشكل بمعايير: رسولية وقدم وقبول الكنائس واتساق التعليم.","answer":"كتب أبوكريفية وأناجيل متأخرة موجودة ومعروفة وتُدرس تاريخيًا، لا سر مخفي. بعضها متأخر قرونًا ومختلف المضمون. الأسفار القانونية الثانية تختلف الكنائس في اعتبارها، ونعرض ذلك بأمانة. السؤال: ما معيار القبول؟ لا: هل توجد كتابات قديمة أخرى؟","distinguish":"نص: شهادة الرسل. استنتاج: معايير القانونية. رأي: قيمة كتابات غير قانونية.","conclusion":"لا أسرار مخفية، بل معايير معلنة للفحص.","code":"LUK","ch":1,"from":1,"to":4,"keywords":"أبوكريفا أسفار محذوفة قانونية"},{"id":"a32","cat":"شبهات حول الكتاب المقدس","topic":"التحريف والمخطوطات","title":"ترجمات مختلفة: أيها الصحيحة؟","question":"الترجمات تختلف في كلمات وآيات، فأي نسخة هي كلمة الله؟","textSays":"النصوص الأصلية عبرية وآرامية ويونانية، والترجمة نقل أمين للمعنى بلغة أخرى.","answer":"اختلاف الترجمات طبيعي بين حرفية وتفسيرية، وبعض الفروق من مخطوطات مختلفة تُذكر في الهوامش. فاندايك مرجعنا العربي للاقتباس، ومقارنة الترجمات تساعد الفهم لا تهدمه. لا ترجمة معصومة بذاتها، والأمانة تُقاس بقربها من الأصل ووضوحها.","distinguish":"نص: أصول لغوية متعددة. استنتاج: منهج الترجمة. رأي: تفضيل ترجمة بعينها.","conclusion":"نقارن الترجمات لنفهم، لا لنضيع.","code":"NEH","ch":8,"from":8,"to":8,"keywords":"ترجمات فاندايك اختلاف نسخ"},{"id":"a33","cat":"شبهات حول الكتاب المقدس","topic":"العنف والحروب","title":"هل أمر الله بالكذب والسرقة؟","question":"خروج بني إسرائيل بأمتعة المصريين وقصص خداع تبدو أمرًا بالسرقة والكذب.","textSays":"النص يقدّم خروجًا من عبودية وتعويضًا عن سنين سخرة، ويميز بين رواية فعل وأمر أخلاقي عام.","answer":"طلب الأمتعة في سياقه تعويض عبيد محررين ووداع، لا سرقة ليلية. قصص الخداع تُروى بثمارها ولا تُجعل قاعدة؛ وصية لا تكذب ولا تسرق ثابتة. قراءة السياق تمنع تحويل قصة تاريخية لرخصة أخلاقية.","distinguish":"نص: وصايا الصدق والأمانة. استنتاج: سياق الخروج. رأي: تقييم أفعال أشخاص بعينهم.","conclusion":"السياق يحفظ النص من سوء الاستخدام.","code":"EXO","ch":20,"from":15,"to":16,"keywords":"سرقة كذب مصريين خروج"},{"id":"a34","cat":"شبهات حول الكتاب المقدس","topic":"العنف والحروب","title":"مزامير اللعنات والانتقام؟","question":"مزامير تدعو على الأعداء بقسوة، فهل تليق بصلاة المؤمن؟","textSays":"المزامير صلوات متألمين يسلّمون الانتقام لله بدل تنفيذه بأيديهم.","answer":"لغة اللعنة صرخة مظلوم أمام القاضي العادل، لا إذن بكراهية شخصية اليوم. يسوع علّم الصلاة للأعداء، فنقرأ المزامير بصدق الألم وبنور المسيح. إخفاء الغضب عن الله ليس قداسة؛ تسليمه له بداية شفاء.","distinguish":"نص: صراخ المظلوم ومحبة الأعداء. استنتاج: وظيفة اللعنات. رأي: استخدامها في العبادة اليوم.","conclusion":"نسلّم الانتقام لله ولا نمارسه.","code":"ROM","ch":12,"from":19,"to":19,"keywords":"مزامير لعنات انتقام أعداء"},{"id":"a35","cat":"شبهات حول الكتاب المقدس","topic":"تعدد الأديان","title":"طريق واحد وسط أديان كثيرة؟","question":"أليس ادعاء طريق واحد للخلاص تعصبًا ضد أتباع أديان أخرى؟","textSays":"يسوع قدّم نفسه الطريق والحق والحياة، والرسل أعلنوا الخلاص باسمه.","answer":"احترام الأشخاص واجب، واختلاف المعتقدات حقيقة لا تُلغى بالمجاملة. كل دين تقريبًا يحمل ادعاءات حصرية في جوهره. المسيحي يشهد بما يؤمن به بلطف ودون إكراه، ويترك الدينونة لله، ويخدم جاره أيًا كان معتقده.","distinguish":"نص: ادعاء يسوع والرسل. استنتاج: معنى الحصرية. رأي: مصير أفراد بعينهم.","conclusion":"نشهد للحق بمحبة ودون إكراه.","code":"JHN","ch":14,"from":6,"to":6,"keywords":"أديان طريق واحد تعصب"},{"id":"a36","cat":"شبهات حول الكتاب المقدس","topic":"الخلاص","title":"من لم يسمع بالإنجيل؟","question":"ماذا عن من عاش ومات دون أن يسمع عن المسيح؟","textSays":"الكتاب يعلن أن الله عادل ورحيم، وأن الخليقة والضمير يشهدان، والدينونة بحسب النور المعطى.","answer":"لا نملك قائمة أسماء ولا نحكم على مصير أفراد. آراء المؤمنين تختلف في كيفية عمل نعمة الله خارج السماع الصريح، لكنهم يتفقون أن الخلاص بالمسيح وأن الله لا يظلم أحدًا. هذا يدفعنا للكرازة لا للامبالاة، وللتواضع لا للجزم بما لم يُعلن.","distinguish":"نص: عدل الله وشهادة الضمير. استنتاج: دينونة بحسب النور. رأي: آلية النعمة لمن لم يسمع.","conclusion":"نثق بعدل الله ورحمته ونكرز بمحبة.","code":"ROM","ch":2,"from":14,"to":15,"keywords":"لم يسمع إنجيل مصير ضمير"},{"id":"a37","cat":"دفاعيات","topic":"وجود الله","title":"هل لوجود الله دليل؟","question":"هل الإيمان بالله قفزة بلا عقل، أم توجد أسباب معقولة؟","textSays":"الكتاب يبدأ بالله الخالق ويقدّم الخليقة شاهدة على قدرته وطبيعته.","answer":"حجج متعددة تتكامل: بداية الكون وسببها، ضبط قوانينه للحياة، وجود وعي وأخلاق ومعنى. أي حجة وحدها قد تُناقش، لكن اجتماعها يجعل الإيمان موقفًا عقلانيًا لا هروبًا من التفكير. الإيمان المسيحي لا يقف عند خالق مجهول، بل يتعرف عليه في المسيح.","distinguish":"نص: الخليقة تشهد. استنتاج: حجج فلسفية وعلمية. رأي: قوة كل حجة منفردة.","conclusion":"العقل يقود للسؤال، والمسيح يقدّم الجواب.","code":"ROM","ch":1,"from":20,"to":20,"keywords":"وجود الله دليل خالق"},{"id":"a38","cat":"دفاعيات","topic":"وجود الله","title":"السبب الأول والكون","question":"إن كان لكل شيء سبب، فمن خلق الله؟","textSays":"الكتاب يقدّم الله أزليًا غير مخلوق، مصدر كل موجود.","answer":"حجة السبب لا تقول إن لكل شيء سببًا، بل إن ما يبدأ يحتاج سببًا. الكون بدأ وتغيّر، فيحتاج تفسيرًا خارج سلسلة الحوادث. الله في الإيمان ليس حلقة أولى داخل السلسلة، بل أساسها الأزلي. سؤال من خلق الله يفترض أنه مخلوق، وهو ما لا يقوله الإيمان.","distinguish":"نص: أزلية الله. استنتاج: مبدأ السببية. رأي: نماذج بداية الكون.","conclusion":"الله ليس جزءًا من الخليقة بل خالقها.","code":"PSA","ch":90,"from":2,"to":2,"keywords":"سبب أول من خلق الله كون"},{"id":"a39","cat":"دفاعيات","topic":"وجود الله","title":"الضبط الدقيق للحياة","question":"هل قوانين الكون المضبوطة للحياة صدفة؟","textSays":"المزامير ترى في السماوات إعلانًا لمجد الله وعمل يديه.","answer":"ثوابت فيزيائية كثيرة لو تغيرت قليلًا لاستحالت الحياة كما نعرفها. تفسيرات متنافسة: صدفة، أكوان متعددة، تصميم. الضبط لا يثبت وحده كل العقيدة، لكنه يجعل التصميم تفسيرًا معقولًا يستحق النظر لا السخرية.","distinguish":"نص: مجد الله في الخليقة. استنتاج: قراءة الضبط. رأي: تفسيرات كونية بديلة.","conclusion":"نظام الكون يدعو للتأمل لا للصدفة العمياء.","code":"PSA","ch":19,"from":1,"to":1,"keywords":"ضبط دقيق تصميم كون"},{"id":"a40","cat":"دفاعيات","topic":"الأخلاق","title":"من أين تأتي الأخلاق؟","question":"إن لم يوجد الله، أليست الأخلاق مجرد ذوق وتطور؟","textSays":"الإنسان مخلوق على صورة الله، والضمير يشهد لقانون مكتوب في القلب.","answer":"نعرف أن تعذيب الأبرياء خطأ لا مجرد غير مفيد. الأخلاق الموضوعية تحتاج أساسًا أعمق من التفضيل الشخصي، والإيمان يقدّمه في طبيعة الله الصالحة. غير المؤمنين يمارسون الخير حقيقة، والسؤال عن أساس الحكم لا عن أخلاق أشخاص.","distinguish":"نص: صورة الله والضمير. استنتاج: أساس القيم. رأي: نظريات أخلاقية منافسة.","conclusion":"الخير حقيقي لأن مصدره حقيقي.","code":"ROM","ch":2,"from":15,"to":15,"keywords":"أخلاق ضمير موضوعية"},{"id":"a41","cat":"دفاعيات","topic":"موثوقية النصوص","title":"موثوقية المخطوطات","question":"هل نملك نص العهد الجديد كما كُتب أصلًا؟","textSays":"الرسائل والأناجيل انتشرت مبكرًا واقتُبست وتُرجمت وحُفظت في كنائس متعددة.","answer":"آلاف المخطوطات اليونانية والترجمات والاقتباسات تجعل العهد الجديد من أفضل النصوص القديمة توثيقًا بالمقارنة. الفروق موجودة ومعلنة في الطبعات النقدية، وأغلبها لا يمس عقيدة. الثقة هنا تاريخية قابلة للفحص، لا ادعاء أن كل ناسخ معصوم.","distinguish":"نص: انتشار الشهادة مبكرًا. استنتاج: نقد نصي مقارن. رأي: قراءات مخطوطية بعينها.","conclusion":"نص محفوظ بكثرة الشهود لا بنسخة وحيدة.","code":"2PE","ch":1,"from":16,"to":16,"keywords":"مخطوطات موثوقية عهد جديد"},{"id":"a42","cat":"دفاعيات","topic":"موثوقية النصوص","title":"هل كتّاب الأناجيل شهود عيان؟","question":"كُتبت الأناجيل بعد عقود، فهل هي ذكريات موثوقة أم أساطير نامية؟","textSays":"لوقا يصرّح أنه تتبع كل شيء بتدقيق من شهود عيان وخدام للكلمة.","answer":"عقود قليلة في ثقافة شفوية حافظة، مع شهود أحياء يمكن مساءلتهم، زمن قصير لنشأة أسطورة تمحو الذاكرة. تفاصيل محرجة وأسماء وأماكن محددة تدعم القرب من الأحداث. التأريخ الدقيق لكل إنجيل موضع بحث، لكنه ضمن جيل الشهود لا بعد قرون.","distinguish":"نص: منهج لوقا المعلن. استنتاج: ذاكرة جماعية مبكرة. رأي: سنة كتابة كل إنجيل.","conclusion":"شهادة قريبة من الحدث لا أسطورة بعيدة.","code":"LUK","ch":1,"from":2,"to":3,"keywords":"شهود عيان أناجيل تاريخ"},{"id":"a43","cat":"دفاعيات","topic":"القيامة تاريخيًا","title":"القيامة: ما الدليل التاريخي؟","question":"هل توجد أسباب تاريخية لتصديق قيامة يسوع؟","textSays":"بولس يسلّم تقليدًا مبكرًا: مات ودُفن وقام وظهر، ويذكر شهودًا كثيرين.","answer":"حقائق يقر بها باحثون كثيرون: صلب يسوع، إيمان التلاميذ المبكر بظهوراته، تحول بولس ويعقوب، وقبر فارغ في روايات متعددة. تفسيرات بديلة كالسرقة والهلوسة تواجه صعوبات في تفسير اجتماعها. الإيمان لا يلغي الفحص التاريخي بل يدعو إليه.","distinguish":"نص: تقليد مبكر وشهود. استنتاج: أفضل تفسير للوقائع. رأي: وزن كل دليل.","conclusion":"القيامة ادعاء تاريخي قابل للبحث.","code":"1CO","ch":15,"from":5,"to":6,"keywords":"قيامة تاريخ دليل شهود"},{"id":"a44","cat":"دفاعيات","topic":"القيامة تاريخيًا","title":"القبر الفارغ والظهورات","question":"ألا تكفي الهلوسة أو سرقة الجسد لتفسير القيامة؟","textSays":"الروايات تجمع قبرًا فارغًا وظهورات لأفراد وجماعات في أوقات وأماكن مختلفة.","answer":"الهلوسة فردية عادة ولا تفرغ قبرًا، والسرقة لا تفسر ظهورات وتحول خائفين لشهود مستعدين للألم. كل تفسير بديل يشرح جزءًا ويعجز عن الكل. القيامة تفسير واحد يجمع الوقائع، وإن بقيت معجزة تتجاوز المعتاد.","distinguish":"نص: قبر وظهورات. استنتاج: مقارنة التفسيرات. رأي: تفاصيل كل ظهور.","conclusion":"تفسير واحد يجمع ما تفرقه البدائل.","code":"MAT","ch":28,"from":6,"to":6,"keywords":"قبر فارغ ظهورات هلوسة"},{"id":"a45","cat":"دفاعيات","topic":"القيامة تاريخيًا","title":"تحول التلاميذ وبولس","question":"لماذا تغيّر خائفون ومضطهِد إلى شهود؟","textSays":"أعمال الرسل يروي جرأة التلاميذ بعد القيامة، وبولس يروي لقاءه بالمسيح القائم.","answer":"الناس قد يموتون لأجل كذبة صدّقوها، لكن التلاميذ كانوا في موقع معرفة إن اختلقوا القصة. تحول بولس المضطهِد ويعقوب الشاك يحتاج تفسيرًا. الشهادة المكلفة لا تثبت وحدها، لكنها قرينة صدق قوية ضمن الصورة الكاملة.","distinguish":"نص: تحول الشهود. استنتاج: صدق الادعاء. رأي: دوافع كل شخص.","conclusion":"من اختبروا القائم لم يعودوا كما كانوا.","code":"ACT","ch":4,"from":20,"to":20,"keywords":"تلاميذ بولس تحول شهادة"},{"id":"a46","cat":"دفاعيات","topic":"النبوات","title":"النبوات المسيانية","question":"هل تحققت نبوات قديمة في يسوع فعلًا؟","textSays":"العهد الجديد يربط ميلاد يسوع وخدمته وموته وقيامته بنصوص سابقة.","answer":"نصوص عن بيت لحم والعبد المتألم والمزامير تُقرأ في سياقها أولًا ثم في اكتمالها بالمسيح. بعض التطبيقات نمطية لا تنبؤ مباشر، والأمانة تميز بينهما. اجتماع خطوط كثيرة عبر قرون في شخص واحد قرينة تستحق التأمل.","distinguish":"نص: وعود ونماذج سابقة. استنتاج: اكتمالها في يسوع. رأي: كل تطبيق بعينه.","conclusion":"المسيح مفتاح قراءة الوعد كله.","code":"LUK","ch":24,"from":27,"to":27,"keywords":"نبوات مسيانية بيت لحم عبد متألم"},{"id":"a47","cat":"دفاعيات","topic":"المعجزات","title":"إمكان المعجزات","question":"هل يمنع العلم الإيمان بالمعجزات؟","textSays":"الكتاب يقدّم الله حرًا فوق قوانين خلقها، والمعجزة علامة لا خرق عبثي.","answer":"العلم يصف انتظام الطبيعة ولا يستطيع بمنهجه نفي فعل إلهي استثنائي. السؤال فلسفي: هل الواقع مغلق ماديًا فقط؟ إن وُجد خالق فالمعجزة ممكنة. نفحص كل ادعاء ولا نصدق كل قصة، ومركزنا قيامة المسيح.","distinguish":"نص: سلطان الله. استنتاج: حدود المنهج العلمي. رأي: روايات معجزات معاصرة.","conclusion":"العلم يصف المعتاد ولا يحبس الخالق.","code":"JER","ch":32,"from":17,"to":17,"keywords":"معجزات علم إمكان"},{"id":"a48","cat":"دفاعيات","topic":"حرية الإنسان","title":"حرية الإنسان وسيادة الله","question":"إن كان الله يعرف ويقدر كل شيء، فهل الإنسان حر ومسؤول؟","textSays":"الكتاب يجمع سيادة الله ومسؤولية الإنسان ودعوته للتوبة والاختيار.","answer":"معرفة الله المسبقة لا تعني إكراهًا، كما أن معرفتي بشروق الشمس لا تصنعه. مدارس لاهوتية تختلف في صياغة العلاقة بين الاختيار والنعمة، لكنها تتفق أن الإنسان مسؤول وأن الخلاص نعمة. لا نحوّل السر لعذر للخطية أو لليأس.","distinguish":"نص: سيادة ومسؤولية معًا. استنتاج: علاقة المعرفة بالحرية. رأي: صياغات كالفينية وأرمينية وغيرها.","conclusion":"الله سيد، والإنسان مسؤول، والنعمة تدعو.","code":"DEU","ch":30,"from":19,"to":19,"keywords":"حرية سيادة قدر اختيار"},{"id":"a49","cat":"دفاعيات","topic":"العلم والإيمان","title":"العلم والإيمان: صراع؟","question":"هل يجب على المؤمن رفض العلم الحديث؟","textSays":"الكتاب يدعو لملاحظة الخليقة وحكمتها، والإنسان مكلف بدراسة الأرض ورعايتها.","answer":"تاريخ العلم مليء بمؤمنين أسسوا فروعًا علمية، والصراع غالبًا بين تأويلات لا بين مختبر وإيمان بذاتهما. العلم يجيب كيف، والإيمان يجيب لماذا ومن. حين يتعارض فهم مؤقت لأحدهما نراجع فهمنا بتواضع.","distinguish":"نص: دعوة للحكمة والرعاية. استنتاج: تكامل المجالات. رأي: نظريات علمية متغيرة.","conclusion":"الحق لا يخاف الحق.","code":"PRO","ch":25,"from":2,"to":2,"keywords":"علم إيمان صراع"},{"id":"a50","cat":"دفاعيات","topic":"معنى الحياة","title":"معنى الحياة والموت","question":"إن كنا نموت جميعًا، فما معنى الحياة والعمل والحب؟","textSays":"الجامعة يواجه عبث الحياة دون الله، والمسيح يعد بحياة أبدية وقيامة.","answer":"الإيمان لا ينكر الموت ولا يجمل الألم، بل يعلن أن الموت ليس الكلمة الأخيرة. المعنى يُعطى من الخالق ويُعاش في محبة وخدمة وعدل. من دون أبدية تبقى قيم كثيرة حقيقية جزئيًا، لكن رجاء القيامة يعطيها اكتمالًا.","distinguish":"نص: موت وقيامة ورجاء. استنتاج: أساس المعنى. رأي: فلسفات معنى بديلة.","conclusion":"الحياة لها معنى لأن لها خالقًا ومصيرًا.","code":"JHN","ch":11,"from":25,"to":25,"keywords":"معنى حياة موت أبدية"},{"id":"a51","cat":"دفاعيات","topic":"الأخلاق","title":"الضمير والذنب","question":"لماذا نشعر بالذنب، وهل هو مجرد تربية اجتماعية؟","textSays":"الضمير يشهد لمعرفة الخير والشر، والكتاب يقدّم غفرانًا يطهر الضمير لا يكبته.","answer":"التربية تشكل الضمير لكنها لا تفسر وحدها إحساسنا بوجوب أخلاقي يتجاوز العادة. الذنب الحقيقي يحتاج اعترافًا وغفرانًا وإصلاحًا، لا إنكارًا ولا جلد ذات. في المسيح راحة للضمير ومسؤولية جديدة معًا.","distinguish":"نص: ضمير وغفران. استنتاج: مصدر الوجوب. رأي: تشكيل الضمير ثقافيًا.","conclusion":"الغفران يحرر الضمير ولا يخدره.","code":"HEB","ch":9,"from":14,"to":14,"keywords":"ضمير ذنب غفران"},{"id":"a52","cat":"دفاعيات","topic":"الألم والشر","title":"الشر حجة ضد وجود الله؟","question":"وجود شر فظيع أليس دليلًا أن الله غير موجود أو غير صالح؟","textSays":"الكتاب يعترف بفظاعة الشر ولا يسميه خيرًا، ويعلن دينونة وخلاصًا وقيامة.","answer":"المشكلة حقيقية عاطفيًا وفلسفيًا ولا تُحل بجملة سريعة. حرية الإنسان وفساد الخليقة وتأجيل الدينونة عناصر جواب جزئي، والصليب والقيامة قلب الجواب المسيحي: الله دخل الألم وسيهزم الشر. إن لم يوجد الله يبقى الشر مؤلمًا لكن بلا أساس موضوعي لتسميته شرًا مطلقًا.","distinguish":"نص: شر مدان وقيامة موعودة. استنتاج: عناصر تفسير. رأي: سبب كل مأساة.","conclusion":"لا نبرر الشر، بل نرجو هزيمته.","code":"REV","ch":21,"from":4,"to":4,"keywords":"شر وجود الله ألم"},{"id":"a53","cat":"دفاعيات","topic":"موثوقية النصوص","title":"هل وُجد يسوع تاريخيًا؟","question":"يُقال أحيانًا إن يسوع شخصية أسطورية لم توجد.","textSays":"الأناجيل ورسائل بولس المبكرة تشهد ليسوع وصلبه وقيامته ضمن جيل معاصريه.","answer":"مؤرخون غير مسيحيين قدامى ذكروا يسوع والمسيحيين وصلبه في عهد بيلاطس، وإن اختلفوا في تفسيره. إنكار وجوده موقف هامشي في البحث التاريخي. الخلاف الحقيقي حول هويته وقيامته لا حول وجوده أصلًا.","distinguish":"نص: شهادات مبكرة. استنتاج: إجماع تاريخي واسع. رأي: تفاصيل سيرته.","conclusion":"وجود يسوع تاريخ، وهويته سؤال الإيمان.","code":"ACT","ch":26,"from":26,"to":26,"keywords":"يسوع تاريخي وجود"},{"id":"a54","cat":"دفاعيات","topic":"الأخلاق","title":"حروب باسم الدين","question":"أليست الأديان سبب الحروب والعنف في العالم؟","textSays":"يسوع علّم محبة الأعداء ورفض أن تُبنى مملكته بالسيف.","answer":"أتباع أديان، ومنهم مسيحيون، ارتكبوا عنفًا يناقض تعليم المسيح ويستوجب توبة لا تبريرًا. أيديولوجيات غير دينية أيضًا قتلت ملايين. الحكم على الإيمان يكون بتعليم مؤسسه وثمار أتباعه الأوفياء، لا بجرائم من خانوه فقط.","distinguish":"نص: محبة الأعداء. استنتاج: مسؤولية الأتباع. رأي: أسباب حروب بعينها.","conclusion":"نحاكم العنف بتعليم المسيح لا نبرره به.","code":"JHN","ch":18,"from":36,"to":36,"keywords":"حروب دين عنف سيف"},{"id":"a55","cat":"دفاعيات","topic":"الاختبار","title":"تغيير الحياة والاختبار","question":"هل الاختبار الشخصي دليل كافٍ للإيمان؟","textSays":"الكتاب يربط الإيمان بثمر وتجديد حياة، ويحذر من مشاعر بلا حق.","answer":"تغيير الحياة قرينة مهمة لكنه ليس وحده برهانًا؛ أديان وأفكار كثيرة تغيّر أتباعها. الاختبار المسيحي يُفحص بالنص والثمر والجماعة والزمن. الإيمان الناضج يجمع عقلًا وقلبًا وسلوكًا، لا انفعالًا عابرًا.","distinguish":"نص: ثمر الروح وتجديد. استنتاج: قيمة الاختبار. رأي: تفسير تجربة بعينها.","conclusion":"اختبار يُفحص بالنص ويثمر في الحياة.","code":"GAL","ch":5,"from":22,"to":23,"keywords":"اختبار تغيير حياة ثمر"},{"id":"a56","cat":"أسئلة العقيدة المسيحية","topic":"الولادة الثانية","title":"ما الولادة الثانية؟","question":"هل الولادة الثانية مجرد تحسين أخلاقي أو انتماء كنسي؟","textSays":"يسوع قال لنيقوديموس إنه لا بد أن يولد الإنسان من فوق ليرى ملكوت الله.","answer":"الولادة الثانية عمل الروح القدس الذي يجدد القلب حين يتوب الإنسان ويؤمن بالمسيح، فتتغير علاقته بالله واتجاه حياته. ليست وراثة عائلية ولا طقسًا وحده ولا كمالًا فوريًا، بل بداية حياة جديدة تنمو بالتقديس.","distinguish":"نص: قول يسوع لنيقوديموس. استنتاج: طبيعة التجديد. رأي: وصف لحظة الاختبار عند كل شخص.","conclusion":"حياة جديدة تبدأ من فوق وتنمو كل يوم.","code":"JHN","ch":3,"from":3,"to":3,"keywords":"ولادة ثانية تجديد روح"},{"id":"a57","cat":"أسئلة العقيدة المسيحية","topic":"الخلاص","title":"التوبة والإيمان","question":"ما التوبة الحقيقية، وهل هي شرط للخلاص؟","textSays":"الكتاب يدعو للتوبة والإيمان بالإنجيل معًا، والتوبة رجوع عن الخطية إلى الله.","answer":"التوبة ليست مجرد ندم أو خوف من عقاب، بل تغيير فكر واتجاه يثمر إصلاحًا. الإيمان ثقة بالمسيح وتسليم له، لا مجرد موافقة عقلية. النعمة تسبقنا وتدعونا، واستجابتنا حقيقية ومسؤولة.","distinguish":"نص: دعوة للتوبة والإيمان. استنتاج: علاقتهما. رأي: ترتيب لحظي في اختبار كل شخص.","conclusion":"نرجع عن الخطية ونثق بالمسيح.","code":"MRK","ch":1,"from":15,"to":15,"keywords":"توبة إيمان خلاص"},{"id":"a58","cat":"أسئلة العقيدة المسيحية","topic":"الخلاص","title":"يقين الخلاص","question":"هل يستطيع المؤمن أن يعرف أنه مخلَّص؟","textSays":"يوحنا كتب ليعرف المؤمنون أن لهم حياة أبدية، والروح يشهد لأرواحنا أننا أولاد الله.","answer":"اليقين يقوم على وعد الله وعمل المسيح وشهادة الروح وثمر الحياة، لا على قوة المشاعر وحدها. الشك العابر لا يعني ضياع الخلاص، والاتكال الكسول بلا ثمر يستدعي فحص النفس. نطمئن الخائف ونوقظ المستهتر معًا.","distinguish":"نص: وعد وشهادة الروح. استنتاج: أسس اليقين. رأي: درجة شعور كل مؤمن.","conclusion":"يقيننا في وعد الله لا في تقلب مشاعرنا.","code":"1JN","ch":5,"from":13,"to":13,"keywords":"يقين خلاص حياة أبدية"},{"id":"a59","cat":"أسئلة العقيدة المسيحية","topic":"الخلاص","title":"هل يُفقد الخلاص؟","question":"إن آمن شخص ثم ارتد، هل كان مخلَّصًا وفقد خلاصه؟","textSays":"الكتاب يحذر من الارتداد ويدعو للثبات، ويعد أن من يأتي للمسيح لا يُطرح خارجًا.","answer":"آراء واجتهادات تختلف: ثبات القديسين وحفظ الله، أو إمكان سقوط حقيقي. مرجعيتنا تؤكد حفظ الله لخاصته ومسؤولية المؤمن أن يثبت ويثمر، والتحذيرات وسيلة حفظ لا لعبة تخويف. لا نحكم على مصير فرد بعينه.","distinguish":"نص: وعود حفظ وتحذيرات ثبات. استنتاج: علاقة الحفظ بالمسؤولية. رأي: صياغة المدارس المختلفة.","conclusion":"الله يحفظ، والمؤمن يثبت ويثمر.","code":"JHN","ch":6,"from":37,"to":37,"keywords":"فقدان خلاص ثبات ارتداد"},{"id":"a60","cat":"أسئلة العقيدة المسيحية","topic":"المعمودية","title":"معنى المعمودية بالتغطيس","question":"لماذا التغطيس، وهل المعمودية تخلّص؟","textSays":"المعمودية في العهد الجديد ترتبط بالإيمان وترمز للدفن والقيامة مع المسيح.","answer":"التغطيس يصوّر الموت عن الحياة القديمة والقيامة لحياة جديدة، وهو طاعة وشهادة علنية. الخلاص بالنعمة بالإيمان، والمعمودية ثمر واعتراف لا ثمن. تأخيرها بلا سبب يضعف الشهادة، وتقديمها بلا إيمان يفرغها من معناها.","distinguish":"نص: دفن وقيامة مع المسيح. استنتاج: رمزية التغطيس. رأي: تفاصيل ممارسة كنسية.","conclusion":"نُدفن مع المسيح ونقوم لحياة جديدة.","code":"ROM","ch":6,"from":4,"to":4,"keywords":"معمودية تغطيس دفن قيامة"},{"id":"a61","cat":"أسئلة العقيدة المسيحية","topic":"العشاء الرباني","title":"ما العشاء الرباني؟","question":"هل الخبز والكأس جسد المسيح حرفيًا أم ذكرى؟","textSays":"يسوع أسس العشاء ليلة تسليمه وقال اصنعوا هذا لذكري، وبولس يربطه بإعلان موت الرب وشركة الجسد.","answer":"نراه كما يقدمه النص فريضة تذكارية وشركة روحية حقيقية بالمسيح وبجسده الكنيسة، لا ذبيحة تتكرر. آراء أخرى تفهم الحضور بصور مختلفة، وهي رأي/اجتهاد، ونحترم الخلاف. الاستعداد بفحص النفس والمصالحة جزء من إكرام المائدة.","distinguish":"نص: تأسيس يسوع وتعليم بولس. استنتاج: معنى الشركة. رأي: طبيعة الحضور عند الكنائس.","conclusion":"مائدة ذكرى وشركة وفحص قلب.","code":"1CO","ch":11,"from":26,"to":26,"keywords":"عشاء رباني خبز كأس ذكرى"},{"id":"a62","cat":"أسئلة العقيدة المسيحية","topic":"الروح القدس","title":"من هو الروح القدس؟","question":"هل الروح القدس قوة أم شخص إلهي؟","textSays":"الكتاب ينسب للروح الكلام والحزن والتعليم والشفاعة، ويذكره مع الآب والابن في المعمودية والبركة.","answer":"الروح القدس شخص إلهي كامل، لا طاقة مجهولة ولا مجرد تأثير. يسكن المؤمن ويقدسه ويعزيه ويرشده ويمنح مواهب للخدمة. اختبار الروح يُفحص بثمره وموافقته للكلمة، لا بالانفعال وحده.","distinguish":"نص: أعمال الروح الشخصية. استنتاج: لاهوته. رأي: وصف اختبارات معاصرة.","conclusion":"الروح شخص إلهي يسكن ويقدس ويقود.","code":"JHN","ch":14,"from":26,"to":26,"keywords":"روح قدس شخص لاهوت"},{"id":"a63","cat":"أسئلة العقيدة المسيحية","topic":"الروح القدس","title":"مواهب الروح القدس","question":"ما المواهب، وهل ما زالت تعمل اليوم؟","textSays":"بولس يعدد مواهب لبنيان الكنيسة ويشدد أن المحبة أعظم وأن كل شيء ليكن بلياقة وترتيب.","answer":"المواهب عطايا خدمة لا أوسمة مكانة، وتتنوع بين تعليم ورحمة وقيادة وعطاء وشفاء ونبوة وغيرها. المؤمنون يختلفون في استمرار بعض المواهب الخارقة بصورتها الأولى. معيارنا: بنيان الكنيسة ومحبة وترتيب وموافقة الكلمة.","distinguish":"نص: مواهب للبنيان ومحبة. استنتاج: غايتها. رأي: استمرارية مواهب بعينها.","conclusion":"الموهبة للخدمة لا للاستعراض.","code":"1CO","ch":12,"from":7,"to":7,"keywords":"مواهب روح بنيان"},{"id":"a64","cat":"أسئلة العقيدة المسيحية","topic":"الروح القدس","title":"التكلم بألسنة","question":"هل الألسنة علامة لازمة للامتلاء بالروح؟","textSays":"في أعمال الرسل ظهرت الألسنة في مناسبات، وبولس ينظمها ويقدم النبوة المفهومة لبنيان الجماعة.","answer":"لا يجعل الكتاب الألسنة شرط خلاص أو علامة وحيدة للامتلاء؛ الثمر والمحبة والطاعة علامات أعمق. كنائس تختلف في ممارستها اليوم. أي ممارسة يجب أن تكون بترتيب وترجمة وبنيان، لا فوضى أو ضغط على المؤمنين.","distinguish":"نص: تنظيم بولس للألسنة. استنتاج: ليست شرطًا عامًا. رأي: صورتها المعاصرة.","conclusion":"الامتلاء يظهر في الثمر قبل الظواهر.","code":"1CO","ch":14,"from":12,"to":12,"keywords":"ألسنة امتلاء روح"},{"id":"a65","cat":"أسئلة العقيدة المسيحية","topic":"الكنيسة","title":"ما الكنيسة؟","question":"هل الكنيسة مبنى ومؤسسة أم جماعة مؤمنين؟","textSays":"الكتاب يسمي الكنيسة جسد المسيح وبيت الله وجماعة المدعوين، تجتمع للعبادة والتعليم والشركة والخدمة.","answer":"المبنى أداة لا جوهر. الكنيسة المحلية جماعة مؤمنين معمدين متعاهدين تحت كلمة الله، والكنيسة الجامعة كل المؤمنين عبر الزمان. العضوية والانضباط والخدمة تحفظ الجماعة من الفردية والفوضى، والمحبة تحفظها من الجمود.","distinguish":"نص: جسد المسيح وجماعته. استنتاج: محلية وجامعة. رأي: أشكال تنظيمية.","conclusion":"الكنيسة ناس المسيح لا حجارة المبنى.","code":"EPH","ch":1,"from":22,"to":23,"keywords":"كنيسة جسد مسيح جماعة"},{"id":"a66","cat":"أسئلة العقيدة المسيحية","topic":"الكنيسة","title":"الرعاة والشيوخ والشمامسة","question":"من يقود الكنيسة، وما حدود السلطة؟","textSays":"العهد الجديد يذكر رعاة وشيوخًا وأساقفة وشمامسة بمواصفات أخلاقية وخدمة تعليم ورعاية.","answer":"القيادة خدمة ومساءلة لا تسلط؛ الراعي يعلّم ويرعى، والشمامسة يخدمون الاحتياجات العملية، والجماعة تشارك وتميز. تختلف النظم الكنسية، لكن النزاهة والتواضع وحماية الضعفاء غير قابلة للتفاوض.","distinguish":"نص: مواصفات القادة وخدمتهم. استنتاج: توزيع الأدوار. رأي: نظام الحكم الكنسي.","conclusion":"القيادة في الكنيسة خدمة بمساءلة.","code":"1PE","ch":5,"from":2,"to":3,"keywords":"رعاة شيوخ شمامسة قيادة"},{"id":"a67","cat":"أسئلة العقيدة المسيحية","topic":"العبادة","title":"يوم الأحد والعبادة","question":"لماذا يجتمع المؤمنون الأحد، وهل السبت ملزم؟","textSays":"القيامة حدثت أول الأسبوع، والكنيسة الأولى اجتمعت وكسرت الخبز، وبولس يحذر من إدانة في أيام.","answer":"الأحد تذكار القيامة وعادة رسولية، لا ناموس جديد بثقل السبت. الراحة والعبادة والاجتماع مقاصد ثابتة، والتفاصيل الشكلية تختلف. لا نحوّل اليوم لامتحان بر، ولا نهمل اجتماع الجماعة.","distinguish":"نص: قيامة واجتماع مبكر. استنتاج: معنى الأحد. رأي: إلزامية تفاصيل اليوم.","conclusion":"نجتمع فرحًا بالقيامة لا خوفًا من ناموس.","code":"HEB","ch":10,"from":25,"to":25,"keywords":"أحد سبت عبادة اجتماع"},{"id":"a68","cat":"أسئلة العقيدة المسيحية","topic":"الحياة المسيحية","title":"الصلاة والصوم","question":"هل الصلاة تغيّر الله، وهل الصوم واجب؟","textSays":"يسوع علّم الصلاة بثقة الآب، ومارس الصوم وعلّمه بلا رياء، والرسائل تدعو للصلاة بلا انقطاع.","answer":"الصلاة شركة وطلب وتسليم، لا تقنية لإجبار الله. الله يعمل غالبًا بوسائل تشمل صلواتنا. الصوم تدريب روحي وتضامن وتركيز، لا ثمن لاستجابة ولا استعراض تقوى، ويراعى فيه صحة الجسد.","distinguish":"نص: تعليم يسوع والرسل. استنتاج: علاقة الصلاة بعمل الله. رأي: أوقات وأشكال الصوم.","conclusion":"نصلي كأبناء ونصوم بلا رياء.","code":"MAT","ch":6,"from":6,"to":6,"keywords":"صلاة صوم استجابة"},{"id":"a69","cat":"أسئلة العقيدة المسيحية","topic":"الحياة المسيحية","title":"العطاء والعشور","question":"هل العشر ملزم للمؤمن اليوم؟","textSays":"العهد القديم نظم العشر، والعهد الجديد يدعو لعطاء سخي فرح بحسب الطاقة ومحبة المحتاج.","answer":"المبدأ ثابت: الله مالك الكل والعطاء عبادة وشراكة. إلزامية نسبة العشر بصورتها الناموسية موضع خلاف، لكن البخل لا يليق بالنعمة. العطاء بسرية وشفافية كنسية وحكمة نحو الفقراء والخدمة.","distinguish":"نص: عطاء فرح وسخي. استنتاج: مبدأ الوكالة. رأي: نسبة ملزمة بعينها.","conclusion":"نعطي فرحين لأننا أخذنا نعمة.","code":"2CO","ch":9,"from":7,"to":7,"keywords":"عطاء عشور مال"},{"id":"a70","cat":"أسئلة العقيدة المسيحية","topic":"العائلة","title":"الزواج والعائلة المسيحية","question":"ما صورة الزواج والعائلة في الإيمان؟","textSays":"الزواج عهد محبة وأمانة، والأولاد أمانة تربية بمحبة وتأديب بلا إغاظة.","answer":"العائلة كنيسة صغيرة للصلاة والغفران والضيافة، لا واجهة كمال. العنف والإهمال خطية، وطلب المشورة قوة لا عار. العازب أيضًا كامل الكرامة والخدمة، فالزواج عطية لا شرط قيمة.","distinguish":"نص: عهد وتربية بمحبة. استنتاج: حياة عائلية عملية. رأي: أساليب تربية تفصيلية.","conclusion":"بيت يغفر ويصلي ويستضيف.","code":"EPH","ch":6,"from":4,"to":4,"keywords":"زواج عائلة أولاد تربية"},{"id":"a71","cat":"أسئلة العقيدة المسيحية","topic":"الأخرويات","title":"المجيء الثاني","question":"هل سيعود المسيح، وكيف نستعد دون هلع؟","textSays":"يسوع وعد بالرجوع، والرسل دعوا للسهر والعمل والأمانة لا لتحديد مواعيد.","answer":"المجيء الثاني عقيدة رجاء ودينونة واكتمال، وتوقيته مجهول. تحديد التواريخ خالف تحذير يسوع مرارًا. الاستعداد الحقيقي قداسة وخدمة ومحبة اليوم، لا انسحاب من العالم ولا هلع من الأخبار.","distinguish":"نص: وعد الرجوع وجهل التوقيت. استنتاج: معنى السهر. رأي: تسلسل أحداث أخيرة.","conclusion":"ننتظر بعمل وأمانة لا بهلع.","code":"MAT","ch":24,"from":36,"to":36,"keywords":"مجيء ثاني رجوع مسيح"},{"id":"a72","cat":"أسئلة العقيدة المسيحية","topic":"الأخرويات","title":"الاختطاف والضيقة","question":"ما الاختطاف، وهل يحدث قبل الضيقة أم بعدها؟","textSays":"بولس يتكلم عن قيامة الأموات واختطاف الأحياء للقاء الرب، والرؤيا تصور ضيقًا وانتصارًا.","answer":"المؤمنون يختلفون في ترتيب الأحداث: قبل الضيقة أو وسطها أو بعدها أو قراءات تاريخية. الثابت: المسيح يعود ويقيم الأموات ويدين ويجدد الخليقة. لا نجعل جدولًا اجتهاديًا شرط شركة، ولا نهمل الرجاء.","distinguish":"نص: لقاء الرب وقيامة. استنتاج: ترتيب الأحداث. رأي: توقيت الاختطاف.","conclusion":"الثابت رجوعه، والجدول اجتهاد.","code":"1TH","ch":4,"from":16,"to":17,"keywords":"اختطاف ضيقة أخرويات"},{"id":"a73","cat":"أسئلة العقيدة المسيحية","topic":"الأخرويات","title":"القيامة والدينونة الأخيرة","question":"ماذا يحدث بعد الموت وقبل الأبدية؟","textSays":"الكتاب يتكلم عن رقاد المؤمن مع المسيح، وقيامة عامة ودينونة عادلة وكتب تُفتح.","answer":"تفاصيل الحالة الوسطى وتسلسل الدينونة تُقرأ من نصوص متعددة وخلافات موجودة. الثابت: الموت ليس نهاية، والله عادل، والمسيح قاضٍ ومخلّص. هذا يدعو لليقظة والرحمة لا للفضول المرعب.","distinguish":"نص: قيامة ودينونة. استنتاج: تسلسل الأحداث. رأي: تفاصيل الحالة الوسطى.","conclusion":"بعد الموت لقاء وقيامة وعدل.","code":"HEB","ch":9,"from":27,"to":27,"keywords":"موت قيامة دينونة أبدية"},{"id":"a74","cat":"أسئلة العقيدة المسيحية","topic":"الأخرويات","title":"السماء والأبدية","question":"هل السماء مكان ممل من الغيوم والقيثارات؟","textSays":"الرؤيا تصور سماء جديدة وأرضًا جديدة ومدينة ومسكن الله مع الناس وشفاء الأمم.","answer":"الأبدية ليست هروبًا من الخليقة بل تجديدها: جسد قائم، علاقات شافية، عمل وعبادة بلا لعنة ولا موت. الصور رمزية جزئيًا لكن الرجاء حقيقي. ما نفعله اليوم بمحبة وعدل له صدى أبدي.","distinguish":"نص: خليقة جديدة ومسكن الله. استنتاج: طبيعة الحياة الأبدية. رأي: تفاصيل الصور الرمزية.","conclusion":"رجاؤنا عالم متجدد لا فراغ ممل.","code":"REV","ch":21,"from":3,"to":4,"keywords":"سماء أبدية أرض جديدة"},{"id":"a75","cat":"أسئلة العقيدة المسيحية","topic":"الملائكة والشياطين","title":"الملائكة والشياطين","question":"هل الملائكة والشياطين حقيقيون، وكيف نتعامل معهم؟","textSays":"الكتاب يقدّم ملائكة خدامًا لله ورسلًا، وشيطانًا مقاومًا مهزومًا بالصليب.","answer":"لا نعبد ملائكة ولا نهوس بالشياطين ولا ننسب كل مرض ومشكلة لروح شرير. المؤمن يقاوم الشر بالحق والصلاة والقداسة والجماعة، ويطلب مساعدة طبية ونفسية عند الحاجة. مركزنا المسيح المنتصر لا عالم الأرواح.","distinguish":"نص: ملائكة خدام وشيطان مهزوم. استنتاج: حدود التعامل. رأي: تفسير ظواهر بعينها.","conclusion":"نثبت في المسيح ولا نهوس بالظلمة.","code":"COL","ch":2,"from":15,"to":15,"keywords":"ملائكة شياطين شيطان"},{"id":"a76","cat":"أسئلة العقيدة المسيحية","topic":"الخطية والتقديس","title":"الخطية الأصلية","question":"هل يولد الإنسان خاطئًا، وما ذنب الأطفال؟","textSays":"الكتاب يربط موت الإنسان وفساده بسقوط آدم، ويعلن حاجة الجميع للنعمة.","answer":"الخطية الأصلية تعني طبيعة منحرفة وميلًا للشر وحاجة للتجديد، لا أن طفلًا ارتكب أفعالًا شخصية. صياغات الوراثة والذنب تختلف بين الكنائس. الثابت: لا أحد يخلّص نفسه، والمسيح آدم الأخير يهب حياة.","distinguish":"نص: سقوط وحاجة شاملة. استنتاج: طبيعة الإنسان. رأي: آلية انتقال الخطية.","conclusion":"حاجتنا شاملة ونعمة المسيح أشمل.","code":"ROM","ch":5,"from":12,"to":12,"keywords":"خطية أصلية آدم سقوط"},{"id":"a77","cat":"أسئلة العقيدة المسيحية","topic":"الخطية والتقديس","title":"التقديس والنمو","question":"هل يصل المؤمن لكمال بلا خطية في هذه الحياة؟","textSays":"الكتاب يدعو للقداسة والنمو ويعترف بصراع المؤمن واعترافه المستمر.","answer":"التقديس عمل الروح التدريجي: موت عن الخطية وحياة للبر، بوسائل كلمة وصلاة وجماعة وطاعة. ادعاء كمال مطلق يخالف خبرة الرسل ونصوص الاعتراف. لا يأس من السقوط ولا استسلام له.","distinguish":"نص: دعوة قداسة واعتراف. استنتاج: نمو تدريجي. رأي: إمكان كمال أرضي.","conclusion":"ننمو كل يوم ولا ندّعي الكمال.","code":"PHP","ch":3,"from":12,"to":12,"keywords":"تقديس نمو كمال خطية"},{"id":"a78","cat":"أسئلة العقيدة المسيحية","topic":"الناموس والنعمة","title":"الناموس والنعمة","question":"هل ألغى المسيح الناموس، فهل الوصايا بلا قيمة؟","textSays":"يسوع قال إنه جاء ليكمّل لا لينقض، وبولس يعلن أن المؤمن ليس تحت الناموس كوسيلة تبرير.","answer":"الناموس يكشف الخطية ويقود للمسيح، ووصاياه الأخلاقية تعكس طبيعة الله وتُقرأ في نور المحبة. الطقوس والذبائح اكتملت بالمسيح. النعمة لا تلغي القداسة بل تمكّنها من الداخل.","distinguish":"نص: إكمال المسيح وحرية النعمة. استنتاج: وظيفة الناموس. رأي: تطبيق وصايا بعينها اليوم.","conclusion":"النعمة تحررنا للطاعة لا منها.","code":"MAT","ch":5,"from":17,"to":17,"keywords":"ناموس نعمة وصايا"},{"id":"a79","cat":"أسئلة العقيدة المسيحية","topic":"الكنيسة","title":"كهنوت جميع المؤمنين","question":"هل يحتاج المؤمن وسيطًا بشريًا ليصل إلى الله؟","textSays":"الكتاب يعلن المسيح وسيطًا واحدًا، والمؤمنين كهنوتًا ملوكيًا يقدم ذبائح روحية.","answer":"لا كاهن بشري يحجب الله عن المؤمن؛ الصلاة والاعتراف لله مباشرة بالمسيح. هذا لا يلغي الرعاة والمعلمين والمشورة والاعتراف المتبادل للشفاء. حرية الوصول مسؤولية لا فوضى فردية.","distinguish":"نص: وساطة المسيح وكهنوت المؤمنين. استنتاج: دور الخدام. رأي: أشكال الاعتراف الكنسي.","conclusion":"لنا دخول مباشر بالآب في المسيح.","code":"1PE","ch":2,"from":9,"to":9,"keywords":"كهنوت مؤمنين وسيط"}];
function myApoList(){try{return JSON.parse(localStorage.getItem(MY_APO_KEY)||"[]");}catch(e){return[];}}
function allApologetics(){return APOLOGETICS.concat(myApoList());}
function apoFilter(items,f){
 f=f||{};const q=normF(f.q||"");
 return (items||allApologetics()).filter(x=>{
  if(f.cat&&x.cat!==f.cat)return false;
  if(f.topic&&x.topic!==f.topic)return false;
  if(f.mineOnly&&!x.mine)return false;
  if(q&&!q.split(" ").every(w=>normF([x.title,x.cat,x.topic,x.question,x.textSays,x.answer,x.conclusion,x.keywords,x.ref].join(" ")).includes(w)))return false;
  return true;});
}
function apoCopyText(x,verseText,ref){
 return `${x.title}\nالتصنيف: ${x.cat} — ${x.topic}\n\nالسؤال / الشبهة:\n${x.question}\n\nما يقوله النص صراحة:\n${x.textSays}`+
  (verseText?`\n«${verseText}» (${ref} — فاندايك حرفيًا)`:(ref?`\nالشاهد المرتبط: ${ref}`:""))+
  `\n\nالرد / التوضيح:\n${x.answer}\n\nتمييز نص / استنتاج / رأي:\n${x.distinguish}\n\nخلاصة هادئة:\n${x.conclusion}\n\nمرجعية هذا القسم: الكتاب المقدس وحده. مصادر للاستزادة بروابط خارجية في مكتبة المراجع: منيس عبد النور، الدكتور غالي، كلام، الكلمة.`;
}
function addMyApo(data){
 const title=String(data.title||"").trim(),question=String(data.question||"").trim(),
  answer=String(data.answer||"").trim();
 if(!title||!question||!answer)throw new Error("اكتب عنوان السؤال ونصه وجوابك");
 const mine=myApoList();
 if(mine.some(y=>normF(y.title)===normF(title)&&normF(y.question)===normF(question)))
  throw new Error("هذا السؤال محفوظ عندك من قبل");
 const item={id:"ma"+Date.now(),mine:true,
  cat:APO_CATS.includes(data.cat)?data.cat:APO_CATS[0],
  topic:String(data.topic||"عام").trim()||"عام",title,question,
  textSays:String(data.textSays||"").trim()||"يُستكمل من النص الكتابي بسياقه.",
  answer,distinguish:String(data.distinguish||"").trim()||"نص صريح ما قاله الكتاب، واستنتاج ما يُبنى عليه، ورأي ما اختلف فيه المفسرون.",
  conclusion:String(data.conclusion||"").trim()||"خلاصة هادئة محترمة دون إهانة أحد.",
  ref:String(data.ref||"").trim(),code:String(data.code||"").trim().toUpperCase(),
  ch:+data.ch||0,from:+data.from||0,to:+data.to||+data.from||0,
  keywords:String(data.keywords||"").trim(),source:String(data.source||"").trim()};
 mine.unshift(item);
 if(!safeLocalSet(MY_APO_KEY,JSON.stringify(mine),"أسئلتك الدفاعية الخاصة"))
  throw new Error("تعذّر حفظ السؤال محليًا؛ حرّر مساحة ثم أعد المحاولة");
 return item;
}
function deleteMyApo(id){
 const mine=myApoList().filter(x=>x.id!==id);
 if(!safeLocalSet(MY_APO_KEY,JSON.stringify(mine),"أسئلتك الدفاعية الخاصة"))
  throw new Error("تعذّر الحذف محليًا");
 return mine.length;
}
function exportMyApo(){
 const data={app:"sermon-assistant",kind:"my-apologetics",version:VERSION,
  watermark:"Gado · S.R.S",items:myApoList()};
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:"application/json"}));
 a.download="أسئلتي-الدفاعية.json";document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},3000);
 return data.items.length;
}
function importMyApoData(raw){
 const inc=Array.isArray(raw)?raw:(raw&&Array.isArray(raw.items)?raw.items:null);
 if(!inc)throw new Error("ملف غير صالح");
 const mine=myApoList();let added=0,skipped=0;
 for(const x of inc){
  if(!x||!x.title||!x.question||!x.answer){skipped++;continue;}
  const id=x.id||("ma"+Date.now()+"-"+added);
  if(mine.some(y=>y.id===id||(normF(y.title)===normF(x.title)&&normF(y.question)===normF(x.question)))){skipped++;continue;}
  mine.unshift({id,mine:true,cat:APO_CATS.includes(x.cat)?x.cat:APO_CATS[0],
   topic:String(x.topic||"عام"),title:String(x.title),question:String(x.question),
   textSays:String(x.textSays||""),answer:String(x.answer),
   distinguish:String(x.distinguish||""),conclusion:String(x.conclusion||""),
   ref:String(x.ref||""),code:String(x.code||"").toUpperCase(),ch:+x.ch||0,
   from:+x.from||0,to:+x.to||+x.from||0,keywords:String(x.keywords||""),
   source:String(x.source||"")});
  added++;}
 if(!safeLocalSet(MY_APO_KEY,JSON.stringify(mine),"أسئلتك الدفاعية الخاصة"))
  throw new Error("تعذّر حفظ الأسئلة المستوردة محليًا");
 return {added,skipped};
}
async function apoVerse(x){
 if(x.code&&x.ch&&x.from){
  await loadBooks();
  const b=bookByCode(x.code),name=b?shortName(b):x.code;
  const ref=`${name} ${x.ch}: ${verseRange(x.from,x.to||x.from)}`;
  const vs=await versesOf(x.code,x.ch,x.from,x.to||x.from);
  return {ref,verseText:vs.join(" ")};
 }
 return {ref:x.ref||"",verseText:""};
}
async function apoDetailScreen(x){
 const {ref,verseText}=await apoVerse(x);
 const html=card(`<span class="badge">${x.mine?"⭐ سؤالي · ":""}${E(x.cat)} — ${E(x.topic)}</span>
 <h2>${E(x.title)}</h2>
 <h3>السؤال / الشبهة</h3><p>${E(x.question)}</p>
 <h3>ما يقوله النص صراحة</h3><p>${E(x.textSays)}</p>
 ${verseText?`<p class="verse">«${E(verseText)}»</p>
 <p class="mut">(${E(ref)}) — الآية حرفيًا من ترجمة فاندايك العربية من بيانات التطبيق.</p>`
 :(ref?`<p class="mut">الشاهد المرتبط: ${E(ref)} — أضف رمز السفر والإصحاح والآية عند تحرير سؤالك لعرض الآية حرفيًا من فاندايك؛ لا اقتباس من الذاكرة.</p>`:"")}
 <h3>الرد / التوضيح</h3><p>${E(x.answer)}</p>
 <h3>تمييز نص / استنتاج / رأي</h3><p>${E(x.distinguish)}</p>
 <h3>خلاصة هادئة</h3><p>${E(x.conclusion)}</p>
 ${x.source?`<p class="mut"><b>المصدر:</b> ${E(x.source)}</p>`:""}
 <p class="mut">مرجعية هذا القسم: الكتاب المقدس وحده،
 باحترام كامل لكل إنسان ودون إهانة أي دين أو شخص، ودون اختلاق شواهد أو وقائع.
 للاستزادة: مصادر الدفاعيات بروابط خارجية في «مكتبة مراجع» (منيس عبد النور، الدكتور غالي، كلام، الكلمة).</p>
 <button id="apoCopy">نسخ السؤال والجواب كاملًا</button>
 ${x.mine?'<button id="apoDelete">🗑️ حذف سؤالي هذا</button>':""}
 <p id="apoMsg" class="mut" aria-live="polite"></p>`);
 return openScr("الشبهات والدفاعيات",html,root=>{
  const msg=root.querySelector("#apoMsg");
  root.querySelector("#apoCopy").onclick=async()=>{
   const text=apoCopyText(x,verseText,ref);
   try{await navigator.clipboard.writeText(text);msg.textContent="نُسخ السؤال والجواب بهيكله الكامل مع الآية.";}
   catch(e){msg.textContent=text;}};
  const del=root.querySelector("#apoDelete");
  if(del)del.onclick=()=>{try{deleteMyApo(x.id);
   msg.textContent="حُذف سؤالك من هذا الجهاز؛ ارجع لقائمة الأسئلة.";}
   catch(e){msg.textContent="تعذّر الحذف: "+e.message;}};
 },"apo:"+x.id+":"+Date.now());
}
function apoCategoryScreen(cat){
 const items=apoFilter(allApologetics(),{cat});
 const topics=[...new Set(items.map(x=>x.topic))];
 const html=card(`<span class="badge">Gado · S.R.S</span>
 <h2>${E(cat)}</h2>
 <p class="mut">${items.length} سؤالًا في ${topics.length} موضوعًا. كل سؤال بشاشة مستقلة
 بهيكل: السؤال، ما يقوله النص صراحة مع آية فاندايك حرفيًا، الرد، تمييز نص/استنتاج/رأي، وخلاصة هادئة.</p>
 ${topics.map(t=>`<h3>${E(t)}</h3><div class="screen-menu">${
   items.filter(x=>x.topic===t).map(x=>`<button class="filebtn" data-apo="${x.id}">${x.mine?"⭐":"🛡️"} ${E(x.title)}</button>`).join("")
  }</div>`).join("")}`);
 return openScr(cat,html,root=>{
  root.querySelectorAll("[data-apo]").forEach(b=>b.onclick=()=>
   apoDetailScreen(allApologetics().find(x=>x.id===b.dataset.apo)));
 },"apo-cat:"+cat+":"+Date.now());
}
function apoAddScreen(){
 const html=card(`<h2>أضف سؤالك الدفاعي الخاص</h2>
 <p class="mut">سؤالك محفوظ على جهازك فقط ومميز بـ⭐، ولا يُنشر تلقائيًا.
 اكتبه باحترام دون إهانة أي دين أو شخص، وميّز النص الصريح عن الاستنتاج والرأي،
 ولا تقتبس آية من الذاكرة: أضف رمز سفرها وإصحاحها وآيتها لتظهر حرفيًا من فاندايك.</p>
 <label>العنوان بالفصحى</label><input id="aaTitle" placeholder="مثال: هل تغيّر النص؟">
 <label>التصنيف</label><select id="aaCat">${APO_CATS.map(c=>`<option>${c}</option>`).join("")}</select>
 <label>الموضوع</label><input id="aaTopic" placeholder="مثال: التحريف والمخطوطات">
 <label>السؤال / الشبهة</label><textarea id="aaQ" rows="3"></textarea>
 <label>ما يقوله النص صراحة</label><textarea id="aaText" rows="3"></textarea>
 <label>الرد / التوضيح</label><textarea id="aaAns" rows="5"></textarea>
 <label>تمييز نص / استنتاج / رأي</label><textarea id="aaDist" rows="2"></textarea>
 <label>خلاصة هادئة</label><textarea id="aaConc" rows="2"></textarea>
 <label>المصدر (إن وجد)</label><input id="aaSource" placeholder="كتاب أو موقع أو محاضرة">
 <label>الشاهد المرتبط نصًا</label><input id="aaRef" placeholder="مثال: يوحنا 14: 6">
 <div class="row"><div><label>رمز السفر</label><input id="aaCode" placeholder="JHN" dir="ltr"></div>
 <div><label>الإصحاح</label><input id="aaCh" type="number" min="1"></div></div>
 <div class="row"><div><label>من آية</label><input id="aaFrom" type="number" min="1"></div>
 <div><label>إلى آية</label><input id="aaTo" type="number" min="1"></div></div>
 <label>كلمات مفتاحية للبحث</label><input id="aaKw" placeholder="كلمات مفصولة بمسافات">
 <button class="primary" id="aaSave">حفظ سؤالي على هذا الجهاز</button>
 <p id="aaMsg" class="mut" aria-live="polite"></p>`);
 return openScr("أضف سؤالك الدفاعي",html,root=>{
  const msg=root.querySelector("#aaMsg"),v=id=>root.querySelector(id).value;
  root.querySelector("#aaSave").onclick=()=>{
   try{const item=addMyApo({title:v("#aaTitle"),cat:v("#aaCat"),topic:v("#aaTopic"),
     question:v("#aaQ"),textSays:v("#aaText"),answer:v("#aaAns"),
     distinguish:v("#aaDist"),conclusion:v("#aaConc"),source:v("#aaSource"),
     ref:v("#aaRef"),code:v("#aaCode"),ch:v("#aaCh"),from:v("#aaFrom"),to:v("#aaTo"),
     keywords:v("#aaKw")});
    msg.textContent=`حُفظ سؤالك «${item.title}» ⭐ على هذا الجهاز. ارجع لقائمة الأسئلة لتراه.`;}
   catch(e){msg.textContent="تعذّر الحفظ: "+e.message;}};
 },"apo-add:"+Date.now());
}
function apologeticsScreen(){
 const items=allApologetics();
 const topics=[...new Set(items.map(x=>x.topic))];
 const html=card(`<div style="text-align:center"><span class="badge">Gado · S.R.S</span>
 <h2>الشبهات والدفاعيات</h2></div>
 <p class="mut">قسم كبير خاص بالشبهات الوهمية حول الكتاب المقدس والدفاعيات
 والأسئلة المعروفة حول العقيدة المسيحية: <b>${items.length} سؤالًا</b> مصنفة،
 كل جواب بهيكل واضح وآية حرفيًا من فاندايك وتمييز نص/استنتاج/رأي وخلاصة هادئة محترمة
 دون إهانة أي دين أو شخص ودون اختلاق شواهد أو وقائع.
 المرجعية: الكتاب المقدس وحده.
 أسئلتك ⭐ محفوظة على جهازك فقط وتشملها النسخة الاحتياطية الكاملة.</p>
 <h3>الأقسام</h3><div class="screen-menu">
 ${APO_CATS.map(c=>`<button class="filebtn" data-apo-cat="${E(c)}">🛡️ ${E(c)} — ${apoFilter(items,{cat:c}).length} سؤالًا</button>`).join("")}
 </div>
 <h3>بحث وتصفية في كل الأسئلة</h3>
 <label>ابحث</label><input id="apoSearch" placeholder="مثال: تحريف، قيامة، ثالوث، معمودية، ألم">
 <div class="row"><div><label>التصنيف</label><select id="apoCat">
 <option value="">الكل</option>${APO_CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>الموضوع</label><select id="apoTopic"><option value="">كل المواضيع</option>
 ${topics.map(t=>`<option>${E(t)}</option>`).join("")}</select></div></div>
 <label style="display:block"><input type="checkbox" id="apoMine" style="width:auto"> أسئلتي فقط ⭐</label>
 <p id="apoCount" class="mut" aria-live="polite"></p>
 <div id="apoList" class="screen-menu"></div>
 <h3>أسئلتي الخاصة</h3>
 <button id="apoAdd">➕ أضف سؤالي الدفاعي الخاص</button>
 <button id="apoExport">⬇️ تصدير أسئلتي JSON</button>
 <button id="apoImportBtn">⬆️ استيراد أسئلة JSON</button>
 <input id="apoImport" type="file" accept=".json,application/json" style="display:none">
 <h3>مصادر هذا القسم — روابط خارجية فقط</h3>
 <p class="mut">استُند إلى بنية ومواضيع وتصنيفات هذه المصادر بصياغة أصلية دون نسخ محتواها المحمي حرفيًا،
 وهي مذكورة أيضًا مصنفة دفاعيات في «مكتبة مراجع» مع تنبيه حقوق كل منها.</p>
 <div class="screen-menu">
 ${APO_SOURCES.map(src=>`<a class="filebtn" href="${E(src.url)}" target="_blank" rel="noopener noreferrer">🌐 ${E(src.title)}</a>`).join("")}
 </div>
 <p id="apoMsg" class="mut" aria-live="polite"></p>`);
 return openScr("الشبهات والدفاعيات",html,root=>{
  const list=root.querySelector("#apoList"),count=root.querySelector("#apoCount"),
   msg=root.querySelector("#apoMsg");
  root.querySelectorAll("[data-apo-cat]").forEach(b=>b.onclick=()=>
   apoCategoryScreen(b.dataset.apoCat));
  const render=()=>{
   const found=apoFilter(allApologetics(),{q:root.querySelector("#apoSearch").value,
    cat:root.querySelector("#apoCat").value,topic:root.querySelector("#apoTopic").value,
    mineOnly:root.querySelector("#apoMine").checked});
   count.textContent=`${found.length} سؤالًا`;
   list.innerHTML=found.map(x=>`<button class="filebtn" data-apo="${x.id}">
    ${x.mine?"⭐":"🛡️"} ${E(x.title)} — ${E(x.cat)} · ${E(x.topic)}</button>`).join("")||
    '<p class="mut">لا سؤال مطابق؛ جرّب كلمة أخرى.</p>';
   list.querySelectorAll("[data-apo]").forEach(b=>b.onclick=()=>
    apoDetailScreen(allApologetics().find(x=>x.id===b.dataset.apo)));
  };
  root.querySelector("#apoSearch").oninput=render;
  ["#apoCat","#apoTopic","#apoMine"].forEach(s=>root.querySelector(s).onchange=render);
  root.querySelector("#apoAdd").onclick=()=>apoAddScreen();
  root.querySelector("#apoExport").onclick=()=>{
   const n=exportMyApo();msg.textContent=n?`صُدّرت ${n} من أسئلتك الدفاعية.`:"لا أسئلة خاصة بعد لتصديرها.";};
  const input=root.querySelector("#apoImport");
  root.querySelector("#apoImportBtn").onclick=()=>input.click();
  input.onchange=async e=>{
   try{const raw=JSON.parse(await e.target.files[0].text());
    const r=importMyApoData(raw);
    msg.textContent=`تم الاستيراد بالدمج: أُضيفت ${r.added} أسئلة وتُركت ${r.skipped} موجودة أو غير صالحة.`;
    render();}
   catch(err){msg.textContent="تعذّر الاستيراد: "+err.message;}};
  render();
 },"apologetics:"+Date.now());
}



/* ================= ربط القوائم ================= */

/* ================= تحديث 19: أدوات دراسة عميقة ================= */
const SERIES_KEY="sermon-series-v1";
async function copyTxt(t,msg){try{await navigator.clipboard.writeText(t);toastF(msg||"✓ نُسخ إلى الحافظة");}
 catch(e){toastF("تعذّر النسخ التلقائي؛ حدّد النص وانسخه يدويًا.");}}
async function refVersesHtml(refs){
 let html="";
 for(const r of refs||[]){
  const vs=await versesOf(r[0],r[1],r[2],r[3]).catch(()=>[]);
  html+=`<div class="card"><b class="gold">${E(r[4]||"")}</b>`+
   vs.map((v,i)=>`<p>«${E(v)}» <span class="mut">(${r[1]}: ${r[2]+i})</span></p>`).join("")+
   `<p class="mut">الآيات حرفيًا من ترجمة فاندايك العربية.</p></div>`;}
 return html;}
async function refVersesText(refs){
 let out="";
 for(const r of refs||[]){const vs=await versesOf(r[0],r[1],r[2],r[3]).catch(()=>[]);
  out+=`\n${r[4]||""}\n`+vs.map((v,i)=>`«${v}» (${r[1]}: ${r[2]+i})`).join("\n")+"\n";}
 return out;}
function catalogFilter(items,q,cat){
 const nq=normF(q||"");
 return items.filter(x=>(!cat||x.cat===cat)&&(!nq||
  normF(x.title+" "+x.cat+" "+(x.keywords||"")+" "+(x.body||"")).includes(nq)));}
function catalogScreen(title,intro,items,opts){
 opts=opts||{};const cats=[...new Set(items.map(x=>x.cat))];
 const html=card(`<h2>${E(title)}</h2><p class="mut">${intro}</p>
 <label>بحث</label><input data-cat-q placeholder="ابحث بكلمة أو اسم أو مرجع...">
 <label>التصنيف</label><select data-cat-c><option value="">الكل (${items.length})</option>
 ${cats.map(c=>`<option value="${E(c)}">${E(c)} (${items.filter(x=>x.cat===c).length})</option>`).join("")}</select>
 <div data-cat-list></div>`);
 return openScr(title,html,root=>{
  const list=root.querySelector("[data-cat-list]");
  const draw=()=>{
   const found=catalogFilter(items,root.querySelector("[data-cat-q]").value,
    root.querySelector("[data-cat-c]").value);
   list.innerHTML=`<p class="mut">${found.length} نتيجة</p>`+found.map(x=>
    `<button class="filebtn" data-cat-id="${E(x.id)}">${E(x.title)} <span class="badge">${E(x.cat)}</span></button>`).join("");
   list.querySelectorAll("[data-cat-id]").forEach(b=>b.onclick=()=>{
    const x=items.find(y=>y.id===b.dataset.catId);catalogDetailScreen(title,x,opts);});};
  root.querySelector("[data-cat-q]").oninput=draw;
  root.querySelector("[data-cat-c]").onchange=draw;draw();});}
async function catalogDetailScreen(parentTitle,x,opts){
 opts=opts||{};
 const verses=await refVersesHtml(x.refs);
 const html=card(`<h2>${E(x.title)}</h2><p><span class="badge">${E(x.cat)}</span></p>
 ${x.body?`<p>${E(x.body)}</p>`:""}${x.extra||""}
 <button class="primary" data-cat-copy>نسخ البطاقة كاملة</button>`)+verses+
 (opts.note?card(`<p class="mut">${opts.note}</p>`):"");
 return openScr(x.title,html,root=>{
  root.querySelector("[data-cat-copy]").onclick=async()=>
   copyTxt(`${x.title} — ${x.cat}\n${x.body||""}\n`+await refVersesText(x.refs));
  if(opts.onDetail)opts.onDetail(root,x);});}

/* ---- 1) محرّك بحث بالجذور ---- */
async function rootsScreen(){
 const html=card(`<h2>🔤 محرّك بحث بالجذور</h2>
 <p class="mut">ابحث بجذر عبري أو يوناني، أو برقم Strong مثل H7225 أو G26،
 أو بحروف عربية تقابل الجذر صوتيًا (تحويل اجتهادي موسوم). النتائج من قاموس Strong
 وفهرس مواضع التطبيق في العهدين، وكل مدخل يفتح بشاشة مستقلة بكل مواضعه.</p>
 <label>اللغة</label><select id="rootLang"><option value="h">عبرية — العهد القديم</option>
 <option value="g">يونانية — العهد الجديد</option></select>
 <label>الجذر أو رقم Strong</label><input id="rootQ" placeholder="مثال: ברא أو H7225 أو ἀγάπη أو G26 أو حبب">
 <button class="primary" id="rootGo">ابحث في الجذور</button>
 <p id="rootMsg" class="mut" aria-live="polite"></p><div id="rootList"></div>`);
 return openScr("محرّك بحث بالجذور",html,root=>{
  root.querySelector("#rootGo").onclick=async()=>{
   const lang=root.querySelector("#rootLang").value;
   const q=root.querySelector("#rootQ").value.trim();
   const msg=root.querySelector("#rootMsg"),list=root.querySelector("#rootList");
   if(!q){msg.textContent="اكتب جذرًا أو رقم Strong أولًا.";return;}
   msg.textContent="جارٍ تحميل فهرس المواضع وقاموس Strong...";
   try{
    const [index,lex]=await Promise.all([loadOrigIndex(),loadOrigStrong()]);
    await loadBooks();
    const res=origRootSearch(lang,q,index,lex);
    msg.textContent=res.entries.length?
     `${res.entries.length} مدخلًا${res.converted?" — التحويل الصوتي الاجتهادي: "+res.converted:""}`:
     "لا نتائج لهذا الجذر في النص المعتمد؛ جرّب صيغة أقصر أو رقم Strong.";
    list.innerHTML=res.entries.map((e,i)=>
     `<button class="filebtn" data-root-i="${i}"><b dir="auto">${E(e.lemma)}</b> ${E(e.tr||"")}
     <span class="badge">${lang==="h"?"H":"G"}${e.num}</span>
     <span class="badge">${e.refs.length} موضعًا</span></button>`).join("");
    list.querySelectorAll("[data-root-i]").forEach(b=>b.onclick=()=>
     rootEntryScreen(lang,res.entries[+b.dataset.rootI]));
   }catch(err){msg.textContent="تعذّر تحميل بيانات الجذور؛ تأكد من الاتصال أو حمّل التطبيق كاملًا للعمل دون اتصال.";}};});}
function rootEntryScreen(lang,e){
 const booksIn=[...new Set(e.refs.map(rc=>origRefDecode(rc).code))];
 const html=card(`<h2 dir="auto">${E(e.lemma)}</h2>
 <p><span class="badge">${lang==="h"?"عبري H":"يوناني G"}${e.num}</span>
 <span class="badge">${e.refs.length} موضعًا</span></p>
 <p>النقحرة: <b dir="ltr">${E(e.tr||"")}</b> · النطق: <b dir="ltr">${E(e.pron||"")}</b></p>
 <p dir="ltr" style="text-align:left">${E(e.def||"")}</p>
 <p class="mut">التعريف الإنجليزي من قاموس Strong (Open Scriptures، CC-BY-SA).</p>
 <label>تصفية المواضع بسفر</label><select id="rootBook"><option value="">كل الأسفار</option>
 ${booksIn.map(c=>`<option value="${c}">${E(origRefLabel(c,"","").trim())}</option>`).join("")}</select>
 <button class="primary" id="rootCopy">نسخ المدخل ومواضعه</button>
 <div id="rootRefs"></div>`);
 return openScr(e.lemma,html,root=>{
  const box=root.querySelector("#rootRefs");
  const draw=()=>{
   const code=root.querySelector("#rootBook").value;
   const refs=code?e.refs.filter(rc=>origRefDecode(rc).code===code):e.refs;
   box.innerHTML=origVerseListHtml("root"+e.num+Date.now(),refs,60);
   origWireVerseLists(box);};
  root.querySelector("#rootBook").onchange=draw;draw();
  root.querySelector("#rootCopy").onclick=()=>copyTxt(
   `${e.lemma} (${lang==="h"?"H":"G"}${e.num}) ${e.tr||""}\n${e.def||""}\nالمواضع (${e.refs.length}): `+
   [...new Set(e.refs.map(rc=>{const r=origRefDecode(rc);return origRefLabel(r.code,r.ch,r.v);}))].join("؛ "));});}

/* ---- 2) مقارنة مخطوطات وفروق نصية ---- */
let _varCache=null;
async function loadVariantsF(){
 if(!_varCache)_varCache=await (await fetch("variants.json")).json();
 return _varCache;}
async function variantsScreen(){
 let data;try{data=await loadVariantsF();}
 catch(e){return openScr("مقارنة مخطوطات",card(`<h2>📜 مقارنة مخطوطات</h2>
  <p>تعذّر تحميل بيانات الفروق النصية؛ تأكد من الاتصال أو حمّل التطبيق كاملًا.</p>`));}
 await loadBooks();
 const items=data.items.map((x,i)=>({id:"var"+i,cat:x.code==="GEN"||x.code==="DEU"||x.code==="PSA"||x.code==="ISA"||x.code==="1SA"||x.code==="JER"?"العهد القديم":"العهد الجديد",
  title:x.title,keywords:(typeof shortName==="function"?shortName(books.find(b=>b.code===x.code)||{name:x.code}):x.code)+" "+x.ch+":"+x.v,
  body:`القراءة المستلمة (فاندايك): ${x.received}\nالقراءة النقدية: ${x.critical}\nشواهد المخطوطات: ${x.evidence}\nملاحظة: ${x.note}`,
  refs:[[x.code,x.ch,x.v,x.v,(typeof shortName==="function"?shortName(books.find(b=>b.code===x.code)||{name:x.code}):x.code)+" "+x.ch+": "+x.v]]}));
 return catalogScreen("📜 مقارنة مخطوطات وفروق نصية",
  `${items.length} فرقًا نصيًا موثقًا. ${E(data.note||"")} التمييز واضح: ما تقوله المخطوطات واقعة موثقة، وترجيح قراءة على أخرى اجتهاد علمي موسوم.`,
  items,{note:"الفرق النصي لا يعني تحريفًا؛ كثرة المخطوطات هي ما يكشف الفروق ويحفظ النص. العقائد الكبرى لا تقف على موضع واحد مختلف فيه."});}

/* ---- 3) خريطة رحلات بولس ---- */
const PAUL_JOURNEYS=[
{id:"j1",cat:"الرحلة الأولى",title:"الرحلة التبشيرية الأولى (نحو 46-48م)",body:"مع برنابا، من أنطاكية سورية إلى قبرص وجنوب آسيا الصغرى والعودة. المسافات تقريبية بالكيلومتر من المحطة السابقة.",stops:[
 ["أنطاكية سورية",13,1,3,0,"الانطلاق بدعوة الروح القدس وإرسال الكنيسة."],
 ["سلوكية ثم سلاميس بقبرص",13,4,5,180,"إبحار إلى قبرص والكرازة في المجامع."],
 ["بافوس",13,6,12,150,"مواجهة عليم الساحر وإيمان الوالي سرجيوس بولس."],
 ["برجة بمفيلية",13,13,13,300,"إبحار إلى آسيا الصغرى وعودة يوحنا مرقس."],
 ["أنطاكية بيسيدية",13,14,52,160,"عظة بولس في المجمع ورفض و قبول بين الأمم."],
 ["إيقونية",14,1,7,130,"إيمان كثيرين واضطهاد."],
 ["لسترة",14,8,20,35,"شفاء مقعد ورجم بولس وقيامه."],
 ["دربة",14,20,21,90,"تلمذة كثيرين ثم العودة بتثبيت الكنائس."],
 ["العودة إلى أنطاكية",14,21,28,700,"تقرير للكنيسة عما فتح الله للأمم."]]},
{id:"j2",cat:"الرحلة الثانية",title:"الرحلة التبشيرية الثانية (نحو 49-52م)",body:"مع سيلا ثم تيموثاوس ولوقا، عبور إلى أوروبا لأول مرة. المسافات تقريبية.",stops:[
 ["أنطاكية سورية",15,36,41,0,"خلاف حول مرقس واختيار سيلا."],
 ["دربة ولسترة",16,1,5,450,"ضم تيموثاوس إلى الفريق."],
 ["ترواس",16,6,10,600,"رؤيا الرجل المكدوني: اعبر وأعنا."],
 ["فيلبي",16,11,40,250,"ليدية، والجارية، والسجن والزلزلة."],
 ["تسالونيكي",17,1,9,150,"كرازة ثلاثة سبوت وهيجان."],
 ["بيرية",17,10,15,70,"فحص الكتب كل يوم."],
 ["أثينا",17,16,34,350,"خطاب أريوس باغوس عن الإله المجهول."],
 ["كورنثوس",18,1,18,80,"سنة ونصف مع أكيلا وبريسكلا."],
 ["أفسس ثم قيصرية وأورشليم",18,19,22,1250,"عودة بحرية وتحية الكنيسة."]]},
{id:"j3",cat:"الرحلة الثالثة",title:"الرحلة التبشيرية الثالثة (نحو 53-57م)",body:"تثبيت الكنائس وإقامة طويلة في أفسس، ثم إلى أورشليم رغم التحذيرات. المسافات تقريبية.",stops:[
 ["أنطاكية وغلاطية وفريجية",18,23,23,600,"تشديد جميع التلاميذ."],
 ["أفسس",19,1,41,500,"سنتان، معجزات، وشغب ديمتريوس."],
 ["مكدونية",20,1,2,400,"وعظ كثير وتشجيع."],
 ["اليونان (كورنثوس)",20,2,3,400,"ثلاثة أشهر وكتابة رومية غالبًا."],
 ["فيلبي وترواس",20,3,12,650,"أفتيخوس يقام من الموت."],
 ["ميليتس",20,13,38,400,"وداع شيوخ أفسس المؤثر."],
 ["صور وقيصرية",21,1,14,820,"تحذيرات أغابوس وإصرار بولس."],
 ["أورشليم",21,15,40,100,"القبض عليه في الهيكل."]]},
{id:"j4",cat:"رحلة روما",title:"رحلة الأسر إلى روما (نحو 59-62م)",body:"أسيرًا بعد محاكمات قيصرية، عاصفة وغرق سفينة، ثم روما. المسافات تقريبية.",stops:[
 ["قيصرية وصيدا",27,1,3,110,"الإبحار تحت حراسة يوليوس."],
 ["ميرا بليكية",27,5,6,500,"تبديل السفينة إلى سفينة إسكندرية."],
 ["كريت والموانئ الحسنة",27,7,13,400,"تحذير بولس من الإبحار."],
 ["العاصفة ومالطة",27,14,44,900,"أربعة عشر يومًا وغرق السفينة ونجاة الجميع."],
 ["مالطة",28,1,10,0,"الأفعى وشفاء والد بوبليوس."],
 ["سرقوسا وريغيوم",28,11,13,270,"ثلاثة أيام ثم إبحار شمالًا."],
 ["بوطيولي",28,13,15,300,"إخوة يستقبلونه."],
 ["روما",28,16,31,200,"سنتان يكرز بملكوت الله بلا مانع."]]}];
function paulScreen(){
 const items=PAUL_JOURNEYS.map(j=>({id:j.id,cat:j.cat,title:j.title,body:j.body,
  keywords:j.stops.map(s=>s[0]).join(" "),refs:[["ACT",j.stops[0][1],j.stops[0][2],j.stops[0][3],"محطة الانطلاق — أعمال "+j.stops[0][1]+": "+j.stops[0][2]]],
  extra:`<p>المحطات مرتبة (المسافة تقريبية من السابقة):</p>`+j.stops.map((s,i)=>
   `<button class="filebtn" data-paul-stop="${j.id}|${i}">${i+1}. ${E(s[0])} — أعمال ${s[1]}: ${s[2]}${s[4]?" · نحو "+s[4]+" كم":""}</button>`).join("")+
   `<p class="mut">المجموع التقريبي: نحو ${j.stops.reduce((a,s)=>a+s[4],0).toLocaleString("ar")} كم. المسافات تقديرية لتوضيح بُعد الرحلة، لا قياسات دقيقة.</p>`}));
 const p=catalogScreen("🗺️ خريطة رحلات بولس",
  "رحلاته الثلاث ورحلة الأسر إلى روما، محطات مرتبة من سفر أعمال الرسل، وكل محطة بشاشة مستقلة وآيات فاندايك حرفيًا. المسافات تقريبية ومعلنة كتقريبية.",
  items,{note:"التواريخ والمسافات تقديرات علمية تقريبية؛ ترتيب المحطات والأحداث من نص أعمال الرسل نفسه.",
   onDetail:root=>paulWire(root)});
 return p;}
function paulWire(root){
 root.querySelectorAll("[data-paul-stop]").forEach(b=>b.onclick=()=>{
  const [jid,i]=b.dataset.paulStop.split("|");
  const j=PAUL_JOURNEYS.find(x=>x.id===jid),s=j.stops[+i];
  catalogDetailScreen(j.title,{id:jid+i,cat:j.cat,title:s[0],
   body:s[5]+(s[4]?` المسافة من المحطة السابقة نحو ${s[4]} كم (تقريبية).`:""),
   refs:[["ACT",s[1],s[2],s[3],"أعمال الرسل "+s[1]+": "+s[2]+"-"+s[3]]]});});}


/* ---- 4) سلسلة عظات ---- */
function seriesPlan(chapters,weeks){
 weeks=Math.max(1,Math.min(weeks,chapters));
 const out=[];let start=1;
 for(let w=0;w<weeks;w++){
  const remain=chapters-start+1,left=weeks-w;
  const size=Math.ceil(remain/left),end=start+size-1;
  out.push({week:w+1,from:start,to:end});start=end+1;}
 return out;}
function mySeries(){return readLocalJson(SERIES_KEY,[]);}
async function seriesScreen(){
 await loadBooks();
 const opts=books.map(b=>`<option value="${b.code}">${E(shortName(b))} (${b.chapters} إصحاحًا)</option>`).join("");
 const saved=mySeries();
 const html=card(`<h2>📚 سلسلة عظات من سفر كامل</h2>
 <p class="mut">اختر سفرًا وعدد الأسابيع، فيوزَّع على نصوص متوازنة أسبوعًا أسبوعًا.
 كل أسبوع يفتح في «من النص إلى المنبر»، والسلسلة تُحفظ محليًا وتُنسخ وتُطبع.</p>
 <label>السفر</label><select id="serBook">${opts}</select>
 <label>عدد الأسابيع</label><input id="serWeeks" type="number" min="1" max="52" value="8">
 <button class="primary" id="serGo">وزّع السلسلة</button>
 <div id="serOut"></div>`)
 +card(`<h3>سلاسلي المحفوظة (${saved.length})</h3><div id="serSaved">${
  saved.map(s=>`<button class="filebtn" data-ser-id="${E(s.id)}">${E(s.title)} — ${s.weeks} أسابيع</button>`).join("")||"<p class='mut'>لا سلاسل محفوظة بعد.</p>"}</div>`);
 return openScr("سلسلة عظات",html,root=>{
  root.querySelectorAll("[data-ser-id]").forEach(b=>b.onclick=()=>{
   const s=mySeries().find(x=>x.id===b.dataset.serId);if(s)seriesDetailScreen(s);});
  root.querySelector("#serGo").onclick=()=>{
   const code=root.querySelector("#serBook").value;
   const book=books.find(b=>b.code===code);
   const weeks=Math.max(1,Math.min(52,+root.querySelector("#serWeeks").value||8));
   const plan=seriesPlan(book.chapters,weeks);
   const s={id:"ser"+Date.now(),code,title:"سلسلة "+shortName(book),weeks:plan.length,plan,
    createdAt:new Date().toISOString()};
   const all=mySeries();all.unshift(s);
   if(safeLocalSet(SERIES_KEY,JSON.stringify(all),"سلسلة العظات"))toastF("✓ حُفظت السلسلة محليًا");
   seriesDetailScreen(s);};});}
function seriesDetailScreen(s){
 const name=s.title.replace("سلسلة ","");
 const html=card(`<h2>${E(s.title)}</h2><p class="mut">${s.weeks} أسابيع، توزيع متوازن للإصحاحات.
 اضغط أي أسبوع لبدء بنائه في «من النص إلى المنبر».</p>
 ${s.plan.map(p=>`<button class="filebtn" data-ser-week="${p.week}">الأسبوع ${p.week}: ${E(name)} ${p.from}${p.to>p.from?"-"+p.to:""}</button>`).join("")}
 <button class="primary" id="serCopy">نسخ خطة السلسلة</button>
 <button id="serPrint">طباعة الخطة</button>
 <button id="serDel">حذف هذه السلسلة</button>`);
 return openScr(s.title,html,root=>{
  root.querySelectorAll("[data-ser-week]").forEach(b=>b.onclick=()=>{
   const p=s.plan[+b.dataset.serWeek-1];
   pathScreen({code:s.code,ch:p.from,from:1,to:1,focus:`${s.title} — الأسبوع ${p.week}`});});
  root.querySelector("#serCopy").onclick=()=>copyTxt(s.title+"\n"+
   s.plan.map(p=>`الأسبوع ${p.week}: ${name} ${p.from}${p.to>p.from?"-"+p.to:""}`).join("\n"));
  root.querySelector("#serPrint").onclick=()=>window.print();
  root.querySelector("#serDel").onclick=()=>{
   safeLocalSet(SERIES_KEY,JSON.stringify(mySeries().filter(x=>x.id!==s.id)),"سلسلة العظات");
   toastF("حُذفت السلسلة");seriesScreen();};});}

/* ---- 5) معجم أسماء الأعلام ---- */
const NAMES_DATA=[
["آدم","أشخاص","أول إنسان، خلقه الله على صورته، وسقط بأكله من الشجرة المنهي عنها.",["GEN",1,26,28,"تكوين 1: 26-28"]],
["حواء","أشخاص","أول امرأة وأم كل حي.",["GEN",3,20,20,"تكوين 3: 20"]],
["نوح","أشخاص","بار في جيله، بنى الفلك ونجا من الطوفان مع بيته.",["GEN",6,13,22,"تكوين 6: 13-22"]],
["إبراهيم","أشخاص","أبو المؤمنين، دعاه الله من أور وأعطاه وعد النسل والأرض والبركة للأمم.",["GEN",12,1,3,"تكوين 12: 1-3"]],
["سارة","أشخاص","امرأة إبراهيم وأم إسحاق ابن الموعد.",["GEN",21,1,3,"تكوين 21: 1-3"]],
["إسحاق","أشخاص","ابن الموعد، قدّمه إبراهيم على المذبح ففداه الله بكبش.",["GEN",22,9,13,"تكوين 22: 9-13"]],
["يعقوب","أشخاص","ابن إسحاق، صارع الملاك وسُمّي إسرائيل، أبو الأسباط الاثني عشر.",["GEN",32,27,28,"تكوين 32: 27-28"]],
["يوسف","أشخاص","بيع لمصر وصار الثاني بعد فرعون وحفظ إخوته من المجاعة.",["GEN",50,19,21,"تكوين 50: 19-21"]],
["موسى","أشخاص","قائد الخروج ومستلم الناموس في سيناء، كليم الله.",["EXO",3,10,12,"خروج 3: 10-12"]],
["هارون","أشخاص","أخو موسى وأول رئيس كهنة لإسرائيل.",["EXO",28,1,3,"خروج 28: 1-3"]],
["يشوع","أشخاص","خليفة موسى وقائد دخول أرض الموعد.",["JOS",1,6,9,"يشوع 1: 6-9"]],
["راعوث","أشخاص","موآبية التصقت بنعمي وبإله إسرائيل، جدة داود.",["RUT",1,16,17,"راعوث 1: 16-17"]],
["صموئيل","أشخاص","نبي وقاضٍ مسح شاول ثم داود ملكين.",["1SA",3,19,21,"1 صموئيل 3: 19-21"]],
["داود","أشخاص","راعٍ صار ملكًا، صاحب المزامير، ومن نسله جاء المسيح.",["1SA",17,45,47,"1 صموئيل 17: 45-47"]],
["سليمان","أشخاص","ابن داود، بنى الهيكل واشتهر بالحكمة.",["1KI",3,9,12,"1 ملوك 3: 9-12"]],
["إيليا","أشخاص","نبي واجه أنبياء البعل على جبل الكرمل.",["1KI",18,36,39,"1 ملوك 18: 36-39"]],
["أليشع","أشخاص","تلميذ إيليا وخليفته، صاحب معجزات كثيرة.",["2KI",2,9,14,"2 ملوك 2: 9-14"]],
["إشعياء","أشخاص","نبي المسيح المتألم والملك الآتي.",["ISA",53,4,6,"إشعياء 53: 4-6"]],
["إرميا","أشخاص","نبي البكاء، حذّر من السبي ورأى تحققه.",["JER",1,4,8,"إرميا 1: 4-8"]],
["حزقيال","أشخاص","نبي السبي ورؤيا العظام اليابسة.",["EZK",37,4,6,"حزقيال 37: 4-6"]],
["دانيال","أشخاص","أسير في بابل ثبت في إيمانه وفسر الأحلام والرؤى.",["DAN",1,8,9,"دانيال 1: 8-9"]],
["يونان","أشخاص","نبي أُرسل إلى نينوى فهرب ثم أطاع.",["JON",1,1,3,"يونان 1: 1-3"]],
["أستير","أشخاص","ملكة فارسية أنقذت شعبها من الإبادة.",["EST",4,14,16,"أستير 4: 14-16"]],
["أيوب","أشخاص","رجل بار تألم وثبت، ومثال الصبر.",["JOB",1,20,22,"أيوب 1: 20-22"]],
["يوحنا المعمدان","أشخاص","السابق الذي أعد طريق الرب وعمّد يسوع.",["MAT",3,1,3,"متى 3: 1-3"]],
["مريم العذراء","أشخاص","أم يسوع، قبلت كلمة الملاك بإيمان وتواضع.",["LUK",1,46,49,"لوقا 1: 46-49"]],
["بطرس","أشخاص","صياد صار رسولًا، أنكر ثم رُدّ ورعى الخراف.",["JHN",21,15,17,"يوحنا 21: 15-17"]],
["يوحنا الرسول","أشخاص","التلميذ الذي كان يسوع يحبه، كاتب الإنجيل والرؤيا.",["JHN",21,20,22,"يوحنا 21: 20-22"]],
["بولس","أشخاص","مضطهد صار رسول الأمم وكاتب أغلب رسائل العهد الجديد.",["ACT",9,3,6,"أعمال 9: 3-6"]],
["برنابا","أشخاص","ابن الوعظ، رافق بولس في الرحلة الأولى.",["ACT",4,36,37,"أعمال 4: 36-37"]],
["تيموثاوس","أشخاص","تلميذ بولس الشاب وخادم أفسس.",["1TI",4,12,13,"1 تيموثاوس 4: 12-13"]],
["أورشليم","أماكن","مدينة الملك العظيم، فيها الهيكل والصليب والقيامة والعنصرة.",["PSA",122,6,9,"مزمور 122: 6-9"]],
["بيت لحم","أماكن","مدينة داود وميلاد يسوع تحقيقًا لميخا.",["MIC",5,2,2,"ميخا 5: 2"]],
["الناصرة","أماكن","بلدة نشأة يسوع في الجليل.",["LUK",4,16,19,"لوقا 4: 16-19"]],
["كفرناحوم","أماكن","مدينة خدمة يسوع على بحر الجليل.",["MAT",4,13,16,"متى 4: 13-16"]],
["أريحا","أماكن","أول مدينة سقطت أمام يشوع، ومدينة زكا.",["JOS",6,20,21,"يشوع 6: 20-21"]],
["حبرون","أماكن","مدينة الآباء ومدفنهم في مغارة المكفيلة.",["GEN",23,17,20,"تكوين 23: 17-20"]],
["بابل","أماكن","عاصمة السبي، رمز الكبرياء المضاد لله.",["PSA",137,1,4,"مزمور 137: 1-4"]],
["نينوى","أماكن","عاصمة آشور التي تابت بكرازة يونان.",["JON",3,5,10,"يونان 3: 5-10"]],
["أنطاكية سورية","أماكن","منطلق الرحلات التبشيرية، وفيها دُعي التلاميذ مسيحيين أولًا.",["ACT",11,25,26,"أعمال 11: 25-26"]],
["دمشق","أماكن","مدينة اهتداء شاول على طريقها.",["ACT",9,3,6,"أعمال 9: 3-6"]],
["أفسس","أماكن","مدينة خدمة بولس الطويلة وكنيسة رؤيا الأولى.",["ACT",19,8,10,"أعمال 19: 8-10"]],
["كورنثوس","أماكن","مدينة يونانية غنية كتب لها بولس رسالتين.",["1CO",1,1,3,"1 كورنثوس 1: 1-3"]],
["روما","أماكن","عاصمة الإمبراطورية، إليها وصل بولس أسيرًا كارزًا.",["ACT",28,30,31,"أعمال 28: 30-31"]],
["جبل سيناء","أماكن","جبل إعطاء الناموس والعهد لموسى.",["EXO",19,16,20,"خروج 19: 16-20"]],
["جبل الكرمل","أماكن","مواجهة إيليا وأنبياء البعل ونار الرب.",["1KI",18,36,39,"1 ملوك 18: 36-39"]],
["نهر الأردن","أماكن","عبره يشوع واعتمد فيه يسوع.",["MAT",3,13,17,"متى 3: 13-17"]],
["بحر الجليل","أماكن","مسرح خدمة يسوع ودعوة التلاميذ وتهدئة العاصفة.",["MRK",4,37,41,"مرقس 4: 37-41"]]];
function namesScreen(){
 const items=NAMES_DATA.map((n,i)=>({id:"name"+i,title:n[0],cat:n[1],body:n[2],refs:[n[3]]}));
 return catalogScreen("📖 معجم أسماء الأعلام",
  `${items.length} اسمًا من أشخاص وأماكن، سير مختصرة ومواضع أساسية وآيات فاندايك حرفيًا. للمواضع الكاملة استخدم البحث الشامل وبنك الأماكن في التطبيق.`,
  items,{note:"السير مختصرة للتعريف السريع؛ التفاصيل في النصوص المذكورة وسياقها."});}

/* ---- 6) خط زمني تفاعلي موسع ---- */
async function timelineScreen(){
 let data;try{data=await (await fetch("chrono.json")).json();}
 catch(e){return openScr("خط زمني موسع",card(`<h2>⏳ خط زمني موسع</h2><p>تعذّر تحميل بيانات الخط الزمني؛ تأكد من الاتصال أو حمّل التطبيق كاملًا.</p>`));}
 await loadBooks();
 const conf={0:"مختلف عليه",1:"تقريبي",2:"مؤكد/مرساة"};
 const items=(data.timeline||[]).map((e,i)=>{
  const b=books.find(x=>x.code===e.code);
  const bn=b?shortName(b):e.code;
  return {id:"tl"+i,cat:e.era,title:`${e.date} — ${e.title}`,
   body:`العصر: ${e.era}. التاريخ: ${e.date} (درجة الثقة: ${conf[e.conf]||"تقريبي"}). المرجع: ${bn} ${e.ch}.`,
   keywords:e.title+" "+e.date,refs:[[e.code,e.ch,1,1,bn+" "+e.ch+": 1"]]};});
 return catalogScreen("⏳ خط زمني تفاعلي موسع",
  `${items.length} حدثًا من الخلق إلى الرؤيا، قابل للبحث والتصفية بالعصر. ${E(data.timelineNote||"")}`,
  items,{note:"التواريخ القديمة تقريبية ما لم توسم مؤكدة؛ النص الكتابي هو المرجع، والتأريخ اجتهاد علمي."});}

/* ---- 7) مقارنة ترجمات موسعة ---- */
async function translationsScreen(){
 await loadBooks();
 const opts=books.map(b=>`<option value="${b.code}">${E(shortName(b))}</option>`).join("");
 const html=card(`<h2>🔀 مقارنة ترجمات موسعة</h2>
 <p class="mut">فاندايك العربية (نص التطبيق الأساسي حرفيًا) مقابل King James الإنجليزية
 (نص 1769، ملك عام) آية بآية. الترجمات العربية الحديثة محمية بحقوق نشر فلا تُنسخ هنا؛
 قارنها من نسختك الخاصة ودوّن ملاحظاتك. الأقواس [ ] في KJV كلمات مضافة في الترجمة.</p>
 <label>السفر</label><select id="trBook">${opts}</select>
 <div class="row"><div><label>الإصحاح</label><input id="trCh" type="number" min="1" value="1"></div>
 <div><label>من آية</label><input id="trFrom" type="number" min="1" value="1"></div>
 <div><label>إلى آية</label><input id="trTo" type="number" min="1" value="5"></div></div>
 <button class="primary" id="trGo">قارن المقطع</button>
 <p id="trMsg" class="mut" aria-live="polite"></p><div id="trOut"></div>`);
 return openScr("مقارنة ترجمات موسعة",html,root=>{
  root.querySelector("#trGo").onclick=async()=>{
   const code=root.querySelector("#trBook").value;
   const ch=+root.querySelector("#trCh").value||1;
   const from=+root.querySelector("#trFrom").value||1;
   const to=Math.max(from,+root.querySelector("#trTo").value||from);
   const msg=root.querySelector("#trMsg"),out=root.querySelector("#trOut");
   msg.textContent="جارٍ التحميل...";
   try{
    const [vd,kjv]=await Promise.all([versesOf(code,ch,from,to),
     fetch("kjv/"+code+".json").then(r=>r.json())]);
    const kv=(kjv[ch-1]||[]).slice(from-1,to);
    const bn=shortName(books.find(b=>b.code===code));
    msg.textContent=`${bn} ${ch}: ${from}-${to}`;
    out.innerHTML=vd.map((v,i)=>card(`<b class="gold">${E(bn)} ${ch}: ${from+i}</b>
     <p>«${E(v)}» <span class="mut">(فاندايك)</span></p>
     <p dir="ltr" style="text-align:left">${E(kv[i]||"—")} <span class="mut">(KJV)</span></p>`)).join("")+
     `<button class="primary" id="trCopy">نسخ المقارنة</button>`;
    out.querySelector("#trCopy").onclick=()=>copyTxt(`${bn} ${ch}: ${from}-${to}\n`+
     vd.map((v,i)=>`${ch}: ${from+i} فاندايك: «${v}»\nKJV: ${kv[i]||""}`).join("\n"));
   }catch(e){msg.textContent="تعذّر تحميل المقارنة؛ تأكد من السفر والإصحاح والاتصال.";}};});}

/* ---- 8) نبوات وتحققها ---- */
const PROPHECIES=[
["نسل المرأة يسحق رأس الحية","نبوات مسيانية","الوعد الأول بعد السقوط، تحقق في المسيح المولود من امرأة الغالب على إبليس.",[["GEN",3,15,15,"النبوة — تكوين 3: 15"],["GAL",4,4,5,"التحقق — غلاطية 4: 4-5"]]],
["بركة الأمم في نسل إبراهيم","نبوات مسيانية","في نسلك تتبارك جميع قبائل الأرض، تحقق في المسيح.",[["GEN",12,3,3,"النبوة — تكوين 12: 3"],["GAL",3,16,16,"التحقق — غلاطية 3: 16"]]],
["نبي مثل موسى","نبوات مسيانية","يقيم الرب نبيًا مثل موسى، طبّقه بطرس على يسوع.",[["DEU",18,15,18,"النبوة — تثنية 18: 15-18"],["ACT",3,22,23,"التحقق — أعمال 3: 22-23"]]],
["ابن داود ملكًا إلى الأبد","نبوات مسيانية","عهد داود ببيت وملك ثابت، تحقق في يسوع ابن داود.",[["2SA",7,12,16,"النبوة — 2 صموئيل 7: 12-16"],["LUK",1,32,33,"التحقق — لوقا 1: 32-33"]]],
["الميلاد في بيت لحم","نبوات مسيانية","من بيت لحم يخرج المتسلط على إسرائيل.",[["MIC",5,2,2,"النبوة — ميخا 5: 2"],["MAT",2,5,6,"التحقق — متى 2: 5-6"]]],
["العذراء تحبل وتلد ابنًا","نبوات مسيانية","علامة عمانوئيل، طبّقها متى على ميلاد يسوع.",[["ISA",7,14,14,"النبوة — إشعياء 7: 14"],["MAT",1,22,23,"التحقق — متى 1: 22-23"]]],
["الدخول إلى أورشليم على جحش","نبوات مسيانية","ملكك يأتي وديعًا راكبًا على أتان وجحش.",[["ZEC",9,9,9,"النبوة — زكريا 9: 9"],["MAT",21,4,5,"التحقق — متى 21: 4-5"]]],
["ثلاثون من الفضة","نبوات مسيانية","أجرة الراعي المرفوض ثلاثون من الفضة.",[["ZEC",11,12,13,"النبوة — زكريا 11: 12-13"],["MAT",27,9,10,"التحقق — متى 27: 9-10"]]],
["العبد المتألم","نبوات مسيانية","مجروح لأجل معاصينا، تحقق في صليب المسيح.",[["ISA",53,4,6,"النبوة — إشعياء 53: 4-6"],["1PE",2,24,24,"التحقق — 1 بطرس 2: 24"]]],
["ثقبوا يديّ ورجليّ","نبوات مسيانية","مزمور الصليب واقتسام الثياب والقرعة.",[["PSA",22,16,18,"النبوة — مزمور 22: 16-18"],["JHN",19,23,24,"التحقق — يوحنا 19: 23-24"]]],
["لم يُترك في الهاوية ولا رأى فسادًا","نبوات مسيانية","نبوة القيامة فسرها بطرس وبولس عن يسوع لا داود.",[["PSA",16,10,10,"النبوة — مزمور 16: 10"],["ACT",2,31,32,"التحقق — أعمال 2: 31-32"]]],
["انسكاب الروح على كل بشر","نبوات مسيانية","نبوة يوئيل تحققت يوم العنصرة.",[["JOL",2,28,29,"النبوة — يوئيل 2: 28-29"],["ACT",2,16,18,"التحقق — أعمال 2: 16-18"]]],
["العهد الجديد على القلب","نبوات العهد","عهد جديد لا كالقديم، تحقق بدم المسيح.",[["JER",31,31,34,"النبوة — إرميا 31: 31-34"],["HEB",8,8,10,"التحقق — عبرانيين 8: 8-10"]]],
["قلب لحم بدل قلب الحجر","نبوات العهد","تجديد داخلي بروح الله.",[["EZK",36,26,27,"النبوة — حزقيال 36: 26-27"],["2CO",3,3,3,"التحقق — 2 كورنثوس 3: 3"]]],
["سقوط بابل","نبوات تاريخية","نبوات إشعياء وإرميا عن خراب بابل تحققت تاريخيًا.",[["ISA",13,19,20,"النبوة — إشعياء 13: 19-20"],["DAN",5,30,31,"التحقق — دانيال 5: 30-31"]]],
["كورش يطلق المسبيين","نبوات تاريخية","سمّى إشعياء كورش قبل ميلاده بزمن طويل بحسب النص.",[["ISA",44,28,28,"النبوة — إشعياء 44: 28"],["EZR",1,1,3,"التحقق — عزرا 1: 1-3"]]],
["خراب الهيكل","نبوات تاريخية","أنبأ يسوع بخراب الهيكل وتحقق سنة 70م.",[["MAT",24,1,2,"النبوة — متى 24: 1-2"],["LUK",21,20,24,"التفصيل — لوقا 21: 20-24"]]],
["المسيح يأتي ثانية","نبوات مستقبلية","وعد المجيء الثاني لم يتحقق بعد؛ ننتظره بيقين الوعد.",[["JHN",14,2,3,"الوعد — يوحنا 14: 2-3"],["ACT",1,10,11,"الوعد — أعمال 1: 10-11"]]]];
function propheciesScreen(){
 const items=PROPHECIES.map((p,i)=>({id:"prop"+i,title:p[0],cat:p[1],body:p[2],refs:p[3]}));
 return catalogScreen("🔭 نبوات وتحققها",
  `${items.length} نبوة جدولًا: النص النبوي ونص التحقق، آيات فاندايك حرفيًا. ما لم يتحقق بعد موسوم مستقبليًا بلا تأويل قسري.`,
  items,{note:"التمييز: النبوة نص، وربطها بتحققها كما يقدمه العهد الجديد نفسه؛ التطبيقات الزائدة اجتهاد موسوم."});}

/* ---- 9) أمثال يسوع ---- */
const PARABLES=[
["الزارع","الملكوت والكلمة","أربعة أنواع تربة أمام كلمة الملكوت؛ السؤال: أي قلب أنا؟",[["MAT",13,3,9,"متى 13: 3-9"],["MAT",13,18,23,"التفسير — متى 13: 18-23"]]],
["الزوان","الملكوت والكلمة","الخير والشر ينموان معًا حتى الحصاد؛ لا تستعجل الدينونة.",[["MAT",13,24,30,"متى 13: 24-30"]]],
["حبة الخردل","الملكوت والكلمة","بداية صغيرة ونمو عظيم لملكوت الله.",[["MAT",13,31,32,"متى 13: 31-32"]]],
["الخميرة","الملكوت والكلمة","الملكوت يعمل من الداخل حتى يخمر الكل.",[["MAT",13,33,33,"متى 13: 33"]]],
["الكنز المخفي","الملكوت والكلمة","قيمة الملكوت تستحق بيع كل شيء.",[["MAT",13,44,44,"متى 13: 44"]]],
["اللؤلؤة الكثيرة الثمن","الملكوت والكلمة","التاجر يبيع الكل ليشتري اللؤلؤة الواحدة.",[["MAT",13,45,46,"متى 13: 45-46"]]],
["الشبكة","الملكوت والكلمة","فرز أخير بين الأبرار والأشرار.",[["MAT",13,47,50,"متى 13: 47-50"]]],
["السامري الصالح","المحبة والرحمة","القريب هو من يصنع الرحمة، لا من يشبهني.",[["LUK",10,30,37,"لوقا 10: 30-37"]]],
["الابن الضال","المحبة والرحمة","أب يركض لابن تائب ويحتضن ابنًا أكبر غاضبًا.",[["LUK",15,11,32,"لوقا 15: 11-32"]]],
["الخروف الضال","المحبة والرحمة","فرح السماء بخاطئ واحد يتوب.",[["LUK",15,3,7,"لوقا 15: 3-7"]]],
["الدرهم المفقود","المحبة والرحمة","الله يبحث عن المفقود حتى يجده.",[["LUK",15,8,10,"لوقا 15: 8-10"]]],
["العبد الذي لا يرحم","المحبة والرحمة","من غُفر له الكثير يجب أن يغفر للقليل.",[["MAT",18,23,35,"متى 18: 23-35"]]],
["الفريسي والعشار","الصلاة والتواضع","المنكسر يرجع مبررًا لا المتكبر.",[["LUK",18,9,14,"لوقا 18: 9-14"]]],
["الأرملة وقاضي الظلم","الصلاة والتواضع","الصلاة اللجوجة ولا ينبغي أن يُملّ.",[["LUK",18,1,8,"لوقا 18: 1-8"]]],
["الصديق في نصف الليل","الصلاة والتواضع","اللجاجة في الصلاة والأب يعطي الروح القدس.",[["LUK",11,5,13,"لوقا 11: 5-13"]]],
["الغني الغبي","المال والأمانة","حياة الإنسان ليست من أمواله.",[["LUK",12,16,21,"لوقا 12: 16-21"]]],
["الوكيل الظالم","المال والأمانة","حكمة في استخدام مال الظلم لأغراض أبدية.",[["LUK",16,1,13,"لوقا 16: 1-13"]]],
["الغني ولعازر","المال والأمانة","هوة ثابتة بعد الموت؛ اسمعوا موسى والأنبياء الآن.",[["LUK",16,19,31,"لوقا 16: 19-31"]]],
["الوزنات","المال والأمانة","أمانة في القليل ومساءلة عند عودة السيد.",[["MAT",25,14,30,"متى 25: 14-30"]]],
["الأمناء (المنا)","المال والأمانة","تاجروا حتى آتي.",[["LUK",19,11,27,"لوقا 19: 11-27"]]],
["العمال في الكرم","النعمة والدعوة","نعمة صاحب الكرم لا تُقاس بساعات العمل.",[["MAT",20,1,16,"متى 20: 1-16"]]],
["الابنان","النعمة والدعوة","الطاعة الفعلية لا القول وحده.",[["MAT",21,28,32,"متى 21: 28-32"]]],
["الكرامون الأردياء","النعمة والدعوة","رفض الابن وحجر الزاوية.",[["MAT",21,33,44,"متى 21: 33-44"]]],
["عرس ابن الملك","النعمة والدعوة","دعوة عامة ولباس عرس مطلوب.",[["MAT",22,1,14,"متى 22: 1-14"]]],
["العشاء العظيم","النعمة والدعوة","أعذار المدعوين ودعوة الفقراء.",[["LUK",14,15,24,"لوقا 14: 15-24"]]],
["العذارى العشر","السهر والمجيء","استعداد دائم لأن الساعة غير معلومة.",[["MAT",25,1,13,"متى 25: 1-13"]]],
["العبد الأمين والحكيم","السهر والمجيء","يقظة وأمانة في غياب السيد.",[["MAT",24,45,51,"متى 24: 45-51"]]],
["التينة التي لا تثمر","السهر والمجيء","مهلة للتوبة وثمر منتظر.",[["LUK",13,6,9,"لوقا 13: 6-9"]]],
["البيت على الصخر","الحياة والطاعة","سماع الكلام والعمل به ثبات في العاصفة.",[["MAT",7,24,27,"متى 7: 24-27"]]],
["البرج والملك المحارب","الحياة والطاعة","حساب كلفة التلمذة قبل البدء.",[["LUK",14,25,33,"لوقا 14: 25-33"]]],
["الملح الذي فسد","الحياة والطاعة","تلميذ بلا طعم لا يصلح لشيء.",[["MAT",5,13,13,"متى 5: 13"]]],
["السراج على المنارة","الحياة والطاعة","نور ظاهر يمجد الآب.",[["MAT",5,14,16,"متى 5: 14-16"]]],
["الباب الضيق","الحياة والطاعة","اجتهدوا أن تدخلوا من الباب الضيق.",[["LUK",13,23,30,"لوقا 13: 23-30"]]],
["الخراف والجداء","السهر والمجيء","الدينونة على أساس محبة عملية لإخوة الملك.",[["MAT",25,31,46,"متى 25: 31-46"]]]];
function parablesScreen(){
 const items=PARABLES.map((p,i)=>({id:"par"+i,title:"مثل "+p[0],cat:p[1],
  body:"السياق والتفسير والتطبيق: "+p[2],refs:p[3]}));
 return catalogScreen("🌱 أمثال يسوع",
  `${items.length} مثلًا مصنفة بسياقها وتفسيرها وتطبيقها، وآيات فاندايك حرفيًا من مواضعها.`,
  items,{note:"التفسير حيث قدمه يسوع نفسه في النص؛ التطبيق العملي اجتهاد خدمي موسوم."});}

/* ---- 10) معجزات الكتاب ---- */
const MIRACLES=[
["الضربات العشر","العهد القديم","قضاء على آلهة مصر وتحرير الشعب.",[["EXO",7,14,25,"خروج 7: 14-25"]]],
["شق البحر الأحمر","العهد القديم","الرب يحارب عن شعبه وينجيه.",[["EXO",14,21,31,"خروج 14: 21-31"]]],
["المن والسلوى","العهد القديم","عناية الله اليومية في البرية.",[["EXO",16,13,18,"خروج 16: 13-18"]]],
["الماء من الصخرة","العهد القديم","الله يسقي العطاش في القفر.",[["EXO",17,5,7,"خروج 17: 5-7"]]],
["سقوط أسوار أريحا","العهد القديم","النصرة بالطاعة لا بالقوة.",[["JOS",6,20,21,"يشوع 6: 20-21"]]],
["وقوف الشمس في جبعون","العهد القديم","الرب يحارب عن إسرائيل.",[["JOS",10,12,14,"يشوع 10: 12-14"]]],
["نار الكرمل","العهد القديم","الرب هو الله أمام البعل.",[["1KI",18,36,39,"1 ملوك 18: 36-39"]]],
["إقامة ابن الأرملة (إيليا)","العهد القديم","رحمة الله ببيت أرملة فقيرة.",[["1KI",17,20,24,"1 ملوك 17: 20-24"]]],
["شفاء نعمان من البرص","العهد القديم","نعمة تصل إلى غريب يطيع الكلمة.",[["2KI",5,13,15,"2 ملوك 5: 13-15"]]],
["الفتية الثلاثة في الأتون","العهد القديم","حضور الله مع الأمناء في النار.",[["DAN",3,24,27,"دانيال 3: 24-27"]]],
["دانيال في جب الأسود","العهد القديم","الله يسد أفواه الأسود.",[["DAN",6,21,23,"دانيال 6: 21-23"]]],
["يونان والحوت","العهد القديم","علامة لقيامة المسيح كما قال يسوع.",[["JON",1,17,17,"يونان 1: 17"],["MAT",12,39,40,"متى 12: 39-40"]]],
["تحويل الماء خمرًا","العهد الجديد","أول آيات يسوع في قانا ومجده يظهر.",[["JHN",2,7,11,"يوحنا 2: 7-11"]]],
["شفاء ابن خادم الملك","العهد الجديد","الإيمان بكلمة يسوع عن بُعد.",[["JHN",4,49,53,"يوحنا 4: 49-53"]]],
["صيد السمك الكثير","العهد الجديد","دعوة بطرس لصيد الناس.",[["LUK",5,4,11,"لوقا 5: 4-11"]]],
["شفاء المفلوج","العهد الجديد","سلطان ابن الإنسان أن يغفر الخطايا.",[["MRK",2,10,12,"مرقس 2: 10-12"]]],
["شفاء نازفة الدم","العهد الجديد","إيمان يلمس يسوع فينال شفاء وسلامًا.",[["MRK",5,33,34,"مرقس 5: 33-34"]]],
["إقامة ابنة يايرس","العهد الجديد","لا تخف، آمن فقط.",[["MRK",5,39,42,"مرقس 5: 39-42"]]],
["إشباع الخمسة آلاف","العهد الجديد","يسوع خبز الحياة يشبع الجموع.",[["JHN",6,10,14,"يوحنا 6: 10-14"]]],
["المشي على الماء","العهد الجديد","أنا هو، لا تخافوا.",[["MAT",14,25,33,"متى 14: 25-33"]]],
["شفاء المولود أعمى","العهد الجديد","نور العالم يفتح عيونًا وقلوبًا.",[["JHN",9,6,7,"يوحنا 9: 6-7"]]],
["إقامة لعازر","العهد الجديد","أنا هو القيامة والحياة.",[["JHN",11,43,44,"يوحنا 11: 43-44"]]],
["شفاء البرص العشرة","العهد الجديد","واحد رجع يشكر؛ أين التسعة؟",[["LUK",17,15,19,"لوقا 17: 15-19"]]],
["شفاء بارتيماوس الأعمى","العهد الجديد","إيمان يصرخ وينال البصر ويتبع.",[["MRK",10,51,52,"مرقس 10: 51-52"]]],
["القيامة من الأموات","العهد الجديد","أعظم معجزة وأساس الإيمان المسيحي.",[["MAT",28,5,7,"متى 28: 5-7"]]],
["شفاء الأعرج عند الباب الجميل","العهد الجديد","باسم يسوع قم وامش.",[["ACT",3,6,10,"أعمال 3: 6-10"]]],
["إقامة طابيثا","العهد الجديد","رحمة الكنيسة الأولى وثمرها.",[["ACT",9,39,42,"أعمال 9: 39-42"]]],
["خروج بطرس من السجن","العهد الجديد","صلاة الكنيسة تفتح أبواب الحديد.",[["ACT",12,6,11,"أعمال 12: 6-11"]]],
["زلزلة سجن فيلبي","العهد الجديد","خلاص السجان وبيته.",[["ACT",16,25,34,"أعمال 16: 25-34"]]],
["إقامة أفتيخوس","العهد الجديد","حياة تعود في اجتماع الكلمة وكسر الخبز.",[["ACT",20,9,12,"أعمال 20: 9-12"]]]];
function miraclesScreen(){
 const items=MIRACLES.map((m,i)=>({id:"mir"+i,title:m[0],cat:m[1],body:"الدرس: "+m[2],refs:m[3]}));
 return catalogScreen("✨ معجزات الكتاب",
  `${items.length} معجزة مصنفة عهدين مع دروسها، وآيات فاندايك حرفيًا.`,
  items,{note:"المعجزات علامات على ملكوت الله وشخص المسيح، لا عروض قوة؛ الدرس تطبيق خدمي."});}

/* ---- 11) أوزان ومقاييس ---- */
const MEASURES=[
["الذراع","طول",0.45,"متر","من المرفق إلى طرف الأصابع، نحو 45 سم؛ ذراع ملكية أطول قليلًا.",["GEN",6,15,15,"تكوين 6: 15"]],
["الشبر","طول",0.225,"متر","نصف ذراع تقريبًا، نحو 22.5 سم.",["EXO",28,16,16,"خروج 28: 16"]],
["الأصبع","طول",0.019,"متر","نحو 1.9 سم.",["JER",52,21,21,"إرميا 52: 21"]],
["القصبة","طول",2.7,"متر","ست أذرع تقريبًا، نحو 2.7 م.",["EZK",40,5,5,"حزقيال 40: 5"]],
["الاستاديون","طول",185,"متر","نحو 185 مترًا؛ 60 استاديون نحو 11 كم.",["LUK",24,13,13,"لوقا 24: 13"]],
["الميل الروماني","طول",1480,"متر","نحو 1.48 كم.",["MAT",5,41,41,"متى 5: 41"]],
["سفر سبت","طول",900,"متر","نحو 900 متر تقريبًا.",["ACT",1,12,12,"أعمال 1: 12"]],
["الجيرة","وزن",0.57,"غرام","عشرون جيرة = شاقل، نحو 0.57 غ.",["EXO",30,13,13,"خروج 30: 13"]],
["الشاقل","وزن",11.4,"غرام","نحو 11.4 غرام فضة.",["GEN",23,15,16,"تكوين 23: 15-16"]],
["المنا","وزن",570,"غرام","نحو 570 غرامًا (50 شاقلًا).",["1KI",10,17,17,"1 ملوك 10: 17"]],
["الوزنة (الطالنط)","وزن",34.2,"كغ","نحو 34 كغ؛ مبلغ ضخم جدًا.",["MAT",18,24,24,"متى 18: 24"]],
["الدينار","وزن",3.9,"غرام","عملة فضية رومانية، أجرة يوم عامل.",["MAT",20,2,2,"متى 20: 2"]],
["الدرهم","وزن",3.4,"غرام","عملة يونانية قريبة من الدينار.",["LUK",15,8,9,"لوقا 15: 8-9"]],
["الأومر","حجم جاف",2.2,"لتر","عشر الإيفة، نحو 2.2 لتر منّ يومي.",["EXO",16,16,18,"خروج 16: 16-18"]],
["الإيفة","حجم جاف",22,"لتر","نحو 22 لترًا.",["RUT",2,17,17,"راعوث 2: 17"]],
["الحومر/الكر","حجم جاف",220,"لتر","عشر إيفات، نحو 220 لترًا.",["EZK",45,11,11,"حزقيال 45: 11"]],
["اللوج","حجم سائل",0.3,"لتر","نحو 0.3 لتر زيت.",["LEV",14,10,10,"لاويين 14: 10"]],
["الهين","حجم سائل",3.7,"لتر","نحو 3.7 لتر.",["EXO",29,40,40,"خروج 29: 40"]],
["البث","حجم سائل",22,"لتر","نحو 22 لترًا كالإيفة.",["1KI",7,26,26,"1 ملوك 7: 26"]],
["المتريطس","حجم سائل",39,"لتر","نحو 39 لترًا؛ جرار قانا.",["JHN",2,6,6,"يوحنا 2: 6"]]];
function measuresScreen(){
 const items=MEASURES.map((m,i)=>({id:"mea"+i,title:m[0],cat:m[1],
  body:`${m[4]} الوحدة الواحدة ≈ ${m[2]} ${m[3]} (تقريبي، يختلف باختلاف العصر والمنطقة).`,
  refs:[m[5]],
  extra:`<label>حوّل: كم ${E(m[0])}؟</label><input type="number" min="0" value="1" data-mea-in>
   <p data-mea-out class="gold"></p>`}));
 const p=catalogScreen("⚖️ أوزان ومقاييس كتابية",
  `${items.length} وحدة طول ووزن وحجم وتحويلها لوحدات اليوم، وكل بطاقة فيها محوّل فوري. القيم تقريبية معلنة.`,
  items,{note:"المقاييس القديمة لم تكن موحدة كاليوم؛ الأرقام تقديرات علمية تقريبية لفهم حجم النص لا لقياس دقيق.",
   onDetail:(root,x)=>{const m=MEASURES[+x.id.slice(3)];
    const inp=root.querySelector("[data-mea-in]"),out=root.querySelector("[data-mea-out]");
    if(!inp)return;const draw=()=>{const n=+inp.value||0;
     out.textContent=`${n} ${m[0]} ≈ ${(n*m[2]).toLocaleString("ar",{maximumFractionDigits:3})} ${m[3]} (تقريبي)`;};
    inp.oninput=draw;draw();}});
 return p;}

/* ---- 12) أعياد وذبائح العهد القديم ---- */
const FEASTS=[
["الفصح","الأعياد","ذكرى الخروج من مصر بدم الحمل؛ المسيح فصحنا ذُبح لأجلنا.",[["EXO",12,11,14,"خروج 12: 11-14"],["1CO",5,7,8,"1 كورنثوس 5: 7-8"]]],
["عيد الفطير","الأعياد","سبعة أيام بلا خمير رمز الطهارة والانفصال عن الشر.",[["LEV",23,6,8,"لاويين 23: 6-8"]]],
["الباكورة","الأعياد","أول الحصاد يقدم للرب؛ المسيح باكورة الراقدين.",[["LEV",23,10,11,"لاويين 23: 10-11"],["1CO",15,20,20,"1 كورنثوس 15: 20"]]],
["عيد الأسابيع (الخمسين)","الأعياد","حصاد القمح؛ وفيه حل الروح القدس على الكنيسة.",[["LEV",23,15,17,"لاويين 23: 15-17"],["ACT",2,1,4,"أعمال 2: 1-4"]]],
["عيد الأبواق","الأعياد","نفخ بالأبواق في رأس السنة العبرية، دعوة للتوبة واليقظة.",[["LEV",23,23,25,"لاويين 23: 23-25"]]],
["يوم الكفارة","الأعياد","دخول رئيس الكهنة مرة في السنة بدم؛ المسيح دخل مرة واحدة بدم نفسه.",[["LEV",16,30,34,"لاويين 16: 30-34"],["HEB",9,11,12,"عبرانيين 9: 11-12"]]],
["عيد المظال","الأعياد","سكنى المظال تذكار البرية؛ الله سكن بيننا في المسيح.",[["LEV",23,39,43,"لاويين 23: 39-43"],["JHN",1,14,14,"يوحنا 1: 14"]]],
["السنة السبتية واليوبيل","الأعياد","راحة الأرض وحرية العبيد ورد الملك كل خمسين سنة.",[["LEV",25,8,13,"لاويين 25: 8-13"]]],
["المحرقة","الذبائح","تُحرق كلها على المذبح؛ تكريس كامل لله، والمسيح قدم نفسه بالكامل.",[["LEV",1,3,9,"لاويين 1: 3-9"],["EPH",5,2,2,"أفسس 5: 2"]]],
["تقدمة الدقيق","الذبائح","قربان بلا دم من دقيق وزيت ولبان؛ شكر وعطاء.",[["LEV",2,1,3,"لاويين 2: 1-3"]]],
["ذبيحة السلامة","الذبائح","شركة وفرح أمام الرب يأكل منها المقدم؛ سلامنا بالمسيح.",[["LEV",3,1,5,"لاويين 3: 1-5"],["ROM",5,1,1,"رومية 5: 1"]]],
["ذبيحة الخطية","الذبائح","تكفير عن خطية غير متعمدة؛ المسيح صار خطية لأجلنا.",[["LEV",4,27,31,"لاويين 4: 27-31"],["2CO",5,21,21,"2 كورنثوس 5: 21"]]],
["ذبيحة الإثم","الذبائح","تكفير وردّ الحق لصاحبه مع زيادة.",[["LEV",5,15,16,"لاويين 5: 15-16"]]],
["الحمل اليومي","الذبائح","حمل صباحًا وحمل مساءً كل يوم؛ حمل الله يرفع خطية العالم.",[["EXO",29,38,42,"خروج 29: 38-42"],["JHN",1,29,29,"يوحنا 1: 29"]]],
["التيس المطلق (عزازيل)","الذبائح","يحمل خطايا الشعب إلى البرية في يوم الكفارة.",[["LEV",16,20,22,"لاويين 16: 20-22"]]],
["البقرة الحمراء","الذبائح","رمادها للتطهير من نجاسة الموت.",[["NUM",19,2,6,"عدد 19: 2-6"],["HEB",9,13,14,"عبرانيين 9: 13-14"]]]];
function feastsScreen(){
 const items=FEASTS.map((f,i)=>({id:"fea"+i,title:f[0],cat:f[1],body:f[2],refs:f[3]}));
 return catalogScreen("🕎 أعياد وذبائح العهد القديم",
  `${items.length} عيدًا وذبيحة وعلاقتها بالمسيح كما يربطها العهد الجديد، آيات فاندايك حرفيًا.`,
  items,{note:"الربط بالمسيح كما يقدمه العهد الجديد صراحة؛ لا تُبنى عقائد على رموز بلا سند كتابي."});}


/* ---- تحديث 20: صلاوات الكتاب + بركات الكتاب ---- */
const BIBLE_PRAYERS=[
 ["صلاة حنة — من المرارة إلى التسبيح","شكر وتسبيح","بعد استجابة الله لصلاتها بابن، صلّت حنة تسبيحًا يعلن سيادة الله ورفعه للمتضعين. تصلح لخدمة شكر وشهادة استجابة.",[["1SA",2,1,10,"1 صموئيل 2: 1-10"]]],
 ["صلاة سليمان في تدشين الهيكل","تكريس وعبادة","وقف سليمان أمام المذبح وصلّى معترفًا بعظمة الله وطالبًا سماعه لشعبه. تصلح لتكريس مكان أو خدمة جديدة.",[["1KI",8,22,30,"1 ملوك 8: 22-30"]]],
 ["صلاة دانيال — اعتراف وتضرع","اعتراف وتوبة","اعترف دانيال بخطية شعبه دون تبرير، واتكل على مراحم الله لا بر الإنسان. نموذج لصلاة توبة جماعية.",[["DAN",9,4,19,"دانيال 9: 4-19"]]],
 ["صلاة يونان من جوف الحوت","ضيق ونجاة","من عمق الضيق دعا يونان الرب فاستجاب. صلاة من يظن أن الباب أُغلق نهائيًا.",[["JON",2,2,9,"يونان 2: 2-9"]]],
 ["صلاة حبقوق — فرح رغم الخسارة","ضيق ونجاة","حين لا يزهر التين ولا يكون ثمر، يبقى الرب نفسه موضوع الفرح. صلاة إيمان في زمن القحط والخسارة.",[["HAB",3,17,19,"حبقوق 3: 17-19"]]],
 ["الصلاة الربانية","تعليم يسوع","علّم يسوع تلاميذه أن يصلوا هكذا: أبانا، ليتقدس اسمك، ليأت ملكوتك. مدرسة الصلاة اليومية.",[["MAT",6,9,13,"متى 6: 9-13"]]],
 ["صلاة يسوع في جثسيماني","تعليم يسوع","في أشد الألم صلّى يسوع: لتكن لا إرادتي بل إرادتك. تسليم كامل لمشيئة الآب.",[["MAT",26,39,42,"متى 26: 39-42"]]],
 ["صلاة يسوع الشفاعية","تعليم يسوع","رفع يسوع عينيه إلى السماء وصلّى لأجل تلاميذه وكل من يؤمن بكلامهم.",[["JHN",17,1,5,"يوحنا 17: 1-5"]]],
 ["صلاة استفانوس وهو يُرجم","غفران للأعداء","أول شهيد صلّى لأجل قاتليه: يا رب لا تقم لهم هذه الخطية. قمة الغفران بالمسيح.",[["ACT",7,59,60,"أعمال 7: 59-60"]]],
 ["صلاة بولس لأجل أفسس","شفاعة للكنيسة","أحنى بولس ركبتيه طالبًا أن يتقوى المؤمنون بالروح ويمتلئوا إلى كل ملء الله.",[["EPH",3,14,21,"أفسس 3: 14-21"]]],
 ["تسبحة مريم","شكر وتسبيح","عظّمت مريم الرب وابتهجت روحها بالله مخلصها، معلنة قلبه نحو المتضعين.",[["LUK",1,46,55,"لوقا 1: 46-55"]]],
 ["تسبحة زكريا","شكر وتسبيح","بارك زكريا الرب إله إسرائيل لأنه افتقد شعبه وصنع فداء، وأشرق بنور من العلاء.",[["LUK",1,68,79,"لوقا 1: 68-79"]]],
 ["صلاة سمعان الشيخ","شكر وتسبيح","رأى سمعان خلاص الله بعينيه فطلب أن يُطلق بسلام. صلاة رضا واكتمال العمر.",[["LUK",2,29,32,"لوقا 2: 29-32"]]],
 ["صلاة يعبيص","طلب وبركة","دعا يعبيص إله إسرائيل أن يباركه ويوسع تخومه ويحفظه من الشر، فآتاه الله بما سأل.",[["1CH",4,10,10,"1 أخبار 4: 10"]]],
 ["صلاة نحميا لأجل شعبه","اعتراف وتوبة","بكى نحميا وصام وصلّى معترفًا بخطايا شعبه قبل أن يبدأ البناء. الصلاة قبل العمل.",[["NEH",1,5,11,"نحميا 1: 5-11"]]],
 ["تضرع موسى لأجل الشعب","شفاعة للكنيسة","تضرع موسى أمام الرب لأجل شعب أخطأ، متكلًا على وعود الله لأبراهيم وإسحاق ويعقوب.",[["EXO",32,11,13,"خروج 32: 11-13"]]],
 ["مزمور التوبة — ارحمني يا الله","اعتراف وتوبة","صلاة داود بعد سقوطه: قلبًا نقيًا اخلق فيّ يا الله. نموذج التوبة الصادقة وطلب التجديد.",[["PSA",51,1,12,"مزمور 51: 1-12"]]],
 ["الرب راعيّ","ثقة وتعزية","مزمور الثقة في وادي ظل الموت: عصاك وعكازك هما يعزيانني. لتعزية الحزانى والمرضى.",[["PSA",23,1,6,"مزمور 23: 1-6"]]]
].map((x,i)=>({id:"pr"+i,cat:x[1],title:x[0],body:x[2],refs:x[3],keywords:x[0]+" "+x[1]}));
function prayersScreen(){
 return catalogScreen("🙏 صلاوات الكتاب",
  `${BIBLE_PRAYERS.length} صلاة من الكتاب مصنفة بالمناسبة، بنصها حرفيًا من فاندايك وسياقها ومتى تصلح في الخدمة، مع نسخ كامل. نصلي مباشرة إلى الآب بالمسيح، كهنوت كل المؤمنين.`,
  BIBLE_PRAYERS,{note:"الصلاة الكتابية نموذج يعلّمنا، لا صيغة سحرية؛ نصلي بقلب صادق وكلماتنا أيضًا."});}
const BIBLE_BLESSINGS=[
 ["يباركك الرب ويحرسك","ختام الخدمة","بركة الرب لشعبه في العهد القديم، نعلنها اليوم بالمسيح على المؤمنين في ختام العبادة. نسميها بركة كتابية، ويعلنها خادم الكلمة باسم الرب.",[["NUM",6,24,26,"عدد 6: 24-26"]]],
 ["نعمة ربنا يسوع المسيح","ختام الخدمة","بركة بولس الختامية الثالوثية: نعمة المسيح ومحبة الله وشركة الروح القدس.",[["2CO",13,14,14,"2 كورنثوس 13: 14"]]],
 ["وإله السلام نفسه يقدسكم","ختام الخدمة","بركة تقديس وحفظ كامل: روحًا ونفسًا وجسدًا بلا لوم عند مجيء الرب.",[["1TH",5,23,24,"1 تسالونيكي 5: 23-24"]]],
 ["وإله السلام الذي أقام من الأموات راعي الخراف","ختام الخدمة","بركة عبرانيين: إله السلام يكملكم في كل عمل صالح لتصنعوا مشيئته.",[["HEB",13,20,21,"عبرانيين 13: 20-21"]]],
 ["والقادر أن يحفظكم غير عاثرين","ختام الخدمة","خاتمة يهوذا: حفظ وتقديم أمام مجده بلا عيب في ابتهاج.",[["JUD",1,24,25,"يهوذا 24-25"]]],
 ["الرب يحفظك من كل شر","حفظ وسفر","بركة الحفظ في الدخول والخروج، من الآن وإلى الدهر. للمسافرين والمودّعين.",[["PSA",121,7,8,"مزمور 121: 7-8"]]],
 ["ورب السلام نفسه يعطيكم السلام","سلام وطمأنينة","سلام الرب في كل حين من كل وجه، وحضوره مع الجميع.",[["2TH",3,16,16,"2 تسالونيكي 3: 16"]]],
 ["وسلام الله الذي يفوق كل عقل","سلام وطمأنينة","سلام يحفظ القلوب والأفكار في المسيح يسوع، في القلق والاضطراب.",[["PHP",4,7,7,"فيلبي 4: 7"]]],
 ["وليملأكم إله الرجاء كل سرور وسلام","سلام وطمأنينة","ملء الرجاء بقوة الروح القدس لمن يثق بالرب.",[["ROM",15,13,13,"رومية 15: 13"]]],
 ["ليكافئ الرب عملك","مناسبات وزيارات","بركة بوعز لراعوث: أجر كامل من عند الرب الذي جاءت تحتمي تحت جناحيه.",[["RUT",2,12,12,"راعوث 2: 12"]]],
 ["والله القدير يباركك","مناسبات وزيارات","بركة إسحاق ليعقوب: إثمار وتكثير وميراث بركة أبراهيم.",[["GEN",28,3,4,"تكوين 28: 3-4"]]],
 ["الإله القديم ملجأ","حفظ وسفر","بركة موسى الأخيرة: الأذرع الأبدية من تحت، وحماية في الطريق.",[["DEU",33,27,27,"تثنية 33: 27"]]],
 ["ليتحنن الله علينا وليباركنا","عبادة جماعية","بركة جماعية ليعرف في الأرض طريق الرب وبين الأمم خلاصه.",[["PSA",67,1,2,"مزمور 67: 1-2"]]],
 ["وإله كل نعمة","تعزية وتثبيت","بعد الألم اليسير: تكميل وتثبيت وتقوية وتمكين من إله كل نعمة.",[["1PE",5,10,11,"1 بطرس 5: 10-11"]]],
 ["ليعطك حسب قلبك","مناسبات وزيارات","بركة المزمور للملك: استجابة وإتمام لكل مشورة صالحة.",[["PSA",20,4,5,"مزمور 20: 4-5"]]],
 ["وتأتي عليك جميع هذه البركات","عبادة جماعية","بركات الطاعة في تثنية، نقرأها في نور المسيح الذي صار لنا بركة كاملة.",[["DEU",28,2,6,"تثنية 28: 2-6"]]]
].map((x,i)=>({id:"bl"+i,cat:x[1],title:x[0],body:x[2],refs:x[3],keywords:x[0]+" "+x[1]}));
function blessingsScreen(){
 return catalogScreen("🌿 بركات الكتاب",
  `${BIBLE_BLESSINGS.length} بركة من الكتاب مصنفة بالمناسبة، بنصها حرفيًا من فاندايك وموضعها ومتى تُعلن، مع نسخ وطباعة. نعلنها باسم الرب يسوع، كهنوت كل المؤمنين.`,
  BIBLE_BLESSINGS,{note:"البركة إعلان كلمة الله ووعدها، لا قوة في صيغة أو شخص؛ الله هو الذي يبارك."});}

function mkBtn(label,fn){
 const b=document.createElement("button");b.type="button";b.className="filebtn";
 b.textContent=label;b.onclick=fn;return b;
}
function rootButtons(menu,isHome){
 if(!menu||menu.querySelector("[data-feat-root]"))return;
 const add=(label,fn)=>{const b=mkBtn(label,fn);b.dataset.featRoot="1";menu.appendChild(b);};
 if(isHome){
  add("🧭 من النص إلى المنبر — مسار موجّه كامل",()=>pathScreen());
  add("⚖️ ميزان النص — فحص الشواهد والاقتباسات",()=>balanceScreen());
  add("🗓️ أحد هذا الأسبوع بهوية التطبيق",()=>sundayScreen());
  add("🧠 ذاكرة الخادم — تنبيه التكرار وزاوية جديدة",()=>memoryScreen());
  add("🗣️ نسخة بالعامية السورية — العناوين والآيات بالفصحى",()=>dialectScreen());
  add("🏺 بنك بصمة سوري حي — وسوم وتصفية وموادّي",()=>bankFingerprintScreen());
  add("💓 نبض المنبر — زمن الإلقاء والوقفات والتوازن",()=>pulseScreen());
  add("🕊️ وضع خلوة — نص اليوم وتأمل وصلاة",()=>retreatScreen());
  add("🗺️ خريطة الكنيسة — غذاء جمهورك عبر السنة",()=>churchMapScreen());
  add("🏺 كنز الأمثال السورية — حكمة شعبية ونص كتابي",()=>proverbsScreen());
  add("🌊 نهر النص — المنبع والمجرى والمصب",()=>textToolScreen("river"));
  add("👥 ظل المنبر — محاكاة سامعين",()=>textToolScreen("shadow"));
  add("🛡️ حارس الكلمة — تنبيه الجرح والتعميم والوعد الزائد",()=>textToolScreen("guardian"));
  add("🌾 صوت القرى — أمثلة من الريف السوري",()=>villageScreen());
  add("🪨 حجر الزاوية — ربط الخاتمة بالمسيح",()=>cornerstoneScreen());
  add("📖 قصص للعظة — كتابية وتوضيحية بمكانها",()=>storiesScreen());
  add("📚 مكتبة مراجع — قاموس وموسوعة ووعظ وتفسير",()=>referencesScreen());
 add("🛡️ الشبهات والدفاعيات — أسئلة العقيدة والردود الهادئة",()=>apologeticsScreen());
  add("🔤 محرّك بحث بالجذور — عبرية ويونانية وكل المواضع",()=>rootsScreen());
  add("📜 مقارنة مخطوطات — فروق نصية موثقة بشرح بسيط",()=>variantsScreen());
  add("🗺️ خريطة رحلات بولس — محطات ومسافات تقريبية",()=>paulScreen());
  add("📚 سلسلة عظات — سفر كامل على أسابيع متوازنة",()=>seriesScreen());
  add("📖 معجم أسماء الأعلام — أشخاص وأماكن وسير",()=>namesScreen());
  add("⏳ خط زمني تفاعلي موسع — بحث وتصفية بالعصر",()=>timelineScreen());
  add("🔀 مقارنة ترجمات موسعة — فاندايك × KJV",()=>translationsScreen());
  add("🔭 نبوات وتحققها — جدول بالشواهد",()=>propheciesScreen());
  add("🌱 أمثال يسوع — مصنفة بسياق وتفسير وتطبيق",()=>parablesScreen());
  add("✨ معجزات الكتاب — عهدان ودروس",()=>miraclesScreen());
  add("⚖️ أوزان ومقاييس كتابية — وتحويلها لليوم",()=>measuresScreen());
  add("🕎 أعياد وذبائح العهد القديم — وعلاقتها بالمسيح",()=>feastsScreen());
  add("🙏 صلاوات الكتاب — مصنفة بالمناسبة",()=>prayersScreen());
  add("🌿 بركات الكتاب — لختام الخدمة والمناسبات",()=>blessingsScreen());
  add("💾 حماية عظاتي — نسخة احتياطية كاملة",()=>backupScreen());
 }else{
  add("⚖️ ميزان النص — فحص الشواهد والاقتباسات",()=>balanceScreen());
  add("🗓️ أحد هذا الأسبوع بهوية التطبيق",()=>sundayScreen());
  add("🗣️ نسخة بالعامية السورية — العناوين والآيات بالفصحى",()=>dialectScreen());
  add("🕊️ وضع خلوة — نص اليوم وتأمل وصلاة",()=>retreatScreen());
  add("🗺️ خريطة الكنيسة — غذاء جمهورك عبر السنة",()=>churchMapScreen());
  add("🏺 كنز الأمثال السورية — حكمة شعبية ونص كتابي",()=>proverbsScreen());
  add("🌾 صوت القرى — أمثلة من الريف السوري",()=>villageScreen());
  add("🪨 حجر الزاوية — ربط الخاتمة بالمسيح",()=>cornerstoneScreen());
  add("📖 قصص للعظة — كتابية وتوضيحية بمكانها",()=>storiesScreen());
  add("📚 مكتبة مراجع — قاموس وموسوعة ووعظ وتفسير",()=>referencesScreen());
 add("🛡️ الشبهات والدفاعيات — أسئلة العقيدة والردود الهادئة",()=>apologeticsScreen());
  add("🔤 محرّك بحث بالجذور — عبرية ويونانية وكل المواضع",()=>rootsScreen());
  add("📜 مقارنة مخطوطات — فروق نصية موثقة بشرح بسيط",()=>variantsScreen());
  add("🗺️ خريطة رحلات بولس — محطات ومسافات تقريبية",()=>paulScreen());
  add("📚 سلسلة عظات — سفر كامل على أسابيع متوازنة",()=>seriesScreen());
  add("📖 معجم أسماء الأعلام — أشخاص وأماكن وسير",()=>namesScreen());
  add("⏳ خط زمني تفاعلي موسع — بحث وتصفية بالعصر",()=>timelineScreen());
  add("🔀 مقارنة ترجمات موسعة — فاندايك × KJV",()=>translationsScreen());
  add("🔭 نبوات وتحققها — جدول بالشواهد",()=>propheciesScreen());
  add("🌱 أمثال يسوع — مصنفة بسياق وتفسير وتطبيق",()=>parablesScreen());
  add("✨ معجزات الكتاب — عهدان ودروس",()=>miraclesScreen());
  add("⚖️ أوزان ومقاييس كتابية — وتحويلها لليوم",()=>measuresScreen());
  add("🕎 أعياد وذبائح العهد القديم — وعلاقتها بالمسيح",()=>feastsScreen());
  add("🙏 صلاوات الكتاب — مصنفة بالمناسبة",()=>prayersScreen());
  add("🌿 بركات الكتاب — لختام الخدمة والمناسبات",()=>blessingsScreen());
 }
}
function fileButtons(menu,f){
 if(!menu||!f||menu.querySelector("[data-feat-file]"))return;
 const add=(label,fn)=>{const b=mkBtn(label,fn);b.dataset.featFile="1";menu.appendChild(b);};
 add("⚖️ ميزان النص لهذه العظة",async()=>{
  const vs=await versesOf(f.book,f.chapter,f.from,f.to);
  balanceScreen(typeof structureText==="function"?structureText(f):"",vs);});
 add("🧠 ذاكرة الخادم: هل كررت نصًا أو محورًا؟",()=>{
  const cand={id:f.id,book:f.book,chapter:f.chapter,from:f.from,to:f.to,
   axes:fileAxes(f),ref:`${f.bookName} ${f.chapter}: ${verseRange(f.from,f.to)}`,
   examples:bankItems().filter(x=>normF(fileTextAll(f)).includes(normF(x.text.slice(0,70))))
    .map(x=>x.text)};
  memoryScreen(cand);});
 add("🗣️ نسخة بالعامية السورية — العناوين والآيات بالفصحى",()=>
  dialectScreen(typeof structureText==="function"?structureText(f):"",f));
 add("💓 نبض المنبر — زمن الإلقاء والوقفات والتوازن",()=>
  pulseScreen(typeof structureText==="function"?structureText(f):"",f));
 add("📄 نسخة للسامع — ورقة متابعة للكنيسة",()=>listenerScreen(f));
 add("🗺️ خريطة الكنيسة — غذاء جمهورك عبر السنة",()=>churchMapScreen());
 add("🏺 كنز الأمثال السورية — أدرج مثلًا بمكانه",()=>proverbsScreen(f));
 add("🌊 نهر النص لهذه العظة",()=>textToolScreen("river",typeof structureText==="function"?structureText(f):"",f));
 add("👥 ظل المنبر لهذه العظة",()=>textToolScreen("shadow",typeof structureText==="function"?structureText(f):"",f));
 add("🛡️ حارس الكلمة لهذه العظة",()=>textToolScreen("guardian",typeof structureText==="function"?structureText(f):"",f));
 add("🌾 صوت القرى — أدرج مثالًا ريفيًا بمكانه",()=>villageScreen(f));
 add("🪨 حجر الزاوية لهذه العظة",()=>cornerstoneScreen(f));
 add("📖 قصص للعظة — أدرج قصة بمكانها",()=>storiesScreen(f));
 add("📚 مكتبة مراجع — قاموس وموسوعة ووعظ وتفسير",()=>referencesScreen());
 add("🛡️ الشبهات والدفاعيات — أسئلة العقيدة والردود الهادئة",()=>apologeticsScreen());
 add("🙏 صلاوات الكتاب",()=>prayersScreen());
 add("🌿 بركات الكتاب",()=>blessingsScreen());
 add("💾 حماية عظاتي — نسخة احتياطية كاملة",()=>backupScreen());
}
function bankButtons(menu){
 if(!menu||menu.querySelector("[data-feat-bank]"))return;
 const b=mkBtn("🏺 بنك بصمة سوري حي — وسوم وتصفية وتصدير موادّي",()=>bankFingerprintScreen());
 b.dataset.featBank="1";menu.appendChild(b);
}

const api={VERSION,sealHtml,balanceText,balanceScreen,extractQuotes,extractRefsWith,
 classifySentences,bankFilter,tagsOf,bankFingerprintScreen,importMyBankData,
 memoryCheckPure,newAngles,memoryScreen,sundayItemFor,sundayScreen,
 protectSegments,restoreSegments,dialectConvertLocal,dialectConvert,dialectScreen,
 pathScreen,pulpitPulse,pulseScreen,listenerSheetText,listenerScreen,retreatItemFor,retreatScreen,
 churchEntries,churchMapPure,churchMapScreen,SYRIAN_PROVERBS,proverbFilter,proverbInsertText,
 insertProverbIntoFile,proverbsScreen,proverbDetailScreen,riverAnalyze,riverHtml,VILLAGE_STORIES,villageFilter,villageInsertText,insertVillageIntoFile,villageScreen,villageDetailScreen,cornerstoneAnalyze,cornerstoneSuggestion,cornerstoneScreen,buildBackupData,mergeBackupData,backupScreen,backupReminderDue,storageAlert,
 shadowAnalyze,shadowHtml,guardianCheck,guardianHtml,textToolScreen,
 SERMON_STORIES,STORY_PLACES,allStories,storyFilter,storyInsertText,insertStoryIntoFile,addMyStory,deleteMyStory,importMyStoriesData,storiesScreen,storyDetailScreen,storyAddScreen,
 REFERENCE_LIBRARY,REFERENCE_CATEGORIES,referenceFilter,referencesScreen,referenceDetailScreen,
 APO_CATS,APO_SOURCES,APOLOGETICS,allApologetics,apoFilter,apoCopyText,addMyApo,deleteMyApo,importMyApoData,apologeticsScreen,apoCategoryScreen,apoDetailScreen,apoAddScreen,
 rootsScreen,rootEntryScreen,variantsScreen,PAUL_JOURNEYS,paulScreen,seriesPlan,seriesScreen,seriesDetailScreen,
 NAMES_DATA,namesScreen,timelineScreen,translationsScreen,PROPHECIES,propheciesScreen,PARABLES,parablesScreen,
 MIRACLES,miraclesScreen,MEASURES,measuresScreen,FEASTS,feastsScreen,catalogFilter,catalogScreen,
 BIBLE_PRAYERS,prayersScreen,BIBLE_BLESSINGS,blessingsScreen,rootButtons,fileButtons,bankButtons,normF};
if(typeof window!=="undefined")window.__features=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();
