// Arabic / English toggle. Translates the whole UI (DOM text, tooltips, placeholders, element names, section-canvas labels)
// without touching viewer logic. English stays the source text; Arabic is applied on top and reverted when switched back.
(function(){
'use strict';
var LS='tank_lang',lang='en';
try{lang=localStorage.getItem(LS)==='ar'?'ar':'en';}catch(e){}
// ---- whole-string dictionary (exact match after trim) ---------------------------------
var X={
'Alex West Survey Team':'فريق المساحة – غرب الإسكندرية',
'Alex West – Aeration Tank':'غرب الإسكندرية – خزان التهوية',
'Aeration Tank Viewer':'عارض خزان التهوية',
'Preliminary model – verify against the signed drawings before setting out':'نموذج مبدئي – يُرجى مطابقته على اللوحات المعتمدة قبل التوقيع المساحي في الموقع',
'3D':'ثلاثي الأبعاد','Plan':'مسقط','Fit':'ملاءمة','Snap':'التقاط','Walk':'تجوّل','Section':'قطاع','My location':'موقعي','Layers ▾':'الطبقات ▾',
'Layers':'الطبقات','Display':'العرض','Coordinates':'الإحداثيات','Go to point':'الانتقال إلى نقطة','Go':'اذهب','Exit':'خروج',
'Orthographic camera':'كاميرا متعامدة','Vertical exaggeration':'المبالغة الرأسية','Cut at level (Z)':'قص عند المنسوب (Z)',
'Show / hide':'إظهار / إخفاء','Follow me':'تتبّعني',
'Click any point of the model for E, N, Z. Click a second point for distance. Z = drawing level (raft top +1.15).':'اضغط أي نقطة على النموذج لمعرفة E وN وZ. اضغط نقطة ثانية لقياس المسافة. Z = المنسوب حسب اللوحات (سطح اللبشة +1.15).',
'Hover or tap near a corner, centre, edge middle or edge: the marker shows the exact point and its E, N, Z.':'مرّر المؤشر أو المس بالقرب من ركن أو مركز أو منتصف حافة أو حافة: يعرض المؤشر النقطة الدقيقة وإحداثياتها E وN وZ.',
'drag = look · W A S D / arrows = move · Q E = down / up · Shift = fast · double-click = go there · walls are solid: hide a layer to walk through it':'اسحب = نظر · W A S D / الأسهم = حركة · Q E = هبوط / صعود · Shift = سريع · نقر مزدوج = الانتقال إلى النقطة · الحوائط صلبة: أخفِ الطبقة للعبور منها',
'Snap to endpoints, midpoints, centres and edges':'الالتقاط إلى نهايات ومنتصفات الحواف والمراكز والحواف',
'Walk through the model (walls are solid; hide a layer to walk through it)':'التجوّل داخل النموذج (الحوائط صلبة؛ أخفِ الطبقة للعبور من خلالها)',
'Draw a section line':'ارسم خط قطاع','Show my position on the model':'إظهار موقعي على النموذج','Close':'إغلاق','Look the other way':'عكس اتجاه النظر',
'Easting':'الإحداثي الشرقي (E)','Northing':'الإحداثي الشمالي (N)',
// layers
'Raft (top +1.15)':'اللبشة (منسوب السطح +1.15)','PCC (blinding)':'الخرسانة العادية (طبقة النظافة)',
'Baffle walls':'حوائط التحويل (بافل)','Columns C3 (baffles)':'أعمدة C3 (بافل)',
'Inlet channels (north, west leg, T2 troughs, north end wall)':'قنوات الدخول (الشمالية، الضلع الغربي، مزاريب T2، الجدار الطرفي الشمالي)',
'Outlet channels (south, T1 troughs, south end wall)':'قنوات الخروج (الجنوبية، مزاريب T1، الجدار الطرفي الجنوبي)',
'Distribution chamber (plan walls; top level assumed)':'غرفة التوزيع (حوائط من المسقط؛ منسوب القمة مفترض)',
'Handrail (plan position; height assumed)':'الدرابزين (الموضع من المسقط؛ الارتفاع مفترض)',
'Channel supports':'دعامات القنوات','Grids 1–10 / A–F':'المحاور 1–10 / A–F','Control points P01, P21, P36, P49':'نقاط التحكم P01 وP21 وP36 وP49',
// popup / measuring
'From previous point':'من النقطة السابقة','Horizontal':'المسافة الأفقية','Slope dist.':'المسافة المائلة','Lat':'خط العرض','Lon':'خط الطول','Local x,y':'x,y المحلي',
'Copy E,N,Z':'نسخ E,N,Z','Clear points':'مسح النقاط','Copied':'تم النسخ','Surface point':'نقطة على السطح','Surface':'سطح',
'Endpoint':'نهاية','Center':'مركز','Midpoint':'منتصف','On edge':'على الحافة','On line':'على الخط',
'fit cm':'الفرق (سم)',
// messages
'Enter E and N':'أدخل الإحداثيين E وN','Point is outside the model footprint':'النقطة خارج حدود النموذج',
'Location permission was denied. Allow location for this site in the browser settings, then try again.':'تم رفض إذن الموقع. اسمح بالموقع لهذا الموقع الإلكتروني من إعدادات المتصفح ثم أعد المحاولة.',
'Position unavailable. Move to an open area and try again.':'تعذّر تحديد الموقع. انتقل إلى مكان مكشوف وأعد المحاولة.',
'Timed out waiting for a position.':'انتهت مهلة انتظار تحديد الموقع.','Location error':'خطأ في تحديد الموقع',
'This browser does not support location.':'هذا المتصفح لا يدعم تحديد الموقع.','Locating…':'جارٍ تحديد الموقع…',
'Phone GPS is only about ±3–10 m. Use it to find your way, not for setting out.':'دقة GPS في الهاتف نحو ±3–10 م فقط. استخدمه للاسترشاد بالمكان وليس للتوقيع المساحي.',
// section tool
'Z×':'Z×','1 (true)':'1 (حقيقي)','Depth':'العمق','Flip':'عكس','Draw section: pick 2 points':'ارسم قطاعًا: اختر نقطتين',
'or type the two end points (E, N)':'أو اكتب إحداثيات نقطتي النهاية (E, N)','Create section':'إنشاء القطاع','Along axis':'على امتداد المحور',
'Start E':'بداية E','Start N':'بداية N','End E':'نهاية E','End N':'نهاية N',
'Pick the start point… (tap again to cancel)':'اختر نقطة البداية… (المس مرة أخرى للإلغاء)','Pick the end point…':'اختر نقطة النهاية…',
'Tap the model for the start point, then for the end point. Snap picks exact corners.':'المس النموذج لتحديد نقطة البداية ثم نقطة النهاية. الالتقاط يحدد الأركان بدقة.',
'Enter all four numbers (E, N for both points).':'أدخل الأرقام الأربعة (E وN للنقطتين).','The two points are too close.':'النقطتان متقاربتان جدًا.',
'Move over the section. Snap works on the cut outline.':'حرّك المؤشر فوق القطاع. الالتقاط يعمل على حدود القطع.',
'Click a second point to measure.':'اضغط نقطة ثانية للقياس.',
'Section A – B':'القطاع A – B','Level (m)':'المنسوب (م)','+1.15 raft top':'+1.15 سطح اللبشة'
};
// ---- element names (data.js) -------------------------------------------------------
var NAMES=[
[/^Wall (W[\w-]+) west end \(T1\)$/,'الجدار $1 – الطرف الغربي (T1)'],
[/^Wall (W[\w-]+) east end \(T1\)$/,'الجدار $1 – الطرف الشرقي (T1)'],
[/^Wall (W[\w-]+) centre west$/,'الجدار $1 – الوسط (غرب)'],
[/^Wall (W[\w-]+) centre east$/,'الجدار $1 – الوسط (شرق)'],
[/^Wall (W-[A-F]) (T[12]) @(\d+)$/,'الجدار $1 ($2) عند $3'],
[/^End wall north \(0\.80, top \+8\.65, trough openings\)$/,'الجدار الطرفي الشمالي (0.80، القمة +8.65، فتحات المزاريب)'],
[/^End wall south \(0\.80, top \+8\.20, trough openings\)$/,'الجدار الطرفي الجنوبي (0.80، القمة +8.20، فتحات المزاريب)'],
[/^Baffle wall bay (\d+) no\.(\d+)$/,'حائط تحويل – باكية $1، رقم $2'],
[/^C3 columns bay (\d+) no\.(\d+)$/,'أعمدة C3 – باكية $1، رقم $2'],
[/^Raft sloped (\d+)$/,'لبشة مائلة $1'],[/^PCC sloped (\d+)$/,'خرسانة عادية مائلة $1'],
[/^Inlet channel \(north\) floor$/,'قناة الدخول (الشمالية) – الأرضية'],
[/^Inlet channel \(north\) outer wall$/,'قناة الدخول (الشمالية) – الجدار الخارجي'],
[/^Inlet channel \(north\) cap slab$/,'قناة الدخول (الشمالية) – بلاطة الغطاء'],
[/^Inlet channel \(north\) supports$/,'قناة الدخول (الشمالية) – الدعامات'],
[/^Outlet channel \(south\) floor$/,'قناة الخروج (الجنوبية) – الأرضية'],
[/^Outlet channel \(south\) outer wall$/,'قناة الخروج (الجنوبية) – الجدار الخارجي'],
[/^Outlet channel \(south\) cap slab$/,'قناة الخروج (الجنوبية) – بلاطة الغطاء'],
[/^Outlet channel \(south\) supports$/,'قناة الخروج (الجنوبية) – الدعامات'],
[/^Outlet channel end walls \(west = W4 stem, east x ([\d. ]+)\.\.([\d.]+)\)$/,'الجدران الطرفية لقناة الخروج (الغرب = ساق W4، الشرق x $1..$2)'],
[/^Outer channel NW corner \+ west leg floor$/,'القناة الخارجية – الركن الشمالي الغربي + الضلع الغربي – الأرضية'],
[/^Outer channel NW corner \+ west leg outer wall$/,'القناة الخارجية – الركن الشمالي الغربي + الضلع الغربي – الجدار الخارجي'],
[/^Outer channel NW corner \+ west leg cap slab$/,'القناة الخارجية – الركن الشمالي الغربي + الضلع الغربي – بلاطة الغطاء'],
[/^Outer channel west leg supports$/,'القناة الخارجية – الضلع الغربي – الدعامات'],
[/^Outlet channel west connection wall \(curved, joins x ([\d. ]+)\.\.([\d.]+) outlet channel\)$/,'جدار الوصلة الغربية لقناة الخروج (منحنٍ، يتصل بقناة الخروج عند x $1..$2)'],
[/^Distribution chamber \(walls \+ base slab\)$/,'غرفة التوزيع (حوائط + بلاطة القاعدة)'],
[/^Handrail \(plan HANDRAIL PL; height ([\d.]+) assumed\)$/,'الدرابزين (من المسقط HANDRAIL PL؛ الارتفاع $1 مفترض)']
];
// ---- phrase rules for dynamic strings (applied in order) ----------------------------
var P=[
['Alex West Survey Team','فريق المساحة – غرب الإسكندرية'],['Alex West – Aeration Tank','غرب الإسكندرية – خزان التهوية'],
['Section · looking ','قطاع · النظر نحو '],[' · length ',' · الطول '],
['Station ','المحطة '],['Dimension: horizontal ','البعد: أفقي '],[' · vertical ',' · رأسي '],[' · distance ',' · مسافة '],[' · slope ',' · ميل '],
['Vertical scale ×','المقياس الرأسي ×'],[' (not true scale)',' (ليس بالمقياس الحقيقي)'],
['Rotation ','الدوران '],[' · scale ',' · المقياس '],[' · max residual ',' · أقصى فرق متبقٍّ '],
[' (Location needs an https link.)',' (تحديد الموقع يتطلب رابطًا https.)'],
['Inside the tank footprint · surface level ','داخل حدود الخزان · منسوب السطح '],['Outside the tank footprint','خارج حدود الخزان'],
['south of row ','جنوب الصف '],['north of row ','شمال الصف '],['west of axis ','غرب المحور '],['east of axis ','شرق المحور '],
['rows ','الصفوف '],['axes ','المحاور '],
['Axis ','المحور '],[' (vertical)',' (رأسي)'],[' (horizontal)',' (أفقي)'],
['Snap: ','التقاط: '],['Surface point','نقطة على السطح'],
['Endpoint','نهاية'],['Midpoint','منتصف'],['Center','مركز'],['On edge','على الحافة'],['On line','على الخط']
];
// per-site additions (optional): window.TANK_I18N_EXTRA = {X:{}, NAMES:[[re,repl]], P:[[from,to]]} loaded before this file
(function(){var E=window.TANK_I18N_EXTRA;if(!E)return;if(E.X)for(var k in E.X)X[k]=E.X[k];
 if(E.NAMES)E.NAMES.forEach(function(r){NAMES.unshift(r);});if(E.P)P.unshift.apply(P,E.P);})();
var NAMES_G=NAMES.map(function(r){return [new RegExp(r[0].source.replace(/^\^/,'').replace(/\$$/,''),'g'),r[1]];});
var UNIT=[[/(\d) m\/s/g,'$1 م/ث'],[/(\d) m(?![\w\/])/g,'$1 م'],[/(\d) cm(?!\w)/g,'$1 سم']];
var LRUN=/[A-Za-z0-9+\-–−.°×\/@%][A-Za-z0-9+\-–−.,°×\/@%:#]*(?: +[A-Za-z0-9+\-–−.°×\/@%][A-Za-z0-9+\-–−.,°×\/@%:#]*)*/g;
function iso(o){return /[\u0600-\u06FF]/.test(o)?o.replace(LRUN,function(m){return '\u2066'+m.replace(/ +/g,'\u00A0')+'\u2069';}):o;}
function tr(s,raw){var o=tr0(s);return(raw||o===s)?o:iso(o);}
function tr0(s){
 if(lang!=='ar'||typeof s!=='string')return s;
 var t=s.trim();if(!t)return s;
 if(X.hasOwnProperty(t))return s.replace(t,X[t]);
 for(var i=0;i<NAMES.length;i++)if(NAMES[i][0].test(t))return s.replace(t,t.replace(NAMES[i][0],NAMES[i][1]));
 var o=s,ch=false;
 for(var j=0;j<P.length;j++)if(o.indexOf(P[j][0])>=0){o=o.split(P[j][0]).join(P[j][1]);ch=true;}
 for(var q=0;q<NAMES_G.length;q++){var o2=o.replace(NAMES_G[q][0],NAMES_G[q][1]);if(o2!==o){o=o2;ch=true;}}
 if(ch||/\d (m|cm)\b/.test(o))for(var k=0;k<UNIT.length;k++)o=o.replace(UNIT[k][0],UNIT[k][1]);
 return o;
}
window.tankTr=tr;
// ---- DOM -----------------------------------------------------------------------------
var TXT=new WeakMap(),ATT=new WeakMap(),busy=false;
function doText(n){
 var r=TXT.get(n),d=n.data;
 if(r&&d===r.out){ if(lang!=='ar'){n.data=r.src;TXT.delete(n);} return; }
 if(lang!=='ar')return;
 var o=tr(d);if(o!==d){TXT.set(n,{src:d,out:o});n.data=o;}
}
function doAttrs(el){
 ['title','placeholder','data-t'].forEach(function(a){
  if(!el.hasAttribute||!el.hasAttribute(a))return;
  var m=ATT.get(el)||{},v=el.getAttribute(a),r=m[a];
  if(r&&v===r.out){ if(lang!=='ar'){el.setAttribute(a,r.src);delete m[a];} return; }
  if(lang!=='ar')return;
  var o=tr(v);if(o!==v){m[a]={src:v,out:o};ATT.set(el,m);el.setAttribute(a,o);}
 });
}
function walk(root){
 if(root.nodeType===3){doText(root);return;}
 if(root.nodeType!==1)return;
 if(root.tagName==='SCRIPT'||root.tagName==='STYLE'||root.tagName==='CANVAS')return;
 doAttrs(root);
 for(var c=root.firstChild;c;c=c.nextSibling)walk(c);
}
function runAll(){busy=true;try{walk(document.documentElement);}finally{busy=false;}}
var mo=new MutationObserver(function(ms){
 if(busy)return;busy=true;
 try{ms.forEach(function(m){
  if(m.type==='characterData')doText(m.target);
  else if(m.type==='attributes')doAttrs(m.target);
  else m.addedNodes.forEach(walk);
 });}finally{busy=false;}
 mo.takeRecords();
});
// ---- canvas text (section drawing) ---------------------------------------------------
var P2D=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
if(P2D){['fillText','strokeText','measureText'].forEach(function(f){var o=P2D[f];P2D[f]=function(t){var a=arguments;if(lang==='ar'&&typeof t==='string'){a=Array.prototype.slice.call(arguments);a[0]=tr(t,true);}return o.apply(this,a);};});}
// ---- apply / button ---------------------------------------------------------------------
function css(){
 var s=document.createElement('style');
 s.textContent='body.ar{direction:rtl}body.ar #top{direction:ltr}body.ar #brand{direction:rtl}body.ar #tools{direction:ltr}body.ar #tools button{padding:6px 9px;font-size:13px}'
 +'body.ar canvas,body.ar input,body.ar select,body.ar table,body.ar .gr input{direction:ltr}'
 +'body.ar input[type=text],body.ar input:not([type]){text-align:left}'
 +'body.ar table{text-align:right}body.ar .row b,body.ar .opt b{unicode-bidi:plaintext}body.ar .opt b{text-align:left}'
 +'body.ar #pop,body.ar #panel,body.ar #brand,body.ar #secp .sh,body.ar #secr{text-align:right}'
 +'body.ar button,body.ar .small,body.ar #brand{font-family:system-ui,"Segoe UI",Tahoma,"Noto Naskh Arabic",sans-serif}';
 document.head.appendChild(s);
}
function fitPanel(){ // keep the side panel below the toolbar when the toolbar wraps onto a second row
 var t=document.getElementById('tools'),p=document.getElementById('panel');if(!t||!p)return;
 var top=Math.max(68,Math.ceil(t.getBoundingClientRect().bottom+8));
 p.style.top=top+'px';p.style.maxHeight='calc(100% - '+(top+12)+'px)';
}
function apply(){
 document.body.classList.toggle('ar',lang==='ar');
 document.documentElement.lang=lang;
 var b=document.getElementById('blang');if(b){b.textContent=lang==='ar'?'EN':'عربي';b.title=lang==='ar'?'Switch to English':'التبديل إلى العربية';b.setAttribute('data-keep','1');}
 runAll();fitPanel();
 try{window.dispatchEvent(new Event('resize'));}catch(e){}
}
function init(){
 css();
 var tools=document.getElementById('tools');
 if(tools&&!document.getElementById('blang')){var b=document.createElement('button');b.id='blang';var tg=document.getElementById('tg');tools.insertBefore(b,tg||null);}
 var bl=document.getElementById('blang');
 bl.onclick=function(){lang=lang==='ar'?'en':'ar';try{localStorage.setItem(LS,lang);}catch(e){}apply();redrawSection();};
 mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','data-t']});
 apply();
 window.addEventListener('resize',fitPanel);setTimeout(fitPanel,300);setTimeout(fitPanel,1500);
}
function redrawSection(){ // repaint canvas-based section labels in the new language
 try{var s=document.getElementById('secfit');if(s&&document.getElementById('secp')&&getComputedStyle(document.getElementById('secp')).display!=='none'){window.dispatchEvent(new Event('resize'));}}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
