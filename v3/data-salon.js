window.VENUE = {
  id: 'vn_salon_lamsa', slug: 'salon', mode: 'slot', kind: 'صالون', name: 'صالون لمسة',
  tagline: 'شعر ومكياج وعناية، بمواعيد مظبوطة من غير انتظار',
  city: 'مدينة تجريبية', area: 'مدينة نصر', rating: 4.8, reviews: 412,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'الخبيرة', unitWord: 'الموعد', anyRes: 'أي خبيرة متاحة', slotPlural: 'مواعيد متاحة',
  hours: 'يوميًا · 10 ص إلى 10 م',
  gallery: [IMG.salon, IMG.salon2],
  palette: { bg:'#faf6f7', surface:'#ffffff', ink:'#2a1620', muted:'#7d6470', brand:'#8c2f5a', brand2:'#b8407a', accent:'#f6d6e4', soft:'#fbeaf1', line:'#efdbe4' },
  amenities: ['خبيرات متخصصات','منتجات أصلية','مكان مكيف','حجز بدون انتظار','واي فاي'],
  policies: { cancelHours: 6, deposit: 0.2, pay: 'الباقي في الصالون', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعات قبل الموعد.' },
  menu: [
    { id:'m_hair', name:'شعر', ico:'✂' }, { id:'m_color', name:'صبغات وعلاج', ico:'◐' }, { id:'m_make', name:'مكياج', ico:'✦' }, { id:'m_nails', name:'أظافر', ico:'❖' }
  ],
  packages: [
    { name:'باقة العروسة', price:'من 3,500 ج', items:['مكياج عروسة','تسريحة','مانيكير وبديكير','بروفة قبل الفرح'], wa:'السلام عليكم، عايزة أعرف تفاصيل باقة العروسة' },
    { name:'يوم تدليل', price:'من 1,300 ج', items:['قص وتصفيف','مانيكير وبديكير','عناية بالبشرة'], wa:'السلام عليكم، عايزة أحجز باقة يوم التدليل' }
  ],
  steps: [ ['اختاري الخدمة','من قايمة الأسعار، وشوفي المدة والسعر.'], ['اختاري الخبيرة والوقت','وشوفي المواعيد الفاضية على طول.'], ['أكدي الحجز','بعربون صغير، والباقي في الصالون.'] ],
  faq: [ ['أقدر أغيّر الموعد؟','أيوه، مجانًا لحد 6 ساعات قبل الموعد.'], ['المنتجات أصلية؟','أيوه، بنستخدم منتجات أصلية ومعروفة.'], ['بتعملوا خدمة العروسة؟','أيوه، في باقة كاملة بالبروفة. كلمينا على واتساب.'] ],
  services: [
    { id:'s_cut', menu:'m_hair', name:'قص وتصفيف', dur:45, price:250, desc:'قص وتصفيف مع سيشوار.' },
    { id:'s_blow', menu:'m_hair', name:'سيشوار وتسريحة', dur:45, price:200, desc:'سيشوار أو تسريحة حسب المناسبة.' },
    { id:'s_color', menu:'m_color', name:'صبغة كاملة', dur:120, price:900, badge:'الأكثر طلبًا', desc:'صبغة كاملة بمنتجات أصلية.' },
    { id:'s_treat', menu:'m_color', name:'علاج وبروتين للشعر', dur:90, price:700, desc:'علاج يرجّع اللمعة والنعومة.' },
    { id:'s_make', menu:'m_make', name:'مكياج سواريه', dur:90, price:1200, desc:'مكياج مناسبات كامل.' },
    { id:'s_makeday', menu:'m_make', name:'مكياج نهاري', dur:45, price:500, desc:'مكياج خفيف ليوم عادي.' },
    { id:'s_nails', menu:'m_nails', name:'مانيكير وبديكير', dur:40, price:200, desc:'تنظيف وتلميع وطلاء.' },
    { id:'s_gel', menu:'m_nails', name:'طلاء جيل', dur:30, price:150, desc:'طلاء جيل يثبت أسابيع.' }
  ],
  resources: [
    { id:'x_rana', name:'رنا · شعر', title:'قص وتصفيف', tags:['قص','سيشوار','تسريحات'], photo:IMG.salon, rating:4.9, menu:['m_hair','m_nails'], bio:'خبرة 8 سنين في القص والتصفيف، وبتسمع الأول إنتِ عايزة إيه.', slots:['10:00','11:00','12:00','13:30','15:00','16:30','18:00','19:30'] },
    { id:'x_mai', name:'مي · صبغة', title:'صبغات وعلاج شعر', tags:['صبغات','بروتين','علاج'], photo:IMG.salon2, rating:4.7, menu:['m_color','m_hair'], bio:'متخصصة في الألوان والعلاجات، وبتختار الدرجة على حسب لون بشرتك.', slots:['10:30','12:30','14:00','16:00','17:30','20:00'] },
    { id:'x_nour', name:'نور · مكياج', title:'مكياج مناسبات', tags:['سواريه','عروسة','نهاري'], photo:null, rating:4.8, menu:['m_make'], bio:'مكياج مناسبات وعرايس، وبتعمل بروفة قبل اليوم الكبير.', slots:['11:30','13:00','15:30','17:00','18:30','20:30'] },
    { id:'x_dina', name:'دينا · أظافر', title:'مانيكير وبديكير وجيل', tags:['جيل','مانيكير','نيل آرت'], photo:null, rating:4.8, menu:['m_nails'], bio:'عناية بالأظافر ورسومات بسيطة، بأدوات معقمة لكل عميلة.', slots:['10:00','12:00','14:30','16:30','19:00','21:00'] }
  ]
};

(function(){var s=document.createElement("style");s.textContent=".chip.rate,.chip.rate i{color:#fff!important}";document.head.appendChild(s);})();
