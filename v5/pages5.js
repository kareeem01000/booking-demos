/* pages5.js — three art directions over one booking engine.
   Each builder receives the engine context (data, helpers, booking card). */
window.PAGE = (function () {
  'use strict';

  var ICO = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h2.9l1.5 3.7-2 1.4a11 11 0 0 0 5.4 5.4l1.4-2 3.7 1.5v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6a8.4 8.4 0 0 0 3.4 3c1.4.6 1.9.6 2.3.5.5-.1 1.3-.6 1.5-1.1.2-.6.2-1 .1-1.1z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 20 6v6c0 4.6-3.4 7.6-8 8.8-4.6-1.2-8-4.2-8-8.8V6z"/><path d="M8.6 12.2l2.4 2.4 4.4-4.6"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>'
  };

  /* ---------- shared chrome ---------- */
  function hd(x, ctaText) {
    var V = x.V, esc = x.esc;
    return '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="#/">' +
        '<span class="mark">' + esc(String(V.name || 'د').charAt(0)) + '</span>' +
        '<span class="brand-txt"><b>' + esc(V.name) + '</b><span>' + esc(V.kind || '') + (V.area ? ' · ' + esc(V.area) : '') + '</span></span>' +
      '</a>' +
      '<div class="hd-act">' +
        '<a class="icon-btn" href="tel:' + esc(V.phone || '') + '" aria-label="اتصل">' + ICO.phone + '</a>' +
        '<a class="icon-btn" href="' + x.wa('السلام عليكم، عايز أحجز في ' + V.name) + '" target="_blank" rel="noopener" aria-label="واتساب">' + ICO.wa + '</a>' +
        '<a class="cta-sm" href="#book" data-a="jump">' + (ctaText || 'احجز') + '</a>' +
      '</div></div></header>';
  }

  function foot(x) {
    var V = x.V, esc = x.esc;
    return '<footer class="foot"><div class="wrap">' +
      '<div class="foot-top">' +
        '<div><div class="fb">' + esc(V.name) + '</div><div class="fl">' + esc(V.hours || '') + '<br>' + esc(V.area || '') + '</div></div>' +
        '<div><div class="fl"><a href="tel:' + esc(V.phone || '') + '" dir="ltr">' + esc(V.phone || '') + '</a><br>' +
        '<a href="' + x.wa('السلام عليكم') + '" target="_blank" rel="noopener">واتساب</a></div></div>' +
      '</div>' +
      '<div class="note"><b>صفحة عرض.</b> الأسعار والأسماء والصور هنا بيانات تجريبية لعرض شكل النظام، ومش مكان حقيقي. ' +
      'النظام من <b>دورك</b> · 4,000 ج مرة واحدة أو 300 ج في الشهر · ' +
      '<a href="' + x.wa('شفت ديمو نظام الحجز وعايز أعرف أكتر') + '" target="_blank" rel="noopener">اطلبه على واتساب</a>' +
      ' · <a href="#/admin">لوحة الإدارة</a></div>' +
    '</div></footer>';
  }

  function dock(x, big, small) {
    return '<div class="dock" id="dock"><div class="d1"><b>' + x.esc(big) + '</b><span>' + x.esc(small) + '</span></div>' +
      '<a class="btn" href="#book" data-a="jump">احجز</a></div>';
  }

  function proof(x) {
    return '<div class="proof"><span class="pi">' + ICO.shield + '</span><p><b>الحجز بيتحفظ في لوحة إدارة ' +
      x.esc(x.shortName()) + '</b>، وبيطلع لك رقم حجز تقدر تبعته على واتساب بضغطة.</p></div>';
  }

  function bookPanel(x, title, note) {
    return '<section class="book-wrap"><div class="wrap">' +
      '<div class="book-lead"><h2>' + title + '</h2>' + (note ? '<p class="note">' + note + '</p>' : '') + '</div>' +
      demoNote() + x.card() + proof(x) + '</div></section>';
  }

  /* the demo label sits directly above the booking card, in the page's own voice */
  function demoNote() {
    return '<p class="demo-note"><span class="dn-dot" aria-hidden="true"></span>' +
      '<span><b>نسخة تجريبية.</b> البيانات والمواعيد والأسعار للعرض بس، ومفيش حجز فعلي.</span></p>';
  }

  function stars(n) {
    var s = '', i;
    for (i = 1; i <= 5; i++) s += i <= n ? '★' : '☆';
    return '<span class="stars" aria-label="' + n + ' من 5">' + s + '</span>';
  }

  function faq(x) {
    var items = x.V.faq || [];
    if (!items.length) return '';
    return '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">قبل ما تحجز</p><h2>أسئلة متكررة</h2></div>' +
      '<div class="faq">' + items.map(function (f) {
        return '<details class="q"><summary>' + x.esc(f[0]) + '</summary><p>' + x.esc(f[1]) + '</p></details>';
      }).join('') + '</div></div></section>';
  }

  function how(x, steps) {
    return '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">٣ خطوات</p><h2>الحجز بيمشي إزاي</h2></div>' +
      '<div class="steps3">' + steps.map(function (s, i) {
        return '<div class="step3 rv"><span class="n">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><div><b>' + x.esc(s[0]) + '</b><p>' + x.esc(s[1]) + '</p></div></div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- shared logic helpers ---------- */
  function nearest(x, resId) {
    var d, i, slots;
    for (i = 0; i < 10; i++) {
      d = x.iso(x.addDays(x.today(), i));
      slots = resId ? x.slotsFor(resId, d) : x.timesForDay(d);
      if (slots.length) return { day: d, i: i, time: slots[0], count: slots.length };
    }
    return null;
  }

  function quotes(x, list, mode) {
    if (!list || !list.length) return '';
    return '<div class="quotes">' + list.slice(0, 3).map(function (r) {
      var rating = r.s || r.r || 5;
      var who = x.esc(r.n || '') + (r.w ? ' · ' + x.esc(r.w) : '');
      return '<figure class="quote rv">' + stars(rating) + '<blockquote>' + x.esc(r.t) + '</blockquote>' +
        '<figcaption><b>' + x.esc(r.n || '') + '</b>' + (r.w ? ' · ' + x.esc(r.w) : '') + '</figcaption></figure>';
    }).join('') + '</div>';
  }

  /* ============================================================
     RESTO — editorial, warm, appetite first
     ============================================================ */
  /* ============================================================
     RESTO — premium tier: photographic, warm, appetite first
     ============================================================ */
  function restoDock2(x, cur, first) {
    var money = x.money;
    var label = cur ? cur.name : 'من ' + money(first.price);
    var sub = cur ? money(cur.price) + ' · ' + cur.dur + ' دقيقة' : 'اختار الطاولة والميعاد';
    return '<div class="dock dock-prem" id="dock">' +
      '<div class="d1"><b>' + x.esc(label) + '</b><span>' + sub + '</span></div>' +
      '<a class="btn" href="#book" data-a="jump">' + (cur ? 'كمّل الحجز' : 'احجز طاولة') + '</a></div>';
  }

  function restoPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var first = x.SVC[0] || { price: 0 };
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var cur = null;
    x.SVC.forEach(function (s) { if (s.id === S.svc) cur = s; });
    var hoursParts = String(V.hours || '').split('·');
    var dayPart = (hoursParts[0] || '').trim();
    var hourPart = (hoursParts[1] || '').trim();

    var hero = '<section class="hero hero-barber hero-resto2">' +
      '<figure class="media"><img src="img/resto-hero.jpg" alt="' + esc(V.name) + '" fetchpriority="high" width="1200" height="1400"></figure>' +
      '<div class="wrap hero-in">' +
        '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<div class="hb-meta"><span class="hb-rate">★ <b>' + V.rating + '</b></span>' +
        '<span>' + V.reviews + ' مراجعة</span><span class="hb-sep"></span><span>' + esc(V.area) + '</span></div>' +
        '<a class="btn btn-hero" href="#book" data-a="jump">احجز طاولة</a>' +
      '</div></section>';

    var trust = '<section class="trustbar"><div class="wrap trust-in">' +
      '<div class="ti"><b class="num">' + V.rating + '</b><span>تقييم · ' + V.reviews + ' مراجعة</span></div>' +
      '<div class="ti"><b>' + esc(V.area) + '</b><span>' + esc(V.city || '') + '</span></div>' +
      '<div class="ti"><b>' + esc(dayPart) + '</b><span>' + esc(hourPart) + '</span></div>' +
    '</div></section>';

    var book = bookPanel(x, 'احجز طاولتك',
      'الأسعار بالجنيه · عربون ' + dep + '% والباقي في المطعم');

    var feat = ['m_fam', 'm_bayti', 'm_nile'];
    var photos = { m_fam: 'img/resto-food1.jpg', m_bayti: 'img/resto-food2.jpg', m_nile: 'img/resto-food1.jpg' };
    var featCards = feat.map(function (id) {
      var sv = null;
      x.SVC.forEach(function (z) { if (z.id === id) sv = z; });
      if (!sv) return '';
      return '<button class="fcard" data-a="pick" data-id="' + sv.id + '">' +
        '<span class="fc-img"><img src="' + (photos[id] || 'img/resto-room1.jpg') + '" alt="' + esc(sv.name) + '" loading="lazy" width="800" height="600"></span>' +
        '<span class="fc-body"><span class="fc-name">' + esc(sv.name) + '</span>' +
          '<span class="fc-meta"><b>' + money(sv.price) + '</b><i>' + sv.dur + ' دقيقة</i></span></span>' +
      '</button>';
    }).join('');

    var spaces = '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">اختار مكانك</p><h2>الصالة، التراس، أو غرفة العيلة</h2>' +
      '<p class="sub">كل مكان له مواعيده، والمواعيد الفاضية بتظهر على طول.</p></div>' +
      '<div class="team">' + x.RES.map(function (r, ri) {
        var free = x.slotsFor(r.id, S.day);
        var pimg = ['img/resto-room1.jpg', 'img/resto-room2.jpg', 'img/resto-hero.jpg'][ri % 3];
        return '<article class="tm rv">' +
          '<div class="tm-photo"><img src="' + pimg + '" alt="' + esc(r.name) + '" loading="lazy" width="800" height="600">' +
            '<span class="tm-rate num">' + (ri + 1 < 10 ? '0' : '') + (ri + 1) + '</span></div>' +
          '<div class="tm-body"><b>' + esc(r.name) + '</b>' +
            '<span class="tm-title">' + esc(r.title || '') + '</span>' +
            '<span class="tm-free">' + (free.length ? 'أقرب ميعاد ' + esc(fmt(free[0])) : 'مشغول النهاردة') + '</span>' +
            '<button class="btn btn-sm" data-a="doc" data-id="' + r.id + '">احجز هنا</button></div>' +
        '</article>';
      }).join('') + '</div></div></section>';

    var menu = '<section class="sec" id="menu"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">المنيو</p><h2>الأكثر طلبًا</h2></div>' +
      '<div class="fcards">' + featCards + '</div>' +
      '<div class="sec-h rv sec-h2"><h2>كل الطاولات والأسعار</h2>' +
      '<p class="sub">كل اختيار بمدة وسعر، ودوس عليه تروح للحجز على طول.</p></div>' +
      '<div class="plist">' + (V.menu || []).map(function (c) {
        var list = x.SVC.filter(function (s) { return s.menu === c.id; });
        if (!list.length) return '';
        return '<div class="pgroup rv"><h3>' + esc(c.name) + '</h3>' + list.map(function (s) {
          return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
            '<span class="pn"><b>' + esc(s.name) + '</b><span>' + esc(s.desc || '') + '</span></span>' +
            '<span class="pp">' + money(s.price) + '<em>' + s.dur + ' د</em></span></button>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var packs = (V.packages || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">منيو جاهز</p><h2>لمّة العيلة والمناسبات</h2>' +
      '<p class="sub">كل عرض بسعره وتفاصيله، ولو عايز تحجز بيه كلّمهم على واتساب.</p></div>' +
      '<div class="packs">' + V.packages.map(function (p, pi) {
        var pimg = ['img/resto-food1.jpg', 'img/resto-food2.jpg', 'img/resto-food1.jpg'][pi % 3];
        return '<article class="pack rv pack-photo"><img src="' + pimg + '" alt="' + esc(p.name) + '" loading="lazy" width="800" height="600">' +
          '<div class="pp-body"><div><h3>' + esc(p.name) + '</h3><div class="price">' + esc(p.price) + '</div></div>' +
          '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn-ghost" href="' + x.wa(p.wa) + '" target="_blank" rel="noopener">اسأل على واتساب</a></div></article>';
      }).join('') + '</div></div></section>' : '';

    var revs = (V.reviewList || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">آراء الزوار</p><h2>' + V.rating + ' من 5 في ' + V.reviews + ' مراجعة</h2></div>' +
      quotes(x, V.reviewList) + '</div></section>' : '';

    var place = '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الفروع</p><h2>تلاقينا فين</h2></div>' +
      '<div class="brgrid">' + (V.branches || []).map(function (b) {
        return '<div class="brrow rv"><div class="b1"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p></div>' +
          '<div class="b2"><b>' + esc(b.note || '') + '</b></div></div>';
      }).join('') + '</div>' +
      ((V.hoursList || []).length ? '<dl class="hours">' + V.hoursList.map(function (h) {
        return '<div><dt>' + esc(h[0]) + '</dt><dd>' + esc(h[1]) + '</dd></div>';
      }).join('') + '</dl>' : '') +
    '</div></section>';

    var steps = (V.steps || []).length ? how(x, V.steps) : '';

    return hd(x, 'احجز طاولة') + hero + trust + book + menu + spaces + packs + revs + place + steps + faq(x) +
      foot(x) + restoDock2(x, cur, first);
  }

  function menuRows(cid, x) {
    var esc = x.esc, money = x.money;
    var list = x.SVC.filter(function (s) { return s.menu === cid; });
    if (!list.length) list = x.SVC;
    return list.map(function (s) {
      return '<button class="mitem" data-a="pick" data-id="' + s.id + '">' +
        '<span class="mitem-top"><span class="mname">' + esc(s.name) + '</span><span class="mdots"></span>' +
        '<span class="mprice">' + money(s.price) + '</span></span>' +
        '<span class="mdesc">' + esc(s.desc || '') + (s.dur ? ' · ' + s.dur + ' دقيقة' : '') + '</span>' +
        (s.badge ? '<span class="mbadge">' + esc(s.badge) + '</span>' : '') +
      '</button>';
    }).join('');
  }

  /* ============================================================
     SALON — soft, editorial, stylist-led
     ============================================================ */
  function salonPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var img = (V.gallery && V.gallery[0]) || '';
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var first = x.SVC[0] || { price: 0 };
    var near = nearest(x);
    var nearTxt = near ? ((near.i === 0 ? 'النهاردة' : near.i === 1 ? 'بكرة' : 'خلال ' + near.i + ' يوم') + ' · ' + fmt(near.time)) : '';

    var hero = '<section class="hero hero-salon">' +
      '<div class="wrap hero-top">' +
        '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<p class="hero-lead">' + esc(V.tagline) + '</p>' +
      '</div>' +
      '<div class="wrap">' +
        '<figure class="media"><img src="' + img + '" alt="' + esc(V.name) + '" fetchpriority="high">' +
          (nearTxt ? '<figcaption class="near"><span>أقرب ميعاد</span><b>' + esc(nearTxt) + '</b></figcaption>' : '') +
        '</figure>' +
      '</div>' +
      '<div class="wrap hero-foot">' +
        '<div class="hero-meta"><span><b class="num">' + V.rating + '</b> تقييم · ' + V.reviews + ' مراجعة</span>' +
        '<span>' + esc(V.hours) + '</span></div>' +
        '<div class="hero-cta"><a class="btn" href="#book" data-a="jump">احجزي ميعادك</a>' +
        '<a class="btn-ghost" href="#prices">شوف الأسعار</a></div>' +
      '</div></section>';

    var book = bookPanel(x, 'احجزي ميعادك',
      'الأسعار بالجنيه · عربون ' + dep + '%');

    var priceList = '<section class="sec" id="prices"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">قايمة الأسعار</p><h2>كل خدمة بمدة وبسعر</h2>' +
      '<p class="sub">دوسي على أي خدمة وهيترحّب بيك في الحجز على طول.</p></div>' +
      '<div class="plist">' + (V.menu || []).map(function (c) {
        var list = x.SVC.filter(function (s) { return s.menu === c.id; });
        if (!list.length) return '';
        return '<div class="pgroup rv"><h3>' + esc(c.name) + '</h3>' + list.map(function (s) {
          return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
            '<span class="pn"><b>' + esc(s.name) + (s.badge ? ' <span class="tag">' + esc(s.badge) + '</span>' : '') + '</b>' +
              '<span>' + esc(s.desc || '') + (s.dur ? ' · ' + s.dur + ' دقيقة' : '') + '</span></span>' +
            '<span class="pp">' + money(s.price) + '</span></button>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var sty = (V.resources || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الفريق</p><h2>اختاري الخبيرة</h2>' +
      '<p class="sub">كل خبيرة لها تخصصها ومواعيدها، والمواعيد الفاضية بتظهر على طول.</p></div>' +
      '<div class="stylists">' + V.resources.map(function (r) {
        var free = x.slotsFor(r.id, S.day);
        var ini = String(r.name || '').charAt(0);
        return '<article class="sty rv">' +
          '<div class="sty-top"><span class="ava">' + esc(ini) + '</span>' +
            '<div class="sty-id"><b>' + esc(r.name) + '</b><span>' + esc(r.title || '') + '</span></div>' +
            '<span class="sty-rate num">' + r.rating + '</span></div>' +
          '<p class="sty-bio">' + esc(r.bio || '') + '</p>' +
          '<div class="sty-foot"><span class="sty-free">' + (free.length ? 'أقرب ميعاد ' + esc(free[0]) : 'مشغولة النهاردة') + '</span>' +
            '<button class="btn btn-sm" data-a="doc" data-id="' + r.id + '">احجزي معاها</button></div>' +
        '</article>';
      }).join('') + '</div></div></section>' : '';

    var packs = (V.packages || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">باقات</p><h2>باقات جاهزة بيوم كامل</h2>' +
      '<p class="sub">كل باقة بسعرها وتفاصيلها، ولو عايزة تحجزيها كلّمي الصالون على واتساب.</p></div>' +
      '<div class="packs">' + V.packages.map(function (p) {
        return '<article class="pack rv"><div><h3>' + esc(p.name) + '</h3><div class="price">' + esc(p.price) + '</div></div>' +
          '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn-ghost" href="' + x.wa(p.wa) + '" target="_blank" rel="noopener">اسألي على واتساب</a></article>';
      }).join('') + '</div></div></section>' : '';

    var trust = '<section class="sec sec--alt"><div class="wrap"><div class="trust4 rv">' +
      (V.amenities || []).map(function (a) {
        return '<div class="trust-i"><span class="ti-dot" aria-hidden="true"></span><b>' + esc(a) + '</b></div>';
      }).join('') + '</div>' +
      '<p class="trust-note">' + esc(((V.policies || {}).cancel) || '') + '</p></div></section>';

    var steps = (V.steps || []).length ? how(x, V.steps) : '';

    return hd(x, 'احجزي') + hero + book + priceList + sty + packs + trust + steps + faq(x) +
      foot(x) + dock(x, 'من ' + money(first.price), (V.unitWord || 'الموعد') + ' · عربون ' + dep + '%');
  }

  /* ============================================================
     BARBER — photographic, charcoal + brass, one action per screen
     ============================================================ */
  function barberDock(x, cur, first) {
    var money = x.money;
    var label = cur ? cur.name : 'من ' + money(first.price);
    var sub = cur ? money(cur.price) + ' · ' + cur.dur + ' دقيقة' : 'اختار الخدمة والميعاد';
    return '<div class="dock dock-barber" id="dock">' +
      '<div class="d1"><b>' + x.esc(label) + '</b><span>' + sub + '</span></div>' +
      '<a class="btn" href="#book" data-a="jump">' + (cur ? 'كمّل الحجز' : 'احجز الآن') + '</a></div>';
  }

  function barberPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var first = x.SVC[0] || { price: 0 };
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var cur = null;
    x.SVC.forEach(function (s) { if (s.id === S.svc) cur = s; });
    var hoursParts = String(V.hours || '').split('·');
    var dayPart = (hoursParts[0] || '').trim();
    var hourPart = (hoursParts[1] || '').trim();

    var hero = '<section class="hero hero-barber">' +
      '<figure class="media"><img src="img/barber-hero.jpg" alt="' + esc(V.name) + '" fetchpriority="high" width="1200" height="1400"></figure>' +
      '<div class="wrap hero-in">' +
        '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<div class="hb-meta"><span class="hb-rate">★ <b>' + V.rating + '</b></span>' +
        '<span>' + V.reviews + ' مراجعة</span><span class="hb-sep"></span><span>' + esc(V.area) + '</span></div>' +
        '<a class="btn btn-hero" href="#book" data-a="jump">احجز ميعادك</a>' +
      '</div></section>';

    var trust = '<section class="trustbar"><div class="wrap trust-in">' +
      '<div class="ti"><b class="num">' + V.rating + '</b><span>تقييم · ' + V.reviews + ' مراجعة</span></div>' +
      '<div class="ti"><b>' + esc(V.area) + '</b><span>' + esc(V.city || '') + '</span></div>' +
      '<div class="ti"><b>' + esc(dayPart) + '</b><span>' + esc(hourPart) + '</span></div>' +
    '</div></section>';

    var book = bookPanel(x, 'احجز ميعادك',
      'الأسعار بالجنيه · عربون ' + dep + '% والباقي في الصالون');

    var feat = ['s_cut', 's_fade', 's_shave', 's_groom'];
    var photos = { s_cut: 'img/barber-cut.jpg', s_fade: 'img/barber-fade.jpg', s_shave: 'img/barber-groom.jpg', s_groom: 'img/barber-team.jpg' };
    var featCards = feat.map(function (id) {
      var sv = null;
      x.SVC.forEach(function (z) { if (z.id === id) sv = z; });
      if (!sv) return '';
      return '<button class="fcard" data-a="pick" data-id="' + sv.id + '">' +
        '<span class="fc-img"><img src="' + (photos[id] || 'img/barber-cut.jpg') + '" alt="' + esc(sv.name) + '" loading="lazy" width="800" height="600"></span>' +
        '<span class="fc-body"><span class="fc-name">' + esc(sv.name) + '</span>' +
          '<span class="fc-meta"><b>' + money(sv.price) + '</b><i>' + sv.dur + ' دقيقة</i></span></span>' +
      '</button>';
    }).join('');

    var services = '<section class="sec" id="services"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الخدمات</p><h2>الأكثر طلبًا</h2></div>' +
      '<div class="fcards">' + featCards + '</div>' +
      '<div class="sec-h rv sec-h2"><h2>كل الخدمات</h2>' +
      '<p class="sub">كل خدمة بمدة وبسعر، ودوس عليها تروح للحجز على طول.</p></div>' +
      '<div class="plist">' + (V.menu || []).map(function (c) {
        var list = x.SVC.filter(function (s) { return s.menu === c.id; });
        if (!list.length) return '';
        return '<div class="pgroup rv"><h3>' + esc(c.name) + '</h3>' + list.map(function (s) {
          return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
            '<span class="pn"><b>' + esc(s.name) + '</b><span>' + esc(s.desc || '') + '</span></span>' +
            '<span class="pp">' + money(s.price) + '<em>' + s.dur + ' د</em></span></button>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var team = (V.resources || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الفريق</p><h2>مين هيقص لك</h2>' +
      '<p class="sub">اختار الحلاق اللي تحبه، ومواعيده الفاضية بتظهر على طول.</p></div>' +
      '<div class="team">' + V.resources.map(function (r, ri) {
        var free = x.slotsFor(r.id, S.day);
        var timg = ['img/barber-cut.jpg', 'img/barber-fade.jpg', 'img/barber-groom.jpg'][ri % 3];
        return '<article class="tm rv">' +
          '<div class="tm-photo"><img src="' + timg + '" alt="' + esc(r.name) + '" loading="lazy" width="800" height="600">' +
            '<span class="tm-rate num">' + r.rating + '</span></div>' +
          '<div class="tm-body"><b>' + esc(r.name) + '</b>' +
            '<span class="tm-title">' + esc(r.title || '') + '</span>' +
            '<span class="tm-free">' + (free.length ? 'أقرب ميعاد ' + esc(fmt(free[0])) : 'مشغول النهاردة') + '</span>' +
            '<button class="btn btn-sm" data-a="doc" data-id="' + r.id + '">احجز معاه</button></div>' +
        '</article>';
      }).join('') + '</div></div></section>' : '';

    var packs = (V.packages || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">باقات</p><h2>وفّر في الشهر</h2></div>' +
      '<div class="packs">' + V.packages.map(function (p) {
        return '<article class="pack rv"><div><h3>' + esc(p.name) + '</h3><div class="price">' + esc(p.price) + '</div></div>' +
          '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn-ghost" href="' + x.wa(p.wa) + '" target="_blank" rel="noopener">اسأل على واتساب</a></article>';
      }).join('') + '</div></div></section>' : '';

    var revs = (V.reviewList || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">آراء العملاء</p><h2>' + V.rating + ' من 5 في ' + V.reviews + ' مراجعة</h2></div>' +
      quotes(x, V.reviewList) + '</div></section>' : '';

    var place = '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الفروع</p><h2>تلاقينا فين</h2></div>' +
      '<div class="brgrid">' + (V.branches || []).map(function (b) {
        return '<div class="brrow rv"><div class="b1"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p></div>' +
          '<div class="b2"><b>' + esc(b.note || '') + '</b></div></div>';
      }).join('') + '</div></div></section>';

    var steps = (V.steps || []).length ? how(x, V.steps) : '';

    return hd(x, 'احجز') + hero + trust + book + services + team + packs + revs + place + steps + faq(x) +
      foot(x) + barberDock(x, cur, first);
  }

  /* ============================================================
     CLINIC — calm, clinical, trust first
     ============================================================ */
  function fmt(t) {
    var p = String(t).split(':'), h = +p[0], m = p[1] || '00';
    var suf = h < 12 ? 'ص' : 'م', h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ':' + m + ' ' + suf;
  }

  function clinicPage(x) {
    var V = x.V, esc = x.esc, S = x.S;
    var near = nearest(x, null);
    var dayLabel = '';
    if (near) dayLabel = (near.i === 0 ? 'النهاردة' : (near.i === 1 ? 'بكرة' : x.DAYS[x.addDays(x.today(), near.i).getDay()])) + ' · ' + fmt(near.time);
    var chips = '';
    if (near) {
      chips = x.timesForDay(near.day).slice(0, 5).map(function (t) { return '<span class="t">' + fmt(t) + '</span>'; }).join('');
    }

    var hero = '<section class="hero hero-clinic"><div class="wrap">' +
      '<p class="kicker">' + esc(V.kind) + ' · ' + esc(V.area) + '</p>' +
      '<h1>ابتسامة تبدأ بموعد</h1>' +
      '<p class="hero-lead">' + esc(V.tagline) + '، والحجز في ٣ خطوات من غير مكالمات.</p>' +
      (near ? '<div class="next-card">' +
        '<div class="next-top"><span class="lbl">أقرب موعد متاح</span><span class="val">' + esc(dayLabel) + '</span></div>' +
        (chips ? '<div class="next-chips">' + chips + '</div>' : '') +
        '<div class="next-act"><a class="btn" href="#book" data-a="jump">احجز الموعد</a></div>' +
      '</div>' : '') +
      '<ul class="trust">' + (V.amenities || []).slice(0, 4).map(function (a, i) {
        var ic = i === 0 ? ICO.shield : i === 1 ? ICO.spark : i === 2 ? ICO.clock : ICO.card;
        return '<li>' + ic + '<span>' + esc(a) + '</span></li>';
      }).join('') + '</ul>' +
    '</div></section>';

    var book = bookPanel(x, 'احجز موعدك',
      'مفيش دفع على الموقع · ' + (V.policies && V.policies.cancelHours ? 'إلغاء مجاني لحد ' + V.policies.cancelHours + ' ساعة' : 'الدفع في العيادة'));

    var prices = '<section class="sec" id="prices"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الخدمات والأسعار</p><h2>كل خدمة، ومدة الجلسة، وسعرها</h2>' +
      '<p class="sub">الأسعار بالجنيه المصري والدفع في العيادة، ومفيش أي رسوم مخفية.</p></div>' +
      '<div class="seg">' + x.CATS.map(function (c, i) {
        return '<button class="pill" data-a="cat" data-id="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.name) + '</button>';
      }).join('') + '</div>' +
      '<div class="ptable" id="catrows">' + priceRows(x.CATS[0].id, x) + '</div>' +
    '</div></section>';

    var team = '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الأطباء</p><h2>اختار دكتورك، وشوف أقرب موعد معاه</h2>' +
      '<p class="sub">' + esc(V.anyRes) + ' لو مش فارقة معاك.</p></div>' +
      '<div class="coaches">' + x.RES.map(function (r) {
        var free = x.slotsFor(r.id, S.day);
        return '<article class="coach rv"><div class="coach-top"><span class="avt">' + esc(x.initial(r)) + '</span>' +
          '<div><h3>' + esc(r.name) + '</h3><div class="ttl">' + esc(r.title || '') + '</div></div></div>' +
          (r.bio ? '<p class="bio">' + esc(r.bio) + '</p>' : '') +
          '<div class="coach-foot"><span class="free">' + (free.length ? 'أقرب موعد <b>' + fmt(free[0]) + '</b>' : 'مشغول النهاردة') + '</span>' +
          '<button class="btn-ghost btn-sm" data-a="doc" data-id="' + r.id + '">احجز معاه</button></div></article>';
      }).join('') + '</div></div></section>';

    var stats = (V.stats || []).length ? '<div class="wrap"><div class="stats rv">' + V.stats.map(function (s) {
      return '<div><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>';
    }).join('') + '</div></div>' : '';

    var before = '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">قبل الزيارة</p><h2>كل حاجة واضحة قبل ما تيجي</h2></div>' +
      '<div class="steps3">' +
        '<div class="step3 rv"><span class="n">01</span><div><b>الإلغاء والتعديل</b><p>' + esc((V.policies || {}).cancel || '') + '</p></div></div>' +
        '<div class="step3 rv"><span class="n">02</span><div><b>الدفع</b><p>مفيش دفع على الموقع. ' + esc((V.policies || {}).pay || 'الدفع في العيادة') + '.</p></div></div>' +
        '<div class="step3 rv"><span class="n">03</span><div><b>العنوان والمواعيد</b><p>' + esc(V.area || '') + ' · ' + esc(V.hours || '') + '</p></div></div>' +
      '</div>' +
      '<div class="brgrid">' + (V.branches || []).map(function (b) {
        return '<div class="brrow rv"><div class="b1"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p></div>' +
          '<div class="b2"><b>' + esc(b.hours || '') + '</b></div></div>';
      }).join('') + '</div>' +
    '</div></section>';

    return hd(x, 'احجز موعد') + hero + book + prices + team + stats + before + faq(x) +
      foot(x) + dock(x, 'أقرب موعد ' + (near ? fmt(near.time) : 'النهاردة'), V.kind + ' · ' + (V.area || ''));
  }

  function priceRows(cid, x) {
    var esc = x.esc, money = x.money;
    var list = x.SVC.filter(function (s) { return s.cat === cid; });
    if (!list.length) list = x.SVC;
    return list.map(function (s) {
      return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
        '<span class="pn"><b>' + esc(s.name) + (s.badge ? '<span class="badge">' + esc(s.badge) + '</span>' : '') + '</b>' +
        (s.desc ? '<span>' + esc(s.desc) + '</span>' : '') + '</span>' +
        (s.dur ? '<span class="pd">' + s.dur + ' د</span>' : '') +
        '<span class="pp">' + money(s.price) + '</span></button>';
    }).join('');
  }

  /* ============================================================
     GYM — dark, high contrast, energy first
     ============================================================ */
  function gymPage(x) {
    var V = x.V, esc = x.esc, money = x.money, S = x.S;
    var img = (V.gallery && V.gallery[0]) || '';
    var dep = Math.round(((V.policies || {}).deposit || 0) * 100);
    var first = x.SVC[0] || { price: 0 };

    var hero = '<section class="hero hero-gym">' +
      '<figure class="media"><img src="' + img + '" alt="' + esc(V.name) + '" fetchpriority="high"></figure>' +
      '<div class="wrap hero-in">' +
        '<p class="kicker">' + esc(V.area) + ' · ' + esc(V.kind) + '</p>' +
        '<h1>القوة<em>مش صدفة</em></h1>' +
        '<p class="hero-lead">' + esc(V.tagline) + '</p>' +
        '<div class="hero-meta"><span><b class="num">' + V.rating + '</b> تقييم · ' + V.reviews + ' مراجعة</span>' +
        '<span>' + esc(V.hours) + '</span></div>' +
        '<div class="hero-cta"><a class="btn" href="#book" data-a="jump">احجز حصة</a>' +
        '<a class="btn-ghost cta-ghost" href="#programs">شوف البرامج</a></div>' +
      '</div></section>';

    var book = bookPanel(x, 'احجز حصتك', 'عربون ' + dep + '% والباقي في الجيم · ' + esc((V.policies || {}).pay || ''));

    var progs = '<section class="sec" id="programs"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">البرامج</p><h2>اختار اللي بتتمرن عليه</h2>' +
      '<p class="sub">كل برنامج بمده وسعره، والحجز بيقفل الموعد فورًا.</p></div>' +
      '<div class="seg">' + x.CATS.map(function (c, i) {
        return '<button class="pill" data-a="cat" data-id="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.name) + '</button>';
      }).join('') + '</div>' +
      '<div class="ptable" id="catrows">' + progRows(x.CATS[0].id, x) + '</div>' +
    '</div></section>';

    var team = '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الكباتن</p><h2>مع مين هتتمرن</h2>' +
      '<p class="sub">' + esc(V.anyRes) + '، والمواعيد الفاضية قدام كل كابتن.</p></div>' +
      '<div class="coaches">' + x.RES.map(function (r) {
        var free = x.slotsFor(r.id, S.day);
        return '<article class="coach rv"><div class="coach-top"><span class="avt">' + esc(x.initial(r)) + '</span>' +
          '<div><h3>' + esc(r.name) + '</h3><div class="ttl">' + esc(r.title || '') + '</div></div></div>' +
          (r.bio ? '<p class="bio">' + esc(r.bio) + '</p>' : '') +
          ((r.tags || []).length ? '<div class="tags">' + r.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
          '<div class="coach-foot"><span class="free">' + (free.length ? 'أقرب موعد <b>' + fmt(free[0]) + '</b>' : 'مشغول النهاردة') + '</span>' +
          '<button class="btn-ghost btn-sm" data-a="doc" data-id="' + r.id + '">احجز معاه</button></div></article>';
      }).join('') + '</div></div></section>';

    var stats = (V.stats || []).length ? '<div class="wrap"><div class="stats rv">' + V.stats.map(function (s) {
      return '<div><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>';
    }).join('') + '</div></div>' : '';

    var packs = (V.packages || []).length ? '<section class="sec"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">الاشتراكات</p><h2>باقات بتوفر أكتر</h2>' +
      '<p class="sub">الأسعار زي ما هي مكتوبة، والتفاصيل على واتساب.</p></div>' +
      '<div class="packs">' + V.packages.map(function (p) {
        return '<article class="pack rv"><div><h3>' + esc(p.name) + '</h3><div class="price">' + esc(p.price) + '</div></div>' +
          '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn-ghost" href="' + x.wa(p.wa) + '" target="_blank" rel="noopener">اسأل على واتساب</a></article>';
      }).join('') + '</div></div></section>' : '';

    var revs = (V.reviewsEx || []).length ? '<section class="sec sec--alt"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">آراء الأعضاء</p><h2>' + V.rating + ' من 5 في ' + V.reviews + ' مراجعة</h2></div>' +
      quotes(x, V.reviewsEx) + '</div></section>' : '';

    var amen = '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="sec-h rv"><p class="kicker">المكان</p><h2>الجيم فيه إيه</h2></div>' +
      '<div class="tags" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px">' +
      (V.amenities || []).map(function (a) { return '<span style="font-size:12.5px;padding:8px 14px;border:1px solid var(--line);border-radius:2px;color:var(--ink-2)">' + esc(a) + '</span>'; }).join('') +
      '</div>' +
      '<div class="brgrid">' + (V.branches || []).map(function (b) {
        return '<div class="brrow rv"><div class="b1"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p></div>' +
          '<div class="b2"><b>' + esc(b.hours || '') + '</b></div></div>';
      }).join('') + '</div>' +
    '</div></section>';

    return hd(x, 'احجز حصة') + hero + book + progs + team + stats + packs + revs + amen + faq(x) +
      foot(x) + dock(x, 'من ' + money(first.price), 'الحصة · عربون ' + dep + '%');
  }

  function progRows(cid, x) {
    var esc = x.esc, money = x.money;
    var list = x.SVC.filter(function (s) { return s.cat === cid; });
    if (!list.length) list = x.SVC;
    return list.map(function (s, i) {
      return '<button class="prow" data-a="pick" data-id="' + s.id + '">' +
        '<span class="pd" style="font-family:var(--f-display);font-size:13px;color:var(--brand)">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="pn"><b>' + esc(s.name) + (s.badge ? '<span class="badge">' + esc(s.badge) + '</span>' : '') + '</b>' +
        '<span>' + esc(s.desc || '') + (s.dur ? ' · ' + s.dur + ' دقيقة' : '') + '</span></span>' +
        '<span class="pp">' + money(s.price) + '</span></button>';
    }).join('');
  }

  /* ---------- dispatch ---------- */
  function catRows(cid, x) {
    if (x.V.slug === 'resto') return menuRows(cid, x);
    if (x.V.slug === 'dental') return priceRows(cid, x);
    return progRows(cid, x);
  }

  /* ---------- after render ---------- */
  var wired = false;
  function syncDock() {
    var d = document.getElementById('dock');
    if (!d) return;
    var book = document.getElementById('book'), hidden = false;
    if (book) {
      var r = book.getBoundingClientRect();
      hidden = r.top < window.innerHeight * 0.8 && r.bottom > 40;
    }
    d.classList.toggle('on', window.scrollY > 360 && !hidden);
  }
  function after() {
    var els = [].slice.call(document.querySelectorAll('.rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('rv-in'); });
    } else {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      els.forEach(function (e) { io.observe(e); });
    }
    if (document.getElementById('dock')) document.body.classList.add('has-dock');
    if (!wired) { wired = true; window.addEventListener('scroll', syncDock, { passive: true }); }
    syncDock();
  }

  return { resto: restoPage, dental: clinicPage, clinic: clinicPage, gym: gymPage, salon: salonPage, barber: barberPage, default: clinicPage, catRows: catRows, after: after,
    h: { hd: hd, foot: foot, dock: dock, proof: proof, bookPanel: bookPanel, demoNote: demoNote, stars: stars, faq: faq, how: how, quotes: quotes, nearest: nearest, fmt: fmt, menuRows: menuRows } };
})();
