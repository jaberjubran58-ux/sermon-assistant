// شروح حرفية للمقطع — تُضاف بجانب commentaries.js المنشور (الآباء/الملخصات) ولا تستبدله
// شروح حرفية للمقطع من المفسرين المعتمدين السبعة
// الكلاسيكيون الأربعة: نص حرفي مشاع عام عبر HelloAO Free Use Bible API (bible.helloao.org)
// المعاصرون الثلاثة: ملخص بتصرف + رابط قراءة الشرح من مصدره (حقوق محفوظة، لا نسخ حرفي)
const PD_COMMENTATORS=[
 {id:"matthew-henry",name:"متى هنري",work:"Matthew Henry Bible Commentary",license:"مشاع عام (CC Public Domain Mark 1.0)",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"},
 {id:"john-gill",name:"جون جيل",work:"John Gill Bible Commentary",license:"مشاع عام (CC Public Domain Mark 1.0)",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"},
 {id:"barnes",name:"ألبرت بارنز",work:"Barnes' New Testament Notes",license:"مشاع عام (نُشر في القرن التاسع عشر؛ النص عبر CrossWire SWORD)",licenseUrl:"https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=Barnes",ntOnly:true},
 {id:"adam-clarke",name:"آدم كلارك",work:"Adam Clarke's Commentary and critical notes on the Bible",license:"مشاع عام (نُشر 1810–1826؛ النص عبر CrossWire SWORD)",licenseUrl:"https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=Clarke"},
];
const NT_BOOKS=new Set(["MAT","MRK","LUK","JHN","ACT","ROM","1CO","2CO","GAL","EPH","PHP","COL","1TH","2TH","1TI","2TI","TIT","PHM","HEB","JAS","1PE","2PE","1JN","2JN","3JN","JUD","REV"]);
const GUZIK_SLUGS={GEN:"genesis",EXO:"exodus",LEV:"leviticus",NUM:"numbers",DEU:"deuteronomy",JOS:"joshua",JDG:"judges",RUT:"ruth","1SA":"1-samuel","2SA":"2-samuel","1KI":"1-kings","2KI":"2-kings","1CH":"1-chronicles","2CH":"2-chronicles",EZR:"ezra",NEH:"nehemiah",EST:"esther",JOB:"job",PSA:"psalm",PRO:"proverbs",ECC:"ecclesiastes",SNG:"song-of-solomon",ISA:"isaiah",JER:"jeremiah",LAM:"lamentations",EZK:"ezekiel",DAN:"daniel",HOS:"hosea",JOL:"joel",AMO:"amos",OBA:"obadiah",JON:"jonah",MIC:"micah",NAM:"nahum",HAB:"habakkuk",ZEP:"zephaniah",HAG:"haggai",ZEC:"zechariah",MAL:"malachi",MAT:"matthew",MRK:"mark",LUK:"luke",JHN:"john",ACT:"acts",ROM:"romans","1CO":"1-corinthians","2CO":"2-corinthians",GAL:"galatians",EPH:"ephesians",PHP:"philippians",COL:"colossians","1TH":"1-thessalonians","2TH":"2-thessalonians","1TI":"1-timothy","2TI":"2-timothy",TIT:"titus",PHM:"philemon",HEB:"hebrews",JAS:"james","1PE":"1-peter","2PE":"2-peter","1JN":"1-john","2JN":"2-john","3JN":"3-john",JUD:"jude",REV:"revelation"};
const _pdCache={};
async function fetchPdCommentary(c,code,ch,from,to){
 const url=`https://bible.helloao.org/api/c/${c.id}/${code}/${ch}.json`;
 if(c.ntOnly&&!NT_BOOKS.has(code))return{html:`<p class="mut">ملاحظات بارنز على العهد الجديد فقط، فلا شرح له لهذا المقطع من العهد القديم.</p>`,url};
 try{
  if(!_pdCache[url]){const r=await fetch(url);if(!r.ok)throw new Error(r.status);_pdCache[url]=await r.json();}
  const items=(_pdCache[url].chapter&&_pdCache[url].chapter.content||[]).filter(i=>i.type==="verse");
  const picked=items.filter((it,i)=>{const end=(items[i+1]?items[i+1].number-1:999);return it.number<=to&&end>=from;});
  const real=picked.filter(it=>!/^No entries/i.test(String((it.content||[])[0]||"").trim()));
  if(!real.length)return{html:`<p class="mut">لا شرح محفوظ لهذا المقطع تحديدًا في هذا المصدر.</p>`,url};
  const html=real.map(it=>`<h4 class="gold">عدد ${it.number}</h4>`+(it.content||[]).map(p=>`<p dir="ltr" lang="en" style="text-align:left">${esc(String(p)).replace(/\n+/g,"<br>")}</p>`).join("")).join("");
  return{html,url};
 }catch(e){
  return{html:`<p class="mut">تعذّر جلب الشرح الآن (يلزم اتصال بالإنترنت أول مرة، ثم يُحفظ على الجهاز). جرّب لاحقًا أو افتح رابط المصدر.</p>`,url};
 }
}
function modernCommentatorsHtml(code,ch,from,to,summaries){
 const slug=GUZIK_SLUGS[code]||"";
 const rows=[
  {name:"وليام ماكدونالد (William MacDonald)",work:"Believer's Bible Commentary — Thomas Nelson",note:"تفسير محمي بحقوق النشر؛ المعروض ملخص بتصرف، والشرح الكامل في الكتاب المطبوع أو نسخته الرقمية.",link:"https://www.olivetree.com/store/product/21013",linkText:"صفحة الكتاب عند الناشر الرقمي"},
  {name:"ديفيد كوزيك (David Guzik)",work:"Enduring Word Bible Commentary",note:"تفسير محمي بحقوق النشر ومتاح مجانًا للقراءة على موقعه؛ المعروض ملخص بتصرف.",link:slug?`https://enduringword.com/bible-commentary/${slug}-${ch}/`:"https://enduringword.com/",linkText:"اقرأ شرح هذا الإصحاح على Enduring Word"},
  {name:"ناشد حنا",work:"شروح ناشد حنا آية آية (كتب عربية)",note:"شروح عربية محمية بحقوق النشر؛ المعروض ملخص بتصرف، والشرح الكامل في كتبه المطبوعة ونسخها المتاحة بالمكتبات المسيحية.",link:"https://www.christianlib.com/",linkText:"ابحث عن كتبه في مكتبة الكتب المسيحية"},
 ];
 return rows.map(r=>{
  const s=(summaries||[]).find(x=>x.name&&r.name.startsWith(x.name.split(" (")[0]));
  return `<details class="wordcard"><summary><b>${esc(r.name)}</b> — ملخص بتصرف + رابط المصدر</summary>
  <small class="src">${esc(r.work)}</small>
  ${s?`<p>${esc(s.text)}</p>`:`<p class="mut">لا ملخص خاص بهذا المقطع بعد؛ اقرأ شرحه من رابط المصدر وقارنه بالنص.</p>`}
  <p class="mut">${esc(r.note)}</p>
  <p><a href="${r.link}" target="_blank" rel="noopener">${esc(r.linkText)} ↗</a></p></details>`;
 }).join("");
}
async function literalCommentariesHtml(code,ch,from,to,summaries){
 let out=`<p class="mut">شروح الكلاسيكيين الأربعة حرفية كما كتبوها، بالإنجليزية الأصلية (لا توجد ترجمة عربية موثوقة لها، ولا نقدّم ترجمة آلية على أنها حرفية)، من مصدر مشاع عام عبر HelloAO Free Use Bible API. والمعاصرون الثلاثة ملخص بتصرف مع رابط مصدرهم احترامًا لحقوق النشر.</p>`;
 for(const c of PD_COMMENTATORS){
  const r=await fetchPdCommentary(c,code,ch,from,to);
  out+=`<details class="wordcard"><summary><b>${esc(c.name)}</b> — شرح حرفي للمقطع</summary>
  <small class="src">${esc(c.work)} — ${esc(c.license)}</small>
  ${r.html}
  <p class="mut">المصدر: <a href="${r.url}" target="_blank" rel="noopener">HelloAO Bible API ↗</a> · الترخيص: <a href="${c.licenseUrl}" target="_blank" rel="noopener">${esc(c.license)} ↗</a></p></details>`;
 }
 out+=modernCommentatorsHtml(code,ch,from,to,summaries);
 return out;
}
