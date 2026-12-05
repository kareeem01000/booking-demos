/* app-slot.js — slot-based booking flow (clinic, court).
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

/* ---------- clinic helpers ---------- */
var BR = V.branches || [], CATS = V.cats || [];
var ST = { cat: (CATS[0] || {}).id };
function brOf(id){return BR.filter(function(b){return b.id===id;})[0];}
function catOf(id){return CATS.filter(function(c){return c.id===id;})[0];}
function docsFor(b,cat){return RES.filter(function(x){return (b==='any'||!b||(x.branches||[]).indexOf(b)>-1)&&(!cat||(x.cats||[]).indexOf(cat)>-1);});}
function svcsOf(cat){return SVC.filter(function(s){return s.cat===cat;});}
var STAR='<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>';
var CHK='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
function waLink(t){return 'https://wa.me/'+V.whatsapp+'?text='+encodeURIComponent(t);}
function qs(o){return Object.keys(o).filter(function(k){return o[k]!==undefined&&o[k]!==null&&o[k]!=='';}).map(function(k){return k+'='+encodeURIComponent(o[k]);}).join('&');}

(function(){
  var st=document.createElement('style');
  st.textContent=[
  '.cx-sec{margin:26px 0 0}.cx-sec h2{font-family:var(--display);font-size:21px;margin:0 0 4px}.cx-sec>p{margin:0 0 12px;color:var(--muted);font-size:14px}',
  '.cx-qa{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;margin:14px 0 0}',
  '.cx-qa a{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 8px;border-radius:14px;font-weight:800;font-size:14px;text-decoration:none;border:1px solid var(--line);background:var(--surface);color:var(--ink)}',
  '.cx-qa a.p{background:var(--brand);color:#fff;border-color:var(--brand)}.cx-qa a.w{background:#e8f8ee;color:#157a3c;border-color:#bfe8cd}',
  '.cx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.cx-stats div{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 6px;text-align:center}',
  '.cx-stats b{display:block;font-family:var(--display);font-size:20px;color:var(--brand)}.cx-stats span{font-size:12.5px;color:var(--muted)}',
  '.cx-br{display:grid;gap:10px}.cx-bc{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px}.cx-bc b{font-size:16px}.cx-bc p{margin:4px 0;color:var(--muted);font-size:13.5px}',
  '.cx-bc .row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.cx-bc em{font-style:normal;font-size:11.5px;color:var(--muted);background:var(--soft);padding:2px 8px;border-radius:99px}',
  '.cx-tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.cx-tabs::-webkit-scrollbar{display:none}',
  '.cx-tab{flex:none;padding:9px 14px;border-radius:99px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:700 14px Tajawal,sans-serif;cursor:pointer}',
  '.cx-tab.on{background:var(--brand);border-color:var(--brand);color:#fff}',
  '.cx-pn{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:16px}.cx-pn h3{margin:0 0 6px;font-family:var(--display);font-size:19px}.cx-pn p{margin:0 0 10px;color:var(--muted);font-size:14px;line-height:1.7}',
  '.cx-pts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.cx-pts span{display:inline-flex;align-items:center;gap:5px;font-size:13px;font-weight:700;color:var(--brand);background:var(--soft);padding:6px 10px;border-radius:99px}.cx-pts .ic{width:14px;height:14px}',
  '.cx-sv{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-top:1px dashed var(--line);font-size:14px}.cx-sv small{display:block;color:var(--muted)}.cx-sv a{white-space:nowrap}',
  '.cx-doc{display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px;border-radius:14px;background:var(--bg);text-decoration:none;color:var(--ink)}',
  '.cx-dg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cx-dc{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px;text-align:center;text-decoration:none;color:var(--ink);display:block}',
  '.cx-dc .avt{margin:0 auto 8px;width:60px;height:60px;border-radius:50%}.cx-dc b{display:block;font-size:14.5px}.cx-dc small{display:block;color:var(--muted);font-size:12px;margin-top:2px;min-height:30px}.cx-dc i{font-style:normal;font-size:12px;color:var(--brand);font-weight:700}',
  '.cx-3{display:grid;gap:10px}.cx-3 div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px}.cx-3 b{display:block;margin-bottom:4px}.cx-3 span{color:var(--muted);font-size:13.5px;line-height:1.7}',
  '.cx-steps{counter-reset:s;display:grid;gap:10px}.cx-steps div{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 56px 12px 12px}',
  '.cx-steps div:before{counter-increment:s;content:counter(s);position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800}',
  '.cx-steps b{display:block}.cx-steps span{color:var(--muted);font-size:13.5px}',
  '.cx-rv{display:grid;gap:10px}.cx-rv div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px;font-size:14px;line-height:1.7}.cx-rv small{display:block;color:var(--muted);margin-top:6px}.cx-rv .st{color:#e0a100;display:flex;gap:2px}.cx-rv .st .ic{width:14px;height:14px}',
  '.cx-faq details{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:8px}.cx-faq summary{font-weight:800;cursor:pointer}.cx-faq p{margin:8px 0 0;color:var(--muted);font-size:14px;line-height:1.7}',
  '.cx-cta{margin-top:26px;border-radius:20px;padding:20px;background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;text-align:center}.cx-cta h2{font-family:var(--display);margin:0 0 6px}.cx-cta p{margin:0 0 14px;opacity:.9}',
  '.cx-cta .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.cx-cta a{padding:12px 18px;border-radius:14px;font-weight:800;text-decoration:none;background:#fff;color:var(--brand)}.cx-cta a.w{background:#25d366;color:#053b1a}',
  '.cx-sales{margin-top:18px;border:1.5px dashed var(--brand);border-radius:16px;padding:14px;background:var(--soft);font-size:13.5px;line-height:1.8}.cx-sales b{color:var(--brand)}.cx-sales a{display:inline-block;margin-top:6px;font-weight:800;color:var(--brand)}',
  '.cx-days{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;scrollbar-width:none}.cx-days::-webkit-scrollbar{display:none}',
  '.cx-day{flex:none;min-width:58px;text-align:center;padding:8px 6px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none}',
  '.cx-day small{display:block;font-size:11.5px;color:var(--muted)}.cx-day b{font-size:17px}.cx-day.on{background:var(--brand);border-color:var(--brand);color:#fff}.cx-day.on small{color:#e3f2f5}',
  '.cx-per{font-size:12.5px;color:var(--muted);margin:10px 0 0;font-weight:700}',
  '.cx-bar{position:fixed;left:0;right:0;bottom:0;max-width:760px;margin:0 auto;z-index:30;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);border-top:1px solid var(--line);backdrop-filter:blur(8px)}',
  '.cx-bar a{display:flex;align-items:center;justify-content:center;padding:12px 6px;border-radius:14px;font-weight:800;font-size:14px;text-decoration:none;background:var(--soft);color:var(--brand)}.cx-bar a.p{background:var(--brand);color:#fff}.cx-bar a.w{background:#25d366;color:#053b1a}',
  '.cx-prof{display:flex;gap:12px;align-items:center}.cx-prof .avt{width:72px;height:72px;border-radius:50%;font-size:28px}',
  '@media(min-width:720px){.cx-dg{grid-template-columns:repeat(3,1fr)}.cx-br{grid-template-columns:1fr 1fr}.cx-3{grid-template-columns:repeat(3,1fr)}.cx-rv{grid-template-columns:repeat(3,1fr)}.cx-steps{grid-template-columns:repeat(2,1fr)}}'
  ].join('\n');
  document.head.appendChild(st);
})();

