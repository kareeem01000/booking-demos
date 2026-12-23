/* gym.js — premium tier for the gym vertical. Registers itself on window.PAGE.
   Depends on pages5.js having loaded first (window.PAGE.h holds the shared helpers). */
(function () {
  'use strict';
  var H = window.PAGE && window.PAGE.h;
  if (!H) return;

  function gymDock(x, cur, first) {
    var money = x.money;
    var label = cur ? cur.name : 'من ' + money(first.price);
    var sub = cur ? money(cur.price) + ' · ' + cur.dur + ' دقيقة' : 'اختار الحصة والكابتن';
    return '<div class="dock dock-prem" id="dock">' +
      '<div class="d1"><b>' + x.esc(label) + '</b><span>' + sub + '</span></div>' +
      '<a class="btn" href="#book" data-a="jump">' + (cur ? 'كمّل الحجز' : 'احجز حصتك') + '</a></div>';
  }

  function gymPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var first = x.SVC[0] || { price: 0 };
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var cur = null;
    x.SVC.forEach(function (s) { if (s.id === S.svc) cur = s; });
    var hoursParts = String(V.hours || '').split('·');
    var dayPart = (hoursParts[0] || '').trim();
    var hourPart = (hoursParts[1] || '').trim();

    var hero = '<section class="hero hero-gym">' +
      '<figure class="media"><img src="img/gym-hero.jpg" alt="' + esc(V.name) + '" fetchpriority="high" width="1400" height="1000"></figure>' +
      '<div class="wrap hero-in">' +
        '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<div class="hg-meta"><span class="hg-rate">★ <b>' + V.rating + '</b></span>' +
        '<span>' + V.reviews + ' مراجعة</span><span class="hg-sep"></span><span>' + esc(V.area) + '</span></div>' +
        '<a class="btn btn-hero" href="#book" data-a="jump">احجز حصتك</a>' +
      '</div></section>';

    var trust = '<section class="trustbar"><div class="wrap trust-in">' +
      '<div class="ti"><b>' + V.rating + '</b><span>تقييم · ' + V.reviews + ' مراجعة</span></div>' +
      '<div class="ti"><b>' + esc(V.area) + '</b><span>' + esc(V.kind || '') + '</span></div>' +
      '<div class="ti"><b>' + esc(dayPart) + '</b><span>' + esc(hourPart) + '</span></div>' +
    '</div></section>';

    var book = H.bookPanel(x, 'احجز حصتك',
      'الأسعار بالجنيه · عربون ' + dep + '% والباقي في الجيم');

    var feat = ['s_pt', 's_inbody', 's_try'];
    var photos = { s_pt: 'img/gym-train.jpg', s_inbody: 'img/gym-room.jpg', s_try: 'img/gym-lift.jpg' };
    var featCards = feat.map(function (id) {
      var sv = null;
      x.SVC.forEach(function (z) { if (z.id === id) sv = z; });
      if (!sv) return '';
      return '<button class="fcard" data-a="pick" data-id="' + sv.id + '">' +
        '<span class="fc-img"><img src="' + (photos[id] || 'img/gym-train.jpg') + '" alt="' + esc(sv.name) + '" loading="lazy" width="800" height="600"></span>' +
        '<span class="fc-body"><span class="fc-name">' + esc(sv.name) + '</span>' +
          '<span class="fc-meta"><b>' + money(sv.price) + '</b><i>' + sv.dur + ' دقيقة</i></span></span>' +
      '</button>';
    }).join('');

    var menu = '<section class="sec" id="menu"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">ابدأ من هنا</p><h2>حصة، تقييم، أو تجربة</h2></div>' +
      '<div class="fcards">' + featCards + '</div>' +
      '<div class="sec-h rv sec-h2"><h2>كل الحصص والأسعار</h2>' +
      '<p class="sub">كل حصة بمدة وسعر، ودوس عليها تروح للحجز على طول.</p></div>' +
      '<div class="plist">' + (V.cats || []).map(function (c) {
        var list = x.SVC.filter(function (s) { return s.cat === c.id; });
        if (!list.length) return '';
        return '<div class="pgroup rv"><h3>' + esc(c.name) + '</h3>' + list.map(function (s) {
          return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
            '<span class="pn"><b>' + esc(s.name) + '</b><span>' + esc(s.desc || '') + '</span></span>' +
            '<span class="pp">' + money(s.price) + '<em>' + s.dur + ' د</em></span></button>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var coaches = (x.RES || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الكباتن</p><h2>اختار الكابتن اللي يناسب هدفك</h2>' +
      '<p class="sub">كل كابتن بمواعيده، وأقرب ميعاد فاضي بيظهر جنبه.</p></div>' +
      '<div class="clist">' + x.RES.map(function (r, ri) {
        var free = x.slotsFor(r.id, S.day);
        return '<button class="crow rv" data-a="doc" data-id="' + r.id + '">' +
          '<span class="cn">' + (ri + 1 < 10 ? '0' : '') + (ri + 1) + '</span>' +
          '<span class="ct"><b>' + esc(r.name) + '</b><span>' + esc(r.title || '') + '</span>' +
          '<span class="cfree">' + (free.length ? 'أقرب ميعاد ' + esc(H.fmt(free[0])) : 'مشغول النهاردة') + '</span></span>' +
          '<span class="crate">★ ' + (r.rating || '') + '</span>' +
          '<span class="carw" aria-hidden="true">‹</span></button>';
      }).join('') + '</div></div></section>' : '';

    var packs = (V.packages || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">اشتراكات</p><h2>باقات أوفر من الحصة</h2>' +
      '<p class="sub">كل باقة بتفاصيلها، ولو عايز تحجزها كلّمهم على واتساب.</p></div>' +
      '<div class="packs">' + V.packages.map(function (p) {
        return '<article class="pack rv"><h3>' + esc(p.name) + '</h3><div class="price">' + esc(p.price) + '</div>' +
          '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn-ghost" href="' + x.wa(p.wa) + '" target="_blank" rel="noopener">اسأل على واتساب</a></article>';
      }).join('') + '</div></div></section>' : '';

    var stats = (V.stats || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="trust-in" style="padding:0">' + V.stats.map(function (s) {
        return '<div class="ti"><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>';
      }).join('') + '</div></div></section>' : '';

    var revs = (V.reviewsEx || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">آراء الأعضاء</p><h2>' + V.rating + ' من 5 في ' + V.reviews + ' مراجعة</h2></div>' +
      H.quotes(x, V.reviewsEx) + '</div></section>' : '';

    var place = '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الفروع</p><h2>تلاقينا فين</h2></div>' +
      '<div class="brgrid">' + (V.branches || []).map(function (b) {
        return '<div class="brrow rv"><div class="b1"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p></div>' +
          '<div class="b2"><b>' + esc(b.hours || b.note || '') + '</b></div></div>';
      }).join('') + '</div>' +
      ((V.hoursList || []).length ? '<dl class="hours">' + V.hoursList.map(function (h) {
        return '<div><dt>' + esc(h[0]) + '</dt><dd>' + esc(h[1]) + '</dd></div>';
      }).join('') + '</dl>' : '') +
    '</div></section>';

    var steps = (V.steps || []).length ? H.how(x, V.steps) : '';

    return H.hd(x, 'احجز') + hero + trust + book + menu + coaches + packs + stats + revs + place + steps +
      H.faq(x) + H.foot(x) + gymDock(x, cur, first);
  }

  window.PAGE.gym = gymPage;
})();
