/* app-slot.js (v2: rich home, day strip) — slot-based booking flow (clinic, court).
   Same 7 screens as the hotel flow: search → results → detail → cart → done → track → admin.
   Data comes from window.VENUE (mode:'slot') and persistence goes through store.js. */
(function () {
'use strict';
var V = window.VENUE, C = V.currency, root = document.getElementById('app');
var P = V.palette, R = document.documentElement.style;
R.setProperty('--bg', P.bg); R.setProperty('--surface', P.surface); R.setProperty('--ink', P.ink);
R.setProperty('--muted', P.muted); R.setProperty('--brand', P.brand); R.setProperty('--brand-2', P.brand2);
R.setProperty('--accent', P.accent); R.setProperty('--soft', P.soft); R.setProperty('--line', P.line);
R.setProperty('--brand-ink', '#fff'); R.setProperty('--display', '"El Messiri",Tajawal,sans-serif');
R.setProperty('--dw', '700'); R.setProperty('--body', 'Tajawal,sans-serif');

var RES = V.resources || V.doctors || [], SVC = V.services || [];
var UNIT_WORD = V.unitWord || 'الموعد';
var RES_WORD = V.resWord || 'المكان';

function pad(n){return n<10?'0'+n:''+n;}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function parse(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function addDays(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);}
function today(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate());}
var DF=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var MF=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function money(n){return Number(n).toLocaleString('en-US')+' '+C;}
function fdate(s){var d=parse(s);return DF[d.getDay()]+' '+d.getDate()+' '+MF[d.getMonth()];}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
function q(sel,el){return (el||document).querySelector(sel);}
function tmin(t){var p=String(t).split(':');return (+p[0])*60+(+p[1]||0);}
function route(){var h=location.hash.replace(/^#/,'')||'/';var i=h.indexOf('?'),path=i<0?h:h.slice(0,i),qs=i<0?'':h.slice(i+1);return {path:path,q:new URLSearchParams(qs)};}
function go(p){location.hash='#'+p;}
function resOf(id){return RES.filter(function(x){return x.id===id;})[0];}
function svcOf(id){return SVC.filter(function(x){return x.id===id;})[0];}
function priceOf(svc,res){return (svc&&svc.price)||(res&&res.price)||0;}

/* deterministic demo availability: a slot is "closed" by the venue on some days */
function demoClosed(rid,d,t){
  var s=rid+'|'+d+'|'+t,h=0;
  for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;
  return h%9===0;
}
function isPast(d,t){
  var now=new Date(), day=parse(d);
  if(day<today())return true;
  if(day.getTime()===today().getTime()){var cur=now.getHours()*60+now.getMinutes();return tmin(t)<=cur;}
  return false;
}
function busy(all,rid,d,t){
  return all.some(function(b){return b.unit_id===rid&&b.start_date===d&&b.slot===t&&b.status!=='rejected';});
}
function free(all,rid,d,t){return !isPast(d,t)&&!demoClosed(rid,d,t)&&!busy(all,rid,d,t);}

function personCard(x){
  var av=x.photo
    ? '<div class="wimg" style="background-image:url(\''+x.photo+'\')"></div>'
    : '<div class="avt">'+esc(String(x.name||'?').replace(/^(د\.|ملعب)\s*/,'').charAt(0))+'</div>';
  return '<div class="card who">'+av+'<div class="wn"><b>'+esc(x.name)+'</b><small>'+esc(x.title||'')+'</small></div></div>';
}
function cart(){try{return JSON.parse(sessionStorage.getItem('bk_cart_slot')||'null');}catch(e){return null;}}
function setCart(c){sessionStorage.setItem('bk_cart_slot',JSON.stringify(c));}

function top(back){
  return '<header class="top"><a class="tb" href="'+(back||'#/')+'" aria-label="رجوع">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></a>'+
    '<span class="tn">'+esc(V.name)+'</span>'+
    '<a class="tb" href="tel:+201000889309" aria-label="اتصال">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5c0-1 1-2 2-2h2l2 5-2 1c1 3 3 5 6 6l1-2 5 2v2c0 1-1 2-2 2C10 21 3 14 3 6z"/></svg></a>' +
    
    '<a class="tb" target="_blank" rel="noopener" href="https://wa.me/'+V.whatsapp+'" aria-label="واتساب">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/></svg></a></header>';
}
function foot(){
  return '<footer class="foot">صفحة تجريبية لنظام الحجز · الصور والأسماء والتقييمات أمثلة · للتواصل والحجز: <a href="tel:+201000889309" style="color:inherit;font-weight:700"><bdi>' + V.phone + '</bdi></a></footer>';
}

var MENU=V.menu||[], PK=V.packages||[];
var DSTEPS=[['اختار الخدمة','من القايمة، وشوف المدة والسعر.'],['اختار '+(V.resWord||'الموعد')+' والوقت','وشوف الأوقات المتاحة على طول.'],['أكد الحجز','بعربون صغير، والباقي '+(V.policies.pay||'في المكان').replace(/^الباقي /,'')+'.']];
var DFAQ=[['أقدر ألغي أو أغيّر الموعد؟',V.policies.cancel],['بدفع إيه وقت الحجز؟','عربون '+Math.round(V.policies.deposit*100)+'% بس. '+V.policies.pay+'.'],['الحجز بيتأكد إزاي؟','بيوصلك رقم حجز، وبنأكد معاك على واتساب.']];
var STAR='<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>';
function waLink(t){return 'https://wa.me/'+V.whatsapp+'?text='+encodeURIComponent(t);}
function d1(){return iso(addDays(today(),1));}
(function(){var st=document.createElement('style');st.textContent=[
'.sx-days{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;scrollbar-width:none}.sx-days::-webkit-scrollbar{display:none}.sx-day{flex:none;min-width:58px;text-align:center;padding:8px 6px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none}.sx-day small{display:block;font-size:11.5px;color:var(--muted)}.sx-day b{font-size:17px}.sx-day.on{background:var(--brand);border-color:var(--brand);color:#fff}.sx-day.on small{color:#fff;opacity:.85}',
'.sx h2{font-family:var(--display);font-size:21px;margin:0 0 4px}.sx>p{margin:0 0 12px;color:var(--muted);font-size:14px}.sx{margin-top:26px}',
'.sx-qa{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;margin-top:14px}.sx-qa a{display:flex;justify-content:center;padding:12px 8px;border-radius:99px;font-weight:800;font-size:14px;text-decoration:none;background:var(--surface);border:1px solid var(--line);color:var(--ink)}.sx-qa a.p{background:var(--brand);color:#fff;border-color:var(--brand)}.sx-qa a.w{background:#e8f8ee;color:#157a3c;border-color:#bfe8cd}',
'.sx-menu{background:var(--surface);border:1px solid var(--line);border-radius:20px;overflow:hidden}.sx-mh{display:flex;align-items:center;gap:8px;padding:12px 16px;background:var(--soft);font-weight:800;color:var(--brand)}',
'.sx-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-top:1px solid var(--line);text-decoration:none;color:var(--ink)}.sx-row small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px}.sx-row b.pr{color:var(--brand);white-space:nowrap}',
'.sx-row i{font-style:normal;font-size:11px;background:var(--brand);color:#fff;padding:2px 8px;border-radius:99px;margin-inline-start:6px}',
'.sx-st{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:640px){.sx-st{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}}',
'.sx-sc{display:flex;flex-direction:column;justify-content:center;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:14px 16px;text-decoration:none;color:var(--ink)}',
'.sx-sc .ph{height:120px;border-radius:14px;background-color:var(--soft);background-size:cover;background-position:center;margin-bottom:10px}',
'.sx-sc b{display:block}.sx-sc small{display:block;color:var(--muted);font-size:12.5px;margin:2px 0 6px;line-height:1.6}.sx-tg{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.sx-tg span{font-size:11.5px;background:var(--soft);color:var(--brand);padding:3px 9px;border-radius:99px;font-weight:700}',
'.sx-sc .nx{font-size:12.5px;font-weight:800;color:var(--brand)}',
'.sx-pk{display:grid;gap:12px}.sx-pc{border-radius:20px;padding:18px;background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff}.sx-pc h3{margin:0;font-family:var(--display);font-size:20px}.sx-pc b{display:block;margin:2px 0 10px;opacity:.9}.sx-pc ul{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:5px;font-size:14px}.sx-pc li:before{content:"✓ "}',
'.sx-pc a{display:inline-block;background:#fff;color:var(--brand);font-weight:800;padding:10px 16px;border-radius:99px;text-decoration:none}',
'.sx-3{display:grid;gap:10px}.sx-3 div{display:flex;gap:12px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px}.sx-3 em{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800}.sx-3 span{display:block;color:var(--muted);font-size:13.5px}',
'.sx-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sx-g div{height:130px;border-radius:16px;background-size:cover;background-position:center}',
'.sx-f details{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:8px}.sx-f summary{font-weight:800;cursor:pointer}.sx-f p{margin:8px 0 0;color:var(--muted);font-size:14px}',
'.sx-cta{margin-top:26px;border-radius:22px;padding:20px;background:var(--ink);color:#fff;text-align:center}.sx-cta h2{font-family:var(--display);margin:0 0 6px}.sx-cta p{margin:0 0 14px;opacity:.85}.sx-cta a{display:inline-block;margin:3px;padding:12px 18px;border-radius:99px;font-weight:800;text-decoration:none;background:#fff;color:var(--ink)}.sx-cta a.w{background:#25d366;color:#053b1a}',
'.sx-sales{margin-top:18px;border:1.5px dashed var(--brand);border-radius:16px;padding:14px;background:var(--soft);font-size:13.5px;line-height:1.8}.sx-sales b{color:var(--brand)}.sx-sales a{display:inline-block;margin-top:6px;font-weight:800;color:var(--brand)}',
'.sx-bar{position:fixed;left:0;right:0;bottom:0;max-width:760px;margin:0 auto;z-index:30;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);border-top:1px solid var(--line)}.sx-bar a{display:flex;justify-content:center;padding:12px 6px;border-radius:99px;font-weight:800;font-size:14px;text-decoration:none;background:var(--soft);color:var(--brand)}.sx-bar a.p{background:var(--brand);color:#fff}.sx-bar a.w{background:#25d366;color:#053b1a}',
'.hero .chip,.hero .chip.rate{color:#fff;background:rgba(0,0,0,.42);border-color:rgba(255,255,255,.28)}.hero .chip.rate i{color:#fff;opacity:.85}.sx-row i{white-space:nowrap;display:inline-block;vertical-align:middle}.sx-row>div{min-width:0}',
'@media(min-width:720px){.sx-pk{grid-template-columns:1fr 1fr}.sx-3{grid-template-columns:repeat(3,1fr)}.sx-g{grid-template-columns:repeat(4,1fr)}}'
].join('\n');document.head.appendChild(st);})();

function vSearch(){
  var g=V.gallery||[];
  var groups={},order=[];
  SVC.forEach(function(s){var k=s.cat||s.menu||'_';if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push(s);});
  var gname=function(k){var m=(V.menu||[]).concat(V.cats||[]).filter(function(x){return x.id===k;})[0];return m?m.name:'الخدمات والأسعار';};
  var menu=order.map(function(k){
    return (order.length>1?'<div class="sx-mh">'+esc(gname(k))+'</div>':'')+groups[k].map(function(s){
      return '<a class="sx-row" href="#/search?s='+s.id+'&d='+d1()+'&r=any"><div><b>'+esc(s.name)+(s.badge?'<i>'+esc(s.badge)+'</i>':'')+'</b><small>'+(s.dur?s.dur+' دقيقة · ':'')+esc(s.desc||'')+'</small></div><b class="pr">'+(s.price?money(s.price):'احجز ›')+'</b></a>';}).join('');
  }).join('');
  var gl0=V.gallery||[]; var allPic=RES.length>0&&RES.every(function(x,i){return (x.photo&&gl0.indexOf(x.photo)>-1)||gl0[i];});
  var staff=RES.map(function(x,ix){
    var nx=(x.slots||[]).filter(function(t){return !isPast(d1(),t);})[0]||(x.slots||[])[0]||'';
    var gl=V.gallery||[], pic=!allPic?'':((x.photo&&gl.indexOf(x.photo)>-1)?x.photo:(gl[ix]||'')); var ph=pic?'<div class="ph" style="background-image:url(\''+pic+'\')"></div>':'';
    return '<a class="sx-sc" href="#/search?s='+SVC[0].id+'&d='+d1()+'&r='+x.id+'">'+ph+'<b>'+esc(x.name)+'</b><small>'+esc(x.title)+' · '+STAR.replace('class="ic"','class="ic" style="width:12px;height:12px;color:#e0a100"')+x.rating+'</small><div class="sx-tg">'+(x.tags||[]).map(function(t){return '<span>'+esc(t)+'</span>';}).join('')+'</div><small>'+esc(x.bio||'')+'</small><span class="nx">أقرب موعد بكرة '+nx+'</span></a>';
  }).join('');
  var svOpts=SVC.map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+' · '+s.dur+' دقيقة · '+money(s.price)+'</option>';}).join('');
  return top('#/')+
  '<section class="hero"><div class="himg" style="background-image:url(\''+g[0]+'\')"></div><div class="hshade"></div>'+
  '<div class="hin"><span class="kind">'+V.kind+'</span><h1>'+esc(V.name)+'</h1><p class="tag">'+esc(V.tagline)+'</p>'+
  '<div class="meta"><span class="chip rate">'+STAR+V.rating+' <i>('+V.reviews+')</i></span><span class="chip">'+esc(V.area)+'</span><span class="chip">'+esc(V.hours)+'</span></div></div></section>'+
  '<main class="sheet" style="padding-bottom:84px">'+
  '<div class="sx-qa"><a class="p" href="#/search?s='+SVC[0].id+'&d='+d1()+'&r=any">احجز دلوقتي</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز موعد في '+V.name)+'">واتساب</a><a href="tel:+201000889309">اتصل</a></div>'+
  '<section class="sx"><h2>'+(SVC.some(function(s){return s.price;})?'الخدمات والأسعار':'اختار نوع الحجز')+'</h2><p>اضغط على أي اختيار وشوف المواعيد المتاحة.</p><div class="sx-menu">'+menu+'</div></section>'+
  '<section class="sx"><h2>اختار '+esc(RES_WORD)+'</h2><p>اضغط على أي واحد وشوف مواعيده.</p><div class="sx-st">'+staff+'</div></section>'+
  (PK.length?'<section class="sx"><h2>باقات</h2><div class="sx-pk">'+PK.map(function(p){return '<div class="sx-pc"><h3>'+esc(p.name)+'</h3><b>'+esc(p.price)+'</b><ul>'+p.items.map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+'</ul><a target="_blank" rel="noopener" href="'+waLink(p.wa)+'">اسأل على واتساب</a></div>';}).join('')+'</div></section>':'')+
  '<section class="sx"><h2>احجز موعدك</h2><p>اختار الخدمة واليوم و'+esc(RES_WORD)+'.</p><div class="card sbox" id="sx-book">'+
    '<label class="fld"><span>الخدمة</span><select id="q_s">'+svOpts+'</select></label>'+
    '<label class="fld"><span>اليوم</span><input id="q_d" type="date" value="'+d1()+'" min="'+iso(today())+'"></label>'+
    '<label class="fld"><span>'+RES_WORD+'</span><select id="q_r"><option value="any">'+(V.anyRes||'أي خبيرة متاحة')+'</option>'+RES.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+'</option>';}).join('')+'</select></label>'+
    '<button class="btn primary wide" data-a="search">اعرض المواعيد المتاحة</button><p class="hint small">الأسعار تجريبية، ومفيش أي دفع على الصفحة دي.</p></div>'+
  '<div class="trust">'+esc(V.policies.cancel)+' · عربون '+Math.round(V.policies.deposit*100)+'% بس</div></section>'+
  '<section class="sx"><h2>الحجز في 3 خطوات</h2><div class="sx-3">'+(V.steps||DSTEPS).map(function(s,i){return '<div><em>'+(i+1)+'</em><div style="border:0;padding:0"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div></div>';}).join('')+'</div></section>'+
  (g.length>1?'<section class="sx"><h2>جولة هنا</h2><div class="sx-g">'+g.map(function(p){return '<div style="background-image:url(\''+p+'\')"></div>';}).join('')+'</div></section>':'')+
  '<section class="sx sx-f"><h2>أسئلة بنسمعها كتير</h2>'+(V.faq||DFAQ).map(function(f){return '<details><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>';}).join('')+'</section>'+
  '<section class="sx-cta"><h2>جاهز تحجز؟</h2><p>احجز من الصفحة أو كلمنا على واتساب.</p><a href="#/search?s='+SVC[0].id+'&d='+d1()+'&r=any">احجز أونلاين</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز موعد في '+V.name)+'">واتساب</a></section>'+
  '<div class="sx-sales"><b>ده نظام حجز جاهز لنشاطك.</b> خدمات وخبيرات ومواعيد وتأكيد على واتساب ولوحة إدارة. <b>300 ج/شهر</b> أو <b>4000 ج مرة واحدة</b>.<br><a target="_blank" rel="noopener" href="'+waLink('السلام عليكم، شفت ديمو نظام حجز المواعيد وعايز أعرف أكتر')+'">اطلبه على واتساب</a></div>'+
  foot()+'</main>'+
  '<nav class="sx-bar"><a class="p" href="#/search?s='+SVC[0].id+'&d='+d1()+'&r=any">احجز</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز موعد في '+V.name)+'">واتساب</a><a href="tel:+201000889309">اتصل</a></nav>';
}

