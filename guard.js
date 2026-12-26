/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan
   المحتوى الأصلي (التصميم والبناء والخلفيات والملخصات والبنك) محمي،
   ولا يجوز نسخه أو إعادة نشره أو بيعه دون إذن. التفاصيل في LICENSE.txt */
(function(){
"use strict";
var ORIGINAL_URL="https://jaberjubran58-ux.github.io/sermon-assistant/";
var ALLOWED_HOSTS=["jaberjubran58-ux.github.io","localhost","127.0.0.1",""];
function srsDomainAllowed(hostname,protocol){
  if(protocol==="file:")return true;
  return ALLOWED_HOSTS.indexOf(String(hostname||"").toLowerCase())!==-1;
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={srsDomainAllowed:srsDomainAllowed,ORIGINAL_URL:ORIGINAL_URL,ALLOWED_HOSTS:ALLOWED_HOSTS};
  return;
}
window.__SRS_GUARD__={allowed:srsDomainAllowed(location.hostname,location.protocol),original:ORIGINAL_URL};
if(!window.__SRS_GUARD__.allowed){
  document.title="نسخة غير مصرح بها — مساعد بناء العظات";
  document.body.innerHTML=
   '<div dir="rtl" lang="ar" style="max-width:640px;margin:12vh auto;padding:28px 22px;'+
   'font-family:system-ui,Tahoma,Arial,sans-serif;text-align:center;line-height:1.9;color:#f3e9d7">'+
   '<img src="logo.png" alt="" style="width:130px;height:130px;object-fit:contain" onerror="this.remove()">'+
   '<h1 style="color:#e0a83c;font-size:26px">هذه نسخة غير مصرح بها</h1>'+
   '<p>«مساعد بناء العظات» تطبيق خدمة مجاني، لكن محتواه الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن. '+
   'النسخة الأصلية المجانية متاحة دائماً على رابطها الرسمي:</p>'+
   '<p><a href="'+ORIGINAL_URL+'" style="color:#e0a83c;font-weight:700;direction:ltr;display:inline-block">'+ORIGINAL_URL+'</a></p>'+
   '<p style="color:#c9b48f">Gado · S.R.S · فكرة Samuel Samaan</p></div>';
  throw new Error("SRS: unauthorized domain");
}
/* منع النسخ السهل جزئياً: قائمة الزر الأيمن واختصارات عرض المصدر،
   دون المساس بالنسخ المشروع من أزرار النسخ داخل التطبيق. */
function polite(){
  var t=document.querySelector(".toast");
  if(t){t.textContent="النسخ متاح من أزرار النسخ داخل التطبيق 🌹";
    t.style.display="block";clearTimeout(polite._h);
    polite._h=setTimeout(function(){t.style.display="none";},2600);}
}
document.addEventListener("contextmenu",function(e){
  if(e.target.closest&&e.target.closest("input,textarea"))return;
  e.preventDefault();polite();
});
document.addEventListener("keydown",function(e){
  var k=String(e.key||"").toLowerCase();
  var blocked=e.key==="F12"||
    ((e.ctrlKey||e.metaKey)&&k==="u")||
    ((e.ctrlKey||e.metaKey)&&e.shiftKey&&(k==="i"||k==="j"||k==="c"));
  if(blocked){e.preventDefault();polite();}
});
})();
