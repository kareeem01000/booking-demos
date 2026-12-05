window.VENUE = {
  id: 'vn_clinic_ebtesama', slug: 'dental', mode: 'slot', kind: 'عيادة أسنان', name: 'عيادة ابتسامة',
  tagline: 'طب وتجميل الأسنان بأحدث الأجهزة',
  city: 'مدينة تجريبية', area: 'المعادي', rating: 4.9, reviews: 540,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309',
  email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'الطبيب', unitWord: 'الموعد', anyRes: 'أي دكتور متاح', hours: 'السبت للخميس · 10 ص إلى 8 م',
  gallery: [IMG.dental],
  palette: { bg:'#f4f9fa', surface:'#ffffff', ink:'#0f2b33', muted:'#5f7c85', brand:'#0e7f8f', brand2:'#12a3b5', accent:'#a7e8ef', soft:'#e3f2f5', line:'#d6e7eb' },
  amenities: ['تعقيم كامل','أجهزة رقمية','مواعيد بدون انتظار','دفع في العيادة'],
  policies: { cancelHours: 12, deposit: 0.25, pay: 'الباقي في العيادة', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
  doctors: [
    { id:'d_sara', name:'د. سارة منصور', title:'تجميل الأسنان', photo:null, rating:4.9, slots:['10:00','10:45','12:30','14:00','16:15','18:00'] },
    { id:'d_ahmed', name:'د. أحمد فتحي', title:'علاج جذور وتقويم', photo:null, rating:4.7, slots:['11:00','12:00','15:30','17:00','19:00'] }
  ],
  services: [
    { id:'s_check', name:'كشف وتشخيص', dur:30, price:300, desc:'كشف كامل وأشعة بانوراما وخطة علاج.' },
    { id:'s_clean', name:'تنظيف وتلميع', dur:45, price:500, desc:'إزالة الجير والتصبغات وتلميع.' },
    { id:'s_fill', name:'حشو بلون السن الطبيعي', dur:60, price:700, desc:'حشو تجميلي بلون السن.' },
    { id:'s_white', name:'تبييض بالليزر', dur:90, price:1800, badge:'الأكثر طلبًا', desc:'جلسة واحدة داخل العيادة.' }
  ]
};
