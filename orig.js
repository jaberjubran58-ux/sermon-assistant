/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// ---------- اللغات الأصلية المتقدمة: كلمة بكلمة + بحث جذري + بحث نحوي ----------
// البيانات في orig/<CODE>.json وorig/index.json (تُحمَّل عند الطلب)، بناها build-orig.py.
// المصادر والتراخيص موثقة في orig/meta.json:
//   العهد القديم: WLC (ملك عام) + بيانات OSHB للصيغة والصرف (CC BY 4.0)
//     Original work of the Open Scriptures Hebrew Bible available at
//     https://github.com/openscriptures/morphhb
//   العهد الجديد: نص SBLGNT (CC BY 4.0) + صرف وصيغ MorphGNT (CC BY-SA 3.0)
//   تعريفات سترونج الإنجليزية من lexicon-strong.json المحلي (CC-BY-SA)،
//   والمعنى العربي من بطاقات lexicon.js حيث توجد. لا ترجمة آلية.
const origCounts = {
  otTokens: 305507, otStrongTagged: 299556, otVerses: 23144, otAppVerses: 23145,
  ntTokens: 137554, ntStrongTagged: 136671, ntVerses: 7927, ntAppVerses: 7959,
  totalTokens: 443061, totalStrongTagged: 436227
};
const ORIG_CODES = ["GEN","EXO","LEV","NUM","DEU","JOS","JDG","RUT","1SA","2SA","1KI","2KI","1CH","2CH","EZR","NEH","EST","JOB","PSA","PRO","ECC","SNG","ISA","JER","LAM","EZK","DAN","HOS","JOL","AMO","OBA","JON","MIC","NAM","HAB","ZEP","HAG","ZEC","MAL","MAT","MRK","LUK","JHN","ACT","ROM","1CO","2CO","GAL","EPH","PHP","COL","1TH","2TH","1TI","2TI","TIT","PHM","HEB","JAS","1PE","2PE","1JN","2JN","3JN","JUD","REV"];
const _oesc = (typeof esc === "function") ? esc
  : s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const _origBookCache = {};
let _origIndex = null, _origIndexLoading = null;
let _origStrong = null, _origStrongLoading = null;
let _origArCards = null;

async function loadOrigBook(code) {
  if (_origBookCache[code]) return _origBookCache[code];
  const r = await fetch("orig/" + code + ".json");
  if (!r.ok) throw new Error("HTTP " + r.status);
  _origBookCache[code] = await r.json();
  return _origBookCache[code];
}
async function loadOrigIndex() {
  if (_origIndex) return _origIndex;
  if (_origIndexLoading) return _origIndexLoading;
  _origIndexLoading = (async () => {
    const r = await fetch("orig/index.json");
    if (!r.ok) throw new Error("HTTP " + r.status);
    _origIndex = await r.json();
    return _origIndex;
  })();
  return _origIndexLoading;
}
async function loadOrigStrong() {
  if (_origStrong) return _origStrong;
  if (typeof loadStrongLex === "function") { _origStrong = await loadStrongLex(); return _origStrong; }
  if (_origStrongLoading) return _origStrongLoading;
  _origStrongLoading = (async () => {
    const r = await fetch("lexicon-strong.json");
    if (!r.ok) throw new Error("HTTP " + r.status);
    _origStrong = await r.json();
    return _origStrong;
  })();
  return _origStrongLoading;
}
function origArCards() {
  if (_origArCards) return _origArCards;
  _origArCards = {};
  if (typeof lexAll === "function") {
    for (const w of lexAll()) {
      const k = String(w.strong || "").toUpperCase();
      if (k && !_origArCards[k]) _origArCards[k] = w;
    }
  }
  return _origArCards;
}
function origStrongEntry(lex, lang, num) {
  if (!lex || !num) return null;
  const list = lex[lang] || [];
  // القائمة مرتبة برقم سترونج؛ بحث ثنائي
  let lo = 0, hi = list.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid][0] === num) return list[mid];
    if (list[mid][0] < num) lo = mid + 1; else hi = mid - 1;
  }
  return null;
}
function origRefDecode(rc) {
  const bookIdx = Math.floor(rc / 40000), rem = rc % 40000;
  return { code: ORIG_CODES[bookIdx], bookIdx, ch: Math.floor(rem / 200), v: rem % 200 };
}
function origRefLabel(code, ch, v) {
  let name = code;
  if (typeof books !== "undefined" && books && books.length) {
    const b = books.find(x => x.code === code);
    if (b) name = (typeof shortName === "function") ? shortName(b) : b.name;
  }
  return name + " " + ch + ": " + v;
}
function origDecodeRefs(deltas) {
  const out = []; let acc = 0;
  for (const d of deltas || []) { acc += d; out.push(acc); }
  return out;
}

