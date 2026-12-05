window.VENUE = {
  id: 'vn_court_nakhil', slug: 'court', mode: 'slot', kind: 'ملاعب بادل وكورة', name: 'ملاعب النخيل',
  tagline: 'ملاعب بادل وكورة بخماسي عشب صناعي وإضاءة ليلية',
  city: 'مدينة تجريبية', area: 'الشيخ زايد', rating: 4.7, reviews: 268,
  currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', hours: 'يوميًا · 9 ص إلى 12 م',
  resWord: 'الملعب', unitWord: 'الملعب',
  gallery: [IMG.court, IMG.court2],
  palette: { bg:'#f3f7f3', surface:'#ffffff', ink:'#10241b', muted:'#5c7a6b', brand:'#166b45', brand2:'#1f9a63', accent:'#c9f0d8', soft:'#e4f4ea', line:'#d5e7dc' },
  amenities: ['إضاءة ليلية','عشب صناعي','غرف تغيير','مواقف خاصة','كافيتريا'],
  policies: { cancelHours: 6, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعات قبل الموعد.' },
  services: [
    { id: 's_60', name: 'ساعة لعب', dur: 60, price: 0, desc: 'ساعة كاملة على الملعب، الإضاءة والكرة مشمولة.' },
    { id: 's_90', name: 'ساعة ونص', dur: 90, price: 0, badge: 'الأكثر طلبًا', desc: 'ساعة ونص للعب، مناسبة للماتشات.' }
  ],
  resources: [
    { id: 'c_padel1', name: 'ملعب بادل 1', title: 'بادل · داخلي · مكيف', photo: IMG.court, rating: 4.8, price: 600,
      slots: ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'] },
    { id: 'c_padel2', name: 'ملعب بادل 2', title: 'بادل · خارجي', photo: IMG.court2, rating: 4.6, price: 500,
      slots: ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
    { id: 'c_five', name: 'ملعب كورة خماسي', title: 'كورة · عشب صناعي · إضاءة', photo: IMG.court3, rating: 4.7, price: 700,
      slots: ['17:00','18:00','19:00','20:00','21:00','22:00','23:00'] }
  ]
};