/* ---------- 2. results ---------- */
async function vResults(r){
  var SP='<div style="height:66px"></div>';
  var svc=svcOf(r.q.get('s'))||SVC[0], d=r.q.get('d')||iso(addDays(today(),1)), rid=r.q.get('r')||'any';
  var all=(await DB.list(V.id))||[];
  var list=RES.filter(function(x){return rid==='any'||x.id===rid;});
  var total=0;
  var body=list.map(function(x){
    var slots=(x.slots||[]).slice().sort(function(a,b){return tmin(a)-tmin(b);});
    var chips=slots.map(function(t){
      var ok=free(all,x.id,d,t); if(ok)total++;
      return ok
        ? '<a class="tslot on" href="#/unit/'+x.id+'?s='+svc.id+'&d='+d+'&t='+encodeURIComponent(t)+'">'+t+'</a>'
        : '<span class="tslot off">'+t+'</span>';
    }).join('');
    return '<article class="rcard"><div class="rbody"><div class="rtop"><h3>'+esc(x.name)+'</h3><span class="rate"><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>'+(x.rating||V.rating)+'</span></div>'+
      '<p class="rsub">'+esc(x.title||'')+(x.dur?' · '+x.dur:'')+'</p>'+
      '<div class="tgrid">'+chips+'</div></div></article>';
  }).join('');
  return top('#/')+
  SP+'<main class="sheet narrow"><div class="qbar"><div><b>'+esc(svc.name)+'</b><small>'+fdate(d)+' · '+svc.dur+' دقيقة · '+money(priceOf(svc,list[0]))+'</small></div>'+
  '<a class="btn ghost sm" href="#/">تعديل</a></div>'+'<div class="sx-days">'+[0,1,2,3,4,5,6,7].map(function(n){var dd=addDays(today(),n),k=iso(dd);return '<a class="sx-day'+(k===d?' on':'')+'" href="#/search?s='+svc.id+'&d='+k+'&r='+rid+'"><small>'+(n===0?'النهاردة':DF[dd.getDay()])+'</small><b>'+dd.getDate()+'</b><small>'+MF[dd.getMonth()]+'</small></a>';}).join('')+'</div>'+
  '<p class="hint small">'+total+' '+(V.slotPlural||'مواعيد متاحة')+' في اليوم ده</p>'+
  (total?body:'<div class="card empty">مفيش أوقات متاحة في اليوم ده. جرّب يوم تاني.</div>')+
  foot()+'</main>';
}

