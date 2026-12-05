(function () {
'use strict';
var V = VERTICALS.filter(function (x) { return x.key === document.body.dataset.v; })[0];
var root = document.getElementById('app');
Object.keys(V.theme).forEach(function (k) { document.documentElement.style.setProperty(k, V.theme[k]); });
document.documentElement.dataset.v = V.key;
document.title = V.name + ' | احجز أونلاين';
var KEY = 'bk2.' + V.key;
var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var DOW = ['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'];
var DAYFULL = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var DOWSHORT = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var P = {
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 3v3M16 3v3"/>',
 user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.8c-1-.4-1.8-1.2-2.2-2.2l.8-.8-1-2z"/>',
 back: '<path d="M9 5l7 7-7 7"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
 tooth: '<path d="M7.5 3.5c-2.5 0-4 2-4 4.7 0 3.6 1.8 4.8 2.2 7.6.3 2.2.9 5.2 2.4 5.2 1.4 0 1.5-4 2-5.6.5 1.6.6 5.600 2 5.600 1.500 0 2.100-3 2.400-5.200.4-2.800 2.200-4 2.200-7.600 0-2.700-1.500-4.700-4-4.700-1.600 0-2.200.9-2.600.9s-1-.9-2.600-.9z"/>',
 sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900z"/><path d="M19 16l.7 1.800L21.500 18.500l-1.800.7L19 21l-.7-1.800-1.800-.7 1.800-.7z"/>',
 drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>', scissors: '<circle cx="6" cy="6.500" r="2.800"/><circle cx="6" cy="17.500" r="2.800"/><path d="M8.300 8.200L20 17M8.300 15.800L20 7"/>',
 dumbbell: '<path d="M6 7v10M3 9.500v5M18 7v10M21 9.500v5M6 12h12"/>', flame: '<path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3.200 2-4.200 0 2 1 3 2 3 0-3 1-5 1-7.800z"/>',
 lotus: '<path d="M12 4c2 2.500 3 5 3 8s-1 5.500-3 8c-2-2.500-3-5-3-8s1-5.500 3-8zM4 10c3 0 5.500 1.500 7 4M20 10c-3 0-5.500 1.500-7 4"/>', ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2.500"/>',
 note: '<path d="M5 4h14v16H5z"/><path d="M8.500 9h7M8.500 13h7M8.500 17h4"/>', cal2: '<path d="M12 3v3M5 7h14M7 4h10a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M12 11v6M9 14h6"/>'
};
function ic(n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
var TODAY = new Date(); TODAY = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function money(n) { return n.toLocaleString('en-US') + ' ج.م'; }
function fmtDate(s) { var d = parse(s); return DAYFULL[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
function fmtTime(m) { var h = Math.floor(m / 60) % 24, mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + ':' + pad(mm) + ' ' + (h >= 12 ? 'م' : 'ص'); }
function digits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }); }
function nightsTxt(n) { return n === 1 ? 'ليلة واحدة' : n === 2 ? 'ليلتين' : n <= 10 ? n + ' ليالي' : n + ' ليلة'; }

// storage: this browser only
function load() { try { var r = JSON.parse(localStorage.getItem(KEY)); if (r && r.list) return r; } catch (e) {} return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
function seeds() {
    var names = ['أحمد حسن', 'منى عادل', 'كريم سعيد', 'سارة محمد'];
    return [0, 1, 2, 3].map(function (i) {
        var it = V.items[i % V.items.length], d = addDays(TODAY, i + 1);
        var b = { id: 'demo' + i, demo: true, item: it.id, itemName: it.name, name: names[i], phone: '01' + (i % 3) + '00000' + (100 + i), qty: V.qtyDefault, status: i === 0 ? 'confirmed' : 'pending', created: Date.now() - i * 5400e3 };
        if (V.mode === 'range') { b.start = iso(d); b.end = iso(addDays(d, 2)); b.total = it.price * 2; }
        else { if ((V.closedDays || []).indexOf(d.getDay()) > -1) d = addDays(d, 1); b.date = iso(d); b.time = (V.open + 1 + i) * 60 + (V.step === 90 ? 0 : 0); b.total = it.price; }
        return b;
    });
}
var store = load() || { list: seeds() };

// availability (demo pattern + bookings made here)
function weekendMul(ds) { var g = parse(ds).getDay(); return (V.weekendUp && (g === 4 || g === 5)) ? V.weekendUp : 1; }
function nightPrice(it, ds) { return Math.round(it.price * weekendMul(ds) / 50) * 50; }
function nightTaken(it, ds) {
    var d = parse(ds), wk = Math.floor((d - new Date(2026, 0, 1)) / 864e5 / 3);
    if (hash(it.id + wk) % 100 < 27) return true;
    return store.list.some(function (b) { return b.status !== 'rejected' && b.item === it.id && b.start && ds >= b.start && ds < b.end; });
}
function times() { var a = []; for (var m = V.open * 60; m + V.step <= V.close * 60; m += V.step) a.push(m); return a; }
function slotTaken(it, ds, m) {
    if (hash(it.id + ds + m) % 100 < 36) return true;
    return store.list.some(function (b) { return b.status !== 'rejected' && b.item === it.id && b.date === ds && b.time === m; });
}
function dayClosed(ds) { var d = parse(ds); return d < TODAY || (V.closedDays || []).indexOf(d.getDay()) > -1; }
function freeSlots(it, ds) {
    if (dayClosed(ds)) return [];
    var now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
    return times().filter(function (m) { return !slotTaken(it, ds, m) && !(ds === iso(TODAY) && m <= nowM + 30); });
}
function rangeValid(it, a, b) { for (var d = parse(a); iso(d) < b; d = addDays(d, 1)) { if (nightTaken(it, iso(d)) || d < TODAY) return false; } return true; }
function slotExtra(m) { return (V.peakFrom && m >= V.peakFrom * 60) ? V.peakExtra : 0; }

var S = { view: 'book', step: 1, item: null, opt: 0, qty: V.qtyDefault, start: null, end: null, date: null, time: null, month: new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), f: { name: '', phone: '', email: '', notes: '' }, err: {}, done: null, filter: 'all', anim: true, shown: 0 };
function item() { return V.items.filter(function (i) { return i.id === S.item; })[0]; }
function nights() { return S.start && S.end ? Math.round((parse(S.end) - parse(S.start)) / 864e5) : 0; }
function total() {
    var it = item(); if (!it) return 0;
    if (V.mode === 'range') { var t = 0; for (var d = parse(S.start || iso(TODAY)); S.start && S.end && iso(d) < S.end; d = addDays(d, 1)) t += nightPrice(it, iso(d)); return t; }
    return it.price + (S.time != null ? slotExtra(S.time) : 0);
}

// ---------- views ----------
function topbar() {
    return '<header class="top" id="top"><a class="tb" href="index.html" aria-label="كل الأمثلة">' + ic('back') + '</a><span class="tn">' + esc(V.name) + '</span>' +
        '<a class="tb" target="_blank" rel="noopener" href="https://wa.me/' + V.whatsapp + '" aria-label="واتساب">' + ic('wa') + '</a></header>';
}
function hero() {
    return '<section class="hero"><div class="himg" style="background-image:url(\'' + V.hero + '\')"></div><div class="hshade"></div><div class="hin">' +
        '<span class="kind">' + esc(V.kind) + '</span><h1>' + esc(V.name) + '</h1><p class="tag">' + esc(V.tagline) + '</p>' +
        '<div class="meta"><span class="chip rate">' + ic('star') + '<b>' + V.rating + '</b><i>(' + V.reviews + ')</i></span><span class="chip">' + ic('pin') + esc(V.city) + '</span><span class="chip">' + ic('clock') + esc(V.hours) + '</span></div></div></section>';
}
function tabs() {
    var p = store.list.filter(function (b) { return b.status === 'pending'; }).length;
    return '<nav class="seg" role="tablist"><button role="tab" data-a="view" data-v="book" class="' + (S.view === 'book' ? 'on' : '') + '">احجز</button><button role="tab" data-a="view" data-v="admin" class="' + (S.view === 'admin' ? 'on' : '') + '">لوحة الإدارة' + (p ? '<b>' + p + '</b>' : '') + '</button></nav>';
}
var STEPN = [null, 'اختيار ' + '', '', 'بياناتك', 'مراجعة وتأكيد'];
function progress() {
    var names = [null, V.itemLabel, V.mode === 'range' ? 'التاريخ' : 'اليوم والمعاد', 'بياناتك', 'مراجعة وتأكيد'];
    return '<div class="prog"><div class="pl"><span class="pn">الخطوة ' + S.step + ' من 4</span><b>' + names[S.step] + '</b></div><div class="pb"><i style="width:' + (S.step * 25) + '%"></i></div></div>';
}
function trust() { return '<div class="trust">' + ic('shield') + '<span>تأكيد سريع على واتساب · الدفع في المكان · بياناتك محفوظة</span></div>'; }

function stepper() {
    return '<div class="row-fld"><div class="rl">' + ic('user') + '<span>' + V.qtyLabel + '</span></div><div class="qty"><button aria-label="أقل" data-a="qty" data-d="-1" ' + (S.qty <= 1 ? 'disabled' : '') + '>' + ic('minus') + '</button><b>' + S.qty + '</b><button aria-label="أكتر" data-a="qty" data-d="1" ' + (S.qty >= V.qtyMax ? 'disabled' : '') + '>' + ic('plus') + '</button></div></div>';
}
function staff() {
    if (!V.options) return '';
    return '<h3 class="sh">' + V.optionLabel + '</h3><div class="staff">' + V.options.map(function (o, i) {
        var init = i === 0 ? '★' : o.replace(/^(د\.|كابتن)\s*/, '').charAt(0);
        return '<button class="st ' + (S.opt === i ? 'on' : '') + '" data-a="opt" data-i="' + i + '"><span class="av av' + (i % 4) + '">' + init + '</span><em>' + esc(o.replace('أي ', 'أي ')) + '</em></button>';
    }).join('') + '</div>';
}
function itemCard(it) {
    var on = S.item === it.id;
    var price = it.price ? '<b class="pv">' + money(it.price) + '</b><small>' + esc(it.unit || '') + '</small>' : '<b class="pv free">مجاني</b><small>' + esc(it.unit || '') + '</small>';
    var tags = '<div class="tags">' + it.tags.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</div>';
    if (V.photo) return '<button class="pcard ' + (on ? 'on' : '') + '" data-a="item" data-id="' + it.id + '"><div class="pimg" style="background-image:url(\'' + it.img + '\')">' + (on ? '<span class="tick">' + ic('check') + '</span>' : '') + (it.sub ? '<span class="pill">' + esc(it.sub) + '</span>' : '') + '</div>' +
        '<div class="pbody"><div class="pt"><strong>' + esc(it.name) + '</strong><div class="pp">' + price + '</div></div><p>' + esc(it.blurb) + '</p>' + tags + '</div></button>';
    var lvl = it.lvl ? '<span class="lvl" title="الشدة">' + [1, 2, 3].map(function (n) { return '<i class="' + (n <= it.lvl ? 'f' : '') + '"></i>'; }).join('') + '</span>' : '';
    return '<button class="srow ' + (on ? 'on' : '') + '" data-a="item" data-id="' + it.id + '"><span class="sic">' + ic(it.ic) + '</span><span class="sm"><strong>' + esc(it.name) + (it.hot ? '<em class="hot">' + it.hot + '</em>' : '') + '</strong><small>' + esc(it.blurb) + '</small>' + tags.replace('class="tags"', 'class="tags sm"') + lvl + '</span><span class="sp">' + price + '</span><span class="radio">' + (on ? ic('check') : '') + '</span></button>';
}
function itemsView() {
    return '<h2 class="h2">' + V.itemsTitle + '</h2><div class="' + (V.photo ? 'pcards' : 'srows') + '">' + V.items.map(itemCard).join('') + '</div>' + (S.item ? staff() + stepper() : '') + trust();
}
function monthCal() {
    var m = S.month, y = m.getFullYear(), mo = m.getMonth(), len = new Date(y, mo + 1, 0).getDate(), off = (new Date(y, mo, 1).getDay() + 1) % 7, it = item(), cells = '';
    for (var i = 0; i < off; i++) cells += '<span class="c e"></span>';
    for (var d = 1; d <= len; d++) {
        var ds = iso(new Date(y, mo, d)), cls = 'c', dis = false, sub = '', past = parse(ds) < TODAY, taken = !past && nightTaken(it, ds);
        if (past) { dis = true; cls += ' past'; }
        else if (taken) {
            cls += ' full'; sub = 'محجوز';
            if (S.start && !S.end && ds > S.start && rangeValid(it, S.start, ds)) { dis = false; cls += ' coout'; } else dis = true;
        } else {
            if (S.start && !S.end && ds > S.start && !rangeValid(it, S.start, ds)) { dis = true; cls += ' blocked'; sub = ''; }
            else sub = Math.round(nightPrice(it, ds) / 10) / 100 + 'k';
        }
        if (S.start && S.end && ds > S.start && ds < S.end) cls += ' in';
        if (ds === S.start) cls += ' edge st' + (S.end ? ' hasr' : '');
        if (ds === S.end) cls += ' edge en';
        if (ds === iso(TODAY)) cls += ' today';
        cells += '<button class="' + cls + '" ' + (dis ? 'disabled' : '') + ' data-a="day" data-d="' + ds + '"><span>' + d + '</span><small>' + sub + '</small></button>';
    }
    var canPrev = new Date(y, mo, 1) > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    return '<div class="cal"><div class="calh"><button class="rb" data-a="mon" data-d="-1" ' + (canPrev ? '' : 'disabled') + ' aria-label="الشهر السابق">' + ic('back') + '</button><strong>' + MONTHS[mo] + ' ' + y + '</strong><button class="rb fl" data-a="mon" data-d="1" aria-label="الشهر التالي">' + ic('back') + '</button></div>' +
        '<div class="dow">' + DOW.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="grid">' + cells + '</div>' +
        '<div class="legend"><span><i class="lg ok"></i>متاح (سعر الليلة بالألف)</span><span><i class="lg no"></i>محجوز</span></div></div>';
}
function dateStrip() {
    var it = item(), out = '';
    for (var i = 0; i < 28; i++) {
        var d = addDays(TODAY, i), ds = iso(d), n = freeSlots(it, ds).length, closed = dayClosed(ds), cls = 'dp';
        if (closed) cls += ' off'; else if (!n) cls += ' off'; if (S.date === ds) cls += ' on';
        out += '<button class="' + cls + '" ' + (closed || !n ? 'disabled' : '') + ' data-a="day" data-d="' + ds + '"><small>' + (i === 0 ? 'النهارده' : i === 1 ? 'بكرة' : DOWSHORT[d.getDay()]) + '</small><b>' + d.getDate() + '</b><em>' + MONTHS[d.getMonth()] + '</em><u class="' + (closed ? 'x' : !n ? 'x' : n < 4 ? 'lo' : 'hi') + '"></u></button>';
    }
    return '<div class="strip" id="strip">' + out + '</div><div class="legend ctr"><span><i class="dot hi"></i>متاح</span><span><i class="dot lo"></i>أماكن قليلة</span><span><i class="dot x"></i>كامل أو إجازة</span></div>';
}
function slotsView() {
    var it = item(), fs = freeSlots(it, S.date), all = times();
    var groups = [['صباحا', 0, 12], ['بعد الظهر', 12, 17], ['المساء', 17, 24]];
    return groups.map(function (g) {
        var ts = all.filter(function (m) { return m >= g[1] * 60 && m < g[2] * 60; }); if (!ts.length) return '';
        return '<div class="grp"><h4>' + g[0] + '<small>' + ts.filter(function (m) { return fs.indexOf(m) > -1; }).length + ' متاح</small></h4><div class="slots">' + ts.map(function (m) {
            var free = fs.indexOf(m) > -1, ex = slotExtra(m);
            return '<button class="slot ' + (S.time === m ? 'on' : '') + '" ' + (free ? '' : 'disabled') + ' data-a="time" data-m="' + m + '"><b>' + fmtTime(m) + '</b>' + (ex && free ? '<small>ذروة +' + ex + '</small>' : '') + '</button>';
        }).join('') + '</div></div>';
    }).join('');
}
function dateView() {
    var it = item(), h = '<h2 class="h2">' + (V.mode === 'range' ? 'اختار تاريخ الدخول والخروج' : 'اختار اليوم والمعاد') + '</h2><div class="pickd">' + esc(it.name) + '</div>';
    if (V.mode === 'range') {
        h += monthCal();
        h += (S.start && S.end) ? '<div class="range"><div><small>الدخول</small><b>' + fmtDate(S.start) + '</b></div><span class="arr">' + ic('back') + '</span><div><small>الخروج</small><b>' + fmtDate(S.end) + '</b></div><div class="nn">' + nightsTxt(nights()) + '</div></div>' : '<p class="hint">' + (S.start ? 'اختار يوم الخروج' : 'اختار يوم الدخول') + '</p>';
    } else {
        h += dateStrip();
        h += S.date ? '<h3 class="sh">' + fmtDate(S.date) + '</h3>' + slotsView() : '<p class="hint">اختار يوم عشان تشوف المواعيد المتاحة</p>';
    }
    return h;
}
function field(id, label, type, ph, extra, icon) {
    return '<label class="fld ' + (S.err[id] ? 'bad' : '') + '"><span class="fl">' + label + '</span><span class="inp">' + ic(icon) + '<input id="f_' + id + '" type="' + type + '" value="' + esc(S.f[id]) + '" placeholder="' + ph + '" ' + (extra || '') + ' data-a="inp" data-k="' + id + '"></span>' + (S.err[id] ? '<em>' + S.err[id] + '</em>' : '') + '</label>';
}
function detailsView() {
    return '<h2 class="h2">بياناتك</h2><p class="pickd">بنستخدمهم بس عشان نأكد حجزك</p>' + field('name', 'الاسم', 'text', 'الاسم بالكامل', 'autocomplete="name"', 'user') +
        field('phone', 'رقم الموبايل (واتساب)', 'tel', '01xxxxxxxxx', 'inputmode="tel" dir="ltr" autocomplete="tel"', 'phone') +
        field('email', 'الإيميل (اختياري)', 'email', 'name@example.com', 'dir="ltr" autocomplete="email"', 'mail') +
        '<label class="fld"><span class="fl">' + V.noteLabel + '</span><span class="inp ta">' + ic('note') + '<textarea rows="3" data-a="inp" data-k="notes" id="f_notes" placeholder="اكتب هنا">' + esc(S.f.notes) + '</textarea></span></label>' + trust();
}
function rowsHtml(rows) { return rows.map(function (r) { return '<div class="kv"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join(''); }
function ticketRows(b) {
    var rows = [[V.itemLabel, esc(b.itemName)]];
    if (b.start) rows.push(['الدخول', fmtDate(b.start)], ['الخروج', fmtDate(b.end)], ['المدة', nightsTxt(Math.round((parse(b.end) - parse(b.start)) / 864e5))]);
    else rows.push(['اليوم', fmtDate(b.date)], ['المعاد', fmtTime(b.time)]);
    rows.push([V.qtyLabel, b.qty]);
    if (b.opt) rows.push([V.optionLabel, esc(b.opt)]);
    rows.push(['الاسم', esc(b.name)], ['الموبايل', '<bdi>' + esc(b.phone) + '</bdi>']);
    return rows;
}
function reviewView() {
    var it = item(), b = { itemName: it.name, start: S.start, end: S.end, date: S.date, time: S.time, qty: S.qty, name: S.f.name, phone: S.f.phone, opt: V.options ? V.options[S.opt] : null };
    var t = total(), brk = '';
    if (V.mode === 'range') brk = '<div class="kv"><dt>' + nightsTxt(nights()) + '</dt><dd>' + money(t) + '</dd></div>';
    else { brk = '<div class="kv"><dt>' + esc(it.name) + '</dt><dd>' + (it.price ? money(it.price) : 'مجاني') + '</dd></div>'; if (slotExtra(S.time)) brk += '<div class="kv"><dt>رسوم وقت الذروة</dt><dd>+' + money(V.peakExtra) + '</dd></div>'; }
    return '<h2 class="h2">راجع حجزك</h2><div class="ticket">' + (it.img ? '<div class="timg" style="background-image:url(\'' + it.img + '\')"></div>' : '') +
        '<dl class="tk">' + rowsHtml(ticketRows(b)) + '</dl><div class="perf"></div><dl class="tk">' + brk + '<div class="kv tot"><dt>' + (t ? 'الإجمالي' : 'تكلفة الحجز') + '</dt><dd>' + (t ? money(t) : 'مجاني') + '</dd></div></dl></div>' +
        '<p class="hint">الحجز بيتأكد بعد ما ' + V.kind + ' يراجعه ويبعتلك على واتساب. الدفع في المكان.</p>';
}
function waText(b) {
    var l = ['حجز جديد من الموقع · ' + V.name, 'رقم الحجز: ' + b.id.toUpperCase(), V.itemLabel + ': ' + b.itemName];
    l.push(b.start ? 'من ' + fmtDate(b.start) + ' إلى ' + fmtDate(b.end) : fmtDate(b.date) + ' الساعة ' + fmtTime(b.time));
    l.push(V.qtyLabel + ': ' + b.qty); if (b.opt) l.push(V.optionLabel + ': ' + b.opt);
    l.push('الاسم: ' + b.name, 'الموبايل: ' + b.phone); if (b.total) l.push('الإجمالي: ' + money(b.total)); if (b.notes) l.push('ملاحظات: ' + b.notes);
    return l.join('\n');
}
function icsLink(b) {
    function dt(ds, m) { var d = parse(ds); return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + (m == null ? '' : 'T' + pad(Math.floor(m / 60) % 24) + pad(m % 60) + '00'); }
    var s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//booking-demo//AR', 'BEGIN:VEVENT', 'UID:' + b.id + '@demo', 'DTSTAMP:' + dt(iso(TODAY)) + 'T000000', 'SUMMARY:' + V.name + ' - ' + b.itemName];
    if (b.start) { s.push('DTSTART;VALUE=DATE:' + dt(b.start), 'DTEND;VALUE=DATE:' + dt(b.end)); } else { s.push('DTSTART:' + dt(b.date, b.time), 'DTEND:' + dt(b.date, b.time + V.step)); }
    s.push('END:VEVENT', 'END:VCALENDAR');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(s.join('\r\n'));
}
function doneView() {
    var b = S.done, wa = 'https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent(waText(b)), t = b.total;
    return '<div class="okh"><svg class="okc" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg><h2>تم استلام حجزك</h2><p>هنأكد معاك على واتساب في أقرب وقت</p></div>' +
        '<div class="ticket"><div class="tref"><small>رقم الحجز</small><b dir="ltr">' + b.id.toUpperCase() + '</b></div><div class="perf"></div><dl class="tk">' + rowsHtml(ticketRows(b)) + '<div class="kv tot"><dt>الإجمالي</dt><dd>' + (t ? money(t) : 'مجاني') + '</dd></div></dl></div>' +
        '<a class="btn wa primary" target="_blank" rel="noopener" href="' + wa + '">' + ic('wa') + 'أكّد على واتساب</a>' +
        '<div class="two"><a class="btn ghost" download="booking-' + b.id + '.ics" href="' + icsLink(b) + '">' + ic('cal2') + 'ضيفه للتقويم</a><button class="btn ghost" data-a="again">' + ic('plus') + 'حجز تاني</button></div>' +
        '<div class="mail ' + (S.mailState || '') + '">' + (S.mailMsg ? ic('mail') + '<span>' + S.mailMsg + '</span>' : '') + '</div>';
}
var STAT = { pending: 'في الانتظار', confirmed: 'مؤكد', rejected: 'مرفوض' };
function adminView() {
    var all = store.list.slice().sort(function (a, b) { return b.created - a.created; }), c = { pending: 0, confirmed: 0, rejected: 0 }, rev = 0;
    all.forEach(function (b) { c[b.status]++; if (b.status === 'confirmed') rev += b.total || 0; });
    var list = all.filter(function (b) { return S.filter === 'all' || b.status === S.filter; });
    var h = '<h2 class="h2">لوحة الإدارة</h2><p class="pickd">نسخة تجريبية: الحجوزات بتتخزن على المتصفح ده بس. في النسخة الحقيقية بكلمة سر وسيرفر.</p>' +
        '<div class="kpis"><div class="kpi p"><b>' + c.pending + '</b><small>في الانتظار</small></div><div class="kpi c"><b>' + c.confirmed + '</b><small>مؤكد</small></div><div class="kpi"><b>' + money(rev) + '</b><small>إيراد مؤكد</small></div></div>' +
        '<div class="chips">' + [['all', 'الكل'], ['pending', 'في الانتظار'], ['confirmed', 'مؤكد'], ['rejected', 'مرفوض']].map(function (x) { return '<button class="fc ' + (S.filter === x[0] ? 'on' : '') + '" data-a="filter" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    h += list.length ? list.map(function (b) {
        var when = b.start ? fmtDate(b.start) + ' ← ' + fmtDate(b.end) : fmtDate(b.date) + ' · ' + fmtTime(b.time);
        var gw = 'https://wa.me/2' + digits(b.phone).replace(/^\+?2?/, '') + '?text=' + encodeURIComponent(b.status === 'rejected' ? 'للأسف مقدرناش نأكد حجزك رقم ' + b.id.toUpperCase() + '. تحب نختار معاد تاني؟' : 'تم تأكيد حجزك رقم ' + b.id.toUpperCase() + ' في ' + V.name + ' (' + when + '). في انتظارك!');
        return '<article class="bk ' + b.status + '"><div class="bkh"><span class="avs">' + esc(b.name.charAt(0)) + '</span><div class="bkn"><strong>' + esc(b.name) + (b.demo ? '<em>مثال</em>' : '') + '</strong><small><bdi>' + esc(b.phone) + '</bdi></small></div><span class="stt">' + STAT[b.status] + '</span></div>' +
            '<div class="bkb"><span>' + ic('cal') + when + '</span><span>' + ic('note') + esc(b.itemName) + ' · ' + b.qty + '</span><span class="bp">' + (b.total ? money(b.total) : 'مجاني') + '</span></div>' + (b.notes ? '<p class="bn">' + esc(b.notes) + '</p>' : '') +
            '<div class="acts">' + (b.status === 'pending' ? '<button class="btn primary sm" data-a="st" data-id="' + b.id + '" data-s="confirmed">تأكيد</button><button class="btn ghost sm" data-a="st" data-id="' + b.id + '" data-s="rejected">رفض</button>' : '<button class="btn ghost sm" data-a="st" data-id="' + b.id + '" data-s="pending">رجّعه للانتظار</button><a class="btn wab sm" target="_blank" rel="noopener" href="' + gw + '">' + ic('wa') + 'رد على واتساب</a>') + '</div></article>';
    }).join('') : '<p class="hint">مفيش حجوزات هنا</p>';
    return h + '<button class="btn ghost wide" data-a="reset">رجّع بيانات المثال</button>';
}
function dock() {
    if (S.view !== 'book' || S.done) return '';
    var it = item(), t = total(), sub = '', ok = false, label = 'كمّل';
    if (S.step === 1) { ok = !!it; sub = it ? esc(it.name) : 'اختار ' + V.itemLabel; t = it ? (V.mode === 'range' ? it.price : it.price) : 0; }
    if (S.step === 2) { ok = V.mode === 'range' ? !!(S.start && S.end) : !!(S.date && S.time != null); sub = V.mode === 'range' ? (S.end ? nightsTxt(nights()) : 'اختار التواريخ') : (S.time != null ? fmtDate(S.date) + ' · ' + fmtTime(S.time) : 'اختار اليوم والمعاد'); }
    if (S.step === 3) { ok = true; sub = 'آخر خطوة قبل المراجعة'; label = 'راجع الحجز'; }
    if (S.step === 4) { ok = true; sub = 'الدفع في المكان'; label = 'أكّد الحجز'; }
    var priceTxt = S.step === 1 ? (it ? (it.price ? 'من ' + money(it.price) : 'مجاني') : '') : (t ? money(t) : (it ? 'مجاني' : ''));
    return '<div class="dock"><div class="dk">' + (S.step > 1 ? '<button class="dback" data-a="go" data-s="' + (S.step - 1) + '" aria-label="رجوع">' + ic('back') + '</button>' : '') + '<div class="dsum"><b class="num" data-to="' + (t || 0) + '">' + priceTxt + '</b><small>' + sub + '</small></div><button class="btn primary" ' + (ok ? '' : 'disabled') + ' data-a="' + (S.step === 4 ? 'confirm' : 'next') + '">' + label + '</button></div></div>';
}
function render(keepScroll) {
    var a = document.activeElement, id = a && a.id, pos = a && a.selectionStart, strip = document.getElementById('strip'), sx = strip ? strip.scrollLeft : null;
    var body;
    if (S.view === 'admin') body = adminView(); else body = S.done ? doneView() : progress() + '<div class="stepbody ' + (S.anim ? 'enter' : '') + '">' + [null, itemsView, dateView, detailsView, reviewView][S.step]() + '</div>';
    root.innerHTML = topbar() + hero() + '<main class="sheet">' + tabs() + body + '<footer class="foot">صفحة تجريبية لنظام الحجز · الصور والأسماء والتقييمات والأرقام كلها أمثلة · <bdi>' + V.phone + '</bdi></footer></main>' + dock();
    S.anim = false;
    var s2 = document.getElementById('strip'); if (s2) { if (sx != null) s2.scrollLeft = sx; else { var on = s2.querySelector('.on'); if (on) s2.scrollLeft = on.offsetLeft - 20; } }
    if (id && /^f_/.test(id) && document.getElementById(id)) { var el = document.getElementById(id); el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
    var n = root.querySelector('.dock .num'); if (n) { var to = +n.dataset.to, from = S.shown; if (from !== to && to > 0 && S.step > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) { var t0 = performance.now(), txt = n.textContent; (function f(t) { var k = Math.min(1, (t - t0) / 350), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); n.textContent = money(v); if (k < 1) requestAnimationFrame(f); else n.textContent = txt; })(t0); } S.shown = to; }
    onScroll();
}
function onScroll() { var t = document.getElementById('top'); if (t) t.classList.toggle('solid', window.scrollY > 150); }
window.addEventListener('scroll', onScroll, { passive: true });

function sendMail(b) {
    S.mailState = 'wait'; S.mailMsg = 'جاري إرسال إشعار الحجز لصاحب المكان...';
    var data = { _subject: 'حجز جديد: ' + V.name + ' (' + b.id.toUpperCase() + ')', _template: 'table', _captcha: 'false', 'المكان': V.name, 'رقم الحجز': b.id.toUpperCase(), 'الاسم': b.name, 'الموبايل': b.phone, 'الإيميل': b.email || '-', 'الخدمة': b.itemName,
        'الموعد': b.start ? fmtDate(b.start) + ' إلى ' + fmtDate(b.end) : fmtDate(b.date) + ' ' + fmtTime(b.time), 'العدد': b.qty, 'الإجمالي': b.total || 0, 'ملاحظات': b.notes || '-' };
    fetch('https://formsubmit.co/ajax/' + EMAIL_TO, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new URLSearchParams(data) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (String(j.success) === 'true') { S.mailState = 'good'; S.mailMsg = 'اتبعت إشعار بالحجز لصاحب المكان على الإيميل.'; } else { S.mailState = 'bad'; S.mailMsg = 'الإشعار بالإيميل لسه متفعّلش. الحجز اتسجل، كمّل بالواتساب.'; } render(); })
        .catch(function () { S.mailState = 'bad'; S.mailMsg = 'مقدرناش نبعت الإيميل دلوقتي. الحجز اتسجل، كمّل بالواتساب.'; render(); });
}
function validate() {
    var e = {}, p = digits(S.f.phone).replace(/[\s-]/g, '');
    if (S.f.name.trim().length < 3) e.name = 'اكتب اسمك';
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(p)) e.phone = 'رقم موبايل مصري صحيح (مثال 01012345678)';
    if (S.f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S.f.email.trim())) e.email = 'الإيميل مش مظبوط';
    S.err = e; return !Object.keys(e).length;
}
root.addEventListener('input', function (ev) { var t = ev.target; if (t.dataset.a === 'inp') S.f[t.dataset.k] = t.value; });
root.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-a]'); if (!t || t.disabled) return; var a = t.dataset.a, it;
    if (a === 'inp') return;
    if (a === 'view') { S.view = t.dataset.v; S.anim = true; }
    else if (a === 'item') { if (S.item !== t.dataset.id) { S.item = t.dataset.id; S.start = S.end = S.date = null; S.time = null; } }
    else if (a === 'opt') { S.opt = +t.dataset.i; }
    else if (a === 'qty') { S.qty = Math.max(1, Math.min(V.qtyMax, S.qty + (+t.dataset.d))); }
    else if (a === 'mon') { S.month = new Date(S.month.getFullYear(), S.month.getMonth() + (+t.dataset.d), 1); }
    else if (a === 'day') {
        var ds = t.dataset.d; it = item();
        if (V.mode === 'range') { if (!S.start || S.end || ds <= S.start) { S.start = ds; S.end = null; } else if (rangeValid(it, S.start, ds)) S.end = ds; }
        else { S.date = ds; S.time = null; }
    }
    else if (a === 'time') S.time = +t.dataset.m;
    else if (a === 'filter') S.filter = t.dataset.f;
    else if (a === 'go') { S.step = +t.dataset.s; S.err = {}; S.anim = true; window.scrollTo({ top: 0 }); }
    else if (a === 'next') { if (S.step === 3 && !validate()) { render(); return; } S.step = Math.min(4, S.step + 1); S.anim = true; window.scrollTo({ top: 0 }); }
    else if (a === 'confirm') {
        it = item();
        var b = { id: 'h' + Date.now().toString(36).slice(-5), item: it.id, itemName: it.name, name: S.f.name.trim(), phone: digits(S.f.phone).replace(/[\s-]/g, ''), email: S.f.email.trim(), notes: S.f.notes.trim(), qty: S.qty, total: total(), status: 'pending', created: Date.now() };
        if (V.options) { b.opt = V.options[S.opt]; b.notes = (V.optionLabel + ': ' + b.opt + (b.notes ? ' | ' + b.notes : '')); }
        if (V.mode === 'range') { b.start = S.start; b.end = S.end; } else { b.date = S.date; b.time = S.time; }
        if (!(V.mode === 'range' ? rangeValid(it, b.start, b.end) : !slotTaken(it, b.date, b.time))) { S.step = 2; S.start = S.end = S.date = null; S.time = null; S.anim = true; render(); return; }
        store.list.unshift(b); store.list = store.list.slice(0, 40); save(); S.done = b; S.anim = true; window.scrollTo({ top: 0 }); render(); sendMail(b); return;
    }
    else if (a === 'again') { S.done = null; S.step = 1; S.item = null; S.start = S.end = S.date = null; S.time = null; S.mailMsg = ''; S.mailState = ''; S.anim = true; window.scrollTo({ top: 0 }); }
    else if (a === 'st') { store.list.forEach(function (b) { if (b.id === t.dataset.id) b.status = t.dataset.s; }); save(); }
    else if (a === 'reset') { store = { list: seeds() }; save(); }
    render();
});
render();
})();