function avatar(x){return '<div class="avt">'+esc(String(x.name||'?').replace(/^(د\.|ملعب)\s*/,'').charAt(0))+'</div>';}
function branchNames(x){return (x.branches||[]).map(function(i){return (brOf(i)||{}).name;}).filter(Boolean).join(' · ');}

function catPanel(){
  var c=catOf(ST.cat)||CATS[0], ds=docsFor('any',c.id), d=ds[0];
  return '<div class="cx-pn"><h3>'+esc(c.name)+' <small style="font-size:13px;color:var(--brand)">'+esc(c.from)+'</small></h3><p>'+esc(c.desc)+'</p>'+
    '<div class="cx-pts">'+c.points.map(function(p){return '<span>'+CHK+esc(p)+'</span>';}).join('')+'</div>'+
    svcsOf(c.id).map(function(s){return '<div class="cx-sv"><div><b>'+esc(s.name)+'</b><small>'+s.dur+' دقيقة · '+money(s.price)+(s.badge?' · '+esc(s.badge):'')+'</small></div><a class="btn primary sm" href="#/search?'+qs({s:s.id,d:iso(addDays(today(),1)),b:'any',r:'any'})+'">احجز</a></div>';}).join('')+
    (d?'<a class="cx-doc" href="#/doc/'+d.id+'">'+avatar(d)+'<div class="wn"><b>'+esc(d.name)+'</b><small>'+esc(d.title)+' · '+STAR.replace('class="ic"','class="ic" style="width:12px;height:12px;color:#e0a100"')+d.rating+'</small></div></a>':'')+
    '<a class="btn wa wide" style="margin-top:12px" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز '+c.name+' في '+V.name)+'">احجز '+esc(c.name)+' على واتساب</a></div>';
}
function refreshCats(){
  var p=q('#cx-panel'); if(p)p.innerHTML=catPanel();
  document.querySelectorAll('.cx-tab').forEach(function(t){t.classList.toggle('on',t.getAttribute('data-c')===ST.cat);});
}

