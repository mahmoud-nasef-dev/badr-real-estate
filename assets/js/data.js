var BADR = {
version: 2,
wa: '201224509960',
phones: ['0122 450 9960', '0106 035 6461', '040 327 9698'],
facebook: 'https://www.facebook.com/Badr.realstate',
tiktok: 'https://www.tiktok.com/@user547870577039',
maps: 'https://www.google.com/maps/search/?api=1&query=%D8%B4%D8%B1%D9%83%D8%A9+%D8%A7%D9%84%D8%A8%D8%AF%D8%B1+%D9%84%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1+%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%8A+%D8%B7%D9%86%D8%B7%D8%A7',
address: 'الغربية — طنطا، تقاطع شارع بطرس مع ثروت، أعلى كافيه أبو سلامة',
areas: ['الاستاد','شارع البحر','الجلاء','حسن رضوان','بطرس','سعيد','الكورنيش','السريع','ابن الفارض','البنداري','توت عنخ آمون'],
agent: {name:'المهندس حسني بدر', role:'صاحب الشركة ورئيس مجلس الإدارة',
note:'خبرة في سوق طنطا العقاري منذ 1998 — اسأل عن أي عقار برقمه المرجعي.'}
};
var AREA_GEO = {
'بطرس':       {lat:30.79277, lng:31.00945, map:'botros'},
'الاستاد':    {lat:30.80683, lng:30.99526, map:'estad'},
'ابن الفارض': {lat:30.78984, lng:30.98436, map:'ibn-alfared'},
'سعيد':       {lat:30.79582, lng:31.00158, map:'saeed'},
'شارع البحر': {lat:30.78330, lng:30.99991, map:'bahr'},
'حسن رضوان':  {lat:30.79213, lng:31.01068, map:'hasan-radwan'},
'السريع':     {lat:30.78166, lng:30.99566, map:'tanta'},
'طنطا':       {lat:30.78166, lng:30.99566, map:'tanta'}
};
var NEARBY_PLACES = [
{name:'جامعة طنطا', cat:'تعليم', lat:30.79206, lng:31.00225},
{name:'مكتبة جامعة طنطا', cat:'تعليم', lat:30.79821, lng:30.99990},
{name:'مدارس رويال طنطا الخاصة للغات', cat:'تعليم', lat:30.80018, lng:30.98599},
{name:'مستشفى رمد طنطا', cat:'صحة', lat:30.79298, lng:30.99831},
{name:'مستشفى أورام طنطا الجامعي', cat:'صحة', lat:30.80011, lng:30.99410},
{name:'طنطا تاون مول', cat:'تسوق', lat:30.78590, lng:31.00045},
{name:'شارع الصاغة', cat:'تسوق', lat:30.78126, lng:30.99674},
{name:'محطة قطار طنطا', cat:'مواصلات', lat:30.78177, lng:30.99483},
{name:'ميدان السيد البدوي', cat:'معالم', lat:30.78234, lng:30.99782},
{name:'مسجد السلام بطنطا', cat:'معالم', lat:30.79432, lng:31.01255}
];
var IMG = {
hero: 'assets/images/hero.webp',
about: 'assets/images/about.webp',
management: 'assets/images/management.webp',
finishing: 'assets/images/finishing.webp',
hosny: 'assets/images/hosny-badr.webp',
hosny2: 'assets/images/hosny-badr-2.webp',
hosnyFace: 'assets/images/hosny-badr-face.webp',
logo: 'assets/logo.webp'
};
function P(n){ return 'assets/images/properties/p' + n + '.webp'; }
function G(n){ return 'assets/images/gallery/' + n + '.webp'; }
function roomOf(label){
if(/مطبخ/.test(label)) return 'المطبخ';
if(/حمام/.test(label)) return 'الحمام';
if(/غرفة|غرف/.test(label)) return 'الغرف';
if(/ريسبشن|معيشة/.test(label)) return 'الريسبشن';
if(/واجهة|خارج|برج|عمارة/.test(label)) return 'الخارجي';
if(/محل/.test(label)) return 'المحل';
return 'الداخل';
}
function gal(list){ return list.map(function(x){
return {src: x[0], label: x[1], room: x[2] || roomOf(x[1])};
}); }
var PROPS = [
{ref:'BDR-001',title:'شقة فاخرة ببطرس العمومي',area:'بطرس',type:'شقة',deal:'sale',size:130,floor:'برج حديث',finish:'ألترا سوبر لوكس',price:null,date:'21 ديسمبر 2026',isNew:true,featured:true,
img:P(1),
gal:gal([[P(1),'الريسبشن الرئيسي'],[G('g-living'),'ريسبشن واسع بإضاءة طبيعية'],[G('g-kitchen'),'المطبخ'],[G('g-bedroom'),'غرفة النوم الرئيسية'],[G('g-bathroom'),'الحمام الرئيسي'],[G('g-tower'),'البرج من الخارج']]),
desc:'130م في بطرس العمومي، برج حديث بأسانسير، ألترا سوبر لوكس.',
feats:['برج حديث بأسانسير','تشطيب ألترا سوبر لوكس جاهز للسكن','موقع عمومي حيوي في قلب طنطا','قريبة من كل الخدمات والمواصلات']},
{ref:'BDR-002',title:'شقة بالاستاد — دور مميز',area:'الاستاد',type:'شقة',deal:'sale',size:100,floor:'دور مميز',finish:'',price:null,date:'19 ديسمبر 2026',isNew:true,featured:true,
img:P(2),
gal:gal([[P(2),'الشقة من الداخل'],[G('g-living2'),'منطقة المعيشة'],[G('g-bedroom2'),'غرفة النوم'],[G('g-kitchen2'),'المطبخ'],[G('g-bathroom'),'الحمام']]),
desc:'100م بالاستاد، دور مميز. سكن أو استثمار.',
feats:['دور مميز مرغوب','منطقة الاستاد الحيوية','مناسبة للسكن أو الاستثمار والتأجير','قريبة من الخدمات والمدارس']},
{ref:'BDR-003',title:'شقة بابن الفارض — فرصة بسعر معلن',area:'ابن الفارض',type:'شقة',deal:'sale',size:93,floor:'',finish:'نصف تشطيب',price:1500000,date:'14 ديسمبر 2026',isNew:false,featured:true,
img:P(3),
gal:gal([[P(3),'الشقة نصف تشطيب'],[G('g-building'),'العمارة من الخارج'],[G('g-living2'),'تصور للريسبشن بعد التشطيب'],[G('g-kitchen'),'تصور للمطبخ بعد التشطيب']]),
desc:'93م نصف تشطيب بسعر معلن. شطّب على ذوقك، أو معنا.',
feats:['سعر معلن واضح: 1,500,000 جنيه','نصف تشطيب — شطّب على ذوقك','إمكانية التشطيب الكامل مع الشركة','منطقة سكنية هادئة']},
{ref:'BDR-004',title:'شقة واسعة بسعيد 195 مترًا',area:'سعيد',type:'شقة',deal:'sale',size:195,floor:'',finish:'ألترا سوبر لوكس',price:null,date:'12 ديسمبر 2026',isNew:false,featured:true,
img:P(4),
gal:gal([[P(4),'الريسبشن الكبير'],[G('g-living'),'زاوية أخرى للريسبشن'],[G('g-kitchen'),'المطبخ'],[G('g-bedroom'),'غرفة النوم الرئيسية'],[G('g-bathroom'),'الحمام الرئيسي'],[G('g-tower'),'البرج من الخارج']]),
desc:'195م عند سعيد، ألترا سوبر لوكس وريسبشن كبير.',
feats:['مساحة عائلية واسعة 195 مترًا','تشطيب ألترا سوبر لوكس','قرب شارع سعيد الرئيسي','ريسبشن كبير للضيوف']},
{ref:'BDR-005',title:'شقة بالاستاد العمومي — الدور الثالث',area:'الاستاد',type:'شقة',deal:'sale',size:155,floor:'الثالث',finish:'ألترا سوبر لوكس',price:null,date:'8 ديسمبر 2026',isNew:false,featured:true,
img:P(5),
gal:gal([[P(5),'الشقة من الداخل'],[G('g-living2'),'منطقة المعيشة'],[G('g-bedroom'),'غرفة النوم'],[G('g-kitchen2'),'المطبخ'],[G('g-bathroom'),'الحمام']]),
desc:'155م بالاستاد العمومي، الدور الثالث، ألترا سوبر لوكس.',
feats:['الدور الثالث المميز','على الاستاد العمومي مباشرة','تشطيب ألترا سوبر لوكس','مساحة مريحة للعائلة']},
{ref:'BDR-006',title:'عمارة كاملة 7 أدوار — ناصية',area:'طنطا',type:'عمارة',deal:'sale',size:120,floor:'7 أدوار',finish:'سوبر لوكس',price:null,date:'6 ديسمبر 2026',isNew:false,featured:true,
img:P(6),
gal:gal([[P(6),'واجهة العمارة'],[G('g-building'),'زاوية أخرى للواجهة'],[G('g-living'),'نموذج لتشطيب الوحدات'],[G('g-bedroom2'),'غرفة نوم بإحدى الوحدات'],[G('g-kitchen2'),'مطبخ بإحدى الوحدات']]),
desc:'عمارة 7 أدوار ناصية، سوبر لوكس، كاملة العدادات.',
feats:['ناصية على شارعين','كاملة العدادات: كهرباء ومياه وغاز','تشطيب سوبر لوكس','عائد استثماري من عدة وحدات','إمكانية إدارة التأجير مع الشركة']},
{ref:'BDR-007',title:'شقة بشارع البحر — تقسيط متاح',area:'شارع البحر',type:'شقة',deal:'sale',size:170,floor:'',finish:'',price:null,date:'5 ديسمبر 2026',isNew:false,featured:false,
img:P(7),
gal:gal([[P(7),'الشقة من الداخل'],[G('g-living'),'الريسبشن'],[G('g-kitchen2'),'المطبخ'],[G('g-bedroom2'),'غرفة النوم'],[G('g-bathroom'),'الحمام']]),
desc:'170م بشارع البحر. تقسيط جزء من الثمن متاح.',
feats:['شارع البحر الرئيسي الراقي','إمكانية تقسيط جزء من الثمن','مساحة واسعة 170 مترًا','موقع لا يتكرر']},
{ref:'BDR-008',title:'شقة بالسريع العمومي — 2 أسانسير',area:'السريع',type:'شقة',deal:'sale',size:200,floor:'برج حديث',finish:'نصف تشطيب',price:null,date:'نوفمبر 2026',isNew:false,featured:false,
img:P(8),
gal:gal([[P(8),'الشقة نصف تشطيب'],[G('g-tower'),'البرج من الخارج'],[G('g-living'),'تصور للريسبشن بعد التشطيب'],[G('g-bedroom'),'تصور لغرفة النوم بعد التشطيب'],[G('g-bathroom'),'تصور للحمام بعد التشطيب']]),
desc:'200م بالسريع العمومي نصف تشطيب، برج بـ2 أسانسير.',
feats:['200 متر كاملة','2 أسانسير بالبرج','نصف تشطيب — حرية كاملة في التصميم','على السريع العمومي']},
{ref:'BDR-009',title:'محل تجاري ناصية بحسن رضوان',area:'حسن رضوان',type:'محل',deal:'rent',size:60,floor:'أرضي — ناصية',finish:'',price:20000,rent:true,date:'نوفمبر 2026',isNew:false,featured:false,
img:P(9),
gal:gal([[P(9),'واجهة المحل'],[G('g-shop'),'المحل من الداخل']]),
desc:'محل 60م ناصية بحسن رضوان. 20,000 ج/شهريًا.',
feats:['ناصية بواجهة على شارعين','موقع تجاري حيوي بحسن رضوان','جاهز للنشاط التجاري','إيجار معلن: 20,000 جنيه شهريًا']}
];
