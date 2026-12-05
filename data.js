var EMAIL_TO = 'kareeem01000@gmail.com';
var WA = '201000000000', PH = '0100 000 0000';
var VERTICALS = [
{ key: 'hotel', mode: 'range', name: 'فندق الواحة', tagline: 'إقامة هادية بخدمة بيتية، وإطلالة تريّحك', kind: 'فندق', city: 'مدينة تجريبية', rating: '4.9', reviews: 312, hero: IMG.hotel,
  whatsapp: WA, phone: PH, itemLabel: 'الغرفة', itemsTitle: 'اختار غرفتك', cta: 'احجز غرفتك', noteLabel: 'طلبات خاصة (اختياري)', qtyLabel: 'عدد الضيوف', qtyMax: 4, qtyDefault: 2,
  hours: 'الدخول 2 ظهرا · الخروج 12 ظهرا', unitWord: 'ليلة', photo: true, weekendUp: 1.15,
  facts: ['إفطار مشمول', 'واي فاي سريع', 'حمام سباحة'],
  items: [
    { id: 'std', name: 'غرفة ستاندرد', blurb: 'سرير دبل، تكييف، شاشة، إفطار مشمول', price: 900, tags: ['25 م²', 'سرير دبل', 'إفطار'], img: IMG.room, unit: 'لليلة', sub: 'تكفي 2' },
    { id: 'fam', name: 'غرفة عائلية', blurb: 'سريرين وكنبة وبلكونة، مساحة للأسرة', price: 1400, tags: ['38 م²', 'بلكونة', 'إفطار'], img: IMG.fam, unit: 'لليلة', sub: 'تكفي 4' },
    { id: 'suite', name: 'جناح مطل', blurb: 'غرفة نوم وصالة بإطلالة مفتوحة', price: 2100, tags: ['55 م²', 'إطلالة', 'صالة'], img: IMG.suite, unit: 'لليلة', sub: 'تكفي 3' } ],
  theme: { '--bg': '#f7f3ea', '--surface': '#ffffff', '--ink': '#1b2a26', '--muted': '#6e7873', '--brand': '#0e4a47', '--brand-2': '#1b6b66', '--brand-ink': '#ffffff', '--accent': '#c79a45', '--line': '#e7dfcf', '--soft': '#efe8d8', '--radius': '20px', '--display': '"El Messiri","Tajawal",serif', '--body': '"Tajawal","Cairo",system-ui,sans-serif', '--dw': '700' } },
{ key: 'dental', mode: 'slot', name: 'عيادة ابتسامة', tagline: 'طب وتجميل الأسنان بأحدث الأجهزة', kind: 'عيادة أسنان', city: 'مدينة تجريبية', rating: '4.9', reviews: 540, hero: IMG.dental,
  whatsapp: WA, phone: PH, itemLabel: 'الخدمة', itemsTitle: 'عايز تحجز إيه؟', cta: 'احجز كشف', noteLabel: 'اكتب شكواك باختصار (اختياري)',
  optionLabel: 'الدكتور', options: ['أي دكتور متاح', 'د. منى الشريف', 'د. أحمد سمير', 'د. ياسر فؤاد'], qtyLabel: 'عدد المرضى', qtyMax: 3, qtyDefault: 1,
  open: 10, close: 20, step: 30, closedDays: [5], hours: 'السبت للخميس · 10 ص إلى 8 م', facts: ['أجهزة معقمة', 'بدون ألم', 'تقسيط متاح'],
  items: [
    { id: 'exam', ic: 'tooth', name: 'كشف وتشخيص', blurb: 'كشف كامل وأشعة بانوراما وخطة علاج', price: 300, tags: ['30 دقيقة'] },
    { id: 'clean', ic: 'sparkle', name: 'تنظيف وتلميع', blurb: 'إزالة الجير والتصبغات وتلميع', price: 500, tags: ['45 دقيقة'] },
    { id: 'fill', ic: 'drop', name: 'حشو تجميلي', blurb: 'حشو بلون السن الطبيعي', price: 700, tags: ['60 دقيقة'] },
    { id: 'white', ic: 'sparkle', name: 'تبييض بالليزر', blurb: 'جلسة واحدة داخل العيادة', price: 1800, tags: ['90 دقيقة'], hot: 'الأكثر طلبا' } ],
  theme: { '--bg': '#f2f9fa', '--surface': '#ffffff', '--ink': '#0c2b34', '--muted': '#5b7782', '--brand': '#0a8ea3', '--brand-2': '#12b3c4', '--brand-ink': '#ffffff', '--accent': '#16c1a2', '--line': '#d8eaee', '--soft': '#e6f3f6', '--radius': '16px', '--display': '"IBM Plex Sans Arabic","Cairo",sans-serif', '--body': '"IBM Plex Sans Arabic","Cairo",sans-serif', '--dw': '700' } },
{ key: 'salon', mode: 'slot', name: 'صالون لمسة', tagline: 'شعر وجمال بأيد محترفة وخامات أصلية', kind: 'صالون', city: 'مدينة تجريبية', rating: '4.8', reviews: 421, hero: IMG.salon,
  whatsapp: WA, phone: PH, itemLabel: 'الخدمة', itemsTitle: 'اختاري خدمتك', cta: 'احجزي موعدك', noteLabel: 'ملاحظات (اختياري)',
  optionLabel: 'الخبيرة', options: ['أي خبيرة متاحة', 'هبة', 'سلمى', 'نورهان'], qtyLabel: 'عدد الأشخاص', qtyMax: 4, qtyDefault: 1,
  open: 11, close: 21, step: 30, closedDays: [], hours: 'كل يوم · 11 ص إلى 9 م', facts: ['خامات أصلية', 'خبيرات متخصصات', 'عقم كامل'],
  items: [
    { id: 'cut', ic: 'scissors', name: 'قص وتسريح', blurb: 'قص حسب شكل الوجه مع سشوار', price: 350, tags: ['45 دقيقة'] },
    { id: 'color', ic: 'drop', name: 'صبغة كاملة', blurb: 'ألوان أصلية مع علاج مرافق', price: 1200, tags: ['2 ساعة'], hot: 'الأكثر طلبا' },
    { id: 'protein', ic: 'sparkle', name: 'بروتين وفرد', blurb: 'علاج للشعر التالف وتنعيم', price: 1800, tags: ['3 ساعات'] },
    { id: 'nails', ic: 'lotus', name: 'مانيكير وباديكير', blurb: 'عناية كاملة بالأظافر', price: 450, tags: ['60 دقيقة'] } ],
  theme: { '--bg': '#fcf3f1', '--surface': '#ffffff', '--ink': '#3a2430', '--muted': '#8c6f79', '--brand': '#b0386a', '--brand-2': '#d6658f', '--brand-ink': '#ffffff', '--accent': '#d4a24c', '--line': '#f0dcdc', '--soft': '#f9e6e6', '--radius': '24px', '--display': '"Aref Ruqaa","Cairo",serif', '--body': '"Cairo","Tajawal",sans-serif', '--dw': '700' } },
{ key: 'gym', mode: 'slot', name: 'جيم بلس', tagline: 'تمرن بجد. إحنا معاك في كل تكرار', kind: 'جيم', city: 'مدينة تجريبية', rating: '4.8', reviews: 268, hero: IMG.gym,
  whatsapp: WA, phone: PH, itemLabel: 'الحصة', itemsTitle: 'اختار حصتك', cta: 'احجز حصة', noteLabel: 'هدفك من التمرين (اختياري)',
  optionLabel: 'المدرب', options: ['أي مدرب متاح', 'كابتن عمر', 'كابتن ياسمين', 'كابتن خالد'], qtyLabel: 'عدد المتدربين', qtyMax: 4, qtyDefault: 1,
  open: 7, close: 22, step: 60, closedDays: [], hours: 'كل يوم · 7 ص إلى 10 م', facts: ['أجهزة حديثة', 'مدربين معتمدين', 'ونش وحمام'],
  items: [
    { id: 'pt', ic: 'dumbbell', name: 'تدريب شخصي', blurb: 'حصة واحدة مع مدرب خاص', price: 400, tags: ['60 دقيقة', 'شدة متوسطة'], lvl: 2 },
    { id: 'cross', ic: 'flame', name: 'كلاس كروس فيت', blurb: 'تمرين جماعي عالي الشدة', price: 200, tags: ['جماعي', '45 دقيقة'], lvl: 3, hot: 'الأكثر طلبا' },
    { id: 'yoga', ic: 'lotus', name: 'كلاس يوجا', blurb: 'مرونة وتنفس وهدوء', price: 180, tags: ['جماعي', '60 دقيقة'], lvl: 1 },
    { id: 'day', ic: 'ticket', name: 'يوم دخول', blurb: 'استخدام الجيم مرة واحدة', price: 120, tags: ['يوم كامل'], lvl: 1 } ],
  theme: { '--bg': '#0e0f12', '--surface': '#17191e', '--ink': '#f5f5f6', '--muted': '#9b9ea8', '--brand': '#ff6a1a', '--brand-2': '#ff8a3d', '--brand-ink': '#120a04', '--accent': '#ffd1a8', '--line': '#2a2d35', '--soft': '#20232a', '--radius': '12px', '--display': '"Changa","Cairo",sans-serif', '--body': '"Cairo","Tajawal",sans-serif', '--dw': '800' } },
{ key: 'court', mode: 'slot', name: 'ملاعب الأبطال', tagline: 'بادل وكورة خماسي. احجز ملعبك في ثواني', kind: 'ملاعب', city: 'مدينة تجريبية', rating: '4.7', reviews: 389, hero: IMG.court,
  whatsapp: WA, phone: PH, itemLabel: 'الملعب', itemsTitle: 'اختار الملعب', cta: 'احجز ملعب', noteLabel: 'ملاحظات (اختياري)', qtyLabel: 'عدد اللاعبين', qtyMax: 10, qtyDefault: 4, photo: true,
  open: 9, close: 24, step: 90, closedDays: [], hours: 'كل يوم · 9 ص إلى 12 بالليل · الحصة ساعة ونص', facts: ['إضاءة ليلية', 'تأجير راكيت', 'كافيتريا'], peakFrom: 18, peakExtra: 150,
  items: [
    { id: 'p1', name: 'ملعب بادل 1', blurb: 'بانورامي، أرضية زرقاء، إضاءة ليلية', price: 500, tags: ['بادل', '4 لاعبين'], img: IMG.court, unit: 'للحصة' },
    { id: 'p2', name: 'ملعب بادل 2', blurb: 'مكشوف، زجاج كامل، جلسة تفرج', price: 500, tags: ['بادل', 'مكشوف'], img: IMG.p2, unit: 'للحصة' },
    { id: 'f5', name: 'ملعب خماسي', blurb: 'نجيلة صناعية، 5 ضد 5', price: 700, tags: ['كورة', '10 لاعبين'], img: IMG.f5, unit: 'للحصة' } ],
  theme: { '--bg': '#eef4ff', '--surface': '#ffffff', '--ink': '#0b2142', '--muted': '#5a6f90', '--brand': '#1456d6', '--brand-2': '#3b82f6', '--brand-ink': '#ffffff', '--accent': '#c5f03c', '--line': '#d6e2f6', '--soft': '#e3ecfb', '--radius': '18px', '--display': '"Readex Pro","Cairo",sans-serif', '--body': '"Readex Pro","Cairo",sans-serif', '--dw': '700' } },
{ key: 'resto', mode: 'slot', name: 'مطعم الدار', tagline: 'أكل بيتي وجلسة تتعاد', kind: 'مطعم', city: 'مدينة تجريبية', rating: '4.8', reviews: 702, hero: IMG.resto,
  whatsapp: WA, phone: PH, itemLabel: 'المكان', itemsTitle: 'تفضل تقعد فين؟', cta: 'احجز طاولة', noteLabel: 'مناسبة أو طلب خاص (اختياري)', qtyLabel: 'عدد الأفراد', qtyMax: 12, qtyDefault: 2, photo: true,
  open: 13, close: 23, step: 60, closedDays: [], hours: 'كل يوم · 1 ظهرا إلى 11 بالليل', facts: ['مشويات على الفحم', 'مناسب للعائلات', 'ركن VIP'],
  items: [
    { id: 'in', name: 'الصالة الداخلية', blurb: 'مكيفة وهادية، مناسبة للعائلات', price: 0, tags: ['تكييف', 'هادي'], img: IMG.resto, unit: 'الحجز مجاني' },
    { id: 'ter', name: 'التراس الخارجي', blurb: 'جلسة مفتوحة بإضاءة المغرب', price: 0, tags: ['هواء طلق', 'المغرب'], img: IMG.ter, unit: 'الحجز مجاني' },
    { id: 'vip', name: 'ركن VIP خاص', blurb: 'للمناسبات والتجمعات العائلية', price: 300, tags: ['خصوصية', 'حتى 12 فرد'], img: IMG.vip, unit: 'حد أدنى للركن' } ],
  theme: { '--bg': '#fbf4ea', '--surface': '#ffffff', '--ink': '#34201a', '--muted': '#88695c', '--brand': '#9d3b1b', '--brand-2': '#c25a33', '--brand-ink': '#ffffff', '--accent': '#d9a441', '--line': '#ecdccb', '--soft': '#f6e7d4', '--radius': '18px', '--display': '"Amiri","Tajawal",serif', '--body': '"Tajawal","Cairo",sans-serif', '--dw': '700' } }
];
