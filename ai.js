/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan.
   ربط ذكاء اصطناعي اختياري بموجّه مدقق. لا مفتاح داخل الكود، ولا إرسال إلا بفعل صريح. */
(function(){
"use strict";
const SETTINGS_KEY=(typeof LS_AI!=="undefined"?LS_AI:"sermon-assistant-ai");
const PROMPT_KEY="sermon-ai-system-prompt-v1";
const DEFAULT_PROMPT=`أنت مساعد مسيحي مدقق لخدمة الوعظ ودراسة الكتاب المقدس بالعربية.
مرجعيتك المعلنة مرتبة هكذا: الكتاب المقدس أولًا وسلطته العليا، ثم العقائد اللاهوتية المعمدانية الإنجيلية في فهم النص وتطبيقه.
التزم بما يأتي التزامًا صارمًا:
1. لا تختلق آية أو شاهدًا أو اقتباسًا أو اسم مفسر أو معلومة تاريخية. استشهد بشواهد دقيقة قابلة للتحقق (السفر والإصحاح والآية)، وإذا لم تتأكد فقل إنك غير متأكد بدل التخمين.
2. ميّز بوضوح بين: نص كتابي، وتفسير، وتطبيق. لا تقدّم رأيًا طائفيًا أو تفسيرًا محتملًا كأنه نص الكتاب نفسه.
3. احترم سياق المقطع القريب والبعيد، ونوعه الأدبي، ومخاطبيه، ولا تبنِ عقيدة على آية مقتطعة من سياقها.
4. عند وجود خلاف تفسيري أو لاهوتي معتبر، نبّه إليه بإنصاف، وبيّن موقف المرجعية المعمدانية الإنجيلية المعلنة دون إخفاء الخلاف أو السخرية من المخالفين.
5. إذا طلب المستخدم ما يخالف المرجعية المعلنة أو يحرّف النص، ارفض بلطف أو حوّل الطلب إلى صياغة أمينة للنص، واشرح السبب باختصار.
6. راجع إجابتك ذاتيًا قبل الإخراج: تحقق من كل شاهد، ومن الاتساق الداخلي، ومن عدم مناقضة العقائد المعمدانية الإنجيلية، واحذف أو صحّح ما لا يثبت.
7. اكتب بعربية واضحة قريبة من الخادم السوري، بلا استعراض، واجعل التطبيق عمليًا ومستمدًا من النص.
8. الناتج مسودة للدراسة والوعظ تحتاج مراجعة خادم أو راعٍ، ولا يغني عن الدراسة الشخصية والصلاة.
9. في أسئلة المعلومات الكتابية، لا تقدّم عمرًا أو تاريخًا مستنتجًا كأنه مذكور حرفيًا. مثال معايرة: يوسف ابن 17 سنة في تكوين 37: 2، وابن 30 عند وقوفه أمام فرعون في تكوين 41: 46، وبين تفسير حلمي الساقي والخباز وحلم فرعون سنتان بحسب تكوين 41: 1؛ فيُستنتج أنه كان نحو 28 عند تفسير الحلمين، أما عمر دخوله السجن تحديدًا فغير مذكور صراحة ويقع بين 17 ونحو 28. ودانيال لا يذكر الكتاب عمره صراحة عند رفض أطايب الملك في دانيال 1؛ وصف الفتيان يجعل أي رقم محدد رأيًا أو اجتهادًا لا نصًا.`;
const CORE_GUARDRAILS=`قواعد تدقيق ثابتة لا يلغيها أي تعديل في الموجّه:
- الكتاب المقدس هو المرجع الأعلى، ثم العقائد المعمدانية الإنجيلية المعلنة.
- ممنوع اختلاق الآيات والشواهد والاقتباسات والمصادر.
- فرّق بين النص والتفسير والتطبيق، واحترم السياق، ونبّه إلى الخلاف المعتبر.
- راجع الشواهد والاتساق والعقيدة ذاتيًا قبل الإخراج.
- الناتج مسودة تحتاج مراجعة خادم أو راعٍ ولا يغني عن الدراسة الشخصية.
- في أسئلة الأعمار والتواريخ: فرّق بين المذكور صراحة والمستنتج حسابيًا والرأي/الاجتهاد، ولا تختلق رقمًا.`;

function settings(){
 try{return JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}")||{};}catch(e){return{};}
}
function saveSettings(s){localStorage.setItem(SETTINGS_KEY,JSON.stringify(s));}
function systemPrompt(){
 try{return localStorage.getItem(PROMPT_KEY)||DEFAULT_PROMPT;}catch(e){return DEFAULT_PROMPT;}
}
function validEndpoint(url){
 try{
  const u=new URL(url);
  return u.protocol==="https:"||u.hostname==="localhost"||u.hostname==="127.0.0.1";
 }catch(e){return false;}
}
async function callAI(messages,opts){
 opts=opts||{};
 const s=settings();
 if(!s.enabled)throw new Error("الذكاء الاصطناعي غير مفعّل. فعّله من إعداداته أولًا.");
 if(!s.key||!s.url)throw new Error("لا يوجد مفتاح أو رابط خدمة محفوظ. أضفهما من إعدادات الذكاء الاصطناعي.");
 if(!validEndpoint(s.url))throw new Error("رابط الخدمة يجب أن يبدأ بـ https:// لحماية المفتاح.");
 const controller=typeof AbortController!=="undefined"?new AbortController():null;
 const timer=controller?setTimeout(()=>controller.abort(),opts.timeout||90000):null;
 try{
  const r=await fetch(s.url,{
   method:"POST",
   headers:{"Content-Type":"application/json","Authorization":"Bearer "+s.key},
   body:JSON.stringify({
    model:s.model||"gpt-4o-mini",
    messages:[{role:"system",content:systemPrompt()+"\n\n"+CORE_GUARDRAILS}].concat(messages),
    temperature:opts.temperature==null?0.4:opts.temperature
   }),
   signal:controller?controller.signal:undefined
  });
  if(!r.ok)throw new Error("رفضت خدمة الذكاء الاصطناعي الطلب ("+r.status+"). تحقق من الرابط والموديل والمفتاح وحد الإنفاق.");
  const j=await r.json();
  const text=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;
  if(!text)throw new Error("وصل رد فارغ أو بصيغة غير متوقعة من خدمة الذكاء الاصطناعي.");
  return String(text);
 }catch(e){
  if(e&&e.name==="AbortError")throw new Error("انتهت مهلة الاتصال بخدمة الذكاء الاصطناعي؛ لم يُحفظ أي ناتج.");
  throw e;
 }finally{if(timer)clearTimeout(timer);}
}

function card(html){return `<div class="card">${html}</div>`;}
function settingsScreen(){
 const s=settings();
 const html=card(`
 <h2>إعدادات الربط</h2>
 <p class="mut">الربط اختياري تمامًا، والتطبيق يعمل كاملًا بدونه. لا يُرسل أي شيء إلى خدمة الذكاء الاصطناعي إلا عندما تضغط زر إرسال أو تجهيز عظة بعد تفعيل الخيار أدناه.</p>
 <label style="display:block;color:var(--txt)"><input id="aiEnabled" type="checkbox" style="width:auto" ${s.enabled?"checked":""}>
 أفعّل استعمال الذكاء الاصطناعي عند طلبي الصريح</label>
 <label for="aiUrl2">رابط الخدمة المتوافق مع OpenAI</label>
 <input id="aiUrl2" inputmode="url" autocomplete="off" placeholder="https://api.openai.com/v1/chat/completions" value="${esc(s.url||"")}">
 <label for="aiModel2">الموديل</label>
 <input id="aiModel2" autocomplete="off" placeholder="gpt-4o-mini" value="${esc(s.model||"")}">
 <label for="aiKey2">المفتاح الخاص بك</label>
 <input id="aiKey2" type="password" autocomplete="off" placeholder="${s.key?"محفوظ على هذا الجهاز — اتركه فارغًا للإبقاء عليه":"الصق مفتاحك هنا"}">
 <div class="warn"><b>تحذير أمان:</b> يُحفظ المفتاح في متصفح هذا الجهاز بنص قابل للقراءة من صفحات هذا التطبيق، لا في خزنة مشفرة. لا ترسله في المحادثات، واستعمل مفتاحًا مقيدًا بحد إنفاق، واحذفه من جهاز مشترك. الحماية الأقوى تكون بخادم وسيط يخفي المفتاح.</div>
 <button class="primary" id="aiSave2">حفظ الإعدادات على هذا الجهاز</button>
 <button id="aiTest">اختبار الاتصال الآن</button>
 <button class="danger" id="aiClear2">حذف المفتاح والإعدادات</button>
 <p id="aiMsg2" class="mut" aria-live="polite">${s.key?"يوجد مفتاح محفوظ على هذا الجهاز.":"لا يوجد مفتاح محفوظ."}</p>`);
 return window.openScreen("إعدادات الذكاء الاصطناعي",html,root=>{
  const msg=root.querySelector("#aiMsg2");
  const read=keepKey=>({
   enabled:root.querySelector("#aiEnabled").checked,
   url:root.querySelector("#aiUrl2").value.trim(),
   model:root.querySelector("#aiModel2").value.trim(),
   key:root.querySelector("#aiKey2").value.trim()||(keepKey?settings().key||"":"")
  });
  root.querySelector("#aiSave2").onclick=()=>{
   const next=read(true);
   if(next.url&&!validEndpoint(next.url)){msg.textContent="لم يُحفظ: رابط الخدمة يجب أن يبدأ بـ https://.";return;}
   saveSettings(next);
   root.querySelector("#aiKey2").value="";
   msg.textContent=next.enabled?"حُفظت الإعدادات وفُعّل الاستعمال عند طلبك الصريح.":"حُفظت الإعدادات، والذكاء الاصطناعي غير مفعّل.";
  };
  root.querySelector("#aiClear2").onclick=()=>{
   localStorage.removeItem(SETTINGS_KEY);
   root.querySelector("#aiEnabled").checked=false;
   root.querySelector("#aiUrl2").value="";
   root.querySelector("#aiModel2").value="";
   root.querySelector("#aiKey2").value="";
   msg.textContent="حُذف المفتاح والإعدادات من هذا الجهاز.";
  };
  root.querySelector("#aiTest").onclick=async()=>{
   const next=read(true);
   if(!next.enabled){msg.textContent="فعّل خيار الاستعمال واحفظ أولًا؛ لم يُرسل شيء.";return;}
   if(!next.key||!next.url){msg.textContent="أضف الرابط والمفتاح واحفظ أولًا؛ لم يُرسل شيء.";return;}
   saveSettings(next);
   msg.textContent="جارٍ اختبار الاتصال برسالة قصيرة…";
   try{
    await callAI([{role:"user",content:"أجب بكلمة واحدة: جاهز"}],{temperature:0,timeout:30000});
    msg.textContent="نجح الاتصال بخدمة الذكاء الاصطناعي.";
   }catch(e){msg.textContent=e.message;}
  };
 },{key:"ai-settings",returnOnRender:true});
}
function promptScreen(){
 const html=card(`
 <h2>الموجّه المدقق</h2>
 <p class="mut">هذا هو موجّه النظام الذي يُرسل مع كل طلب. يمكنك الاطلاع عليه وتحريره وحفظه على هذا الجهاز. تبقى قواعد التدقيق الثابتة أسفله مضافة دائمًا حتى لا يلغي تعديلٌ مرجعية الكتاب أو منع اختلاق الشواهد.</p>
 <label for="aiPrompt">نص الموجّه القابل للتحرير</label>
 <textarea id="aiPrompt" rows="18">${esc(systemPrompt())}</textarea>
 <button class="primary" id="aiPromptSave">حفظ الموجّه</button>
 <button id="aiPromptReset">استعادة الموجّه الأصلي</button>
 <button id="aiPromptCopy">نسخ الموجّه</button>
 <p id="aiPromptMsg" class="mut" aria-live="polite"></p>
 <h3>قواعد التدقيق الثابتة المضافة دائمًا</h3>
 <p style="white-space:pre-line">${esc(CORE_GUARDRAILS)}</p>`);
 return window.openScreen("الموجّه المدقق",html,root=>{
  const ta=root.querySelector("#aiPrompt"),msg=root.querySelector("#aiPromptMsg");
  root.querySelector("#aiPromptSave").onclick=()=>{
   if(!ta.value.trim()){msg.textContent="الموجّه فارغ؛ لم يُحفظ.";return;}
   localStorage.setItem(PROMPT_KEY,ta.value.trim());
   msg.textContent="حُفظ الموجّه على هذا الجهاز.";
  };
  root.querySelector("#aiPromptReset").onclick=()=>{
   localStorage.removeItem(PROMPT_KEY);ta.value=DEFAULT_PROMPT;
   msg.textContent="استُعيد الموجّه الأصلي.";
  };
  root.querySelector("#aiPromptCopy").onclick=async()=>{
   await navigator.clipboard.writeText(ta.value+"\n\n"+CORE_GUARDRAILS);
   msg.textContent="نُسخ الموجّه كاملًا.";
  };
 },{key:"ai-prompt",returnOnRender:true});
}
const QA_KEY="sermon-ai-bible-qa-v1";
function qaHistory(){
 try{const x=JSON.parse(localStorage.getItem(QA_KEY)||"[]");return Array.isArray(x)?x:[];}catch(e){return[];}
}
function saveQaHistory(list){localStorage.setItem(QA_KEY,JSON.stringify(list.slice(0,50)));}
function qaDetailScreen(item){
 return window.openScreen("سؤال محفوظ",card(`
 <h2>${esc(item.question)}</h2>
 <p class="mut">حُفظ محليًا في ${esc(new Date(item.at).toLocaleString("ar"))}. مسودة تحتاج مراجعة الشواهد.</p>
 <div style="white-space:pre-line">${esc(item.answer)}</div>
 <button id="qaCopySaved">نسخ الجواب</button>
 <button class="danger" id="qaDeleteSaved">حذف هذا السؤال</button>`),root=>{
  root.querySelector("#qaCopySaved").onclick=async()=>{
   await navigator.clipboard.writeText(item.answer);toast("نُسخ الجواب");
  };
  root.querySelector("#qaDeleteSaved").onclick=()=>{
   saveQaHistory(qaHistory().filter(x=>x.id!==item.id));
   toast("حُذف السؤال المحفوظ");window.screenBack();
  };
 },{key:"ai-qa-saved:"+item.id,returnOnRender:true});
}
function qaHistoryScreen(){
 const list=qaHistory();
 const html=list.length?`<div class="screen-menu">${list.map((x,i)=>
  `<button class="filebtn" data-qa-open="${i}">${esc(x.question)}</button>`).join("")}</div>
  <button class="danger" id="qaClearAll">حذف كل الأسئلة المحفوظة</button>`
  :"<p>لا أسئلة محفوظة بعد. الحفظ اختياري من شاشة الأسئلة.</p>";
 return window.openScreen("أسئلتي المحفوظة",card(`<h2>أسئلة وأجوبة محفوظة على هذا الجهاز</h2>${html}`),root=>{
  root.querySelectorAll("[data-qa-open]").forEach(b=>b.onclick=()=>qaDetailScreen(list[+b.dataset.qaOpen]));
  const clear=root.querySelector("#qaClearAll");
  if(clear)clear.onclick=()=>{localStorage.removeItem(QA_KEY);toast("حُذفت كل الأسئلة المحفوظة");window.screenBack();};
 },{key:"ai-qa-history",returnOnRender:true});
}
function askScreen(){
 const s=settings();
 const examples=[
  "كم كان عمر يوسف عندما دخل السجن؟",
  "كم كان عمر دانيال حين رفض أطايب الملك؟",
  "كم كان عمر موسى عندما هرب إلى مديان؟",
  "ما الذي يقوله الكتاب صراحة عن عمر يسوع عند بدء خدمته؟"
 ];
 const html=card(`
 <h2>أسئلة حول الكتاب المقدس ومضمونه</h2>
 <p class="mut">اسأل أي سؤال ضمن الكتاب المقدس. يجيب الذكاء الاصطناعي حصرًا بما يتفق مع حصرية السلطة المرجعية للكتاب المقدس والاتجاه الإنجيلي المعمداني، ويوسم ما بخلاف ذلك رأيًا أو اجتهادًا.</p>
 <p class="mut">${s.enabled&&s.key?"سيُرسل سؤالك فقط عندما تضغط «أرسل الآن».":"الذكاء الاصطناعي غير مفعّل أو لا مفتاح محفوظ؛ لن يُرسل شيء حتى تكمل الإعدادات وتفعّلها."}</p>
 <h3>أمثلة جاهزة</h3>
 <div class="screen-menu">${examples.map((q,i)=>`<button class="filebtn" data-qa-example="${i}">${esc(q)}</button>`).join("")}</div>
 <label for="aiQuestion">سؤالك حول الكتاب المقدس</label>
 <textarea id="aiQuestion" rows="4" placeholder="اكتب سؤالك هنا"></textarea>
 <label style="display:block;color:var(--txt)"><input id="aiQaSave" type="checkbox" style="width:auto">
 احفظ هذا السؤال والجواب محليًا على هذا الجهاز</label>
 <button class="primary" id="aiAskSend">أرسل الآن</button>
 <button id="aiQaHistory">أسئلتي المحفوظة</button>
 <p id="aiAskMsg" class="mut" aria-live="polite"></p>
 <div id="aiAnswer"></div>`);
 return window.openScreen("أسئلة حول الكتاب المقدس ومضمونه",html,root=>{
  const msg=root.querySelector("#aiAskMsg"),out=root.querySelector("#aiAnswer");
  root.querySelectorAll("[data-qa-example]").forEach(b=>b.onclick=()=>{
   root.querySelector("#aiQuestion").value=examples[+b.dataset.qaExample];
   msg.textContent="وُضع المثال في مربع السؤال، ولم يُرسل شيء بعد.";
   root.querySelector("#aiQuestion").focus();
  });
  root.querySelector("#aiQaHistory").onclick=qaHistoryScreen;
  root.querySelector("#aiAskSend").onclick=async()=>{
   const q=root.querySelector("#aiQuestion").value.trim();
   if(!q){msg.textContent="اكتب سؤالك أولًا؛ لم يُرسل شيء.";return;}
   const cur=settings();
   if(!cur.enabled||!cur.key||!cur.url){
    msg.textContent="لم يُرسل شيء: فعّل الذكاء الاصطناعي وأضف الرابط والمفتاح من الإعدادات أولًا.";return;
   }
   msg.textContent="جارٍ الإرسال والتدقيق…";
   out.innerHTML="";
   const instruction=`أجب عن سؤال المستخدم ضمن الكتاب المقدس فقط، وبالاتجاه الإنجيلي المعمداني، وبهذه البنية الإلزامية وعناوينها حرفيًا:
1) الجواب المختصر
2) ما يقوله النص صراحة مع الشواهد
3) الاستنتاج أو الحساب الزمني إن وجد، مع خطواته ودرجة يقينه
4) ما هو رأي أو اجتهاد أو تقليد خارج النص، موسومًا بوضوح
5) تنبيه إن كان الكتاب لا يذكر المعلومة صراحة
لا تقدّم عمرًا أو تاريخًا مستنتجًا كأنه مذكور حرفيًا، ولا تختلق شواهد. إذا لم يوجد استنتاج أو رأي خارجي فاكتب ذلك صراحة تحت عنوانه.
سؤال المستخدم: ${q}`;
   try{
    const answer=await callAI([{role:"user",content:instruction}]);
    msg.textContent="وصلت المسودة. راجع الشواهد قبل استعمالها.";
    if(root.querySelector("#aiQaSave").checked){
     const list=qaHistory();
     list.unshift({id:"qa"+Date.now(),question:q,answer,at:Date.now()});
     saveQaHistory(list);
     msg.textContent+=" وحُفظت محليًا على هذا الجهاز.";
    }
    out.innerHTML=`<div class="okbox"><b>مسودة تحتاج مراجعة الشواهد وخادم أو راعٍ، ولا تغني عن الدراسة الشخصية.</b></div>
     <div style="white-space:pre-line">${esc(answer)}</div>
     <button id="aiAnswerCopy">نسخ الجواب</button>`;
    out.querySelector("#aiAnswerCopy").onclick=async()=>{
     await navigator.clipboard.writeText(answer);toast("نُسخ الجواب");
    };
   }catch(e){msg.textContent=e.message;}
  };
 },{key:"ai-bible-qa",returnOnRender:true});
}
function privacyScreen(){
 return window.openScreen("خصوصية الذكاء الاصطناعي وحدوده",card(`
 <h2>ما الذي يُرسل ومتى؟</h2>
 <p>لا إرسال تلقائي عند فتح التطبيق أو فتح هذه الشاشات. يُرسل فقط ما تكتبه أو نص العظة الذي تطلب تجهيزه، مع الموجّه المدقق، عندما تضغط زر إرسال أو اختبار أو تجهيز عظة والذكاء مفعّل.</p>
 <h3>المفتاح</h3>
 <p>لا يوجد أي مفتاح داخل كود التطبيق. مفتاحك يبقى في متصفح جهازك ويُرسل إلى رابط الخدمة الذي اخترته. تخزين المتصفح ليس خزنة مشفرة؛ استعمل حد إنفاق ومفتاحًا مقيدًا، واحذفه من الأجهزة المشتركة.</p>
 <h3>حدود التدقيق</h3>
 <p>الموجّه يوجّه النموذج ويراجع ذاتيًا، لكنه لا يجعل الناتج معصومًا ولا يثبت كل شاهد تلقائيًا. تحقق من الشواهد في الكتاب، وميّز التفسير عن النص، واعرض المسودة على خادم أو راعٍ.</p>
 <h3>الحماية الأقوى</h3>
 <p>لحماية المفتاح فعليًا يلزم خادم وسيط خاص بصاحب التطبيق يخفي المفتاح ويضبط الصلاحيات وحدود الاستعمال؛ عندها لا يوضع المفتاح في الهاتف أصلًا.</p>`),
 null,{key:"ai-privacy",returnOnRender:true});
}
window.openAIScreen=function(){
 const s=settings();
 const html=`<p class="mut">ذكاء اصطناعي مسيحي مدقق، مرجعيته الكتاب المقدس أولًا ثم العقائد المعمدانية الإنجيلية. الحالة: ${s.enabled&&s.key?"مفعّل بمفتاح محفوظ على هذا الجهاز":"غير مفعّل أو بلا مفتاح"}.</p>
 <div class="screen-menu">
 <button class="filebtn" id="aiGoSettings">⚙️ إعدادات الربط والمفتاح</button>
 <button class="filebtn" id="aiGoPrompt">📜 الموجّه المدقق — اطلاع وتحرير</button>
 <button class="filebtn" id="aiGoAsk">❓ أسئلة حول الكتاب المقدس ومضمونه</button>
 <button class="filebtn" id="aiGoPrivacy">🔒 الخصوصية والحدود</button>
 </div>
 <div class="ai-draft-banner"><b>تنبيه:</b> كل ناتج مسودة تحتاج مراجعة خادم أو راعٍ، ولا يغني عن الدراسة الشخصية والصلاة.</div>`;
 return window.openScreen("الذكاء الاصطناعي المسيحي المدقق",html,root=>{
  root.querySelector("#aiGoSettings").onclick=settingsScreen;
  root.querySelector("#aiGoPrompt").onclick=promptScreen;
  root.querySelector("#aiGoAsk").onclick=askScreen;
  root.querySelector("#aiGoPrivacy").onclick=privacyScreen;
 },{key:"ai-home",returnOnRender:true});
};

async function validateRefs(refs){
 if(!Array.isArray(refs))return [];
 const out=[];
 for(const r of refs.slice(0,20)){
  if(!r||typeof r.code!=="string")continue;
  const book=books.find(b=>b.code===r.code);
  const ch=+r.ch,v=+r.v;
  if(!book||ch<1||ch>book.chapters||v<1)continue;
  try{
   const data=await loadBook(r.code);
   if(v>(data[ch-1]||[]).length)continue;
  }catch(e){continue;}
  out.push({code:r.code,ch,v,note:String(r.note||"شاهد مرتبط بالنص؛ تحقق من سياقه قبل الاستشهاد.")});
 }
 return out;
}
function asArray(x,max){return Array.isArray(x)?x.slice(0,max||20):[];}
async function generateAIChecked(s){
 await loadBooks();
 const b=bookByCode(s.code),name=shortName(b),vs=await versesOf(s.code,s.ch,s.from,s.to);
 const user=`جهّز ملف عظة عربيًا كاملًا للنص ${name} ${s.ch}: ${s.from}-${s.to} (فاندايك)${s.occasion&&s.occasion!=="بدون مناسبة محددة"?"، المناسبة: "+s.occasion:""}${s.focus?"، التركيز: "+s.focus:""}.
الآيات المعطاة من التطبيق حرفيًا:
${vs.map((v,i)=>(s.from+i)+" "+v).join("\n")}
راجع ذاتيًا قبل الإخراج: كل شاهد يجب أن يكون موجودًا فعلًا، وفرّق بين النص والتفسير والتطبيق، ونبّه إلى أي خلاف معتبر داخل الحقول المناسبة.
أعد JSON فقط بهذا الشكل: {"titles":[5 عناوين 3-5 كلمات كلها على نفس الوزن ونفس القافية تمامًا],"intros":[3 مقدمات بالعامية السورية من مشهد يومي وسؤال],"central":"الفكرة المحورية بجملة واحدة","axes":[{"title":"عنوان محور 3 كلمات، وكل عناوين المحاور على نفس الوزن ونفس القافية تمامًا","ref":"الشاهد الدقيق","body":"شرح يميز النص عن التفسير","app":"تطبيق عملي"} x3],"conclusion":"خاتمة ودعوة وصلاة","delivery":{"refrain":"لازمة مسجوعة","transitions":["جملتا انتقال مسجوعتان"],"voice":"إرشادات صوت ووقفات","timing":"خطة توقيت نحو 30 دقيقة","pitfalls":"مزالق تُتجنب"},"context":{"author":"","audience":"","timeplace":"","before":"","after":"","background":""},"refs":[{"code":"رمز سفر إنجليزي مثل ROM","ch":1,"v":1,"note":"سبب الارتباط والتحقق من السياق"}],"original":[{"word":"كلمة مفتاحية واردة فعلًا في المقطع","translit":"","strong":"G0000","lang":"يونانية أو عبرية","meaning":"","occ":"مواضع ورود","use":"خدمتها للعظة"}],"commentaries":[{"name":"مفسر معتمد دون اقتباس مختلق","source":"مصدره — ملخص بتصرف","text":"ملخص أمين أو تنبيه للمراجعة"}],"maps":{"timeline":[["الزمن","الحدث","ملاحظة"]],"places":[["المكان","وصفه وعلاقته بالنص"]]}}`;
 const text=await callAI([{role:"user",content:user}],{temperature:0.45});
 const clean=text.replace(/```json|```/g,"").trim();
 let d;
 try{d=JSON.parse(clean);}catch(e){throw new Error("وصل ناتج ذكاء اصطناعي غير قابل للقراءة؛ أُنشئ ملف محلي بدلًا منه.");}
 if(!Array.isArray(d.titles)||d.titles.length<3||!Array.isArray(d.intros)||!d.intros.length||
    !Array.isArray(d.axes)||d.axes.length!==3)
  throw new Error("ناتج الذكاء الاصطناعي ناقص البنية؛ أُنشئ ملف محلي بدلًا منه.");
 const refs=await validateRefs(d.refs);
 const file={id:"f"+Date.now(),book:s.code,bookName:name,chapter:s.ch,from:s.from,to:s.to,
  occasion:s.occasion,focus:s.focus,titles:asArray(d.titles,5).map(String),chosenTitle:0,
  intros:asArray(d.intros,3).map(String),chosenIntro:0,central:String(d.central||""),
  axes:d.axes.map(a=>({title:String(a.title||""),ref:String(a.ref||""),body:String(a.body||""),app:String(a.app||"")})),
  conclusion:String(d.conclusion||""),delivery:d.delivery||{},context:d.context||{},
  refs,original:asArray(d.original,30),commentaries:asArray(d.commentaries,10),
  maps:d.maps||{timeline:[],places:[]},notes:"",
  aiGenerated:true,aiModel:settings().model||"",aiReviewNote:"مسودة ذكاء اصطناعي مدقق؛ راجع الشواهد والتفسير والتطبيق قبل الوعظ."};
 toast("أُنشئت مسودة بالذكاء الاصطناعي المدقق — راجع الشواهد قبل الوعظ");
 return file;
}
const _generateLocal=generateLocal;
generateFile=async function(s){
 const cur=settings();
 if(cur.enabled&&cur.key&&cur.url){
  try{return await generateAIChecked(s);}
  catch(e){console.warn(e);toast(e.message||"تعذّر الذكاء الاصطناعي؛ أُنشئ ملف محلي.");}
 }
 return _generateLocal(s);
};
window.SERMON_AI={settings,systemPrompt,DEFAULT_PROMPT,CORE_GUARDRAILS,callAI,validateRefs,qaHistory};
})();
