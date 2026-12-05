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
    '<a class="tb" target="_blank" rel="noopener" href="https://wa.me/'+V.whatsapp+'" aria-label="واتساب">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/></svg></a></header>';
}
function foot(){
  return '<footer class="foot">صفحة تجريبية لنظام الحجز · الصور والأسماء والتقييمات والأرقام كلها أمثلة · <bdi>'+V.phone+'</bdi></footer>';
}

/* ---------- 1. search ---------- */
function vSearch(){
  var d1=iso(addDays(today(),1));
  return top('#/')+
  '<section class="hero"><div class="himg" style="background-image:url(\''+V.gallery[0]+'\')"></div><div class="hshade"></div>'+
  '<div class="hin"><span class="kind">'+V.kind+'</span><h1>'+esc(V.name)+'</h1><p class="tag">'+esc(V.tagline)+'</p>'+
  '<div class="meta"><span class="chip rate"><svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>'+V.rating+' <i>('+V.reviews+')</i></span>'+
  '<span class="chip">'+esc(V.area)+'</span><span class="chip">'+esc(V.hours)+'</span></div></div></section>'+
  '<main class="sheet"><h2 class="h2">احجز '+UNIT_WORD+'</h2><p class="hint">اختار الخدمة واليوم، وهنعرض لك الأوقات المتاحة.</p>'+
  '<div class="card sbox">'+
    '<label class="fld"><span>الخدمة</span><select id="q_s">'+SVC.map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+' · '+s.dur+' دقيقة · '+money(s.price)+'</option>';}).join('')+'</select></label>'+
    '<label class="fld"><span>اليوم</span><input id="q_d" type="date" value="'+d1+'" min="'+iso(today())+'"></label>'+
    '<label class="fld"><span>'+RES_WORD+'</span><select id="q_r"><option value="any">'+(V.anyRes||('أي '+RES_WORD+' متاح'))+'</option>'+RES.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+'</option>';}).join('')+'</select></label>'+
    '<button class="btn primary wide" data-a="search">اعرض الأوقات المتاحة</button>'+
    '<p class="hint small">الأسعار تجريبية، ومفيش أي دفع على الصفحة دي.</p>'+
  '</div>'+
  '<div class="trust"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/></svg> '+esc(V.policies.cancel)+' · عربون '+Math.round(V.policies.deposit*100)+'% بس</div>'+
  foot()+'</main>';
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
  '<a class="btn ghost sm" href="#/">تعديل</a></div>'+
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
    '<div class="dep"><span>العربون المطلوب دلوقتي ('+Math.round(V.policies.deposit*100)+'%)</span><b>'+money(dep)+'</b></div>'+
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
    '<div class="dep"><span>العربون دلوقتي ('+Math.round(V.policies.deposit*100)+'%)</span><b>'+money(dep)+'</b></div>'+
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
  var body={_subject:'حجز جديد: '+V.name+' ('+b.code+')','رقم الحجز':b.code,'الاسم':b.guest_name,'الموبايل':b.guest_phone,'الإيميل':b.guest_email||'-',
    'الخدمة':b.unit_name,'مع':x?x.name:'-','اليوم':b.start_date,'الساعة':b.slot||'-','الإجمالي':money(b.total),'العربون':money(b.deposit),'ملاحظات':b.notes||'-'};
  fetch('https://formsubmit.co/ajax/'+V.email,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)})
    .then(function(r){return r.ok?r.json():Promise.reject(r.status);})
    .then(function(){sessionStorage.setItem('bk_mail','اتبعت إشعار بالحجز على إيميل المكان.');var m=q('#mail');if(m)m.textContent=sessionStorage.getItem('bk_mail');})
    .catch(function(){sessionStorage.setItem('bk_mail','مقدرناش نبعت الإيميل دلوقتي. الحجز اتسجل، كمّل بالواتساب.');var m=q('#mail');if(m)m.textContent=sessionStorage.getItem('bk_mail');});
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
