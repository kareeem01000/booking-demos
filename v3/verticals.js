/* verticals.js — catalogue of booking verticals served by book.html?v=<id>.
   Each entry is a full VENUE config for app-slot.js. Images are referenced by
   IMG key name and resolved by book.html at load time. */
window.VERTICALS = {
  derma: {
    id: 'vn_derma', slug: 'derma', mode: 'slot', kind: 'عيادة جلدية', name: 'عيادة الجلدية',
    tagline: 'جلد وشعر وتجميل غير جراحي',
    city: 'مدينة تجريبية', area: 'المهندسين', rating: 4.8, reviews: 356,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الدكتور', unitWord: 'الموعد', anyRes: 'أي دكتور متاح', slotPlural: 'مواعيد متاحة',
    hours: 'السبت للخميس · 11 ص إلى 9 م',
    gallery: ['v_derma'],
    palette: { bg:'#f2f9fa', surface:'#ffffff', ink:'#0f2b33', muted:'#5f7c85', brand:'#0e7f8f', brand2:'#12a3b5', accent:'#a7e8ef', soft:'#e3f2f5', line:'#d6e7eb' },
    amenities: ['تعقيم كامل','أجهزة حديثة','مواعيد بدون انتظار','دفع في العيادة'],
    policies: { cancelHours: 12, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'كشف وتشخيص', dur:30, price:350, desc:'كشف كامل وخطة علاج.' },
      { id:'s2', name:'تنظيف بشرة عميق', dur:60, price:700, desc:'تنظيف وتقشير وترطيب.' },
      { id:'s3', name:'جلسة ليزر', dur:45, price:1200, desc:'جلسة إزالة شعر بالليزر.' },
      { id:'s4', name:'فيلر وبوتوكس', dur:45, price:2500, desc:'حسب المنطقة، استشارة قبل الجلسة.' }
    ],
    resources: [
      { id:'r1', name:'د. هالة سامي', title:'جلدية وتجميل', photo:'dental', rating:4.9, slots:['10:00','10:45','12:00','13:30','15:00','16:30','18:00','19:30'] },
      { id:'r2', name:'د. منى فؤاد', title:'ليزر وبشرة', photo:'dental', rating:4.7, slots:['10:30','11:30','12:30','14:00','16:00','17:30','19:00'] }
    ]
  },
  peds: {
    id: 'vn_peds', slug: 'peds', mode: 'slot', kind: 'عيادة أطفال', name: 'عيادة الأطفال',
    tagline: 'متابعة نمو وتطعيمات في جو مريح للأطفال',
    city: 'مدينة تجريبية', area: 'مدينة نصر', rating: 4.9, reviews: 612,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الدكتور', unitWord: 'الموعد', anyRes: 'أي دكتور متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 10 ص إلى 8 م',
    gallery: ['v_peds'],
    palette: { bg:'#f2f7fb', surface:'#ffffff', ink:'#0d1b2a', muted:'#5a7184', brand:'#0f5c8c', brand2:'#1577b5', accent:'#cfe6f5', soft:'#e7f1f8', line:'#d8e6ef' },
    amenities: ['منطقة ألعاب','تعقيم كامل','مواعيد بدون انتظار'],
    policies: { cancelHours: 12, deposit: 0.2, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'كشف أطفال', dur:30, price:300, desc:'كشف عام ومتابعة.' },
      { id:'s2', name:'متابعة نمو', dur:30, price:250, desc:'قياس النمو والتغذية.' },
      { id:'s3', name:'تطعيم', dur:20, price:200, desc:'تطعيم حسب جدول وزارة الصحة.' }
    ],
    resources: [
      { id:'r1', name:'د. أحمد شريف', title:'أطفال وحديثي الولادة', photo:'dental', rating:4.9, slots:['10:00','10:45','12:00','13:30','15:00','16:30','18:00','19:30'] },
      { id:'r2', name:'د. سلمى ناصر', title:'تغذية ونمو', photo:'dental', rating:4.8, slots:['10:30','11:30','12:30','14:00','16:00','17:30','19:00'] }
    ]
  },
  ophtha: {
    id: 'vn_ophtha', slug: 'ophtha', mode: 'slot', kind: 'عيادة عيون', name: 'عيادة النور للعيون',
    tagline: 'فحوصات نظر وقياس نظر بأجهزة حديثة',
    city: 'مدينة تجريبية', area: 'الدقي', rating: 4.7, reviews: 289,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الدكتور', unitWord: 'الموعد', anyRes: 'أي دكتور متاح', slotPlural: 'مواعيد متاحة',
    hours: 'السبت للخميس · 10 ص إلى 7 م',
    gallery: ['v_ophtha'],
    palette: { bg:'#f4f6f8', surface:'#ffffff', ink:'#141a1f', muted:'#66727c', brand:'#2f4858', brand2:'#456b82', accent:'#d9e4ec', soft:'#eaf0f4', line:'#dbe4ea' },
    amenities: ['أجهزة حديثة','تعقيم كامل','دفع في العيادة'],
    policies: { cancelHours: 12, deposit: 0.2, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'كشف نظر', dur:30, price:300, desc:'كشف وقياس نظر.' },
      { id:'s2', name:'قياس ضغط العين', dur:20, price:200, desc:'فحص ضغط العين.' },
      { id:'s3', name:'فحص شبكية', dur:45, price:600, desc:'فحص قاع العين.' }
    ],
    resources: [
      { id:'r1', name:'د. طارق منير', title:'عيون وليزر', photo:'dental', rating:4.7, slots:['10:00','10:45','12:00','13:30','15:00','16:30','18:00','19:30'] },
      { id:'r2', name:'د. ياسمين عادل', title:'شبكية', photo:'dental', rating:4.8, slots:['10:30','11:30','12:30','14:00','16:00','17:30','19:00'] }
    ]
  },
  obgyn: {
    id: 'vn_obgyn', slug: 'obgyn', mode: 'slot', kind: 'عيادة نساء وتوليد', name: 'عيادة المرأة',
    tagline: 'متابعة حمل وسونار مع دكاترة متخصصين',
    city: 'مدينة تجريبية', area: 'مصر الجديدة', rating: 4.9, reviews: 431,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الدكتورة', unitWord: 'الموعد', anyRes: 'أي دكتورة متاحة', slotPlural: 'مواعيد متاحة',
    hours: 'السبت للخميس · 12 ظ إلى 8 م',
    gallery: ['v_obgyn'],
    palette: { bg:'#fbf5f7', surface:'#ffffff', ink:'#2a1620', muted:'#7d6470', brand:'#8c2f5a', brand2:'#b8407a', accent:'#f6d6e4', soft:'#fbeaf1', line:'#efdbe4' },
    amenities: ['خصوصية كاملة','سونار حديث','مواعيد بدون انتظار'],
    policies: { cancelHours: 12, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'كشف نساء', dur:30, price:400, desc:'كشف ومتابعة.' },
      { id:'s2', name:'متابعة حمل', dur:30, price:350, desc:'متابعة دورية للحمل.' },
      { id:'s3', name:'سونار', dur:30, price:500, desc:'سونار رباعي الأبعاد.' }
    ],
    resources: [
      { id:'r1', name:'د. هدى كامل', title:'نساء وتوليد', photo:'dental', rating:4.9, slots:['10:00','10:45','12:00','13:30','15:00','16:30','18:00','19:30'] },
      { id:'r2', name:'د. رانيا سمير', title:'متابعة حمل', photo:'dental', rating:4.8, slots:['10:30','11:30','12:30','14:00','16:00','17:30','19:00'] }
    ]
  },
  physio: {
    id: 'vn_physio', slug: 'physio', mode: 'slot', kind: 'مركز علاج طبيعي', name: 'مركز الحركة',
    tagline: 'تأهيل وعلاج طبيعي بجلسات فردية',
    city: 'مدينة تجريبية', area: 'المعادي', rating: 4.8, reviews: 174,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الأخصائي', unitWord: 'الموعد', anyRes: 'أي أخصائي متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 9 ص إلى 10 م',
    gallery: ['v_physio'],
    palette: { bg:'#f3f8f4', surface:'#ffffff', ink:'#12241a', muted:'#5d7a68', brand:'#1d6b3f', brand2:'#2a8f57', accent:'#d3eedd', soft:'#e8f4ec', line:'#d9e8df' },
    amenities: ['أجهزة تأهيل','غرف خاصة','مواعيد مرنة'],
    policies: { cancelHours: 6, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'جلسة علاج طبيعي', dur:45, price:400, desc:'تقييم وخطة علاج.' },
      { id:'s2', name:'مساج علاجي', dur:45, price:350, desc:'مساج عضلي علاجي.' },
      { id:'s3', name:'تأهيل بعد إصابة', dur:60, price:500, desc:'برنامج تأهيل تدريجي.' }
    ],
    resources: [
      { id:'r1', name:'أ. كريم فتحي', title:'تأهيل وإصابات', photo:'gym', rating:4.8, slots:['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'] },
      { id:'r2', name:'أ. سارة علي', title:'علاج طبيعي', photo:'gym', rating:4.7, slots:['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'] }
    ]
  },
  vet: {
    id: 'vn_vet', slug: 'vet', mode: 'slot', kind: 'عيادة بيطرية', name: 'عيادة الحيوانات الأليفة',
    tagline: 'كشف وتطعيم ورعاية للقطط والكلاب',
    city: 'مدينة تجريبية', area: 'الشيخ زايد', rating: 4.8, reviews: 203,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الطبيب', unitWord: 'الموعد', anyRes: 'أي طبيب متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 10 ص إلى 10 م',
    gallery: ['v_vet'],
    palette: { bg:'#fbf8f2', surface:'#ffffff', ink:'#241a10', muted:'#7a6a58', brand:'#7a4a1e', brand2:'#a5692c', accent:'#f0dcc2', soft:'#f8eede', line:'#ecdfcd' },
    amenities: ['غرفة عمليات','حجز طوارئ','مواعيد بدون انتظار'],
    policies: { cancelHours: 6, deposit: 0.2, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'كشف بيطري', dur:30, price:250, desc:'كشف عام.' },
      { id:'s2', name:'تطعيم', dur:20, price:300, desc:'تطعيمات دورية.' },
      { id:'s3', name:'حلاقة وتنظيف', dur:60, price:400, desc:'حلاقة وتنظيف كامل.' }
    ],
    resources: [
      { id:'r1', name:'د. عمر بيطري', title:'باطنة وجراحة', photo:'dental', rating:4.8, slots:['10:00','10:45','12:00','13:30','15:00','16:30','18:00','19:30'] },
      { id:'r2', name:'د. ليلى بيطرية', title:'تطعيمات', photo:'dental', rating:4.7, slots:['10:30','11:30','12:30','14:00','16:00','17:30','19:00'] }
    ]
  },
  lab: {
    id: 'vn_lab', slug: 'lab', mode: 'slot', kind: 'معمل تحاليل وأشعة', name: 'معمل التحاليل',
    tagline: 'تحاليل وأشعة بنتائج على الإيميل',
    city: 'مدينة تجريبية', area: 'وسط البلد', rating: 4.6, reviews: 521,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الفرع', unitWord: 'الموعد', anyRes: 'أي فرع متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 8 ص إلى 10 م',
    gallery: ['v_lab'],
    palette: { bg:'#f2f9fa', surface:'#ffffff', ink:'#0f2b33', muted:'#5f7c85', brand:'#0e7f8f', brand2:'#12a3b5', accent:'#a7e8ef', soft:'#e3f2f5', line:'#d6e7eb' },
    amenities: ['سحب عينة في البيت','نتائج على الإيميل','بدون صيام لبعض التحاليل'],
    policies: { cancelHours: 3, deposit: 0, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 3 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'تحليل دم شامل', dur:15, price:450, desc:'صورة دم كاملة ووظائف.' },
      { id:'s2', name:'أشعة سينية', dur:20, price:300, desc:'أشعة عادية.' },
      { id:'s3', name:'سونار بطن', dur:30, price:600, desc:'سونار تشخيصي.' },
      { id:'s4', name:'تحليل سكر', dur:10, price:120, desc:'سكر صائم.' }
    ],
    resources: [
      { id:'r1', name:'فرع وسط البلد', title:'تحاليل وأشعة', photo:'dental', rating:4.6, slots:['08:00','09:00','10:00','11:00','12:00','14:00','16:00','18:00'] },
      { id:'r2', name:'فرع المعادي', title:'تحاليل فقط', photo:'dental', rating:4.5, slots:['09:00','10:00','11:00','12:00','17:00','18:00','19:00'] }
    ]
  },
  barber: {
    id: 'vn_barber', slug: 'barber', mode: 'slot', kind: 'صالون رجالي', name: 'حلاقة الرجالة',
    tagline: 'قص وحلاقة وتنظيف بشرة بمواعيد',
    city: 'مدينة تجريبية', area: 'شبرا', rating: 4.7, reviews: 318,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الحلاق', unitWord: 'الموعد', anyRes: 'أي حلاق متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 11 ص إلى 12 ص',
    gallery: ['v_barber'],
    palette: { bg:'#f4f6f8', surface:'#ffffff', ink:'#141a1f', muted:'#66727c', brand:'#2f4858', brand2:'#456b82', accent:'#d9e4ec', soft:'#eaf0f4', line:'#dbe4ea' },
    amenities: ['مكيف','منتجات أصلية','بدون انتظار'],
    policies: { cancelHours: 4, deposit: 0.15, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 4 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'قص شعر', dur:30, price:150, desc:'قص وتصفيف.' },
      { id:'s2', name:'حلاقة ذقن', dur:20, price:100, desc:'حلاقة بالموس.' },
      { id:'s3', name:'تنظيف بشرة', dur:30, price:200, desc:'تنظيف وتقشير.' },
      { id:'s4', name:'قص + ذقن', dur:45, price:220, desc:'باقة كاملة.' }
    ],
    resources: [
      { id:'r1', name:'حلاق أحمد', title:'قص وحلاقة', photo:'salon', rating:4.7, slots:['16:00','17:00','18:00','19:00','20:00','21:00','22:00'] },
      { id:'r2', name:'حلاق مصطفى', title:'تنظيف بشرة', photo:'salon', rating:4.6, slots:['12:00','13:00','15:00','17:00','19:00','21:00'] }
    ]
  },
  spa: {
    id: 'vn_spa', slug: 'spa', mode: 'slot', kind: 'سبا ومساج', name: 'سبا الاسترخاء',
    tagline: 'مساج وحمام مغربي في مكان هادي',
    city: 'مدينة تجريبية', area: 'التجمع الخامس', rating: 4.8, reviews: 264,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الأخصائي', unitWord: 'الموعد', anyRes: 'أي أخصائي متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 11 ص إلى 11 م',
    gallery: ['v_spa'],
    palette: { bg:'#fbf5f7', surface:'#ffffff', ink:'#2a1620', muted:'#7d6470', brand:'#8c2f5a', brand2:'#b8407a', accent:'#f6d6e4', soft:'#fbeaf1', line:'#efdbe4' },
    amenities: ['غرف خاصة','منتجات طبيعية','بخار وساونا'],
    policies: { cancelHours: 6, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'مساج استرخائي', dur:60, price:450, desc:'مساج كامل للجسم.' },
      { id:'s2', name:'مساج بالأحجار الساخنة', dur:90, price:650, desc:'مساج علاجي بالأحجار.' },
      { id:'s3', name:'حمام مغربي', dur:60, price:500, desc:'حمام مغربي كامل مع صابون مغربي.' }
    ],
    resources: [
      { id:'r1', name:'أ. هبة · مساج', title:'مساج استرخائي', photo:'salon', rating:4.8, slots:['11:00','12:30','14:00','16:00','17:30','19:00','20:30','22:00'] },
      { id:'r2', name:'أ. منى · سبا', title:'حمام مغربي ومساج', photo:'salon2', rating:4.7, slots:['11:30','13:00','15:00','17:00','18:30','20:00'] }
    ]
  },
  academy: {
    id: 'vn_academy', slug: 'academy', mode: 'slot', kind: 'أكاديمية رياضية', name: 'أكاديمية المواهب',
    tagline: 'تدريب كرة قدم للناشئين بمدربين معتمدين',
    city: 'مدينة تجريبية', area: '6 أكتوبر', rating: 4.7, reviews: 148,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'المدرب', unitWord: 'الموعد', anyRes: 'أي مدرب متاح', slotPlural: 'مواعيد متاحة',
    hours: 'السبت للخميس · 3 م إلى 8 م',
    gallery: ['v_academy'],
    palette: { bg:'#f3f8f4', surface:'#ffffff', ink:'#12241a', muted:'#5d7a68', brand:'#1d6b3f', brand2:'#2a8f57', accent:'#d3eedd', soft:'#e8f4ec', line:'#d9e8df' },
    amenities: ['ملعب عشب صناعي','غرفة تغيير','كافتيريا'],
    policies: { cancelHours: 6, deposit: 0.2, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 6 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'حصة تدريب ناشئين', dur:60, price:150, desc:'تدريب أساسيات الكرة.' },
      { id:'s2', name:'تجربة مجانية', dur:45, price:0, desc:'حصة تجربة للتقييم.' },
      { id:'s3', name:'معسكر تدريبي', dur:120, price:250, desc:'تدريب مكثف.' }
    ],
    resources: [
      { id:'r1', name:'كابتن حسام', title:'تحت 12 سنة', photo:'gym', rating:4.7, slots:['15:00','16:00','17:00','18:00','19:00'] },
      { id:'r2', name:'كابتن يوسف', title:'تحت 16 سنة', photo:'gym2', rating:4.6, slots:['16:00','17:00','18:00','19:00','20:00'] }
    ]
  },
  trainer: {
    id: 'vn_trainer', slug: 'trainer', mode: 'slot', kind: 'مدرب شخصي', name: 'كوتش شخصي',
    tagline: 'تدريب فردي ببرنامج وغذاء',
    city: 'مدينة تجريبية', area: 'المعادي', rating: 4.9, reviews: 96,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'المدرب', unitWord: 'الموعد', anyRes: 'أي مدرب متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 6 ص إلى 10 م',
    gallery: ['v_trainer'],
    palette: { bg:'#f3f8f4', surface:'#ffffff', ink:'#12241a', muted:'#5d7a68', brand:'#1d6b3f', brand2:'#2a8f57', accent:'#d3eedd', soft:'#e8f4ec', line:'#d9e8df' },
    amenities: ['برنامج مخصص','متابعة أسبوعية','قياسات دورية'],
    policies: { cancelHours: 4, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 4 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'حصة تدريب فردي', dur:60, price:300, desc:'حصة كاملة مع المدرب.' },
      { id:'s2', name:'باقة 4 حصص', dur:60, price:1000, desc:'أربع حصص بخصم.' },
      { id:'s3', name:'خطة تغذية', dur:30, price:200, desc:'خطة أكل مع المتابعة.' }
    ],
    resources: [
      { id:'r1', name:'كوتش عمر', title:'قوة ولياقة', photo:'gym', rating:4.9, slots:['06:00','07:00','08:00','17:00','18:00','19:00','20:00','21:00'] },
      { id:'r2', name:'كوتش مها', title:'لياقة ووزن', photo:'gym2', rating:4.8, slots:['08:00','09:00','10:00','17:00','18:00','20:00'] }
    ]
  },
  tennis: {
    id: 'vn_tennis', slug: 'tennis', mode: 'slot', kind: 'ملاعب تنس', name: 'ملاعب التنس',
    tagline: 'ملعب تنس أرضي بإضاءة ليلية',
    city: 'مدينة تجريبية', area: 'الشيخ زايد', rating: 4.6, reviews: 84,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الملعب', unitWord: 'الموعد', anyRes: 'أي ملعب متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 8 ص إلى 11 م',
    gallery: ['v_tennis'],
    palette: { bg:'#f3f8f4', surface:'#ffffff', ink:'#12241a', muted:'#5d7a68', brand:'#1d6b3f', brand2:'#2a8f57', accent:'#d3eedd', soft:'#e8f4ec', line:'#d9e8df' },
    amenities: ['إضاءة ليلية','مواقف','غرف تغيير'],
    policies: { cancelHours: 4, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 4 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'ساعة لعب', dur:60, price:450, desc:'ساعة على الملعب.' },
      { id:'s2', name:'ساعة ونص', dur:90, price:600, desc:'ساعة ونص مع الكرات.' },
      { id:'s3', name:'تدريب مع مدرب', dur:60, price:700, desc:'حصة مع مدرب تنس.' }
    ],
    resources: [
      { id:'r1', name:'ملعب 1', title:'تنس أرضي', photo:'court', rating:4.6, slots:['08:00','09:00','10:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
      { id:'r2', name:'ملعب 2', title:'تنس أرضي', photo:'court2', rating:4.5, slots:['09:00','10:00','11:00','17:00','18:00','19:00','20:00','21:00'] }
    ]
  },
  cafe: {
    id: 'vn_cafe', slug: 'cafe', mode: 'slot', kind: 'كافيه', name: 'كافيه الرصيف',
    tagline: 'قهوة مختصة وحلويات في جو هادي',
    city: 'مدينة تجريبية', area: 'الزمالك', rating: 4.7, reviews: 512,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'المكان', unitWord: 'الموعد', anyRes: 'أي مكان متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 8 ص إلى 2 ص',
    gallery: ['v_cafe'],
    palette: { bg:'#fbf8f2', surface:'#ffffff', ink:'#241a10', muted:'#7a6a58', brand:'#7a4a1e', brand2:'#a5692c', accent:'#f0dcc2', soft:'#f8eede', line:'#ecdfcd' },
    amenities: ['واي فاي','تراس','حلويات طازة'],
    policies: { cancelHours: 3, deposit: 0, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 3 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'طاولة لشخصين', dur:60, price:0, desc:'طاولة لشخصين.' },
      { id:'s2', name:'طاولة 4 أفراد', dur:90, price:0, desc:'طاولة لأربعة.' },
      { id:'s3', name:'طاولة شلة 6', dur:120, price:0, desc:'طاولة لستة أفراد.' }
    ],
    resources: [
      { id:'r1', name:'الصالة الداخلية', title:'جلسة داخلية', photo:'resto', rating:4.7, slots:['08:00','10:00','12:00','14:00','16:00','18:00','20:00','22:00'] },
      { id:'r2', name:'التراس', title:'جلسة خارجية', photo:'resto2', rating:4.8, slots:['09:00','11:00','13:00','15:00','17:00','19:00','21:00'] }
    ]
  },
  gaming: {
    id: 'vn_gaming', slug: 'gaming', mode: 'slot', kind: 'بلايستيشن وجيمنج كافيه', name: 'جيمنج زون',
    tagline: 'أجهزة بلايستيشن وشاشات كبيرة',
    city: 'مدينة تجريبية', area: 'مدينة نصر', rating: 4.6, reviews: 231,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الجهاز', unitWord: 'الموعد', anyRes: 'أي جهاز متاح', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 12 ظ إلى 2 ص',
    gallery: ['v_gaming'],
    palette: { bg:'#f7f5fb', surface:'#ffffff', ink:'#1d1730', muted:'#6b6280', brand:'#4a2f8c', brand2:'#6a4bb8', accent:'#e0d7f6', soft:'#efeaf9', line:'#e2dbf0' },
    amenities: ['واي فاي سريع','مشروبات','مكيف'],
    policies: { cancelHours: 2, deposit: 0.2, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 2 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'ساعة لعب', dur:60, price:80, desc:'ساعة على الجهاز.' },
      { id:'s2', name:'ساعتين', dur:120, price:150, desc:'ساعتين متتاليتين.' },
      { id:'s3', name:'باقة 3 ساعات', dur:180, price:200, desc:'ثلاث ساعات.' }
    ],
    resources: [
      { id:'r1', name:'جهاز PS5 · 1', title:'شاشة 55 بوصة', photo:'resto', rating:4.6, slots:['12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'] },
      { id:'r2', name:'جهاز PS5 · 2', title:'شاشة 55 بوصة', photo:'resto2', rating:4.6, slots:['13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'] },
      { id:'r3', name:'غرفة VIP', title:'4 أجهزة', photo:'resto', rating:4.8, slots:['16:00','18:00','20:00','22:00'] }
    ]
  },
  hall: {
    id: 'vn_hall', slug: 'hall', mode: 'slot', kind: 'قاعة أفراح ومناسبات', name: 'قاعة الدار',
    tagline: 'قاعة أفراح ومناسبات بتجهيز كامل',
    city: 'مدينة تجريبية', area: 'طريق مصر إسكندرية', rating: 4.8, reviews: 127,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'القاعة', unitWord: 'الموعد', anyRes: 'أي قاعة متاحة', slotPlural: 'مواعيد متاحة',
    hours: 'يوميًا · 12 ظ إلى 2 ص',
    gallery: ['v_hall'],
    palette: { bg:'#fbf8f2', surface:'#ffffff', ink:'#241a10', muted:'#7a6a58', brand:'#7a4a1e', brand2:'#a5692c', accent:'#f0dcc2', soft:'#f8eede', line:'#ecdfcd' },
    amenities: ['تجهيز كامل','مواقف كبيرة','كوشة وديكور'],
    policies: { cancelHours: 48, deposit: 0.25, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 48 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'حجز 4 ساعات', dur:240, price:8000, desc:'قاعة مع تجهيز أساسي.' },
      { id:'s2', name:'حجز 8 ساعات', dur:480, price:14000, desc:'قاعة كاملة لليوم.' },
      { id:'s3', name:'معاينة القاعة', dur:45, price:0, desc:'زيارة معاينة مجانية.' }
    ],
    resources: [
      { id:'r1', name:'القاعة الكبيرة', title:'لحد 300 فرد', photo:'resto', rating:4.8, slots:['12:00','16:00','20:00'] },
      { id:'r2', name:'القاعة الصغيرة', title:'لحد 120 فرد', photo:'resto2', rating:4.6, slots:['13:00','17:00','21:00'] }
    ]
  },
  chalet: {
    id: 'vn_chalet', slug: 'chalet', mode: 'slot', kind: 'شاليهات وشقق مفروشة', name: 'شاليهات البحر',
    tagline: 'إقامة قصيرة على البحر بشاليهات وشقق',
    city: 'مدينة تجريبية', area: 'العين السخنة', rating: 4.6, reviews: 342,
    currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000', email: 'kareeem01000@gmail.com',
    checkIn: 'الموعد', checkOut: '', resWord: 'الوحدة', unitWord: 'الموعد', anyRes: 'أي وحدة متاحة', slotPlural: 'مواعيد متاحة',
    hours: 'استلام 2 م · تسليم 12 ظ',
    gallery: ['v_chalet'],
    palette: { bg:'#f2f7fb', surface:'#ffffff', ink:'#0d1b2a', muted:'#5a7184', brand:'#0f5c8c', brand2:'#1577b5', accent:'#cfe6f5', soft:'#e7f1f8', line:'#d8e6ef' },
    amenities: ['إطلالة بحر','مسبح','مطبخ مجهز'],
    policies: { cancelHours: 72, deposit: 0.3, pay: 'الباقي في المكان', cancel: 'إلغاء أو تغيير الموعد مجاني لحد 72 ساعة قبل الموعد.' },
    services: [
      { id:'s1', name:'ليلة إقامة', dur:1440, price:1800, desc:'سعر الليلة في الموسم العادي.' }
    ],
    resources: [
      { id:'r1', name:'شاليه 1', title:'غرفتين · لحد 5 أفراد', photo:'hotel', rating:4.6, slots:['14:00'] },
      { id:'r2', name:'شاليه 2', title:'3 غرف · لحد 7 أفراد', photo:'room', rating:4.7, slots:['14:00'] },
      { id:'r3', name:'شقة مفروشة', title:'غرفة · لحد 3 أفراد', photo:'room', rating:4.4, slots:['15:00'] }
    ],
    units: [
      { id:'u1', name:'شاليه 1', size:60, cap:5, view:'إطلالة بحر', feats:['مسبح مشترك','مطبخ مجهز','تكييف','واي فاي'], desc:'شاليه غرفتين وصالة، قريب من البحر.', base_price:1800, photo:'hotel' },
      { id:'u2', name:'شاليه 2', size:85, cap:7, view:'إطلالة بحر مباشرة', feats:['مسبح خاص','3 غرف','تكييف','شرفة'], desc:'شاليه كبير للعائلات.', base_price:2600, photo:'room' },
      { id:'u3', name:'شقة مفروشة', size:45, cap:3, view:'حديقة', feats:['مطبخ','تكييف','واي فاي'], desc:'شقة صغيرة مناسبة لفردين أو ثلاثة.', base_price:900, photo:'room' }
    ],
  }
};
