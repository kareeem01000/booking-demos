/* clinic.js — premium tier for the dental clinic vertical. Registers itself on window.PAGE.
   Depends on pages5.js having loaded first (window.PAGE.h holds the shared helpers). */
(function () {
  'use strict';
  var H = window.PAGE && window.PAGE.h;
  if (!H) return;

  function initials(name) {
    var s = String(name || '').replace(/^د\.\s*/, '').trim();
    return s.charAt(0) || 'د';
  }

  function clinicDock(x, cur, first) {
    var money = x.money;
    var label = cur ? cur.name : 'من ' + money(first.price);
    var sub = cur ? money(cur.price) + ' · ' + cur.dur + ' دقيقة' : 'اختار الخدمة والميعاد';
    return '<div class="dock dock-prem" id="dock">' +
      '<div class="d1"><b>' + x.esc(label) + '</b><span>' + sub + '</span></div>' +
      '<a class="btn" href="#book" data-a="jump">' + (cur ? 'كمّل الحجز' : 'احجز ميعادك') + '</a></div>';
  }

  function clinicPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var first = x.SVC[0] || { price: 0 };
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var cur = null;
    x.SVC.forEach(function (s) { if (s.id === S.svc) cur = s; });
    var hoursParts = String(V.hours || '').split('·');
    var dayPart = (hoursParts[0] || '').trim();
    var hourPart = (hoursParts[1] || '').trim();

    var hero = '<section class="hero hero-clinic">' +
      '<figure class="media"><img src="img/clinic-hero.jpg" alt="' + esc(V.name) + '" fetchpriority="high" width="1400" height="1000"></figure>' +
      '<div class="wrap hero-in">' +
        '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<div class="hc-meta"><span class="hc-rate">★ <b>' + V.rating + '</b></span>' +
        '<span>' + V.reviews + ' مراجعة</span><span class="hc-sep"></span><span>' + esc(V.area) + '</span></div>' +
        '<a class="btn btn-hero" href="#book" data-a="jump">احجز ميعادك</a>' +
      '</div></section>';

    var trust = '<section class="trustbar"><div class="wrap trust-in">' +
      '<div class="ti"><b>' + V.rating + '</b><span>تقييم · ' + V.reviews + ' مراجعة</span></div>' +
      '<div class="ti"><b>' + esc(V.area) + '</b><span>' + esc(V.kind || '') + '</span></div>' +
      '<div class="ti"><b>' + esc(dayPart) + '</b><span>' + esc(hourPart) + '</span></div>' +
    '</div></section>';

    var book = H.bookPanel(x, 'احجز ميعادك',
      'الأسعار بالجنيه · عربون ' + dep + '% والباقي في العيادة');

    var feat = ['s_check', 's_white', 's_clean'];
    var photos = { s_check: 'img/clinic-consult.jpg', s_white: 'img/clinic-align.jpg', s_clean: 'img/clinic-treat.jpg' };
    var featCards = feat.map(function (id) {
      var sv = null;
      x.SVC.forEach(function (z) { if (z.id === id) sv = z; });
      if (!sv) return '';
      return '<button class="fcard" data-a="pick" data-id="' + sv.id + '">' +
        '<span class="fc-img"><img src="' + (photos[id] || 'img/clinic-consult.jpg') + '" alt="' + esc(sv.name) + '" loading="lazy" width="800" height="600"></span>' +
        '<span class="fc-body"><span class="fc-name">' + esc(sv.name) + '</span>' +
          '<span class="fc-meta"><b>' + money(sv.price) + '</b><i>' + sv.dur + ' دقيقة</i></span></span>' +
      '</button>';
    }).join('');

    var menu = '<section class="sec" id="menu"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">أشهر الخدمات</p><h2>ابدأ من اللي محتاجه</h2></div>' +
      '<div class="fcards">' + featCards + '</div>' +
      '<div class="sec-h rv sec-h2"><h2>كل الخدمات والأسعار</h2>' +
      '<p class="sub">كل خدمة بمدة وسعر، ودوس عليها تروح للحجز على طول.</p></div>' +
      '<div class="plist">' + (V.cats || []).map(function (c) {
        var list = x.SVC.filter(function (s) { return s.cat === c.id; });
        if (!list.length) return '';
        return '<div class="pgroup rv"><h3>' + esc(c.name) + '</h3>' + list.map(function (s) {
          return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
            '<span class="pn"><b>' + esc(s.name) + '</b><span>' + esc(s.desc || '') + '</span></span>' +
            '<span class="pp">' + money(s.price) + '<em>' + s.dur + ' د</em></span></button>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var docs = (x.RES || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">فريق العيادة</p><h2>اختار الدكتور اللي يناسبك</h2>' +
      '<p class="sub">كل دكتور بمواعيده، وأقرب ميعاد فاضي بيظهر جنبه.</p></div>' +
      '<div class="dlist">' + x.RES.map(function (r) {
        var free = x.slotsFor(r.id, S.day);
        return '<button class="drow rv" data-a="doc" data-id="' + r.id + '">' +
          '<span class="dmono" aria-hidden="true">' + esc(initials(r.name)) + '</span>' +
          '<span class="dt"><b>' + esc(r.name) + '</b><span>' + esc(r.title || '') + '</span>' +
          '<span class="dfree">' + (free.length ? 'أقرب ميعاد ' + esc(H.fmt(free[0])) : 'مشغول النهاردة') + '</span></span>' +
          '<span class="drate">★ ' + (r.rating || '') + '</span>' +
          '<span class="darw" aria-hidden="true">‹</span></button>';
      }).join('') + '</div></div></section>' : '';

    var stats = (V.stats || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="trust-in" style="padding:0">' + V.stats.map(function (s) {
        return '<div class="ti"><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>';
      }).join('') + '</div></div></section>' : '';

    var revs = (V.reviewList || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">آراء المرضى</p><h2>' + V.rating + ' من 5 في ' + V.reviews + ' مراجعة</h2></div>' +
      H.quotes(x, V.reviewList) + '</div></section>' : '';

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

    return H.hd(x, 'احجز') + hero + trust + book + menu + docs + stats + revs + place + steps + H.faq(x) +
      H.foot(x) + clinicDock(x, cur, first);
  }

  window.PAGE.clinic = clinicPage;
  window.PAGE.dental = clinicPage;  /* data-clinic.js carries slug 'dental' */
})();
