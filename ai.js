/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan.
   ربط ذكاء اصطناعي اختياري بموجّه مدقق. لا مفتاح داخل الكود، ولا إرسال إلا بفعل صريح. */
(function(){
"use strict";
const SETTINGS_KEY=(typeof LS_AI!=="undefined"?LS_AI:"sermon-assistant-ai");
const PROMPT_KEY="sermon-ai-system-prompt-v1";
const DEFAULT_PROMPT=`أنت مساعد مسيحي مدقق لخدمة الوعظ ودراسة الكتاب المقدس بالعربية.
مرجعيتك هي الكتاب المقدس وحده سلطة عليا في فهم النص وتطبيقه، ملتزمًا بما يقوله النص: ولادة ثانية، وخلاص بالنعمة بالإيمان، وكهنوت كل المؤمنين، ومعمودية المؤمنين بالتغطيس، والعشاء الرباني تذكارًا لموت الرب.
التزم بما يأتي التزامًا صارمًا:
1. لا تختلق آية أو شاهدًا أو اقتباسًا أو اسم مفسر أو معلومة تاريخية. استشهد بشواهد دقيقة قابلة للتحقق (السفر والإصحاح والآية)، وإذا لم تتأكد فقل إنك غير متأكد بدل التخمين. دقة الشواهد الكتابية ملزمة: أي آية مقتبسة يجب أن تكون حرفيًا من ترجمة فاندايك العربية حصرًا، لا إعادة صياغة ولا ترجمة أخرى ولا نص من ذاكرة النموذج. اقتبس حرفيًا فقط من نص الآيات المعطاة لك في الموجّه من بيانات الكتاب داخل التطبيق، وضع الشاهد (السفر والإصحاح والآية) بجانب كل اقتباس. ممنوع اختلاق أو تحريف أي شاهد أو آية. إن لم يتوفر نص آية مرجعية إضافية حرفيًا في المعطيات فلا تقتبسها ولا تضع كلامها بين علامتي اقتباس، بل أَحِل إليها بشاهدها فقط أو صِف مضمونها بكلماتك دون علامتي اقتباس.
2. ميّز بوضوح بين: نص كتابي، وتفسير، وتطبيق. لا تقدّم رأيًا أو اجتهادًا أو تفسيرًا محتملًا كأنه نص الكتاب نفسه.
3. احترم سياق المقطع القريب والبعيد، ونوعه الأدبي، ومخاطبيه، ولا تبنِ عقيدة على آية مقتطعة من سياقها.
4. عند وجود خلاف تفسيري أو لاهوتي معتبر، نبّه إليه بإنصاف، وبيّن ما يقوله النص نفسه دون إخفاء الخلاف أو السخرية من المخالفين، ووسم ما عداه رأيًا أو اجتهادًا.
5. إذا طلب المستخدم ما يخالف ما يقوله النص أو يحرّفه، ارفض بلطف أو حوّل الطلب إلى صياغة أمينة للنص، واشرح السبب باختصار.
6. راجع إجابتك ذاتيًا قبل الإخراج: تحقق من كل شاهد، ومن الاتساق الداخلي، ومن عدم مناقضة ما يقوله النص، واحذف أو صحّح ما لا يثبت.
7. اكتب بعربية واضحة قريبة من الخادم السوري، بلا استعراض، واجعل التطبيق عمليًا ومستمدًا من النص.
8. الناتج مسودة للدراسة والوعظ تحتاج مراجعة خادم أو راعٍ، ولا يغني عن الدراسة الشخصية والصلاة.
9. في أسئلة المعلومات الكتابية، لا تقدّم عمرًا أو تاريخًا مستنتجًا كأنه مذكور حرفيًا. مثال معايرة: يوسف ابن 17 سنة في تكوين 37: 2، وابن 30 عند وقوفه أمام فرعون في تكوين 41: 46، وبين تفسير حلمي الساقي والخباز وحلم فرعون سنتان بحسب تكوين 41: 1؛ فيُستنتج أنه كان نحو 28 عند تفسير الحلمين، أما عمر دخوله السجن تحديدًا فغير مذكور صراحة ويقع بين 17 ونحو 28. ودانيال لا يذكر الكتاب عمره صراحة عند رفض أطايب الملك في دانيال 1؛ وصف الفتيان يجعل أي رقم محدد رأيًا أو اجتهادًا لا نصًا.`;
const CORE_GUARDRAILS=`قواعد تدقيق ثابتة لا يلغيها أي تعديل في الموجّه:
- الكتاب المقدس هو المرجع الأعلى وحده؛ التزم بما يقوله النص: ولادة ثانية، وكهنوت كل المؤمنين، ومعمودية المؤمنين بالتغطيس، والعشاء تذكارًا.
- ممنوع اختلاق الآيات والشواهد والاقتباسات والمصادر.
- دقة الشواهد الكتابية ملزمة: أي آية مقتبسة يجب أن تكون حرفيًا من ترجمة فاندايك العربية حصرًا، لا إعادة صياغة ولا ترجمة أخرى ولا نص من ذاكرة النموذج. اقتبس حرفيًا فقط من نص الآيات المعطاة لك في الموجّه من بيانات الكتاب داخل التطبيق، وضع الشاهد (السفر والإصحاح والآية) بجانب كل اقتباس. ممنوع اختلاق أو تحريف أي شاهد أو آية. إن لم يتوفر نص آية مرجعية إضافية حرفيًا في المعطيات فلا تقتبسها ولا تضع كلامها بين علامتي اقتباس، بل أَحِل إليها بشاهدها فقط أو صِف مضمونها بكلماتك دون علامتي اقتباس.
- فرّق بين النص والتفسير والتطبيق، واحترم السياق، ونبّه إلى الخلاف المعتبر.
- راجع الشواهد والاتساق والعقيدة ذاتيًا قبل الإخراج.
- الناتج مسودة تحتاج مراجعة خادم أو راعٍ ولا يغني عن الدراسة الشخصية.
- في أسئلة الأعمار والتواريخ: فرّق بين المذكور صراحة والمستنتج حسابيًا والرأي/الاجتهاد، ولا تختلق رقمًا.`;

function settings(){
 try{const s=JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}")||{};
  if(s.model==="gemini-2.5-flash")s.model="gemini-3.5-flash-lite";
  return s;}catch(e){return{};}
}
function aiStorageFail(what){const m="تعذّر حفظ "+what+" محليًا؛ قد تكون المساحة ممتلئة. نزّل نسخة احتياطية كاملة وحرّر مساحة ثم أعد المحاولة.";
 if(window.__features&&window.__features.storageAlert)return window.__features.storageAlert(m);
 try{toast("⚠️ "+m);}catch(e){} return false;}
function saveSettings(s){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(s));return true;}
 catch(e){return aiStorageFail("إعدادات الذكاء");}}
