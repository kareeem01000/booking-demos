(function () {
'use strict';
var V = VERTICALS.filter(function (x) { return x.key === document.body.dataset.v; })[0];
var root = document.getElementById('app');
var T = V.theme; Object.keys(T).forEach(function (k) { document.documentElement.style.setProperty(k, T[k]); });
document.title = V.name + ' | حجز أونلاين';
var KEY = 'bk.' + V.key + '.v1';
var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var DAYS = ['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة'];
var DAYFULL = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; }
function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
var TODAY = midnight(new Date());
function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0); }
function nightsTxt(n) { return n === 1 ? 'ليلة' : n === 2 ? 'ليلتين' : n <= 10 ? n + ' ليالي' : n + ' ليلة'; }
function money(n) { return n.toLocaleString('en-US') + ' ج.م'; }
function fmtDate(s) { var d = parse(s); return DAYFULL[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
function fmtTime(m) { var h = Math.floor(m / 60), mm = m % 60; var h12 = h % 12 === 0 ? 12 : h % 12; var ap = h >= 24 ? 'بعد منتصف الليل' : (h >= 12 ? 'م' : 'ص'); if (h === 24) { h12 = 12; } return h12 + ':' + pad(mm) + ' ' + ap; }
function digits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 1776; }); }

// ---- storage (this browser only) ----
function load() { try { var r = JSON.parse(localStorage.getItem(KEY)); if (r && r.list) return r; } catch (e) {} return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
function seeds() {
    var it = V.items; var names = ['أحمد حسن', 'منى عادل', 'كريم سعيد'];
    return [0, 1, 2].map(function (i) {
        var d = addDays(TODAY, i + 1);
        var b = { id: 'demo' + i, demo: true, item: it[i % it.length].id, itemName: it[i % it.length].name, name: names[i], phone: '01' + (i + 1) + '0000000' + i, qty: V.qtyDefault, status: i === 0 ? 'confirmed' : 'pending', created: Date.now() - i * 3600e3 };
        if (V.mode === 'range') { b.start = iso(d); b.end = iso(addDays(d, 2)); b.total = it[i % it.length].price * 2; }
        else { b.date = iso(d); b.time = (V.open + 2 + i) * 60; b.total = it[i % it.length].price; if (V.closedDays.indexOf(d.getDay()) > -1) { b.date = iso(addDays(d, 1)); } }
        return b;
    });
}
var store = load() || { list: seeds() };

// ---- availability (demo: some slots pre-filled by a fixed pattern, plus real bookings made here) ----
function active(b) { return b.status !== 'rejected' && !b.demo; }
function nightTaken(item, ds) {
    var d = parse(ds), wk = Math.floor((d - new Date(2026, 0, 1)) / 864e5 / 3);
    if (hash(item.id + wk) % 100 < 27) return true;
    return store.list.some(function (b) { return b.status !== 'rejected' && b.item === item.id && b.start && ds >= b.start && ds < b.end; });
}
function times() { var a = []; for (var m = V.open * 60; m + V.step <= V.close * 60; m += V.step) a.push(m); return a; }
function slotTaken(item, ds, m) {
    if (hash(item.id + ds + m) % 100 < 38) return true;
    return store.list.some(function (b) { return b.status !== 'rejected' && b.item === item.id && b.date === ds && b.time === m; });
}
function dayClosed(ds) { var d = parse(ds); return d < TODAY || (V.closedDays || []).indexOf(d.getDay()) > -1; }
function freeSlots(item, ds) {
    if (dayClosed(ds)) return [];
    var now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
    return times().filter(function (m) { return !slotTaken(item, ds, m) && !(ds === iso(TODAY) && m <= nowM + 30); });
}
function rangeValid(item, a, b) { // nights [a,b)
    for (var d = parse(a); iso(d) < b; d = addDays(d, 1)) { if (nightTaken(item, iso(d)) || d < TODAY) return false; }
    return true;
}

// ---- state ----
var S = { view: 'book', step: 1, item: null, opt: 0, qty: V.qtyDefault, start: null, end: null, date: null, time: null, month: new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), f: { name: '', phone: '', email: '', notes: '' }, err: {}, done: null, mail: '' };
function item() { return V.items.filter(function (i) { return i.id === S.item; })[0]; }
function nights() { return S.start && S.end ? Math.round((parse(S.end) - parse(S.start)) / 864e5) : 0; }
function total() { var it = item(); if (!it) return 0; return V.mode === 'range' ? it.price * nights() : it.price; }

