window.VENUE = {
  id: 'vn_gym_quwa', slug: 'gym', mode: 'slot', kind: 'جيم', name: 'جيم القوة',
  tagline: 'أوزان وكارديو وتدريب شخصي، بمواعيد تحجزها من موبايلك',
  city: 'مدينة تجريبية', area: 'المعادي', rating: 4.6, reviews: 196,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'القاعة', unitWord: 'الموعد', anyRes: 'أي قاعة متاحة', slotPlural: 'مواعيد متاحة',
  hours: 'يوميًا · 7 ص إلى 11 م',
  gallery: [IMG.gym, IMG.gym2],
  palette: { bg:'#f5f6f4', surface:'#ffffff', ink:'#14180f', muted:'#6c7361', brand:'#3f5d2a', brand2:'#5f8b3c', accent:'#dcebcd', soft:'#eef4e7', line:'#e0e6d8' },
  amenities: ['أجهزة حديثة','مدربين معتمدين','غرف تغيير','شاور','واي فاي'],
  policies: { cancelHours: 4, deposit: 0.25, pay: 'الباقي في الجيم', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 4 ساعات قبل الموعد.' },
  services: [
    { id:'s_day', name:'حصة يومية', dur:60, price:100, desc:'دخول القاعة لمدة ساعة كاملة.' },
    { id:'s_pt', name:'تدريب شخصي', dur:60, price:350, badge:'الأكثر طلبًا', desc:'ساعة مع مدرب شخصي وبرنامج مخصص.' },
    { id:'s_class', name:'كلاس جماعي', dur:45, price:150, desc:'كلاس كارديو أو وزن الجسم في مجموعة.' }
  ],
  resources: [
    { id:'g_weights', name:'قاعة الأوزان', title:'أجهزة مقاومة وأوزان حرة', photo:IMG.gym, rating:4.6, slots:['07:00','08:00','09:00','11:00','13:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
    { id:'g_cardio', name:'قاعة الكارديو', title:'مشايات وأجهزة كارديو', photo:IMG.gym2, rating:4.5, slots:['07:00','09:00','11:00','12:00','16:00','18:00','20:00','22:00'] },
    { id:'g_studio', name:'استوديو الكلاسات', title:'كلاسات جماعية', photo:null, rating:4.7, slots:['10:00','12:00','17:30','19:30','21:00'] }
  ]
};