/* ---------- 1. search (home) ---------- */
function vSearch(){
  var d1=iso(addDays(today(),1));
  var svOpts=CATS.map(function(c){return '<optgroup label="'+esc(c.name)+'">'+svcsOf(c.id).map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+' · '+s.dur+' دقيقة · '+money(s.price)+'</option>';}).join('')+'</optgroup>';}).join('');
  return top('#/')+
  '<section class="hero"><div class="himg" style="background-image:url(\''+V.gallery[0]+'\')"></div><div class="hshade"></div>'+
  '<div class="hin"><span class="kind">'+V.kind+' · '+BR.length+' فروع</span><h1>'+esc(V.name)+'</h1><p class="tag">'+esc(V.tagline)+'</p>'+
  '<div class="meta"><span class="chip rate">'+STAR+V.rating+' <i>('+V.reviews+')</i></span>'+
  '<span class="chip">'+esc(V.hours)+'</span></div></div></section>'+
  '<main class="sheet" style="padding-bottom:84px">'+
  '<div class="cx-qa"><a class="p" href="#cx-book" data-a="jump" data-t="cx-book">احجز موعد</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز معاد في '+V.name)+'">واتساب</a><a href="tel:+201000889309">اتصل</a></div>'+
  '<div class="cx-stats">'+(V.stats||[]).map(function(s){return '<div><b>'+esc(s.n)+'</b><span>'+esc(s.l)+'</span></div>';}).join('')+'</div>'+

  '<section class="cx-sec" id="cx-book"><h2>احجز '+UNIT_WORD+'</h2><p>اختار الفرع والخدمة واليوم، وهنعرض لك الأوقات المتاحة.</p>'+
  '<div class="card sbox">'+
    '<label class="fld"><span>الفرع</span><select id="q_b"><option value="any">أي فرع</option>'+BR.map(function(b){return '<option value="'+b.id+'">'+esc(b.name)+'</option>';}).join('')+'</select></label>'+
    '<label class="fld"><span>الخدمة</span><select id="q_s">'+svOpts+'</select></label>'+
    '<label class="fld"><span>اليوم</span><input id="q_d" type="date" value="'+d1+'" min="'+iso(today())+'"></label>'+
    '<label class="fld"><span>'+RES_WORD+'</span><select id="q_r"><option value="any">'+(V.anyRes||('أي '+RES_WORD+' متاح'))+'</option>'+RES.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+'</option>';}).join('')+'</select></label>'+
    '<button class="btn primary wide" data-a="search">اعرض الأوقات المتاحة</button>'+
    '<p class="hint small">الأسعار تجريبية، ومفيش أي دفع على الصفحة دي.</p>'+
  '</div>'+
  '<div class="trust"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/></svg> '+esc(V.policies.cancel)+' · عربون '+Math.round(V.policies.deposit*100)+'% بس</div></section>'+

  '<section class="cx-sec"><h2>فروعنا</h2><p>فرعين، اختار الأقرب ليك.</p><div class="cx-br">'+BR.map(function(b){
    return '<div class="cx-bc"><b>'+esc(b.name)+'</b><p>'+esc(b.addr)+'</p><p>'+esc(b.hours)+'</p><em>'+esc(b.note||'')+'</em>'+
      '<div class="row"><a class="btn primary sm" href="#/search?'+qs({s:SVC[0].id,d:iso(addDays(today(),1)),b:b.id,r:'any'})+'">احجز في الفرع ده</a>'+
      '<a class="btn wa sm" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز معاد في '+b.name)+'">واتساب</a></div></div>';}).join('')+'</div></section>'+

  '<section class="cx-sec"><h2>محتاج إيه لأسنانك؟</h2><p>اختار الخدمة وشوف التفاصيل والأسعار.</p>'+
  '<div class="cx-tabs" role="tablist">'+CATS.map(function(c){return '<button class="cx-tab'+(c.id===ST.cat?' on':'')+'" data-a="cat" data-c="'+c.id+'">'+esc(c.name)+'</button>';}).join('')+'</div>'+
  '<div id="cx-panel">'+catPanel()+'</div></section>'+

  '<section class="cx-sec"><h2>فريق الأطباء</h2><p>اضغط على الدكتور تشوف تخصصه ومواعيده.</p><div class="cx-dg">'+RES.map(function(x){
    return '<a class="cx-dc" href="#/doc/'+x.id+'">'+avatar(x)+'<b>'+esc(x.name)+'</b><small>'+esc(x.title)+'</small><i>'+STAR.replace('class="ic"','class="ic" style="width:12px;height:12px;color:#e0a100;vertical-align:-1px"')+' '+x.rating+' · '+x.exp+' سنة خبرة</i></a>';}).join('')+'</div></section>'+

  '<section class="cx-sec"><h2>ليه '+esc(V.name)+'؟</h2><div class="cx-3">'+
    '<div><b>رعاية خبيرة</b><span>أطباء متخصصين كل واحد في مجاله.</span></div>'+
    '<div><b>سلامتك أولًا</b><span>تعقيم كامل وأدوات لمرة واحدة.</span></div>'+
    '<div><b>متابعة دقيقة</b><span>رحلتك معانا مبتخلصش بآخر جلسة، بنتابع لحد ما النتيجة تثبت.</span></div></div></section>'+

  '<section class="cx-sec"><h2>أول زيارة ليك بتمشي إزاي؟</h2><div class="cx-steps">'+
    '<div><b>احجز</b><span>من الصفحة أو واتساب، وبنأكد معادك.</span></div>'+
    '<div><b>الكشف والأشعة</b><span>فحص شامل وأشعة رقمية بإشعاع أقل.</span></div>'+
    '<div><b>خطة علاجك</b><span>الخيارات والمدة والتكلفة قبل ما تبدأ.</span></div>'+
    '<div><b>العلاج والمتابعة</b><span>مع الدكتور المتخصص في حالتك، ومتابعة بعدها.</span></div></div></section>'+

  '<section class="cx-sec"><h2>تجارب المرضى</h2><p>أمثلة تجريبية للشكل.</p><div class="cx-rv">'+
    [['الحجز كان سهل جدًا، وجيت في ميعادي بالظبط من غير انتظار.','مريض · تنظيف وتلميع'],['الدكتورة شرحت الخطة بالتفصيل والسعر قبل ما نبدأ.','مريضة · فينير'],['ابني كان خايف ورجع مبسوط. شكرًا لفريق الأطفال.','ولي أمر · كشف أطفال']].map(function(r){
      return '<div><span class="st">'+STAR+STAR+STAR+STAR+STAR+'</span>'+esc(r[0])+'<small>'+esc(r[1])+'</small></div>';}).join('')+'</div></section>'+

  '<section class="cx-sec cx-faq"><h2>أسئلة بنسمعها كتير</h2>'+
    [['علاج الأسنان بيوجع؟','راحتك أولويتنا. بنستخدم تخدير موضعي حديث عشان الجلسة تكون مريحة.'],
     ['أعمل كشف دوري كل قد إيه؟','كل 6 شهور تقريبًا، عشان أي مشكلة تتكشف بدري.'],
     ['إمتى أجيب طفلي لأول زيارة؟','مع أول سنة ليه أو بعد ظهور أول سنّة بـ 6 شهور.'],
     ['أقدر ألغي أو أغيّر الموعد؟','أيوه، مجانًا لحد '+V.policies.cancelHours+' ساعة قبل الموعد.'],
     ['بدفع إيه وقت الحجز؟','عربون '+Math.round(V.policies.deposit*100)+'% بس، والباقي في العيادة.']].map(function(f){
      return '<details><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>';}).join('')+'</section>'+

  '<section class="cx-cta"><h2>جاهز تحجز معادك؟</h2><p>احجز من الصفحة، أو كلمنا ونحجزلك في أقرب فرع ليك.</p><div class="row">'+
    '<a href="#cx-book" data-a="jump" data-t="cx-book">احجز أونلاين</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز معاد في '+V.name)+'">احجز على واتساب</a><a href="tel:+201000889309">اتصل</a></div></section>'+

  '<div class="cx-sales"><b>ده نظام حجز جاهز لعيادتك.</b> بنفس الشكل ده: فروع وأطباء وخدمات ومواعيد وتأكيد على واتساب ولوحة إدارة. <b>300 ج/شهر</b> أو <b>4000 ج مرة واحدة</b>.<br><a target="_blank" rel="noopener" href="'+waLink('السلام عليكم، شفت ديمو نظام حجز العيادات وعايز أعرف أكتر')+'">اطلبه على واتساب</a></div>'+
  foot()+'</main>'+
  '<nav class="cx-bar"><a class="p" href="#cx-book" data-a="jump" data-t="cx-book">احجز موعد</a><a class="w" target="_blank" rel="noopener" href="'+waLink('السلام عليكم، حابب أحجز معاد في '+V.name)+'">واتساب</a><a href="tel:+201000889309">اتصل</a></nav>';
}