// ---- views ----
function stepsBar() {
    var labels = [V.itemLabel, V.mode === 'range' ? 'التاريخ' : 'الموعد', 'بياناتك', 'تأكيد'];
    return '<ol class="steps">' + labels.map(function (l, i) { var n = i + 1; return '<li class="' + (S.step === n ? 'on' : S.step > n ? 'done' : '') + '"><span>' + (S.step > n ? '✓' : n) + '</span>' + l + '</li>'; }).join('') + '</ol>';
}
function hero() {
    return '<header class="hero" style="background-image:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.72)),url("' + V.hero + '")">' +
        '<a class="back" href="index.html">‹ كل الأمثلة</a>' +
        '<div class="hero-in"><span class="badge">' + V.emoji + ' ' + V.kind + '</span><h1>' + esc(V.name) + '</h1><p>' + esc(V.tagline) + '</p>' +
        '<p class="hrs">🕒 ' + esc(V.hours) + '</p></div></header>';
}
function tabs() {
    var p = store.list.filter(function (b) { return b.status === 'pending'; }).length;
    return '<nav class="tabs"><button data-a="view" data-v="book" class="' + (S.view === 'book' ? 'on' : '') + '">احجز</button><button data-a="view" data-v="admin" class="' + (S.view === 'admin' ? 'on' : '') + '">لوحة الإدارة' + (p ? ' <b>' + p + '</b>' : '') + '</button></nav>';
}
function itemsView() {
    return '<h2>' + V.itemsTitle + '</h2><div class="items">' + V.items.map(function (it) {
        var on = S.item === it.id;
        return '<button class="item ' + (on ? 'on' : '') + '" data-a="item" data-id="' + it.id + '">' +
            (it.img ? '<div class="ph" style="background-image:url("' + it.img + '");background-position:' + (it.pos || 'center') + '"></div>' : '') +
            '<div class="ib"><strong>' + esc(it.name) + '</strong><small>' + esc(it.blurb) + '</small>' +
            '<div class="tags">' + it.tags.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</div></div>' +
            '<div class="pr">' + (it.price ? '<b>' + money(it.price) + '</b><small>' + esc(it.unit || '') + '</small>' : '<b>مجاني</b><small>' + esc(it.unit || '') + '</small>') + '</div></button>';
    }).join('') + '</div>' +
    (V.options ? '<label class="fld">' + V.optionLabel + '<select data-a="opt">' + V.options.map(function (o, i) { return '<option value="' + i + '"' + (S.opt === i ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></label>' : '') +
    qtyField() + nextBar(!!S.item, 'كمّل');
}
function qtyField() {
    return '<div class="fld">' + V.qtyLabel + '<div class="qty"><button data-a="qty" data-d="-1" aria-label="أقل">−</button><b>' + S.qty + '</b><button data-a="qty" data-d="1" aria-label="أكتر">+</button></div></div>';
}
function nextBar(ok, label, back) {
    return '<div class="bar">' + (back ? '<button class="ghost" data-a="go" data-s="' + back + '">رجوع</button>' : '') + '<button class="primary" ' + (ok ? '' : 'disabled') + ' data-a="next">' + label + '</button></div>';
}
function calendar() {
    var m = S.month, y = m.getFullYear(), mo = m.getMonth(), first = new Date(y, mo, 1), len = new Date(y, mo + 1, 0).getDate();
    var off = (first.getDay() + 1) % 7; // Saturday first
    var it = item(), cells = '';
    for (var i = 0; i < off; i++) cells += '<span class="c e"></span>';
    for (var d = 1; d <= len; d++) {
        var ds = iso(new Date(y, mo, d)), cls = 'c', dis = false, sub = '';
        if (V.mode === 'range') {
            var past = parse(ds) < TODAY, taken = !past && nightTaken(it, ds);
            if (past) { dis = true; cls += ' past'; }
            else if (taken) { cls += ' full'; if (!(S.start && !S.end && ds > S.start && rangeValid(it, S.start, ds))) dis = true; sub = 'محجوز'; }
            if (S.start && S.end && ds >= S.start && ds <= S.end) cls += ' in';
            if (ds === S.start || ds === S.end) cls += ' edge';
            if (S.start && !S.end && !past && ds > S.start && !rangeValid(it, S.start, ds) && !(taken && rangeValid(it, S.start, ds))) { dis = true; }
            if (S.start && !S.end && ds <= S.start && ds !== S.start && !past && !taken) { /* allow restart */ dis = false; }
        } else {
            var fs = freeSlots(it, ds).length;
            if (dayClosed(ds)) { dis = true; cls += ' past'; if (parse(ds) >= TODAY) sub = 'إجازة'; }
            else if (!fs) { dis = true; cls += ' full'; sub = 'كامل'; }
            else sub = fs + ' متاح';
            if (ds === S.date) cls += ' edge';
        }
        if (ds === iso(TODAY)) cls += ' today';
        cells += '<button class="' + cls + '" ' + (dis ? 'disabled' : '') + ' data-a="day" data-d="' + ds + '"><span>' + d + '</span><small>' + sub + '</small></button>';
    }
    var canPrev = new Date(y, mo, 1) > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    return '<div class="cal"><div class="calh"><button data-a="mon" data-d="-1" ' + (canPrev ? '' : 'disabled') + ' aria-label="الشهر اللي فات">›</button><strong>' + MONTHS[mo] + ' ' + y + '</strong><button data-a="mon" data-d="1" aria-label="الشهر الجاي">‹</button></div>' +
        '<div class="dow">' + DAYS.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="grid">' + cells + '</div>' +
        '<div class="legend"><span><i class="lg ok"></i>متاح</span><span><i class="lg no"></i>' + (V.mode === 'range' ? 'محجوز' : 'كامل أو إجازة') + '</span><span><i class="lg sel"></i>اختيارك</span></div></div>';
}
function dateView() {
    var it = item(), h = '<h2>' + (V.mode === 'range' ? 'اختار تاريخ الدخول والخروج' : 'اختار اليوم والمعاد') + '</h2><p class="sub">' + esc(it.name) + '</p>' + calendar();
    if (V.mode === 'range') {
        if (S.start && S.end) h += '<div class="sum"><div><small>الدخول</small><b>' + fmtDate(S.start) + '</b></div><div><small>الخروج</small><b>' + fmtDate(S.end) + '</b></div><div><small>' + nights() + ' ' + (nights() > 10 ? 'ليلة' : nights() === 1 ? 'ليلة' : nights() === 2 ? 'ليلتين' : 'ليالي') + '</small><b>' + money(total()) + '</b></div></div>';
        else h += '<p class="hint">' + (S.start ? 'دوس على يوم الخروج' : 'دوس على يوم الدخول') + '</p>';
    } else if (S.date) {
        var fs = freeSlots(it, S.date), all = times();
        h += '<h3>' + fmtDate(S.date) + '</h3><div class="slots">' + all.map(function (m) {
            var free = fs.indexOf(m) > -1; return '<button class="slot ' + (S.time === m ? 'on' : '') + '" ' + (free ? '' : 'disabled') + ' data-a="time" data-m="' + m + '">' + fmtTime(m) + '</button>';
        }).join('') + '</div>';
    } else h += '<p class="hint">دوس على يوم</p>';
    var ok = V.mode === 'range' ? (S.start && S.end) : (S.date && S.time != null);
    return h + nextBar(!!ok, 'كمّل', 1);
}
function field(id, label, type, ph, extra) {
    return '<label class="fld">' + label + '<input id="f_' + id + '" type="' + type + '" value="' + esc(S.f[id]) + '" placeholder="' + ph + '" ' + (extra || '') + ' data-a="inp" data-k="' + id + '">' + (S.err[id] ? '<em>' + S.err[id] + '</em>' : '') + '</label>';
}
function detailsView() {
    return '<h2>بياناتك</h2>' + field('name', 'الاسم', 'text', 'الاسم بالكامل', 'autocomplete="name"') +
        field('phone', 'رقم الموبايل (واتساب)', 'tel', '01xxxxxxxxx', 'inputmode="tel" dir="ltr" autocomplete="tel"') +
        field('email', 'الإيميل (اختياري)', 'email', 'name@example.com', 'dir="ltr" autocomplete="email"') +
        '<label class="fld">' + V.noteLabel + '<textarea rows="3" data-a="inp" data-k="notes" id="f_notes">' + esc(S.f.notes) + '</textarea></label>' +
        nextBar(true, 'راجع الحجز', 2);
}
function summaryHtml() {
    var it = item(), rows = [['الحجز', esc(V.name)], [V.itemLabel, esc(it.name)]];
    if (V.mode === 'range') { rows.push(['الدخول', fmtDate(S.start)], ['الخروج', fmtDate(S.end)], ['المدة', nightsTxt(nights())]); }
    else { rows.push(['اليوم', fmtDate(S.date)], ['المعاد', fmtTime(S.time)]); }
    if (V.options) rows.push([V.optionLabel, esc(V.options[S.opt])]);
    rows.push([V.qtyLabel, S.qty], ['الاسم', esc(S.f.name)], ['الموبايل', '<bdi>' + esc(S.f.phone) + '</bdi>']);
    var t = total();
    return '<dl class="dl">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '<div class="tot"><dt>' + (t ? 'الإجمالي' : 'تكلفة الحجز') + '</dt><dd>' + (t ? money(t) : 'مجاني') + '</dd></div></dl>';
}
function reviewView() {
    return '<h2>راجع حجزك</h2>' + summaryHtml() + '<p class="hint">الحجز بيتأكد بعد ما ' + V.kind + ' يراجعه ويبعتلك على واتساب.</p>' +
        '<div class="bar"><button class="ghost" data-a="go" data-s="3">رجوع</button><button class="primary" data-a="confirm">أكّد الحجز</button></div>';
}
function waText(b) {
    var l = ['حجز جديد من الموقع', V.name, 'رقم الحجز: ' + b.id.toUpperCase(), V.itemLabel + ': ' + b.itemName];
    if (b.start) l.push('من ' + fmtDate(b.start) + ' إلى ' + fmtDate(b.end)); else l.push(fmtDate(b.date) + ' الساعة ' + fmtTime(b.time));
    l.push(V.qtyLabel + ': ' + b.qty, 'الاسم: ' + b.name, 'الموبايل: ' + b.phone); if (b.total) l.push('الإجمالي: ' + money(b.total));
    if (b.notes) l.push('ملاحظات: ' + b.notes);
    return l.join('\n');
}
function doneView() {
    var b = S.done, wa = 'https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent(waText(b));
    return '<div class="ok"><div class="check">✓</div><h2>تم استلام حجزك</h2><p>رقم الحجز <b dir="ltr">' + b.id.toUpperCase() + '</b></p></div>' + summaryHtmlFor(b) +
        '<a class="primary wa" target="_blank" rel="noopener" href="' + wa + '">أكّد على واتساب</a>' +
        '<p class="hint">دوس الزرار عشان تبعت تفاصيل الحجز لـ' + V.kind + ' على واتساب وتتأكد بسرعة.</p>' +
        '<div class="mail ' + (S.mailState || '') + '">' + (S.mailMsg || '') + '</div>' +
        '<button class="ghost wide" data-a="again">حجز تاني</button>';
}
function summaryHtmlFor(b) {
    var rows = [[V.itemLabel, esc(b.itemName)]];
    if (b.start) rows.push(['الدخول', fmtDate(b.start)], ['الخروج', fmtDate(b.end)]); else rows.push(['اليوم', fmtDate(b.date)], ['المعاد', fmtTime(b.time)]);
    rows.push(['الاسم', esc(b.name)]);
    return '<dl class="dl">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '<div class="tot"><dt>الإجمالي</dt><dd>' + (b.total ? money(b.total) : 'مجاني') + '</dd></div></dl>';
}
function bookView() {
    if (S.done) return doneView();
    return stepsBar() + [null, itemsView, dateView, detailsView, reviewView][S.step]();
}
var STAT = { pending: 'في الانتظار', confirmed: 'مؤكد', rejected: 'مرفوض' };
function adminView() {
    var list = store.list.slice().sort(function (a, b) { return b.created - a.created; });
    var c = { pending: 0, confirmed: 0, rejected: 0 }; list.forEach(function (b) { c[b.status]++; });
    var h = '<h2>لوحة الإدارة</h2><p class="hint">نسخة تجريبية: الحجوزات هنا بتتخزن على المتصفح ده بس. في النسخة الحقيقية بتبقى بكلمة سر وعلى سيرفر.</p>' +
        '<div class="cnt"><div><b>' + c.pending + '</b><small>في الانتظار</small></div><div><b>' + c.confirmed + '</b><small>مؤكد</small></div><div><b>' + c.rejected + '</b><small>مرفوض</small></div></div>';
    h += list.map(function (b) {
        var when = b.start ? fmtDate(b.start) + ' ← ' + fmtDate(b.end) : fmtDate(b.date) + ' · ' + fmtTime(b.time);
        var gw = 'https://wa.me/2' + digits(b.phone).replace(/^\+?2?/, '') + '?text=' + encodeURIComponent(b.status === 'rejected' ? 'للأسف مقدرناش نأكد حجزك رقم ' + b.id.toUpperCase() + '. تحب نختار معاد تاني؟' : 'تم تأكيد حجزك رقم ' + b.id.toUpperCase() + ' في ' + V.name + ' (' + when + '). في انتظارك!');
        return '<article class="bk ' + b.status + '"><div class="bkh"><strong>' + esc(b.name) + '</strong><span class="st">' + STAT[b.status] + '</span></div>' +
            '<p>' + esc(b.itemName) + ' · ' + b.qty + ' · ' + (b.total ? money(b.total) : 'مجاني') + '</p><p class="when">' + when + '</p>' +
            '<p class="ph2"><bdi>' + esc(b.phone) + '</bdi>' + (b.demo ? ' <em>مثال</em>' : '') + (b.notes ? '<br>' + esc(b.notes) : '') + '</p>' +
            '<div class="acts">' + (b.status === 'pending' ? '<button class="primary sm" data-a="st" data-id="' + b.id + '" data-s="confirmed">تأكيد</button><button class="ghost sm" data-a="st" data-id="' + b.id + '" data-s="rejected">رفض</button>' : '<button class="ghost sm" data-a="st" data-id="' + b.id + '" data-s="pending">رجّعه للانتظار</button>') +
            (b.status !== 'pending' ? '<a class="ghost sm" target="_blank" rel="noopener" href="' + gw + '">رد للعميل على واتساب</a>' : '') + '</div></article>';
    }).join('');
    return h + '<button class="ghost wide" data-a="reset">رجّع بيانات المثال</button>';
}
function render() {
    var active = document.activeElement, id = active && active.id, pos = active && active.selectionStart;
    root.innerHTML = hero() + '<main class="wrap">' + tabs() + '<section>' + (S.view === 'admin' ? adminView() : bookView()) + '</section>' +
        '<footer class="foot">نسخة تجريبية لنظام الحجز · ' + esc(V.name) + ' · <bdi>' + V.phoneShown + '</bdi></footer></main>';
    if (id && document.getElementById(id) && /^f_/.test(id)) { var el = document.getElementById(id); el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
}

// ---- email notification (free FormSubmit service, from the browser) ----
function sendMail(b) {
    S.mailState = 'wait'; S.mailMsg = 'جاري إرسال إشعار الحجز لصاحب المكان...'; 
    var data = { _subject: 'حجز جديد: ' + V.name + ' (' + b.id.toUpperCase() + ')', _template: 'table', _captcha: 'false', 'المكان': V.name, 'رقم الحجز': b.id.toUpperCase(), 'الاسم': b.name, 'الموبايل': b.phone, 'الإيميل': b.email || '-', 'الخدمة': b.itemName,
        'الموعد': b.start ? fmtDate(b.start) + ' إلى ' + fmtDate(b.end) : fmtDate(b.date) + ' ' + fmtTime(b.time), 'العدد': b.qty, 'الإجمالي': b.total || 0, 'ملاحظات': b.notes || '-' };
    fetch('https://formsubmit.co/ajax/' + EMAIL_TO, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new URLSearchParams(data) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (String(j.success) === 'true') { S.mailState = 'good'; S.mailMsg = 'اتبعت إشعار بالحجز لصاحب المكان على الإيميل.'; } else { S.mailState = 'bad'; S.mailMsg = 'الإشعار بالإيميل لسه متفعّلش. الحجز اتسجل، كمّل بالواتساب.'; } render(); })
        .catch(function () { S.mailState = 'bad'; S.mailMsg = 'مقدرناش نبعت الإيميل دلوقتي. الحجز اتسجل، كمّل بالواتساب.'; render(); });
}

// ---- events ----
function validate() {
    var e = {}, p = digits(S.f.phone).replace(/[\s-]/g, '');
    if (S.f.name.trim().length < 3) e.name = 'اكتب اسمك';
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(p)) e.phone = 'رقم موبايل مصري صحيح (مثال 01012345678)';
    if (S.f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S.f.email.trim())) e.email = 'الإيميل مش مظبوط';
    S.err = e; return !Object.keys(e).length;
}
root.addEventListener('input', function (ev) { var t = ev.target; if (t.dataset.a === 'inp') { S.f[t.dataset.k] = t.value; } });
root.addEventListener('change', function (ev) { var t = ev.target; if (t.dataset.a === 'opt') { S.opt = +t.value; } });
root.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-a]'); if (!t || t.disabled) return; var a = t.dataset.a, it;
    if (a === 'inp' || a === 'opt') return;
    if (a === 'view') { S.view = t.dataset.v; }
    else if (a === 'item') { if (S.item !== t.dataset.id) { S.item = t.dataset.id; S.start = S.end = S.date = null; S.time = null; } }
    else if (a === 'qty') { S.qty = Math.max(1, Math.min(V.qtyMax, S.qty + (+t.dataset.d))); }
    else if (a === 'mon') { S.month = new Date(S.month.getFullYear(), S.month.getMonth() + (+t.dataset.d), 1); }
    else if (a === 'day') {
        var ds = t.dataset.d; it = item();
        if (V.mode === 'range') {
            if (!S.start || S.end || ds <= S.start) { S.start = ds; S.end = null; }
            else if (rangeValid(it, S.start, ds)) { S.end = ds; }
        } else { S.date = ds; S.time = null; }
    }
    else if (a === 'time') { S.time = +t.dataset.m; }
    else if (a === 'go') { S.step = +t.dataset.s; S.err = {}; }
    else if (a === 'next') { if (S.step === 3) { if (!validate()) { render(); return; } } S.step = Math.min(4, S.step + 1); window.scrollTo(0, 0); }
    else if (a === 'confirm') {
        it = item();
        var b = { id: 'h' + Date.now().toString(36).slice(-5), item: it.id, itemName: it.name, name: S.f.name.trim(), phone: digits(S.f.phone).replace(/[\s-]/g, ''), email: S.f.email.trim(), notes: S.f.notes.trim(), qty: S.qty, total: total(), status: 'pending', created: Date.now() };
        if (V.options) b.notes = (V.optionLabel + ': ' + V.options[S.opt] + (b.notes ? ' | ' + b.notes : ''));
        if (V.mode === 'range') { b.start = S.start; b.end = S.end; } else { b.date = S.date; b.time = S.time; }
        if (!(V.mode === 'range' ? rangeValid(it, b.start, b.end) : !slotTaken(it, b.date, b.time))) { S.step = 2; S.start = S.end = S.date = null; S.time = null; render(); return; }
        store.list.unshift(b); store.list = store.list.slice(0, 40); save(); S.done = b; window.scrollTo(0, 0); render(); sendMail(b); return;
    }
    else if (a === 'again') { S.done = null; S.step = 1; S.item = null; S.start = S.end = S.date = null; S.time = null; S.mailMsg = ''; S.mailState = ''; }
    else if (a === 'st') { store.list.forEach(function (b) { if (b.id === t.dataset.id) b.status = t.dataset.s; }); save(); }
    else if (a === 'reset') { store = { list: seeds() }; save(); }
    render();
});
render();
})();
