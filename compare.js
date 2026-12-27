/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// مقارنة الترجمات والقراءة الزمنية والخط الزمني الموسع والفروق النصية
// فاندايك (محلي) مقابل KJV 1769 (ملك عام، eBible.org eng-kjv2006).
// يعتمد على globals التطبيق: esc, $, state, render, loadBooks, loadBook,
// books, shortName, mainNav, wireNav. البيانات عند الطلب: kjv/<CODE>.json،
// chrono.json، variants.json.
const compareCounts = {kjvBooks: 66, kjvChapters: 1189, kjvVerses: 31102,
  chronoDays: 365, chronoChapters: 1189, timelineEvents: 247, variants: 24};
const LS_CHRONO = "sermon-chrono-v1";
let _kjvCache = {}, _chronoData = null, _variantsData = null;

function cmpNorm(s) {
  return String(s || "").replace(/[ً-ٰٟ]/g, "").replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").trim();
}
async function loadKjv(code) {
  if (!_kjvCache[code]) _kjvCache[code] = await (await fetch("kjv/" + code + ".json")).json();
  return _kjvCache[code];
}
async function loadChrono() {
  if (!_chronoData) _chronoData = await (await fetch("chrono.json")).json();
  return _chronoData;
}
async function loadVariants() {
  if (!_variantsData) _variantsData = await (await fetch("variants.json")).json();
  return _variantsData;
}
function cmpBookName(code) {
  const b = (typeof books !== "undefined" ? books : []).find(x => x.code === code);
  return b ? shortName(b) : code;
}
function cmpRefLabel(refs) {
  return refs.map(([code, a, z]) => cmpBookName(code) + " " + (a === z ? a : a + "-" + z)).join("؛ ");
}

/* فروق الترقيم المقاسة بين فاندايك المحلي وKJV: موضعان فقط يقسم فيهما
   فاندايك آية KJV واحدة إلى آيتين، وعناوين المزامير مدمجة في آية KJV الأولى. */
function numberingNote(code, ch) {
  if (code === "PSA") return "ترقيم المزامير متطابق بين فاندايك وKJV (150 مزموراً وبعدد الآيات نفسه)؛ الفرق الوحيد أن KJV يدمج عنوان المزمور في أول الآية الأولى (مثل «A Psalm of David» في مزمور 23: 1) بينما نص فاندايك المحلي بلا عنوان.";
  if (code === "1TI" && ch === 6) return "فرق ترقيم: فاندايك يقسم آية KJV الأخيرة (6: 21) إلى آيتين 21 و22، فعدد آيات الإصحاح 22 عند فاندايك و21 عند KJV. عُرضت الآيتان معاً مقابل آية KJV الواحدة.";
  if (code === "3JN" && ch === 1) return "فرق ترقيم: فاندايك يقسم آية KJV الأخيرة (1: 14) إلى آيتين 14 و15، فعدد آيات الرسالة 15 عند فاندايك و14 عند KJV. عُرضت الآيتان معاً مقابل آية KJV الواحدة.";
  return null;
}
function alignVerses(code, ch, vdChapter, kjvChapter) {
  const vd = vdChapter || [], kjv = kjvChapter || [], rows = [];
  const split = (code === "1TI" && ch === 6) || (code === "3JN" && ch === 1);
  const n = Math.max(vd.length, kjv.length);
  for (let i = 0; i < n; i++) {
    if (split && i === kjv.length - 1 && vd.length === kjv.length + 1) {
      rows.push({v: (i + 1) + "-" + (i + 2), kjvV: i + 1,
        vd: vd[i] + " " + vd[i + 1], kjv: kjv[i] || "", split: true});
      break;
    }
    rows.push({v: String(i + 1), kjvV: i + 1, vd: vd[i] || "", kjv: kjv[i] || ""});
  }
  return rows;
}
function variantsFor(items, code, ch) {
  return (items || []).filter(x => x.code === code && (ch == null || x.ch === ch));
}
function variantHtml(x) {
  return `<details class="wordcard"><summary><b class="gold">${esc(cmpBookName(x.code))} ${x.ch}: ${x.v}</b> — ${esc(x.title)}</summary>
  <p><b>القراءة المستلمة (فاندايك/KJV):</b> ${esc(x.received)}</p>
  <p><b>القراءة النقدية:</b> ${esc(x.critical)}</p>
  <p><b>الدليل:</b> ${esc(x.evidence)}</p>
  <p><b>ملاحظة للوعظ:</b> ${esc(x.note)}</p>
  <p class="mut">المصدر: ${esc(x.source)}</p></details>`;
}
function cmpTabs(active) {
  const tabs = [["compare", "🔀 مقارنة ترجمات"], ["chrono", "🗓️ قراءة زمنية 365"],
    ["timelineBig", "⏳ خط زمني موسع"], ["variants", "📜 فروق نصية"]];
  return `<div class="tabs">${tabs.map(([k, label]) =>
    `<button data-cmptab="${k}" class="${active === k ? "on" : ""}">${label}</button>`).join("")}</div>`;
}
function wireCmpTabs(app) {
  app.querySelectorAll("[data-cmptab]").forEach(b => b.onclick = () => {
    state.cmpTab = b.dataset.cmptab;
    if (state.cmpTab === "chrono") return renderChrono(app);
    if (state.cmpTab === "timelineBig") return renderTimelineBig(app);
    if (state.cmpTab === "variants") return renderVariants(app);
    return renderCompare(app);
  });
  const back = app.querySelector("#cmpBack");
  if (back) back.onclick = () => { state.view = "study"; render(); };
  app.querySelectorAll("[data-cmpstudy]").forEach(b => b.onclick = () => {
    const [code, ch, from, to] = b.dataset.cmpstudy.split("|");
    state.passage = {code, ch: +ch, from: +from, to: +to};
    state.view = "passageStudy"; render(); window.scrollTo(0, 0);
  });
}

