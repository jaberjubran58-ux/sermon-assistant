// مساعد بناء العظات — تطبيق مستقل، البيانات على الهاتف
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS="sermon-assistant-v1", LS_AI="sermon-assistant-ai";
let books=[], bookCache={}, state={view:"home",fileId:null,tab:"structure"};
function loadFiles(){
 try{const f=JSON.parse(localStorage.getItem(LS)); if(Array.isArray(f)&&f.length) return f;}catch(e){}
 return JSON.parse(JSON.stringify(SEED_FILES));
}
let files=loadFiles();
function saveFiles(){localStorage.setItem(LS,JSON.stringify(files));}
saveFiles();
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2200);}
async function loadBooks(){if(!books.length) books=await (await fetch("bible/books.json")).json(); return books;}
async function loadBook(code){if(!bookCache[code]) bookCache[code]=await (await fetch("bible/"+code+".json")).json(); return bookCache[code];}
function shortName(b){return b.name.replace(/[ً-ٰٟ]/g,"").replace(/^رسالة بولس الرسول إلى أهل /,"").replace(/^رسالة بولس الرسول الثانية إلى أهل /,"2 ").replace(/^رسالة بولس الرسول الأولى إلى أهل /,"1 ");}
async function versesOf(code,ch,from,to){const b=await loadBook(code);const c=b[ch-1]||[];return c.slice(from-1,to);}
async function refText(code,ch,v){const b=await loadBook(code);return (b[ch-1]||[])[v-1]||"";}
function bookByCode(code){return books.find(b=>b.code===code);}