// ---------- ترجمة رموز الصرف العبري/الآرامي (OSHB) إلى العربية ----------
const ORIG_HE_STEMS = {
  q:"قال (Qal)", N:"نِفعال (Niphal)", p:"بِعّيل (Piel)", P:"بُعّال (Pual)",
  h:"هِفعيل (Hiphil)", H:"هُفعال (Hophal)", t:"هِتْبعّيل (Hithpael)",
  o:"بوليل (Polel)", O:"بولال (Polal)", r:"هِتْبوليل (Hithpolel)",
  m:"بوئيل (Poel)", M:"بوآل (Poal)", k:"بَلِيل (Palel)", K:"بُلال (Pulal)",
  Q:"قال مبني للمجهول (Qal passive)", l:"بِلْبيل (Pilpel)", L:"بولبال (Polpal)",
  f:"هِتْبَلْبيل (Hithpalpel)", D:"نِتْبعّيل (Nithpael)", j:"بَعلال (Pealal)",
  i:"بِيليل (Pilel)", u:"هُتْبعّال (Hothpaal)", c:"تِفعيل (Tiphil)",
  v:"هِشْتَفْعيل (Hishtaphel)", w:"نِتْبَلْبيل (Nithpalel)",
  y:"نِتْبوليل (Nithpoel)", z:"هِتْبوليل (Hithpoel)"
};
const ORIG_AR_STEMS = {
  q:"بْعال (Peal)", Q:"بْعيل (Peil)", u:"هِتْبْعيل (Hithpeel)", p:"بَعّيل (Pael)",
  P:"إتْبَعّال (Ithpaal)", M:"هِتْبَعّال (Hithpaal)", a:"أفْعيل (Aphel)",
  h:"هَفْعيل (Haphel)", s:"سَفْعيل (Saphel)", e:"شَفْعيل (Shaphel)",
  H:"هُفعال (Hophal)", i:"إتْبْعيل (Ithpeel)", t:"هِشْتَفْعيل (Hishtaphel)",
  v:"إشْتَفْعيل (Ishtaphel)", w:"هِتْفَعّال (Hithaphel)", o:"بوليل (Polel)",
  z:"إتْبوليل (Ithpoel)", r:"هِتْبوليل (Hithpolel)", f:"هِتْبَلْبيل (Hithpalpel)",
  b:"هِفعال (Hephal)", c:"تِفعال (Tiphel)", m:"بوئيل (Poel)", l:"بَلْبيل (Palpel)",
  L:"إتْبَلْبيل (Ithpalpel)", O:"إتْبوليل (Ithpolel)", G:"إتَّفعال (Ittaphal)"
};
const ORIG_HE_CONJ = {
  p:"ماضٍ تام (qatal)", q:"ماضٍ متسلسل (weqatal)", i:"مضارع (yiqtol)",
  w:"مضارع متسلسل سردي (wayyiqtol)", h:"صيغة حثّ (cohortative)",
  j:"صيغة جزم/طلب (jussive)", v:"أمر", r:"اسم فاعل", s:"اسم مفعول",
  a:"مصدر مطلق", c:"مصدر مضاف"
};
const ORIG_HE_GENDER = { m:"مذكر", f:"مؤنث", b:"مشترك (مذكر/مؤنث)", c:"مشترك" };
const ORIG_HE_NUMBER = { s:"مفرد", p:"جمع", d:"مثنى" };
const ORIG_HE_STATE = { a:"مطلق", c:"مضاف", d:"معرّف" };
const ORIG_HE_PERSON = { "1":"المتكلم", "2":"المخاطب", "3":"الغائب" };
const ORIG_HE_PARTICLE = {
  a:"أداة تأكيد", d:"أداة تعريف", e:"أداة حثّ", i:"أداة استفهام",
  j:"أداة تعجّب/نداء", m:"أداة إشارة", n:"أداة نفي",
  o:"علامة المفعول به", r:"أداة موصول"
};
function origHePersonGenderNumber(rest) {
  // rest: person gender number (أو x مكان غير المعروف)
  const parts = [];
  if (rest[0] && rest[0] !== "x") parts.push(ORIG_HE_PERSON[rest[0]] || rest[0]);
  if (rest[1] && rest[1] !== "x") parts.push(ORIG_HE_GENDER[rest[1]] || rest[1]);
  if (rest[2] && rest[2] !== "x") parts.push(ORIG_HE_NUMBER[rest[2]] || rest[2]);
  return parts.join(" ");
}
function origHeSegmentAr(seg, lang) {
  if (!seg) return "";
  const pos = seg[0];
  if (pos === "C") return "حرف عطف";
  if (pos === "D") return "ظرف";
  if (pos === "R") return seg[1] === "d" ? "حرف جر مع تعريف ضمني" : "حرف جر";
  if (pos === "T") return ORIG_HE_PARTICLE[seg[1]] || "أداة";
  if (pos === "S") {
    if (seg[1] === "p") return "ضمير متصل (" + origHePersonGenderNumber(seg.slice(2)) + ")";
    if (seg[1] === "d") return "هاء الاتجاه";
    if (seg[1] === "h") return "هاء زائدة";
    if (seg[1] === "n") return "نون زائدة";
    return "لاحقة";
  }
  if (pos === "N" || pos === "A") {
    let head;
    if (pos === "N") head = seg[1] === "p" ? "اسم علم" : seg[1] === "g" ? "اسم نسبة" : "اسم";
    else head = seg[1] === "c" ? "عدد أصلي" : seg[1] === "o" ? "عدد ترتيبي"
      : seg[1] === "g" ? "صفة نسبة" : "صفة";
    if (seg.length < 5) return head;
    return head + " " + [ORIG_HE_GENDER[seg[2]], ORIG_HE_NUMBER[seg[3]],
      ORIG_HE_STATE[seg[4]]].filter(Boolean).join(" ");
  }
  if (pos === "P") {
    const type = { p:"ضمير شخصي", d:"ضمير إشارة", i:"ضمير استفهام",
      r:"ضمير موصول", f:"ضمير نكرة" }[seg[1]] || "ضمير";
    const rest = origHePersonGenderNumber(seg.slice(2));
    return rest ? type + " (" + rest + ")" : type;
  }
  if (pos === "V") {
    const stems = lang === "A" ? ORIG_AR_STEMS : ORIG_HE_STEMS;
    const stem = stems[seg[1]] || ("وزن " + seg[1]);
    const conj = ORIG_HE_CONJ[seg[2]] || seg[2];
    let tail = "";
    if ("piwqvhj".includes(seg[2])) tail = origHePersonGenderNumber(seg.slice(3));
    else if ("rs".includes(seg[2]) && seg.length >= 6)
      tail = [ORIG_HE_GENDER[seg[3]], ORIG_HE_NUMBER[seg[4]],
        ORIG_HE_STATE[seg[5]]].filter(Boolean).join(" ");
    return "فعل " + stem + "، " + conj + (tail ? "، " + tail : "");
  }
  return seg;
}
function origHeMorphAr(morph) {
  if (!morph) return "";
  const lang = morph[0]; // H عبري، A آرامي
  const segs = morph.slice(1).split("/");
  const body = segs.map(s => origHeSegmentAr(s, lang)).join(" + ");
  return (lang === "A" ? "آرامي: " : "") + body;
}

