window.VENUE = {
  id: 'vn_hotel_waha', slug: 'hotel', kind: 'فندق', name: 'فندق الواحة',
  tagline: 'إقامة هادية بخدمة بيتية، وإطلالة تريّحك',
  city: 'مدينة تجريبية', area: 'كورنيش النيل', rating: 4.9, reviews: 312,
  currency: 'ج.م', phone: '0100 000 0000', whatsapp: '201000000000',
  email: 'kareeem01000@gmail.com',
  checkIn: '2 م', checkOut: '12 م', hours: 'استقبال 24 ساعة',
  gallery: [IMG.hotel, IMG.room, IMG.fam, IMG.suite, IMG.ter],
  palette: { bg:'#f7f4ee', surface:'#ffffff', ink:'#14201c', muted:'#6d7b74', brand:'#14513f', brand2:'#1f7a5f', accent:'#e8c98a', soft:'#eee8dd', line:'#e3dccd' },
  amenities: ['واي فاي مجاني','مسبح','فطار صباحي','موقف خاص','تكييف','خدمة غرف'],
  policies: { cancelHours: 48, deposit: 0.25, pay: 'الباقي عند الوصول', cancel: 'إلغاء مجاني لحد 48 ساعة قبل الوصول، وبعد كده بتتحسب ليلة واحدة.' },
  units: [
    { id:'u_std', name:'غرفة ستاندرد', cap:2, size:24, base:900, photo:IMG.room, left:5,
      feats:['سرير دبل','تكييف','شاشة 43 بوصة','إفطار مشمول'], view:'على الجنينة',
      desc:'غرفة مريحة بحجم مناسب لشخصين، سرير دبل ومساحة عمل صغيرة، والفطار مشمول.' },
    { id:'u_dlx', name:'غرفة ديلوكس', cap:2, size:30, base:1200, photo:IMG.fam, left:3,
      feats:['سرير كينج','بلكونة','ميني بار','إفطار مشمول'], view:'على المسبح',
      desc:'نفس الراحة بمساحة أكبر وبلكونة صغيرة تطل على المسبح، مناسبة للإقامة الطويلة.' },
    { id:'u_fam', name:'غرفة عائلية', cap:4, size:38, base:1400, photo:IMG.fam, left:2,
      feats:['سريرين','كنبة سرير','حمام واسع','إفطار مشمول'], view:'على الجنينة',
      desc:'غرفة عائلية بسريرين وكنبة سرير، تتسع لأربعة أفراد بمساحة كافية للأطفال.' },
    { id:'u_suite', name:'جناح مطل بحر', cap:3, size:55, base:2100, photo:IMG.suite, left:1,
      feats:['صالة منفصلة','إطلالة بحر','ميني بار','خدمة غرف'], view:'إطلالة بحر مباشرة',
      desc:'جناح بصالة منفصلة وإطلالة بحر مباشرة، مع خدمة غرف وميني بار.' }
  ]
};