/* ---------- doctor profile ---------- */
function vDoc(r){
  var id=r.path.split('/')[2], x=resOf(id); if(!x)return vSearch();
  var d1=iso(addDays(today(),1)), cs=(x.cats||[]).map(catOf).filter(Boolean);
  var first=SVC.filter(function(s){return (x.cats||[]).indexOf(s.cat)>-1;})[0]||SVC[0];
  return top('#/')+'<div style="height:66px"></div><main class="sheet narrow">'+
   '<div class="card who cx-prof">'+avatar(x)+'<div class="wn"><b style="font-size:17px">'+esc(x.name)+'</b><small>'+esc(x.title)+'</small><small>'+STAR.replace('class="ic"','class="ic" style="width:12px;height:12px;color:#e0a100;vertical-align:-1px"')+' '+x.rating+' · '+x.exp+' سنة خبرة</small></div></div>'+
   '<p class="desc" style="margin-top:12px">'+esc(x.bio||'')+'</p>'+
   '<h4 class="sect">الفروع</h4><div class="chips">'+(x.branches||[]).map(function(b){return '<span class="tag soft">'+esc((brOf(b)||{}).name)+'</span>';}).join('')+'</div>'+
   '<h4 class="sect">التخصصات والخدمات</h4>'+cs.map(function(c){return '<div class="card" style="padding:12px;margin-bottom:8px"><b>'+esc(c.name)+'</b>'+svcsOf(c.id).map(function(s){return '<div class="cx-sv"><div>'+esc(s.name)+'<small>'+s.dur+' دقيقة · '+money(s.price)+'</small></div><a class="btn ghost sm" href="#/search?'+qs({s:s.id,d:d1,b:'any',r:x.id})+'">احجز</a></div>';}).join('')+'</div>';}).join('')+
   '<h4 class="sect">أوقات النهاردة وبكرة</h4><div class="card" style="padding:12px"><p class="cx-per" style="margin-top:0">بكرة · '+fdate(d1)+'</p><div class="tgrid">'+(x.slots||[]).map(function(t){return '<a class="tslot on" href="#/unit/'+x.id+'?'+qs({s:first.id,d:d1,t:t,b:'any'})+'">'+t+'</a>';}).join('')+'</div></div>'+
   '<a class="btn primary wide" style="margin-top:14px" href="#/search?'+qs({s:first.id,d:d1,b:'any',r:x.id})+'">احجز مع '+esc(x.name)+'</a>'+
   foot()+'</main>';
}