// ---------- ترجمة رموز الصرف اليوناني (MorphGNT) إلى العربية ----------
const ORIG_GR_POS = {
  "A-":"صفة", "C-":"حرف ربط/عطف", "D-":"ظرف", "I-":"أداة تعجّب",
  "N-":"اسم", "P-":"حرف جر", "RA":"أداة تعريف", "RD":"ضمير إشارة",
  "RI":"ضمير استفهام/نكرة", "RP":"ضمير شخصي", "RR":"ضمير موصول",
  "V-":"فعل", "X-":"أداة"
};
const ORIG_GR_TENSE = {
  P:"حاضر", I:"ماضٍ ناقص (imperfect)", F:"مستقبل",
  A:"أورست (ماضٍ بسيط)", X:"تام (perfect)", Y:"ماضٍ أتم (pluperfect)"
};
const ORIG_GR_VOICE = { A:"معلوم", M:"متوسط", P:"مجهول" };
const ORIG_GR_MOOD = {
  I:"إخباري", D:"أمر", S:"احتمالي (subjunctive)", O:"تمنٍّ (optative)",
  N:"مصدر", P:"صيغة وصفية (participle)"
};
const ORIG_GR_CASE = {
  N:"رفع (فاعلي)", G:"إضافة (مضاف إليه)", D:"جرّ/غير مباشر (dative)",
  A:"نصب (مفعول به)", V:"نداء"
};
const ORIG_GR_GENDER = { M:"مذكر", F:"مؤنث", N:"محايد" };
function origGrMorphAr(morph) {
  if (!morph || morph.length < 10) return morph || "";
  const pos = morph.slice(0, 2), p = morph.slice(2);
  const parts = [ORIG_GR_POS[pos] || pos];
  if (pos === "V-") {
    if (ORIG_GR_TENSE[p[1]]) parts.push(ORIG_GR_TENSE[p[1]]);
    if (ORIG_GR_VOICE[p[2]]) parts.push(ORIG_GR_VOICE[p[2]]);
    if (ORIG_GR_MOOD[p[3]]) parts.push(ORIG_GR_MOOD[p[3]]);
  }
  if (p[0] !== "-") parts.push({ "1":"المتكلم", "2":"المخاطب", "3":"الغائب" }[p[0]] || p[0]);
  if (ORIG_GR_CASE[p[4]]) parts.push(ORIG_GR_CASE[p[4]]);
  if (p[5] === "S") parts.push("مفرد"); else if (p[5] === "P") parts.push("جمع");
  if (ORIG_GR_GENDER[p[6]]) parts.push(ORIG_GR_GENDER[p[6]]);
  if (p[7] === "C") parts.push("صيغة مقارنة");
  if (p[7] === "S") parts.push("صيغة تفضيل مطلق");
  return parts.join("، ");
}

// نقحرة يونانية خوارزمية للصيغ بلا مدخل سترونج (تقريبية، موسومة في العرض)
function origGrTranslit(s) {
  const map = { α:"a", β:"b", γ:"g", δ:"d", ε:"e", ζ:"z", η:"ē", θ:"th",
    ι:"i", κ:"k", λ:"l", μ:"m", ν:"n", ξ:"x", ο:"o", π:"p", ρ:"r",
    σ:"s", ς:"s", τ:"t", υ:"y", φ:"ph", χ:"ch", ψ:"ps", ω:"ō" };
  const norm = String(s || "").normalize("NFD");
  let out = "", rough = false;
  for (const c of norm) {
    if (c === "̔") { rough = true; continue; }       // نفَس خشن
    if (/[̀-ͯ]/.test(c)) continue;                    // بقية النبرات
    const lower = c.toLowerCase();
    if (map[lower]) {
      if (rough && !out) out += "h";
      rough = false;
      out += map[lower];
    } else if (/[a-z]/.test(lower)) out += lower;
  }
  return out;
}

function origGlossShort(def) {
  let g = String(def || "").split("; KJV:")[0].trim();
  if (g.length > 150) g = g.slice(0, 150).replace(/\s+\S*$/, "") + "…";
  return g;
}