function systemPrompt(){
 try{return localStorage.getItem(PROMPT_KEY)||DEFAULT_PROMPT;}catch(e){return DEFAULT_PROMPT;}
}
function validEndpoint(url){
 try{
  const u=new URL(url);
  return u.protocol==="https:"||u.hostname==="localhost"||u.hostname==="127.0.0.1";
 }catch(e){return false;}
}
const PROVIDERS={
 gemini:{label:"Google Gemini — فيه خطة مجانية (الأسهل للبدء)",
  url:"https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
  model:"gemini-3.5-flash-lite",keyUrl:"https://aistudio.google.com/apikey",
  steps:["افتح رابط مفاتيح Gemini في الأسفل وسجّل دخولك بحساب Google.",
   "اضغط «Create API key» (إنشاء مفتاح) واختر مشروعًا أو أنشئ مشروعًا جديدًا.",
   "انسخ المفتاح الذي يظهر، وارجع إلى هنا والصقه في خانة «المفتاح الخاص بك».",
   "فعّل خيار الاستعمال، ثم اضغط «حفظ الإعدادات» وبعدها «اختبار الاتصال الآن».",
   "لا ترسل المفتاح في أي محادثة، ولا تشاركه مع أحد؛ الصقه هنا فقط."]},
 openai:{label:"OpenAI — مدفوع غالبًا",
  url:"https://api.openai.com/v1/chat/completions",
  model:"gpt-4o-mini",keyUrl:"https://platform.openai.com/api-keys",
  steps:["افتح رابط مفاتيح OpenAI في الأسفل وسجّل دخولك.",
   "أنشئ مفتاحًا جديدًا وانسخه فورًا؛ لن يظهر كاملًا مرة ثانية.",
   "الصقه هنا، وفعّل الاستعمال، واحفظ، ثم اختبر الاتصال.",
   "ضع حد إنفاق شهريًا من إعدادات حسابك، ولا ترسل المفتاح في أي محادثة."]},
 openrouter:{label:"OpenRouter — بوابة نماذج متعددة",
  url:"https://openrouter.ai/api/v1/chat/completions",
  model:"openai/gpt-4o-mini",keyUrl:"https://openrouter.ai/keys",
  steps:["افتح رابط مفاتيح OpenRouter في الأسفل وسجّل دخولك.",
   "أنشئ مفتاحًا جديدًا وانسخه، ثم الصقه هنا.",
   "فعّل الاستعمال واحفظ واختبر الاتصال. يمكنك تغيير الموديل لاحقًا من خانة الموديل.",
   "لا ترسل المفتاح في أي محادثة."]},
 custom:{label:"خدمة أخرى متوافقة مع OpenAI — إدخال يدوي",
  url:"",model:"",keyUrl:"",
  steps:["الصق رابط خدمة متوافقًا مع OpenAI يبدأ بـ https:// وينتهي عادة بـ /chat/completions.",
   "اكتب اسم الموديل كما تعطيه الخدمة، والصق مفتاحك، وفعّل الاستعمال، واحفظ، ثم اختبر الاتصال."]}
};
function providerOf(s){
 if(s&&s.provider&&PROVIDERS[s.provider])return s.provider;
 const url=(s&&s.url)||"";
 for(const k of Object.keys(PROVIDERS))
  if(PROVIDERS[k].url&&url===PROVIDERS[k].url)return k;
 return url?"custom":"gemini";
}
function aiReady(s){s=s||settings();return !!(s.enabled&&s.key&&s.url&&validEndpoint(s.url));}
function aiStatusText(s){
 s=s||settings();
 if(aiReady(s))return "مفعّل وجاهز للإرسال عند ضغطك زر الإرسال.";
 if(!s.enabled)return "غير مفعّل بعد: فعّله من إعدادات الربط.";
 if(!s.key)return "لا يوجد مفتاح محفوظ بعد: أضف مفتاحك من إعدادات الربط.";
 if(!s.url)return "لا يوجد رابط خدمة محفوظ: اختر خدمة من إعدادات الربط.";
 return "رابط الخدمة غير صالح: يجب أن يبدأ بـ https://.";
}
function altModelHint(s){
 const cur=String((s&&s.model)||"").trim();
 const prov=providerOf(s||{});
 const alts={gemini:["gemini-3.5-flash-lite","gemini-3.8-flash"],
  openai:["gpt-4o-mini","gpt-4o"],openrouter:["openai/gpt-4o-mini","openai/gpt-4o"]};
 const list=alts[prov]||[];
 const alt=list.find(m=>m!==cur);
 return alt?" أو جرّب موديلًا آخر مختلفًا مثل "+alt+" من إعدادات الربط.":"";
}
const RETRYABLE_STATUS={408:1,425:1,429:1,500:1,502:1,503:1,504:1};
function sleepMs(ms){return new Promise(r=>setTimeout(r,ms));}
async function callAI(messages,opts){
 opts=opts||{};
 const maxRetries=opts.retries==null?3:Math.max(0,opts.retries|0);
 let lastErr=null;
 for(let attempt=0;attempt<=maxRetries;attempt++){
  try{return await callAIOnce(messages,opts);}
  catch(e){
   lastErr=e;
   const retryable=!!(e&&(e.retryable||RETRYABLE_STATUS[e.status]));
   if(!retryable||attempt>=maxRetries)throw e;
   const base=opts.retryBaseMs==null?2000:opts.retryBaseMs;
   let delay=Math.min(30000,base*Math.pow(2,attempt));
   delay+=Math.round(Math.random()*Math.min(1000,base*0.5));
   if(e.retryAfterMs)delay=Math.min(60000,Math.max(delay,e.retryAfterMs));
   if(opts.onRetry)try{opts.onRetry({attempt:attempt+1,total:maxRetries,
    delayMs:delay,status:e.status||0,message:e.message});}catch(_){}
   await sleepMs(delay);
  }
 }
 throw lastErr;
}
async function callAIOnce(messages,opts){
 opts=opts||{};
 const s=settings();
 if(!s.enabled)throw new Error("الذكاء الاصطناعي غير مفعّل. فعّله من إعداداته أولًا.");
 if(!s.key||!s.url)throw new Error("لا يوجد مفتاح أو رابط خدمة محفوظ. أضفهما من إعدادات الذكاء الاصطناعي.");
 if(!validEndpoint(s.url))throw new Error("رابط الخدمة يجب أن يبدأ بـ https:// لحماية المفتاح.");
 const controller=typeof AbortController!=="undefined"?new AbortController():null;
 const timer=controller?setTimeout(()=>controller.abort(),opts.timeout||90000):null;
 try{
  const payload={
    model:s.model||PROVIDERS[providerOf(s)].model||"gpt-4o-mini",
    messages:[{role:"system",content:systemPrompt()+"\n\n"+CORE_GUARDRAILS}].concat(messages),
    temperature:opts.temperature==null?0.4:opts.temperature
   };
  if(opts.maxTokens)payload.max_tokens=opts.maxTokens;
  const r=await fetch(s.url,{
   method:"POST",
   headers:{"Content-Type":"application/json","Authorization":"Bearer "+s.key},
   body:JSON.stringify(payload),
   signal:controller?controller.signal:undefined
  });
  if(!r.ok){
   let detail="";
   try{const j=await r.json();detail=(j&&j.error&&(j.error.message||j.error.code))||"";}catch(_){}
   const hints={400:"الطلب أو اسم الموديل غير مقبول عند الخدمة؛ تحقق من الموديل.",
    401:"المفتاح مرفوض؛ تحقق أنك نسخته كاملًا دون مسافات، وأنه مفتاح الخدمة المختارة نفسها.",
    403:"المفتاح لا يملك صلاحية لهذا الموديل أو الخدمة؛ تحقق من حسابك وصلاحيات المفتاح.",
    404:"الرابط أو الموديل غير موجود عند حسابك؛ اختر الخدمة من القائمة ليُملأ الرابط والموديل تلقائيًا."+altModelHint(s),
    503:"خدمة الذكاء الاصطناعي مضغوطة مؤقتًا؛ انتظر قليلًا ثم أعد المحاولة."+altModelHint(s),
    429:"بلغت حد الاستعمال أو الرصيد عند الخدمة؛ انتظر قليلًا أو تحقق من خطتك وحد الإنفاق."};
   const hint=hints[r.status]||(r.status>=500?"عطل مؤقت عند خدمة الذكاء الاصطناعي؛ جرّب بعد قليل.":
    "تحقق من الرابط والموديل والمفتاح وحد الإنفاق.");
   const err=new Error("رفضت خدمة الذكاء الاصطناعي الطلب ("+r.status+"). "+hint+
    (detail?" تفصيل الخدمة: "+String(detail).slice(0,220):""));
   err.status=r.status;err.retryable=!!RETRYABLE_STATUS[r.status];
   try{
    const ra=r.headers&&r.headers.get?r.headers.get("Retry-After"):null;
    if(ra){const sec=Number(ra);
     err.retryAfterMs=isFinite(sec)?sec*1000:Math.max(0,Date.parse(ra)-Date.now());}
   }catch(_){}
   throw err;
  }
  const j=await r.json();
  const choice=j&&j.choices&&j.choices[0];
  let text=choice&&choice.message&&choice.message.content;
  if(Array.isArray(text))text=text.map(p=>typeof p==="string"?p:(p&&p.text)||"").join("");
  if(!text)throw new Error("وصل رد فارغ أو بصيغة غير متوقعة من خدمة الذكاء الاصطناعي؛ جرّب موديلًا آخر أو أعد المحاولة.");
  return String(text);
 }catch(e){
  if(e&&e.name==="AbortError"){
   const err=new Error("انتهت مهلة الاتصال بخدمة الذكاء الاصطناعي؛ جرّب مجددًا باتصال أثبت.");
   err.retryable=true;throw err;}
  if(e&&(e instanceof TypeError||e.name==="TypeError")){
   const err=new Error("تعذّر الوصول إلى خدمة الذكاء الاصطناعي من هذا المتصفح (انقطاع إنترنت أو حظر اتصال مباشر من الخدمة). تحقق من الإنترنت، وجرّب خدمة أخرى من القائمة إن استمر.");
   err.retryable=true;throw err;}
  throw e;
 }finally{if(timer)clearTimeout(timer);}
}