/* ---------- 3. detail ---------- */
async function vUnit(r){
  var rid=r.path.split('/')[2], x=resOf(rid); if(!x)return vSearch();
  var svc=svcOf(r.q.get('s'))||SVC[0], d=r.q.get('d')||iso(addDays(today(),1)), t=r.q.get('t')||'';
  var price=priceOf(svc,x), dep=Math.round(price*V.policies.deposit);
  return top('#/search?s='+svc.id+'&d='+d+'&r=any')+
  '<main class="sheet pad0"><div class="gal">'+(V.gallery||[]).map(function(p,i){return '<div class="gshot'+(i===0?' big':'')+'" style="background-image:url(\''+p+'\')"></div>';}).join('')+'</div>'+
  '<div class="pbody"><div class="ptitle"><div><h2>'+esc(svc.name)+'</h2><p class="rsub">'+esc(V.name)+' · '+esc(V.area)+'</p></div>'+
  '<span class="rate big"><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>'+V.rating+' <i>('+V.reviews+')</i></span></div>'+
  '<p class="desc">'+esc(svc.desc||'')+'</p>'+
  personCard(x)+
  '<h4 class="sect">'+UNIT_WORD+'</h4><div class="card sum">'+
    '<div><span>اليوم</span><b>'+fdate(d)+'</b></div>'+
    '<div><span>الساعة</span><b>'+esc(t)+'</b></div>'+
    '<div><span>المدة</span><b>'+svc.dur+' دقيقة</b></div>'+
  '</div>'+
  '<h4 class="sect">مميزات المكان</h4><div class="chips">'+V.amenities.map(function(f){return '<span class="tag soft">'+esc(f)+'</span>';}).join('')+'</div>'+
  '<h4 class="sect">السياسات</h4><div class="card pol"><div><span>المواعيد</span><b>'+esc(V.hours)+'</b></div>'+
  '<div><span>العربون</span><b>'+Math.round(V.policies.deposit*100)+'% دلوقتي</b></div><p>'+esc(V.policies.cancel)+' <em>افتراضي للديمو</em></p></div>'+
  '<h4 class="sect">السعر</h4><div class="card sum">'+
    '<div><span>'+esc(svc.name)+'</span><b>'+money(price)+'</b></div>'+
    '<div class="tot"><span>الإجمالي</span><b>'+money(price)+'</b></div>'+
    ((price>0)?'<div class="dep"><span>العربون المطلوب دلوقتي ('+Math.round(V.policies.deposit*100)+'%)</span><b>'+money(dep)+'</b></div>':'<div class="dep"><span>العربون</span><b>بدون دفع مقدم</b></div>')+
    '<p class="hint small">'+esc(V.policies.pay)+'</p>'+
  '</div>'+foot()+'</div></main>'+
  '<div class="dock"><div class="dk"><div class="dsum"><b>'+money(price)+'</b><small>'+fdate(d)+' · '+esc(t)+'</small></div>'+
  '<button class="btn primary" data-a="add" data-id="'+x.id+'" data-s="'+svc.id+'" data-d="'+d+'" data-t="'+esc(t)+'">احجز الموعد ده</button></div></div>';
}

