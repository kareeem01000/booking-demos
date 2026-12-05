const EMAIL_TO = 'kareeem01000@gmail.com';


const WA = '201000000000';
const PH = '0100 000 0000';

const VERTICALS = [
    {
        key: 'hotel', mode: 'range', name: 'فندق الواحة', tagline: 'إقامة هادية بخدمة بيتية', city: 'مدينة تجريبية', kind: 'فندق', emoji: '🏨',
        whatsapp: WA, phoneShown: PH, hero: IMG.hotel, itemLabel: 'الغرفة', itemsTitle: 'اختار غرفتك', cta: 'احجز غرفتك', noteLabel: 'طلبات خاصة (اختياري)',
        qtyLabel: 'عدد الضيوف', qtyMax: 4, qtyDefault: 2, hours: 'الدخول من 2 الظهر، الخروج لحد 12 الظهر', unitWord: 'ليلة',
        items: [
            { id: 'std', name: 'غرفة ستاندرد', blurb: 'سرير دبل، تكييف، إفطار مشمول', price: 900, tags: ['واي فاي', 'تكييف', 'إفطار'], img: IMG.room, pos: '30% 50%', unit: 'لليلة' },
            { id: 'fam', name: 'غرفة عائلية', blurb: 'سريرين وكنبة وبلكونة، تكفي أسرة', price: 1400, tags: ['بلكونة', 'واي فاي', 'إفطار'], img: IMG.room, pos: '75% 40%', unit: 'لليلة' },
            { id: 'suite', name: 'جناح مطل', blurb: 'غرفة نوم وصالة بإطلالة مفتوحة', price: 2100, tags: ['إطلالة', 'صالة', 'إفطار'], img: IMG.room, pos: '65% 25%', unit: 'لليلة' },
        ],
        theme: { '--bg': '#faf6ee', '--surface': '#ffffff', '--ink': '#1d2b27', '--muted': '#6b746f', '--brand': '#0f4c4a', '--brand-ink': '#ffffff', '--accent': '#c8963e', '--line': '#e8e0d0', '--radius': '18px' },
    },
    {
        key: 'dental', mode: 'slot', name: 'عيادة ابتسامة', tagline: 'طب وتجميل الأسنان', city: 'مدينة تجريبية', kind: 'عيادة أسنان', emoji: '🦷',
        whatsapp: WA, phoneShown: PH, hero: IMG.dental, itemLabel: 'الخدمة', itemsTitle: 'عايز تحجز إيه؟', cta: 'احجز كشف', noteLabel: 'اكتب شكواك (اختياري)',
        optionLabel: 'الدكتور', options: ['أي دكتور متاح', 'د. منى الشريف', 'د. أحمد سمير'], qtyLabel: 'عدد المرضى', qtyMax: 3, qtyDefault: 1,
        open: 10, close: 20, step: 30, closedDays: [5], hours: 'السبت للخميس، 10 صباحا لـ 8 مساء. الجمعة إجازة',
        items: [
            { id: 'exam', name: 'كشف وتشخيص', blurb: 'كشف كامل وخطة علاج', price: 300, tags: ['30 دقيقة'] },
            { id: 'clean', name: 'تنظيف وتلميع', blurb: 'إزالة الجير وتلميع', price: 500, tags: ['45 دقيقة'] },
            { id: 'fill', name: 'حشو تجميلي', blurb: 'حشو بلون السن', price: 700, tags: ['60 دقيقة'] },
            { id: 'white', name: 'تبييض بالليزر', blurb: 'جلسة واحدة في العيادة', price: 1800, tags: ['90 دقيقة'] },
        ],
        theme: { '--bg': '#f3fafb', '--surface': '#ffffff', '--ink': '#0e2a33', '--muted': '#5d7882', '--brand': '#0891a5', '--brand-ink': '#ffffff', '--accent': '#16b3a0', '--line': '#d6eaee', '--radius': '14px' },
    },
    {
        key: 'salon', mode: 'slot', name: 'صالون لمسة', tagline: 'شعر وجمال بأيد محترفة', city: 'مدينة تجريبية', kind: 'صالون', emoji: '💇‍♀️',
        whatsapp: WA, phoneShown: PH, hero: IMG.salon, itemLabel: 'الخدمة', itemsTitle: 'اختاري الخدمة', cta: 'احجزي موعدك', noteLabel: 'ملاحظات (اختياري)',
        optionLabel: 'الخبيرة', options: ['أي خبيرة متاحة', 'هبة', 'سلمى', 'نورهان'], qtyLabel: 'عدد الأشخاص', qtyMax: 4, qtyDefault: 1,
        open: 11, close: 21, step: 30, closedDays: [], hours: 'كل يوم من 11 صباحا لـ 9 مساء',
        items: [
            { id: 'cut', name: 'قص وتسريح', blurb: 'قص حسب شكل الوجه مع سشوار', price: 350, tags: ['45 دقيقة'] },
            { id: 'color', name: 'صبغة كاملة', blurb: 'صبغة بألوان أصلية', price: 1200, tags: ['2 ساعة'] },
            { id: 'protein', name: 'بروتين وفرد', blurb: 'علاج للشعر التالف', price: 1800, tags: ['3 ساعات'] },
            { id: 'nails', name: 'مانيكير وباديكير', blurb: 'عناية كاملة بالأظافر', price: 450, tags: ['60 دقيقة'] },
        ],
        theme: { '--bg': '#fdf4f2', '--surface': '#ffffff', '--ink': '#3a2530', '--muted': '#8a6f78', '--brand': '#b4436c', '--brand-ink': '#ffffff', '--accent': '#d4a24c', '--line': '#f1dcdc', '--radius': '22px' },
    },
    {
        key: 'gym', mode: 'slot', name: 'جيم بلس', tagline: 'تمرن بجد، وانت في إيد أمينة', city: 'مدينة تجريبية', kind: 'جيم', emoji: '🏋️',
        whatsapp: WA, phoneShown: PH, hero: IMG.gym, itemLabel: 'الحصة', itemsTitle: 'اختار حصتك', cta: 'احجز حصة', noteLabel: 'هدفك من التمرين (اختياري)',
        optionLabel: 'المدرب', options: ['أي مدرب متاح', 'كابتن عمر', 'كابتن ياسمين'], qtyLabel: 'عدد المتدربين', qtyMax: 4, qtyDefault: 1,
        open: 7, close: 22, step: 60, closedDays: [], hours: 'كل يوم من 7 صباحا لـ 10 مساء',
        items: [
            { id: 'pt', name: 'تدريب شخصي', blurb: 'حصة واحدة مع مدرب', price: 400, tags: ['60 دقيقة'] },
            { id: 'cross', name: 'كلاس كروس فيت', blurb: 'تمرين جماعي عالي الشدة', price: 200, tags: ['جماعي'] },
            { id: 'yoga', name: 'كلاس يوجا', blurb: 'مرونة وهدوء', price: 180, tags: ['جماعي'] },
            { id: 'day', name: 'يوم دخول', blurb: 'استخدام الجيم لمرة واحدة', price: 120, tags: ['يوم'] },
        ],
        theme: { '--bg': '#101114', '--surface': '#1a1c21', '--ink': '#f4f4f5', '--muted': '#9a9ca5', '--brand': '#ff6a1a', '--brand-ink': '#111111', '--accent': '#ffb27a', '--line': '#2b2e35', '--radius': '10px' },
    },
    {
        key: 'court', mode: 'slot', name: 'ملاعب الأبطال', tagline: 'بادل وكورة خماسي، احجز ملعبك', city: 'مدينة تجريبية', kind: 'ملعب', emoji: '🎾',
        whatsapp: WA, phoneShown: PH, hero: IMG.court, itemLabel: 'الملعب', itemsTitle: 'اختار الملعب', cta: 'احجز ملعب', noteLabel: 'ملاحظات (اختياري)',
        qtyLabel: 'عدد اللاعبين', qtyMax: 10, qtyDefault: 4,
        open: 9, close: 24, step: 90, closedDays: [], hours: 'كل يوم من 9 صباحا لـ 12 بالليل. الحصة ساعة ونص',
        items: [
            { id: 'p1', name: 'ملعب بادل 1', blurb: 'بانورامي، إضاءة ليلية', price: 500, tags: ['بادل', '4 لاعبين'], unit: 'للحصة' },
            { id: 'p2', name: 'ملعب بادل 2', blurb: 'بانورامي، إضاءة ليلية', price: 500, tags: ['بادل', '4 لاعبين'], unit: 'للحصة' },
            { id: 'f5', name: 'ملعب خماسي', blurb: 'نجيلة صناعية، 5 ضد 5', price: 700, tags: ['كورة', '10 لاعبين'], unit: 'للحصة' },
        ],
        theme: { '--bg': '#eef5ff', '--surface': '#ffffff', '--ink': '#0c2340', '--muted': '#5b7191', '--brand': '#1456d6', '--brand-ink': '#ffffff', '--accent': '#c5f03c', '--line': '#d3e1f7', '--radius': '16px' },
    },
    {
        key: 'resto', mode: 'slot', name: 'مطعم الدار', tagline: 'أكل بيتي وجلسة تتعاد', city: 'مدينة تجريبية', kind: 'مطعم', emoji: '🍽️',
        whatsapp: WA, phoneShown: PH, hero: IMG.resto, itemLabel: 'المكان', itemsTitle: 'تفضل تقعد فين؟', cta: 'احجز طاولة', noteLabel: 'مناسبة أو طلب خاص (اختياري)',
        qtyLabel: 'عدد الأفراد', qtyMax: 12, qtyDefault: 2,
        open: 13, close: 23, step: 60, closedDays: [], hours: 'كل يوم من 1 الظهر لـ 11 بالليل',
        items: [
            { id: 'in', name: 'صالة داخلية', blurb: 'مكيفة وهادية', price: 0, tags: ['تكييف'], unit: 'الحجز مجاني' },
            { id: 'ter', name: 'تراس خارجي', blurb: 'جلسة مفتوحة', price: 0, tags: ['هواء طلق'], unit: 'الحجز مجاني' },
            { id: 'vip', name: 'ركن خاص VIP', blurb: 'للمناسبات والعائلات', price: 300, tags: ['خصوصية'], unit: 'حد أدنى للركن' },
        ],
        theme: { '--bg': '#fbf3ea', '--surface': '#ffffff', '--ink': '#34201a', '--muted': '#86695d', '--brand': '#a8421f', '--brand-ink': '#ffffff', '--accent': '#d9a441', '--line': '#ecdccb', '--radius': '16px' },
    },
];
