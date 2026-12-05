window.VENUE = {
  id: 'vn_resto_dar', slug: 'resto', mode: 'slot', kind: 'مطعم', name: 'مطعم الدار',
  tagline: 'أكل بيتي على أصوله، وطاولة بتحجزها قبل ما تخرج',
  city: 'مدينة تجريبية', area: 'الزمالك', rating: 4.7, reviews: 733,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'المكان', unitWord: 'الطاولة', anyRes: 'أي مكان متاح', slotPlural: 'مواعيد متاحة',
  hours: 'يوميًا · 1 م إلى 12 ص',
  gallery: [IMG.resto, IMG.resto2],
  palette: { bg:'#faf6f0', surface:'#ffffff', ink:'#241a10', muted:'#7a6a58', brand:'#7a4a1e', brand2:'#a5692c', accent:'#f0dcc2', soft:'#f8eede', line:'#ecdfcd' },
  amenities: ['جلسة داخلية وتراس','غرفة عائلية','منيو أطفال','مواقف','تأكيد سريع'],
  policies: { cancelHours: 3, deposit: 0, pay: 'الحجز مجاني، والدفع في المطعم', cancel: 'إلغاء الحجز مجاني لحد 3 ساعات قبل الموعد.' },
  services: [
    { id:'t_2', name:'طاولة لشخصين', dur:90, price:0, desc:'طاولة لشخصين لمدة ساعة ونص.' },
    { id:'t_4', name:'طاولة 4 أفراد', dur:90, price:0, badge:'الأكثر طلبًا', desc:'طاولة لأربعة أفراد.' },
    { id:'t_6', name:'طاولة 6 أفراد', dur:120, price:0, desc:'طاولة لستة أفراد.' },
    { id:'t_8', name:'طاولة عائلية 8', dur:120, price:0, desc:'طاولة كبيرة للعائلات.' }
  ],
  resources: [
    { id:'r_hall', name:'الصالة الرئيسية', title:'جلسة داخلية', photo:IMG.resto, rating:4.7, slots:['13:00','14:00','15:00','18:00','19:00','20:00','21:00','22:00'] },
    { id:'r_terrace', name:'التراس', title:'جلسة خارجية', photo:IMG.resto2, rating:4.8, slots:['13:00','15:00','18:00','20:00','22:00'] },
    { id:'r_family', name:'غرفة العائلة', title:'غرفة خاصة للعائلات', photo:null, rating:4.6, slots:['14:00','19:00','21:00'] }
  ]
};
