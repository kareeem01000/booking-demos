/* store.js — data layer for the booking demos.
   Every read and write goes through DB.* . The local implementation below is the
   only thing that touches browser storage. To move to Supabase, implement the same
   methods against the REST client and call DB.useBackend(supabaseBackend).
   Table shape (mirrors the future Postgres schema):
     venues(id, slug, name, kind, tz, currency, policies)
     units(id, venue_id, name, kind, capacity, size, features[], base_price, photo)
     rates(id, unit_id, date, price, closed)        // one row per unit per night
     bookings(id, code, venue_id, unit_id, guest_name, guest_phone, guest_email,
              start_date, end_date, guests, nights, total, deposit, status, notes, created_at)
*/
window.DB = (function () {
  'use strict';
  var KEY = 'bk_v3_v1';
  var mem = null;
  var backend = null;

  function load() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { mem = null; }
    if (!mem) mem = { bookings: [], rates: {}, seeded: {} };
    if (!mem.bookings) mem.bookings = [];
    if (!mem.rates) mem.rates = {};
    if (!mem.seeded) mem.seeded = {};
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(load())); } catch (e) {} }
  function uid(p) {
    var s = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 3 | 8);
      return v.toString(16);
    });
    return (p || '') + s;
  }
  function code() {
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 6; i++) s += A[Math.floor(Math.random() * A.length)];
    return s;
  }

  var local = {
    /* ---------- rates / availability ---------- */
    seedRates: function (venue, units) {
      var st = load();
      if (st.seeded[venue.id]) return;
      var today = new Date(); today.setHours(12, 0, 0, 0);
      var r = {};
      units.forEach(function (u, ui) {
        for (var i = 0; i < 180; i++) {
          var d = new Date(today.getTime() + i * 864e5);
          var iso = d.toISOString().slice(0, 10);
          var wd = d.getDay(); // 0 sun .. 5 fri, 6 sat (EG weekend: fri/sat)
          var weekend = (wd === 5 || wd === 6);
          var bump = weekend ? 1.18 : 1;
          var seasonal = (i > 45 && i < 70) ? 1.25 : 1;   // demo high season
          var noise = 1 + (((i * 7 + ui * 13) % 5) - 2) / 100;
          var base = u.base_price || u.base || 0;
          var price = Math.round((base * bump * seasonal * noise) / 10) * 10;
          var closed = ((i * 11 + ui * 7) % 23 === 0) || (i > 52 && i < 56 && ui % 2 === 0);
          r[u.id + '|' + iso] = { price: price, closed: closed, left: closed ? 0 : 1 + ((i + ui) % 3) };
        }
      });
      st.rates[venue.id] = r;
      st.seeded[venue.id] = true;
      save();
    },
    rates: function (venue, unitIds, from, to) {
      var r = load().rates[venue.id] || {}, out = {};
      unitIds.forEach(function (id) { out[id] = {}; });
      var d = new Date(from + 'T12:00:00'), end = new Date(to + 'T12:00:00');
      while (d < end) {
        var iso = d.toISOString().slice(0, 10);
        unitIds.forEach(function (id) { out[id][iso] = r[id + '|' + iso] || { price: 0, closed: true, left: 0 }; });
        d = new Date(d.getTime() + 864e5);
      }
      return out;
    },
    /* ---------- bookings ---------- */
    list: function (venueId) {
      return load().bookings.filter(function (b) { return !venueId || b.venue_id === venueId; })
        .sort(function (a, b) { return b.created_at.localeCompare(a.created_at); });
    },
    get: function (c) {
      var k = String(c || '').toUpperCase().trim();
      return load().bookings.filter(function (b) { return b.code === k; })[0] || null;
    },
    create: function (b) {
      var st = load();
      b.id = uid('bk_'); b.code = code(); b.created_at = new Date().toISOString(); b.status = 'pending';
      st.bookings.push(b); save();
      return b;
    },
    setStatus: function (id, status) {
      var st = load(), hit = null;
      st.bookings.forEach(function (b) { if (b.id === id) { b.status = status; hit = b; } });
      save(); return hit;
    },
    reset: function () { localStorage.removeItem(KEY); mem = null; }
  };


  /* ---------- Supabase backend (free tier project) ---------- */
  var SB_URL = 'https://xbwpapatgmssppldfphk.supabase.co';
  var SB_KEY = 'sb_publishable_Fb5dqtLzPggosBs_nhQuaQ_n9OiNFxZ';
  function sb(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, opts.headers || {});
    return fetch(SB_URL + '/rest/v1/' + path, opts).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(r.status + ' ' + t.slice(0, 120)); });
      return r.status === 201 || r.status === 204 ? null : r.json();
    });
  }
  function rpc(fn, args) {
    return sb('rpc/' + fn, { method: 'POST', body: JSON.stringify(args) });
  }
  /* Anonymous visitors can only INSERT bookings. Reads go through narrow functions:
     get by code, a slots-only list for availability, and passcode-gated admin calls. */
  function adminPass(force) {
    var p = sessionStorage.getItem('bk_admin_pass');
    if (!p || force) { p = window.prompt('كلمة سر لوحة الإدارة:') || ''; sessionStorage.setItem('bk_admin_pass', p); }
    return p;
  }
  function inAdmin() { return /^#\/admin/.test(location.hash || ''); }
  var remote = {
    seedRates: local.seedRates,
    rates: local.rates,
    list: function (venueId) {
      if (inAdmin()) {
        return rpc('admin_list', { p_venue: venueId || null, p_pass: adminPass() }).catch(function () {
          sessionStorage.removeItem('bk_admin_pass'); return [];
        });
      }
      return rpc('booked_slots', { p_venue: venueId || '' });
    },
    get: function (c) {
      return rpc('get_booking', { p_code: String(c || '') }).then(function (rows) { return rows[0] || null; });
    },
    create: function (b) {
      b.code = code();
      b.status = 'pending';
      b.id = uid();
      return sb('bookings', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(b) })
        .then(function () { b.created_at = new Date().toISOString(); return b; });
    },
    setStatus: function (id, status) {
      return rpc('admin_set_status', { p_id: id, p_status: status, p_pass: adminPass() })
        .then(function (rows) { return rows[0] || null; });
    },
    reset: function () {}
  };

  function api() { return backend || remote; }
  return {
    local: local,
    useBackend: function (b) { backend = b; },
    seedRates: function (v, u) { return api().seedRates(v, u); },
    rates: function (v, ids, a, b) { return api().rates(v, ids, a, b); },
    list: function (v) { return api().list(v); },
    get: function (c) { return api().get(c); },
    create: function (b) { return api().create(b); },
    setStatus: function (id, s) { return api().setStatus(id, s); },
    reset: function () { return api().reset ? api().reset() : null; },
    uid: uid
  };
})();