/* ---------------- 1) مقارنة الترجمات ---------------- */
async function renderCompare(app) {
  await loadBooks();
  const sel = state.compareSel || state.passage || {code: "ROM", ch: 10, from: 8, to: 11};
  const bookOpts = books.map(b =>
    `<option value="${b.code}" ${b.code === sel.code ? "selected" : ""}>${esc(shortName(b))}</option>`).join("");
  app.innerHTML = `<button class="back" id="cmpBack">→ رجوع</button><h1>مقارنة الترجمات</h1>
  ${mainNav("study")}${cmpTabs("compare")}
  <div class="card"><h2>فاندايك × King James (KJV)</h2>
  <p class="mut">عمود فاندايك الأساسي من نص التطبيق المحلي، وعمود KJV نص 1769 الملك العام
  (eBible.org، eng-kjv2006) يُحمَّل سفراً بسفر عند الطلب. الأقواس [ ] في KJV كلمات مضافة
  في الترجمة لا مقابل حرفياً لها في الأصل. ترجمة «كتاب الحياة» محمية بحقوق نشر فلا تُضمَّن هنا.</p>
  <label>السفر</label><select id="cmpBook">${bookOpts}</select>
  <div class="row"><div><label>الإصحاح</label><select id="cmpCh"></select></div>
  <div><label>من آية</label><input id="cmpFrom" type="number" min="1" value="${sel.from || 1}"></div>
  <div><label>إلى آية</label><input id="cmpTo" type="number" min="1" value="${sel.to || sel.from || 1}"></div></div>
  <div style="margin-top:10px"><button class="primary" id="cmpGo">قارن المقطع</button>
  <button id="cmpWhole">قارن الإصحاح كاملاً</button></div>
  <p class="mut">تفتح المقارنة في شاشة مستقلة مع زر رجوع.</p></div>
  <div class="card"><h3>النص الأصلي</h3>
  <p class="mut">الكلمات العبرية واليونانية وبطاقاتها في قسم دراسة المقطع واللغات الأصلية، فلا تُكرَّر هنا.</p>
  <button id="cmpOriginal">افتح دراسة المقطع والنص الأصلي</button></div>`;
  wireNav(); wireCmpTabs(app);
  const bookSel = app.querySelector("#cmpBook"), chSel = app.querySelector("#cmpCh");
  function fillCh(keep) {
    const b = books.find(x => x.code === bookSel.value) || books[0];
    bookSel.value = b.code;
    chSel.innerHTML = Array.from({length: b.chapters}, (_, i) => `<option>${i + 1}</option>`).join("");
    chSel.value = String(Math.min(keep || 1, b.chapters));
  }
  fillCh(sel.ch);
  bookSel.onchange = () => fillCh(1);
  async function show(whole) {
    const code = bookSel.value, ch = +chSel.value;
    const [vd, kjv, variants] = await Promise.all([loadBook(code), loadKjv(code), loadVariants()]);
    const rowsAll = alignVerses(code, ch, vd[ch - 1], kjv[ch - 1]);
    let from = whole ? 1 : Math.max(1, +app.querySelector("#cmpFrom").value || 1);
    let to = whole ? rowsAll.length : Math.max(from, +app.querySelector("#cmpTo").value || from);
    to = Math.min(to, rowsAll.length);
    state.compareSel = {code, ch, from, to};
    const note = numberingNote(code, ch);
    const rows = rowsAll.slice(from - 1, to);
    const vars = variantsFor(variants.items, code, ch)
      .filter(x => x.v >= from && x.v <= to + 1);
    const cmpHtml = `
    ${note ? `<p class="mut">⚠️ ${esc(note)}</p>` : ""}
    <h3>${esc(cmpBookName(code))} ${ch}: ${verseRange(from,to)}</h3>
    <table class="cmp"><tr><th>آية</th><th>فاندايك</th><th dir="ltr">KJV 1769</th></tr>
    ${rows.map(r => `<tr><td><b class="gold">${esc(r.v)}</b>${r.split ? `<br><span class="mut">KJV ${r.kjvV}</span>` : ""}</td>
      <td class="verse" style="font-size:19px">${esc(r.vd)}</td>
      <td dir="ltr" lang="en" style="text-align:left">${esc(r.kjv)}</td></tr>`).join("")}
    </table>
    <div style="margin-top:10px"><button data-cmpstudy="${code}|${ch}|${from}|${to}">ادرس هذا المقطع</button></div>
    ${vars.length ? `<h3>فروق نصية في هذا المقطع</h3>${vars.map(variantHtml).join("")}` : ""}
    <p class="mut">مصدر KJV: eBible.org (eng-kjv2006)، نص 1769، ملك عام خارج المملكة المتحدة
    (قيود الطباعة الملكية البريطانية لا تمس الاستعمال الإلكتروني هنا)؛ بفضل CrossWire Bible Society وeBible.org.
    تحقق متقاطع: Project Gutenberg eBook #10 (ملك عام في الولايات المتحدة).</p>`;
    if (typeof openScreen === "function")
      await openScreen("مقارنة الترجمات", `<div class="card">${cmpHtml}</div>`,
        root => wireCmpTabs(root), {key: "compare:" + code + "." + ch + ":" + from + "-" + to});
  }
  app.querySelector("#cmpGo").onclick = () => show(false);
  app.querySelector("#cmpWhole").onclick = () => show(true);
  app.querySelector("#cmpOriginal").onclick = () => {
    const s = state.compareSel || sel;
    state.passage = {code: s.code, ch: s.ch, from: s.from || 1, to: s.to || s.from || 1};
    state.view = "passageStudy"; render(); window.scrollTo(0, 0);
  };
  // لا عرض تلقائي أسفل المحدد؛ المقارنة تفتح شاشة مستقلة عند الطلب
}