/* ---------- 2. results ---------- */
async function vResults(r){
  var SP='<div style="height:66px"></div>';
  var svc=svcOf(r.q.get('s'))||SVC[0], d=r.q.get('d')||iso(addDays(today(),1)), rid=r.q.get('r')||'any', bid=r.q.get('b')||'any';
  var all=(await DB.list(V.id))||[];
  var list=RES.filter(function(x){return (rid==='any'||x.id===rid)&&(bid==='any'||(x.branches||[]).indexOf(bid)>-1)&&(rid!=='any'||!svc.cat||(x.cats||[]).indexOf(svc.cat)>-1);});
  var total=0;
  var days='<div class="cx-days">'+[0,1,2,3,4,5,6,7].map(function(n){var dd=addDays(today(),n),k=iso(dd);return '<a class="cx-day'+(k===d?' on':'')+'" href="#/search?'+qs({s:svc.id,d:k,b:bid,r:rid})+'"><small>'+(n===0?'النهاردة':DF[dd.getDay()])+'</small><b>'+dd.getDate()+'</b><small>'+MF[dd.getMonth()]+'</small></a>';}).join('')+'</div>';
  var body=list.map(function(x){
    var slots=(x.slots||[]).slice().sort(function(a,b){return tmin(a)-tmin(b);});
    function chip(t){
      var ok=free(all,x.id,d,t); if(ok)total++;
      return ok?'<a class="tslot on" href="#/unit/'+x.id+'?'+qs({s:svc.id,d:d,t:t,b:bid})+'">'+t+'</a>':'<span class="tslot off">'+t+'</span>';
    }
    var am=slots.filter(function(t){return tmin(t)<720;}), pm=slots.filter(function(t){return tmin(t)>=720;});
    return '<article class="rcard"><div class="rbody"><div class="rtop"><h3><a href="#/doc/'+x.id+'" style="color:inherit;text-decoration:none">'+esc(x.name)+'</a></h3><span class="rate">'+STAR+(x.rating||V.rating)+'</span></div>'+
      '<p class="rsub">'+esc(x.title||'')+'</p><p class="rsub">'+esc(branchNames(x))+'</p>'+
      (am.length?'<p class="cx-per">صباحًا</p><div class="tgrid" style="margin-top:6px">'+am.map(chip).join('')+'</div>':'')+
      (pm.length?'<p class="cx-per">مساءً</p><div class="tgrid" style="margin-top:6px">'+pm.map(chip).join('')+'</div>':'')+'</div></article>';
  }).join('');
  var bn=bid!=='any'?(brOf(bid)||{}).name:'أي فرع';
  return top('#/')+
  SP+'<main class="sheet narrow"><div class="qbar"><div><b>'+esc(svc.name)+'</b><small>'+esc(bn)+' · '+svc.dur+' دقيقة · '+money(priceOf(svc,list[0]))+'</small></div>'+
  '<a class="btn ghost sm" href="#/">تعديل</a></div>'+days+
  '<p class="hint small">'+total+' '+(V.slotPlural||'مواعيد متاحة')+' يوم '+fdate(d)+'</p>'+
  (total?body:'<div class="card empty">مفيش أوقات متاحة في اليوم ده. جرّب يوم تاني من الشريط فوق.</div>')+
  foot()+'</main>';
}

