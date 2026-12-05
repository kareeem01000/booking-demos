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
    gallery: ['dental'],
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
    gallery: ['dental'],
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
    gallery: ['dental'],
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
    gallery: ['dental'],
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
    gallery: ['gym','gym2'],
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
    gallery: ['dental'],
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
    gallery: ['dental'],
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
    gallery: ['salon','salon2'],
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
  }
};
