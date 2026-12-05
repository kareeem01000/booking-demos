(function () {
'use strict';
var V = window.VENUE, C = V.currency, root = document.getElementById('app');
var P = V.palette;
var R = document.documentElement.style;
R.setProperty('--bg', P.bg); R.setProperty('--surface', P.surface); R.setProperty('--ink', P.ink);
R.setProperty('--muted', P.muted); R.setProperty('--brand', P.brand); R.setProperty('--brand-2', P.brand2);
R.setProperty('--accent', P.accent); R.setProperty('--soft', P.soft); R.setProperty('--line', P.line);
R.setProperty('--brand-ink', '#fff'); R.setProperty('--display', '"El Messiri",Tajawal,sans-serif');
R.setProperty('--dw', '700'); R.setProperty('--body', 'Tajawal,sans-serif');

function pad(n) { return n < 10 ? '0' + n : '' + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parse(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function nights(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
var DF = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
var MF = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function money(n) { return Number(n).toLocaleString('en-US') + ' ' + C; }
function fdate(s) { var d = parse(s); return DF[d.getDay()] + ' ' + d.getDate() + ' ' + MF[d.getMonth()]; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
function q(sel, el) { return (el || document).querySelector(sel); }

function route() {
  var h = location.hash.replace(/^#/, '') || '/';
  var i = h.indexOf('?'), path = i < 0 ? h : h.slice(0, i), qs = i < 0 ? '' : h.slice(i + 1);
  return { path: path, q: new URLSearchParams(qs) };
}
function go(p) { location.hash = '#' + p; }

function quote(unitId, from, to) {
  var map = DB.rates(V, [unitId], from, to)[unitId], days = Object.keys(map);
  var sum = 0, ok = days.length > 0, left = 99, n = days.length;
  days.forEach(function (d) { if (map[d].closed) ok = false; sum += map[d].price; left = Math.min(left, map[d].left); });
  var fees = Math.round(sum * 0.05), tax = Math.round(sum * 0.14), total = sum + fees + tax;
  var dep = Math.round(total * V.policies.deposit);
  return { n: n, sum: sum, fees: fees, tax: tax, total: total, dep: dep, ok: ok, left: left, avg: n ? Math.round(sum / n) : 0, map: map };
}
function cart() { try { return JSON.parse(sessionStorage.getItem('bk_cart') || 'null'); } catch (e) { return null; } }
function setCart(c) { sessionStorage.setItem('bk_cart', JSON.stringify(c)); }

function top(back) {
  return '<header class="top"><a class="tb" href="' + (back || '#/') + '" aria-label="رجوع">' +
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></a>' +
    '<span class="tn">' + esc(V.name) + '</span>' +
    '<a class="tb" href="tel:+201000889309" aria-label="اتصال">'+
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5c0-1 1-2 2-2h2l2 5-2 1c1 3 3 5 6 6l1-2 5 2v2c0 1-1 2-2 2C10 21 3 14 3 6z"/></svg></a>' +
    
    '<a class="tb" target="_blank" rel="noopener" href="https://wa.me/' + V.whatsapp + '" aria-label="واتساب">' +
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/></svg></a></header>';
}
function foot() {
  return '<footer class="foot">صفحة تجريبية لنظام الحجز · الصور والأسماء والتقييمات أمثلة · للتواصل والحجز: <a href="tel:+201000889309" style="color:inherit;font-weight:700"><bdi>' + V.phone + '</bdi></a></footer>';
}

function vSearch() {
  var t = today(), from = iso(addDays(t, 1)), to = iso(addDays(t, 3));
  var STAR = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>';
  var q0 = '#/search?in=' + from + '&out=' + to + '&g=2';
  var wa = function (m) { return 'https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent(m); };
  var minP = Math.min.apply(null, V.units.map(function (u) { return u.base; }));
  var rooms = V.units.map(function (u) {
    var href = '#/unit/' + u.id + '?in=' + from + '&out=' + to + '&g=' + Math.min(2, u.cap);
    return '<article class="hr-room"><a class="hr-img" href="' + href + '" style="background-image:url(\'' + u.photo + '\')">' + (u.left <= 2 ? '<span class="badge warn">آخر ' + u.left + ' غرف</span>' : '') + '</a>' +
      '<div class="hr-body"><h3>' + esc(u.name) + '</h3><p class="hr-sub">' + u.size + ' م² · لحد ' + u.cap + ' أفراد · ' + esc(u.view) + '</p>' +
      '<p class="hr-desc">' + esc(u.desc) + '</p><div class="chips">' + u.feats.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join('') + '</div>' +
      '<div class="hr-bot"><div class="rprice"><small>من</small> <b>' + money(u.base) + '</b><small> لليلة</small></div><a class="btn primary" href="' + href + '">شوف التوفر</a></div></div></article>';
  }).join('');
  var stats = (V.stats || []).map(function (s) { return '<div><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>'; }).join('');
  var fac = (V.facilities || []).map(function (f) { return '<div class="hr-f"><b>' + esc(f.t) + '</b><span>' + esc(f.d) + '</span></div>'; }).join('');
  var pk = (V.packages || []).map(function (p) { return '<div class="hr-pk"><h3>' + esc(p.name) + '</h3><b>' + esc(p.price) + '</b><ul>' + p.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><a target="_blank" rel="noopener" href="' + wa(p.wa) + '">اسأل على واتساب</a></div>'; }).join('');
  var gal = V.gallery.map(function (p) { return '<div style="background-image:url(\'' + p + '\')"></div>'; }).join('');
  var faq = (V.faq || []).map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('');
  var rev = (V.testimonials || []).map(function (r) { return '<div class="hr-rv"><div class="st">★★★★★</div><p>' + esc(r.text) + '</p><div class="who"><b>' + esc(r.name) + '</b><span>' + esc(r.on) + '</span></div></div>'; }).join('');
  var near = (V.nearby || []).map(function (n) { return '<li><b>' + esc(n[0]) + '</b><span>' + esc(n[1]) + '</span></li>'; }).join('');
  return top('#/') +
    '<section class="hero"><div class="himg" style="background-image:url(\'' + V.gallery[0] + '\')"></div><div class="hshade"></div>' +
    '<div class="hin"><span class="kind">' + V.kind + '</span><h1>' + esc(V.name) + '</h1><p class="tag">' + esc(V.tagline) + '</p>' +
    '<div class="meta"><span class="chip rate">' + STAR + V.rating + ' <i>(' + V.reviews + ')</i></span>' +
    '<span class="chip">' + esc(V.area) + '</span><span class="chip">' + esc(V.hours) + '</span></div></div></section>' +
    '<main class="sheet hr" style="padding-bottom:92px"><div class="hr-stats">' + stats + '</div>' +
    '<h2 class="h2" id="hsearch">شوف المتاح</h2><p class="hint">اختار التواريخ وعدد الضيوف، وهنعرض لك الغرف المتاحة بأسعارها.</p>' +
    '<div class="card sbox">' +
      '<div class="row-fld"><label class="fld"><span>الدخول</span><input id="q_in" type="date" value="' + from + '" min="' + iso(t) + '"></label>' +
      '<label class="fld"><span>الخروج</span><input id="q_out" type="date" value="' + to + '" min="' + iso(addDays(t, 1)) + '"></label></div>' +
      '<label class="fld"><span>عدد الضيوف</span><select id="q_g"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>' +
      '<button class="btn primary wide" data-a="search">اعرض الغرف المتاحة</button>' +
      '<p class="hint small">أسعار الليلة بتتغير حسب اليوم والموسم. مفيش أي دفع على الصفحة دي.</p></div>' +
    '<div class="trust">' + esc(V.policies.cancel) + ' · عربون ' + Math.round(V.policies.deposit * 100) + '% بس</div>' +
    '<h2 class="h2 hr-h">الغرف والأجنحة</h2><p class="hint">من ' + money(minP) + ' لليلة، والفطار مشمول في كل الغرف.</p><div class="hr-rooms">' + rooms + '</div>' +
    '<h2 class="h2 hr-h">المرافق والخدمات</h2><div class="hr-fs">' + fac + '</div>' +
    (pk ? '<h2 class="h2 hr-h">باقات الإقامة</h2><div class="hr-pks">' + pk + '</div>' : '') +
    '<h2 class="h2 hr-h">صور من الفندق</h2><div class="hr-gal">' + gal + '</div>' +
    '<h2 class="h2 hr-h">الموقع</h2><div class="card hr-loc"><p><b>' + esc(V.area) + '</b><br>' + esc(V.address || '') + '</p><ul>' + near + '</ul><a class="btn ghost" target="_blank" rel="noopener" href="' + wa('السلام عليكم، عايز أعرف طريق الوصول لـ ' + V.name) + '">اسأل عن الطريق</a></div>' +
    '<h2 class="h2 hr-h">مواعيد وسياسات</h2><div class="card hr-pol"><div><b>الوصول</b><span>من ' + esc(V.checkIn) + '</span></div><div><b>المغادرة</b><span>قبل ' + esc(V.checkOut) + '</span></div><div><b>الإلغاء</b><span>' + esc(V.policies.cancel) + '</span></div><div><b>الدفع</b><span>عربون ' + Math.round(V.policies.deposit * 100) + '% وقت الحجز. ' + esc(V.policies.pay) + '.</span></div></div>' +
    '<h2 class="h2 hr-h">آراء النزلاء</h2><p class="hint">تقييمات تجريبية كأمثلة على شكل الصفحة.</p><div class="hr-rvs">' + rev + '</div>' +
    '<h2 class="h2 hr-h">أسئلة بنسمعها كتير</h2><div class="hr-faq">' + faq + '</div>' +
    '<section class="hr-cta"><h2>جاهز تحجز؟</h2><p>اختار تواريخك أو كلمنا على واتساب ونرد عليك.</p><a href="' + q0 + '">اعرض الغرف المتاحة</a><a class="w" target="_blank" rel="noopener" href="' + wa('السلام عليكم، حابب أحجز في ' + V.name) + '">واتساب</a></section>' +
    '<div class="hr-sales"><b>ده نظام حجز جاهز لفندقك.</b> غرف وأسعار حسب الموسم وتوفر لحظي وتأكيد على واتساب ولوحة إدارة. <b>300 ج/شهر</b> أو <b>4000 ج مرة واحدة</b>.<br><a target="_blank" rel="noopener" href="' + wa('السلام عليكم، شفت ديمو نظام حجز الفنادق وعايز أعرف أكتر') + '">اطلبه على واتساب</a></div>' +
    foot() + '</main>' +
    '<nav class="hr-bar"><a class="p" href="#" onclick="document.getElementById(\'hsearch\').scrollIntoView({behavior:\'smooth\'});return false">احجز</a><a class="w" target="_blank" rel="noopener" href="' + wa('السلام عليكم، حابب أحجز في ' + V.name) + '">واتساب</a><a href="tel:+201000889309">اتصل</a></nav>';
}

(function () {
  var st = document.createElement('style');
  st.textContent = [
    '.chip.rate,.chip.rate i{color:#fff}.chip.rate svg{color:#f3c04a}',
    '.hr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 22px}.hr-stats>div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 6px;text-align:center}.hr-stats b{display:block;font-family:var(--display);font-size:20px;color:var(--brand)}.hr-stats span{font-size:12.5px;color:var(--muted)}',
    '.hr-h{margin-top:30px}',
    '.hr-rooms{display:grid;gap:14px}.hr-room{background:var(--surface);border:1px solid var(--line);border-radius:20px;overflow:hidden}.hr-img{display:block;height:200px;background-size:cover;background-position:center;position:relative}.hr-body{padding:14px 16px 16px}.hr-body h3{margin:0 0 2px;font-family:var(--display);font-size:20px}.hr-sub{margin:0 0 6px;color:var(--muted);font-size:13.5px}.hr-desc{margin:0 0 10px;font-size:14px;line-height:1.8}.hr-bot{display:flex;justify-content:space-between;align-items:center;margin-top:12px}.hr-bot b{font-size:20px;color:var(--brand)}.hr-bot small{color:var(--muted)}',
    '.hr-fs{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hr-f{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.hr-f b{display:block;margin-bottom:2px}.hr-f span{font-size:13px;color:var(--muted);line-height:1.7}',
    '.hr-pks{display:grid;gap:12px}.hr-pk{background:linear-gradient(150deg,var(--brand),var(--brand-2));color:#fff;border-radius:20px;padding:18px}.hr-pk h3{margin:0 0 4px;font-family:var(--display);font-size:20px}.hr-pk>b{display:block;margin-bottom:10px;color:var(--accent)}.hr-pk ul{margin:0 0 14px;padding:0;list-style:none}.hr-pk li:before{content:"✓ ";font-weight:800}.hr-pk li{padding:2px 0}.hr-pk a{display:inline-block;background:#fff;color:var(--brand);font-weight:800;border-radius:999px;padding:9px 18px;text-decoration:none}',
    '.hr-gal{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hr-gal div{height:130px;border-radius:14px;background-size:cover;background-position:center}.hr-gal div:first-child{grid-column:1/3;height:200px}',
    '.hr-loc p{margin:0 0 10px;line-height:1.8}.hr-loc ul{list-style:none;margin:0 0 12px;padding:0}.hr-loc li{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.hr-loc li span{color:var(--muted)}',
    '.hr-pol>div{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid var(--line)}.hr-pol>div:first-child{border-top:0}.hr-pol span{color:var(--muted);text-align:left;max-width:68%;line-height:1.7}',
    '.hr-rvs{display:grid;gap:10px}.hr-rv{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px}.hr-rv .st{color:#e0a100;letter-spacing:2px}.hr-rv p{margin:6px 0 10px;line-height:1.8}.hr-rv .who{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}',
    '.hr-faq details{background:var(--surface);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;padding:12px 16px}.hr-faq summary{font-weight:700;cursor:pointer}.hr-faq p{margin:8px 0 0;color:var(--muted);line-height:1.8}',
    '.hr-cta{margin-top:30px;background:var(--ink);color:#fff;border-radius:24px;padding:26px 18px;text-align:center}.hr-cta h2{margin:0 0 6px;font-family:var(--display)}.hr-cta p{margin:0 0 14px;opacity:.8}.hr-cta a{display:inline-block;margin:4px;background:#fff;color:var(--ink);font-weight:800;border-radius:999px;padding:11px 22px;text-decoration:none}.hr-cta a.w{background:#25d366;color:#fff}',
    '.hr-sales{margin-top:18px;border:1.5px dashed var(--brand);border-radius:16px;padding:14px;font-size:13.5px;line-height:1.9;text-align:center}.hr-sales a{color:var(--brand);font-weight:800}',
    '.hr-bar{position:fixed;inset-inline:0;bottom:0;z-index:30;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--bg);border-top:1px solid var(--line);max-width:760px;margin:0 auto}.hr-bar a{flex:1;text-align:center;padding:12px 8px;border-radius:999px;background:var(--soft);color:var(--brand);font-weight:800;text-decoration:none}.hr-bar a.p{flex:2;background:var(--brand);color:#fff}.hr-bar a.w{background:#25d366;color:#fff}',
    '@media(min-width:760px){.hr-rooms{grid-template-columns:1fr 1fr}.hr-fs{grid-template-columns:repeat(3,1fr)}.hr-pks,.hr-rvs{grid-template-columns:repeat(3,1fr)}.hr-gal{grid-template-columns:repeat(3,1fr)}.hr-gal div:first-child{grid-column:1/4;height:280px}}'
  ].join('\n');
  document.head.appendChild(st);
})();

function vResults(r) {
  var SP = '<div style="height:66px"></div>';
  var from = r.q.get('in') || iso(addDays(today(), 1)), to = r.q.get('out') || iso(addDays(today(), 3));
  var g = +(r.q.get('g') || 2), sort = r.q.get('sort') || 'rec', maxp = +(r.q.get('max') || 0);
  var n = nights(from, to);
  var rows = V.units.map(function (u) { var qt = quote(u.id, from, to); return { u: u, q: qt }; })
    .filter(function (x) { return x.q.ok && x.q.left > 0 && x.u.cap >= g && (!maxp || x.q.avg <= maxp); });
  if (sort === 'low') rows.sort(function (a, b) { return a.q.avg - b.q.avg; });
  else if (sort === 'high') rows.sort(function (a, b) { return b.q.avg - a.q.avg; });
  else rows.sort(function (a, b) { return (b.q.left - a.q.left) || (a.q.avg - b.q.avg); });
  var base = '#/search?in=' + from + '&out=' + to + '&g=' + g;
  return top('#/') +
    SP + '<main class="sheet narrow"><div class="qbar"><div><b>' + esc(V.name) + '</b><small>' + fdate(from) + ' ← ' + fdate(to) + ' · ' + n + ' ليلة · ' + g + ' ضيف</small></div>' +
    '<a class="btn ghost sm" href="' + base + '">تعديل</a></div>' +
    '<div class="sorts">' + [['rec', 'الأنسب'], ['low', 'الأرخص'], ['high', 'الأغلى']].map(function (s) {
      return '<a class="sort' + (sort === s[0] ? ' on' : '') + '" href="' + base + '&sort=' + s[0] + (maxp ? '&max=' + maxp : '') + '">' + s[1] + '</a>';
    }).join('') + '</div>' +
    '<div class="sorts"><span class="lbl">أقصى سعر لليلة</span>' + [0, 1000, 1500, 2500].map(function (m) {
      return '<a class="sort' + (maxp === m ? ' on' : '') + '" href="' + base + '&sort=' + sort + (m ? '&max=' + m : '') + '">' + (m ? money(m) : 'الكل') + '</a>';
    }).join('') + '</div>' +
    '<p class="hint small">' + rows.length + ' غرفة متاحة للتواريخ دي</p>' +
    rows.map(function (x) {
      var u = x.u, qt = x.q, href = '#/unit/' + u.id + '?in=' + from + '&out=' + to + '&g=' + g;
      return '<article class="rcard"><a class="rimg" href="' + href + '" style="background-image:url(\'' + u.photo + '\')">' +
        (qt.left <= 2 ? '<span class="badge warn">آخر ' + qt.left + '</span>' : '') + '</a>' +
        '<div class="rbody"><div class="rtop"><h3>' + esc(u.name) + '</h3><span class="rate"><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>' + V.rating + '</span></div>' +
        '<p class="rsub">' + u.size + ' م² · لحد ' + u.cap + ' أفراد · ' + esc(u.view) + '</p>' +
        '<div class="chips">' + u.feats.slice(0, 3).map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join('') + '</div>' +
        '<div class="rbot"><div class="rprice"><b>' + money(qt.avg) + '</b><small>لليلة · ' + money(qt.total) + ' الإجمالي لـ ' + n + ' ليلة</small></div>' +
        '<a class="btn primary" href="' + href + '">اختار</a></div></div></article>';
    }).join('') +
    (rows.length ? '' : '<div class="card empty">مفيش غرف متاحة بالفلتر ده. جرّب تواريخ تانية أو ارفع أقصى سعر.</div>') +
    foot() + '</main>';
}

function vUnit(r) {
  var id = r.path.split('/')[2], u = V.units.filter(function (x) { return x.id === id; })[0];
  if (!u) return vSearch();
  var from = r.q.get('in'), to = r.q.get('out'), g = +(r.q.get('g') || 2);
  var qt = quote(u.id, from, to), n = nights(from, to);
  var days = Object.keys(qt.map).slice(0, 14);
  return top('#/search?in=' + from + '&out=' + to + '&g=' + g) +
    '<main class="sheet pad0"><div class="gal">' + V.gallery.map(function (p, i) {
      return '<div class="gshot' + (i === 0 ? ' big' : '') + '" style="background-image:url(\'' + p + '\')"></div>';
    }).join('') + '</div>' +
    '<div class="pbody"><div class="ptitle"><div><h2>' + esc(u.name) + '</h2><p class="rsub">' + esc(V.name) + ' · ' + esc(V.area) + ' · ' + u.size + ' م²</p></div>' +
    '<span class="rate big"><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>' + V.rating + ' <i>(' + V.reviews + ')</i></span></div>' +
    '<p class="desc">' + esc(u.desc) + '</p>' +
    '<h4 class="sect">مميزات الغرفة</h4><div class="chips">' + u.feats.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join('') + '</div>' +
    '<h4 class="sect">في الفندق</h4><div class="chips">' + V.amenities.map(function (f) { return '<span class="tag soft">' + esc(f) + '</span>'; }).join('') + '</div>' +
    '<h4 class="sect">الأسعار حول التواريخ المختارة</h4><div class="strip">' + days.map(function (d) {
      var st = qt.map[d];
      return '<div class="sday' + (st.closed ? ' off' : '') + '"><b>' + parse(d).getDate() + '</b><small>' + (st.closed ? 'محجوز' : Math.round(st.price / 100) / 10 + 'ك') + '</small></div>';
    }).join('') + '</div>' +
    '<h4 class="sect">السياسات</h4><div class="card pol"><div><span>الدخول</span><b>' + V.checkIn + '</b></div><div><span>الخروج</span><b>' + V.checkOut + '</b></div>' +
    '<div><span>العربون</span><b>' + Math.round(V.policies.deposit * 100) + '% دلوقتي</b></div><p>' + esc(V.policies.cancel) + ' <em>افتراضي للديمو</em></p></div>' +
    '<h4 class="sect">السعر</h4><div class="card sum">' +
      '<div><span>' + money(qt.avg) + ' × ' + n + ' ليلة</span><b>' + money(qt.sum) + '</b></div>' +
      '<div><span>رسوم خدمة 5%</span><b>' + money(qt.fees) + '</b></div>' +
      '<div><span>ضريبة 14%</span><b>' + money(qt.tax) + '</b></div>' +
      '<div class="tot"><span>الإجمالي</span><b>' + money(qt.total) + '</b></div>' +
      '<div class="dep"><span>العربون المطلوب دلوقتي (' + Math.round(V.policies.deposit * 100) + '%)</span><b>' + money(qt.dep) + '</b></div>' +
    '</div>' + foot() + '</div></main>' +
    '<div class="dock"><div class="dk"><div class="dsum"><b>' + money(qt.total) + '</b><small>' + n + ' ليلة · ' + g + ' ضيف</small></div>' +
    '<button class="btn primary" data-a="add" data-id="' + u.id + '">أضف للحجز</button></div></div>';
}

function vCart() {
  var c = cart();
  if (!c) return vSearch();
  var SP = '<div style="height:66px"></div>';
  var u = V.units.filter(function (x) { return x.id === c.unit; })[0], qt = quote(c.unit, c.from, c.to), n = qt.n;
  return top('#/unit/' + c.unit + '?in=' + c.from + '&out=' + c.to + '&g=' + c.g) +
    SP + '<main class="sheet narrow"><h2 class="h2">حجزك</h2>' +
    '<article class="card line"><div class="limg" style="background-image:url(\'' + u.photo + '\')"></div>' +
    '<div class="lbody"><b>' + esc(u.name) + '</b><small>' + fdate(c.from) + ' ← ' + fdate(c.to) + ' · ' + n + ' ليلة · ' + c.g + ' ضيف</small>' +
    '<a class="lnk" href="#/search?in=' + c.from + '&out=' + c.to + '&g=' + c.g + '">تغيير</a></div></article>' +
    '<h4 class="sect">بيانات الضيف</h4><div class="card sbox">' +
      '<label class="fld"><span>الاسم</span><input id="f_name" autocomplete="name" placeholder="الاسم بالكامل"></label>' +
      '<label class="fld"><span>الموبايل</span><input id="f_phone" inputmode="tel" placeholder="01xxxxxxxxx"></label>' +
      '<label class="fld"><span>الإيميل (اختياري)</span><input id="f_email" inputmode="email" placeholder="name@mail.com"></label>' +
      '<label class="fld"><span>طلبات خاصة (اختياري)</span><textarea id="f_notes" rows="2"></textarea></label>' +
    '</div>' +
    '<h4 class="sect">تفصيل السعر</h4><div class="card sum">' +
      '<div><span>' + money(qt.avg) + ' × ' + n + ' ليلة</span><b>' + money(qt.sum) + '</b></div>' +
      '<div><span>رسوم خدمة 5%</span><b>' + money(qt.fees) + '</b></div>' +
      '<div><span>ضريبة 14%</span><b>' + money(qt.tax) + '</b></div>' +
      '<div class="tot"><span>الإجمالي</span><b>' + money(qt.total) + '</b></div>' +
      '<div class="dep"><span>العربون دلوقتي (' + Math.round(V.policies.deposit * 100) + '%)</span><b>' + money(qt.dep) + '</b></div>' +
      '<p class="hint small">' + esc(V.policies.pay) + ' · ' + esc(V.policies.cancel) + ' <em>افتراضي للديمو</em></p>' +
    '</div>' +
    '<p class="hint small" id="cerr"></p>' + foot() + '</main>' +
    '<div class="dock"><div class="dk"><div class="dsum"><b>' + money(qt.dep) + '</b><small>عربون دلوقتي</small></div>' +
    '<button class="btn primary" data-a="confirm">أكّد الحجز</button></div></div>';
}

async function vDone(r) {
  var code = (r.path.split('/')[2] || '').toUpperCase(), b = await DB.get(code);
  if (!b) return '<main class="sheet"><p class="hint">الحجز مش موجود على الجهاز ده.</p></main>';
  return top('#/') + '<div style="height:66px"></div><main class="sheet narrow"><div class="okh"><div class="okc">' +
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>' +
    '<h2>تم استلام حجزك</h2><p class="hint">' + esc(V.name) + ' هيراجعه ويأكدلك على واتساب في أقرب وقت.</p></div>' +
    '<div class="ticket"><span class="tlab">رقم الحجز</span><b class="tcode">' + b.code + '</b>' +
      '<div class="trows"><div><span>الغرفة</span><b>' + esc(b.unit_name) + '</b></div>' +
      '<div><span>الدخول</span><b>' + fdate(b.start_date) + '</b></div>' +
      '<div><span>الخروج</span><b>' + fdate(b.end_date) + '</b></div>' +
      '<div><span>المدة</span><b>' + b.nights + ' ليلة</b></div>' +
      '<div><span>الضيوف</span><b>' + b.guests + '</b></div>' +
      '<div><span>الاسم</span><b>' + esc(b.guest_name) + '</b></div>' +
      '<div class="tot"><span>الإجمالي</span><b>' + money(b.total) + '</b></div>' +
      '<div><span>العربون</span><b>' + money(b.deposit) + '</b></div></div></div>' +
    '<a class="btn wa wide" target="_blank" rel="noopener" href="https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent('حجز جديد · ' + V.name + '\nرقم الحجز: ' + b.code + '\nالغرفة: ' + b.unit_name + '\nمن ' + b.start_date + ' إلى ' + b.end_date) + '">أكّد على واتساب</a>' +
    '<div class="two"><a class="btn ghost" href="#/track/' + b.code + '">تتبّع الحجز</a><button class="btn ghost" data-a="ics" data-code="' + b.code + '">ضيفه للتقويم</button></div>' +
    '<p class="mail hint small" id="mail"></p>' + foot() + '</main>';
}

async function vTrack(r) {
  var code = (r.path.split('/')[2] || '').toUpperCase();
  if (!code) {
    return top('#/') + '<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">تتبّع حجزك</h2>' +
      '<p class="hint">اكتب رقم الحجز اللي وصلك بعد الحجز.</p><div class="card sbox">' +
      '<label class="fld"><span>رقم الحجز</span><input id="t_code" placeholder="مثال: H4V5L9" style="text-transform:uppercase"></label>' +
      '<button class="btn primary wide" data-a="track">اعرض الحجز</button></div>' + foot() + '</main>';
  }
  var b = await DB.get(code);
  if (!b) return top('#/track') + '<div style="height:66px"></div><main class="sheet narrow"><div class="card empty">مفيش حجز بالرقم ده. راجع الكود، ولو لسه مش لاقيه كلّم المكان اللي حجزت فيه.</div></main>';
  var ST = { pending: ['في انتظار التأكيد', 'warn'], confirmed: ['مؤكد', 'ok'], rejected: ['مرفوض', 'no'] };
  var st = ST[b.status] || ST.pending;
  return top('#/') + '<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">حجز ' + b.code + '</h2>' +
    '<div class="tl"><span class="dot on"></span><span class="tlx"><b>اتسجل</b><small>' + new Date(b.created_at).toLocaleDateString('ar-EG') + '</small></span></div>' +
    '<div class="tl"><span class="dot' + (b.status !== 'pending' ? ' on' : '') + '"></span><span class="tlx"><b>' + st[0] + '</b><small>' + (b.status === 'pending' ? 'المكان بيراجع الحجز' : 'اتحدث بواسطة المكان') + '</small></span></div>' +
    '<div class="card sum">' +
      '<div><span>الغرفة</span><b>' + esc(b.unit_name) + '</b></div>' +
      '<div><span>الدخول</span><b>' + fdate(b.start_date) + '</b></div>' +
      '<div><span>الخروج</span><b>' + fdate(b.end_date) + '</b></div>' +
      '<div><span>الضيوف</span><b>' + b.guests + '</b></div>' +
      '<div class="tot"><span>الإجمالي</span><b>' + money(b.total) + '</b></div>' +
    '</div>' +
    '<a class="btn wa wide" target="_blank" rel="noopener" href="https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent('استفسار عن حجز ' + b.code) + '">كلّم المكان على واتساب</a>' +
    '<p class="hint small">الحالة بتتحدث من لوحة الإدارة على نفس الجهاز.</p>' + foot() + '</main>';
}

async function vAdmin() {
  var all = (await DB.list(V.id)) || [];
  var pending = all.filter(function (b) { return b.status === 'pending'; });
  var conf = all.filter(function (b) { return b.status === 'confirmed'; });
  var rev = conf.reduce(function (s, b) { return s + b.total; }, 0);
  var days = []; for (var i = 0; i < 10; i++) days.push(iso(addDays(today(), i)));
  function occ(u, d) {
    return all.filter(function (b) {
      return b.unit_id === u.id && b.status !== 'rejected' && b.start_date <= d && b.end_date > d;
    }).length;
  }
  return top('#/') + '<div style="height:66px"></div><main class="sheet narrow"><h2 class="h2">لوحة الإدارة</h2>' +
    '<p class="hint small">الحجوزات بتتحفظ على السيرفر، وأي حجز جديد بيوصل إشعار على إيميل المكان.</p>' +
    '<div class="kpis"><div class="kpi"><b>' + pending.length + '</b><span>في الانتظار</span></div>' +
    '<div class="kpi"><b>' + conf.length + '</b><span>مؤكد</span></div>' +
    '<div class="kpi"><b>' + money(rev) + '</b><span>إيراد مؤكد</span></div></div>' +
    '<h4 class="sect">إشغال الغرف (10 أيام)</h4><div class="card occwrap"><div class="occ">' +
      '<div class="occrow head"><span></span>' + days.map(function (d) { return '<span>' + parse(d).getDate() + '</span>'; }).join('') + '</div>' +
      V.units.map(function (u) {
        return '<div class="occrow"><span class="un">' + esc(u.name) + '</span>' + days.map(function (d) {
          var c = occ(u, d), full = c >= u.left;
          return '<span class="cell' + (c ? ' b' : '') + (full ? ' full' : '') + '">' + (c || '·') + '</span>';
        }).join('') + '</div>';
      }).join('') + '</div></div>' +
    '<h4 class="sect">حجوزات</h4>' +
    (all.length ? all.map(function (b) {
      return '<article class="bk ' + b.status + '"><div class="bkh"><span class="avs">' + esc(b.guest_name.charAt(0)) + '</span>' +
        '<div class="bkn"><strong>' + esc(b.guest_name) + '</strong><small><bdi>' + esc(b.guest_phone) + '</bdi> · ' + b.code + '</small></div>' +
        '<span class="stt">' + ({ pending: 'في الانتظار', confirmed: 'مؤكد', rejected: 'مرفوض' })[b.status] + '</span></div>' +
        '<div class="bkd"><span>' + esc(b.unit_name) + '</span><span>' + fdate(b.start_date) + ' ← ' + fdate(b.end_date) + '</span><span>' + b.guests + ' ضيف</span><span>' + money(b.total) + '</span></div>' +
        '<div class="bka">' + (b.status === 'pending' ? '<button class="btn ok" data-a="st" data-id="' + b.id + '" data-s="confirmed">تأكيد</button><button class="btn no" data-a="st" data-id="' + b.id + '" data-s="rejected">رفض</button>' : '<button class="btn ghost" data-a="st" data-id="' + b.id + '" data-s="pending">رجّعه للانتظار</button>') +
        '<a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/' + (b.guest_phone || '').replace(/^0/, '20') + '?text=' + encodeURIComponent('حجز ' + b.code) + '">رد على واتساب</a></div></article>';
    }).join('') : '<div class="card empty">مفيش حجوزات لسه. اعمل حجز من الصفحة وهتلاقيه هنا.</div>') +
    '<button class="btn ghost wide" data-a="reset">رجّع بيانات المثال</button>' + foot() + '</main>';
}

async function render() {
  var r = route(), h;
  if (r.path === '/' || r.path === '') h = vSearch();
  else if (r.path === '/search') h = vResults(r);
  else if (r.path.indexOf('/unit/') === 0) h = vUnit(r);
  else if (r.path === '/cart') h = vCart();
  else if (r.path.indexOf('/done/') === 0) h = await vDone(r);
  else if (r.path.indexOf('/track') === 0) h = await vTrack(r);
  else if (r.path === '/admin') h = await vAdmin();
  else h = vSearch();
  root.innerHTML = h;
  window.scrollTo(0, 0);
  var s = q('#mail');
  if (s && sessionStorage.getItem('bk_mail')) { s.textContent = sessionStorage.getItem('bk_mail'); sessionStorage.removeItem('bk_mail'); }
}

document.addEventListener('click', async function (e) {
  var t = e.target.closest('[data-a]');
  if (!t) return;
  var a = t.getAttribute('data-a');
  if (a === 'search') {
    var i = q('#q_in').value, o = q('#q_out').value, g = q('#q_g').value;
    if (!i || !o || nights(i, o) < 1) { var er = q('#cerr'); if (er) er.textContent = 'تاريخ الخروج لازم يكون بعد الدخول'; return; }
    go('/search?in=' + i + '&out=' + o + '&g=' + g);
  } else if (a === 'add') {
    var r = route();
    setCart({ unit: t.getAttribute('data-id'), from: r.q.get('in'), to: r.q.get('out'), g: +(r.q.get('g') || 2) });
    go('/cart');
  } else if (a === 'confirm') {
    var c = cart(); if (!c) return;
    var name = q('#f_name').value.trim(), ph = q('#f_phone').value.trim(), em = q('#f_email').value.trim(), nt = q('#f_notes').value.trim();
    var err = q('#cerr');
    if (name.length < 3) { err.textContent = 'اكتب الاسم بالكامل'; return; }
    if (!/^01[0-9]{9}$/.test(ph)) { err.textContent = 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01'; return; }
    var u = V.units.filter(function (x) { return x.id === c.unit; })[0], qt = quote(c.unit, c.from, c.to);
    var b = await DB.create({ venue_id: V.id, unit_id: u.id, unit_name: u.name, guest_name: name, guest_phone: ph, guest_email: em, notes: nt, start_date: c.from, end_date: c.to, guests: c.g, nights: qt.n, total: qt.total, deposit: qt.dep, fees: qt.fees, tax: qt.tax, nights_total: qt.sum });
    sessionStorage.removeItem('bk_cart');
    mail(b);
    go('/done/' + b.code);
  } else if (a === 'track') {
    var v = (q('#t_code').value || '').trim().toUpperCase();
    if (v) go('/track/' + v);
  } else if (a === 'st') {
    await DB.setStatus(t.getAttribute('data-id'), t.getAttribute('data-s'));
    render();
  } else if (a === 'reset') {
    if (confirm('هيتمسح كل الحجوزات من قاعدة البيانات؟')) { await DB.reset(); render(); }
  } else if (a === 'ics') {
    ics(t.getAttribute('data-code'));
  }
});

function mail(b) {
  /* The notification email is sent by the database itself on insert, so it never
     depends on this page or the browser being open. */
  sessionStorage.setItem('bk_mail', 'الحجز اتسجل، والإشعار اتبعت على إيميل المكان.');
  var m = q('#mail'); if (m) m.textContent = sessionStorage.getItem('bk_mail');
}
function ics(code) {
  var b = DB.get(code); if (!b) return;
  var dt = function (s) { return s.replace(/-/g, ''); };
  var icsTxt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//booking-demo//AR', 'BEGIN:VEVENT', 'UID:' + b.id,
    'DTSTAMP:' + dt(b.start_date) + 'T120000', 'DTSTART;VALUE=DATE:' + dt(b.start_date), 'DTEND;VALUE=DATE:' + dt(b.end_date),
    'SUMMARY:' + V.name + ' - ' + b.unit_name, 'LOCATION:' + V.area, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  var a = document.createElement('a');
  a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(icsTxt);
  a.download = 'booking-' + b.code + '.ics'; a.click();
}

DB.seedRates(V, V.units);
window.addEventListener('hashchange', render);
if (!location.hash) location.hash = '#/';
render();
})();
