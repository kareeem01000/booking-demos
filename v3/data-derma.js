window.VENUE = {
  id: 'vn_derma_naqaa', slug: 'derma', mode: 'slot', kind: 'عيادة جلدية', name: 'عيادة نقاء للجلدية والليزر',
  tagline: 'علاج حب الشباب والشعر والتصبغات وجلسات الليزر بأجهزة أصلية',
  city: 'مدينة تجريبية', area: 'المهندسين', rating: 4.8, reviews: 356,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'الدكتورة', unitWord: 'الموعد', anyRes: 'أي دكتورة متاحة', slotPlural: 'مواعيد متاحة',
  hours: 'السبت للخميس · 11 ص إلى 9 م',
  gallery: [IMG.v_derma],
  palette: { bg:'#f2f9fa', surface:'#ffffff', ink:'#0f2b33', muted:'#5f7c85', brand:'#0e7f8f', brand2:'#12a3b5', accent:'#a7e8ef', soft:'#e3f2f5', line:'#d6e7eb' },
  amenities: ['تعقيم كامل بين كل جلسة','أجهزة ليزر أصلية','غرف خاصة','مواعيد بدون انتظار','دفع في العيادة'],
  policies: { cancelHours: 12, deposit: 0.25, pay: 'الباقي في العيادة', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
  cats: [
    { id:'c_derm', name:'كشف وعلاج الجلدية' },
    { id:'c_laser', name:'ليزر' },
    { id:'c_skin', name:'جلسات البشرة' },
    { id:'c_hair', name:'الشعر' },
    { id:'c_inj', name:'حقن تجميلية' }
  ],
  services: [
    { id:'s_exam', cat:'c_derm', name:'كشف جلدية', dur:30, price:400, badge:'الأكثر حجزًا', desc:'كشف وتشخيص وخطة علاج مكتوبة.' },
    { id:'s_follow', cat:'c_derm', name:'استشارة متابعة', dur:20, price:250, desc:'متابعة خلال 3 أسابيع من الكشف.' },
    { id:'s_acne', cat:'c_derm', name:'علاج حب الشباب والآثار', dur:45, price:600, desc:'كشف وبرنامج علاج وتقشير حسب الحالة.' },
    { id:'s_lhair', cat:'c_laser', name:'ليزر إزالة شعر، منطقة صغيرة', dur:20, price:350, desc:'وش، إبط أو بيكيني. جهاز دايود.' },
    { id:'s_lbody', cat:'c_laser', name:'ليزر إزالة شعر، جسم كامل', dur:90, price:1800, desc:'جلسة واحدة من الباقة.' },
    { id:'s_lpig', cat:'c_laser', name:'ليزر تصبغات وكلف', dur:30, price:900, desc:'بعد كشف يحدد عدد الجلسات.' },
    { id:'s_clean', cat:'c_skin', name:'تنظيف بشرة عميق', dur:60, price:700, desc:'تنظيف وتقشير وماسك وترطيب.' },
    { id:'s_peel', cat:'c_skin', name:'تقشير كيميائي', dur:40, price:900, desc:'للتصبغات والبشرة الدهنية.' },
    { id:'s_mesh', cat:'c_skin', name:'ميزوثيرابي للوش', dur:45, price:1500, desc:'فيتامينات وهيالورونيك لنضارة البشرة.' },
    { id:'s_prp', cat:'c_hair', name:'بلازما للشعر PRP', dur:60, price:1800, desc:'لتساقط الشعر. بتتكرر كل شهر.' },
    { id:'s_hmesh', cat:'c_hair', name:'ميزوثيرابي فروة الرأس', dur:45, price:1200, desc:'تغذية الفروة وتقوية الجذور.' },
    { id:'s_botox', cat:'c_inj', name:'بوتوكس', dur:30, price:3000, desc:'للجبهة وحول العين. السعر لمنطقة.' },
    { id:'s_filler', cat:'c_inj', name:'فيلر', dur:45, price:4500, desc:'للشفايف أو الخدود. السعر لسرنجة.' }
  ],
  resources: [
    { id:'r_hala', name:'د. هالة سامي', title:'استشاري جلدية وتجميل', rating:4.9, tags:['حب الشباب','فيلر وبوتوكس'], bio:'خبرة 14 سنة. ماجستير الأمراض الجلدية.', slots:['11:00','11:45','12:30','14:00','15:30','17:00','18:30','20:00'] },
    { id:'r_mona', name:'د. منى فؤاد', title:'أخصائي ليزر وبشرة', rating:4.7, tags:['ليزر','تصبغات'], bio:'خبرة 9 سنين في أجهزة الليزر.', slots:['11:30','12:30','14:00','16:00','17:30','19:00','20:30'] },
    { id:'r_nour', name:'د. نور عادل', title:'أخصائي شعر وفروة', rating:4.8, tags:['تساقط الشعر','PRP'], bio:'خبرة 7 سنين في علاج الشعر.', slots:['12:00','13:00','15:00','16:30','18:00','19:30'] }
  ],
  packages: [
    { name:'باقة ليزر جسم كامل', price:'8 جلسات بـ 11,500 ج', items:['8 جلسات جسم كامل','جلسة متابعة مجانية','الجلسات على 8 شهور'], wa:'السلام عليكم، عايز أسأل عن باقة الليزر جسم كامل في عيادة نقاء' },
    { name:'باقة حب الشباب', price:'4 جلسات بـ 2,400 ج', items:['كشف أولي','4 جلسات تنظيف وتقشير','روشتة منزلية'], wa:'السلام عليكم، عايز أسأل عن باقة حب الشباب في عيادة نقاء' },
    { name:'باقة الشعر PRP', price:'6 جلسات بـ 9,000 ج', items:['6 جلسات بلازما','متابعة شهرية','تحليل قبل البداية'], wa:'السلام عليكم، عايز أسأل عن باقة بلازما الشعر في عيادة نقاء' }
  ],
  steps: [['اختار الخدمة','من القايمة، وشوف المدة والسعر.'],['اختار الدكتورة والوقت','وشوف المواعيد المتاحة على طول.'],['أكد بعربون 25%','والباقي في العيادة يوم الموعد.']],
  faq: [
    ['أقدر ألغي أو أغيّر الموعد؟','أيوه، مجانًا لحد 12 ساعة قبل الموعد. بعد كده بيتحسب العربون.'],
    ['بدفع إيه وقت الحجز؟','عربون 25% بس من سعر الخدمة. الباقي في العيادة بعد الجلسة.'],
    ['إيه مواعيد العيادة؟','السبت للخميس من 11 الصبح لـ 9 بالليل. الجمعة إجازة.'],
    ['محتاج كشف قبل الليزر؟','أيوه لأول جلسة، لأن الدكتورة بتحدد الجهاز والطاقة حسب نوع البشرة والشعر. الكشف بيتخصم لو كملت الباقة.'],
    ['هل الجلسات مؤلمة؟','الليزر بيبقى معاه كريم تخدير موضعي، والإحساس بيتحمل. بنشرح كل خطوة قبل ما نبدأ.'],
    ['الأسعار دي نهائية؟','دي أسعار تجريبية للعرض، وفي الواقع الدكتورة بتحدد السعر بعد الكشف.']
  ],
  branches: [
    { name:'فرع المهندسين', addr:'المهندسين، شارع جامعة الدول، الدور الثالث (عنوان تجريبي)', hours:'السبت للخميس · 11 ص إلى 9 م' },
    { name:'فرع التجمع الخامس', addr:'التجمع الخامس، شارع التسعين، فوق الصيدلية (عنوان تجريبي)', hours:'السبت للخميس · 12 ظ إلى 10 م' }
  ],
  testimonials: [
    { text:'الدكتورة شرحت لي الخطة كلها قبل ما نبدأ، والنتيجة ظهرت بعد الجلسة التالتة. المكان نضيف والمواعيد منضبطة.', name:'سارة م.', on:'حب الشباب · مثال' },
    { text:'جلسات الليزر أخف مما توقعت، والحجز أونلاين وفر عليا الانتظار.', name:'دينا ع.', on:'ليزر · مثال' },
    { text:'بدأت بلازما الشعر من 3 شهور والتساقط قل بشكل واضح. المتابعة كل شهر مريحة.', name:'أحمد ك.', on:'شعر · مثال' }
  ]
};
/* extras: branches + sample reviews inserted before the FAQ (engine has no slot for them) */
(function(){
  var V=window.VENUE; if(!V||(!V.branches&&!V.testimonials)) return;
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var st=document.createElement('style');
  st.textContent='.xb{display:grid;gap:10px}.xb>div,.xr>div{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px}.xb b{display:block;font-size:16px;margin-bottom:2px}.xb small,.xr small{color:var(--muted);display:block;line-height:1.7}.xr{display:grid;gap:10px}.xr p{margin:0 0 8px;line-height:1.8}.xr .who{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:var(--muted)}.xr .st{color:#e0a100;letter-spacing:2px;font-size:14px}@media(min-width:760px){.xb,.xr{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}}';
  document.head.appendChild(st);
  function put(){
    var f=document.querySelector('.sx-f'); if(!f||document.getElementById('x-extra')) return;
    var h='<div id="x-extra">';
    if(V.branches&&V.branches.length) h+='<section class="sx"><h2>الفروع</h2><p>اختار الفرع الأقرب ليك.</p><div class="xb">'+V.branches.map(function(b){return '<div><b>'+esc(b.name)+'</b><small>'+esc(b.addr)+'</small><small>'+esc(b.hours)+'</small></div>';}).join('')+'</div></section>';
    if(V.testimonials&&V.testimonials.length) h+='<section class="sx"><h2>آراء العملاء</h2><p>تقييمات تجريبية كأمثلة على شكل الصفحة.</p><div class="xr">'+V.testimonials.map(function(t){return '<div><div class="st">★★★★★</div><p>'+esc(t.text)+'</p><div class="who"><b>'+esc(t.name)+'</b><span>'+esc(t.on)+'</span></div></div>';}).join('')+'</div></section>';
    h+='</div>';
    f.insertAdjacentHTML('beforebegin',h);
  }
  new MutationObserver(put).observe(document.getElementById('app'),{childList:true,subtree:true}); put();
})();