/* ---------- 4. cart ---------- */
function vCart(){
  var c=cart(); if(!c)return vSearch();
  var SP='<div style="height:66px"></div>';
  var x=resOf(c.res), svc=svcOf(c.svc), price=priceOf(svc,x), dep=Math.round(price*V.policies.deposit);
  return top('#/unit/'+c.res+'?s='+c.svc+'&d='+c.d+'&t='+encodeURIComponent(c.t))+
  SP+'<main class="sheet narrow"><h2 class="h2">حجزك</h2>'+
  '<article class="card line"><div class="limg" style="background-image:url(\''+(x.photo||(V.gallery&&V.gallery[0])||'')+'\')"></div>'+
  '<div class="lbody"><b>'+esc(svc.name)+'</b><small>'+fdate(c.d)+' · '+esc(c.t)+' · '+esc(x.name)+'</small>'+
  '<a class="lnk" href="#/search?s='+c.svc+'&d='+c.d+'&r=any">تغيير</a></div></article>'+
  '<h4 class="sect">بياناتك</h4><div class="card sbox">'+
    '<label class="fld"><span>الاسم</span><input id="f_name" autocomplete="name" placeholder="الاسم بالكامل"></label>'+
    '<label class="fld"><span>الموبايل</span><input id="f_phone" inputmode="tel" placeholder="01xxxxxxxxx"></label>'+
    '<label class="fld"><span>الإيميل (اختياري)</span><input id="f_email" inputmode="email" placeholder="name@mail.com"></label>'+
    '<label class="fld"><span>ملاحظات (اختياري)</span><textarea id="f_notes" rows="2"></textarea></label>'+
  '</div>'+
  '<h4 class="sect">تفصيل السعر</h4><div class="card sum">'+
    '<div><span>'+esc(svc.name)+'</span><b>'+money(price)+'</b></div>'+
    '<div class="tot"><span>الإجمالي</span><b>'+money(price)+'</b></div>'+
    ((price>0)?'<div class="dep"><span>العربون دلوقتي ('+Math.round(V.policies.deposit*100)+'%)</span><b>'+money(dep)+'</b></div>':'<div class="dep"><span>العربون</span><b>بدون دفع مقدم</b></div>')+
    '<p class="hint small">'+esc(V.policies.pay)+' · '+esc(V.policies.cancel)+' <em>افتراضي للديمو</em></p>'+
  '</div>'+
  '<p class="hint small" id="cerr"></p>'+foot()+'</main>'+
  '<div class="dock"><div class="dk"><div class="dsum"><b>'+money(dep)+'</b><small>عربون دلوقتي</small></div>'+
  '<button class="btn primary" data-a="confirm">أكّد الحجز</button></div></div>';
}