/* ---------------- 2) القراءة الزمنية 365 يوماً ---------------- */
function chronoProgress() {
  try {
    const p = JSON.parse(localStorage.getItem(LS_CHRONO) || "{}");
    return {start: p.start || null, done: Array.isArray(p.done) ? p.done : []};
  } catch (e) { return {start: null, done: []}; }
}
function saveChronoProgress(p) {
  try { localStorage.setItem(LS_CHRONO, JSON.stringify(p)); } catch (e) {}
}
function chronoDayForDate(startISO, date) {
  if (!startISO) return 1;
  const start = new Date(startISO + "T00:00:00"), now = new Date(date || Date.now());
  now.setHours(0, 0, 0, 0);
  const diff = Math.floor((now - start) / 86400000) + 1;
  return Math.min(365, Math.max(1, diff));
}
async function renderChrono(app) {
  await loadBooks();
  const data = await loadChrono();
  if (state.chronoDay) return renderChronoDay(app, data, state.chronoDay);
  const prog = chronoProgress();
  const today = chronoDayForDate(prog.start);
  const todayPlan = data.days[today - 1];
  const pct = Math.round(prog.done.length / 365 * 100);
  const eras = [...new Set(data.days.map(d => d.era))];
  app.innerHTML = `<button class="back" id="cmpBack">→ رجوع</button><h1>القراءة الزمنية — 365 يوماً</h1>
  ${mainNav("study")}${cmpTabs("chrono")}
  <div class="card"><h2>الكتاب كله بترتيب الأحداث</h2>
  <p class="mut">${esc(data.planNote)}</p>
  <p>التقدم: <b class="gold">${prog.done.length} / 365 يوماً (${pct}٪)</b>
  ${prog.start ? `— بدأت في ${esc(prog.start)}` : "— لم تبدأ بعد؛ ابدأ اليوم أو اختر أي يوم من القائمة."}</p>
  <div style="background:var(--card2);border-radius:999px;height:16px;overflow:hidden">
  <div style="background:var(--gold);height:100%;width:${pct}%"></div></div>
  ${prog.start ? "" : `<button class="primary" id="chronoStart" style="margin-top:10px">ابدأ الخطة اليوم</button>`}
  </div>
  <div class="card"><h2>قراءة اليوم — اليوم ${today}</h2>
  <p><span class="badge">${esc(todayPlan.era)}</span> <b class="gold">${esc(cmpRefLabel(todayPlan.refs))}</b>
  <span class="mut">(${todayPlan.verses} آية)</span></p>
  <button class="primary" data-chronoday="${today}">افتح قراءة اليوم</button>
  <button data-chronodone="${today}">${prog.done.includes(today) ? "✓ أُنجزت — إلغاء" : "علّمها منجزة"}</button></div>
  <div class="card"><h2>كل الأيام</h2>
  <input id="chronoQ" placeholder="ابحث برقم يوم أو سفر أو عصر: رومية، داود، 200...">
  <div class="tabs"><button data-chronoera="" class="on">كل العصور</button>
  ${eras.map(e => `<button data-chronoera="${esc(e)}">${esc(e)}</button>`).join("")}</div>
  <div id="chronoList"></div></div>`;
  wireNav(); wireCmpTabs(app);
  let eraFilter = "";
  function list() {
    const q = cmpNorm(app.querySelector("#chronoQ").value);
    const days = data.days.filter(d =>
      (!eraFilter || d.era === eraFilter) &&
      (!q || cmpNorm(d.d + " " + d.era + " " + cmpRefLabel(d.refs)).includes(q)));
    app.querySelector("#chronoList").innerHTML =
      `<p class="mut">${days.length} يوماً</p>` + days.map(d =>
      `<button class="result" data-chronoday="${d.d}">${prog.done.includes(d.d) ? "✓" : "○"}
      اليوم ${d.d} — ${esc(cmpRefLabel(d.refs))} <span class="mut">(${esc(d.era)}، ${d.verses} آية)</span></button>`).join("");
    wireChronoButtons(app);
  }
  function wireChronoButtons(root) {
    root.querySelectorAll("[data-chronoday]").forEach(b => b.onclick = () => {
      state.chronoDay = +b.dataset.chronoday; renderChrono(app); window.scrollTo(0, 0);
    });
    root.querySelectorAll("[data-chronodone]").forEach(b => b.onclick = () => {
      const p = chronoProgress(), d = +b.dataset.chronodone;
      p.done = p.done.includes(d) ? p.done.filter(x => x !== d) : p.done.concat(d).sort((a, z) => a - z);
      if (!p.start) p.start = new Date().toISOString().slice(0, 10);
      saveChronoProgress(p); renderChrono(app);
    });
  }
  wireChronoButtons(app);
  app.querySelector("#chronoQ").oninput = list;
  app.querySelectorAll("[data-chronoera]").forEach(b => b.onclick = () => {
    eraFilter = b.dataset.chronoera;
    app.querySelectorAll("[data-chronoera]").forEach(x => x.classList.toggle("on", x === b));
    list();
  });
  const startBtn = app.querySelector("#chronoStart");
  if (startBtn) startBtn.onclick = () => {
    const p = chronoProgress(); p.start = new Date().toISOString().slice(0, 10);
    saveChronoProgress(p); renderChrono(app);
  };
  list();
}
async function renderChronoDay(app, data, day) {
  const plan = data.days[day - 1];
  const prog = chronoProgress();
  let body = "";
  for (const [code, a, z] of plan.refs) {
    const vd = await loadBook(code);
    for (let ch = a; ch <= z; ch++) {
      body += `<h3>${esc(cmpBookName(code))} ${ch}</h3>` +
        (vd[ch - 1] || []).map((t, i) =>
          `<p class="verse"><b class="gold">${i + 1}</b> ${esc(t)}</p>`).join("") +
        `<button data-cmpstudy="${code}|${ch}|1|${Math.min(5, (vd[ch - 1] || []).length)}">ادرس مقطعاً من ${esc(cmpBookName(code))} ${ch}</button>
         <button data-cmpcompare="${code}|${ch}">قارن ترجمات هذا الإصحاح</button>`;
    }
  }
  app.innerHTML = `<button class="back" id="chronoBack">→ كل الأيام</button>
  <h1>اليوم ${day} — ${esc(plan.era)}</h1>${cmpTabs("chrono")}
  <div class="card"><p><b class="gold">${esc(cmpRefLabel(plan.refs))}</b>
  <span class="mut">(${plan.verses} آية، فاندايك)</span></p>
  <button class="primary" id="chronoDone">${prog.done.includes(day) ? "✓ أُنجزت — إلغاء الإنجاز" : "علّم اليوم منجزاً"}</button>
  ${day < 365 ? `<button id="chronoNext">اليوم التالي ←</button>` : ""}
  ${day > 1 ? `<button id="chronoPrev">→ اليوم السابق</button>` : ""}</div>
  <div class="card">${body}</div>`;
  wireCmpTabs(app);
  app.querySelector("#chronoBack").onclick = () => { state.chronoDay = null; renderChrono(app); };
  app.querySelector("#chronoDone").onclick = () => {
    const p = chronoProgress();
    p.done = p.done.includes(day) ? p.done.filter(x => x !== day) : p.done.concat(day).sort((a, z) => a - z);
    if (!p.start) p.start = new Date().toISOString().slice(0, 10);
    saveChronoProgress(p); renderChronoDay(app, data, day);
  };
  const next = app.querySelector("#chronoNext"), prev = app.querySelector("#chronoPrev");
  if (next) next.onclick = () => { state.chronoDay = day + 1; renderChrono(app); window.scrollTo(0, 0); };
  if (prev) prev.onclick = () => { state.chronoDay = day - 1; renderChrono(app); window.scrollTo(0, 0); };
  app.querySelectorAll("[data-cmpcompare]").forEach(b => b.onclick = () => {
    const [code, ch] = b.dataset.cmpcompare.split("|");
    state.compareSel = {code, ch: +ch, from: 1, to: 5}; state.chronoDay = null;
    renderCompare(app); window.scrollTo(0, 0);
  });
}