function card(html){return `<div class="card">${html}</div>`;}
function settingsScreen(){
 const s=settings();
 const cur=providerOf(s);
 const p0=PROVIDERS[cur];
 const html=card(`
 <h2>إعدادات الربط</h2>
 <p class="mut">الربط اختياري تمامًا، والتطبيق يعمل كاملًا بدونه. لا يُرسل أي شيء إلى خدمة الذكاء الاصطناعي إلا عندما تضغط زر إرسال أو كتابة عظة بعد تفعيل الخيار أدناه. لا يوجد أي مفتاح داخل التطبيق؛ مفتاحك يبقى على هذا الجهاز.</p>
 <p class="mut"><b>الحالة الآن:</b> ${esc(aiStatusText(s))}</p>
 <label for="aiProvider">اختر خدمة الذكاء الاصطناعي</label>
 <select id="aiProvider">${Object.keys(PROVIDERS).map(k=>
  `<option value="${k}" ${k===cur?"selected":""}>${esc(PROVIDERS[k].label)}</option>`).join("")}</select>
 <div id="aiProviderHelp"></div>
 <label style="display:block;color:var(--txt)"><input id="aiEnabled" type="checkbox" style="width:auto" ${s.enabled?"checked":""}>
 أفعّل استعمال الذكاء الاصطناعي عند طلبي الصريح</label>
 <label for="aiUrl2">رابط الخدمة (يُملأ تلقائيًا عند اختيار الخدمة)</label>
 <input id="aiUrl2" inputmode="url" autocomplete="off" placeholder="https://api.openai.com/v1/chat/completions" value="${esc(s.url||p0.url||"")}">
 <label for="aiModel2">الموديل (يُملأ تلقائيًا، ويمكنك تغييره)</label>
 <input id="aiModel2" autocomplete="off" placeholder="gpt-4o-mini" value="${esc(s.model||p0.model||"")}">
 <label for="aiKey2">المفتاح الخاص بك</label>
 <input id="aiKey2" type="password" autocomplete="off" placeholder="${s.key?"محفوظ على هذا الجهاز — اتركه فارغًا للإبقاء عليه":"الصق مفتاحك هنا فقط، ولا ترسله في أي محادثة"}">
 <div class="warn"><b>تحذير أمان:</b> يُحفظ المفتاح في متصفح هذا الجهاز بنص قابل للقراءة من صفحات هذا التطبيق، لا في خزنة مشفرة. لا ترسله في المحادثات، واستعمل مفتاحًا مقيدًا بحد إنفاق، واحذفه من جهاز مشترك. الحماية الأقوى تكون بخادم وسيط يخفي المفتاح.</div>
 <button class="primary" id="aiSave2">حفظ الإعدادات على هذا الجهاز</button>
 <button id="aiTest">اختبار الاتصال الآن</button>
 <button class="danger" id="aiClear2">حذف المفتاح والإعدادات</button>
 <p id="aiMsg2" class="mut" aria-live="polite">${s.key?"يوجد مفتاح محفوظ على هذا الجهاز.":"لا يوجد مفتاح محفوظ بعد."}</p>`);
 return window.openScreen("إعدادات الذكاء الاصطناعي",html,root=>{
  const msg=root.querySelector("#aiMsg2");
  const help=root.querySelector("#aiProviderHelp");
  const renderHelp=()=>{
   const k=root.querySelector("#aiProvider").value,p=PROVIDERS[k];
   help.innerHTML=`<div class="ai-draft-banner"><b>كيف تحصل على المفتاح؟</b>
    <ol style="margin:8px 0;padding-inline-start:22px">${p.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
    ${p.keyUrl?`<a href="${esc(p.keyUrl)}" target="_blank" rel="noopener noreferrer">افتح صفحة إنشاء المفتاح في نافذة جديدة</a>`:""}
    </div>`;
  };
  renderHelp();
  root.querySelector("#aiProvider").onchange=e=>{
   const p=PROVIDERS[e.target.value];
   if(p.url)root.querySelector("#aiUrl2").value=p.url;
   if(p.model)root.querySelector("#aiModel2").value=p.model;
   renderHelp();
   msg.textContent="مُلئ الرابط والموديل تلقائيًا. الصق مفتاحك، وفعّل الاستعمال، ثم احفظ واختبر الاتصال.";
  };
  const read=keepKey=>({
   provider:root.querySelector("#aiProvider").value,
   enabled:root.querySelector("#aiEnabled").checked,
   url:root.querySelector("#aiUrl2").value.trim(),
   model:root.querySelector("#aiModel2").value.trim(),
   key:root.querySelector("#aiKey2").value.trim()||(keepKey?settings().key||"":"")
  });
  const validate=next=>{
   if(next.url&&!validEndpoint(next.url))return "لم يُحفظ: رابط الخدمة يجب أن يبدأ بـ https://.";
   if(next.enabled&&!next.url)return "اختر خدمة من القائمة ليُملأ رابطها، ثم احفظ.";
   if(next.enabled&&!next.key)return "الصق مفتاحك أولًا؛ دون مفتاح لن يُرسل أي سؤال.";
   if(next.enabled&&!next.model)return "اكتب اسم الموديل أو اختر خدمة ليُملأ تلقائيًا.";
   return "";
  };
  root.querySelector("#aiSave2").onclick=()=>{
   const next=read(true),err=validate(next);
   if(err){msg.textContent=err;return;}
   saveSettings(next);
   root.querySelector("#aiKey2").value="";
   msg.textContent=next.enabled?"حُفظت الإعدادات وفُعّل الاستعمال عند طلبك الصريح. اضغط «اختبار الاتصال الآن» للتأكد.":
    "حُفظت الإعدادات، والذكاء الاصطناعي غير مفعّل؛ لن يُرسل شيء حتى تفعّله.";
  };
  root.querySelector("#aiClear2").onclick=()=>{
   localStorage.removeItem(SETTINGS_KEY);
   root.querySelector("#aiEnabled").checked=false;
   root.querySelector("#aiKey2").value="";
   msg.textContent="حُذف المفتاح والإعدادات من هذا الجهاز.";
  };
  root.querySelector("#aiTest").onclick=async()=>{
   const next=read(true);
   if(!next.enabled){msg.textContent="فعّل خيار الاستعمال أولًا؛ لم يُرسل شيء.";return;}
   const err=validate(next);
   if(err){msg.textContent=err+" لم يُرسل شيء.";return;}
   saveSettings(next);
   msg.textContent="جارٍ اختبار الاتصال برسالة قصيرة…";
   try{
    await callAI([{role:"user",content:"أجب بكلمة واحدة: جاهز"}],{temperature:0,timeout:30000,maxTokens:20,retries:2,
     onRetry:r=>{msg.textContent="الخدمة مضغوطة ("+(r.status||"انقطاع")+")، أعيد اختبار الاتصال تلقائيًا بعد "+
      Math.max(1,Math.round(r.delayMs/1000))+" ثوانٍ (محاولة "+r.attempt+" من "+r.total+")…";}});
    msg.textContent="نجح الاتصال بخدمة الذكاء الاصطناعي. يمكنك الآن إرسال الأسئلة وكتابة عظة كاملة.";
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
function saveQaHistory(list){try{localStorage.setItem(QA_KEY,JSON.stringify(list.slice(0,50)));return true;}catch(e){return aiStorageFail("سجل الأسئلة");}}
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
 <p class="mut">اسأل أي سؤال ضمن الكتاب المقدس. يجيب الذكاء الاصطناعي حصرًا بما يتفق مع مرجعية الكتاب المقدس وحده، ويوسم ما بخلاف ما يقوله النص رأيًا أو اجتهادًا.</p>
 <p class="mut">${aiReady(s)?"سيُرسل سؤالك فقط عندما تضغط «أرسل الآن».":"الذكاء الاصطناعي غير جاهز بعد ("+esc(aiStatusText(s))+") لن يُرسل شيء حتى تكمل الإعدادات."}</p>
 ${aiReady(s)?"":'<button class="primary" id="aiAskGoSettings">افتح إعدادات الربط والمفتاح</button>' }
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
  const goSet=root.querySelector("#aiAskGoSettings");
  if(goSet)goSet.onclick=settingsScreen;
  root.querySelector("#aiAskSend").onclick=async()=>{
   const q=root.querySelector("#aiQuestion").value.trim();
   if(!q){msg.textContent="اكتب سؤالك أولًا؛ لم يُرسل شيء.";return;}
   const cur=settings();
   if(!cur.enabled||!cur.key||!cur.url){
    msg.textContent="لم يُرسل شيء: "+aiStatusText(cur)+" افتح إعدادات الربط من الزر أعلاه وأكملها.";return;
   }
   msg.textContent="جارٍ الإرسال والتدقيق…";
   out.innerHTML="";
   const instruction=`أجب عن سؤال المستخدم ضمن الكتاب المقدس فقط، ملتزمًا بما يقوله النص، وبهذه البنية الإلزامية وعناوينها حرفيًا:
1) الجواب المختصر
2) ما يقوله النص صراحة مع الشواهد
3) الاستنتاج أو الحساب الزمني إن وجد، مع خطواته ودرجة يقينه
4) ما هو رأي أو اجتهاد أو تقليد خارج النص، موسومًا بوضوح
5) تنبيه إن كان الكتاب لا يذكر المعلومة صراحة
لا تقدّم عمرًا أو تاريخًا مستنتجًا كأنه مذكور حرفيًا، ولا تختلق شواهد. دقة الشواهد الكتابية ملزمة: أي آية مقتبسة يجب أن تكون حرفيًا من ترجمة فاندايك العربية حصرًا، لا إعادة صياغة ولا ترجمة أخرى ولا نص من ذاكرة النموذج. اقتبس حرفيًا فقط من نص الآيات المعطاة لك في الموجّه من بيانات الكتاب داخل التطبيق، وضع الشاهد (السفر والإصحاح والآية) بجانب كل اقتباس. ممنوع اختلاق أو تحريف أي شاهد أو آية. إن لم يتوفر نص آية مرجعية إضافية حرفيًا في المعطيات فلا تقتبسها ولا تضع كلامها بين علامتي اقتباس، بل أَحِل إليها بشاهدها فقط أو صِف مضمونها بكلماتك دون علامتي اقتباس. وبما أنه لا نص آيات معطى لك هنا، فلا تقتبس أي آية حرفيًا من ذاكرتك؛ أَحِل إلى الشواهد بدقة أو صِف مضمونها دون علامتي اقتباس. إذا لم يوجد استنتاج أو رأي خارجي فاكتب ذلك صراحة تحت عنوانه.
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
 const html=`<p class="mut">ذكاء اصطناعي مسيحي مدقق، مرجعيته الكتاب المقدس وحده. الحالة: ${esc(aiStatusText(s))}</p>
 <div class="screen-menu">
 <button class="filebtn" id="aiGoSettings">⚙️ إعدادات الربط والمفتاح</button>
 <button class="filebtn" id="aiGoPrompt">📜 الموجّه المدقق — اطلاع وتحرير</button>
 <button class="filebtn" id="aiGoAsk">❓ أسئلة حول الكتاب المقدس ومضمونه</button>
 <button class="filebtn" id="aiGoFullSermons">✍️ عظاتي الكاملة المحفوظة (3000–3500 كلمة)</button>
 <button class="filebtn" id="aiGoPrivacy">🔒 الخصوصية والحدود</button>
 </div>
 <div class="ai-draft-banner"><b>تنبيه:</b> كل ناتج مسودة تحتاج مراجعة خادم أو راعٍ، ولا يغني عن الدراسة الشخصية والصلاة.</div>`;
 return window.openScreen("الذكاء الاصطناعي المسيحي المدقق",html,root=>{
  root.querySelector("#aiGoSettings").onclick=settingsScreen;
  root.querySelector("#aiGoPrompt").onclick=promptScreen;
  root.querySelector("#aiGoAsk").onclick=askScreen;
  root.querySelector("#aiGoFullSermons").onclick=fullSermonsScreen;
  root.querySelector("#aiGoPrivacy").onclick=privacyScreen;
 },{key:"ai-home",returnOnRender:true});
};

/* ---------- كتابة عظة كاملة وفق النص: 3000–3500 كلمة ---------- */
const FULL_KEY="sermon-full-sermons-v1";
function countWords(text){
 const m=String(text||"").trim().match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
 return m?m.length:0;
}
function fullSermons(){
 try{const x=JSON.parse(localStorage.getItem(FULL_KEY)||"[]");return Array.isArray(x)?x:[];}
 catch(e){return[];}
}
function saveFullSermons(list){try{localStorage.setItem(FULL_KEY,JSON.stringify(list.slice(0,30)));return true;}catch(e){return aiStorageFail("العظات الكاملة");}}
const DRAFT_KEY="sermon-full-sermon-draft-v1";
let memoryDraft=null;
function fullDraft(){
 try{const x=JSON.parse(localStorage.getItem(DRAFT_KEY)||"null");
  if(x&&typeof x==="object")return x;}catch(e){}
 return memoryDraft;
}
function saveFullDraft(d){
 memoryDraft=d;
 try{localStorage.setItem(DRAFT_KEY,JSON.stringify(d));return true;}
 catch(e){aiStorageFail("مسودة العظة الكاملة (بقيت في ذاكرة الصفحة فقط)");return false;}
}
function clearFullDraft(fileId){
 const d=fullDraft();
 if(fileId&&d&&d.fileId!==fileId)return;
 memoryDraft=null;
 try{localStorage.removeItem(DRAFT_KEY);}catch(e){}
}
function draftTextOf(d){
 if(!d)return "";
 if(d.fullText)return d.fullText;
 const chunks=(d.parts||[]).map(x=>x.text);
 if(d.current&&d.current.text)chunks.push(d.current.text);
 return chunks.filter(Boolean).join("\n\n");
}
function sermonTitleOf(f){
 return (f.edited&&f.edited.title)||(f.titles&&f.titles[f.chosenTitle])||"عظة";
}
function outlineKeywords(text){
 const stop=new Set("في من إلى على عن أن إن ما لا لم لن هو هي كان كانت يكون تكون الذي التي الذين هذا هذه ذلك تلك مع عند لدى بين غير كل أي أيضا قد لقد ثم أو بل لكن حتى إذا إذ لما كي لأن كما منه منها فيه فيها به بها له لها عليه عليها إليه إليها عنه عنها وهو وهي فهو فهي وما ولا فلا أما إذا".split(" "));
 const freq=new Map();
 String(text||"").replace(/[ً-ٰٟ]/g,"").split(/[^\p{L}]+/u).forEach(w=>{
  if(w.length<3||stop.has(w))return;
  freq.set(w,(freq.get(w)||0)+1);});
 return [...freq.entries()].sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length).slice(0,4).map(x=>x[0]);
}
function localOutlineText(f,verses){
 const lines=[];
 const ref=refOf(f.bookName,f.chapter,f.from,f.to);
 const vs=Array.isArray(verses)?verses.filter(Boolean):[];
 lines.push("هيكل محلي موسّع للتعبئة — ليس عظة مكتملة");
 lines.push("");
 lines.push("العنوان المقترح: "+sermonTitleOf(f));
 lines.push("النص: "+ref+" — ترجمة فاندايك");
 if(f.occasion&&f.occasion!=="بدون مناسبة محددة")lines.push("المناسبة: "+f.occasion);
 if(f.focus)lines.push("التركيز: "+f.focus);
 lines.push("");
 lines.push("المقدمة");
 lines.push((f.intros&&f.intros[f.chosenIntro])||"ابدأ بمشهد من الحياة اليومية وسؤال يمس قلب السامع ويمهّد لفكرة النص، دون الدخول في شرح الآيات بعد.");
 lines.push("");
 lines.push("من المقدمة إلى النص");
 lines.push("اربط سؤال المقدمة بالنص ("+ref+") بجسر طبيعي، ثم اقرأ النص بصوت واضح"+
  (vs.length?": «"+vs.join(" ")+"» ("+ref+").":".")+
  " الفكرة المحورية التي سنمشي وراءها: "+(f.central||"استخرج الفكرة المحورية من كلمات النص نفسه في جملة واحدة."));
 const ctx=f.context||{};
 const ctxBits=[ctx.author?"الكاتب: "+ctx.author:"",ctx.audience?"المخاطَبون: "+ctx.audience:"",
  ctx.timeplace?"الزمان والمكان: "+ctx.timeplace:"",ctx.background||""].filter(Boolean);
 if(ctxBits.length){
  lines.push("");
  lines.push("سياق النص");
  lines.push(ctxBits.join(" ")+" اذكر من السياق ما يلزم لفهم الآيات فقط، ثم ادخل إلى المحاور دون إطالة.");
 }
 const axes=(f.axes||[]).slice(0,3);
 const n=Math.max(vs.length,1),groups=[[],[],[]];
 vs.forEach((v,i)=>groups[Math.min(2,Math.floor(i*3/n))].push(f.from+i));
 const roles=[
  {lead:"ماذا يقول النص؟",ask:"توقّف عند كلمات هذه الآيات نفسها: من المتكلم، وما الأفعال والأسماء البارزة، وما الإعلان عن الله ووعده هنا؟",
   app:"تطبيق هذا المحور: اقرأ الآيات بصوت مسموع كل صباح هذا الأسبوع واكتب جملة تلخّص إعلانها."},
  {lead:"ماذا يعني في سياقه؟",ask:"كيف تتصل هذه الآيات بما قبلها وما بعدها وبفكرة المقطع كلها؟ ما الحاجة أو التوتر الذي تعالجه، وما الذي يتغيّر في فهمنا بسببه؟",
   app:"تطبيق هذا المحور: شارك ما فهمته مع شخص قريب واسأله أين يرى نفسه في النص، وصلِّيا معًا."},
  {lead:"ماذا نعمل به؟",ask:"ما الدعوة العملية الصريحة أو الضمنية في هذه الآيات؟ ما الذي يجب أن يتوقف أو يبدأ أو يتغيّر إن صدّقنا هذا الكلام؟",
   app:"تطبيق هذا المحور: خطوة طاعة واحدة محددة هذا الأسبوع مستمدة من هذه الآيات بالذات، في البيت أو العمل أو الكنيسة."}];
 const ord=["الأول","الثاني","الثالث"];
 axes.forEach((a,i)=>{
  const gv=groups[i].length?groups[i]:[f.from];
  const gvs=gv.map(v=>vs[v-f.from]||"").filter(Boolean);
  const aref=vs.length?refOf(f.bookName,f.chapter,gv[0],gv[gv.length-1]):(a.ref||ref);
  const kw=outlineKeywords(gvs.join(" "));
  lines.push("");
  lines.push("المحور "+ord[i]+": "+a.title+" ("+aref+")");
  if(gvs.length)lines.push("«"+gvs.join(" ")+"» ("+aref+" — فاندايك حرفيًا)");
  lines.push(roles[i].lead+" "+roles[i].ask+
   (kw.length?" كلمات مفتاحية من آيات هذا المحور تتوقف عندها: "+kw.join("، ")+".":"")+
   (a.body?" من ملف العظة: "+a.body:""));
  lines.push(a.app?"التطبيق: "+a.app:roles[i].app);
 });
 lines.push("");
 lines.push("الخاتمة");
 lines.push(f.conclusion||"اجمع خيط المحاور الثلاثة في صورة واحدة، ثم دعوة واضحة رقيقة للاستجابة بحسب النص، وصلاة ختامية قصيرة.");
 lines.push("");
 lines.push("تنبيه صادق: هذا هيكل محلي للتعبئة مبني من آيات مقطعك وملف عظتك على جهازك، وليس عظة مكتملة من 3000 إلى 3500 كلمة. املأ كل محور بشرحك وأمثلتك، أو فعّل الذكاء الاصطناعي بمفتاحك من الإعدادات لكتابة العظة الكاملة.");
 return lines.join("\n");
}
async function generateFullSermon(f,opts,onProgress){
 opts=opts||{};
 const cur=settings();
 if(!aiReady(cur))throw new Error("لم يُرسل شيء: "+aiStatusText(cur));
 await loadBooks();
 const vs=await versesOf(f.book,f.chapter,f.from,f.to);
 const passage=vs.map((v,i)=>(f.from+i)+" "+v).join("\n");
 const ref=refOf(f.bookName,f.chapter,f.from,f.to);
 const occasion=opts.occasion||f.occasion||"عظة أحد عادية";
 const audience=opts.audience||"جماعة الكنيسة العامة";
 const focus=opts.focus||f.focus||"";
 const axes=(f.axes||[]).slice(0,3);
 const axisTitles=axes.map(a=>String(a.title||"").trim());
 const base=`اكتب عظة عربية واحدة كاملة جاهزة للإلقاء وفق النص ${ref} (ترجمة فاندايك)، لا عناوين وأفكارًا فقط.
المناسبة: ${occasion}. الجمهور: ${audience}.${focus?" التركيز المطلوب: "+focus+".":""}
العنوان المقترح من ملف العظة: ${sermonTitleOf(f)}
الفكرة المحورية: ${f.central||""}
عناوين المحاور الثلاثة المعتمدة حرفيًا، لا تغيّرها ولا تستبدلها: ${axisTitles.map((t,i)=>(i+1)+") «"+t+"»"+(axes[i]&&axes[i].ref?" ("+axes[i].ref+")":"")).join("؛ ")}
نص آيات المقطع المختار معطى لك فعليًا من بيانات الكتاب داخل التطبيق، وهو نص ترجمة فاندايك العربية حرفيًا:
${passage}
دقة الشواهد الكتابية ملزمة: أي آية مقتبسة يجب أن تكون حرفيًا من ترجمة فاندايك العربية حصرًا، لا إعادة صياغة ولا ترجمة أخرى ولا نص من ذاكرة النموذج. اقتبس حرفيًا فقط من نص الآيات المعطاة لك في الموجّه من بيانات الكتاب داخل التطبيق، وضع الشاهد (السفر والإصحاح والآية) بجانب كل اقتباس. ممنوع اختلاق أو تحريف أي شاهد أو آية. إن لم يتوفر نص آية مرجعية إضافية حرفيًا في المعطيات فلا تقتبسها ولا تضع كلامها بين علامتي اقتباس، بل أَحِل إليها بشاهدها فقط أو صِف مضمونها بكلماتك دون علامتي اقتباس.
هيكلية العظة ملزمة ولا يجوز إضاعتها، بهذا الترتيب تمامًا:
1) مقدمة دافئة حية، بعنوان «المقدمة».
2) ربط المقدمة بالنص الكتابي والدخول إليه بسلاسة وتدفق وترابط، بعنوان «من المقدمة إلى النص»: جسر طبيعي من مشهد المقدمة وسؤالها إلى النص، لا قفزة ولا قطع.
3) شرح السياق إن كانت هناك ضرورة فقط، بعنوان «سياق النص» إن وُجد، مختصرًا ومدمجًا؛ وإن لم يلزم السياق يُختصر جدًا أو يُحذف عنوانه وتبقى فقرة انتقالية قصيرة تمهّد للمحاور.
4) العناوين والأفكار الرئيسية: ثلاثة محاور فقط لا أكثر ولا أقل، كل محور بعنوانه المعتمد أعلاه حرفيًا، وهو عنوان ذو سجع ووزن وقافية من 3 إلى 5 كلمات على الأكثر وكلماته سلسة، والعناوين الثلاثة متناسقة القافية والإيقاع فيما بينها وتخرج من النص نفسه. يُكتب كل محور بعنوان واضح «المحور الأول: …» ثم «المحور الثاني: …» ثم «المحور الثالث: …». داخل كل محور ادمج شرح الآيات المتعلقة به بتدفق، مع أمثلة سورية حية وتطبيق ينساب منها، دون فصل شرح ثم نقاط ودون إعادة الشرح بصياغة أخرى.
5) الخاتمة بعنوان «الخاتمة»: تلخيص دافئ ودعوة وصلاة.
أظهر هذه الهيكلية في الناتج بعناوين واضحة للمقدمة والربط والمحاور الثلاثة والخاتمة (والسياق إن وُجد)، لكن بانتقالات سلسة دافئة بين الأقسام فلا تبدو قوالب جامدة: آخر كل قسم يمهّد طبيعيًا لما بعده، وأول كل قسم يتصل بما قبله.
أسلوب الكلام داخل كل قسم وبين الأقسام: متدفق سلس مترابط دافئ نابض بالحياة وغير معقد، كأن واعظًا يمسك بيد الجماعة ويمشي بها. لغة عربية دافئة بسيطة قريبة من القلب، جمل حية متنوعة الطول، مخاطبة وجدانية صادقة دون مبالغة، صور من الحياة السورية اليومية مدمجة في مواضعها لا ملحقة في النهاية، وفكرة محورية واحدة تتردد كخيط ذهبي دون تكرار حرفي. لا قوائم نقاط ولا ترقيم داخل الأقسام.
قواعد ملزمة: ابقَ داخل هذا النص وسياقه؛ ميّز في ذهنك بين النص والتفسير والتطبيق دون مصطلحات أكاديمية تقطع التدفق؛ لا تختلق آية أو شاهدًا أو اقتباسًا أو قصة منسوبة لشخص حقيقي؛ أي شاهد إضافي يجب أن تكون متأكدًا من سفره وإصحاحه وآيته وإلا احذفه؛ الأمثلة السورية افتراضية عامة لا وقائع منسوبة؛ المرجعية الكتاب المقدس وحده؛ الناتج مسودة تحتاج مراجعة خادم أو راعٍ.
قبل أن تكتب، راجع في ذهنك: هل الهيكلية الخمسة ظاهرة بترتيبها، وهل المحاور ثلاثة بعناوينها المسجوعة المعتمدة، وهل الكلام متدفق دافئ داخل كل قسم وبين الأقسام؟`;
 const axisAsk=(n)=>{
  const a=axes[n]||{},ord=["الأول","الثاني","الثالث"][n];
  return "اكتب هذا المحور وحده مبتدئًا بسطر العنوان حرفيًا: «المحور "+ord+": "+(axisTitles[n]||"")+"». "+
   "هذا عنوان مسجوع ذو وزن وقافية من 3 إلى 5 كلمات وكلماته سلسة، متناسق مع عنواني المحورين الآخرين، فلا تغيّره. "+
   "داخل المحور ادمج شرح الآيات المتعلقة به"+(a.ref?" ("+a.ref+")":"")+" بتدفق دافئ: معنى الآيات وكلماتها المؤثرة في نسيج الكلام، ومثال سوري حي، وتطبيق ينساب من النص، دون فصل شرح ثم نقاط ودون قوائم ودون إعادة ما قيل في المحاور السابقة. "+
   "ابدأ بجملة انتقالية سلسة تصل بما قبلها، واختم بجملة تمهّد طبيعيًا لما بعدها.";};
 const sections=[
  {key:"intro",title:"المقدمة",target:360,
   ask:"اكتب عنوان العظة في سطر واحد، ثم سطر العنوان «المقدمة»، ثم مقدمة دافئة حية: مشهد سوري يومي وسؤال يمس قلب الجمهور ويزرع الفكرة المحورية، دون الدخول في شرح النص بعد، واختم بجملة تمهّد للربط بالنص."},
  {key:"bridge",title:"من المقدمة إلى النص",target:320,
   ask:"ابدأ بسطر العنوان «من المقدمة إلى النص»، واربط المقدمة بالنص الكتابي وادخل إليه بسلاسة وتدفق وترابط: جسر طبيعي من مشهد المقدمة وسؤالها إلى كلمات النص، قدّم النص وفكرته العامة، واجعل السامع يشعر أن النص يجيب عن سؤال المقدمة. لا قفزة ولا شرح مفصّل بعد، واختم ممهّدًا للسياق أو للمحاور."},
  {key:"context",title:"سياق النص",target:220,
   ask:"اشرح سياق النص إن كانت هناك ضرورة فقط: من يتكلم ولمن ومتى وما قبل المقطع وما بعده، مختصرًا ومدمجًا بتدفق، مبتدئًا بسطر العنوان «سياق النص». وإن لم يكن السياق لازمًا لفهم النص، فلا تفتعل شرحًا: اكتب فقرة انتقالية قصيرة جدًا بلا عنوان تمهّد للمحاور الثلاثة. في الحالين اختم بجملة تنساب نحو المحور الأول."},
  {key:"axis1",title:"المحور الأول: "+(axisTitles[0]||""),target:650,ask:axisAsk(0)},
  {key:"axis2",title:"المحور الثاني: "+(axisTitles[1]||""),target:650,ask:axisAsk(1)},
  {key:"axis3",title:"المحور الثالث: "+(axisTitles[2]||""),target:650,ask:axisAsk(2)},
  {key:"conclusion",title:"الخاتمة",target:400,
   ask:"ابدأ بسطر العنوان «الخاتمة»، ثم تلخيص دافئ يجمع خيط العظة والمحاور الثلاثة في صورة واحدة دون أفكار جديدة ودون إعادة شرح، ثم دعوة واضحة رقيقة للاستجابة بحسب النص، وصلاة ختامية قصيرة نابضة. لا وعود لا يقولها النص."}
 ];
 const dedupeParas=text=>{
  const seen=new Set(),out=[];
  for(const para of String(text||"").split(/\n{2,}/)){
   const key=para.replace(/\s+/g," ").trim();
   if(key.length>80&&seen.has(key))continue;
   if(key)seen.add(key);out.push(para);
  }
  return out.join("\n\n");
 };
 const resume=(opts.resumeDraft&&opts.resumeDraft.fileId===f.id)?opts.resumeDraft:null;
 const parts=resume&&Array.isArray(resume.parts)?
  resume.parts.filter(x=>x&&x.title&&x.text).map(x=>({title:x.title,text:x.text})):[];
 let current=(resume&&resume.current&&resume.current.text&&parts.length<sections.length)?
  {title:sections[parts.length].title,text:String(resume.current.text)}:null;
 let full=(resume&&resume.fullText&&(parts.length>=sections.length||resume.edited))?String(resume.fullText):"";
 let doneWords=countWords(full||parts.map(x=>x.text).concat(current?[current.text]:[]).join("\n\n"));
 const report=(stage,index,retry)=>{
  if(onProgress)onProgress({stage,index,total:sections.length,words:doneWords,retry:retry||null});};
 const persist=stage=>{
  const text=full||parts.map(x=>x.text).concat(current?[current.text]:[]).join("\n\n");
  doneWords=countWords(text);
  saveFullDraft({fileId:f.id,title:sermonTitleOf(f),ref,occasion,audience,focus,
   parts:parts.map(x=>({title:x.title,text:x.text})),
   current:current?{title:current.title,text:current.text}:null,
   fullText:full||"",text,words:doneWords,stage:stage||"",updatedAt:Date.now()});
 };
 const callSermon=(prompt,maxTokens,stage,index)=>callAI([{role:"user",content:prompt}],
  {temperature:0.5,timeout:240000,maxTokens,retries:opts.retries==null?4:opts.retries,
   retryBaseMs:opts.retryBaseMs,
   onRetry:r=>report(stage,index,r)});
 if(resume&&doneWords>0)persist("استئناف من مسودة محفوظة");
 try{
 for(let i=full?sections.length:parts.length;i<sections.length;i++){
  const sec=sections[i];
  report(sec.title,i+1);
  let text="";
  if(current&&current.title===sec.title&&current.text){
   text=current.text;
  }else{
   const prompt=base+"\n\nالقسم المطلوب الآن فقط: "+sec.title+". "+sec.ask+
    "\nطول هذا القسم إلزامي: نحو "+sec.target+" كلمة، ولا يقل عن "+Math.round(sec.target*0.85)+" كلمة. اكتب فقرات كاملة مفصّلة لا ملخصًا. لا تكتب الأقسام الأخرى ولا مقدمات عن المهمة ولا تعليقًا على عدد الكلمات."+
    (parts.length?"\nعناوين ما كُتب قبلًا حتى لا تكرره: "+parts.map(x=>x.title).join("؛ "):"");
   text=String(await callSermon(prompt,Math.max(2500,sec.target*4),sec.title,i+1)).trim();
   current={title:sec.title,text};persist(sec.title);report(sec.title,i+1);
  }
  // إكمال القسم نفسه بجولات متكررة إن توقف النموذج مبكرًا
  let guard=0;
  while(countWords(text)<sec.target*0.8&&guard<4){
   guard++;
   const need=Math.max(150,sec.target-countWords(text));
   report(sec.title+" — إكمال القسم (جولة "+guard+")",i+1);
   const cont=base+"\n\nهذا قسم «"+sec.title+"» من عظة، كُتب منه حتى الآن "+countWords(text)+
    " كلمة والمطلوب نحو "+sec.target+" كلمة. تابع القسم نفسه مباشرة بنحو "+need+
    " كلمة إضافية: واصل التدفق نفسه: عمّق المعنى والأمثلة والتطبيق من النص نفسه مدمجة في النسيج، دون عنوان جديد أو نقاط، ودون تكرار ما كُتب، ودون قفز لموضوع آخر، ودون خاتمة.\n\nما كُتب من القسم حتى الآن:\n"+text.slice(-6000);
   const more=String(await callSermon(cont,Math.max(2000,need*4),
    sec.title+" — إكمال القسم (جولة "+guard+")",i+1)).trim();
   if(countWords(more)<20)break;
   text=dedupeParas(text+"\n\n"+more);
   current={title:sec.title,text};persist(sec.title);report(sec.title,i+1);
  }
  parts.push({title:sec.title,text});current=null;
  persist(sec.title);report(sec.title,i+1);
 }
 if(!full)full=dedupeParas(parts.map(x=>x.text).join("\n\n"));
 let words=countWords(full);doneWords=words;persist("اكتملت الأقسام");
 // جولات إكمال عامة متكررة حتى الدخول في النطاق فعلًا
 let attempts=0;
 while(words<3000&&attempts<10){
  attempts++;
  const need=Math.min(550,3250-words);
  report("إكمال العظة حتى تدخل 3000–3500 كلمة (جولة "+attempts+")",sections.length+attempts);
  const prompt=base+"\n\nالعظة المكتوبة حتى الآن "+words+" كلمة، والمطلوب النهائي 3000–3500 كلمة. اكتب فقرات إضافية متدفقة بلا أي عنوان جديد أو نقاط، تصلح للإدراج داخل أحد المحاور الثلاثة، طولها نحو "+need+
   " كلمة ولا يقل عن "+Math.round(need*0.85)+" كلمة، تعمّق آية أو فكرة من النص نفسه بمثال سوري حي وتطبيق عملي مدمجين في النسيج، بنفس الدفء والتدفق، دون تكرار حرفي أو إعادة شرح ودون حشو ودون شواهد مختلقة ودون خاتمة جديدة. ستُدرج داخل جسم العظة قبل عنوان «الخاتمة» مباشرة، فلا تكتب خاتمة ولا دعوة ولا صلاة.\n\nعناوين العظة حتى الآن: "+parts.map(x=>x.title).join("؛ ")+
   "\n\nأواخر ما كُتب حتى لا تكرره:\n"+full.slice(-5000);
  const extra=String(await callSermon(prompt,Math.max(2500,need*4),
   "إكمال العظة حتى تدخل 3000–3500 كلمة (جولة "+attempts+")",sections.length+attempts)).trim();
  if(countWords(extra)<20)break;
  const conclIdx=full.lastIndexOf("\n\nالخاتمة");
  if(conclIdx>0)full=full.slice(0,conclIdx)+"\n\n"+extra+full.slice(conclIdx);
  else{
   const paras0=full.split(/\n{2,}/);
   if(paras0.length>4){paras0.splice(paras0.length-2,0,extra);full=paras0.join("\n\n");}
   else full=full+"\n\n"+extra;
  }
  full=dedupeParas(full);words=countWords(full);doneWords=words;
  persist("إكمال العظة (جولة "+attempts+")");
  report("إكمال العظة (جولة "+attempts+")",sections.length+attempts);
 }
 if(words>3500){
  report("اختصار العظة حتى تدخل 3000–3500 كلمة",sections.length+attempts+1);
  const paras=full.split(/\n{2,}/);
  let guard=0;
  while(countWords(paras.join("\n\n"))>3450&&paras.length>12&&guard<60){
   guard++;
   let idx=-1,big=0;
   for(let i=4;i<paras.length-4;i++){const w=countWords(paras[i]);if(w>big){big=w;idx=i;}}
   if(idx<0)break;
   paras.splice(idx,1);
  }
  const trimmed=paras.join("\n\n"),w2=countWords(trimmed);
  if(w2>=3000&&w2<=3500){full=trimmed;words=w2;doneWords=words;persist("اكتملت العظة");}
 }
 const inRange=words>=3000&&words<=3500;
 if(inRange)clearFullDraft(f.id);
 else persist("لم يكتمل بعد");
 report(inRange?"اكتملت العظة داخل النطاق":"انتهت الكتابة",sections.length+attempts+1);
 return {text:full,words,inRange,ref,occasion,audience,focus,resumed:!!resume};
 }catch(e){
  // لا تضيع العظة عند عطل عابر: المسودة محفوظة محليًا حتى آخر كلمة وصلت
  persist("توقفت عند عطل — المسودة محفوظة");
  e.draftWords=doneWords;e.draftSaved=doneWords>0;
  throw e;
 }
}
function printSermon(title,text){
 const w=window.open("","_blank");
 if(!w){toast("المتصفح منع نافذة الطباعة؛ انسخ العظة أو نزّلها نصيًا.");return;}
 w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title>
 <style>body{font-family:Georgia,'Times New Roman',serif;font-size:19px;line-height:1.9;margin:36px;color:#111}h1{text-align:center}pre{white-space:pre-wrap;font:inherit}</style></head>
 <body><h1>${esc(title)}</h1><pre>${esc(text)}</pre>
 <p style="text-align:center;color:#555">مساعد بناء العظات — Gado · S.R.S · مسودة تحتاج مراجعة الشواهد</p>
 <script>window.onload=function(){window.print();}<\/script></body></html>`);
 w.document.close();
}
function downloadSermon(title,text){
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([title+"\n\n"+text],{type:"text/plain;charset=utf-8"}));
 a.download=(title||"عظة-كاملة").replace(/[\\/:*?"<>|]/g,"-")+".txt";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function fullSermonDetailScreen(item){
 const html=card(`<h2>${esc(item.title)}</h2>
 <p class="mut">${esc(item.ref||"")} · ${item.words||countWords(item.text)} كلمة · حُفظت محليًا في ${esc(new Date(item.at).toLocaleString("ar"))}. مسودة تحتاج مراجعة الشواهد وخادم أو راعٍ.</p>
 <label for="fullEdit">نص العظة — يمكنك تحريره ثم حفظ التعديل</label>
 <textarea id="fullEdit" rows="22">${esc(item.text)}</textarea>
 <p id="fullCount" class="mut" aria-live="polite"></p>
 <button class="primary" id="fullSaveEdit">حفظ التعديل</button>
 <button id="fullCopy">نسخ العظة</button>
 <button id="fullPrint">طباعة</button>
 <button id="fullDownload">تنزيل نصي</button>
 <button class="danger" id="fullDelete">حذف هذه العظة</button>
 <p id="fullMsg" class="mut" aria-live="polite"></p>`);
 return window.openScreen("عظة كاملة محفوظة",html,root=>{
  const ta=root.querySelector("#fullEdit"),count=root.querySelector("#fullCount"),msg=root.querySelector("#fullMsg");
  const upd=()=>{const w=countWords(ta.value);
   count.textContent="عدد الكلمات الآن: "+w+(w>=3000&&w<=3500?" — داخل النطاق المطلوب 3000–3500.":" — خارج النطاق المطلوب 3000–3500.");};
  ta.oninput=upd;upd();
  root.querySelector("#fullSaveEdit").onclick=()=>{
   const list=fullSermons(),x=list.find(y=>y.id===item.id);
   if(x){x.text=ta.value;x.words=countWords(ta.value);saveFullSermons(list);}
   msg.textContent="حُفظ تعديلك محليًا على هذا الجهاز.";
  };
  root.querySelector("#fullCopy").onclick=async()=>{await navigator.clipboard.writeText(ta.value);toast("نُسخت العظة");};
  root.querySelector("#fullPrint").onclick=()=>printSermon(item.title,ta.value);
  root.querySelector("#fullDownload").onclick=()=>downloadSermon(item.title,ta.value);
  root.querySelector("#fullDelete").onclick=()=>{
   if(!confirm("حذف هذه العظة الكاملة من هذا الجهاز؟"))return;
   saveFullSermons(fullSermons().filter(y=>y.id!==item.id));
   toast("حُذفت العظة");window.screenBack();
  };
 },{key:"full-sermon:"+item.id,returnOnRender:true});
}
function fullSermonsScreen(){
 const list=fullSermons();
 const html=list.length?`<div class="screen-menu">${list.map((x,i)=>
  `<button class="filebtn" data-full-open="${i}">${esc(x.title)} — ${esc(x.ref||"")} (${x.words||countWords(x.text)} كلمة)</button>`).join("")}</div>`
  :"<p>لا عظات كاملة محفوظة بعد. افتح ملف عظة واضغط «اكتب عظة كاملة».</p>";
 return window.openScreen("عظاتي الكاملة المحفوظة",card(`<h2>عظات كاملة على هذا الجهاز</h2>${html}`),root=>{
  root.querySelectorAll("[data-full-open]").forEach(b=>b.onclick=()=>fullSermonDetailScreen(list[+b.dataset.fullOpen]));
 },{key:"full-sermons",returnOnRender:true});
}
window.openFullSermons=fullSermonsScreen;
window.openFullSermon=function(f){
 const s=settings(),ready=aiReady(s);
 const draft0=fullDraft();
 const hasDraft=!!(draft0&&draft0.fileId===f.id&&countWords(draftTextOf(draft0))>0);
 const draftWords0=hasDraft?countWords(draftTextOf(draft0)):0;
 const html=card(`
 <h2>اكتب عظة كاملة وفق النص</h2>
 <p><b>${esc(sermonTitleOf(f))}</b><br><span class="mut">${esc(f.bookName)} ${f.chapter}: ${verseRange(f.from,f.to)} — فاندايك</span></p>
 <p class="mut">الناتج عظة مكتوبة كاملة بين <b>3000 و 3500 كلمة</b>: بهيكلية واضحة متدفقة: مقدمة دافئة، ثم ربطها بالنص والدخول إليه بسلاسة، ثم شرح السياق إن لزم مختصرًا، ثم ثلاثة محاور بعناوين مسجوعة متناسقة القافية (3–5 كلمات) يندمج داخل كل منها شرح آياته وأمثلة سورية حية وتطبيق ينساب، ثم خاتمة بتلخيص ودعوة وصلاة. تُكتب داخليًا على مراحل متتابعة مع عدّ كلمات فعلي وإكمال تلقائي حتى تدخل النطاق، أو يظهر عددها الحقيقي إن تعذّر. إن ضغطت الخدمة (503) تُعاد المحاولة تلقائيًا وتُحفظ المسودة محليًا حتى لا تضيع.</p>
 <div class="word-counter" id="fullCounter" aria-live="polite">عدّاد الكلمات: ${draftWords0} / الهدف 3000–3500 كلمة</div>
 <p class="mut"><b>حالة الذكاء الاصطناعي:</b> ${esc(aiStatusText(s))}</p>
 ${hasDraft?`<div class="warn" id="fullDraftBanner">توجد مسودة عظة محفوظة على هذا الجهاز (${draftWords0} كلمة) لم تكتمل بعد. يمكنك إكمالها من حيث توقفت دون إعادة الكتابة من الصفر.</div>
 <button class="primary" id="fullResume">أكمل العظة من حيث توقفت (${draftWords0} كلمة)</button>
 <button class="danger" id="fullDraftDelete">حذف المسودة المحفوظة</button>`:""}
 ${ready?"":`<div class="warn">بدون مفتاح مفعّل لن تُكتب عظة كاملة ولن يُرسل شيء. افتح الإعدادات وأضف مفتاحك (Gemini فيه خطة مجانية)، أو استعمل الهيكل الموسّع المحلي في الأسفل وهو ليس عظة مكتملة.</div>
 <button class="primary" id="fullGoSettings">افتح إعدادات الربط والمفتاح</button>`}
 <label for="fullOccasion">المناسبة</label>
 <input id="fullOccasion" value="${esc(hasDraft&&draft0.occasion?draft0.occasion:(f.occasion&&f.occasion!=="بدون مناسبة محددة"?f.occasion:"عظة أحد عادية"))}">
 <label for="fullAudience">الجمهور</label>
 <input id="fullAudience" value="${esc(hasDraft&&draft0.audience?draft0.audience:"جماعة الكنيسة العامة")}" placeholder="مثال: شباب، عائلات، اجتماع صلاة">
 <label for="fullFocus">التركيز (اختياري)</label>
 <input id="fullFocus" value="${esc(hasDraft&&draft0.focus?draft0.focus:(f.focus||""))}" placeholder="مثال: الرجاء في وقت الخوف">
 <button class="primary" id="fullGenerate" aria-disabled="${ready?"false":"true"}">اكتب العظة الكاملة الآن</button>
 <button id="fullOutline">هيكل موسّع محلي دون ذكاء اصطناعي</button>
 <button id="fullSaved">عظاتي الكاملة المحفوظة</button>
 <p id="fullMsg" class="mut" aria-live="polite"></p>
 <div id="fullOut"></div>`);
 return window.openScreen("عظة كاملة 3000–3500 كلمة",html,root=>{
  const msg=root.querySelector("#fullMsg"),out=root.querySelector("#fullOut");
  const counter=root.querySelector("#fullCounter");
  const setCounter=w=>{if(!counter)return;
   counter.textContent="عدّاد الكلمات: "+w+" / الهدف 3000–3500 كلمة"+(w>=3000&&w<=3500?" — داخل النطاق ✓":w>3500?" — فوق النطاق":" — لم يكتمل بعد");
   counter.classList.toggle("in-range",w>=3000&&w<=3500);};
  setCounter(draftWords0);
  const goSet=root.querySelector("#fullGoSettings");
  if(goSet)goSet.onclick=settingsScreen;
  root.querySelector("#fullSaved").onclick=fullSermonsScreen;
  const showEditor=(title,text,note,isDraft)=>{
   out.innerHTML=`<div class="ai-draft-banner"><b>مسودة تحتاج مراجعة الشواهد وخادم أو راعٍ، ولا تغني عن الدراسة الشخصية.</b>${note?" "+esc(note):""}</div>
   <label for="fullText">نص العظة — حرّره قبل الحفظ إن شئت</label>
   <textarea id="fullText" rows="24">${esc(text)}</textarea>
   <p id="fullWords" class="mut" aria-live="polite"></p>
   <button class="primary" id="fullSave">حفظ محليًا على هذا الجهاز</button>
   <button id="fullCopy2">نسخ</button>
   <button id="fullPrint2">طباعة</button>
   <button id="fullDownload2">تنزيل نصي</button>`;
   const ta=out.querySelector("#fullText"),wc=out.querySelector("#fullWords");
   let saveTimer=null;
   const upd=()=>{const w=countWords(ta.value);setCounter(w);
    wc.textContent="عدد الكلمات: "+w+(w>=3000&&w<=3500?" — داخل النطاق المطلوب 3000–3500.":" — خارج النطاق المطلوب 3000–3500.");
    if(isDraft&&w<3000){
     clearTimeout(saveTimer);
     saveTimer=setTimeout(()=>{
      const d=fullDraft()||{fileId:f.id,parts:[],current:null};
      d.fileId=f.id;d.fullText=ta.value;d.text=ta.value;d.words=countWords(ta.value);
      d.edited=true;d.updatedAt=Date.now();
      saveFullDraft(d);
     },600);
    }};
   ta.oninput=upd;upd();
   out.querySelector("#fullSave").onclick=()=>{
    const list=fullSermons();
    list.unshift({id:"full"+Date.now(),fileId:f.id,title:title,
     ref:refOf(f.bookName,f.chapter,f.from,f.to),
     text:ta.value,words:countWords(ta.value),at:Date.now()});
    saveFullSermons(list);
    if(countWords(ta.value)>=3000)clearFullDraft(f.id);
    msg.textContent="حُفظت العظة محليًا. تجدها في «عظاتي الكاملة المحفوظة».";
   };
   out.querySelector("#fullCopy2").onclick=async()=>{await navigator.clipboard.writeText(ta.value);toast("نُسخت العظة");};
   out.querySelector("#fullPrint2").onclick=()=>printSermon(title,ta.value);
   out.querySelector("#fullDownload2").onclick=()=>downloadSermon(title,ta.value);
  };
  root.querySelector("#fullOutline").onclick=async()=>{
   msg.textContent="جارٍ تجهيز الهيكل المحلي من آيات المقطع…";
   let vs=[];
   try{await loadBooks();vs=await versesOf(f.book,f.chapter,f.from,f.to);}catch(e){}
   msg.textContent="هذا هيكل محلي للتعبئة من آيات مقطعك وملف عظتك، وليس عظة مكتملة.";
   showEditor(sermonTitleOf(f),localOutlineText(f,vs),"هيكل محلي للتعبئة، ليس عظة مكتملة.");
  };
  const gen=root.querySelector("#fullGenerate");
  const run=async resumeDraft=>{
   if(!aiReady(settings())){
    msg.textContent="لا يمكن كتابة العظة بعد: "+aiStatusText(settings())+" افتح إعدادات الربط والمفتاح، فعّل الذكاء الاصطناعي وأضف مفتاح Gemini المجاني، ثم ارجع واضغط الزر.";
    if(typeof toast==="function")toast("فعّل الذكاء الاصطناعي وأضف المفتاح أولًا");
    return;
   }
   const resumeBtn=root.querySelector("#fullResume");
   gen.disabled=true;gen.setAttribute("aria-disabled","true");
   if(resumeBtn)resumeBtn.disabled=true;
   out.innerHTML="";
   setCounter(resumeDraft?countWords(draftTextOf(resumeDraft)):0);
   msg.textContent=resumeDraft?
    "جارٍ إكمال العظة من حيث توقفت ("+countWords(draftTextOf(resumeDraft))+" كلمة محفوظة)…":
    "جارٍ كتابة العظة على مراحل… تُحفظ المسودة تلقائيًا أثناء الكتابة.";
   try{
    const r=await generateFullSermon(f,{
     occasion:root.querySelector("#fullOccasion").value.trim(),
     audience:root.querySelector("#fullAudience").value.trim(),
     focus:root.querySelector("#fullFocus").value.trim(),
     resumeDraft:resumeDraft||null
    },p=>{
     setCounter(p.words||0);
     if(p.retry){
      msg.textContent="الخدمة مضغوطة ("+(p.retry.status||"انقطاع اتصال")+")، أعيد المحاولة تلقائيًا بعد "+
       Math.max(1,Math.round(p.retry.delayMs/1000))+" ثوانٍ (محاولة "+p.retry.attempt+" من "+p.retry.total+
       ")… كلمات محفوظة حتى الآن: "+p.words+" من هدف 3000–3500، ولن تضيع العظة.";
     }else{
      msg.textContent="جارٍ كتابة: "+p.stage+" — كلمات مكتوبة ومحفوظة حتى الآن: "+p.words+" من هدف 3000–3500.";
     }});
    msg.textContent=r.inRange?
     "اكتملت العظة: "+r.words+" كلمة، داخل النطاق المطلوب. راجع الشواهد قبل الوعظ.":
     "اكتملت الكتابة لكن العدد الحقيقي "+r.words+" كلمة، خارج النطاق المطلوب رغم محاولات الإكمال/الاختصار. المسودة محفوظة، ويمكنك إكمالها بزر الاستئناف أو تحريرها.";
    showEditor(sermonTitleOf(f),r.text,"عدد الكلمات الفعلي: "+r.words+".",!r.inRange);
    if(!r.inRange&&r.words<3000)showResume();
   }catch(e){
    const d=fullDraft();
    const dw=d&&d.fileId===f.id?countWords(draftTextOf(d)):(e.draftWords||0);
    setCounter(dw);
    msg.textContent=e.message+(dw>0?
     " لم تضيع العظة: مسودتها محفوظة على هذا الجهاز ("+dw+" كلمة). انتظر قليلًا ثم اضغط «أكمل العظة من حيث توقفت».":
     " لم يُكتب شيء بعد؛ أعد المحاولة بعد قليل.");
    if(dw>0){
     showEditor(sermonTitleOf(f),draftTextOf(d),
      "مسودة غير مكتملة محفوظة محليًا ("+dw+" كلمة) — أكملها بزر الاستئناف أعلاه.",true);
     showResume();
    }
   }finally{
    gen.disabled=false;gen.setAttribute("aria-disabled",aiReady(settings())?"false":"true");
    const rb=root.querySelector("#fullResume");if(rb)rb.disabled=false;
   }
  };
  function showResume(){
   const d=fullDraft();
   if(!d||d.fileId!==f.id)return;
   const dw=countWords(draftTextOf(d));
   if(dw<=0)return;
   let btn=root.querySelector("#fullResume");
   if(!btn){
    btn=document.createElement("button");
    btn.className="primary";btn.id="fullResume";
    gen.parentNode.insertBefore(btn,gen);
   }
   btn.textContent="أكمل العظة من حيث توقفت ("+dw+" كلمة)";
   btn.disabled=false;
   btn.onclick=()=>run(fullDraft());
  }
  const resumeBtn0=root.querySelector("#fullResume");
  if(resumeBtn0)resumeBtn0.onclick=()=>run(fullDraft());
  const delBtn=root.querySelector("#fullDraftDelete");
  if(delBtn)delBtn.onclick=()=>{
   if(!confirm("حذف مسودة العظة المحفوظة ("+draftWords0+" كلمة)؟ لا يمكن التراجع."))return;
   clearFullDraft(f.id);
   const banner=root.querySelector("#fullDraftBanner");if(banner)banner.remove();
   if(resumeBtn0)resumeBtn0.remove();
   delBtn.remove();setCounter(0);out.innerHTML="";
   msg.textContent="حُذفت المسودة المحفوظة.";
  };
  if(gen)gen.onclick=()=>{
   const d=fullDraft();
   if(d&&d.fileId===f.id&&countWords(draftTextOf(d))>0&&
    !confirm("توجد مسودة محفوظة ("+countWords(draftTextOf(d))+" كلمة). بدء عظة جديدة سيستبدلها. متابعة؟"))return;
   clearFullDraft(f.id);
   run(null);
  };
 },{key:"full-sermon-write:"+f.id,returnOnRender:true});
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
 const user=`جهّز ملف عظة عربيًا كاملًا للنص ${name} ${s.ch}: ${verseRange(s.from,s.to)} (فاندايك)${s.occasion&&s.occasion!=="بدون مناسبة محددة"?"، المناسبة: "+s.occasion:""}${s.focus?"، التركيز: "+s.focus:""}.
نص آيات المقطع معطى لك فعليًا من بيانات الكتاب داخل التطبيق، وهو نص ترجمة فاندايك العربية حرفيًا:
${vs.map((v,i)=>(s.from+i)+" "+v).join("\n")}
دقة الشواهد الكتابية ملزمة: أي آية مقتبسة يجب أن تكون حرفيًا من ترجمة فاندايك العربية حصرًا، لا إعادة صياغة ولا ترجمة أخرى ولا نص من ذاكرة النموذج. اقتبس حرفيًا فقط من نص الآيات المعطاة لك في الموجّه من بيانات الكتاب داخل التطبيق، وضع الشاهد (السفر والإصحاح والآية) بجانب كل اقتباس. ممنوع اختلاق أو تحريف أي شاهد أو آية. إن لم يتوفر نص آية مرجعية إضافية حرفيًا في المعطيات فلا تقتبسها ولا تضع كلامها بين علامتي اقتباس، بل أَحِل إليها بشاهدها فقط أو صِف مضمونها بكلماتك دون علامتي اقتباس.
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
function fileSignature(x){
 if(!x)return "";
 return JSON.stringify([x.book,x.chapter,x.from,x.to,x.occasion||"",x.focus||"",
  (x.edited&&x.edited.title)||(x.titles&&x.titles[x.chosenTitle])||"",x.central||""]);
}
generateFile=async function(s){
 const cur=settings();
 if(cur.enabled&&cur.key&&cur.url){
  try{const made=await generateAIChecked(s);
   const sig=fileSignature(made);
   const existing=(typeof files!=="undefined")?files.find(x=>fileSignature(x)===sig):null;
   if(existing){toast("يوجد ملف مطابق محفوظ؛ فتحته بدل إنشاء مكرر.");return existing;}
   return made;}
  catch(e){console.warn(e);toast(e.message||"تعذّر الذكاء الاصطناعي؛ أُنشئ ملف محلي.");}
 }
 const made=await _generateLocal(s);
 const sig=fileSignature(made);
 const existing=(typeof files!=="undefined")?files.find(x=>fileSignature(x)===sig):null;
 if(existing){toast("يوجد ملف مطابق محفوظ؛ فتحته بدل إنشاء مكرر.");return existing;}
 return made;
};
window.SERMON_AI={settings,systemPrompt,DEFAULT_PROMPT,CORE_GUARDRAILS,callAI,validateRefs,qaHistory,
 PROVIDERS,providerOf,aiReady,aiStatusText,countWords,generateFullSermon,fullSermons,localOutlineText,fullDraft,clearFullDraft,draftTextOf,altModelHint};
})();
