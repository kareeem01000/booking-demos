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
  services: [
    { id:'s_cut', name:'قص وتصفيف', dur:45, price:250, desc:'قص وتصفيف مع سيشوار.' },
    { id:'s_color', name:'صبغة كاملة', dur:120, price:900, badge:'الأكثر طلبًا', desc:'صبغة كاملة بمنتجات أصلية.' },
    { id:'s_make', name:'مكياج سواريه', dur:90, price:1200, desc:'مكياج مناسبات كامل.' },
    { id:'s_nails', name:'مانيكير وبديكير', dur:40, price:200, desc:'تنظيف وتلميع وطلاء.' }
  ],
  resources: [
    { id:'x_rana', name:'رنا · شعر', title:'قص وتصفيف وصبغة', photo:IMG.salon, rating:4.9, slots:['10:00','11:00','12:00','13:30','15:00','16:30','18:00','19:30'] },
    { id:'x_mai', name:'مي · صبغة', title:'صبغات وعلاج شعر', photo:IMG.salon2, rating:4.7, slots:['10:30','12:30','14:00','16:00','17:30','20:00'] },
    { id:'x_nour', name:'نور · مكياج', title:'مكياج مناسبات', photo:null, rating:4.8, slots:['11:30','13:00','15:30','17:00','18:30','20:30'] }
  ]
};