/* ---------------- 3) الخط الزمني الموسع ---------------- */
const CONF_LABELS = ["مؤكد", "نحو", "مختلف عليه"];
function filterTimeline(events, q, era, conf) {
  const nq = cmpNorm(q);
  return (events || []).filter(e =>
    (!era || e.era === era) &&
    (conf == null || conf === "" || e.conf === +conf) &&
    (!nq || cmpNorm(e.date + " " + e.title + " " + e.era +
      (e.code ? " " + cmpBookName(e.code) : "")).includes(nq)));
}
async function renderTimelineBig(app) {
  await loadBooks();
  const data = await loadChrono();
  const eras = [...new Set(data.timeline.map(e => e.era))];
  app.innerHTML = `<button class="back" id="cmpBack">→ رجوع</button><h1>الخط الزمني الموسع</h1>
  ${mainNav("study")}${cmpTabs("timelineBig")}
  <div class="card"><p class="mut">${data.timeline.length} حدثاً من الخلق إلى سفر الرؤيا.
  ${esc(data.timelineNote)}</p>
  <input id="tlBigQ" placeholder="ابحث: إبراهيم، سبي، قيامة، هيكل...">
  <div class="tabs"><button data-tlera="" class="on">كل العصور</button>
  ${eras.map(e => `<button data-tlera="${esc(e)}">${esc(e)}</button>`).join("")}</div>
  <div class="tabs"><button data-tlconf="" class="on">كل درجات الثقة</button>
  ${CONF_LABELS.map((c, i) => `<button data-tlconf="${i}">${c}</button>`).join("")}</div>
  <div id="tlBigList"></div></div>`;
  wireNav(); wireCmpTabs(app);
  let era = "", conf = "";
  function list() {
    const events = filterTimeline(data.timeline, app.querySelector("#tlBigQ").value, era, conf);
    app.querySelector("#tlBigList").innerHTML = `<p class="mut">${events.length} حدثاً</p>
    <div class="tl">${events.map(e => `<div>
      <b>${esc(e.date)}</b> <span class="badge ${e.conf === 0 ? "conf" : ""}">${CONF_LABELS[e.conf]}</span>
      <span class="badge">${esc(e.era)}</span><br>${esc(e.title)}
      ${e.code ? `<br><button data-cmpstudy="${e.code}|${e.ch}|1|3">ادرس ${esc(cmpBookName(e.code))} ${e.ch}</button>` : ""}
    </div>`).join("")}</div>`;
    wireCmpTabs(app);
  }
  app.querySelector("#tlBigQ").oninput = list;
  // كل عصر/درجة ثقة قسم فرعي يفتح بشاشة مستقلة، لا تصفية أسفل الصفحة
  const openFiltered = (title, key) => {
    const events = filterTimeline(data.timeline, "", era, conf);
    const html = `<div class="card"><p class="mut">${events.length} حدثاً — اضغط أي حدث لتفاصيله في شاشة مستقلة.</p>
    <div id="tlBigList"><div class="tl">${events.map(e => `<div>
      <b>${esc(e.date)}</b> <span class="badge ${e.conf === 0 ? "conf" : ""}">${CONF_LABELS[e.conf]}</span>
      <span class="badge">${esc(e.era)}</span><br>${esc(e.title)}
      ${e.code ? `<br><button data-cmpstudy="${e.code}|${e.ch}|1|3">ادرس ${esc(cmpBookName(e.code))} ${e.ch}</button>` : ""}
    </div>`).join("")}</div></div></div>`;
    if (typeof openScreen === "function")
      openScreen(title, html, root => {
        wireCmpTabs(root);
        if (typeof window.__buttonifyTimelineBig === "function")
          window.__buttonifyTimelineBig(root);
      }, {key: key, returnOnRender: true});
  };
  app.querySelectorAll("[data-tlera]").forEach(b => b.onclick = () => {
    era = b.dataset.tlera; conf = "";
    app.querySelectorAll("[data-tlera]").forEach(x => x.classList.toggle("on", x === b));
    openFiltered(era ? "عصر: " + era : "كل العصور", "timeline-era:" + (era || "all"));
  });
  app.querySelectorAll("[data-tlconf]").forEach(b => b.onclick = () => {
    conf = b.dataset.tlconf; era = "";
    app.querySelectorAll("[data-tlconf]").forEach(x => x.classList.toggle("on", x === b));
    openFiltered(conf === "" ? "كل درجات الثقة" : "ثقة: " + CONF_LABELS[+conf],
      "timeline-conf:" + (conf || "all"));
  });
  list();
}