// ---------- بطاقة كلمة بكلمة لمقطع ----------
const ORIG_MERGED_VERSES = { "ACT 19:41": "ACT 19:40", "2CO 13:14": "2CO 13:13", "1TI 6:22": "1TI 6:21" };
function origWordChipHtml(book, word, lex, arCards) {
  const form = book.f[word[0]];
  const morph = book.m[word[2]];
  let lemma, strong, pron, gloss, arMeaning = "", arPron = "";
  if (book.l === "h") {
    strong = word[1];
    const e = origStrongEntry(lex, "H", strong);
    lemma = e ? e[1] : "";
    pron = e ? (e[3] || e[2]) : "";
    gloss = e ? origGlossShort(e[4]) : "";
  } else {
    const lem = book.lem[word[1]];
    lemma = lem[0]; strong = lem[1];
    const e = origStrongEntry(lex, "G", strong);
    pron = e ? e[2] : origGrTranslit(lemma);
    gloss = e ? origGlossShort(e[4]) : "";
  }
  const strongLabel = strong ? (book.l === "h" ? "H" : "G") + strong : "";
  if (strongLabel && arCards[strongLabel]) {
    arMeaning = arCards[strongLabel].meaning || "";
    arPron = arCards[strongLabel].pron || "";
  }
  const morphAr = book.l === "h" ? origHeMorphAr(morph) : origGrMorphAr(morph);
  const formDisplay = form.replace(/\//g, "");
  const dir = book.l === "h" ? "rtl" : "ltr";
  return `<div style="flex:1 1 155px;background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:10px">
    <div dir="${dir}" style="font-size:25px;font-weight:800;color:var(--gold);line-height:1.5">${_oesc(formDisplay)}</div>
    ${lemma && lemma !== formDisplay ? `<div class="mut">الصيغة المعجمية: <span dir="${dir}" style="font-size:19px;color:var(--txt)">${_oesc(lemma)}</span></div>` : ""}
    <div><span dir="ltr">${_oesc(pron)}</span>${arPron ? ` <span class="gold">${_oesc(arPron)}</span>` : ""}
    ${strongLabel ? `<span class="badge">سترونج ${_oesc(strongLabel)}</span>` : `<span class="badge">بلا رقم سترونج في المصدر</span>`}</div>
    <div class="mut">${_oesc(morphAr)}</div>
    ${arMeaning ? `<div><b class="gold">بالعربية:</b> ${_oesc(arMeaning)}</div>` : ""}
    ${gloss ? `<div dir="ltr" style="text-align:left;font-size:16px" class="mut">${_oesc(gloss)}</div>` : ""}
  </div>`;
}
const ORIG_ATTRIBUTION = `<p class="mut">المصادر: العهد القديم من Westminster Leningrad Codex (ملك عام) مع صرف Open Scriptures Hebrew Bible (CC BY 4.0 — Original work of the Open Scriptures Hebrew Bible available at github.com/openscriptures/morphhb)؛ العهد الجديد من SBL Greek New Testament (CC BY 4.0) مع صرف MorphGNT (CC BY-SA 3.0). المعنى الإنجليزي من قاموس سترونج، والعربي من بطاقات القاموس حيث توجد؛ النطق للصيغة المعجمية لا لكل تصريف. راجع السياق قبل بناء نقطة وعظية على كلمة واحدة.</p>`;

async function origPassageHtml(code, ch, from, to) {
  ch = +ch; from = +from; to = +to;
  if (to < from) { const t = from; from = to; to = t; }
  const capped = Math.min(to, from + 29);
  let book, lex;
  try {
    [book, lex] = await Promise.all([loadOrigBook(code), loadOrigStrong()]);
  } catch (e) {
    return `<div class="card"><h2>كلمة بكلمة باللغة الأصلية</h2>
      <p class="mut">تعذّر تحميل بيانات اللغة الأصلية لهذا السفر؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت.</p></div>`;
  }
  if (typeof loadBooks === "function") { try { await loadBooks(); } catch (e) {} }
  const arCards = origArCards();
  const chapter = book.ch[ch - 1] || [];
  let body = "";
  for (let v = from; v <= capped; v++) {
    const words = chapter[v - 1] || [];
    body += `<h3>${_oesc(origRefLabel(code, ch, v))} — ${words.length} كلمة أصلية</h3>`;
    if (!words.length) {
      const merged = ORIG_MERGED_VERSES[code + " " + ch + ":" + v];
      const mp = merged ? merged.match(/^(\S+) (\d+):(\d+)$/) : null;
      body += mp
        ? `<p class="mut">كلمات هذه الآية تقع ضمن ${_oesc(origRefLabel(mp[1], +mp[2], +mp[3]))} في ترقيم النص اليوناني المعتمد (اختلاف ترقيم لا غياب نص).</p>`
        : `<p class="mut">هذه الآية غير موجودة في النص الأصلي المعتمد هنا (${book.l === "h" ? "WLC" : "SBLGNT"})؛ قد ترد في مخطوطات أو ترجمات أخرى، فلا تُبنى عليها نقطة من هذا القسم.</p>`;
      continue;
    }
    if (code === "REV" && ch === 12 && v === 18)
      body += `<p class="mut">هذه الآية موجودة في النص اليوناني SBLGNT بترقيم يزيد آية عن ترقيم التطبيق.</p>`;
    body += `<div style="display:flex;flex-wrap:wrap;gap:8px">` +
      words.map(w => origWordChipHtml(book, w, lex, arCards)).join("") + `</div>`;
  }
  const trunc = to > capped
    ? `<p class="mut">عُرضت أول 30 آية من المقطع كلمة بكلمة؛ ادرس آية بعينها لبقيتها.</p>` : "";
  return `<div class="card"><h2>كلمة بكلمة باللغة الأصلية — ${_oesc(origRefLabel(code, ch, from))}${to > from ? " إلى " + to : ""}</h2>
    <p class="mut">كل كلمة كما وردت في النص الأصلي: شكلها، صيغتها المعجمية، نطقها، رقم سترونج، تحليلها الصرفي بالعربية، ومعناها. في التطبيق كله ${origCounts.totalTokens.toLocaleString("ar")} كلمة أصلية موسومة صرفياً، منها ${origCounts.totalStrongTagged.toLocaleString("ar")} برقم سترونج.</p>
    ${body}${trunc}${ORIG_ATTRIBUTION}</div>`;
}

// ---------- البحث الجذري ----------
function origHeSkeleton(s) {
  return String(s || "")
    .replace(/[֑-ׇ]/g, "")
    .replace(/ך/g, "כ").replace(/ם/g, "מ").replace(/ן/g, "נ")
    .replace(/ף/g, "פ").replace(/ץ/g, "צ")
    .replace(/[^א-ת]/g, "");
}
function origGrNorm(s) {
  return String(s || "").normalize("NFD").toLowerCase()
    .replace(/[̀-ͯ]/g, "").replace(/ς/g, "σ").replace(/[^α-ω]/g, "");
}
// خريطة صوتية اجتهادية من العربية إلى حروف الجذر (موسومة في العرض)
const ORIG_AR_TO_HE = { "ا":"א","أ":"א","إ":"א","آ":"א","ب":"ב","ت":"ת","ث":"ת","ج":"ג","ح":"ח","خ":"ח",
  "د":"ד","ذ":"ז","ر":"ר","ز":"ז","س":"ס","ش":"ש","ص":"צ","ض":"צ","ط":"ט",
  "ظ":"ט","ع":"ע","غ":"ע","ف":"פ","ق":"ק","ك":"כ","ل":"ל","م":"מ","ن":"נ",
  "ه":"ה","و":"ו","ي":"י","ء":"א","ة":"ה","ى":"י" };
const ORIG_AR_TO_GR = { "ا":"α","أ":"α","إ":"α","آ":"α","ب":"β","ت":"τ","ث":"θ","ج":"γ","ح":"χ","خ":"χ",
  "د":"δ","ذ":"δ","ر":"ρ","ز":"ζ","س":"σ","ش":"σ","ص":"σ","ض":"δ","ط":"τ",
  "ظ":"θ","ع":"","غ":"γ","ف":"φ","ق":"κ","ك":"κ","ل":"λ","م":"μ","ن":"ν",
  "ه":"","و":"ο","ي":"ι","ة":"","ى":"α" };
function origArabicToRoot(q, lang) {
  const map = lang === "h" ? ORIG_AR_TO_HE : ORIG_AR_TO_GR;
  return [...String(q || "")].map(c => map[c] ?? "").join("");
}
// حروف عربية ملتبسة صوتياً تولّد بدائل (ب = π/β، ث = ת/ש...) وتُجرَّب كلها
const ORIG_AR_AMBIG_HE = { "ث":["ת","ש"], "خ":["ח","כ"], "ذ":["ד","ז"],
  "ض":["צ","ד"], "ظ":["ט","צ"], "غ":["ע","ג"], "س":["ס","ש"] };
const ORIG_AR_AMBIG_GR = { "ب":["π","β"], "ت":["τ","θ"], "و":["ο","ω"],
  "ي":["ι","η","υ"], "ك":["κ","χ"], "س":["σ","ζ"] };
function origArabicRootVariants(q, lang) {
  const map = lang === "h" ? ORIG_AR_TO_HE : ORIG_AR_TO_GR;
  const ambig = lang === "h" ? ORIG_AR_AMBIG_HE : ORIG_AR_AMBIG_GR;
  let variants = [""];
  for (const c of String(q || "")) {
    const opts = ambig[c] || [map[c] ?? ""];
    const next = [];
    for (const v of variants) for (const o of opts) next.push(v + o);
    variants = [...new Set(next)].slice(0, 24);
  }
  return variants.filter(Boolean);
}
function origNormTr(x) {
  return String(x || "").toLowerCase().normalize("NFD")
    .replace(/[̀-ͯ]/g, "").replace(/ç/g, "s").replace(/[^a-z]/g, "");
}
// يرجع {entries:[{num,lemma,tr,pron,def,tier,refs}], converted}
function origRootSearch(lang, rawQuery, index, lex) {
  const q = String(rawQuery || "").trim();
  const occ = lang === "h" ? index.occH : index.occG;
  const entries = [];
  let converted = "";
  const strongMatch = q.match(/^([HGhg])\s*0*(\d+)$/);
  let rootKeys = [], latinKey = "";
  if (!strongMatch) {
    if (/[؀-ۿ]/.test(q)) {
      const variants = origArabicRootVariants(q, lang);
      converted = variants.join(" / ");
      rootKeys = variants.map(v => lang === "h" ? origHeSkeleton(v) : origGrNorm(v));
    } else if (/[א-ת]/.test(q)) {
      rootKeys = [origHeSkeleton(q)];
    } else if (/[Ͱ-Ͽἀ-῿]/.test(q)) {
      rootKeys = [origGrNorm(q)];
    } else {
      latinKey = origNormTr(q);
    }
  }
  for (const e of lex[lang === "h" ? "H" : "G"] || []) {
    const [num, lemma, tr, pron, def] = e;
    let tier = -1;
    if (strongMatch) {
      if (strongMatch[1].toUpperCase() === (lang === "h" ? "H" : "G") && num === +strongMatch[2]) tier = 0;
    } else if (rootKeys.length) {
      const key = lang === "h" ? origHeSkeleton(lemma) : origGrNorm(lemma);
      for (const rootKey of rootKeys) {
        if (!rootKey) continue;
        let t = -1;
        if (key === rootKey) t = 0;
        else if (key.startsWith(rootKey)) t = 1;
        else if (rootKey.length >= 3 && key.includes(rootKey)) t = 2;
        if (t >= 0 && (tier < 0 || t < tier)) tier = t;
      }
    } else if (latinKey && latinKey.length >= 3) {
      const key = origNormTr(tr);
      if (key === latinKey) tier = 0;
      else if (key.startsWith(latinKey)) tier = 1;
    }
    if (tier < 0) continue;
    const refs = origDecodeRefs(occ[String(num)]);
    if (!refs.length) continue; // مداخل بلا ورود في النص المعتمد لا تُعرض
    entries.push({ num, lemma, tr, pron, def, tier, refs });
  }
  entries.sort((a, b) => a.tier - b.tier || b.refs.length - a.refs.length);
  return { entries: entries.slice(0, 40), converted };
}

// ---------- البحث النحوي ----------
// مفاتيح الفهرس: عبري "h"+مقطع الصرف الرئيس، يوناني "g"+نوع الكلمة+رمز التحليل
function origGramKeyMatches(lang, key, crit) {
  if (lang === "h") {
    if (!key.startsWith("h")) return false;
    const seg = key.slice(1), pos = seg[0];
    if (crit.pos && pos !== crit.pos) return false;
    if (crit.conj && !(pos === "V" && seg[2] === crit.conj)) return false;
    if (crit.stem && !(pos === "V" && seg[1] === crit.stem)) return false;
    let person = "", gender = "", number = "", state = "";
    if (pos === "V" && "piwqvhj".includes(seg[2])) { person = seg[3]; gender = seg[4]; number = seg[5]; }
    else if (pos === "V" && "rs".includes(seg[2])) { gender = seg[3]; number = seg[4]; state = seg[5]; }
    else if (pos === "N" || pos === "A") { gender = seg[2]; number = seg[3]; state = seg[4]; }
    else if (pos === "P") { person = seg[2]; gender = seg[3]; number = seg[4]; }
    if (crit.person && person !== crit.person) return false;
    if (crit.gender && gender !== crit.gender) return false;
    if (crit.number && number !== crit.number) return false;
    if (crit.state && state !== crit.state) return false;
    return true;
  }
  if (!key.startsWith("g")) return false;
  const pos = key.slice(1, 3), p = key.slice(3);
  if (crit.pos && pos !== crit.pos) return false;
  if (crit.tense && p[1] !== crit.tense) return false;
  if (crit.voice && p[2] !== crit.voice) return false;
  if (crit.mood && p[3] !== crit.mood) return false;
  if (crit.case && p[4] !== crit.case) return false;
  if (crit.number && p[5] !== crit.number) return false;
  if (crit.gender && p[6] !== crit.gender) return false;
  if (crit.person && p[0] !== crit.person) return false;
  return true;
}
function origGrammarSearch(lang, crit, bookIdx, index) {
  let refs = [];
  for (const key of Object.keys(index.gram)) {
    if (origGramKeyMatches(lang, key, crit))
      refs = refs.concat(origDecodeRefs(index.gram[key]));
  }
  refs.sort((a, b) => a - b);
  if (bookIdx != null && bookIdx >= 0)
    refs = refs.filter(rc => Math.floor(rc / 40000) === bookIdx);
  return refs;
}

// ---------- عرض نتائج الآيات المشتركة ----------
let _origVerseLists = {};
function origVerseListHtml(listId, refs, shown) {
  const byVerse = new Map();
  for (const rc of refs) byVerse.set(rc, (byVerse.get(rc) || 0) + 1);
  const verses = [...byVerse.entries()];
  _origVerseLists[listId] = { verses, shown };
  const slice = verses.slice(0, shown);
  let html = `<p class="mut">${refs.length.toLocaleString("ar")} وروداً في ${verses.length.toLocaleString("ar")} آية` +
    (verses.length > shown ? ` — يعرض أول ${shown}` : "") + `</p>`;
  html += slice.map(([rc, n]) => {
    const r = origRefDecode(rc);
    return `<div style="margin:6px 0"><b class="gold">${_oesc(origRefLabel(r.code, r.ch, r.v))}</b>` +
      (n > 1 ? ` <span class="badge">×${n}</span>` : "") +
      ` <button data-origverse="${r.code}|${r.ch}|${r.v}">كلمة بكلمة</button>` +
      ` <button data-passage="${r.code}|${r.ch}|${r.v}|${r.v}">ادرس الآية</button>` +
      `<div data-origverse-out="${r.code}|${r.ch}|${r.v}"></div></div>`;
  }).join("");
  if (verses.length > shown)
    html += `<button data-origmore="${listId}">عرض المزيد من الآيات</button>`;
  return html;
}
function origWireVerseLists(root) {
  root.querySelectorAll("[data-origverse]").forEach(b => {
    b.onclick = async () => {
      const [code, ch, v] = b.dataset.origverse.split("|");
      const html = await origPassageHtml(code, +ch, +v, +v);
      if (typeof openScreen === "function")
        await openScreen("كلمة بكلمة", html, null, {key: "origverse:" + b.dataset.origverse});
    };
  });
  root.querySelectorAll("[data-origmore]").forEach(b => {
    b.onclick = () => {
      const list = _origVerseLists[b.dataset.origmore];
      if (!list) return;
      const refs = [];
      for (const [rc, n] of list.verses) for (let i = 0; i < n; i++) refs.push(rc);
      const container = b.parentElement;
      container.innerHTML = origVerseListHtml(b.dataset.origmore, refs, list.shown + 60);
      origWireVerseLists(container);
      if (typeof wireStudyLinks === "function") wireStudyLinks(container);
    };
  });
  if (typeof wireStudyLinks === "function") wireStudyLinks(root);
}

// ---------- صفحة البحث الجذري والنحوي ----------
function origGrammarFieldsHtml(lang) {
  const sel = (id, label, opts) =>
    `<div><label>${label}</label><select id="${id}"><option value="">الكل</option>` +
    opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("") + `</select></div>`;
  if (lang === "h") {
    return `<div class="row">${sel("ogPos", "نوع الكلمة", [["V","فعل"],["N","اسم"],["A","صفة/عدد"],["P","ضمير"],["R","حرف جر"],["T","أداة"],["C","حرف عطف"],["D","ظرف"]])}
      ${sel("ogConj", "صيغة الفعل", [["p","ماضٍ تام (qatal)"],["w","مضارع متسلسل سردي (wayyiqtol)"],["i","مضارع (yiqtol)"],["q","ماضٍ متسلسل (weqatal)"],["v","أمر"],["r","اسم فاعل"],["s","اسم مفعول"],["a","مصدر مطلق"],["c","مصدر مضاف"],["h","صيغة حثّ"],["j","صيغة جزم/طلب"]])}</div>
      <div class="row">${sel("ogStem", "وزن الفعل", [["q","قال (Qal)"],["N","نِفعال (Niphal)"],["p","بِعّيل (Piel)"],["P","بُعّال (Pual)"],["h","هِفعيل (Hiphil)"],["H","هُفعال (Hophal)"],["t","هِتْبعّيل (Hithpael)"]])}
      ${sel("ogPerson", "الشخص", [["1","المتكلم"],["2","المخاطب"],["3","الغائب"]])}</div>
      <div class="row">${sel("ogGender", "الجنس", [["m","مذكر"],["f","مؤنث"],["b","مشترك"],["c","مشترك (فعل)"]])}
      ${sel("ogNumber", "العدد", [["s","مفرد"],["p","جمع"],["d","مثنى"]])}
      ${sel("ogState", "الحالة", [["a","مطلق"],["c","مضاف"],["d","معرّف"]])}</div>`;
  }
  return `<div class="row">${sel("ogPos", "نوع الكلمة", [["V-","فعل"],["N-","اسم"],["A-","صفة"],["RA","أداة تعريف"],["RP","ضمير شخصي"],["RD","ضمير إشارة"],["RR","ضمير موصول"],["RI","ضمير استفهام/نكرة"],["P-","حرف جر"],["C-","حرف ربط"],["D-","ظرف"],["X-","أداة"]])}
    ${sel("ogTense", "زمن الفعل", [["P","حاضر"],["I","ماضٍ ناقص"],["F","مستقبل"],["A","أورست"],["X","تام (perfect)"],["Y","ماضٍ أتم"]])}</div>
    <div class="row">${sel("ogVoice", "البناء", [["A","معلوم"],["M","متوسط"],["P","مجهول"]])}
    ${sel("ogMood", "الصيغة", [["I","إخباري"],["D","أمر"],["S","احتمالي"],["O","تمنٍّ"],["N","مصدر"],["P","وصفية (participle)"]])}</div>
    <div class="row">${sel("ogCase", "الإعراب", [["N","رفع"],["G","إضافة"],["D","جرّ/غير مباشر"],["A","نصب"],["V","نداء"]])}
    ${sel("ogNumber", "العدد", [["S","مفرد"],["P","جمع"]])}
    ${sel("ogGender", "الجنس", [["M","مذكر"],["F","مؤنث"],["N","محايد"]])}
    ${sel("ogPerson", "الشخص", [["1","المتكلم"],["2","المخاطب"],["3","الغائب"]])}</div>`;
}
async function renderOrig(app) {
  if (typeof loadBooks === "function") { try { await loadBooks(); } catch (e) {} }
  const bookOpts = ORIG_CODES.map((c, i) => {
    let name = c;
    if (typeof books !== "undefined" && books && books[i])
      name = (typeof shortName === "function") ? shortName(books[i]) : books[i].name;
    return `<option value="${c}">${_oesc(name)}</option>`;
  }).join("");
  const gramBookOpts = `<option value="-1">كل الأسفار</option>` + ORIG_CODES.map((c, i) => {
    let name = c;
    if (typeof books !== "undefined" && books && books[i])
      name = (typeof shortName === "function") ? shortName(books[i]) : books[i].name;
    return `<option value="${i}">${_oesc(name)}</option>`;
  }).join("");
  app.innerHTML = `<button class="back" id="origBack">→ رجوع</button>
  <h1>اللغات الأصلية — كلمة بكلمة وبحث جذري ونحوي</h1>
  ${(typeof mainNav === "function") ? mainNav("study") : ""}
  <p class="mut">النص العبري (WLC) كاملاً: ${origCounts.otTokens.toLocaleString("ar")} كلمة في ${origCounts.otVerses.toLocaleString("ar")} آية، منها ${origCounts.otStrongTagged.toLocaleString("ar")} برقم سترونج. والنص اليوناني (SBLGNT): ${origCounts.ntTokens.toLocaleString("ar")} كلمة في ${origCounts.ntVerses.toLocaleString("ar")} آية، منها ${origCounts.ntStrongTagged.toLocaleString("ar")} برقم سترونج. كل كلمة موسومة صرفياً، والبيانات تُحمَّل عند الطلب سفراً سفراً.</p>

  <div class="card"><h2>كلمة بكلمة في مقطع</h2>
    <div class="row"><div><label>السفر</label><select id="opBook">${bookOpts}</select></div>
    <div><label>الإصحاح</label><input id="opCh" type="number" min="1" value="1"></div>
    <div><label>من آية</label><input id="opFrom" type="number" min="1" value="1"></div>
    <div><label>إلى آية</label><input id="opTo" type="number" min="1" value="1"></div></div>
    <div style="margin-top:10px"><button class="primary" id="opGo">اعرض كلمة بكلمة</button></div>
    <p class="mut">تفتح النتيجة في شاشة مستقلة مع زر رجوع.</p></div>

  <div class="card"><h2>البحث الجذري</h2>
    <p class="mut">ابحث بجذر عبري أو يوناني لتصل إلى كل المداخل المشتقة وآيات ورودها من النص الأصلي نفسه. أمثلة: חסד، ἀγαπ، H2617، G26، أو بالعربية حسد/أغاب (تحويل صوتي اجتهادي إلى حروف الجذر).</p>
    <div class="row"><div><label>اللغة</label><select id="orLang">
      <option value="h">عبرية/آرامية</option><option value="g">يونانية</option></select></div>
    <div><label>الجذر أو رقم سترونج</label><input id="orQ" placeholder="مثال: חסד أو ἀγαπ أو H2617"></div></div>
    <div style="margin-top:10px"><button class="primary" id="orGo">ابحث بالجذر</button></div>
    <p class="mut">تفتح النتائج في شاشة مستقلة مع زر رجوع.</p></div>

  <div class="card"><h2>البحث النحوي</h2>
    <p class="mut">صفِّ كلمات النص الأصلي بنوعها وتصريفها: أفعال ماضية عبرية، أسماء يونانية مرفوعة، أسماء فاعلين... ثم افتح أي آية كلمة بكلمة.</p>
    <div class="row"><div><label>اللغة</label><select id="ogLang">
      <option value="h">عبرية/آرامية</option><option value="g">يونانية</option></select></div>
    <div><label>السفر</label><select id="ogBook">${gramBookOpts}</select></div></div>
    <div id="ogFields">${origGrammarFieldsHtml("h")}</div>
    <div style="margin-top:10px"><button class="primary" id="ogGo">ابحث نحوياً</button></div>
    <p class="mut">تفتح النتائج في شاشة مستقلة مع زر رجوع.</p></div>

  <div class="card"><h2>المصادر والحدود بصدق</h2>${ORIG_ATTRIBUTION}
    <p class="mut">حدود: كلمات عبرية هي حرف جر متصل بضمير (مثل לוֹ) بلا رقم سترونج في المصدر؛ أرقام سترونج اليونانية مُسندة بمطابقة الصيغة المعجمية مع القاموس فبقيت ${(origCounts.ntTokens - origCounts.ntStrongTagged).toLocaleString("ar")} كلمة بلا رقم؛ آيات غائبة عن SBLGNT (كيوحنا 7: 53–8: 11 ورومية 16: 25–27) لا كلمات أصلية لها هنا؛ قراءات qere البديلة غير مدرجة، والمعروض متن WLC. البحث الجذري بالعربية تحويل صوتي اجتهادي قد يحتاج تعديل حرف.</p></div>`;

  const $id = id => app.querySelector("#" + id);
  $id("origBack").onclick = () => {
    if (typeof state !== "undefined") state.view = "study";
    if (typeof render === "function") render();
    window.scrollTo(0, 0);
  };
  if (typeof wireNav === "function") wireNav();

  $id("opGo").onclick = async () => {
    const html = await origPassageHtml($id("opBook").value,
      +$id("opCh").value || 1, +$id("opFrom").value || 1, +$id("opTo").value || 1);
    if (typeof openScreen === "function")
      await openScreen("كلمة بكلمة في مقطع", html, null,
        {key: "origpassage:" + [$id("opBook").value,$id("opCh").value,$id("opFrom").value,$id("opTo").value].join("|")});
  };

  $id("orGo").onclick = async () => {
    const lang = $id("orLang").value, q = $id("orQ").value; let outHtml="";
    
    try {
      const [index, lex] = await Promise.all([loadOrigIndex(), loadOrigStrong()]);
      if (typeof loadBooks === "function") await loadBooks();
      const { entries, converted } = origRootSearch(lang, q, index, lex);
      const arCards = origArCards();
      if (!entries.length) {
        outHtml = `<p>لا مداخل واردة في النص المعتمد لهذا الجذر. جرّب حروف الجذر وحدها مثل חסד أو ἀγαπ، أو رقم سترونج.</p>`;
      } else {
      let html = converted
        ? `<p class="mut">حُوّل الإدخال العربي صوتياً (اجتهاد) إلى: <b dir="${lang === "h" ? "rtl" : "ltr"}">${_oesc(converted)}</b></p>` : "";
      html += `<p class="mut">${entries.length} مدخلاً مشتقاً وارداً في النص، مرتبة: المطابق للجذر تماماً أولاً ثم الأقرب والأكثر وروداً.</p>`;
      html += entries.map((e, i) => {
        const strongLabel = (lang === "h" ? "H" : "G") + e.num;
        const ar = arCards[strongLabel];
        return `<details class="wordcard" ${i === 0 ? "open" : ""}><summary>
          <b class="gold" style="font-size:23px" dir="${lang === "h" ? "rtl" : "ltr"}">${_oesc(e.lemma)}</b>
          <span dir="ltr">${_oesc(e.pron || e.tr)}</span>
          <span class="badge">سترونج ${strongLabel}</span>
          <span class="badge">${e.refs.length.toLocaleString("ar")} وروداً</span>
          ${e.tier === 0 ? `<span class="badge conf">الجذر نفسه</span>` : ""}</summary>
          ${ar ? `<p><b class="gold">بالعربية:</b> ${_oesc(ar.meaning)}</p>` : ""}
          <p dir="ltr" style="text-align:left" class="mut">${_oesc(origGlossShort(e.def))}</p>
          <div>${origVerseListHtml("root" + i, e.refs, 30)}</div></details>`;
      }).join("");
      outHtml = html;
      }
    } catch (e) {
      outHtml = `<p class="mut">تعذّر تحميل فهرس الورود؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت.</p>`;
    }
    if (typeof openScreen === "function")
      await openScreen("نتائج البحث الجذري", `<div class="card"><h2>الجذر «${_oesc(q)}»</h2>${outHtml}</div>`,
        root => origWireVerseLists(root), {key: "origroot:" + lang + ":" + q});
  };
  $id("orQ").onkeydown = e => { if (e.key === "Enter") $id("orGo").onclick(); };

  $id("ogLang").onchange = () => { $id("ogFields").innerHTML = origGrammarFieldsHtml($id("ogLang").value); };
  $id("ogGo").onclick = async () => {
    const lang = $id("ogLang").value; let outHtml="";
    const val = id => { const el = $id(id); return el ? el.value : ""; };
    const crit = lang === "h"
      ? { pos: val("ogPos"), conj: val("ogConj"), stem: val("ogStem"),
          person: val("ogPerson"), gender: val("ogGender"),
          number: val("ogNumber"), state: val("ogState") }
      : { pos: val("ogPos"), tense: val("ogTense"), voice: val("ogVoice"),
          mood: val("ogMood"), case: val("ogCase"), number: val("ogNumber"),
          gender: val("ogGender"), person: val("ogPerson") };
    
    try {
      const index = await loadOrigIndex();
      if (typeof loadBooks === "function") await loadBooks();
      const refs = origGrammarSearch(lang, crit, +$id("ogBook").value, index);
      outHtml = refs.length
        ? origVerseListHtml("gram", refs, 60)
        : `<p>لا كلمات مطابقة لهذه الصفات في النطاق المختار؛ خفّف شرطاً أو وسّع السفر.</p>`;
    } catch (e) {
      outHtml = `<p class="mut">تعذّر تحميل الفهرس النحوي؛ تحقق من الإنترنت أو حمّل البيانات دون إنترنت.</p>`;
    }
    if (typeof openScreen === "function")
      await openScreen("نتائج البحث النحوي", `<div class="card">${outHtml}</div>`,
        root => origWireVerseLists(root), {key: "origgrammar:" + lang + ":" + JSON.stringify(crit)});
  };
}
if (typeof window !== "undefined") {
  window.renderOrig = renderOrig;
  window.origPassageHtml = origPassageHtml;
  window.origCounts = origCounts;
}
