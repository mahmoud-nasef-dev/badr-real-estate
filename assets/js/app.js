(function(){
'use strict';
var MODE = document.body.getAttribute('data-mode') || 'spa';
var FILES = {home:'index.html',properties:'properties.html',property:'property.html',sell:'sell.html',
management:'management.html',finishing:'finishing.html',about:'about.html',contact:'contact.html'};
var TITLES = {home:'شركة البدر للاستثمار العقاري والتشطيبات — طنطا | منذ 1998',
properties:'العقارات المتاحة | شركة البدر — طنطا',
sell:'اعرض عقارك معنا | شركة البدر — طنطا',
management:'إدارة الأملاك | شركة البدر — طنطا',
finishing:'التشطيبات والأعمال الهندسية | شركة البدر — طنطا',
about:'من نحن منذ 1998 | شركة البدر — طنطا',
contact:'تواصل معنا | شركة البدر — طنطا'};
var NAV = [['home','الرئيسية'],['properties','العقارات'],['management','إدارة الأملاك'],
['finishing','التشطيبات'],['about','من نحن'],['contact','تواصل معنا']];
function link(page, ref){
if(MODE === 'pages') return ref ? 'property-' + ref + '.html' : FILES[page];
return '#/' + (page === 'home' ? '' : page) + (ref ? '/' + ref : '');
}
function fmt(n){ return n.toLocaleString('en-US'); }
function wa(text){ return 'https://wa.me/' + BADR.wa + '?text=' + encodeURIComponent(text); }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function fbIcon(sz){ return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z"/></svg>'; }
function ttIcon(sz){ return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.2 1.8 3.6 4.1 3.8v3c-1.6 0-3-.5-4.1-1.3v6.3c0 3.5-2.4 5.7-5.6 5.7A5.4 5.4 0 0 1 5.5 15c0-3.1 2.6-5.5 5.9-5.3v3.1c-1.5-.3-2.8.7-2.8 2.2 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-1 2.4-2.7V3h3.3z"/></svg>'; }
function waIcon(sz){ return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>'; }
function pinIcon(sz){ return '<svg class="pin-ic" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>'; }
function small640(src){ return src.replace(/\.webp$/,'-640.webp'); }
function thumb320(src){ return src.replace(/\.webp$/,'-320.webp'); }
function orn(){ return '<div class="orn"><i></i><b></b><i></i></div>'; }
function secHead(k, h, p){
return '<div class="sec-head rv"><span class="k">' + k + '</span><h2>' + h + '</h2>' +
(p ? '<p>' + p + '</p>' : '') + orn() + '</div>';
}
function priceHTML(p){
if(p.price && p.rent) return '<div class="price num">' + fmt(p.price) + ' <small>ج.م / شهريًا</small></div>';
if(p.price) return '<div class="price num">' + fmt(p.price) + ' <small>ج.م</small></div>';
return '<div class="price ask">السعر عند التواصل</div>';
}
function locOf(p){ return p.area === 'طنطا' ? 'طنطا' : p.area + ' — طنطا'; }
function propWa(p){
return wa('السلام عليكم، أستفسر عن العقار رقم ' + p.ref + ' — ' + p.title +
' (' + p.size + ' م²، ' + locOf(p) + '). ما السعر وتفاصيل المعاينة؟');
}
function geoOf(p){ return AREA_GEO[p.area] || AREA_GEO['طنطا']; }
function distKm(a, b){
var R = 6371, rad = Math.PI / 180;
var h = Math.pow(Math.sin((b.lat - a.lat) * rad / 2), 2) +
Math.cos(a.lat * rad) * Math.cos(b.lat * rad) *
Math.pow(Math.sin((b.lng - a.lng) * rad / 2), 2);
return 2 * R * Math.asin(Math.sqrt(h));
}
function distLabel(km){
if(km < 1) return '≈ ' + Math.round(km * 1000 / 50) * 50 + ' م';
return '≈ ' + km.toFixed(1) + ' كم';
}
var CAT_ICON = {
'تعليم':'<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
'صحة':'<path d="M12 5v14M5 12h14"/>',
'تسوق':'<path d="M5 8h14l-1.2 11H6.2z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
'مواصلات':'<rect x="5" y="4" width="14" height="12" rx="2.5"/><path d="M5 11h14M8.5 20l2-4M15.5 20l-2-4"/>',
'معالم':'<path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>'
};
function nearbyHTML(p){
var g = geoOf(p);
var list = NEARBY_PLACES.map(function(pl){
return {name:pl.name, cat:pl.cat, d:distKm(g, pl)};
}).sort(function(a, b){ return a.d - b.d; }).slice(0, 6);
return '<ul class="nearby">' + list.map(function(pl){
return '<li><span class="nb-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
(CAT_ICON[pl.cat] || CAT_ICON['معالم']) + '</svg></span>' +
'<span class="nb-name">' + pl.name + '<small>' + pl.cat + '</small></span>' +
'<span class="nb-dist num">' + distLabel(pl.d) + '</span></li>';
}).join('') + '</ul>' +
'<p class="nb-note">مسافات تقريبية من قلب منطقة ' + p.area + '.</p>';
}
function mapHTML(p){
var g = geoOf(p);
var q = encodeURIComponent((p.area === 'طنطا' ? 'طنطا' : p.area + ' طنطا') + ' الغربية');
return '<figure class="map-card">' +
'<img class="lz" data-src="assets/images/maps/' + g.map + '-640.webp" data-srcset="assets/images/maps/' + g.map + '-640.webp 640w, assets/images/maps/' + g.map + '.webp 1000w" sizes="(max-width:980px) 320px, 760px" width="1000" height="578" loading="lazy" fetchpriority="low" decoding="async" ' +
'alt="خريطة منطقة ' + esc(p.area) + ' في طنطا وموقع العقار التقريبي">' +
'<span class="map-pin" aria-hidden="true"></span>' +
'<figcaption><span class="loc-line">' + pinIcon(16) + locOf(p) + ' — موقع تقريبي للمنطقة</span>' +
'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '">افتح في خرائط جوجل ←</a></figcaption>' +
'</figure>' +
'<p class="map-attr"><a href="https://www.facebook.com/maps/attribution_terms" target="_blank" rel="noopener">© OpenStreetMap contributors, Map Data Legal Notices</a></p>';
}
function agentHTML(p){
var msg = p ? 'السلام عليكم مهندس حسني، أستفسر عن العقار رقم ' + p.ref + ' — ' + p.title
: 'السلام عليكم مهندس حسني، أود الاستفسار عن عقار في طنطا';
return '<div class="agent-card">' +
'<div class="agent-top"><img src="' + IMG.hosnyFace + '" alt="المهندس حسني بدر" width="192" height="192" loading="lazy" decoding="async">' +
'<div><span class="agent-k">مستشارك العقاري</span><h3>' + BADR.agent.name + '</h3>' +
'<p>' + BADR.agent.role + '</p></div></div>' +
'<p class="agent-note">' + BADR.agent.note + '</p>' +
'<div class="agent-acts">' +
'<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(msg) + '">' + waIcon(19) + ' واتساب</a>' +
'<a class="btn btn-line" href="tel:+201224509960">اتصال</a>' +
'<a class="agent-fb" target="_blank" rel="noopener" aria-label="صفحة شركة البدر على فيسبوك" title="فيسبوك" href="' + BADR.facebook + '">' + fbIcon(19) + '</a>' +
'<a class="agent-tt" target="_blank" rel="noopener" aria-label="حساب شركة البدر على تيك توك" title="تيك توك" href="' + BADR.tiktok + '">' + ttIcon(18) + '</a>' +
'</div><p class="agent-phones num" dir="ltr">0122 450 9960 · 0106 035 6461</p></div>';
}
function cardHTML(p){
var specs = '<span>المساحة <b class="num">' + p.size + ' م²</b></span>' +
'<span>الدور <b>' + (p.floor || 'عند المعاينة') + '</b></span>' +
'<span>التشطيب <b>' + (p.finish || 'عند المعاينة') + '</b></span>' +
'<span>النوع <b>' + p.type + '</b></span>';
return '<article class="card">' +
'<a class="ph" href="' + link('property', p.ref) + '" aria-label="' + esc(p.title) + '">' +
'<img class="lz" data-src="' + small640(p.img) + '" data-srcset="' + small640(p.img) + ' 560w, ' + p.img + ' 1000w" sizes="(max-width:600px) 280px, (max-width:980px) 46vw, 400px" width="800" height="580" alt="' + esc(p.title) + '" loading="lazy" fetchpriority="low" decoding="async">' +
'<span class="badge' + (p.deal === 'rent' ? ' rent' : '') + '">' + (p.deal === 'rent' ? 'للإيجار' : 'للبيع') + '</span>' +
(p.isNew ? '<span class="new">جديد · ' + p.date + '</span>' : '') +
'<span class="ref">' + p.ref + '</span>' +
'<span class="ph-count"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>' + p.gal.length + ' صور</span>' +
'</a>' +
'<div class="bd"><h3><a href="' + link('property', p.ref) + '">' + p.title + '</a></h3>' +
'<p class="loc loc-line">' + pinIcon(16) + locOf(p) + '</p>' +
'<div class="specs">' + specs + '</div>' + priceHTML(p) +
'<div class="acts"><a class="btn btn-line" href="' + link('property', p.ref) + '">التفاصيل والصور</a>' +
'<a class="btn btn-wa" target="_blank" rel="noopener" href="' + propWa(p) + '">واتساب</a></div>' +
'</div></article>';
}
function areaOptions(selected, extra){
var h = '';
BADR.areas.forEach(function(a){
h += '<option' + (a === selected ? ' selected' : '') + '>' + a + '</option>';
});
if(extra) h += '<option' + (extra === selected ? ' selected' : '') + '>' + extra + '</option>';
return h;
}
function ctaBand(title, text){
return '<section class="tight"><div class="wrap"><div class="cta rv">' +
'<img class="bg lz" data-src="assets/images/hero-800.webp" alt="" loading="lazy" fetchpriority="low" decoding="async"><div class="in">' +
'<img src="' + IMG.logo + '" alt="شعار شركة البدر للاستثمار العقاري والتشطيبات" width="256" height="256" decoding="async">' +
'<h2>' + title + '</h2><p>' + text + '</p>' +
'<div class="row"><a class="btn btn-wa" target="_blank" rel="noopener" href="' +
wa('السلام عليكم، أود الاستفسار عن عقار في طنطا') + '">كلّمنا واتساب</a>' +
'<a class="btn btn-line" href="tel:+201224509960">اتصل: <span class="num" dir="ltr">0122 450 9960</span></a></div>' +
'</div></div></div></section>';
}
function calcHTML(){
return '<div class="calc rv"><div>' +
'<div class="row"><label>سعر الوحدة <b class="num" id="cPriceLbl">1,500,000 ج.م</b></label>' +
'<input type="range" id="cPrice" min="500000" max="8000000" step="50000" value="1500000"></div>' +
'<div class="row"><label>نسبة المقدم <b class="num" id="cDownLbl">30%</b></label>' +
'<input type="range" id="cDown" min="10" max="80" step="5" value="30"></div>' +
'<div class="row"><label>مدة التقسيط <b class="num" id="cYearsLbl">3 سنوات</b></label>' +
'<input type="range" id="cYears" min="1" max="10" step="1" value="3"></div>' +
'<p style="color:var(--dim);font-size:.9rem">حساب تقديري بدون فوائد.</p></div>' +
'<div class="calc-out"><span>القسط الشهري التقريبي</span><div class="big num" id="cMonthly">—</div><span>جنيه شهريًا</span><hr>' +
'<div class="mini"><span>المقدم</span><b class="num" id="cDownVal">—</b></div>' +
'<div class="mini"><span>المتبقي على أقساط</span><b class="num" id="cRest">—</b></div>' +
'<div class="mini"><span>عدد الأقساط</span><b class="num" id="cMonths">—</b></div></div></div>';
}
function founderSection(){
return '<section class="founder-sec"><div class="wrap founder-solo">' +
'<button class="founder-ph rv" type="button" data-founder aria-haspopup="dialog" ' +
'aria-label="المهندس حسني بدر — اضغط لتعرف قصته">' +
'<img class="lz" data-src="assets/images/hosny-badr-640.webp" sizes="(max-width:600px) 88vw, 380px" alt="المهندس حسني بدر، صاحب شركة البدر ورئيس مجلس الإدارة" loading="lazy" fetchpriority="low" decoding="async">' +
'<span class="founder-badge">منذ&nbsp;<b class="num" dir="ltr">1998</b></span>' +
'<span class="founder-cap"><b>المهندس حسني بدر</b><small>صاحب الشركة ورئيس مجلس الإدارة</small></span>' +
'<span class="founder-hint">اضغط على الصورة لتعرف قصته ←</span></button>' +
'</div></section>';
}
function tipsSection(){
var tips = [
['الذهب ولا العقار؟',
'«الذهب لحفظ قيمة الفلوس… أما العقار فعلى حسب نوعه ممكن يحقق لك دخل. متختارش الاستثمار لمجرد إن الناس كلها بتعمله، اختار اللي يناسب ميزانيتك»',
'https://www.tiktok.com/@user547870577039/video/7715074713541774610'],
['المنطقة قبل المنزل',
'«اشتري أسوأ منزل في أحسن منطقة… لأن أسوأ منزل ممكن تجدّده، أما المنطقة فمستحيل تغيّرها»',
'https://www.tiktok.com/@user547870577039/video/7709243712425037064'],
['شطّب صح… تعيش مرتاح',
'«أغلى خامة مش شرط تكون أنسب خامة لشقتك. المهم تختار خامة مناسبة للاستخدام وسعرها داخل ميزانيتك، وما تخليش الشكل لوحده يقرر»',
'https://www.tiktok.com/@user547870577039/video/7702937072490925319']
];
return '<section class="alt"><div class="wrap">' +
secHead('من كلام المهندس حسني', 'نصائح قبل ما تشتري شقة', 'من فيديوهاته على تيك توك وفيسبوك.') +
'<div class="tips">' + tips.map(function(t){
return '<a class="tip rv" target="_blank" rel="noopener" href="' + t[2] + '">' +
'<span class="tip-ic">' + ttIcon(20) + '</span><h3>' + t[0] + '</h3><p>' + t[1] + '</p>' +
'<span class="go">شاهد الفيديو ←</span></a>';
}).join('') + '</div></div></section>';
}
function founderModalHTML(){
return '<div class="fmodal" id="founderModal" role="dialog" aria-modal="true" ' +
'aria-label="المهندس حسني بدر — صاحب شركة البدر" hidden>' +
'<div class="fmodal-card">' +
'<button class="fmodal-x" id="founderClose" aria-label="إغلاق">✕</button>' +
'<div class="fmodal-ph"><img src="assets/images/hosny-badr-2-640.webp" alt="المهندس حسني بدر" loading="lazy" fetchpriority="low" decoding="async">' +
'<span class="founder-badge">منذ&nbsp;<b class="num" dir="ltr">1998</b></span></div>' +
'<div class="fmodal-tx"><span class="k">صاحب الشركة ورئيس مجلس الإدارة</span>' +
'<h2>المهندس حسني بدر</h2>' +
'<p>أسّس شركة البدر للاستثمار العقاري والتشطيبات في طنطا سنة 1998، وما زال يقودها بنفسه ' +
'من مقرها بتقاطع شارع بطرس مع ثروت، أعلى كافيه أبو سلامة. اسمه عند أهالي طنطا مرتبط ' +
'بالصدق والمصداقية، وهو وجه الشركة في فيديوهاتها: يشرح بنفسه أهم النصائح قبل شراء شقة، ' +
'ويعرض أحدث العقارات أولًا بأول.</p>' +
'<p>تحت قيادته تقدّم الشركة حلولًا عقارية متكاملة في مكان واحد: بيع وشراء وتأجير الوحدات ' +
'السكنية والتجارية والأراضي، وإدارة الأملاك للملاك والمغتربين — متابعة عقود وتحصيل إيجار ' +
'وصيانة — وتشطيبات وأعمالًا هندسية حتى ألترا سوبر لوكس، في مناطق طنطا من الاستاد وشارع ' +
'البحر والجلاء إلى حسن رضوان وبطرس وسعيد والكورنيش.</p>' +
'<blockquote class="founder-quote">«شطّب صح… تعيش مرتاح»</blockquote>' +
'<div class="fmodal-facts">' +
'<div><b class="num">1998</b><span>سنة التأسيس</span></div>' +
'<div><b class="num">28,901</b><span>متابع على فيسبوك</span></div>' +
'<div><b>طنطا</b><span>بطرس مع ثروت</span></div></div>' +
'<div class="founder-acts">' +
'<a class="btn btn-wa" target="_blank" rel="noopener" href="' +
wa('السلام عليكم مهندس حسني، أود الاستفسار عن عقار في طنطا') + '">' + waIcon(18) + ' واتساب</a>' +
'<a class="btn btn-line" href="tel:+201224509960">اتصال</a>' +
'<a class="agent-fb" target="_blank" rel="noopener" aria-label="فيسبوك" title="فيسبوك" href="' + BADR.facebook + '">' + fbIcon(19) + '</a>' +
'<a class="agent-tt" target="_blank" rel="noopener" aria-label="تيك توك" title="تيك توك" href="' + BADR.tiktok + '">' + ttIcon(18) + '</a>' +
'</div></div></div></div>';
}
function openFounder(){
var m = document.getElementById('founderModal'); if(!m) return;
m.hidden = false;
requestAnimationFrame(function(){ m.classList.add('open'); });
document.body.style.overflow = 'hidden';
var x = document.getElementById('founderClose'); if(x) x.focus();
}
function closeFounder(){
var m = document.getElementById('founderModal'); if(!m || m.hidden) return;
m.classList.remove('open'); m.hidden = true;
document.body.style.overflow = '';
}
function headerHTML(current){
var nav = NAV.map(function(n){
return '<a href="' + link(n[0]) + '"' + (n[0] === current ? ' class="on"' : '') + '>' + n[1] + '</a>';
}).join('');
var mnav = NAV.concat([['sell','اعرض عقارك معنا']]).map(function(n){
return '<a href="' + link(n[0]) + '"' + (n[0] === current ? ' class="on"' : '') + '>' + n[1] + '</a>';
}).join('');
return '<header id="hdr"><div class="wrap"><div class="hbar">' +
'<a class="logo" href="' + link('home') + '" aria-label="شركة البدر — الرئيسية">' +
'<img src="' + IMG.logo + '" alt="شعار شركة البدر للاستثمار العقاري والتشطيبات" width="256" height="256" decoding="async">' +
'<span class="lt"><b>البدر</b><span>AL-BADR REAL ESTATE</span></span></a>' +
'<nav class="main">' + nav + '</nav>' +
'<a class="btn btn-gold" href="' + link('sell') + '">اعرض عقارك</a>' +
'<button class="burger" id="burger" aria-label="القائمة">☰</button></div>' +
'<nav class="mnav" id="mnav">' + mnav + '</nav></div></header>';
}
function footerHTML(){
var pin = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';
var tel = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
return '<footer><div class="wrap"><div class="foot-grid">' +
'<div class="fbrand">' +
'<a class="flogo" href="' + link('home') + '"><img src="' + IMG.logo + '" alt="شعار شركة البدر" width="256" height="256" loading="lazy" decoding="async">' +
'<span class="lt"><b>شركة البدر</b><span>AL-BADR REAL ESTATE</span></span></a>' +
'<p class="ftag">اسمٌ له تاريخ من الصدق والمصداقية</p>' +
'<div class="fsocial">' +
'<a class="fsoc fsoc-fb" target="_blank" rel="noopener" aria-label="فيسبوك" title="فيسبوك" href="' + BADR.facebook + '">' + fbIcon(17) + '</a>' +
'<a class="fsoc fsoc-wa" target="_blank" rel="noopener" aria-label="واتساب" title="واتساب" href="' + wa('السلام عليكم، أود الاستفسار عن عقار') + '">' + waIcon(17) + '</a>' +
'<a class="fsoc fsoc-tt" target="_blank" rel="noopener" aria-label="تيك توك" title="تيك توك" href="' + BADR.tiktok + '">' + ttIcon(16) + '</a>' +
'<a class="fsoc" href="tel:+201224509960" aria-label="اتصال" title="اتصال">' + tel + '</a>' +
'</div></div>' +
'<nav class="fnav" aria-label="روابط سريعة"><h4>روابط سريعة</h4>' +
'<a href="' + link('home') + '">الرئيسية</a>' +
'<a href="' + link('properties') + '">العقارات</a>' +
'<a href="' + link('sell') + '">اعرض عقارك</a>' +
'<a href="' + link('about') + '">من نحن</a></nav>' +
'<nav class="fnav" aria-label="خدماتنا"><h4>خدماتنا</h4>' +
'<a href="' + link('properties') + '">بيع وإيجار</a>' +
'<a href="' + link('management') + '">إدارة الأملاك</a>' +
'<a href="' + link('finishing') + '">التشطيبات</a>' +
'<a href="' + link('contact') + '">تواصل معنا</a></nav>' +
'<div class="fnav fcontact"><h4>تواصل معنا</h4>' +
'<span class="frow">' + pin + '<span>تقاطع بطرس مع ثروت — طنطا</span></span>' +
'<a class="frow" href="tel:+201224509960">' + tel + '<span class="num" dir="ltr">0122 450 9960</span></a>' +
'<a class="frow" href="tel:+201060356461">' + tel + '<span class="num" dir="ltr">0106 035 6461</span></a>' +
'<a class="frow" href="tel:+20403279698">' + tel + '<span class="num" dir="ltr">040 327 9698</span></a></div>' +
'</div>' +
'<div class="fbar"><span>© <span class="num">2026</span> شركة البدر للاستثمار العقاري والتشطيبات — جميع الحقوق محفوظة</span>' +
'<span class="fbar-sep" aria-hidden="true">·</span><span>طنطا منذ <span class="num">1998</span></span></div>' +
'</div></footer>' +
'<a class="wa-float" target="_blank" rel="noopener" aria-label="تواصل واتساب" href="' +
wa('السلام عليكم، أود الاستفسار عن عقار') + '">' +
'<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg></a>' +
'<div class="toast" id="toast"></div>' + founderModalHTML() +
'<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="معرض الصور">' +
'<div class="lb-stage"><img id="lbImg" alt="">' +
'<button class="lb-x" id="lbClose" aria-label="إغلاق">✕</button>' +
'<button class="gal-nav gal-prev" id="lbPrev" aria-label="الصورة السابقة">›</button>' +
'<button class="gal-nav gal-next" id="lbNext" aria-label="الصورة التالية">‹</button></div>' +
'<div class="lb-bar"><span id="lbCap"></span><span id="lbCount" dir="ltr"></span></div></div>';
}
function pageHero(kicker, title, text, bg){
bg = bg || IMG.hero;
var small = bg.replace(/\.webp$/,'-800.webp');
return '<div class="page-hero"><img class="bg" src="' + small + '" srcset="' + small + ' 800w, ' + bg + ' 1600w" sizes="100vw" alt="" fetchpriority="high" decoding="async">' +
'<div class="wrap"><span class="eyebrow">' + kicker + '</span><h1>' + title + '</h1><p>' + text + '</p></div></div>';
}
function homePage(){
var featured = PROPS.filter(function(p){ return p.featured; }).map(cardHTML).join('');
var chips = BADR.areas.map(function(a){
return '<button class="area-chip" data-area="' + a + '">' + a + '</button>';
}).join('');
return '<div class="hero"><img class="hero-bg" src="assets/images/hero-800.webp" srcset="assets/images/hero-800.webp 800w, ' + IMG.hero + ' 1600w" sizes="100vw" alt="" fetchpriority="high" decoding="async"><div class="wrap hero-in">' +
'<img class="hero-logo" src="' + IMG.logo + '" alt="شعار شركة البدر للاستثمار العقاري والتشطيبات" width="256" height="256" fetchpriority="high" decoding="async">' +
'<span class="eyebrow">شركة البدر للاستثمار العقاري والتشطيبات · طنطا</span>' +
'<h1>اسمٌ له تاريخ من <em>الصدق والمصداقية</em></h1>' +
'<p class="sub">بيع وشراء وتأجير وإدارة عقارات في طنطا — منذ 1998.</p>' +
'<p class="who">برئاسة <b>المهندس حسني بدر</b> — رئيس مجلس الإدارة</p>' +
'<form class="searchbar" id="heroSearch">' +
'<div class="field"><label for="hsArea">المنطقة</label><select id="hsArea"><option value="">كل مناطق طنطا</option>' + areaOptions('') + '</select></div>' +
'<div class="field"><label for="hsType">نوع العقار</label><select id="hsType"><option value="">الكل</option><option>شقة</option><option>عمارة</option><option>محل</option></select></div>' +
'<div class="field"><label for="hsDeal">الغرض</label><select id="hsDeal"><option value="">بيع وإيجار</option><option value="sale">للبيع</option><option value="rent">للإيجار</option></select></div>' +
'<button class="btn btn-gold" type="submit">ابحث الآن</button></form></div>' +
'<div class="stats"><div class="wrap stats-in">' +
'<div class="stat"><b class="num">1998</b><span>سنة التأسيس</span></div>' +
'<div class="stat"><b class="num">28</b><span>عامًا من الخبرة</span></div>' +
'<div class="stat"><b class="num">28,901</b><span>متابع على صفحتنا</span></div>' +
'<div class="stat"><b class="num">11</b><span>منطقة نخدمها في طنطا</span></div>' +
'</div></div></div>' +
'<section class="alt tight"><div class="wrap">' +
secHead('أحدث العروض', 'عقارات مختارة', '') +
'<div class="grid">' + featured + '</div>' +
'<p class="center mt"><a class="btn btn-gold" href="' + link('properties') + '">شاهد كل العقارات المتاحة</a></p>' +
'</div></section>' +
founderSection() +
'<section class="tight"><div class="wrap">' +
secHead('أين نعمل', 'مناطق طنطا', '') +
'<div class="areas" id="areaChips">' + chips + '</div></div></section>' +
'<section><div class="wrap">' +
secHead('خدماتنا', 'كل ما يحتاجه عقارك تحت سقف واحد', '') +
'<div class="svc-grid">' +
'<a class="svc rv" href="' + link('management') + '"><img class="lz" data-src="assets/images/management-800.webp" alt="إدارة الأملاك" loading="lazy" fetchpriority="low" decoding="async">' +
'<div class="in"><h3>إدارة الأملاك</h3><p>تأجير وتحصيل وصيانة — وأنت مطمئن.</p><span class="go">اكتشف الخدمة ←</span></div></a>' +
'<a class="svc rv" href="' + link('finishing') + '"><img class="lz" data-src="assets/images/finishing-800.webp" alt="التشطيبات والأعمال الهندسية" loading="lazy" fetchpriority="low" decoding="async">' +
'<div class="in"><h3>التشطيبات</h3><p>من الطوب الأحمر إلى ألترا سوبر لوكس.</p><span class="go">اكتشف الخدمة ←</span></div></a>' +
'<a class="svc rv" href="' + link('sell') + '"><img class="lz" data-src="assets/images/about-800.webp" alt="اعرض عقارك مع البدر" loading="lazy" fetchpriority="low" decoding="async">' +
'<div class="in"><h3>اعرض عقارك</h3><p>املأ النموذج، ونتولى الباقي.</p><span class="go">ابدأ الآن ←</span></div></a>' +
'</div></div></section>' +
tipsSection() +
'<section><div class="wrap">' +
secHead('على الخريطة', 'طنطا… كما نعرفها منذ 1998', '') +
'<div class="loc-grid"><div>' + mapHTML({area:'طنطا'}) + '</div>' +
'<div>' + agentHTML(null) + '</div></div>' +
'</div></section>' +
'<section class="alt"><div class="wrap">' +
secHead('خطط لشرائك', 'حاسبة التقسيط', '') +
calcHTML() + '</div></section>' +
ctaBand('بتدور على شقة في طنطا؟', 'قولنا المنطقة والميزانية، وهنرشح لك الأنسب.');
}
var state = {deal:'', area:'', type:'', finish:'', q:'', sort:'new', size:''};
function propertiesPage(){
function sel(id, label, opts, val){
return '<select id="' + id + '" aria-label="' + label + '">' + opts.map(function(o){
return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + o[1] + '</option>';
}).join('') + '</select>';
}
return pageHero('أحدث العروض', 'عقارات <em>متاحة الآن</em> في طنطا',
'صفِّ بالمنطقة والنوع. السعر عند التواصل إن لم يُعلن.') +
'<section class="tight"><div class="wrap">' +
'<div class="filters"><div class="tabs" id="dealTabs">' +
'<button data-deal=""' + (state.deal === '' ? ' class="on"' : '') + '>الكل</button>' +
'<button data-deal="sale"' + (state.deal === 'sale' ? ' class="on"' : '') + '>للبيع</button>' +
'<button data-deal="rent"' + (state.deal === 'rent' ? ' class="on"' : '') + '>للإيجار</button></div>' +
'<select id="fArea" aria-label="المنطقة"><option value="">كل المناطق</option>' + areaOptions(state.area, 'طنطا') + '</select>' +
sel('fType','النوع',[['','كل الأنواع'],['شقة','شقة'],['عمارة','عمارة'],['محل','محل']], state.type) +
sel('fFinish','التشطيب',[['','كل التشطيبات'],['ألترا سوبر لوكس','ألترا سوبر لوكس'],['سوبر لوكس','سوبر لوكس'],['نصف تشطيب','نصف تشطيب']], state.finish) +
sel('fSize','المساحة',[['','كل المساحات'],['s','حتى 100 م²'],['m','من 100 إلى 150 م²'],['l','أكثر من 150 م²']], state.size) +
sel('fSort','الترتيب',[['new','الأحدث أولًا'],['big','المساحة: الأكبر'],['small','المساحة: الأصغر'],['price','السعر المعلن أولًا']], state.sort) +
'<input type="search" id="fQ" placeholder="ابحث باسم المنطقة أو رقم العقار…" aria-label="بحث" value="' + esc(state.q) + '">' +
'</div><p class="count" id="count"></p><div class="grid" id="grid"></div>' +
'</div></section>' +
ctaBand('مش لاقي اللي بتدور عليه؟', 'كلّمنا بمواصفاتك وسنبحث لك.');
}
function renderGrid(){
var list = PROPS.filter(function(p){
if(state.deal && p.deal !== state.deal) return false;
if(state.area && p.area !== state.area) return false;
if(state.type && p.type !== state.type) return false;
if(state.finish && p.finish !== state.finish) return false;
if(state.size === 's' && p.size > 100) return false;
if(state.size === 'm' && (p.size <= 100 || p.size > 150)) return false;
if(state.size === 'l' && p.size <= 150) return false;
if(state.q){
var q = state.q.trim().toLowerCase();
var hay = (p.title + ' ' + p.area + ' ' + p.type + ' ' + p.ref).toLowerCase();
if(hay.indexOf(q) === -1) return false;
}
return true;
});
if(state.sort === 'big') list = list.slice().sort(function(a,b){ return b.size - a.size; });
if(state.sort === 'small') list = list.slice().sort(function(a,b){ return a.size - b.size; });
if(state.sort === 'price') list = list.slice().sort(function(a,b){
var pa = a.price ? 0 : 1, pb = b.price ? 0 : 1;
return pa - pb || b.size - a.size; });
var count = document.getElementById('count');
var grid = document.getElementById('grid');
if(!grid) return;
count.textContent = 'عرض ' + list.length + ' من ' + PROPS.length + ' عقارًا متاحًا حاليًا';
grid.classList.toggle('few', list.length > 0 && list.length < 3);
if(!list.length){
grid.innerHTML = '<div class="empty">لا توجد عقارات مطابقة لاختياراتك حاليًا.<br>جرّب تغيير الفلاتر، أو ' +
'<a style="color:var(--gold2);font-weight:600" target="_blank" rel="noopener" href="' +
wa('السلام عليكم، أبحث عن عقار بمواصفات خاصة في طنطا') + '">كلّمنا واتساب</a> وسنبحث لك.</div>';
return;
}
grid.innerHTML = list.map(cardHTML).join('');
observeLazy();
}
var curProp = null, galIdx = 0, galView = [], galRoom = '';
function roomsOf(p){
var order = ['الريسبشن','الغرف','المطبخ','الحمام','المحل','الداخل','الخارجي'];
var counts = {};
p.gal.forEach(function(g){ counts[g.room] = (counts[g.room] || 0) + 1; });
return order.filter(function(r){ return counts[r]; })
.map(function(r){ return {room:r, count:counts[r]}; });
}
function thumbsHTML(){
return galView.map(function(g, i){
var tsrc = g.src.indexOf('/gallery/') > -1 ? thumb320(g.src) : small640(g.src);
return '<button data-i="' + i + '"' + (i === galIdx ? ' class="on"' : '') +
' aria-label="' + esc(g.label) + '"><img class="lz" data-src="' + tsrc + '" width="320" height="212" alt="' + esc(g.label) +
'" loading="lazy" fetchpriority="low" decoding="async"><span>' + g.room + '</span></button>';
}).join('');
}
function detailPage(p){
curProp = p; galIdx = 0; galRoom = ''; galView = p.gal.slice();
var rows = [['الرقم المرجعي','<span dir="ltr">' + p.ref + '</span>'],
['المنطقة', locOf(p)], ['النوع', p.type],
['الغرض', p.deal === 'rent' ? 'للإيجار' : 'للبيع'],
['المساحة','<span class="num">' + p.size + ' م²</span>']];
if(p.floor) rows.push(['الدور', p.floor]);
if(p.finish) rows.push(['التشطيب', p.finish]);
rows.push(['تاريخ النشر', p.date]);
var rooms = roomsOf(p);
var roomTabs = rooms.length > 1 ?
'<div class="room-tabs" id="roomTabs" role="tablist" aria-label="تصفح الصور حسب الغرفة">' +
'<button data-room="" class="on" role="tab">كل الصور <b class="num">' + p.gal.length + '</b></button>' +
rooms.map(function(r){
return '<button data-room="' + r.room + '" role="tab">' + r.room +
' <b class="num">' + r.count + '</b></button>';
}).join('') + '</div>' : '';
var similar = PROPS.filter(function(x){
return x.ref !== p.ref && (x.area === p.area || x.type === p.type);
}).slice(0, 3);
if(similar.length < 3){
PROPS.forEach(function(x){
if(similar.length < 3 && x.ref !== p.ref && similar.indexOf(x) === -1) similar.push(x);
});
}
return '<div class="detail-top"><div class="wrap">' +
'<p class="crumbs"><a href="' + link('home') + '">الرئيسية</a> ← <a href="' + link('properties') + '">العقارات</a> ← <span>' + p.ref + '</span></p>' +
'<div class="detail-head"><div><h1>' + p.title + '</h1>' +
'<p class="loc loc-line">' + pinIcon(17) + locOf(p) + ' · نُشر ' + p.date + '</p></div>' +
'<span class="refchip">' + p.ref + '</span></div>' +
'<div class="buybar"><div class="buybar-price">' + priceHTML(p) +
'<span class="buybar-meta"><b class="num">' + p.size + ' م²</b> · ' + p.area + ' · ' + p.type + '</span></div>' +
'<div class="buybar-acts">' +
'<a class="btn btn-wa" target="_blank" rel="noopener" href="' + propWa(p) + '">' + waIcon(18) + ' واتساب</a>' +
'<a class="btn btn-line" href="tel:+201224509960">اتصال</a>' +
'<a class="btn btn-gold buybar-visit" target="_blank" rel="noopener" href="' +
wa('السلام عليكم، أود ترتيب معاينة للعقار رقم ' + p.ref + ' — ' + p.title) + '">رتّب معاينة</a>' +
'</div></div>' +
'<p class="gal-note">الصور توضيحية لمستوى التشطيب والمساحة — المعاينة على الطبيعة هي الفيصل قبل أي قرار.</p>' +
roomTabs +
'<div class="gal-main" id="galMain">' +
'<img id="galImg" src="' + small640(p.gal[0].src) + '" srcset="' + small640(p.gal[0].src) + ' 560w, ' + p.gal[0].src + ' 1000w" sizes="(max-width:700px) 280px, 1100px" alt="' + esc(p.title + ' — ' + p.gal[0].label) + '" fetchpriority="high" decoding="async">' +
'<span class="badge gal-badge' + (p.deal === 'rent' ? ' rent' : '') + '">' + (p.deal === 'rent' ? 'للإيجار' : 'للبيع') + '</span>' +
'<span class="gal-room" id="galRoom">' + p.gal[0].room + '</span>' +
(p.gal.length > 1 ?
'<button class="gal-nav gal-prev" id="galPrev" aria-label="الصورة السابقة">›</button>' +
'<button class="gal-nav gal-next" id="galNext" aria-label="الصورة التالية">‹</button>' : '') +
'<div class="gal-meta"><span class="gal-cap" id="galCap">' + p.gal[0].label + '</span>' +
'<span class="gal-count" id="galCount">1 / ' + p.gal.length + '</span></div></div>' +
'<div class="thumbs" id="thumbs">' + thumbsHTML() + '</div>' +
'<div class="dgrid"><div>' +
'<table class="spec-table">' + rows.map(function(r){
return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
}).join('') + '</table>' +
'<p class="desc">' + p.desc + '</p>' +
'<ul class="feats">' + p.feats.map(function(f){ return '<li><span>' + f + '</span></li>'; }).join('') + '</ul>' +
'<p class="ref-note">اذكر الرقم المرجعي <span dir="ltr">' + p.ref + '</span> عند التواصل لخدمة أسرع.</p>' +
'</div><aside class="side-col">' + agentHTML(p) + '</aside></div>' +
'<div class="loc-sec">' +
'<div class="loc-head"><span class="k">الموقع</span>' +
'<h2>أين يقع العقار؟ وما حوله؟</h2></div>' +
'<div class="loc-grid"><div>' + mapHTML(p) + '</div>' +
'<div class="nearby-card"><h3>أماكن قريبة من ' + p.area + '</h3>' +
nearbyHTML(p) + '</div></div></div>' +
'</div></div>' +
'<section class="alt"><div class="wrap">' +
secHead('قد يعجبك أيضًا', 'عقارات مشابهة', '') +
'<div class="grid">' + similar.map(cardHTML).join('') + '</div>' +
'</div></section>';
}
function setGal(i){
if(!curProp || !galView.length) return;
var n = galView.length;
galIdx = ((i % n) + n) % n;
var g = galView[galIdx];
var img = document.getElementById('galImg');
if(img){
img.classList.add('fade');
setTimeout(function(){
img.srcset = small640(g.src) + ' 560w, ' + g.src + ' 1000w';
img.src = small640(g.src);
img.alt = curProp.title + ' — ' + g.label;
img.onload = function(){ img.classList.remove('fade'); };
setTimeout(function(){ img.classList.remove('fade'); }, 350);
}, 160);
document.getElementById('galCap').textContent = g.label;
document.getElementById('galCount').textContent = (galIdx + 1) + ' / ' + n;
var room = document.getElementById('galRoom');
if(room) room.textContent = g.room;
var th = document.querySelectorAll('#thumbs button');
th.forEach(function(b, j){ b.classList.toggle('on', j === galIdx); });
}
var lb = document.getElementById('lightbox');
if(lb && lb.classList.contains('open')) syncLightbox();
}
function syncLightbox(){
var g = galView[galIdx];
document.getElementById('lbImg').src = g.src;
document.getElementById('lbImg').alt = curProp.title + ' — ' + g.label;
document.getElementById('lbCap').textContent = curProp.title + ' · ' + g.room + ' · ' + g.label;
document.getElementById('lbCount').textContent = (galIdx + 1) + ' / ' + galView.length;
}
function openLightbox(){
if(!curProp) return;
syncLightbox();
document.getElementById('lightbox').classList.add('open');
document.body.style.overflow = 'hidden';
}
function closeLightbox(){
var lb = document.getElementById('lightbox');
if(lb) lb.classList.remove('open');
document.body.style.overflow = '';
}
function sellPage(){
return pageHero('للملاك', 'اعرض عقارك <em>مع البدر</em>',
'املأ البيانات، وستصلنا على واتساب.', IMG.about) +
'<section class="tight"><div class="wrap sell-grid"><div>' +
'<span class="eyebrow">كيف نبيع عقارك؟</span>' +
'<h2 style="font-family:var(--serif);font-size:clamp(1.9rem,4vw,2.7rem);line-height:1.35;margin:14px 0">ثلاث خطوات… ونبدأ التسويق</h2>' +
'<p style="color:var(--mut)">منذ 1998، وأكثر من 28 ألف متابع.</p>' +
'<div class="steps">' +
'<div class="step"><i>١</i><div><b>أرسل بيانات عقارك</b><span>تصلنا على واتساب فورًا.</span></div></div>' +
'<div class="step"><i>٢</i><div><b>معاينة وتقييم</b><span>معاينة وسعر عادل.</span></div></div>' +
'<div class="step"><i>٣</i><div><b>تسويق وبيع</b><span>تسويق وتفاوض حتى إتمام الصفقة.</span></div></div>' +
'</div>' +
'<p style="margin-top:30px;color:var(--mut)">تفضّل الكلام المباشر؟ <a href="tel:+201224509960" style="color:var(--gold2);font-weight:700">اتصل بنا</a> أو ' +
'<a target="_blank" rel="noopener" style="color:var(--gold2);font-weight:700" href="' + wa('السلام عليكم، عندي عقار أود عرضه للبيع/الإيجار مع شركة البدر') + '">كلّمنا واتساب</a>.</p>' +
'</div>' +
'<form class="form" id="sellForm" novalidate><h3>بيانات العقار والمالك</h3>' +
'<p>* مطلوب. الإرسال يفتح واتساب برسالة جاهزة.</p>' +
'<div class="fgrid">' +
'<div><label for="sName">اسم المالك *</label><input id="sName" autocomplete="name" placeholder="الاسم بالكامل"></div>' +
'<div><label for="sPhone">رقم الموبايل / واتساب *</label><input id="sPhone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></div>' +
'<div><label for="sDeal">الغرض *</label><select id="sDeal"><option value="">اختر…</option><option>بيع</option><option>إيجار</option><option>إدارة أملاك</option></select></div>' +
'<div><label for="sType">نوع العقار *</label><select id="sType"><option value="">اختر…</option><option>شقة</option><option>عمارة كاملة</option><option>منزل</option><option>محل تجاري</option><option>أرض</option><option>أخرى</option></select></div>' +
'<div><label for="sArea">المنطقة في طنطا *</label><select id="sArea"><option value="">اختر المنطقة…</option>' + areaOptions('', 'منطقة أخرى في طنطا') + '</select></div>' +
'<div><label for="sSize">المساحة بالمتر *</label><input id="sSize" inputmode="numeric" placeholder="مثال: 130"></div>' +
'<div><label for="sFloor">الدور</label><input id="sFloor" placeholder="مثال: الثالث"></div>' +
'<div><label for="sFinish">حالة التشطيب</label><select id="sFinish"><option value="">اختر…</option><option>ألترا سوبر لوكس</option><option>سوبر لوكس</option><option>نصف تشطيب</option><option>على الطوب</option></select></div>' +
'<div class="full"><label for="sPrice">السعر المطلوب (اختياري)</label><input id="sPrice" inputmode="numeric" placeholder="مثال: 2,500,000 جنيه — أو اتركه للتقييم"></div>' +
'<div class="full"><label for="sNotes">ملاحظات إضافية</label><textarea id="sNotes" rows="3" placeholder="عدد الغرف، أسانسير، عدادات، حصة في الأرض، أي تفاصيل مهمة…"></textarea></div>' +
'</div><p class="err" id="sellErr"></p>' +
'<button class="btn btn-wa" type="submit">إرسال البيانات عبر واتساب</button></form>' +
'</div></section>';
}
function managementPage(){
return pageHero('خدمتنا المميزة', 'إدارة الأملاك… <em>عقارك في أيدٍ أمينة</em>',
'نتولى التأجير والتحصيل والصيانة، ويصلك إيجارك بانتظام.', IMG.management) +
'<section class="tight"><div class="wrap split">' +
'<div class="rv"><span class="k">للمغتربين وأصحاب الأملاك</span>' +
'<h2>استثمارك يشتغل… وأنت مطمئن</h2>' +
'<p>عقارك يدرّ دخلًا شهريًا، وأنت في مكانك.</p>' +
'<ul class="feats">' +
'<li><span><b>تسويق وتأجير</b> لمستأجر مناسب.</span></li>' +
'<li><span><b>متابعة العقود</b> والتجديد.</span></li>' +
'<li><span><b>تحصيل الإيجار</b> وتسليمه في موعده.</span></li>' +
'<li><span><b>صيانة ومتابعة</b> حالة العقار.</span></li></ul>' +
'<a class="btn btn-gold" target="_blank" rel="noopener" href="' + wa('السلام عليكم، أود الاستفسار عن خدمة إدارة الأملاك لعقاري في طنطا') + '">اطلب إدارة عقارك</a></div>' +
'<div class="img rv"><img class="lz" data-src="assets/images/management-800.webp" alt="مكتب فاخر بإضاءة ذهبية" loading="lazy" fetchpriority="low" decoding="async"></div>' +
'</div></section>' +
'<section class="alt"><div class="wrap">' +
secHead('كيف نبدأ؟', 'أربع خطوات لإدارة هادئة', '') +
'<div class="levels steps4">' +
'<div class="level rv"><h3>١ · تواصل</h3><p>واتساب أو زيارة لمقرنا.</p></div>' +
'<div class="level rv"><h3>٢ · معاينة وتقييم</h3><p>معاينة وتحديد الإيجار العادل.</p></div>' +
'<div class="level rv"><h3>٣ · اتفاق واضح</h3><p>بنود ومواعيد مكتوبة.</p></div>' +
'<div class="level rv"><h3>٤ · إدارة وتقارير</h3><p>إيجارك وتقريرك بانتظام.</p></div>' +
'</div></div></section>' +
'<section><div class="wrap">' +
secHead('أسئلة شائعة', 'كل ما تريد معرفته عن إدارة الأملاك', '') +
'<div class="faq">' +
'<details><summary>أنا مسافر بره مصر، هل يمكنكم إدارة شقتي بالكامل؟</summary><p>نعم. نتولى كل شيء، ويصلك الإيجار والتقارير.</p></details>' +
'<details><summary>كيف يصلني الإيجار؟</summary><p>بالطريقة والموعد المتفق عليهما من البداية.</p></details>' +
'<details><summary>ماذا لو احتاج العقار صيانة؟</summary><p>نعرضها عليك أولًا، ثم ننفذها.</p></details>' +
'<details><summary>عندي عمارة كاملة، هل تديرونها؟</summary><p>نعم، وحدات مفردة وعمارات كاملة.</p></details>' +
'</div></div></section>' +
ctaBand('عقارك مغلق وأنت مسافر؟', 'حوّله إلى دخل شهري منتظم.');
}
function finishingPage(){
return pageHero('التشطيبات والأعمال الهندسية', 'من الطوب الأحمر… <em>إلى سوبر لوكس</em>',
'تشطيب كامل بإشراف مهندس.', IMG.finishing) +
'<section class="tight"><div class="wrap split">' +
'<div class="img rv"><img class="lz" data-src="assets/images/finishing-800.webp" alt="أعمال تشطيب ومحارة داخل شقة" loading="lazy" fetchpriority="low" decoding="async"></div>' +
'<div class="rv"><span class="k">تشطيب بإشراف مهندس</span>' +
'<h2>شقتك على ذوقك… وبتنفيذ يليق بها</h2>' +
'<p>من المحارة حتى الدهانات والأرضيات، ببنود مكتوبة وموعد تسليم.</p>' +
'<ul class="feats">' +
'<li><span><b>تشطيب متكامل</b>: محارة، سباكة، كهرباء، دهانات.</span></li>' +
'<li><span><b>مستويات متعددة</b> حتى ألترا سوبر لوكس.</span></li>' +
'<li><span><b>تسليم بموعد</b> متفق عليه.</span></li></ul>' +
'<a class="btn btn-gold" target="_blank" rel="noopener" href="' + wa('السلام عليكم، أود الاستفسار عن أعمال التشطيبات ومعاينة وتقدير تكلفة') + '">اطلب معاينة وتقدير تكلفة</a></div>' +
'</div></section>' +
'<section class="alt"><div class="wrap">' +
secHead('مستويات التشطيب', 'اختر مستواك', 'التكلفة بعد المعاينة.') +
'<div class="levels">' +
'<div class="level rv"><h3>تشطيب عملي</h3><p>للسكن أو التأجير.</p>' +
'<ul><li>محارة ودهانات سادة</li><li>سباكة وكهرباء أساسية</li><li>سيراميك أرضيات وحمامات</li><li>أبواب وشبابيك جاهزة</li></ul></div>' +
'<div class="level hot rv"><h3>سوبر لوكس</h3><p>الأكثر طلبًا.</p>' +
'<ul><li>دهانات وديكورات حديثة</li><li>جبس بورد وإضاءة مخفية</li><li>بورسلين وأرضيات فاخرة</li><li>حمامات ومطبخ بخامات ممتازة</li></ul></div>' +
'<div class="level rv"><h3>ألترا سوبر لوكس</h3><p>فخامة كاملة.</p>' +
'<ul><li>رخام ومواد طبيعية فاخرة</li><li>تصميم داخلي متكامل</li><li>إضاءة وديكورات مصممة خصيصًا</li><li>تشطيبات نهائية بأعلى مستوى</li></ul></div>' +
'</div></div></section>' +
'<section><div class="wrap">' +
secHead('من أعمال التشطيب', 'لمحات من مستوى التنفيذ', '') +
'<div class="grid">' +
'<article class="card rv"><a class="ph" href="' + link('properties') + '"><img class="lz" data-src="assets/images/gallery/g-living.webp" alt="ريسبشن رخامي بإضاءة ذهبية" loading="lazy" fetchpriority="low" decoding="async"></a><div class="bd"><h3>ريسبشنات رخامية</h3><p class="loc">أرضيات وحوائط رخام بلمسات ذهبية</p></div></article>' +
'<article class="card rv"><a class="ph" href="' + link('properties') + '"><img class="lz" data-src="assets/images/gallery/g-kitchen.webp" alt="مطبخ حديث" loading="lazy" fetchpriority="low" decoding="async"></a><div class="bd"><h3>مطابخ عصرية</h3><p class="loc">توزيع عملي وخامات تعيش</p></div></article>' +
'<article class="card rv"><a class="ph" href="' + link('properties') + '"><img class="lz" data-src="assets/images/gallery/g-bathroom.webp" alt="حمام رخامي فاخر" loading="lazy" fetchpriority="low" decoding="async"></a><div class="bd"><h3>حمامات فاخرة</h3><p class="loc">رخام وإكسسوارات بأعلى مستوى</p></div></article>' +
'</div></div></section>' +
ctaBand('شقتك نصف تشطيب؟', 'اطلب معاينة وتقدير تكلفة.');
}
function aboutPage(){
return pageHero('من نحن · منذ 1998', 'خبرة مهندس… <em>وثقة مدينة كاملة</em>',
'برئاسة المهندس حسني بدر — منذ 1998.', IMG.about) +
'<section class="tight"><div class="wrap split">' +
'<button class="founder-ph rv" type="button" data-founder aria-haspopup="dialog" aria-label="المهندس حسني بدر — اضغط لتعرف قصته">' +
'<img class="lz" data-src="assets/images/hosny-badr-640.webp" alt="المهندس حسني بدر، صاحب شركة البدر ورئيس مجلس الإدارة" loading="lazy" fetchpriority="low" decoding="async">' +
'<span class="founder-badge">منذ&nbsp;<b class="num" dir="ltr">1998</b></span>' +
'<span class="founder-cap"><b>المهندس حسني بدر</b><small>صاحب الشركة ورئيس مجلس الإدارة</small></span>' +
'<span class="founder-hint">اضغط على الصورة لتعرف قصته ←</span></button>' +
'<div class="rv"><span class="k">قصتنا</span><h2>ربع قرن في خدمة أهالي طنطا</h2>' +
'<p>منذ 1998 في طنطا: بيع، إيجار، إدارة أملاك، وتشطيبات.</p>' +
'<p>مقرنا: بطرس مع ثروت، أعلى كافيه أبو سلامة.</p>' +
'<ul class="feats">' +
'<li><span><b>معاينة حقيقية</b> قبل الترشيح.</span></li>' +
'<li><span><b>أوراق وعدادات</b> واضحة.</span></li>' +
'<li><span><b>سعر بلا مفاجآت</b>.</span></li>' +
'<li><span><b>متابعة بعد البيع</b>: تشطيب وإدارة وصيانة.</span></li></ul>' +
'<p class="sig">المهندس حسني بدر<small>صاحب الشركة ورئيس مجلس الإدارة</small></p>' +
'<div class="timeline">' +
'<div><b class="num">1998</b><span>تأسيس الشركة في طنطا</span></div>' +
'<div><b>ربع قرن+</b><span>من العمل في سوق طنطا العقاري</span></div>' +
'<div><b class="num">28,901</b><span>متابع يثق بمحتوانا اليومي</span></div></div>' +
'</div></div></section>' +
'<section class="alt"><div class="wrap">' +
secHead('ماذا نقدم؟', 'خدمات متكاملة للعقار', '') +
'<div class="svc-grid">' +
'<a class="svc rv" href="' + link('properties') + '"><img class="lz" data-src="assets/images/hero-800.webp" alt="عقارات طنطا ليلًا" loading="lazy" fetchpriority="low" decoding="async"><div class="in"><h3>بيع وتأجير</h3><p>شقق وعمارات ومحلات في طنطا.</p><span class="go">تصفح العقارات ←</span></div></a>' +
'<a class="svc rv" href="' + link('management') + '"><img class="lz" data-src="assets/images/management-800.webp" alt="إدارة الأملاك" loading="lazy" fetchpriority="low" decoding="async"><div class="in"><h3>إدارة الأملاك</h3><p>للمغتربين: تأجير وتحصيل وصيانة.</p><span class="go">اكتشف الخدمة ←</span></div></a>' +
'<a class="svc rv" href="' + link('finishing') + '"><img class="lz" data-src="assets/images/finishing-800.webp" alt="التشطيبات" loading="lazy" fetchpriority="low" decoding="async"><div class="in"><h3>التشطيبات</h3><p>حتى ألترا سوبر لوكس.</p><span class="go">اكتشف الخدمة ←</span></div></a>' +
'</div></div></section>' +
tipsSection() +
ctaBand('تشرّفنا بزيارتك', 'بطرس مع ثروت — أو كلّمنا واتساب.');
}
function contactPage(){
return pageHero('تواصل معنا', 'زرنا في مقرنا <em>بقلب طنطا</em>',
'زرنا أو كلّمنا واتساب.') +
'<section class="tight"><div class="wrap"><div class="contact-cards">' +
'<div class="ccard rv"><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></div>' +
'<h3>العنوان</h3><p>الغربية — طنطا<br>تقاطع شارع بطرس مع ثروت<br>أعلى كافيه أبو سلامة</p>' +
'<a target="_blank" rel="noopener" href="' + BADR.maps + '">افتح في خرائط جوجل ←</a></div>' +
'<div class="ccard rv"><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></div>' +
'<h3>اتصل بنا</h3><p class="num" dir="ltr">0122 450 9960<br>0106 035 6461<br>040 327 9698</p>' +
'<a href="tel:+201224509960">اتصال مباشر ←</a></div>' +
'<div class="ccard rv"><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z"/></svg></div>' +
'<h3>تابعنا يوميًا</h3><p>أحدث العقارات ونصائح المهندس حسني — +28 ألف متابع على فيسبوك.</p>' +
'<a target="_blank" rel="noopener" href="' + BADR.facebook + '">فيسبوك ←</a>' +
'<a target="_blank" rel="noopener" href="' + BADR.tiktok + '">تيك توك ←</a></div>' +
'</div>' +
'<div class="loc-sec"><div class="loc-head"><span class="k">مقرنا على الخريطة</span>' +
'<h2>بطرس مع ثروت — أعلى كافيه أبو سلامة</h2></div>' +
'<div class="loc-grid"><div>' +
mapHTML({area:'بطرس'}) + '</div>' +
'<div>' + agentHTML(null) +
'<div class="nearby-card" style="margin-top:22px"><h3>حول مقرنا</h3>' +
nearbyHTML({area:'بطرس'}) + '</div></div></div></div>' +
'</div></section>' +
'<section class="alt"><div class="wrap sell-grid"><div>' +
'<span class="eyebrow">رسالة سريعة</span>' +
'<h2 style="font-family:var(--serif);font-size:clamp(1.9rem,4vw,2.7rem);line-height:1.35;margin:14px 0">قولنا بتدور على إيه</h2>' +
'<p style="color:var(--mut)">املأ النموذج، وهنرشح لك الأنسب.</p>' +
'<div class="steps">' +
'<div class="step"><i>١</i><div><b>حدد طلبك</b><span>شراء، إيجار، إدارة أملاك، أو تشطيب.</span></div></div>' +
'<div class="step"><i>٢</i><div><b>نرشح لك الأنسب</b><span>من عروضنا في طنطا.</span></div></div>' +
'<div class="step"><i>٣</i><div><b>معاينة على الطبيعة</b><span>قبل أي التزام.</span></div></div>' +
'</div></div>' +
'<form class="form" id="contactForm" novalidate><h3>أرسل استفسارك</h3>' +
'<p>الإرسال يفتح واتساب برسالة جاهزة.</p><div class="fgrid">' +
'<div><label for="cName">الاسم *</label><input id="cName" autocomplete="name" placeholder="اسمك"></div>' +
'<div><label for="cPhone">رقم الموبايل *</label><input id="cPhone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></div>' +
'<div><label for="cInterest">مهتم بـ *</label><select id="cInterest"><option value="">اختر…</option><option>شراء عقار</option><option>إيجار عقار</option><option>بيع عقاري</option><option>إدارة أملاك</option><option>تشطيبات</option><option>استشارة عامة</option></select></div>' +
'<div><label for="cArea">المنطقة المفضلة</label><select id="cArea"><option value="">أي منطقة في طنطا</option>' + areaOptions('') + '</select></div>' +
'<div class="full"><label for="cMsg">رسالتك</label><textarea id="cMsg" rows="3" placeholder="المساحة، الميزانية، أي مواصفات تهمك…"></textarea></div>' +
'</div><p class="err" id="contactErr"></p>' +
'<button class="btn btn-wa" type="submit">إرسال عبر واتساب</button></form>' +
'</div></section>';
}
function goProperties(params){
state.area = params.area || ''; state.type = params.type || ''; state.deal = params.deal || '';
if(MODE === 'pages'){
var q = [];
if(params.area) q.push('area=' + encodeURIComponent(params.area));
if(params.type) q.push('type=' + encodeURIComponent(params.type));
if(params.deal) q.push('deal=' + encodeURIComponent(params.deal));
location.href = 'properties.html' + (q.length ? '?' + q.join('&') : '');
} else {
if(location.hash === '#/properties') renderPage('properties');
else location.hash = '#/properties';
}
}
var lzIO = null;
function observeLazy(){
var imgs = document.querySelectorAll('img.lz[data-src]');
if(!('IntersectionObserver' in window)){
imgs.forEach(function(im){ im.src = im.getAttribute('data-src');
if(im.getAttribute('data-srcset')) im.srcset = im.getAttribute('data-srcset');
im.removeAttribute('data-src'); });
return;
}
if(!lzIO) lzIO = new IntersectionObserver(function(es){ es.forEach(function(e){
if(!e.isIntersecting) return; lzIO.unobserve(e.target);
var im = e.target;
if(im.getAttribute('data-srcset')) im.srcset = im.getAttribute('data-srcset');
im.src = im.getAttribute('data-src');
im.removeAttribute('data-src'); im.removeAttribute('data-srcset');
}); }, {rootMargin:'800px 0px'});
imgs.forEach(function(im){ lzIO.observe(im); });
}
function bindCommon(){
observeLazy();
var hdr = document.getElementById('hdr');
var burger = document.getElementById('burger');
if(burger) burger.addEventListener('click', function(){ hdr.classList.toggle('open'); });
var mnav = document.getElementById('mnav');
if(mnav) mnav.addEventListener('click', function(){ hdr.classList.remove('open'); });
document.querySelectorAll('[data-founder]').forEach(function(el){
el.addEventListener('click', openFounder);
});
var fm = document.getElementById('founderModal');
if(fm){
document.getElementById('founderClose').addEventListener('click', closeFounder);
fm.addEventListener('click', function(e){ if(e.target === fm) closeFounder(); });
}
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', function(){ setGal(galIdx - 1); });
document.getElementById('lbNext').addEventListener('click', function(){ setGal(galIdx + 1); });
document.getElementById('lightbox').addEventListener('click', function(e){
if(e.target === this || e.target.classList.contains('lb-stage')) closeLightbox();
});
var io = new IntersectionObserver(function(es){ es.forEach(function(e){
if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}); }, {threshold:.1});
document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
bindCalc();
}
function bindCalc(){
var price = document.getElementById('cPrice');
if(!price) return;
function calc(){
var p = +price.value,
down = +document.getElementById('cDown').value,
years = +document.getElementById('cYears').value;
var downVal = Math.round(p * down / 100), rest = p - downVal, months = years * 12;
document.getElementById('cPriceLbl').textContent = fmt(p) + ' ج.م';
document.getElementById('cDownLbl').textContent = down + '%';
document.getElementById('cYearsLbl').textContent =
years === 1 ? 'سنة واحدة' : years === 2 ? 'سنتان' : years + ' سنوات';
document.getElementById('cMonthly').textContent = fmt(Math.round(rest / months));
document.getElementById('cDownVal').textContent = fmt(downVal) + ' ج.م';
document.getElementById('cRest').textContent = fmt(rest) + ' ج.م';
document.getElementById('cMonths').textContent = months + ' قسطًا';
}
['cPrice','cDown','cYears'].forEach(function(id){
document.getElementById(id).addEventListener('input', calc);
});
calc();
}
function bindHome(){
var form = document.getElementById('heroSearch');
if(form) form.addEventListener('submit', function(e){
e.preventDefault();
goProperties({area: document.getElementById('hsArea').value,
type: document.getElementById('hsType').value,
deal: document.getElementById('hsDeal').value});
});
var chips = document.getElementById('areaChips');
if(chips) chips.addEventListener('click', function(e){
var b = e.target.closest('.area-chip'); if(!b) return;
goProperties({area: b.getAttribute('data-area')});
});
}
function bindProperties(){
renderGrid();
document.getElementById('dealTabs').addEventListener('click', function(e){
var b = e.target.closest('button'); if(!b) return;
state.deal = b.getAttribute('data-deal');
this.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
renderGrid();
});
document.getElementById('fArea').addEventListener('change', function(){ state.area = this.value; renderGrid(); });
document.getElementById('fType').addEventListener('change', function(){ state.type = this.value; renderGrid(); });
document.getElementById('fFinish').addEventListener('change', function(){ state.finish = this.value; renderGrid(); });
document.getElementById('fSort').addEventListener('change', function(){ state.sort = this.value; renderGrid(); });
document.getElementById('fSize').addEventListener('change', function(){ state.size = this.value; renderGrid(); });
document.getElementById('fQ').addEventListener('input', function(){ state.q = this.value; renderGrid(); });
}
function bindDetail(){
var tabs = document.getElementById('roomTabs');
if(tabs) tabs.addEventListener('click', function(e){
var b = e.target.closest('button'); if(!b) return;
galRoom = b.getAttribute('data-room');
tabs.querySelectorAll('button').forEach(function(x){
x.classList.toggle('on', x === b);
});
galView = galRoom ? curProp.gal.filter(function(g){ return g.room === galRoom; })
: curProp.gal.slice();
var thumbs = document.getElementById('thumbs');
if(thumbs){ thumbs.innerHTML = thumbsHTML(); observeLazy(); }
setGal(0);
});
var prev = document.getElementById('galPrev'), next = document.getElementById('galNext');
if(prev) prev.addEventListener('click', function(){ setGal(galIdx - 1); });
if(next) next.addEventListener('click', function(){ setGal(galIdx + 1); });
var thumbs = document.getElementById('thumbs');
if(thumbs) thumbs.addEventListener('click', function(e){
var b = e.target.closest('button'); if(!b) return;
setGal(+b.getAttribute('data-i'));
});
var img = document.getElementById('galImg');
if(img) img.addEventListener('click', openLightbox);
[['galMain'], ['lightbox']].forEach(function(pair){
var el = document.getElementById(pair[0]); if(!el) return;
var x0 = null;
el.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
el.addEventListener('touchend', function(e){
if(x0 === null) return;
var dx = e.changedTouches[0].clientX - x0;
if(Math.abs(dx) > 45) setGal(galIdx + (dx > 0 ? -1 : 1));
x0 = null;
}, {passive:true});
});
}
function formVal(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; }
function bindSell(){
var form = document.getElementById('sellForm'); if(!form) return;
form.addEventListener('submit', function(e){
e.preventDefault();
var err = document.getElementById('sellErr');
var req = [['sName','اسم المالك'],['sPhone','رقم الموبايل'],['sDeal','الغرض'],
['sType','نوع العقار'],['sArea','المنطقة'],['sSize','المساحة']];
for(var i = 0; i < req.length; i++){
if(!formVal(req[i][0])){
err.textContent = 'من فضلك أكمل حقل: ' + req[i][1];
err.style.display = 'block';
document.getElementById(req[i][0]).focus();
return;
}
}
if(formVal('sPhone').replace(/\D/g,'').length < 10){
err.textContent = 'من فضلك أدخل رقم موبايل صحيح.';
err.style.display = 'block';
document.getElementById('sPhone').focus();
return;
}
err.style.display = 'none';
var lines = ['السلام عليكم، أنا ' + formVal('sName') + ' وأود عرض عقاري مع شركة البدر:',
'• الغرض: ' + formVal('sDeal'), '• نوع العقار: ' + formVal('sType'),
'• المنطقة: ' + formVal('sArea') + ' — طنطا', '• المساحة: ' + formVal('sSize') + ' متر'];
if(formVal('sFloor')) lines.push('• الدور: ' + formVal('sFloor'));
if(formVal('sFinish')) lines.push('• التشطيب: ' + formVal('sFinish'));
if(formVal('sPrice')) lines.push('• السعر المطلوب: ' + formVal('sPrice'));
if(formVal('sNotes')) lines.push('• ملاحظات: ' + formVal('sNotes'));
lines.push('• رقم التواصل: ' + formVal('sPhone'));
window.open(wa(lines.join('\n')), '_blank');
});
}
function bindContact(){
var form = document.getElementById('contactForm'); if(!form) return;
form.addEventListener('submit', function(e){
e.preventDefault();
var err = document.getElementById('contactErr');
var req = [['cName','الاسم'],['cPhone','رقم الموبايل'],['cInterest','مهتم بـ']];
for(var i = 0; i < req.length; i++){
if(!formVal(req[i][0])){
err.textContent = 'من فضلك أكمل حقل: ' + req[i][1];
err.style.display = 'block';
document.getElementById(req[i][0]).focus();
return;
}
}
if(formVal('cPhone').replace(/\D/g,'').length < 10){
err.textContent = 'من فضلك أدخل رقم موبايل صحيح.';
err.style.display = 'block';
document.getElementById('cPhone').focus();
return;
}
err.style.display = 'none';
var lines = ['السلام عليكم، أنا ' + formVal('cName') + ' وأستفسر عن: ' + formVal('cInterest')];
if(formVal('cArea')) lines.push('• المنطقة المفضلة: ' + formVal('cArea') + ' — طنطا');
if(formVal('cMsg')) lines.push('• التفاصيل: ' + formVal('cMsg'));
lines.push('• رقم التواصل: ' + formVal('cPhone'));
window.open(wa(lines.join('\n')), '_blank');
});
}
var PAGES = {home:homePage, properties:propertiesPage, sell:sellPage,
management:managementPage, finishing:finishingPage, about:aboutPage, contact:contactPage};
var BINDS = {home:bindHome, properties:bindProperties, property:bindDetail,
sell:bindSell, contact:bindContact};
function renderPage(page, ref){
closeLightbox();
closeFounder();
curProp = null;
var appEl = document.getElementById('app');
var ssg = appEl.getAttribute('data-ssg');
if(ssg && ssg === page && appEl.getAttribute('data-v') === String(BADR.version)){
if(page === 'property' && appEl.getAttribute('data-ref') !== ref){ /* fall through */ }
else {
document.body.classList.toggle('inner', page !== 'home');
if(page === 'property'){
curProp = PROPS.filter(function(x){ return x.ref === ref; })[0] || PROPS[0];
galIdx = 0; galRoom = ''; galView = curProp.gal.slice();
}
bindCommon();
if(BINDS[page]) BINDS[page]();
return;
}
}
var html, title;
if(page === 'property'){
var p = PROPS.filter(function(x){ return x.ref === ref; })[0] || PROPS[0];
html = detailPage(p);
title = p.title + ' | شركة البدر — طنطا';
page = 'property';
} else {
if(!PAGES[page]) page = 'home';
html = PAGES[page]();
title = TITLES[page];
}
document.title = title;
document.body.classList.toggle('inner', page !== 'home');
document.getElementById('app').innerHTML =
headerHTML(page === 'property' ? 'properties' : page) +
'<main>' + html + '</main>' + footerHTML();
window.scrollTo({top: 0, left: 0, behavior: 'instant'});
bindCommon();
if(BINDS[page]) BINDS[page]();
}
function routeFromHash(){
var h = location.hash.replace(/^#\/?/, '');
var parts = h.split('/');
var page = parts[0] || 'home';
var legacy = {sell:'sell', properties:'properties', management:'management',
finishing:'finishing', contact:'contact', about:'about', top:'home', areas:'home', calc:'home'};
if(legacy[page] && parts.length === 1) page = legacy[page];
renderPage(page, parts[1]);
}
window.addEventListener('scroll', function(){
var hdr = document.getElementById('hdr');
if(hdr) hdr.classList.toggle('scrolled', window.scrollY > 40);
}, {passive:true});
document.addEventListener('keydown', function(e){
var lb = document.getElementById('lightbox');
var open = lb && lb.classList.contains('open');
if(e.key === 'Escape'){ closeFounder(); if(open) closeLightbox(); }
if(!curProp) return;
if(e.key === 'ArrowLeft') setGal(galIdx + 1);
if(e.key === 'ArrowRight') setGal(galIdx - 1);
});
if(MODE === 'pages'){
var qs = new URLSearchParams(location.search);
if(qs.get('area')) state.area = qs.get('area');
if(qs.get('type')) state.type = qs.get('type');
if(qs.get('deal')) state.deal = qs.get('deal');
renderPage(document.body.getAttribute('data-page') || 'home',
qs.get('ref') || document.body.getAttribute('data-ref'));
} else {
window.addEventListener('hashchange', routeFromHash);
routeFromHash();
}
})();