async function render(){
 const app=$("#app");
 if(state.view==="home") return renderHome(app);
 if(state.view==="preview") return renderPreview(app);
 if(state.view==="file") return renderFile(app);
}
async function renderHome(app){
 await loadBooks();
 const opts=books.map(b=>`<option value="${b.code}">${esc(shortName(b))}</option>`).join("");
 app.innerHTML=`
 <div style="text-align:center">
  <div class="verse" style="font-size:26px">«سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي»</div>
  <div class="mut">المزمور 119: 105 — فاندايك</div>
  <h1>مساعد بناء العظات</h1>
 </div>
 <div class="card">
  <h2>حدّد نص العظة</h2>
  <label>السفر</label><select id="book">${opts}</select>
  <div class="row">
   <div><label>الإصحاح</label><select id="chapter"></select></div>
   <div><label>من آية</label><input id="from" type="number" min="1" value="8"></div>
   <div><label>إلى آية</label><input id="to" type="number" min="1" value="11"></div>
  </div>
  <label>المناسبة (اختياري)</label>
  <select id="occasion"><option>بدون مناسبة محددة</option><option>عظة أحد عادية</option><option>عيد الميلاد</option><option>عيد القيامة</option><option>جنازة / تعزية</option><option>اجتماع صلاة</option><option>اجتماع شباب</option><option>مؤتمر خدام</option></select>
  <label>تركيز تريده في العظة (اختياري)</label>
  <input id="focus" placeholder="مثال: الرجاء في وقت الخوف">
  <div style="margin-top:14px">
   <button class="primary" id="make">جهّز ملف العظة</button>
   <button id="preview">معاينة النص</button>
  </div>
  <div id="msg" class="mut"></div>
 </div>
 <h2>ملفات عظات محفوظة</h2>
 <div id="saved">${files.map(f=>`<button class="filebtn" data-open="${f.id}">${esc(f.bookName)} ${f.chapter}: ${f.from}-${f.to} — ${esc(f.titles[f.chosenTitle]||"")}</button>`).join("")||'<p class="mut">لا ملفات بعد.</p>'}</div>
 <div class="card">
  <h3>نسخ احتياطي</h3>
  <button id="export">تصدير ملفاتي JSON</button>
  <label style="display:inline-block"><button id="importBtn" type="button">استيراد JSON</button></label>
  <input id="importFile" type="file" accept=".json,application/json" style="display:none">
 </div>
 <div class="card">
  <h3>توليد أعمق بمفتاح ذكاء اصطناعي (اختياري)</h3>
  <p class="mut">التطبيق يعمل كاملاً بلا مفتاح بقوالب ذكية من النص نفسه. إن أردت توليداً أعمق، ضع مفتاحك الخاص هنا؛ يُحفظ على هاتفك فقط ولا يغادره إلا إلى مزوّد الخدمة الذي تختاره. لا ترسل مفتاحك لأحد في المحادثات.</p>
  <label>رابط الخدمة (متوافق مع OpenAI)</label><input id="aiUrl" placeholder="https://api.openai.com/v1/chat/completions">
  <label>الموديل</label><input id="aiModel" placeholder="gpt-4o-mini">
  <label>المفتاح</label><input id="aiKey" type="password" placeholder="sk-...">
  <button id="aiSave">حفظ على هاتفي</button> <button id="aiClear" class="danger">حذف المفتاح</button>
  <div id="aiMsg" class="mut"></div>
 </div>`;
 const bookSel=$("#book"), chSel=$("#chapter");
 bookSel.value="ROM";
 function fillCh(){const b=bookByCode(bookSel.value);chSel.innerHTML=Array.from({length:b.chapters},(_,i)=>`<option>${i+1}</option>`).join("");}
 fillCh(); chSel.value="10";
 bookSel.onchange=fillCh;
 function sel(){return{code:bookSel.value,ch:+chSel.value,from:+$("#from").value,to:+$("#to").value,occasion:$("#occasion").value,focus:$("#focus").value.trim()};}
 async function valid(s){const b=await loadBook(s.code);const n=(b[s.ch-1]||[]).length;
  if(s.from<1||s.to<s.from||s.to>n){$("#msg").textContent=`تنبيه: إصحاح ${s.ch} فيه ${n} آية؛ صحّح أرقام الآيات.`;return false;}return true;}
 $("#preview").onclick=async()=>{const s=sel();if(await valid(s)){state.preview=s;state.view="preview";render();}};
 $("#make").onclick=async()=>{const s=sel();if(!(await valid(s)))return;
  $("#msg").textContent="جارٍ تجهيز ملف العظة…";
  try{const f=await generateFile(s);files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();}
  catch(e){$("#msg").textContent="تعذّر التوليد: "+e.message;}};
 document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{state.fileId=b.dataset.open;state.tab="structure";state.view="file";render();});
 $("#export").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(files,null,1)],{type:"application/json"}));a.download="ملفات-عظاتي.json";a.click();};
 $("#importBtn").onclick=()=>$("#importFile").click();
 $("#importFile").onchange=async e=>{try{const f=JSON.parse(await e.target.files[0].text());if(!Array.isArray(f))throw 0;files=f;saveFiles();toast("تم الاستيراد");render();}catch(_){toast("ملف غير صالح");}};
 const ai=JSON.parse(localStorage.getItem(LS_AI)||"{}");
 $("#aiUrl").value=ai.url||"";$("#aiModel").value=ai.model||"";$("#aiKey").value=ai.key||"";
 $("#aiSave").onclick=()=>{localStorage.setItem(LS_AI,JSON.stringify({url:$("#aiUrl").value.trim(),model:$("#aiModel").value.trim(),key:$("#aiKey").value.trim()}));$("#aiMsg").textContent="حُفظ على هاتفك فقط.";};
 $("#aiClear").onclick=()=>{localStorage.removeItem(LS_AI);$("#aiKey").value="";$("#aiMsg").textContent="حُذف المفتاح من هاتفك.";};
}
async function renderPreview(app){
 const s=state.preview,b=bookByCode(s.code),vs=await versesOf(s.code,s.ch,s.from,s.to);
 app.innerHTML=`<button class="back" id="back">→ رجوع</button>
 <h2>النص — ${esc(shortName(b))} ${s.ch}: ${s.from}-${s.to} (فاندايك)</h2>
 <div class="card">${vs.map((v,i)=>`<p class="verse"><b class="gold">${s.from+i}</b> ${esc(v)}</p>`).join("")}
 <p class="mut">(${esc(shortName(b))} ${s.ch}: ${s.from}-${s.to})</p></div>
 <button class="primary" id="make">جهّز ملف العظة من هذا النص</button>`;
 $("#back").onclick=()=>{state.view="home";render();};
 $("#make").onclick=async()=>{const f=await generateFile(s);files.unshift(f);saveFiles();state.fileId=f.id;state.tab="structure";state.view="file";render();};
}
const TABS=[["structure","هيكل العظة"],["delivery","فن الإلقاء"],["text","النص والترجمات"],["context","الأرضية والسياق"],["refs","الشواهد"],["commentary","التفاسير"],["original","اللغات الأصلية"],["maps","الخرائط"]];
async function renderFile(app){
 const f=files.find(x=>x.id===state.fileId); if(!f){state.view="home";return render();}
 await loadBooks();
 let body="";
 if(state.tab==="structure") body=tabStructure(f);
 else if(state.tab==="delivery") body=tabDelivery(f);
 else if(state.tab==="text") body=await tabText(f);
 else if(state.tab==="context") body=tabContext(f);
 else if(state.tab==="refs") body=await tabRefs(f);
 else if(state.tab==="commentary") body=tabCommentary(f);
 else if(state.tab==="original") body=tabOriginal(f);
 else if(state.tab==="maps") body=tabMaps(f);
 app.innerHTML=`<button class="back" id="back">→ رجوع</button>
 <div class="title-big">${esc(f.titles[f.chosenTitle]||"")}</div>
 <p style="text-align:center" class="mut">${esc(f.bookName)} ${f.chapter}: ${f.from}-${f.to} — فاندايك${f.occasion?" · "+esc(f.occasion):""}${f.focus?" · تركيز: "+esc(f.focus):""}</p>
 <button class="danger" id="del">حذف الملف</button>
 <div class="tabs">${TABS.map(([k,n])=>`<button data-tab="${k}" class="${state.tab===k?"on":""}">${n}</button>`).join("")}</div>
 ${body}
 <div class="card"><h2>ملاحظاتي على العظة</h2>
 <textarea id="notes" rows="4" placeholder="اكتب ملاحظاتك وتعديلاتك هنا...">${esc(f.notes||"")}</textarea>
 <button class="primary" id="saveNotes">حفظ الملاحظات</button>
 <button id="copyAll">نسخ هيكل العظة كاملاً</button></div>`;
 $("#back").onclick=()=>{state.view="home";render();};
 $("#del").onclick=()=>{if(confirm("حذف هذا الملف نهائياً؟")){files=files.filter(x=>x.id!==f.id);saveFiles();state.view="home";render();toast("حُذف الملف");}};
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab;render();window.scrollTo(0,0);});
 $("#saveNotes").onclick=()=>{f.notes=$("#notes").value;saveFiles();toast("حُفظت الملاحظات");};
 $("#copyAll").onclick=async()=>{await navigator.clipboard.writeText(structureText(f));toast("نُسخ هيكل العظة كاملاً");};
 document.querySelectorAll("[data-title]").forEach(el=>el.onclick=()=>{f.chosenTitle=+el.dataset.title;saveFiles();render();});
 document.querySelectorAll("[data-intro]").forEach(el=>el.onclick=()=>{f.chosenIntro=+el.dataset.intro;saveFiles();render();});
}
function axisTitleHtml(t){const parts=t.split(" ");const last=parts.pop();return esc(parts.join(" "))+' <span class="gold">'+esc(last)+"</span>";}
function tabStructure(f){
 return `<div class="card"><h2>عناوين مقترحة بالسجع</h2>
 <p class="mut">كل عنوان قصير سلس على وزن وقافية، ليرسخ في ذهن السامع. اختر واحداً:</p>
 ${f.titles.map((t,i)=>`<div class="opt ${i===f.chosenTitle?"sel":""}" data-title="${i}"><span class="dot"></span><span style="color:var(--red);font-weight:700">${esc(t)}</span></div>`).join("")}</div>
 <div class="card"><h2>مقدمات مقترحة</h2>
 ${f.intros.map((t,i)=>`<div class="opt ${i===f.chosenIntro?"sel":""}" data-intro="${i}"><span class="dot"></span><span>${esc(t)}</span></div>`).join("")}</div>
 <div class="card"><h2>الفكرة المحورية</h2><p style="font-size:21px">${esc(f.central)}</p></div>
 <div class="card"><h2>المحاور الرئيسية</h2>
 <p class="mut">محاور قصيرة على وزن واحد وقافية واحدة، تُقال كسلسلة واحدة ويربطها السامع بكلمتها المفتاحية.</p>
 ${f.axes.map((a,i)=>`<h3 class="axis-title">${i+1}. ${axisTitleHtml(a.title)} <span class="verse" style="font-size:18px">(${esc(a.ref)})</span></h3>
 <p>${esc(a.body)}</p><p><b class="gold">التطبيق:</b> ${esc(a.app)}</p>`).join("")}</div>
 <div class="card"><h2>الخاتمة والدعوة</h2><p>${esc(f.conclusion)}</p></div>`;
}
function structureText(f){
 return [f.titles[f.chosenTitle],`${f.bookName} ${f.chapter}: ${f.from}-${f.to} — فاندايك`,"",
 "المقدمة:",f.intros[f.chosenIntro],"","الفكرة المحورية:",f.central,"",
 ...f.axes.flatMap((a,i)=>[`${i+1}. ${a.title} (${a.ref})`,a.body,"التطبيق: "+a.app,""]),
 "الخاتمة والدعوة:",f.conclusion].join("\n");
}
function tabDelivery(f){const d=f.delivery||{};
 return `<div class="card"><h2>فن الوعظ والإلقاء</h2>
 <h3>لازمة مسجوعة تتكرر بعد كل محور</h3><p class="gold" style="font-size:22px">${esc(d.refrain||"")}</p>
 <h3>جمل انتقال بين المحاور</h3>${(d.transitions||[]).map(t=>`<p>• ${esc(t)}</p>`).join("")}
 <h3>الصوت والإيقاع والوقفات</h3><p>${esc(d.voice||"")}</p>
 <h3>خطة التوقيت</h3><p>${esc(d.timing||"")}</p>
 <h3>مزالق تُتجنب</h3><p>${esc(d.pitfalls||"")}</p>
 <h3>لحفظ المحاور</h3><p>قُل عناوين المحاور كسلسلة واحدة بصوت عالٍ ثلاث مرات، واربط كل محور بكلمته الذهبية الأخيرة؛ فالقافية تحملك من محور إلى الذي يليه دون ورقة.</p></div>`;
}
async function tabText(f){
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 return `<div class="card"><h2>النص — ${esc(f.bookName)} ${f.chapter}: ${f.from}-${f.to} (فاندايك)</h2>
 ${vs.map((v,i)=>`<p class="verse"><b class="gold">${f.from+i}</b> ${esc(v)}</p>`).join("")}
 <p class="mut">(${esc(f.bookName)} ${f.chapter}: ${f.from}-${f.to})</p>
 <h3>ترجمات مساعدة</h3>
 <p>النص أعلاه حرفياً من ترجمة فاندايك (مشاع عام). ترجمتا «العربية المبسطة» و«كتاب الحياة» محميتان بحقوق نشر، فلا تُدمج نصوصهما هنا؛ اقرأهما من مصدرهما الرسمي للمقارنة، وأي صياغة مبسطة في هذا التطبيق هي شرح من عندنا لا نص الترجمة.</p></div>`;
}
function tabContext(f){const c=f.context||{};
 const rows=[["الكاتب",c.author],["المخاطَبون",c.audience],["الزمان والمكان",c.timeplace],["ما يسبق النص",c.before],["ما يليه",c.after],["الخلفية التاريخية",c.background]];
 return `<div class="card"><h2>الأرضية التمهيدية وسياق النص</h2>${rows.map(([k,v])=>v?`<h3>${k}</h3><p>${esc(v)}</p>`:"").join("")}</div>`;
}
async function tabRefs(f){
 let out=`<div class="card"><h2>شواهد مرتبطة بالنص</h2><p class="mut">آيات تشرح النص وتكمله، بنصها الحرفي من فاندايك.</p>`;
 for(const r of f.refs||[]){
  const b=bookByCode(r.code);const name=b?shortName(b):r.code;
  out+=`<h3>${esc(name)} ${r.ch}: ${r.v}</h3><p class="verse">${esc(await refText(r.code,r.ch,r.v))}</p>${r.note?`<p>${esc(r.note)}</p>`:""}`;
 }
 return out+"</div>";
}
function tabCommentary(f){
 return `<div class="card"><h2>تفاسير موثوقة</h2><p class="mut">المفسرون المعتمدون: ${APPROVED_COMMENTATORS.join("، ")}. ملخصات بتصرف مع ذكر الاسم والمصدر دائماً، لا اقتباسات حرفية؛ النص الكتابي هو الأساس والتفسير خادم له.</p>
 ${(f.commentaries||[]).map(c=>`<h3>${esc(c.name)}</h3><small class="src">${esc(c.source)}</small><p>${esc(c.text)}</p>`).join("")}</div>`;
}
function tabOriginal(f){
 return `<div class="card"><h2>الكلمات باللغات الأصلية</h2>
 ${(f.original||[]).map(o=>`<h3 style="color:var(--red)">${esc(o.word)} <span class="mut" dir="ltr">${esc(o.translit)}</span></h3>
 <p><span class="gold">${esc(o.lang)} · سترونج ${esc(o.strong)}</span></p>
 <p><b class="gold">المعنى:</b> ${esc(o.meaning)}</p>
 <p><b class="gold">مواضع ورود:</b> ${esc(o.occ)}</p>
 ${o.use?`<p><b class="gold">في خدمة العظة:</b> ${esc(o.use)}</p>`:""}`).join("")}
 <p class="mut">تنبيه دقة: أي كلمة تُبنى عليها نقطة في العظة يُتحقق منها في قاموس مرجعي (ستونج، BDB للعبري، أبوت-سميث لليوناني).</p></div>`;
}
function tabMaps(f){const m=f.maps||{};
 return `<div class="card"><h2>الخريطة الزمنية</h2><div class="tl">
 ${(m.timeline||[]).map(t=>`<div><b>${esc(t[0])}</b><br>${esc(t[1])}<br><span class="mut">${esc(t[2]||"")}</span></div>`).join("")}</div></div>
 <div class="card"><h2>الخريطة الجغرافية</h2>
 ${(m.places||[]).map((p,i)=>`<h3>${i+1}. ${esc(p[0])}</h3><p>${esc(p[1])}</p>`).join("")}</div>`;
}