/* ---------------- 4) الفروق النصية ---------------- */
async function renderVariants(app) {
  await loadBooks();
  const data = await loadVariants();
  app.innerHTML = `<button class="back" id="cmpBack">→ رجوع</button><h1>فروق نصية موثقة</h1>
  ${mainNav("study")}${cmpTabs("variants")}
  <div class="card"><p class="mut">${esc(data.note)}</p>
  <input id="varQ" placeholder="ابحث: يوحنا، مرقس، عذراء، سفر الحياة...">
  <div id="varList"></div></div>`;
  wireNav(); wireCmpTabs(app);
  function list() {
    const q = cmpNorm(app.querySelector("#varQ").value);
    const items = data.items.filter(x => !q ||
      cmpNorm(cmpBookName(x.code) + " " + x.ch + ":" + x.v + " " + x.title + " " +
        x.received + " " + x.critical).includes(q));
    app.querySelector("#varList").innerHTML =
      `<p class="mut">${items.length} ملاحظة</p>` + items.map(x =>
        variantHtml(x) +
        `<button data-cmpcompare="${x.code}|${x.ch}|${x.v}">قارن فاندايك × KJV في هذا الموضع</button>`).join("");
    wireCmpTabs(app);
    app.querySelectorAll("[data-cmpcompare]").forEach(b => b.onclick = () => {
      const [code, ch, v] = b.dataset.cmpcompare.split("|");
      state.compareSel = {code, ch: +ch, from: +v, to: +v};
      renderCompare(app); window.scrollTo(0, 0);
    });
  }
  app.querySelector("#varQ").oninput = list;
  list();
}