/* ---------- 5. done ---------- */
async function vDone(r){
  var code=(r.path.split('/')[2]||'').toUpperCase(), b=await DB.get(code);
  if(!b)return '<main class="sheet"><p class="hint">مفيش حجز بالرقم ده.</p></main>';
  return top('#/')+'<div style="height:66px"></div><main class="sheet narrow"><div class="okh"><div class="okc">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>'+
    '<h2>تم استلام حجزك</h2><p class="hint">'+esc(V.name)+' هيراجع الحجز ويأكدلك على واتساب في أقرب وقت.</p></div>'+
    '<div class="ticket"><span class="tlab">رقم الحجز</span><b class="tcode">'+b.code+'</b>'+
      '<div class="trows"><div><span>الخدمة</span><b>'+esc(b.unit_name)+'</b></div>'+
      '<div><span>اليوم</span><b>'+fdate(b.start_date)+'</b></div>'+
      '<div><span>الساعة</span><b>'+esc(b.slot||'-')+'</b></div>'+
      '<div><span>الاسم</span><b>'+esc(b.guest_name)+'</b></div>'+
      '<div class="tot"><span>الإجمالي</span><b>'+money(b.total)+'</b></div>'+
      '<div><span>العربون</span><b>'+money(b.deposit)+'</b></div></div></div>'+
    '<a class="btn wa wide" target="_blank" rel="noopener" href="https://wa.me/'+V.whatsapp+'?text='+encodeURIComponent('حجز جديد · '+V.name+'\nرقم الحجز: '+b.code+'\n'+b.unit_name+'\n'+b.start_date+' · '+(b.slot||''))+'">أكّد على واتساب</a>'+
    '<div class="two"><a class="btn ghost" href="#/track/'+b.code+'">تتبّع الحجز</a><button class="btn ghost" data-a="ics" data-code="'+b.code+'">ضيفه للتقويم</button></div>'+
    '<p class="mail hint small" id="mail"></p>'+foot()+'</main>';
}

