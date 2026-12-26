/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
// خرائط الإصحاحات وصورها — تُحمَّل بياناتها عند الطلب فقط.
// الأماكن والإحداثيات: OpenBible.info Bible Geocoding Data (CC BY 4.0)
//   https://www.openbible.info/geo/ — إسناد معروض مع كل خريطة.
// الصور: ويكيميديا كومنز، لكل صورة مصوّرها وترخيصها ورابطها في البيانات.
// الإصحاحات بلا صورة كومنز مناسبة تأخذ بطاقة SVG مولّدة محلياً،
// ومكتوب عليها صراحة أنها بطاقة مولّدة لا صورة.
// يعتمد على globals التطبيق: esc, $, state, render, loadBooks, books,
// shortName, mainNav, wireNav. لا يعدّل أي ملف آخر؛ التكامل (ربط العرض
// state.view==="chapter" وإدراج chapterCardHtml في دراسة المقطع) عند المنسّق.

// أعداد حقيقية مقاسة من البيانات المبنية (يتحقق منها tests/test-chapter.js).
const chapterCounts = {
  totalChapters: 1189,
  chaptersWithPlaces: 860,
  chaptersWithLocatedPlaces: 852,
  places: 1342,
  placesLocated: 1328,
  placesArabicNamed: 384,
  commonsPhotoChapters: 842,
  generatedCardChapters: 347,
  distinctPhotos: 159,
};

let _chapterPlacesP = null, _chapterImagesP = null;
const _chapterBibleCache = {};
function loadChapterPlaces() {
  if (!_chapterPlacesP)
    _chapterPlacesP = fetch("chapter-places.json").then(r => r.json());
  return _chapterPlacesP;
}
function loadChapterImages() {
  if (!_chapterImagesP)
    _chapterImagesP = fetch("chapter-images.json").then(r => r.json());
  return _chapterImagesP;
}
async function chapterBible(code) {
  if (!_chapterBibleCache[code])
    _chapterBibleCache[code] = await (await fetch("bible/" + code + ".json")).json();
  return _chapterBibleCache[code];
}
function chapterBook(code) { return books.find(b => b.code === code); }
function chapterPlaceName(p) { return p[1] || p[0]; }

const CHAPTER_TYPE_AR = {
  "settlement": "مستوطنة/مدينة", "region": "إقليم", "mountain": "جبل",
  "mountain range": "سلسلة جبال", "river": "نهر", "valley": "وادٍ",
  "body of water": "مسطح مائي", "island": "جزيرة", "spring": "عين ماء",
  "well": "بئر", "wadi": "وادٍ", "hill": "تل", "plain": "سهل",
  "district in settlement": "حي/موضع في مدينة", "structure": "بناء",
  "garden": "بستان", "gate": "باب", "pool": "بركة", "road": "طريق",
  "people group": "جماعة/شعب", "natural area": "منطقة طبيعية",
  "desert": "برية", "campsite": "محلة", "altar": "مذبح", "tree": "شجرة",
  "rock": "صخرة", "stone heap": "رجمة حجارة", "ford": "مخاضة",
  "mountain pass": "ممر جبلي", "coast": "ساحل", "harbor": "ميناء",
};

