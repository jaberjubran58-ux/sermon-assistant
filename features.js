/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan.
   تحديث 14 تراكمي يشمل تحديث 13، ويضيف صوت القرى وحجر الزاوية
   وحماية عظات الخادم وبحثًا شاملًا أرقى. العناوين بالفصحى والآيات حرفيًا من فاندايك. */
(function(){
"use strict";
const VERSION="14";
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
 ومرجعية الكتاب المقدس أولًا ثم العقائد اللاهوتية المعمدانية الإنجيلية،
 وبنك مقدمات وأمثلة من الحياة السورية.</p>
 <p><span class="badge">الإصدار ${VERSION}</span>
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
 ولا يغني عن دراسة الخادم ومراجعة راعٍ. مرجعية الحكم: الكتاب أولًا ثم العقائد المعمدانية الإنجيلية.</p>`;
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
 مرجعيتنا: الكتاب المقدس أولًا، ثم العقائد المعمدانية الإنجيلية في فهمه وتطبيقه؛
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
  shadow:"محاكاة سامعين: شيخ تعبان، وأم قلقانة، وشاب شكاك؛ أين يضيع كل واحد أو ينجرح أو يتنفس، مع اقتراحات تعديل. هذه محاكاة تربوية لا ادعاء معرفة قلوب حقيقية، وبمرجعية الكتاب ثم العقائد المعمدانية الإنجيلية.",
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
 المرجعية: الكتاب المقدس أولًا ثم العقائد المعمدانية الإنجيلية؛ والآيات بفاندايك حرفيًا والعناوين بالفصحى.</p>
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
 الآيات بفاندايك حرفيًا والعناوين بالفصحى، والمرجعية الكتاب أولًا ثم العقائد المعمدانية الإنجيلية.</p>`;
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
 const lines=["حجر الزاوية — خاتمة إنجيلية مقترحة",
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
    ${suggestion?`<h3>خاتمة إنجيلية مقترحة من النص نفسه</h3>
     <textarea id="csSugg" rows="9">${E(suggestion)}</textarea>
     <button id="csCopy">نسخ الخاتمة المقترحة</button>
     ${current?'<button class="primary" id="csInsert">أضفها إلى خاتمة ملف العظة</button>':""}
     <p id="csMsg" class="mut" aria-live="polite"></p>`:""}`;
   const copy=out.querySelector("#csCopy"),ins=out.querySelector("#csInsert"),
    msg=out.querySelector("#csMsg");
   if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.querySelector("#csSugg").value);
    msg.textContent="نُسخت الخاتمة المقترحة.";}catch(e){msg.textContent=out.querySelector("#csSugg").value;}};
   if(ins)ins.onclick=()=>{try{
     const label=insertBlockIntoFile(current,out.querySelector("#csSugg").value,"conclusion","حجر الزاوية — خاتمة إنجيلية مقترحة");
     msg.textContent=`أُضيفت الخاتمة إلى ${label} وحُفظت محليًا. راجعها بصوتك قبل الخدمة.`;
    }catch(e){msg.textContent="تعذّر الإدراج: "+e.message;}};
  };
 },"cornerstone:"+Date.now());
}

/* ================= تحديث 14: حماية عظات الخادم ================= */
const BACKUP_LAST_KEY="sermon-last-backup";
const BACKUP_KEYS={files:"sermon-assistant-v1",deleted:"sermon-deleted-v1",
 fullSermons:"sermon-full-sermons-v1",draft:"sermon-full-sermon-draft-v1",
 myBank:"sermon-my-bank",dialect:"sermon-dialect-v1",annualPlan:"sermon-annual-plan"};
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
  dialect:Array.isArray(state.dialect)?state.dialect:[],
  annualPlan:state.annualPlan||null};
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
 const mDialect=mergeById(current.dialect||[],incoming.dialect||[],null);
 return {state:{files:mf.items,deleted,fullSermons:mFull.items,
   draft:current.draft||incoming.draft||null,myBank:mBank.items,
   dialect:mDialect.items,annualPlan:current.annualPlan||incoming.annualPlan||null},
  report:{filesAdded:mf.added,filesSkipped:mf.skipped,
   fullAdded:mFull.added,bankAdded:mBank.added,dialectAdded:mDialect.added,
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
 ok=safeLocalSet(BACKUP_KEYS.dialect,JSON.stringify(st.dialect),"نسخ العامية")&&ok;
 if(st.annualPlan)ok=safeLocalSet(BACKUP_KEYS.annualPlan,JSON.stringify(st.annualPlan),"الخطة السنوية")&&ok;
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
 ومواد بنكك الخاصة ونسخ العامية والخطة السنوية. احفظه خارج الهاتف أيضًا.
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
    msg.textContent=`تم الدمج الآمن: أُضيف ${r.filesAdded} ملف عظة و${r.fullAdded} عظة كاملة و${r.bankAdded} مادة خاصة، وتُرك ${r.filesSkipped} ملفًا موجودًا أو محذوفًا. لم يُحذف أي ملف حالي. حدّث الصفحة لرؤية الكل.`;
   }catch(err){msg.textContent="تعذّر الاستيراد: "+err.message;}
  };
 },"backup:"+Date.now());
}


/* ================= ربط القوائم ================= */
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
 rootButtons,fileButtons,bankButtons,normF};
if(typeof window!=="undefined")window.__features=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();