/* ---------- 3. detail ---------- */
async function vUnit(r){
  var rid=r.path.split('/')[2], x=resOf(rid); if(!x)return vSearch();
  var svc=svcOf(r.q.get('s'))||SVC[0], d=r.q.get('d')||iso(addDays(today(),1)), t=r.q.get('t')||'', bid=r.q.get('b')||'any';
  if(bid==='any'&&(x.branches||[]).length===1)bid=x.branches[0];
  var price=priceOf(svc,x), dep=Math.round(price*V.policies.deposit);
  var brSel=(x.branches||[]).length>1?'<h4 class="sect">الفرع</h4><div class="chips">'+(x.branches||[]).map(function(b){return '<a class="tag soft" style="text-decoration:none;'+(b===bid?'background:var(--brand);color:#fff':'')+'" href="#/unit/'+x.id+'?'+qs({s:svc.id,d:d,t:t,b:b})+'">'+esc((brOf(b)||{}).name)+'</a>';}).join('')+'</div>':'';
  return top('#/search?'+qs({s:svc.id,d:d,b:bid,r:'any'}))+
  '<main class="sheet pad0"><div class="gal">'+(V.gallery||[]).map(function(p,i){return '<div class="gshot'+(i===0?' big':'')+'" style="background-image:url(\''+p+'\')"></div>';}).join('')+'</div>'+
  '<div class="pbody"><div class="ptitle"><div><h2>'+esc(svc.name)+'</h2><p class="rsub">'+esc(V.name)+'</p></div>'+
  '<span class="rate big">'+STAR+V.rating+' <i>('+V.reviews+')</i></span></div>'+
  '<p class="desc">'+esc(svc.desc||'')+'</p>'+
  '<a href="#/doc/'+x.id+'" style="text-decoration:none;color:inherit">'+personCard(x)+'</a>'+
  brSel+
  '<h4 class="sect">'+UNIT_WORD+'</h4><div class="card sum">'+
    '<div><span>اليوم</span><b>'+fdate(d)+'</b></div>'+
    '<div><span>الساعة</span><b>'+esc(t)+'</b></div>'+
    '<div><span>الفرع</span><b>'+esc(bid!=='any'?(brOf(bid)||{}).name:'اختار الفرع فوق')+'</b></div>'+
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
  '<button class="btn primary" data-a="add" data-id="'+x.id+'" data-s="'+svc.id+'" data-d="'+d+'" data-t="'+esc(t)+'" data-b="'+esc(bid)+'">احجز الموعد ده</button></div></div>';
}