// خريطة SVG بإحداثيات حقيقية: شبكة خطوط طول/عرض مرقّمة، لا ساحل مرسوم
// تخميناً. النقطة الممتلئة تعيين راجح (ثقة ≥ 50٪)، والمفرّغة تعيين أضعف.
function chapterSvgMap(entries, places) {
  const located = entries.filter(e => places[e[0]][2] !== null);
  if (!located.length) return "";
  let minLa = 90, maxLa = -90, minLo = 180, maxLo = -180;
  for (const e of located) {
    const p = places[e[0]];
    minLa = Math.min(minLa, p[2]); maxLa = Math.max(maxLa, p[2]);
    minLo = Math.min(minLo, p[3]); maxLo = Math.max(maxLo, p[3]);
  }
  const padLa = Math.max(0.6, (maxLa - minLa) * 0.18);
  const padLo = Math.max(0.6, (maxLo - minLo) * 0.18);
  minLa -= padLa; maxLa += padLa; minLo -= padLo; maxLo += padLo;
  const midLa = (minLa + maxLa) / 2;
  const spanX = (maxLo - minLo) * Math.cos(midLa * Math.PI / 180);
  const spanY = maxLa - minLa;
  const W = 100, H = Math.max(42, Math.min(110, W * spanY / Math.max(0.1, spanX)));
  const X = lon => 4 + (lon - minLo) / (maxLo - minLo) * (W - 8);
  const Y = lat => 4 + (maxLa - lat) / (maxLa - minLa) * (H - 8);
  // خطوط الشبكة كل درجة أو أكثر بحسب المدى
  const step = Math.max(1, Math.round(Math.max(maxLo - minLo, maxLa - minLa) / 6));
  let grid = "";
  for (let lon = Math.ceil(minLo / step) * step; lon <= maxLo; lon += step)
    grid += `<line x1="${X(lon).toFixed(1)}" y1="0" x2="${X(lon).toFixed(1)}" y2="${H}" stroke="#2c4a6b" stroke-width="0.25"/>` +
      `<text x="${X(lon).toFixed(1)}" y="${H - 1}" fill="#7fa8cc" font-size="2.6" text-anchor="middle">${lon}°</text>`;
  for (let lat = Math.ceil(minLa / step) * step; lat <= maxLa; lat += step)
    grid += `<line x1="0" y1="${Y(lat).toFixed(1)}" x2="${W}" y2="${Y(lat).toFixed(1)}" stroke="#2c4a6b" stroke-width="0.25"/>` +
      `<text x="1" y="${(Y(lat) - 0.8).toFixed(1)}" fill="#7fa8cc" font-size="2.6">${lat}°</text>`;
  // التسميات لأبرز الأماكن فقط حتى لا تزدحم الخريطة؛ الكل في القائمة أسفلها
  const labelled = new Set(located.slice()
    .sort((a, b) => (places[b[0]][4] + b[1].length * 60) - (places[a[0]][4] + a[1].length * 60))
    .slice(0, 14).map(e => e[0]));
  const pts = located.map(e => {
    const p = places[e[0]], x = X(p[3]), y = Y(p[2]), strong = p[4] >= 500;
    const label = labelled.has(e[0])
      ? `<text x="${x.toFixed(1)}" y="${(y - 2.4).toFixed(1)}" fill="#f3e9d7" font-size="3.2" font-weight="700" text-anchor="middle" style="paint-order:stroke" stroke="#14263f" stroke-width="0.7">${esc(chapterPlaceName(p))}</text>` : "";
    return `<g><title>${esc(chapterPlaceName(p))} (${esc(p[0])}) — ${p[2]}, ${p[3]} — ثقة التعيين ${Math.round(p[4] / 10)}٪</title>` +
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${strong ? 1.6 : 1.9}" ` +
      (strong ? `fill="#e0a83c" stroke="#14263f" stroke-width="0.4"`
              : `fill="none" stroke="#e0a83c" stroke-width="0.55" stroke-dasharray="1 0.8"`) +
      `/>${label}</g>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;background:linear-gradient(160deg,#14263f,#0e1a2c);border:1px solid var(--line);border-radius:14px" role="img" aria-label="خريطة أماكن الإصحاح بإحداثيات حقيقية">` +
    `${grid}${pts}` +
    `<g transform="translate(${W - 5},7)"><path d="M0,-4 L1.6,2 L0,0.8 L-1.6,2 Z" fill="#e0a83c"/><text x="0" y="6" fill="#f3e9d7" font-size="3" text-anchor="middle">شمال</text></g></svg>` +
    `<p class="mut">خريطة إحداثيات حقيقية (خطوط الطول/العرض مرقّمة) لأماكن وردت في هذا الإصحاح. ` +
    `النقطة الذهبية الممتلئة: تعيين راجح عند الباحثين (ثقة 50٪ فأكثر)؛ والمفرّغة المتقطعة: تعيين أضعف أو خلافـي — راجع نسبة الثقة بجانب كل مكان. ` +
    `المصدر: OpenBible.info Bible Geocoding Data (CC BY 4.0).</p>`;
}

// بطاقة بصرية مولّدة محلياً (SVG كحلي/ذهبي) للإصحاحات بلا صورة كومنز مناسبة.
function chapterGeneratedCard(bookName, ch, verseText, verseRef) {
  const words = String(verseText || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > 34 && line) { lines.push(line); line = w; }
    else line = (line + " " + w).trim();
    if (lines.length === 5) break;
  }
  if (line && lines.length < 6) lines.push(line);
  const shown = lines.slice(0, 6);
  const tspans = shown.map((l, i) =>
    `<tspan x="320" dy="${i === 0 ? 0 : 34}">${esc(l)}</tspan>`).join("");
  return `<svg viewBox="0 0 640 400" style="width:100%;border:1px solid #e0a83c;border-radius:14px" role="img" aria-label="بطاقة مولّدة لإصحاح ${esc(bookName)} ${ch}">` +
    `<defs><linearGradient id="chbg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#1b3355"/><stop offset="1" stop-color="#0c1828"/></linearGradient></defs>` +
    `<rect width="640" height="400" fill="url(#chbg)"/>` +
    `<rect x="18" y="18" width="604" height="364" fill="none" stroke="#e0a83c" stroke-width="2" rx="16"/>` +
    `<rect x="28" y="28" width="584" height="344" fill="none" stroke="#e0a83c" stroke-width="0.8" opacity="0.55" rx="12"/>` +
    `<path d="M320 52 l7 14 15 2 -11 10 3 15 -14 -8 -14 8 3 -15 -11 -10 15 -2 Z" fill="#e0a83c"/>` +
    `<text x="320" y="128" fill="#f3e9d7" font-size="40" font-weight="800" text-anchor="middle">${esc(bookName)} ${ch}</text>` +
    `<line x1="220" y1="148" x2="420" y2="148" stroke="#e0a83c" stroke-width="1.6"/>` +
    `<text x="320" y="196" fill="#cfe3f7" font-size="23" text-anchor="middle" style="line-height:1.7">${tspans}</text>` +
    `<text x="320" y="${196 + shown.length * 34 + 14}" fill="#e0a83c" font-size="19" font-weight="700" text-anchor="middle">(${esc(verseRef)} — فاندايك)</text>` +
    `<text x="320" y="366" fill="#8fa9c4" font-size="14" text-anchor="middle">بطاقة مولّدة محلياً — ليست صورة</text></svg>`;
}

// بطاقة الإصحاح الكاملة: صورة/بطاقة + آية مفتاحية + خريطة + قائمة أماكن.
// تُستعمل في صفحة الإصحاحات وداخل دراسة المقطع.
async function chapterCardHtml(code, ch) {
  await loadBooks();
  const book = chapterBook(code);
  const name = book ? shortName(book) : code;
  const [placesData, imagesData, bible] = await Promise.all([
    loadChapterPlaces(), loadChapterImages(), chapterBible(code)]);
  const key = code + "." + ch;
  const entries = placesData.chapters[key] || [];
  const places = placesData.places;
  const image = imagesData.images[key] || null;
  const keyInfo = imagesData.key[key] || [1, 0];
  const keyVerse = keyInfo[0];
  const verseText = ((bible[ch - 1] || [])[keyVerse - 1]) || "";
  const verseRef = `${name} ${ch}: ${keyVerse}`;

  let visual;
  if (image) {
    const [src, credit, license, href, placeEn, placeAr, desc] = image;
    visual = `<img src="${esc(src)}" alt="${esc(desc || placeEn)}" loading="lazy" ` +
      `style="width:100%;border-radius:14px;border:1px solid var(--line)">` +
      `<p class="mut">صورة مكان ورد في هذا الإصحاح: <b class="gold">${esc(placeAr || placeEn)}</b>` +
      `${placeAr ? ` (${esc(placeEn)})` : ""} — لا تدّعي الصورة أنها تُظهر أحداث الإصحاح. ` +
      `المصوّر: ${esc(credit)} — الترخيص: ${esc(license)} — ` +
      `<a href="${esc(href)}" target="_blank" rel="noopener" style="color:var(--blue)">صفحة الصورة في ويكيميديا كومنز</a></p>`;
  } else {
    visual = chapterGeneratedCard(name, ch, verseText, verseRef) +
      `<p class="mut">لا صورة حرة مناسبة من ويكيميديا كومنز لهذا الإصحاح في بياناتنا، فهذه بطاقة بصرية مولّدة محلياً تحمل مرجع الإصحاح وآيته المفتاحية — ليست صورة حقيقية.</p>`;
  }

  const located = entries.filter(e => places[e[0]][2] !== null);
  const unlocated = entries.filter(e => places[e[0]][2] === null);
  const placeRow = e => {
    const p = places[e[0]];
    const typeAr = CHAPTER_TYPE_AR[p[5]] || p[5] || "";
    return `<div style="padding:7px 0;border-bottom:1px solid var(--line)">` +
      `<b class="gold">📍 ${esc(chapterPlaceName(p))}</b>` +
      `${p[1] ? ` <span class="mut">(${esc(p[0])})</span>` : ""}` +
      `${typeAr ? ` <span class="badge">${esc(typeAr)}</span>` : ""}` +
      ` <span class="mut">آية ${e[1].join("، ")}</span>` +
      (p[2] !== null
        ? ` <span class="badge conf">ثقة التعيين ${Math.round(p[4] / 10)}٪</span>` +
          ` <span class="mut" dir="ltr">${p[2]}, ${p[3]}</span>`
        : ` <span class="badge">موضعه غير محسوم</span>`) +
      `</div>`;
  };

  let placesHtml;
  if (!entries.length) {
    placesHtml = `<p>لا يذكر هذا الإصحاح مكاناً جغرافياً محدداً في بيانات OpenBible.info ` +
      `(مثل ${chapterCounts.totalChapters - chapterCounts.chaptersWithPlaces} إصحاحاً من ${chapterCounts.totalChapters})، ` +
      `فلا خريطة له — وهذا صادق مع النص لا نقص في العرض.</p>`;
  } else {
    placesHtml = chapterSvgMap(entries, places) +
      `<h3>أماكن الإصحاح (${entries.length})</h3>` +
      located.map(placeRow).join("") +
      (unlocated.length
        ? `<h3>أماكن مذكورة وموضعها غير محسوم (${unlocated.length})</h3>` +
          unlocated.map(placeRow).join("") : "");
  }

  return `<div class="card"><h2>🗺️ ${esc(name)} ${ch} — خريطة الإصحاح وصورته</h2>` +
    `${visual}` +
    `<p class="verse">«${esc(verseText)}»</p>` +
    `<p class="mut">الآية المفتاحية (${esc(verseRef)} — فاندايك): اختيرت لأنها الأكثر شواهد متقاطعة في الإصحاح ` +
    `(${keyInfo[1]} صوتاً في بيانات OpenBible.info، CC BY 4.0) — معيار معلن لا حكم تحريري.</p>` +
    `${placesHtml}</div>`;
}

// صفحة اختيار سفر/إصحاح تعرض خريطة الإصحاح وأماكنه وصورته/بطاقته.
async function renderChapter(app) {
  await loadBooks();
  const sel = state.chapterSel ||
    (state.passage ? { code: state.passage.code, ch: state.passage.ch }
                   : { code: "ACT", ch: 13 });
  state.chapterSel = sel;
  const bookOpts = books.map(b =>
    `<option value="${b.code}"${b.code === sel.code ? " selected" : ""}>${esc(shortName(b))}</option>`).join("");
  app.innerHTML = `<button class="back" id="back">→ رجوع</button>` +
    `<h1>خرائط الإصحاحات وصورها</h1>${mainNav("study")}` +
    `<p class="mut">${chapterCounts.chaptersWithLocatedPlaces} إصحاحاً من ${chapterCounts.totalChapters} له أماكن محددة على خريطة بإحداثيات حقيقية، ` +
    `و${chapterCounts.commonsPhotoChapters} إصحاحاً له صورة حرة موثقة من ويكيميديا كومنز، ` +
    `والبقية (${chapterCounts.generatedCardChapters}) بطاقة بصرية مولّدة محلياً مكتوب عليها أنها ليست صورة.</p>` +
    `<div class="card"><div class="row">` +
    `<div><label>السفر</label><select id="chBook">${bookOpts}</select></div>` +
    `<div><label>الإصحاح</label><select id="chNum"></select></div></div>` +
    `<div style="margin-top:10px"><button class="primary" id="chShow">اعرض خريطة الإصحاح وصورته</button>` +
    `<button id="chPrev">الإصحاح السابق</button>` +
    `<button id="chNext">الإصحاح التالي</button></div>` +
    `<p class="mut">يفتح الإصحاح في شاشة مستقلة مع زر رجوع.</p></div>` +
    `<div class="card"><h2>المصادر والحدود</h2>` +
    `<p>الأماكن وإحداثياتها ودرجات ثقة تعيينها من OpenBible.info Bible Geocoding Data ` +
    `(CC BY 4.0)، مع استبعاد الإحداثيات المأخوذة من OpenStreetMap. التعيين الأرجح واحد لكل مكان، ` +
    `ونسبة الثقة معروضة بجانبه؛ الأماكن الخلافية تظهر بنقطة مفرّغة. ترقيم الآيات في البيانات ` +
    `قد يختلف عن فاندايك بآية في إصحاحات قليلة (كعناوين المزامير). الأسماء العربية مكتوبة يدوياً ` +
    `لأشهر ${chapterCounts.placesArabicNamed} مكاناً، وبقية الأماكن باسمها الإنجليزي كما في المصدر.</p>` +
    `<p>الصور من ويكيميديا كومنز بتراخيص حرة (CC BY / CC BY-SA / ملك عام)، ولكل صورة مصوّرها ` +
    `وترخيصها ورابط صفحتها، وهي صورة مكان ورد في الإصحاح لا تصوير لأحداثه. ` +
    `لا صور مولّدة بالذكاء الاصطناعي هنا إطلاقاً.</p></div>`;
  $("#back").onclick = () => { state.view = "study"; render(); };
  wireNav();
  const bookSel = $("#chBook"), chSel = $("#chNum");
  const fillChapters = () => {
    const b = chapterBook(bookSel.value);
    chSel.innerHTML = Array.from({ length: b.chapters }, (_, i) =>
      `<option value="${i + 1}"${i + 1 === sel.ch ? " selected" : ""}>${i + 1}</option>`).join("");
  };
  const show = async () => {
    state.chapterSel = { code: bookSel.value, ch: +chSel.value };
    const code = bookSel.value, ch = +chSel.value;
    const html = await chapterCardHtml(code, ch);
    if (typeof openScreen === "function") {
      await openScreen("خريطة الإصحاح وصورته",
        html + `<div class="card"><button id="chPrev2">الإصحاح السابق</button>
        <button id="chNext2">الإصحاح التالي</button></div>`,
        root => {
          const go = d => {
            const b = chapterBook(code);
            let nch = ch + d, ncode = code;
            if (nch < 1 || nch > b.chapters) {
              const i = books.findIndex(x => x.code === code) + d;
              if (i < 0 || i >= books.length) return;
              ncode = books[i].code; nch = d > 0 ? 1 : books[i].chapters;
            }
            bookSel.value = ncode; sel.ch = nch; fillChapters(); chSel.value = String(nch); show();
          };
          const pv = root.querySelector("#chPrev2"), nx = root.querySelector("#chNext2");
          if (pv) pv.onclick = () => go(-1);
          if (nx) nx.onclick = () => go(1);
        }, {key: "chapter:" + code + "." + ch});
    }
  };
  bookSel.value = sel.code;
  fillChapters();
  chSel.value = String(sel.ch);
  bookSel.onchange = () => { sel.ch = 1; fillChapters(); chSel.value = "1"; state.chapterSel={code:bookSel.value,ch:1}; };
  chSel.onchange = () => { state.chapterSel={code:bookSel.value,ch:+chSel.value}; };
  const step = d => {
    const b = chapterBook(bookSel.value);
    let ch = +chSel.value + d, code = bookSel.value;
    if (ch < 1 || ch > b.chapters) {
      const i = books.findIndex(x => x.code === code) + d;
      if (i < 0 || i >= books.length) return;
      code = books[i].code;
      ch = d > 0 ? 1 : books[i].chapters;
      bookSel.value = code;
    }
    sel.ch = ch; fillChapters(); chSel.value = String(ch);
    state.chapterSel = { code: bookSel.value, ch };
  };
  $("#chPrev").onclick = () => step(-1);
  $("#chNext").onclick = () => step(1);
  $("#chShow").onclick = show;
}
