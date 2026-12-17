/* app.js — دورك booking engine (slot mode: clinics, salons, gyms, courts, labs...).
   One engine for every vertical; VENUE data decides the words.
   Flow: service -> day -> time -> name+phone -> confirm. Three taps. */
(function () {
  'use strict';
  var V = window.VENUE, C = V.currency || 'ج.م';
  var SVC = V.services || [], RES = V.resources || V.doctors || [], BR = V.branches || [];
  var MODE = (V.units && V.units.length) ? 'stay' : 'slot';
  var UNITS = V.units || [];
  var CATS = V.cats || [];
  if (!CATS.length && V.menu && V.menu.length) {
    CATS = V.menu.filter(function (m) {
      return SVC.some(function (x) { return x.menu === m.id; });
    });
  }
  var root = document.getElementById('app');
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var RES_WORD = V.resWord || 'المكان';

  /* ---------- helpers ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function fdate(s) { var d = parse(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function money(n) { return Number(n || 0).toLocaleString('en-US') + ' ' + C; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function tmin(t) { var p = String(t).split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function svcOf(id) { for (var i = 0; i < SVC.length; i++) if (SVC[i].id === id) return SVC[i]; return null; }
  function resOf(id) { for (var i = 0; i < RES.length; i++) if (RES[i].id === id) return RES[i]; return null; }
  function brOf(id) { for (var i = 0; i < BR.length; i++) if (BR[i].id === id) return BR[i]; return null; }
  function priceOf(s) { return (s && s.price) || 0; }
  function wa(t) { return 'https://wa.me/' + (V.whatsapp || '') + '?text=' + encodeURIComponent(t); }
  function initial(x) { return esc(String((x && x.name) || '?').replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)); }

  /* ---------- availability ---------- */
  var booked = [];          // rows from the backend: {unit_id,start_date,slot,status}
  var loadState = 'loading'; // loading | ready | error

  function resFor(svc, doc, branch) {
    var out = [];
    for (var i = 0; i < RES.length; i++) {
      var r = RES[i];
      if (doc && doc !== 'any' && r.id !== doc) continue;
      if (branch && (r.branches || []).length && (r.branches || []).indexOf(branch) < 0) continue;
      if (svc && svc.cat && (r.cats || []).length && (r.cats || []).indexOf(svc.cat) < 0) continue;
      out.push(r);
    }
    return out.length ? out : RES;
  }
  function demoClosed(rid, d, t) {
    var s = rid + '|' + d + '|' + t, h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
    return h % 9 === 0;
  }
  function isTaken(rid, d, t) {
    for (var i = 0; i < booked.length; i++) {
      var b = booked[i];
      if (b.unit_id === rid && b.start_date === d && b.slot === t && b.status !== 'rejected') return true;
    }
    return false;
  }
  function isPast(d, t) {
    var now = new Date(), day = iso(now);
    if (d > day) return false;
    if (d < day) return true;
    return tmin(t) <= now.getHours() * 60 + now.getMinutes();
  }
  function slotsFor(docId, d) {
    var r = resOf(docId); if (!r) return [];
    var out = [];
    for (var i = 0; i < (r.slots || []).length; i++) {
      var t = r.slots[i];
      if (isPast(d, t) || isTaken(r.id, d, t) || demoClosed(r.id, d, t)) continue;
      out.push(t);
    }
    return out.sort(function (a, b) { return tmin(a) - tmin(b); });
  }
  function anySlots(docId, d) {
    var list = resFor(S.svc ? svcOf(S.svc) : null, docId, S.branch);
    for (var i = 0; i < list.length; i++) if (slotsFor(list[i].id, d).length) return true;
    return false;
  }
  function slotOwner(t, d) {
    // who is free at that time: the chosen doctor, or the first free one
    var want = S.doc;
    if (want && want !== 'any') { var r = resOf(want); if (r && slotsFor(r.id, d).indexOf(t) > -1) return r; }
    var list = resFor(S.svc ? svcOf(S.svc) : null, 'any', S.branch);
    for (var i = 0; i < list.length; i++) if (slotsFor(list[i].id, d).indexOf(t) > -1) return list[i];
    return null;
  }
  function timesForDay(d) {
    var seen = {}, out = [];
    var list = resFor(S.svc ? svcOf(S.svc) : null, S.doc, S.branch);
    for (var i = 0; i < list.length; i++) {
      var s = slotsFor(list[i].id, d);
      for (var j = 0; j < s.length; j++) if (!seen[s[j]]) { seen[s[j]] = 1; out.push(s[j]); }
    }
    return out.sort(function (a, b) { return tmin(a) - tmin(b); });
  }

  /* ---------- state ---------- */
  var S = {
    unit: UNITS.length ? UNITS[0].id : '',
    ci: iso(addDays(today(), 1)),
    co: iso(addDays(today(), 3)),
    svc: SVC.length ? SVC[0].id : '',
    doc: 'any',
    day: iso(today()),
    time: '',
    branch: BR.length ? BR[0].id : '',
    done: null,
    err: ''
  };
  if (!timesForDay(S.day).length) {
    for (var k = 1; k <= 14; k++) { var d2 = iso(addDays(today(), k)); if (timesForDay(d2).length) { S.day = d2; break; } }
  }

  function pickedRes() {
    if (S.doc !== 'any') return resOf(S.doc);
    return S.time ? slotOwner(S.time, S.day) : null;
  }

  /* ---------- booking card ---------- */
  function card() { return MODE === 'stay' ? stayCard() : slotCard(); }

  function slotCard() {
    if (S.done) return doneCard(S.done);
    var svc = svcOf(S.svc) || SVC[0];
    var times = timesForDay(S.day);
    var days = '';
    for (var i = 0; i < 10; i++) {
      var dd = addDays(today(), i), key = iso(dd);
      var has = anySlots(S.doc, key);
      days += '<button class="day" data-a="day" data-d="' + key + '" aria-pressed="' + (key === S.day) + '"' + (has ? '' : ' style="opacity:.45"') + '>' +
        '<small>' + (i === 0 ? 'النهاردة' : DAYS[dd.getDay()]) + '</small><b class="num">' + dd.getDate() + '</b>' +
        '<small>' + MONTHS[dd.getMonth()].slice(0, 4) + '</small></button>';
    }
    var docsLine = '';
    if (RES.length > 1) {
      docsLine = '<div class="docs-line">' +
        '<button class="pill" data-a="doc" data-id="any" aria-pressed="' + (S.doc === 'any') + '">' + esc(V.anyRes || ('أي ' + RES_WORD + ' متاح')) + '</button>' +
        resFor(svc, 'any', S.branch).map(function (r) {
          return '<button class="pill" data-a="doc" data-id="' + r.id + '" aria-pressed="' + (S.doc === r.id) + '">' + esc(r.name) + '</button>';
        }).join('') + '</div>';
    }
    var slotsHtml = times.length
      ? '<div class="slots">' + times.map(function (t) {
          return '<button class="slot" data-a="time" data-t="' + t + '" aria-pressed="' + (S.time === t) + '">' + t + '</button>';
        }).join('') + '</div>'
      : '<p class="slot-msg">' + (loadState === 'loading' ? 'بنجيب المواعيد المتاحة…' : 'مفيش مواعيد فاضية في اليوم ده. جرّب يوم تاني من الشريط فوق.') + '</p>';

    var chosen = pickedRes();
    var when = S.time ? fdate(S.day) + ' · ' + S.time : '';
    var step2v = S.time
      ? '<b>' + esc(S.time) + '</b> · ' + esc(chosen ? chosen.name : '')
      : (times.length ? times.length + ' مواعيد فاضية' : 'مفيش مواعيد');

    var branchSel = BR.length > 1
      ? '<select class="sel-branch" data-a="branch" aria-label="الفرع">' + BR.map(function (b) {
          return '<option value="' + b.id + '"' + (b.id === S.branch ? ' selected' : '') + '>' + esc(b.name) + '</option>';
        }).join('') + '</select>'
      : (BR.length === 1 ? '<span class="sel-branch" style="border:0;padding:0">' + esc(BR[0].name) + '</span>' : '');

    return '<div class="book" id="book">' +
      '<div class="book-head"><h2>احجز ' + esc(V.unitWord || 'موعد') + '</h2>' + branchSel + '</div>' +

      '<div class="step is-set"><div class="step-h"><span class="step-n">1</span><span class="step-t">الخدمة</span>' +
        '<span class="step-v">' + money(priceOf(svc)) + ' · ' + (svc.dur || 30) + ' دقيقة</span></div>' +
        '<div class="svcs">' + SVC.map(function (s) {
          return '<button class="svc" data-a="svc" data-id="' + s.id + '" aria-pressed="' + (s.id === S.svc) + '">' +
            '<b>' + esc(s.name) + '</b><span>' + money(s.price) + ' · ' + (s.dur || 30) + ' دقيقة</span></button>';
        }).join('') + '</div></div>' +

      '<div class="step' + (S.time ? ' is-set' : '') + '"><div class="step-h"><span class="step-n">2</span><span class="step-t">الموعد</span>' +
        '<span class="step-v">' + step2v + '</span></div>' +
        '<div class="days">' + days + '</div>' +
        (docsLine ? '<div style="margin-top:10px">' + docsLine + '</div>' : '') +
        '<div style="margin-top:8px">' + slotsHtml + '</div></div>' +

      '<div class="step' + (S.time ? ' is-set' : '') + '"><div class="step-h"><span class="step-n">3</span><span class="step-t">بياناتك</span>' +
        '<span class="step-v">' + (S.time ? '<b>يبقى ' + esc(S.time) + '</b>' : 'اختار الوقت الأول') + '</span></div>' +
        '<div class="fields">' +
          '<label class="field"><span>الاسم</span><input class="in" id="f_name" autocomplete="name" inputmode="text" placeholder="الاسم بالكامل" value="' + esc(savedName()) + '"></label>' +
          '<label class="field"><span>الموبايل</span><input class="in" id="f_phone" autocomplete="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="' + esc(savedPhone()) + '"></label>' +
        '</div>' +
        (S.err ? '<p class="err">' + esc(S.err) + '</p>' : '') +
        '<div style="margin-top:10px"><button class="btn" data-a="confirm"' + (S.time ? '' : ' disabled') + '>' +
          'أكّد الحجز' + (svc && svc.price ? ' · ' + money(svc.price) : '') + '</button></div>' +
        '<p class="btn-note">مفيش دفع على الموقع. ' + esc(V.policies && V.policies.pay ? V.policies.pay : 'الدفع في المكان') + '.</p>' +
      '</div>' +
    '</div>';
  }

  function savedName() { try { return sessionStorage.getItem('bk_name') || ''; } catch (e) { return ''; } }
  function savedPhone() { try { return sessionStorage.getItem('bk_phone') || ''; } catch (e) { return ''; } }

  function doneCard(b) {
    return '<div class="book" id="book"><div class="done">' +
      '<div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>' +
      '<h2>تم استلام حجزك</h2>' +
      '<p class="sm muted">الحجز وصل لـ' + esc(V.name) + ' على الواتساب والإيميل. هنأكدلك على نفس الرقم في أقرب وقت.</p>' +
      '<div class="ticket"><div class="code"><span>رقم الحجز</span><b>' + esc(b.code) + '</b></div><dl>' +
        '<div><dt>الخدمة</dt><dd>' + esc(b.unit_name) + '</dd></div>' +
        '<div><dt>الموعد</dt><dd>' + esc(fdate(b.start_date)) + ' · ' + esc(b.slot || '') + '</dd></div>' +
        (b.res_name ? '<div><dt>' + esc(RES_WORD) + '</dt><dd>' + esc(b.res_name) + '</dd></div>' : '') +
        (b.nights && b.nights > 1 ? '<div><dt>عدد الليالي</dt><dd>' + b.nights + '</dd></div>' : '') +
        '<div><dt>الإجمالي</dt><dd>' + money(b.total) + '</dd></div>' +
      '</dl></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px">' +
        '<a class="btn btn-ghost" style="flex:1" href="' + wa('استفسار عن حجز ' + b.code) + '" target="_blank" rel="noopener">كلّم العيادة</a>' +
        '<button class="btn" style="flex:1" data-a="again">حجز تاني</button>' +
      '</div></div></div>';
  }

  /* ---------- page ---------- */
  function topBar() {
    return '<header class="top"><div class="wrap top-in">' +
      '<div class="brand"><div class="mark">' + esc(String(V.name || 'د').charAt(0)) + '</div>' +
      '<div class="brand-txt"><b>' + esc(V.name) + '</b><span>' + esc(V.kind || '') + ' · ' + esc(V.area || V.city || '') + '</span></div></div>' +
      '<div class="top-act">' +
        '<a class="icon-btn" href="tel:' + esc(V.phone || '') + '" aria-label="اتصل">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h2.9l1.5 3.7-2 1.4a11 11 0 0 0 5.4 5.4l1.4-2 3.7 1.5v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg></a>' +
        '<a class="icon-btn" href="' + wa('السلام عليكم، عايز أحجز في ' + V.name) + '" target="_blank" rel="noopener" aria-label="واتساب">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6a8.4 8.4 0 0 0 3.4 3c1.4.6 1.9.6 2.3.5.5-.1 1.3-.6 1.5-1.1.2-.6.2-1 .1-1.1z"/></svg></a>' +
      '</div></div></header>';
  }

  function hero() {
    var rating = V.rating ? '<span><b class="num">' + V.rating + '</b> تقييم · ' + (V.reviews || 0) + ' مراجعة</span>' : '';
    var hours = V.hours ? '<span>' + esc(V.hours) + '</span>' : '';
    var amen = (V.amenities || []).slice(0, 3).map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('');
    var img = (V.gallery && V.gallery[0]) ? '<figure class="shot"><img src="' + V.gallery[0] + '" alt="' + esc(V.name) + '" loading="lazy"></figure>' : '';
    return '<section class="hero"><div class="wrap"><div class="hero-grid">' +
      '<div class="hero-copy">' +
        '<div class="eyebrow"><span>' + esc(V.kind || '') + '</span><i class="dot"></i><span>' + esc(V.area || V.city || '') + '</span></div>' +
        '<h1>' + esc(V.name) + '</h1>' +
        '<p class="lead">' + esc(V.tagline || '') + '</p>' +
        '<div class="hero-meta">' + rating + hours + amen + '</div>' +
      '</div>' +
      '<div class="hero-book">' + card() +
        '<div class="proof"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 20 6v6c0 4.6-3.4 7.6-8 8.8-4.6-1.2-8-4.2-8-8.8V6z"/><path d="M8.6 12.2l2.4 2.4 4.4-4.6"/></svg></span>' +
        '<p><b>كل حجز بيوصل على واتساب ' + esc(shortName()) + ' وإيميلها في نفس اللحظة</b>، وبيتحفظ في لوحة الإدارة.</p></div>' +
      '</div>' + img +
    '</div></div></section>';
  }
  function shortName() { return esc(String(V.name || '').replace(/^(عيادة|فندق|مركز|نادي|مطعم|كافيه|صالون|ملعب|قاعة)\s*/, '') || 'المكان'); }
  function policyLine() {
    var p = V.policies || {};
    var bits = [];
    if (p.cancelHours) bits.push('إلغاء مجاني لحد ' + p.cancelHours + ' ساعة قبل الموعد');
    if (p.pay) bits.push(p.pay);
    return bits.join(' · ');
  }

  function servicesSection() {
    var groups = CATS.length ? CATS : [{ id: '', name: '' }];
    var body = '';
    if (CATS.length) {
      body = '<div class="docs-line" style="margin-bottom:6px">' + CATS.map(function (c, i) {
        return '<button class="pill" data-a="cat" data-id="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.name) + '</button>';
      }).join('') + '</div>';
      body += '<div class="rows" id="catrows">' + catRows(CATS[0].id) + '</div>';
    } else {
      body = '<div class="rows">' + SVC.map(rowFor).join('') + '</div>';
    }
    return '<section class="sec"><div class="wrap"><div class="sec-h"><h2>الخدمات والأسعار</h2>' +
      '<a href="#book" data-a="jump">احجز</a></div>' +
      '<p class="sec-sub">الأسعار بالجنيه المصري، والدفع في ' + esc(V.kind && V.kind.indexOf('عيادة') > -1 ? 'العيادة' : 'المكان') + '.</p>' +
      body + '</div></section>';
  }
  function rowFor(s) {
    return '<button class="row" data-a="pick" data-id="' + s.id + '"><span class="rt"><b>' + esc(s.name) + '</b>' +
      '<span>' + (s.dur ? s.dur + ' دقيقة' : '') + (s.desc ? ' · ' + esc(s.desc) : '') + '</span></span>' +
      '<span class="rp">' + money(s.price) + '</span><span class="ra" aria-hidden="true">‹</span></button>';
  }
  function catRows(catId) {
    var list = SVC.filter(function (s) { return s.cat === catId; });
    return (list.length ? list : SVC).map(rowFor).join('');
  }

  function teamSection() {
    if (!RES.length) return '';
    var list = RES.slice(0, 8);
    return '<section class="sec"><div class="wrap"><div class="sec-h"><h2>' + esc(V.resWord ? 'فريق ' + V.resWord + 'ين' : 'الفريق') + '</h2></div>' +
      '<p class="sec-sub">' + esc(V.anyRes || 'اختار اللي يناسبك') + '، أو سيبها علينا ونرشحلك الأول المتاح.</p>' +
      '<div class="docs">' + list.map(function (r) {
        var free = slotsFor(r.id, S.day);
        return '<button class="doc" data-a="doc" data-id="' + r.id + '"><span class="avt">' + initial(r) + '</span>' +
          '<span class="dt"><b>' + esc(r.name) + '</b><span>' + esc(r.title || '') + '</span></span>' +
          '<span class="dn">' + (free.length ? 'أقرب موعد ' + esc(free[0]) : 'مشغول') + '</span></button>';
      }).join('') + '</div></div></section>';
  }

  function branchesSection() {
    if (!BR.length) return '';
    return '<section class="sec"><div class="wrap"><div class="sec-h"><h2>الفروع</h2></div>' +
      '<div class="brs">' + BR.map(function (b) {
        return '<div class="br"><b>' + esc(b.name) + '</b><p>' + esc(b.addr || '') + '</p><p>' + esc(b.hours || '') + '</p>' +
          '<div class="bract"><button class="btn btn-ghost btn-sm" data-a="branch" data-id="' + b.id + '">احجز في الفرع ده</button></div></div>';
      }).join('') + '</div></div></section>';
  }

  function howSection() {
    return '<section class="sec"><div class="wrap"><div class="sec-h"><h2>الحجز بيمشي إزاي</h2></div>' +
      '<div class="steps3">' +
        '<div class="step3"><span class="n">1</span><div><b>اختار الخدمة والموعد</b><p>المواعيد المتاحة بتظهر لحظيًا، وبتتقفل أول ما حد يحجزها.</p></div></div>' +
        '<div class="step3"><span class="n">2</span><div><b>الحجز يوصلك فورًا</b><p>بيوصل على واتساب ' + esc(shortName()) + ' وإيميلها، وبيظهر في لوحة الإدارة.</p></div></div>' +
        '<div class="step3"><span class="n">3</span><div><b>تأكيد على واتساب</b><p>بنبعتلك تأكيد بالتفاصيل، وأي تعديل بيتعمل من نفس الرسالة.</p></div></div>' +
      '</div></div></section>';
  }

  function faqSection() {
    var p = V.policies || {};
    var items = [
      ['إيه اللي بيدفع على الموقع؟', 'مفيش أي دفع على الموقع. ' + (p.pay || 'الدفع في المكان') + '.'],
      ['أقدر ألغي أو أغيّر الموعد؟', p.cancel || 'التعديل متاح لحد 12 ساعة قبل الموعد.'],
      ['المواعيد اللي ظاهرة دي حقيقية؟', 'دي مواعيد المتاح فعليًا في النظام، وأي حجز بيتقفل ويختفي من القايمة.'],
      ['بتأكدوا الحجز إمتى؟', 'الحجز بيوصل ' + shortName() + ' في نفس اللحظة، والتأكيد بيجيلك على واتساب.']
    ];
    return '<section class="sec"><div class="wrap"><div class="sec-h"><h2>أسئلة متكررة</h2></div>' +
      '<div class="faq">' + items.map(function (f) {
        return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>';
      }).join('') + '</div></div></section>';
  }

  function footer() {
    return '<footer class="foot"><div class="wrap">' +
      '<div class="foot-top">' +
        '<div><b>' + esc(V.name) + '</b><div class="fl">' + esc(V.hours || '') + '<br>' + esc(V.area || '') + '</div></div>' +
        '<div class="sep"></div>' +
        '<div><div class="fl"><a href="tel:' + esc(V.phone || '') + '" dir="ltr">' + esc(V.phone || '') + '</a><br>' +
        '<a href="' + wa('السلام عليكم') + '" target="_blank" rel="noopener">واتساب</a></div></div>' +
      '</div>' +
      '<div class="note"><b>صفحة عرض.</b> الأسعار والأسماء والصور هنا بيانات تجريبية لعرض شكل النظام، ومش عيادة حقيقية. ' +
      'النظام من <b>دورك</b> · 4,000 ج مرة واحدة أو 300 ج في الشهر · <a href="' + wa('شفت ديمو نظام الحجز وعايز أعرف أكتر') + '" target="_blank" rel="noopener">اطلبه على واتساب</a>' +
      ' · <a href="#/admin">لوحة الإدارة</a></div>' +
    '</div></footer>';
  }

  function page() {
    return topBar() + hero() + servicesSection() + teamSection() + branchesSection() + howSection() + faqSection() + footer();
  }

  /* ---------- admin ---------- */
  var A = { pass: '', rows: null, err: '', filter: 'all', busy: false };
  function adminPass() { try { return sessionStorage.getItem('bk_admin_pass') || ''; } catch (e) { return ''; } }

  function adminGate() {
    return '<div class="gate"><div class="card"><h1>لوحة الإدارة</h1>' +
      '<p>دخول ' + esc(V.name) + '. كل حجز جديد بيظهر هنا لحظة ما بيتعمل.</p>' +
      '<label class="field"><span>كلمة السر</span><input class="in" id="a_pass" type="password" autocomplete="current-password" placeholder="••••••"></label>' +
      (A.err ? '<p class="err">' + esc(A.err) + '</p>' : '') +
      '<div style="margin-top:12px"><button class="btn" data-a="adm-login">دخول</button></div>' +
      '<p class="btn-note"><a href="#/" style="color:var(--muted)">رجوع للصفحة</a></p></div></div>';
  }

  function sttLabel(s) { return ({ pending: 'في الانتظار', confirmed: 'مؤكد', rejected: 'ملغي' })[s] || s; }

  function adminPage() {
    if (!adminPass()) return '<header class="top"><div class="wrap top-in"><div class="brand"><div class="mark">' + esc(String(V.name || 'د').charAt(0)) + '</div><div class="brand-txt"><b>' + esc(V.name) + '</b><span>لوحة الإدارة</span></div></div></div></header>' + adminGate();
    var rows = A.rows || [];
    var day = iso(today());
    var todayRows = rows.filter(function (b) { return b.start_date === day && b.status !== 'rejected'; });
    var pend = rows.filter(function (b) { return b.status === 'pending'; });
    var conf = rows.filter(function (b) { return b.status === 'confirmed'; });
    var rev = conf.reduce(function (s, b) { return s + (+b.total || 0); }, 0);
    var list = rows.filter(function (b) { return A.filter === 'all' ? true : b.status === A.filter; });

    return '<header class="top"><div class="wrap top-in"><div class="brand"><div class="mark">' + esc(String(V.name || 'د').charAt(0)) + '</div>' +
        '<div class="brand-txt"><b>' + esc(V.name) + '</b><span>لوحة الإدارة</span></div></div>' +
        '<div class="top-act"><a class="icon-btn" href="#/" aria-label="الصفحة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg></a></div></div></header>' +
      '<div class="wrap"><div class="adm-head"><div><h1>حجوزات ' + esc(V.name) + '</h1>' +
      '<div class="muted">' + esc(fdate(day)) + ' · بيتحدث لحظة الحجز</div></div></div>' +
      '<div class="kpis">' +
        '<div class="kpi"><b class="num">' + todayRows.length + '</b><span>حجوزات النهاردة</span></div>' +
        '<div class="kpi"><b class="num">' + pend.length + '</b><span>مستنية تأكيد</span></div>' +
        '<div class="kpi"><b class="num">' + conf.length + '</b><span>مؤكدة</span></div>' +
        '<div class="kpi"><b class="num">' + money(rev) + '</b><span>إيراد مؤكد</span></div>' +
      '</div>' +
      '<div class="seg">' +
        [['all', 'الكل'], ['pending', 'في الانتظار'], ['confirmed', 'مؤكد'], ['rejected', 'ملغي']].map(function (f) {
          return '<button data-a="adm-filter" data-id="' + f[0] + '" aria-pressed="' + (A.filter === f[0]) + '">' + f[1] +
            (f[0] === 'all' ? ' · ' + rows.length : '') + '</button>';
        }).join('') +
      '</div>' +
      (list.length ? list.map(adminRow).join('') : '<div class="empty">مفيش حجوزات في القسم ده. اعمل حجز من الصفحة وهتلاقيه هنا في نفس اللحظة.</div>') +
      '<p class="btn-note" style="text-align:start;margin:18px 0 40px">الحجوزات محفوظة على السيرفر. أي حجز جديد بيوصل واتساب وإيميل ' + esc(shortName()) + '، وحالته بتتغير من هنا.</p>' +
      '</div>';
  }

  function adminRow(b) {
    var phone = String(b.guest_phone || '');
    var waPhone = phone.replace(/^0/, '20');
    return '<article class="bkq"><div class="bkq-top"><span class="avt">' + esc(String(b.guest_name || '?').charAt(0)) + '</span>' +
      '<span class="nm"><b>' + esc(b.guest_name) + '</b><span dir="ltr">' + esc(phone) + ' · ' + esc(b.code) + '</span></span>' +
      '<span class="stt ' + esc(b.status) + '">' + sttLabel(b.status) + '</span></div>' +
      '<div class="bkq-mid"><span><b>' + esc(b.unit_name) + '</b></span><span>' + esc(fdate(b.start_date)) + ' · ' + esc(b.slot || '') + '</span><span>' + money(b.total) + '</span></div>' +
      '<div class="bkq-act">' +
        (b.status !== 'confirmed' ? '<button class="btn btn-sm" data-a="adm-st" data-id="' + esc(b.id) + '" data-s="confirmed">تأكيد</button>' : '') +
        (b.status !== 'rejected' ? '<button class="btn btn-ghost btn-sm" data-a="adm-st" data-id="' + esc(b.id) + '" data-s="rejected">إلغاء</button>' : '') +
        '<a class="btn btn-ghost btn-sm" href="https://wa.me/' + esc(waPhone) + '?text=' + encodeURIComponent('حجز ' + b.code + ' · ' + V.name) + '" target="_blank" rel="noopener">واتساب</a>' +
      '</div></article>';
  }

  async function loadAdmin() {
    A.err = ''; A.busy = true;
    try { A.rows = await DB.adminList(V.id, adminPass()); }
    catch (e) {
      if (e && e.status === 403) { A.rows = null; A.err = 'كلمة السر غلط.'; try { sessionStorage.removeItem('bk_admin_pass'); } catch (x) {} }
      else { A.err = 'مش قادرين نوصل للسيرفر. جرّب تاني.'; }
    }
    A.busy = false;
    render();
  }

  /* ---------- booking submit ---------- */
  async function submit() {
    if (MODE === 'stay') return submitStay();
    var nameEl = document.getElementById('f_name'), phoneEl = document.getElementById('f_phone');
    var name = (nameEl && nameEl.value || '').trim(), phone = (phoneEl && phoneEl.value || '').replace(/\s/g, '');
    S.err = '';
    if (!S.time) { S.err = 'اختار الوقت الأول.'; return render(); }
    if (name.length < 3) { if (nameEl) nameEl.classList.add('bad'); S.err = 'اكتب الاسم بالكامل.'; return render(); }
    if (!/^01[0-9]{9}$/.test(phone)) { if (phoneEl) phoneEl.classList.add('bad'); S.err = 'الموبايل لازم 11 رقم ويبدأ بـ 01.'; return render(); }
    var svc = svcOf(S.svc) || SVC[0];
    var r = pickedRes();
    var price = priceOf(svc);
    var dep = Math.round(price * ((V.policies && V.policies.deposit) || 0));
    var btn = document.querySelector('[data-a="confirm"]');
    if (btn) { btn.disabled = true; btn.textContent = 'بنسجل الحجز…'; }
    var payload = {
      venue_id: V.id,
      unit_id: r ? r.id : '',
      unit_name: svc.name,
      guest_name: name,
      guest_phone: phone,
      guest_email: '',
      notes: (BR.length ? 'الفرع: ' + (brOf(S.branch) || {}).name + ' · ' : '') + (r ? RES_WORD + ': ' + r.name : ''),
      start_date: S.day,
      end_date: S.day,
      guests: 1,
      nights: 1,
      total: price,
      deposit: dep,
      fees: 0,
      tax: 0,
      nights_total: price,
      slot: S.time
    };
    try {
      var b = await DB.create(payload);
      b.res_name = r ? r.name : '';
      try { sessionStorage.setItem('bk_name', name); sessionStorage.setItem('bk_phone', phone); } catch (e) {}
      S.done = b;
      booked.push({ unit_id: payload.unit_id, start_date: S.day, slot: S.time, status: 'pending' });
    } catch (e) {
      S.err = 'الحجز ماسجلش. راجع النت وجرّب تاني، أو احجز على واتساب.';
    }
    render();
  }

  /* ---------- stay mode (hotel, chalet) ---------- */
  function nightsBetween(a, b) {
    if (!a || !b) return 0;
    var n = Math.round((parse(b) - parse(a)) / 864e5);
    return n > 0 ? n : 0;
  }
  function unitBusy(u, ci, co) {
    for (var i = 0; i < booked.length; i++) {
      var b = booked[i];
      if (b.unit_id !== u.id || b.status === 'rejected') continue;
      var bs = b.start_date, be = b.end_date || b.start_date;
      if (ci < be && co > bs) return true;
    }
    return false;
  }
  function stayTotal(u, ci, co) {
    var n = nightsBetween(ci, co);
    var base = u.base || u.price || 0;
    var wd = parse(ci).getDay();
    return Math.round(base * n);
  }
  function stayCard() {
    if (S.done) return doneCard(S.done);
    var u = null;
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === S.unit) u = UNITS[i];
    if (!u) u = UNITS[0];
    var n = nightsBetween(S.ci, S.co);
    var busy = n ? unitBusy(u, S.ci, S.co) : false;
    var total = n ? stayTotal(u, S.ci, S.co) : 0;

    var roomChips = '<div class="svcs">' + UNITS.map(function (x) {
      return '<button class="svc" data-a="unit" data-id="' + x.id + '" aria-pressed="' + (x.id === u.id) + '">' +
        '<b>' + esc(x.name) + '</b><span>' + money(x.base || x.price) + ' / ليلة</span></button>';
    }).join('') + '</div>';

    var avail = '';
    if (!n) avail = '<p class="slot-msg">اختار تاريخ الوصول والمغادرة.</p>';
    else if (busy) avail = '<p class="slot-msg">' + esc(u.name) + ' محجوزة في الفترة دي. جرّب تواريخ تانية أو أوضة تانية.</p>';
    else avail = '<p class="slot-msg" style="color:var(--accent)">متاحة · ' + n + ' ' + (n === 1 ? 'ليلة' : 'ليالٍ') + '</p>';

    return '<div class="book" id="book">' +
      '<div class="book-head"><h2>احجز ' + esc(V.unitWord || 'إقامة') + '</h2></div>' +
      '<div class="step is-set"><div class="step-h"><span class="step-n">1</span><span class="step-t">' + esc(V.resWord || 'الغرفة') + '</span>' +
        '<span class="step-v">لحد ' + (u.cap || 2) + ' أفراد</span></div>' + roomChips + '</div>' +
      '<div class="step' + (n && !busy ? ' is-set' : '') + '"><div class="step-h"><span class="step-n">2</span><span class="step-t">التواريخ</span>' +
        '<span class="step-v">' + (n ? '<b>' + n + ' ' + (n === 1 ? 'ليلة' : 'ليالٍ') + '</b>' : 'اختار التواريخ') + '</span></div>' +
        '<div class="fields" style="grid-template-columns:1fr 1fr;gap:8px">' +
          '<label class="field"><span>الوصول</span><input class="in" id="f_ci" type="date" value="' + esc(S.ci) + '" min="' + iso(today()) + '"></label>' +
          '<label class="field"><span>المغادرة</span><input class="in" id="f_co" type="date" value="' + esc(S.co) + '" min="' + iso(addDays(today(), 1)) + '"></label>' +
        '</div>' + avail + '</div>' +
      '<div class="step' + (n && !busy ? ' is-set' : '') + '"><div class="step-h"><span class="step-n">3</span><span class="step-t">بياناتك</span>' +
        '<span class="step-v">' + (total ? '<b>' + money(total) + '</b>' : '') + '</span></div>' +
        '<div class="fields">' +
          '<label class="field"><span>الاسم</span><input class="in" id="f_name" autocomplete="name" placeholder="الاسم بالكامل" value="' + esc(savedName()) + '"></label>' +
          '<label class="field"><span>الموبايل</span><input class="in" id="f_phone" autocomplete="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="' + esc(savedPhone()) + '"></label>' +
        '</div>' +
        (S.err ? '<p class="err">' + esc(S.err) + '</p>' : '') +
        '<div style="margin-top:10px"><button class="btn" data-a="confirm"' + (n && !busy ? '' : ' disabled') + '>أكّد الحجز' + (total ? ' · ' + money(total) : '') + '</button></div>' +
        '<p class="btn-note">' + esc(V.policies && V.policies.pay ? V.policies.pay : 'الدفع عند الوصول') + '.</p>' +
      '</div></div>';
  }

  async function submitStay() {
    var nameEl = document.getElementById('f_name'), phoneEl = document.getElementById('f_phone');
    var name = (nameEl && nameEl.value || '').trim(), phone = (phoneEl && phoneEl.value || '').replace(/\s/g, '');
    S.err = '';
    var n = nightsBetween(S.ci, S.co);
    var u = null;
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === S.unit) u = UNITS[i];
    if (!u) u = UNITS[0];
    if (!n) { S.err = 'اختار تاريخين صح.'; return render(); }
    if (unitBusy(u, S.ci, S.co)) { S.err = 'الفترة دي اتحجزت. اختار غيرها.'; return render(); }
    if (name.length < 3) { S.err = 'اكتب الاسم بالكامل.'; return render(); }
    if (!/^01[0-9]{9}$/.test(phone)) { S.err = 'الموبايل لازم 11 رقم ويبدأ بـ 01.'; return render(); }
    var total = stayTotal(u, S.ci, S.co);
    var btn = document.querySelector('[data-a="confirm"]');
    if (btn) { btn.disabled = true; btn.textContent = 'بنسجل الحجز…'; }
    try {
      var b = await DB.create({
        venue_id: V.id, unit_id: u.id, unit_name: u.name,
        guest_name: name, guest_phone: phone, guest_email: '',
        notes: '', start_date: S.ci, end_date: S.co, guests: 2, nights: n,
        total: total, deposit: Math.round(total * ((V.policies && V.policies.deposit) || 0)),
        fees: 0, tax: 0, nights_total: total, slot: ''
      });
      try { sessionStorage.setItem('bk_name', name); sessionStorage.setItem('bk_phone', phone); } catch (e) {}
      S.done = b; S.done.nights = n;
      booked.push({ unit_id: u.id, start_date: S.ci, end_date: S.co, slot: '', status: 'pending' });
    } catch (e) { S.err = 'الحجز ماسجلش. راجع النت وجرّب تاني.'; }
    render();
  }

  /* ---------- render + events ---------- */
  function render() {
    var admin = /^#\/admin/.test(location.hash || '');
    root = document.getElementById('app');
    root.innerHTML = admin ? adminPage() : page();
    if (!admin) { var keep = document.activeElement && document.activeElement.id; if (keep) { var f = document.getElementById(keep); if (f) f.focus(); } }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-a]');
    if (!t) return;
    var a = t.getAttribute('data-a');
    if (a === 'svc') { S.svc = t.getAttribute('data-id'); S.time = ''; render(); }
    else if (a === 'doc') {
      S.doc = t.getAttribute('data-id'); S.time = '';
      if (S.doc !== 'any' && !slotsFor(S.doc, S.day).length) {
        for (var i = 1; i <= 14; i++) { var d = iso(addDays(today(), i)); if (slotsFor(S.doc, d).length) { S.day = d; break; } }
      }
      render(); document.getElementById('book').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'day') { S.day = t.getAttribute('data-d'); S.time = ''; render(); }
    else if (a === 'time') {
      S.time = t.getAttribute('data-t'); render();
      var btn = document.querySelector('[data-a="confirm"]');
      if (btn && btn.scrollIntoView) btn.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    else if (a === 'branch') {
      var id = t.getAttribute('data-id');
      if (id) { S.branch = id; S.time = ''; render(); }
      document.getElementById('book').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'cat') {
      var cid = t.getAttribute('data-id');
      document.querySelectorAll('[data-a="cat"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-id') === cid)); });
      var holder = document.getElementById('catrows');
      if (holder) holder.innerHTML = catRows(cid);
    }
    else if (a === 'pick') {
      S.svc = t.getAttribute('data-id'); S.time = ''; render();
      document.getElementById('book').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'jump') {
      e.preventDefault(); document.getElementById('book').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'unit') { S.unit = t.getAttribute('data-id'); S.err = ''; render(); }
    else if (a === 'confirm') { submit(); }
    else if (a === 'again') { S.done = null; S.time = ''; render(); }
    else if (a === 'adm-login') {
      var p = document.getElementById('a_pass');
      A.pass = (p && p.value || '').trim();
      if (!A.pass) { A.err = 'اكتب كلمة السر.'; render(); return; }
      try { sessionStorage.setItem('bk_admin_pass', A.pass); } catch (x) {}
      loadAdmin();
    }
    else if (a === 'adm-filter') { A.filter = t.getAttribute('data-id'); render(); }
    else if (a === 'adm-st') {
      var bid = t.getAttribute('data-id'), st = t.getAttribute('data-s');
      t.disabled = true;
      DB.setStatus(bid, st, adminPass()).then(function () { return loadAdmin(); }).catch(function () { loadAdmin(); });
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'f_ci' || e.target.id === 'f_co') {
      S.ci = document.getElementById('f_ci').value || S.ci;
      S.co = document.getElementById('f_co').value || S.co;
      if (S.co <= S.ci) S.co = iso(addDays(parse(S.ci), 1));
      S.err = ''; render(); return;
    }
    var t = e.target.closest('[data-a="branch"]');
    if (t && t.tagName === 'SELECT') { S.branch = t.value; S.time = ''; render(); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && document.getElementById('a_pass') === document.activeElement) {
      var b = document.querySelector('[data-a="adm-login"]'); if (b) b.click();
    }
  });

  window.addEventListener('hashchange', render);

  /* ---------- boot ---------- */
  function boot() {
    render();
    DB.list(V.id).then(function (rows) {
      booked = rows || [];
      loadState = 'ready';
      render();
    }).catch(function () {
      loadState = 'error';
      render();
    });
    if (/^#\/admin/.test(location.hash || '') && adminPass()) loadAdmin();
  }
  boot();
})();
