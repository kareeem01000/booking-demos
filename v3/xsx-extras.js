/* xsx-extras.js: adds stats, branches and example reviews to slot pages from window.VENUE (stats, branches, reviewsEx). */
(function () {
  var V = window.VENUE; if (!V) return;
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
  var STAR='<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" style="color:#e0a100;vertical-align:-2px"><path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.9 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/></svg>';
  var st=document.createElement('style');
  st.textContent=[
    '.xs-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}.xs-stats div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 6px;text-align:center}.xs-stats b{display:block;font-family:var(--display);font-size:20px;color:var(--brand)}.xs-stats span{font-size:12px;color:var(--muted)}',
    '.xs-br{display:grid;gap:10px}@media(min-width:720px){.xs-br{grid-template-columns:1fr 1fr}}.xs-b{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px}.xs-b b{display:block;font-size:16px}.xs-b p{margin:6px 0 4px;color:var(--ink);font-size:14px;line-height:1.7}.xs-b small{display:block;color:var(--muted);font-size:12.5px}.xs-b em{font-style:normal;font-size:11px;background:var(--soft);color:var(--brand);padding:2px 8px;border-radius:99px;margin-top:6px;display:inline-block}',
    '.xs-rv{display:grid;gap:10px}@media(min-width:720px){.xs-rv{grid-template-columns:repeat(3,1fr)}}.xs-r{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:6px}.xs-r p{margin:0;font-size:14px;line-height:1.8}.xs-r small{color:var(--muted);font-size:12.5px}.xs-r b{font-size:14px}.xs-note{margin:8px 0 0;color:var(--muted);font-size:12px}'
  ].join('\n');
  document.head.appendChild(st);
  function build(){
    var app=document.getElementById('app'); if(!app) return;
    var faq=app.querySelector('.sx-f'); if(!faq||app.querySelector('#xsx-done')) return;
    var mark=document.createElement('i'); mark.id='xsx-done'; mark.style.display='none'; faq.parentNode.insertBefore(mark,faq);
    if(V.stats&&V.stats.length){
      var qa=app.querySelector('.sx-qa');
      if(qa){var s=document.createElement('div');s.className='xs-stats';s.innerHTML=V.stats.map(function(x){return '<div><b>'+esc(x.n)+'</b><span>'+esc(x.l)+'</span></div>';}).join('');qa.parentNode.insertBefore(s,qa.nextSibling);}
    }
    var h='';
    if(V.branches&&V.branches.length) h+='<section class="sx"><h2>'+(V.branches.length>1?'فروعنا':'العنوان')+'</h2><div class="xs-br">'+V.branches.map(function(b){return '<div class="xs-b"><b>'+esc(b.name)+'</b><p>'+esc(b.addr)+'</p><small>'+esc(b.hours||V.hours)+'</small><em>عنوان تجريبي</em></div>';}).join('')+'</div></section>';
    if(V.reviewsEx&&V.reviewsEx.length) h+='<section class="sx"><h2>آراء العملاء</h2><div class="xs-rv">'+V.reviewsEx.map(function(r){return '<div class="xs-r"><div>'+STAR.repeat(r.r||5)+'</div><p>'+esc(r.t)+'</p><b>'+esc(r.n)+'</b><small>'+esc(r.w||'')+'</small></div>';}).join('')+'</div><p class="xs-note">تقييمات تجريبية للعرض فقط، مش آراء عملاء حقيقيين.</p></section>';
    if(h){var w=document.createElement('div');w.innerHTML=h;while(w.firstChild)faq.parentNode.insertBefore(w.firstChild,faq);}
  }
  var busy=false, mo=new MutationObserver(function(){if(busy)return;busy=true;try{build();}finally{setTimeout(function(){busy=false;},0);}});
  function start(){var a=document.getElementById('app');if(!a)return setTimeout(start,50);mo.observe(a,{childList:true,subtree:true});build();}
  start();
})();