// ---------- توليد ملف جديد ----------
async function generateFile(s){
 const ai=JSON.parse(localStorage.getItem(LS_AI)||"{}");
 if(ai.key&&ai.url){try{return await generateAI(s,ai);}catch(e){console.warn(e);}}
 return generateLocal(s);
}
async function generateLocal(s){
 await loadBooks();
 const b=bookByCode(s.code),name=shortName(b),vs=await versesOf(s.code,s.ch,s.from,s.to);
 const text=vs.join(" "),plain=text.replace(/[ً-ٰٟ]/g,"");
 const info=BOOK_INFO[s.code]||["كاتب السفر","شعب الله","موضوع السفر العام","أرض الكتاب المقدس"];
 const n=vs.length,groups=[[],[],[]];
 vs.forEach((v,i)=>groups[Math.min(2,Math.floor(i*3/n))].push(s.from+i));
 const kw=KEY_WORDS.filter(k=>plain.includes(k[0]));
 const kwName=kw.length?kw[0][0]:"كلمة الله";
 const axisTitles=[`كلمةٌ تُسمَعُ فتُحيي القلوب`,`حقٌّ يُقبَلُ فيُغيّرُ الدروب`,`وعدٌ يُصدَّقُ فيُبدّدُ الكروب`];
 const axes=groups.map((g,i)=>{
  const gv=g.length?g:[s.from];
  return {title:axisTitles[i],ref:`${name} ${s.ch}: ${gv[0]}${gv.length>1?"-"+gv[gv.length-1]:""}`,
   body:`في هذا الجزء من النص (${name} ${s.ch}: ${gv.join("، ")}) يعلن الله حقاً يمسّ حياتنا اليوم${s.focus?`، ويرتبط بتركيز عظتنا: ${s.focus}`:""}. اقرأ الآيات بتمعن ولاحظ ما يقوله الله عن نفسه وعن الإنسان، ثم اربطه بسياق السفر كله: ${info[2]}.`,
   app:`خطوة عملية هذا الأسبوع مستمدة من هذه الآيات: طبّق ما سمعته في بيتك وعملك وكنيستك، وصلِّ أن يثبّت الروح القدس الكلمة في قلبك.`};});
 const refs=[];const seen=new Set();
 for(const [k,list] of KEY_REFS) if(plain.includes(k)) for(const [code,ch,v] of list){const id=code+ch+":"+v;if(!seen.has(id)&&!(code===s.code&&ch===s.ch)){seen.add(id);refs.push({code,ch,v,note:"شاهد مرتبط بموضوع «"+k+"» في النص."});}}
 if(!refs.length) refs.push({code:"PSA",ch:119,v:105,note:"كلمة الله سراج للرجل ونور للسبيل."});
 return {id:"f"+Date.now(),book:s.code,bookName:name,chapter:s.ch,from:s.from,to:s.to,
  occasion:s.occasion,focus:s.focus,
  titles:[`«${kwName}ٌ يوقظُ القلبَ والوجدان، وحقٌّ يهدي إلى الإيمان»`,`«كلمةُ اللهِ نورٌ للسبيل، ووعدُهُ ثابتٌ لا يميل»`,`«حقٌّ يُسمَعُ فيُحيي الإنسان، ووعدٌ يُصدَّقُ فيمنحُ الأمان»`],
  chosenTitle:0,
  intros:[
   `أوقات منفتّش عن جواب بعيد، وهو قريب منا بكلمة الله المفتوحة قدامنا. نصنا اليوم من ${name} بيحكي عن ${kwName}، وبيسأل كل واحد فينا: شو رح تعمل بهالكلمة اللي سمعتها؟`,
   `تخيّل واحد معو خريطة كنز وبيضل ماشي بلا ما يفتحها. هيك ناس كتير مع الكتاب المقدس. اليوم منفتح الخريطة سوا من ${name} ${s.ch}، ومنشوف الكنز اللي الله مجهّزو إلنا.`,
   `سؤال بسيط قبل ما نبدأ: آخر مرة سمعت كلمة الله وغيّرت شي بحياتك، إيمتى كانت؟ نص اليوم دعوة إنو الكلمة ما تضل معلومة، تصير حياة.`],
  chosenIntro:0,
  central:`في ${name} ${s.ch}: ${s.from}-${s.to} يعلن الله حقاً عن ${kwName} يدعونا أن نسمعه بقلب مفتوح ونطيعه بفرح${s.focus?`، بتركيز على ${s.focus}`:""}.`,
  axes,
  conclusion:`الدعوة: لا تخرج اليوم كما دخلت. خذ كلمة الله من هذا النص، صلِّ بها، واعمل بها هذا الأسبوع، وشاركها مع شخص يحتاجها. ومن أراد صلاة أو حديثاً بعد الاجتماع فأهلاً به.`,
  delivery:{refrain:"الكلمة تُسمَع… والحياة تتغيّر.",
   transitions:["من سماع الكلمة ننتقل إلى قبولها في القلب.","ومن قبولها في القلب نصل إلى ثمرها في الحياة."],
   voice:"ابدأ بصوت قريب هادئ، وارفع صوتك عند الآيات المحورية، واترك وقفة بعد كل سؤال بلاغي. بطّئ في الخاتمة والدعوة.",
   timing:"مقدمة 4 دقائق، قراءة النص دقيقتان، كل محور 6 دقائق، خاتمة ودعوة 6 دقائق: نحو 30 دقيقة.",
   pitfalls:"لا تخرج عن النص إلى مواضيع جانبية؛ المحاور الثلاثة من النص نفسه، والشواهد خادمة له لا بديلة عنه."},
  context:{author:info[0],audience:info[1],timeplace:info[3],before:"اقرأ الإصحاح السابق لتفهم تسلسل الفكرة قبل نصنا.",after:"اقرأ ما يلي النص مباشرة لترى كيف يكمل الكاتب فكرته.",background:`موضوع السفر العام: ${info[2]}. ضع نصنا داخل هذا الإطار قبل أن تطبّقه.`},
  refs:refs.slice(0,6),
  original:(kw.length?kw:KEY_WORDS.slice(0,2)).slice(0,4).map(k=>({word:k[1],translit:k[2],strong:k[3],lang:k[4],meaning:k[5],occ:k[6],use:"كلمة مفتاحية وردت في نص العظة؛ تحقق منها في قاموس مرجعي قبل بناء نقطة عليها."})),
  commentaries:[
   {name:"متى هنري",source:"تفسير متى هنري المختصر (مشاع عام) — منهج عام",text:"يقرأ هنري النص في سياقه الكتابي الكامل ويستخرج منه تعليماً عملياً للقلب والحياة؛ راجع شرحه لهذا المقطع تحديداً قبل الوعظ."},
   {name:"ألبرت بارنز",source:"ملاحظات بارنز (مشاع عام) — منهج عام",text:"يشرح بارنز معاني الكلمات والتراكيب ويقارن الشواهد؛ مفيد للتحقق من فهمك للنص قبل بناء المحاور."},
   {name:"وليام ماكدونالد (William MacDonald)",source:"تفسير الكتاب المقدس للمؤمن — منهج عام، ملخص بتصرف",text:"تفسير عملي مبسط يربط النص بحياة المؤمن اليومية؛ راجع شرحه لهذا المقطع تحديداً قبل الوعظ."},
   {name:"ديفيد كوزيك (David Guzik)",source:"تفسير Enduring Word — منهج عام، ملخص بتصرف",text:"شرح آية بآية بلغة واضحة مع خلفية تاريخية وتطبيق؛ راجع شرحه لهذا المقطع تحديداً قبل الوعظ."},
   {name:"ناشد حنا",source:"كتابات وتفاسير ناشد حنا الإنجيلية — منهج عام، ملخص بتصرف",text:"تعليم إنجيلي عملي يركز على التطبيق الشخصي للنص؛ راجع كتاباته حول هذا المقطع تحديداً قبل الوعظ."}],
  maps:{timeline:[["زمن كتابة السفر",`سفر ${name}: ${info[2]}`,"ضع النص في مكانه من تاريخ الخلاص."],["اليوم","سماع الكلمة وتطبيقها","النص يخاطب حياتنا الآن."]],
        places:[[info[3],`المسرح الجغرافي العام لسفر ${name} ومخاطبيه: ${info[1]}.`]]},
  notes:""};
}
async function generateAI(s,ai){
 await loadBooks();
 const b=bookByCode(s.code),name=shortName(b),vs=await versesOf(s.code,s.ch,s.from,s.to);
 const prompt=`أنت مساعد بناء عظات إنجيلي معمداني. جهّز ملف عظة عربياً كاملاً للنص ${name} ${s.ch}: ${s.from}-${s.to} (فاندايك)${s.occasion&&s.occasion!=="بدون مناسبة محددة"?"، المناسبة: "+s.occasion:""}${s.focus?"، التركيز: "+s.focus:""}. الآيات: ${vs.join(" | ")}
أعد JSON فقط بهذا الشكل: {"titles":[5 عناوين مسجوعة 3-5 كلمات],"intros":[3 مقدمات بالعامية السورية من مشهد يومي وسؤال],"central":"الفكرة المحورية بجملة واحدة","axes":[{"title":"عنوان محور 3 كلمات مسجوع مع باقي المحاور على وزن وقافية واحدة","ref":"الشاهد","body":"شرح وتوسع","app":"تطبيق عملي"} x3],"conclusion":"خاتمة ودعوة وصلاة","delivery":{"refrain":"لازمة مسجوعة","transitions":["جملتا انتقال مسجوعتان"],"voice":"إرشادات صوت ووقفات","timing":"خطة توقيت نحو 30 دقيقة","pitfalls":"مزالق تُتجنب"},"context":{"author":"","audience":"","timeplace":"","before":"","after":"","background":""},"refs":[{"code":"رمز سفر إنجليزي مثل ROM","ch":1,"v":1,"note":"سبب الارتباط"}],"original":[{"word":"الكلمة الأصلية","translit":"","strong":"G0000","lang":"يونانية أو عبرية","meaning":"","occ":"مواضع ورود","use":"خدمتها للعظة"}],"commentaries":[{"name":"اسم مفسر من المعتمدين: متى هنري، جون جيل، ألبرت بارنز، آدم كلارك، وليام ماكدونالد، ديفيد كوزيك، ناشد حنا — ملخصات بتصرف لا اقتباسات حرفية مختلقة","source":"مصدره (مشاع عام) — ملخص","text":"ملخص أمين"}],"maps":{"timeline":[["الزمن","الحدث","ملاحظة"]],"places":[["المكان","وصفه وعلاقته بالنص"]]}}`;
 const r=await fetch(ai.url,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+ai.key},
  body:JSON.stringify({model:ai.model||"gpt-4o-mini",messages:[{role:"user",content:prompt}],temperature:0.7})});
 if(!r.ok) throw new Error("خدمة الذكاء رفضت الطلب ("+r.status+")");
 const j=await r.json();const txt=j.choices[0].message.content.replace(/```json|```/g,"").trim();
 const d=JSON.parse(txt);
 return {id:"f"+Date.now(),book:s.code,bookName:name,chapter:s.ch,from:s.from,to:s.to,occasion:s.occasion,focus:s.focus,
  titles:d.titles,chosenTitle:0,intros:d.intros,chosenIntro:0,central:d.central,axes:d.axes,conclusion:d.conclusion,
  delivery:d.delivery,context:d.context,refs:d.refs||[],original:d.original||[],commentaries:d.commentaries||[],maps:d.maps||{timeline:[],places:[]},notes:""};
}
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
render();