/* ---------- 4. cart ---------- */
function vCart(){
  var c=cart(); if(!c)return vSearch();
  var SP='<div style="height:66px"></div>';
  var x=resOf(c.res), svc=svcOf(c.svc), price=priceOf(svc,x), dep=Math.round(price*V.policies.deposit);
  return top('#/unit/'+c.res+'?'+qs({s:c.svc,d:c.d,t:c.t,b:c.b}))+
  SP+'<main class="sheet narrow"><h2 class="h2">حجزك</h2>'+
  '<article class="card line"><div class="limg" style="background-image:url(\''+(x.photo||(V.gallery&&V.gallery[0])||'')+'\')"></div>'+
  '<div class="lbody"><b>'+esc(svc.name)+'</b><small>'+fdate(c.d)+' · '+esc(c.t)+' · '+esc(x.name)+(c.b&&c.b!=='any'?' · '+esc((brOf(c.b)||{}).name):'')+'</small>'+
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
      (b.notes?'<div><span>التفاصيل</span><b>'+esc(String(b.notes).split(' · ').slice(0,2).join(' · '))+'</b></div>':'')+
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
  else if(r.path.indexOf('/doc/')===0)h=vDoc(r);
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
    var s=q('#q_s').value,d=q('#q_d').value,r=q('#q_r').value,bb=q('#q_b')?q('#q_b').value:'any';
    if(!d){return;}
    go('/search?'+qs({s:s,d:d,b:bb,r:r}));
  } else if(a==='cat'){
    ST.cat=t.getAttribute('data-c');refreshCats();
  } else if(a==='jump'){
    e.preventDefault();var el=document.getElementById(t.getAttribute('data-t'));if(el)el.scrollIntoView({behavior:'smooth'});
  } else if(a==='add'){
    setCart({res:t.getAttribute('data-id'),svc:t.getAttribute('data-s'),d:t.getAttribute('data-d'),t:t.getAttribute('data-t'),b:t.getAttribute('data-b')||'any'});
    go('/cart');
  } else if(a==='confirm'){
    var c=cart(); if(!c)return;
    var name=q('#f_name').value.trim(),ph=q('#f_phone').value.trim(),em=q('#f_email').value.trim(),nt=q('#f_notes').value.trim();
    var err=q('#cerr');
    if(name.length<3){err.textContent='اكتب الاسم بالكامل';return;}
    if(!/^01[0-9]{9}$/.test(ph)){err.textContent='رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01';return;}
    var x=resOf(c.res),svc=svcOf(c.svc),price=priceOf(svc,x),dep=Math.round(price*V.policies.deposit);
    var b=await DB.create({venue_id:V.id,unit_id:x.id,unit_name:svc.name,guest_name:name,guest_phone:ph,guest_email:em,notes:((c.b&&c.b!=='any'?'الفرع: '+(brOf(c.b)||{}).name+' · ':'')+'الدكتور: '+x.name+(nt?' · '+nt:'')),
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

