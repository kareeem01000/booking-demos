/* extra sections (branches, hours, sample reviews) for the batch B pages. Reads window.VENUE.branches / reviewList / hoursList. */
(function () {
  var V = window.VENUE || {};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var st = document.createElement('style');
  st.textContent = [
    '.xb-br{display:grid;gap:10px}',
    '.xb-b{background:var(--surface,#fff);border:1px solid var(--line);border-radius:16px;padding:14px 16px}',
    '.xb-b b{display:block;font-size:15.5px;margin-bottom:3px}',
    '.xb-b span{display:block;font-size:13px;color:var(--muted);line-height:1.8}',
    '.xb-b em{font-style:normal;display:inline-block;margin-top:6px;font-size:12px;font-weight:800;color:var(--brand);background:var(--soft);padding:3px 10px;border-radius:99px}',
    '.xb-hr{margin-top:12px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface,#fff)}',
    '.xb-hr div{display:flex;justify-content:space-between;gap:12px;padding:10px 16px;font-size:13.5px;border-top:1px solid var(--line)}',
    '.xb-hr div:first-child{border-top:0}.xb-hr div b{color:var(--brand)}',
    '.xb-rv{display:grid;gap:10px}',
    '.xb-r{background:var(--surface,#fff);border:1px solid var(--line);border-radius:16px;padding:14px 16px}',
    '.xb-r .h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}',
    '.xb-r .h b{font-size:14.5px}.xb-r .h i{font-style:normal;color:#e0a100;letter-spacing:1px;font-size:13px}',
    '.xb-r p{margin:0;font-size:13.5px;line-height:1.9;color:var(--ink)}',
    '.xb-r small{display:block;margin-top:6px;font-size:11.5px;color:var(--muted)}',
    '@media(min-width:720px){.xb-br{grid-template-columns:1fr 1fr}.xb-rv{grid-template-columns:1fr 1fr 1fr}}'
  ].join('');
  document.head.appendChild(st);
  function build() {
    var h = '';
    if (V.branches && V.branches.length) {
      h += '<section class="sx xb"><h2>' + (V.branches.length > 1 ? 'الفروع' : 'العنوان') + '</h2><div class="xb-br">' + V.branches.map(function (b) {
        return '<div class="xb-b"><b>' + esc(b.name) + '</b><span>' + esc(b.addr) + '</span>' + (b.note ? '<em>' + esc(b.note) + '</em>' : '') + '</div>';
      }).join('') + '</div>' + (V.hoursList ? '<div class="xb-hr">' + V.hoursList.map(function (r) { return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>' : '') + '</section>';
    }
    if (V.reviewList && V.reviewList.length) {
      h += '<section class="sx xb"><h2>آراء العملاء</h2><div class="xb-rv">' + V.reviewList.map(function (r) {
        return '<div class="xb-r"><div class="h"><b>' + esc(r.n) + '</b><i>' + '★★★★★'.slice(0, r.s || 5) + '</i></div><p>' + esc(r.t) + '</p><small>تقييم مثال لتوضيح الشكل · ' + esc(r.w || '') + '</small></div>';
      }).join('') + '</div></section>';
    }
    return h;
  }
  function inject() {
    var app = document.getElementById('app'); if (!app) return;
    if (app.querySelector('.xb')) return;
    var f = app.querySelector('.sx-f'); if (!f) return;
    f.insertAdjacentHTML('beforebegin', build());
  }
  var app = document.getElementById('app');
  if (app) new MutationObserver(inject).observe(app, { childList: true, subtree: true });
  inject();
})();