/* ---------- 6. track ---------- */
async function vTrack(r){
  var code=(r.path.split('/')[2]||'').toUpperCase();
  if(!code){
    return top('#/')+'<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">تتبّع حجزك</h2>'+
      '<p class="hint">اكتب رقم الحجز اللي وصلك بعد الحجز.</p><div class="card sbox">'+
      '<label class="fld"><span>رقم الحجز</span><input id="t_code" placeholder="مثال: H4V5L9" style="text-transform:uppercase"></label>'+
      '<button class="btn primary wide" data-a="track">اعرض الحجز</button></div>'+foot()+'</main>';
  }
  var b=await DB.get(code);
  if(!b)return top('#/track')+'<div style="height:66px"></div><main class="sheet narrow"><div class="card empty">مفيش حجز بالرقم ده. راجع الكود، ولو لسه مش لاقيه كلّم المكان.</div></main>';
  var ST={pending:['في انتظار التأكيد','warn'],confirmed:['مؤكد','ok'],rejected:['مرفوض','no']};
  var st=ST[b.status]||ST.pending;
  return top('#/')+'<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">حجز '+b.code+'</h2>'+
    '<div class="tl"><span class="dot on"></span><span class="tlx"><b>اتسجل</b><small>'+new Date(b.created_at).toLocaleDateString('ar-EG')+'</small></span></div>'+
    '<div class="tl"><span class="dot'+(b.status!=='pending'?' on':'')+'"></span><span class="tlx"><b>'+st[0]+'</b><small>'+(b.status==='pending'?'المكان بيراجع الحجز':'اتحدث بواسطة المكان')+'</small></span></div>'+
    '<div class="card sum">'+
      '<div><span>الخدمة</span><b>'+esc(b.unit_name)+'</b></div>'+
      '<div><span>اليوم</span><b>'+fdate(b.start_date)+'</b></div>'+
      '<div><span>الساعة</span><b>'+esc(b.slot||'-')+'</b></div>'+
      '<div class="tot"><span>الإجمالي</span><b>'+money(b.total)+'</b></div>'+
    '</div>'+
    '<a class="btn wa wide" target="_blank" rel="noopener" href="https://wa.me/'+V.whatsapp+'?text='+encodeURIComponent('استفسار عن حجز '+b.code)+'">كلّم المكان على واتساب</a>'+
    '<p class="hint small">الحالة بتتحدث من لوحة الإدارة.</p>'+foot()+'</main>';
}

