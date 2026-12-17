window.VENUE = {
  id: 'vn_tennis', slug: 'tennis', mode: 'slot', kind: 'ملاعب تنس وأكاديمية', name: 'نادي ريف للتنس',
  tagline: 'ثلاث ملاعب تنس أرضي بإضاءة ليلية، وكباتن للصغار والكبار',
  city: 'القاهرة', area: 'الشيخ زايد', rating: 4.7, reviews: 214,
  currency: 'ج.م', phone: '0100 088 9309', whatsapp: '201000889309', email: 'kareeem01000@gmail.com',
  checkIn: 'الموعد', checkOut: '', resWord: 'الملعب', unitWord: 'الموعد', anyRes: 'أي ملعب متاح', slotPlural: 'مواعيد متاحة',
  hours: 'يوميًا · 8 ص إلى 11 م',
  gallery: ['data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3NjAgNDc1IiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMGY0YTJhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMmE4ZjU3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9Ijc2MCIgaGVpZ2h0PSI0NzUiIGZpbGw9InVybCgjZykiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS1vcGFjaXR5PSIuMTYiIHN0cm9rZS13aWR0aD0iMyI+PHJlY3QgeD0iMTMwIiB5PSI3MCIgd2lkdGg9IjUwMCIgaGVpZ2h0PSIzNDAiIHJ4PSI0Ii8+PGxpbmUgeDE9IjM4MCIgeTE9IjcwIiB4Mj0iMzgwIiB5Mj0iNDEwIi8+PGxpbmUgeDE9IjEzMCIgeTE9IjE3MCIgeDI9IjYzMCIgeTI9IjE3MCIvPjxsaW5lIHgxPSIxMzAiIHkxPSIzMTAiIHgyPSI2MzAiIHkyPSIzMTAiLz48bGluZSB4MT0iMjU1IiB5MT0iMTcwIiB4Mj0iMjU1IiB5Mj0iMzEwIi8+PGxpbmUgeDE9IjUwNSIgeTE9IjE3MCIgeDI9IjUwNSIgeTI9IjMxMCIvPjwvZz48Y2lyY2xlIGN4PSI2MTAiIGN5PSI5NSIgcj0iMjYiIGZpbGw9IiNkOWYyNGEiIGZpbGwtb3BhY2l0eT0iLjg1Ii8+PC9zdmc+'],
  palette: { bg:'#f3f8f4', surface:'#ffffff', ink:'#12241a', muted:'#5d7a68', brand:'#1d6b3f', brand2:'#2a8f57', accent:'#d3eedd', soft:'#e8f4ec', line:'#d9e8df' },
  amenities: ['ملاعب هارد وطين','إضاءة ليلية','غرف تغيير','إيجار مضارب','ماكينة كور','كافيه'],
  policies: { cancelHours: 8, deposit: 0.25, pay: 'الباقي في النادي', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 8 ساعات قبل الموعد.' },
  stats: [ { n:'3', l:'ملاعب' }, { n:'4', l:'كباتن معتمدين' }, { n:'+900', l:'لاعب' } ],
  branches: [
    { id:'b_zayed', name:'فرع الشيخ زايد', addr:'الشيخ زايد، الحي الأول، بجوار النادي الاجتماعي', hours:'يوميًا · 8 ص إلى 11 م' },
    { id:'b_tagamoa', name:'فرع التجمع الخامس', addr:'التجمع الخامس، الحي الثالث، بجوار حديقة الأطفال', hours:'يوميًا · 9 ص إلى 11 م' }
  ],
  cats: [ { id:'c_court', name:'حجز ملعب' }, { id:'c_coach', name:'حصص مع كابتن' } ],
  services: [
    { id:'s_60', cat:'c_court', name:'ساعة لعب', dur:60, price:350, desc:'ساعة كاملة على الملعب، والإضاءة مشمولة.' },
    { id:'s_90', cat:'c_court', name:'ساعة ونص', dur:90, price:500, badge:'الأكثر طلبًا', desc:'مناسبة لماتش كامل بين لاعبين.' },
    { id:'s_coach', cat:'c_coach', name:'حصة خاصة مع كابتن', dur:60, price:600, desc:'ساعة مع كابتن معتمد على الملعب، والكور مشمولة.' },
    { id:'s_group', cat:'c_coach', name:'حصة جماعية (2 إلى 4 لاعبين)', dur:60, price:900, desc:'حصة لمجموعة صغيرة بنفس الكابتن، يعني من 225 ج للفرد.' }
  ],
  resources: [
    { id:'t_1', name:'ملعب 1 · هارد', title:'أرضية هارد · إضاءة ليلية', rating:4.8, tags:['هارد','ماتشات','إضاءة'], bio:'ملعب المنافسات بأرضية سريعة وتصريف ممتاز.', slots:['08:00','09:00','10:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
    { id:'t_2', name:'ملعب 2 · هارد', title:'أرضية هارد · إضاءة ليلية', rating:4.7, tags:['هارد','تدريب','إضاءة'], bio:'مناسب للحصص والتدريب، وبجانبه ماكينة الكور.', slots:['08:00','09:00','10:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
    { id:'t_3', name:'ملعب 3 · طين', title:'أرضية طين أحمر', rating:4.6, tags:['طين','مبتدئين','رد فعل أبطأ'], bio:'أرضية أهدى على المفاصل وأنسب للمبتدئين والصغار.', slots:['09:00','10:00','11:00','16:00','17:00','18:00','19:00','20:00'] }
  ],
  packages: [
    { name:'باقة 10 ساعات', price:'3,100 ج بدل 3,500', items:['صالحة 60 يوم','أي ملعب','بدون عربون','يمكن مشاركتها'], wa:'السلام عليكم، عايز أعرف تفاصيل باقة 10 ساعات في نادي ريف للتنس' },
    { name:'أكاديمية الصغار', price:'1,400 ج في الشهر', items:['8 حصص جماعية','من 6 لـ14 سنة','مضارب للمبتدئين','تقرير تقدم شهري'], wa:'السلام عليكم، عايز أسجل ابني في أكاديمية التنس في نادي ريف' },
    { name:'اشتراك الأعضاء', price:'900 ج في الشهر', items:['خصم 20% على الملاعب','حجز مبكر 7 أيام','دخول الفرعين','ضيف مجاني كل شهر'], wa:'السلام عليكم، عايز أعرف تفاصيل اشتراك الأعضاء في نادي ريف للتنس' }
  ],
  faq: [
    ['العربون كام وبيتدفع إزاي؟','عربون 25% من سعر الحجز وقت الحجز، والباقي بتدفعه في النادي.'],
    ['أقدر ألغي أو أغيّر الموعد؟','مجانًا لحد 8 ساعات قبل الموعد. بعدها العربون مبيترجعش، وبنقدر نأجل الحجز مرة واحدة.'],
    ['بتأجروا مضارب وكور؟','المضرب بـ 60 ج للساعة، والكور مشمولة في الحصص وبـ 90 ج للعلبة لو بتحجز ملعب لوحده.'],
    ['لو نزل مطر؟','الحجز بيتأجل من غير أي خصم لو الملعب مش صالح للعب.'],
    ['الطين ولا الهارد؟','الهارد أسرع وأنسب للماتشات، والطين أهدى على المفاصل وأنسب للمبتدئين.'],
    ['فيه حصص للصغار؟','أيوه، أكاديمية للصغار من 6 لـ14 سنة، ومعاها حصة تجريبية.'],
    ['فيه مواقف وغرف تغيير؟','أيوه، مواقف مجانية وغرف تغيير وشاور وكافيه صغير.']
  ],
  reviewsEx: [
    { n:'طارق ح.', w:'لاعب أسبوعي', r:5, t:'الملاعب مظبوطة والإضاءة ممتازة. بحجز الصبح بدري وبلاقي المواعيد.' },
    { n:'ريم س.', w:'أكاديمية الصغار', r:5, t:'بنتي بدأت من سنة وتطورت كتير. الكباتن صبورين ومنظمين.' },
    { n:'أمير ع.', w:'حصص خاصة', r:4, t:'الكابتن محترف جدًا، لكن الطين بيتحجز بسرعة فلازم أحجز بدري.' }
  ]
};
