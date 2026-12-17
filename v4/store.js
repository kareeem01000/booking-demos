/* store.js — data layer for the دورك booking demos.
   Writes: anonymous visitors may only INSERT a booking.
   Reads: a slots-only list for availability, get-by-code, and passcode-gated admin calls. */
window.DB = (function () {
  'use strict';
  var SB_URL = 'https://xbwpapatgmssppldfphk.supabase.co';
  var SB_KEY = 'sb_publishable_Fb5dqtLzPggosBs_nhQuaQ_n9OiNFxZ';

  function sb(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({
      apikey: SB_KEY,
      Authorization: 'Bearer ' + SB_KEY,
      'Content-Type': 'application/json'
    }, opts.headers || {});
    return fetch(SB_URL + '/rest/v1/' + path, opts).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          var err = new Error('HTTP ' + r.status);
          err.status = r.status;
          err.body = t.slice(0, 200);
          throw err;
        });
      }
      return r.status === 201 || r.status === 204 ? null : r.json();
    });
  }
  function rpc(fn, args) { return sb('rpc/' + fn, { method: 'POST', body: JSON.stringify(args) }); }

  function code() {
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 6; i++) s += A[Math.floor(Math.random() * A.length)];
    return s;
  }

  return {
    /* availability: booked rows for a venue */
    list: function (venueId) {
      return rpc('booked_slots', { p_venue: venueId || '' }).then(function (rows) { return rows || []; });
    },
    get: function (c) {
      return rpc('get_booking', { p_code: String(c || '').toUpperCase() }).then(function (rows) { return (rows && rows[0]) || null; });
    },
    /* create: the row id is a Postgres default; the client only sends the code */
    create: function (b) {
      b.code = code();
      b.status = 'pending';
      delete b.id;
      return sb('bookings', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(b) })
        .then(function () { b.created_at = new Date().toISOString(); return b; });
    },
    adminList: function (venueId, pass) {
      return rpc('admin_list', { p_venue: venueId || null, p_pass: pass }).then(function (rows) { return rows || []; });
    },
    setStatus: function (id, status, pass) {
      return rpc('admin_set_status', { p_id: id, p_status: status, p_pass: pass })
        .then(function (rows) { return (rows && rows[0]) || null; });
    }
  };
})();