/* ---------- 7. admin ---------- */
async function vAdmin(){
  var all=(await DB.list(V.id))||[];
  var pending=all.filter(function(b){return b.status==='pending';});
  var conf=all.filter(function(b){return b.status==='confirmed';});
  var rev=conf.reduce(function(s,b){return s+(+b.total||0);},0);
  var d=iso(today());
  var times={}; RES.forEach(function(x){(x.slots||[]).forEach(function(t){times[t]=1;});});
  var TS=Object.keys(times).sort(function(a,b){return tmin(a)-tmin(b);});
  function cell(x,t){
    var b=all.filter(function(z){return z.unit_id===x.id&&z.start_date===d&&z.slot===t&&z.status!=='rejected';})[0];
    if(!b)return '<span class="cell">·</span>';
    var cls=b.status==='confirmed'?' full':' b';
    return '<span class="cell'+cls+'" title="'+esc(b.guest_name)+'">'+esc(b.guest_name.charAt(0))+'</span>';
  }
  return top('#/')+'<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">لوحة الإدارة</h2>'+
    '<p class="hint small">الحجوزات بتتحفظ على السيرفر، وأي حجز جديد بيوصل إشعار على إيميل المكان.</p>'+
    '<div class="kpis"><div class="kpi"><b>'+pending.length+'</b><span>في الانتظار</span></div>'+
    '<div class="kpi"><b>'+conf.length+'</b><span>مؤكد</span></div>'+
    '<div class="kpi"><b>'+money(rev)+'</b><span>إيراد مؤكد</span></div></div>'+
    '<h4 class="sect">جدول اليوم · '+fdate(d)+'</h4><div class="card occwrap"><div class="occ" style="min-width:'+(76+TS.length*44)+'px">'+
      '<div class="occrow head" style="grid-template-columns:76px repeat('+TS.length+',minmax(40px,1fr))"><span></span>'+TS.map(function(t){return '<span>'+t+'</span>';}).join('')+'</div>'+
      RES.map(function(x){return '<div class="occrow" style="grid-template-columns:76px repeat('+TS.length+',minmax(40px,1fr))"><span class="un">'+esc(x.name)+'</span>'+TS.map(function(t){return cell(x,t);}).join('')+'</div>';}).join('')+
    '</div></div>'+
    '<h4 class="sect">حجوزات</h4>'+
    (all.length?all.map(function(b){
      return '<article class="bk '+b.status+'"><div class="bkh"><span class="avs">'+esc(b.guest_name.charAt(0))+'</span>'+
        '<div class="bkn"><strong>'+esc(b.guest_name)+'</strong><small><bdi>'+esc(b.guest_phone)+'</bdi> · '+b.code+'</small></div>'+
        '<span class="stt">'+({pending:'في الانتظار',confirmed:'مؤكد',rejected:'مرفوض'})[b.status]+'</span></div>'+
        '<div class="bkd"><span>'+esc(b.unit_name)+'</span><span>'+fdate(b.start_date)+' · '+esc(b.slot||'')+'</span><span>'+money(b.total)+'</span></div>'+
        '<div class="bka">'+(b.status==='pending'?'<button class="btn ok" data-a="st" data-id="'+b.id+'" data-s="confirmed">تأكيد</button><button class="btn no" data-a="st" data-id="'+b.id+'" data-s="rejected">رفض</button>':'<button class="btn ghost" data-a="st" data-id="'+b.id+'" data-s="pending">رجّعه للانتظار</button>')+
        '<a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/'+(b.guest_phone||'').replace(/^0/,'20')+'?text='+encodeURIComponent('حجز '+b.code)+'">رد على واتساب</a></div></article>';
    }).join(''):'<div class="card empty">مفيش حجوزات لسه. اعمل حجز من الصفحة وهتلاقيه هنا.</div>')+
    foot()+'</main>';
}

/* ---------- router ---------- */
async function render(){
  var r=route(),h;
  if(r.path==='/'||r.path==='')h=vSearch();
  else if(r.path==='/search')h=await vResults(r);
  else if(r.path.indexOf('/unit/')===0)h=await vUnit(r);
  else if(r.path==='/cart')h=vCart();
  else if(r.path.indexOf('/done/')===0)h=await vDone(r);
  else if(r.path.indexOf('/track')===0)h=await vTrack(r);
  else if(r.path==='/admin')h=await vAdmin();
  else h=vSearch();
  root.innerHTML=h;
  window.scrollTo(0,0);
  var m=q('#mail');
  if(m&&sessionStorage.getItem('bk_mail')){m.textContent=sessionStorage.getItem('bk_mail');sessionStorage.removeItem('bk_mail');}
}

document.addEventListener('click',async function(e){
  var t=e.target.closest('[data-a]'); if(!t)return;
  var a=t.getAttribute('data-a');
  if(a==='search'){
    var s=q('#q_s').value,d=q('#q_d').value,r=q('#q_r').value;
    if(!d){return;}
    go('/search?s='+s+'&d='+d+'&r='+r);
  } else if(a==='add'){
    setCart({res:t.getAttribute('data-id'),svc:t.getAttribute('data-s'),d:t.getAttribute('data-d'),t:t.getAttribute('data-t')});
    go('/cart');
  } else if(a==='confirm'){
    var c=cart(); if(!c)return;
    var name=q('#f_name').value.trim(),ph=q('#f_phone').value.trim(),em=q('#f_email').value.trim(),nt=q('#f_notes').value.trim();
    var err=q('#cerr');
    if(name.length<3){err.textContent='اكتب الاسم بالكامل';return;}
    if(!/^01[0-9]{9}$/.test(ph)){err.textContent='رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01';return;}
    var x=resOf(c.res),svc=svcOf(c.svc),price=priceOf(svc,x),dep=Math.round(price*V.policies.deposit);
    var b=await DB.create({venue_id:V.id,unit_id:x.id,unit_name:svc.name,guest_name:name,guest_phone:ph,guest_email:em,notes:nt,
      start_date:c.d,end_date:c.d,guests:1,nights:1,total:price,deposit:dep,fees:0,tax:0,nights_total:price,slot:c.t});
    sessionStorage.removeItem('bk_cart_slot');
    mail(b,x,svc);
    go('/done/'+b.code);
  } else if(a==='track'){
    var v=(q('#t_code').value||'').trim().toUpperCase();
    if(v)go('/track/'+v);
  } else if(a==='st'){
    await DB.setStatus(t.getAttribute('data-id'),t.getAttribute('data-s'));
    render();
  } else if(a==='ics'){ics(t.getAttribute('data-code'));}
});

function mail(b,x,svc){
  /* Sent by the database trigger on insert; the page only confirms it. */
  sessionStorage.setItem('bk_mail','الحجز اتسجل، والإشعار اتبعت على إيميل المكان.');
  var m=q('#mail'); if(m) m.textContent=sessionStorage.getItem('bk_mail');
}
function ics(code){
  DB.get(code).then(function(b){
    if(!b)return;
    var dt=function(s){return String(s).replace(/-/g,'');};
    var tm=function(t){var p=String(t||'00:00').split(':');return pad(+p[0])+pad(+p[1]||0)+'00';};
    var txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//booking-demo//AR','BEGIN:VEVENT','UID:'+b.code,
      'DTSTAMP:'+dt(b.start_date)+'T'+tm(b.slot),'DTSTART:'+dt(b.start_date)+'T'+tm(b.slot),'DTEND:'+dt(b.start_date)+'T'+tm(b.slot),
      'SUMMARY:'+V.name+' - '+b.unit_name,'LOCATION:'+V.area,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=document.createElement('a');
    a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(txt);
    a.download='booking-'+b.code+'.ics';a.click();
  });
}

window.addEventListener('hashchange',render);
if(!location.hash)location.hash='#/';
render();
})();
