window.VENUE = {
  "id": "vn_peds_nomo",
  "slug": "peds",
  "mode": "slot",
  "kind": "عيادة أطفال",
  "name": "عيادة نمو للأطفال",
  "tagline": "كشف ومتابعة نمو وتطعيمات في جو هادي ومناسب للأطفال",
  "city": "مدينة تجريبية",
  "area": "مدينة نصر",
  "rating": 4.9,
  "reviews": 612,
  "currency": "ج.م",
  "phone": "0100 088 9309",
  "whatsapp": "201000889309",
  "email": "kareeem01000@gmail.com",
  "checkIn": "الموعد",
  "checkOut": "",
  "resWord": "الدكتور",
  "unitWord": "الموعد",
  "anyRes": "أي دكتور متاح",
  "slotPlural": "مواعيد متاحة",
  "hours": "يوميًا · 10 ص إلى 8 م",
  "gallery": [
    IMG.v_peds
  ],
  "palette": { bg:'#f2f7fb', surface:'#ffffff', ink:'#0d1b2a', muted:'#5a7184', brand:'#0f5c8c', brand2:'#1577b5', accent:'#cfe6f5', soft:'#e7f1f8', line:'#d8e6ef' },
  "amenities": [
    "منطقة ألعاب",
    "تعقيم كامل",
    "غرفة رضاعة",
    "مواعيد بدون انتظار"
  ],
  "policies": {
    "cancelHours": 12,
    "deposit": 0.2,
    "pay": "الباقي في العيادة",
    "cancel": "إلغاء أو تغيير الموعد مجاني لحد 12 ساعة قبل الموعد."
  },
  "cats": [
    {
      "id": "c_exam",
      "name": "كشف ومتابعة"
    },
    {
      "id": "c_vac",
      "name": "تطعيمات"
    },
    {
      "id": "c_nut",
      "name": "تغذية ونمو"
    },
    {
      "id": "c_new",
      "name": "حديثي الولادة"
    }
  ],
  "services": [
    {
      "id": "s_exam",
      "cat": "c_exam",
      "name": "كشف أطفال",
      "dur": 30,
      "price": 300,
      "badge": "الأكثر حجزًا",
      "desc": "كشف عام وتشخيص وروشتة."
    },
    {
      "id": "s_follow",
      "cat": "c_exam",
      "name": "استشارة متابعة",
      "dur": 20,
      "price": 200,
      "desc": "خلال أسبوعين من الكشف."
    },
    {
      "id": "s_home",
      "cat": "c_exam",
      "name": "كشف حالة مستعجلة",
      "dur": 30,
      "price": 450,
      "desc": "موعد في نفس اليوم لو متاح."
    },
    {
      "id": "s_vac",
      "cat": "c_vac",
      "name": "تطعيم حسب جدول وزارة الصحة",
      "dur": 20,
      "price": 200,
      "desc": "التطعيم نفسه بسعره على حدة."
    },
    {
      "id": "s_vac2",
      "cat": "c_vac",
      "name": "تطعيمات إضافية (سخّان / روتا / حصبة)",
      "dur": 20,
      "price": 350,
      "desc": "بعد استشارة الدكتور."
    },
    {
      "id": "s_allerg",
      "cat": "c_vac",
      "name": "حقنة وقاية موسمية",
      "dur": 15,
      "price": 250,
      "desc": "للأطفال فوق 6 شهور."
    },
    {
      "id": "s_growth",
      "cat": "c_nut",
      "name": "متابعة نمو وتغذية",
      "dur": 30,
      "price": 250,
      "desc": "قياس الطول والوزن وخطة تغذية."
    },
    {
      "id": "s_wean",
      "cat": "c_nut",
      "name": "استشارة فطام وتغذية تكميلية",
      "dur": 30,
      "price": 350,
      "desc": "لأعمار 4 إلى 12 شهر."
    },
    {
      "id": "s_picky",
      "cat": "c_nut",
      "name": "علاج رفض الأكل",
      "dur": 40,
      "price": 400,
      "desc": "خطة تغذية وسلوك للأطفال."
    },
    {
      "id": "s_nb",
      "cat": "c_new",
      "name": "كشف أول أسبوع للمولود",
      "dur": 30,
      "price": 400,
      "desc": "وزن وصفرة وتغذية."
    },
    {
      "id": "s_jaund",
      "cat": "c_new",
      "name": "متابعة صفرة المولود",
      "dur": 20,
      "price": 250,
      "desc": "قياس وتقييم."
    }
  ],
  "resources": [
    {
      "id": "r_ahmed",
      "name": "د. أحمد شريف",
      "title": "استشاري أطفال وحديثي الولادة",
      "rating": 4.9,
      "tags": [
        "حديثي الولادة",
        "نمو"
      ],
      "bio": "خبرة 16 سنة. زمالة طب الأطفال.",
      "slots": [
        "10:00",
        "10:45",
        "12:00",
        "13:30",
        "15:00",
        "16:30",
        "18:00",
        "19:30"
      ]
    },
    {
      "id": "r_salma",
      "name": "د. سلمى ناصر",
      "title": "أخصائي تغذية ونمو الأطفال",
      "rating": 4.8,
      "tags": [
        "تغذية",
        "فطام"
      ],
      "bio": "خبرة 10 سنين في تغذية الأطفال.",
      "slots": [
        "10:30",
        "11:30",
        "12:30",
        "14:00",
        "16:00",
        "17:30",
        "19:00"
      ]
    },
    {
      "id": "r_omar",
      "name": "د. عمر وجدي",
      "title": "أخصائي حساسية وصدر أطفال",
      "rating": 4.8,
      "tags": [
        "حساسية",
        "صدر"
      ],
      "bio": "خبرة 8 سنين في أمراض الصدر والحساسية.",
      "slots": [
        "11:00",
        "12:00",
        "13:00",
        "15:00",
        "17:00",
        "18:30"
      ]
    }
  ],
  "packages": [
    {
      "name": "باقة المولود الجديد",
      "price": "3 زيارات بـ 950 ج",
      "items": [
        "كشف أول أسبوع",
        "متابعة صفرة ووزن",
        "جدول تطعيمات مكتوب"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة المولود الجديد في عيادة نمو للأطفال"
    },
    {
      "name": "باقة متابعة النمو",
      "price": "4 زيارات بـ 850 ج",
      "items": [
        "4 زيارات كل 3 شهور",
        "منحنى نمو",
        "خطة تغذية"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة متابعة النمو في عيادة نمو للأطفال"
    },
    {
      "name": "باقة الأخوات",
      "price": "خصم 15% للطفل التاني",
      "items": [
        "كشف لطفلين في نفس الزيارة",
        "متابعة واحدة مجانية"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة الأخوات في عيادة نمو للأطفال"
    }
  ],
  "steps": [
    [
      "اختار الخدمة",
      "من القايمة، وشوف المدة والسعر."
    ],
    [
      "اختار الدكتور والوقت",
      "وشوف المواعيد المتاحة على طول."
    ],
    [
      "أكد بعربون 20%",
      "والباقي في العيادة يوم الموعد."
    ]
  ],
  "faq": [
    [
      "أقدر ألغي أو أغيّر الموعد؟",
      "أيوه، مجانًا لحد 12 ساعة قبل الموعد."
    ],
    [
      "بدفع إيه وقت الحجز؟",
      "عربون 20% بس. الباقي في العيادة بعد الكشف."
    ],
    [
      "إيه مواعيد العيادة؟",
      "كل يوم من 10 الصبح لـ 8 بالليل."
    ],
    [
      "أجيب إيه معايا في أول زيارة؟",
      "كارت التطعيمات لو موجود، وأي تحاليل أو تقارير قديمة."
    ],
    [
      "الأطفال بيخافوا من الدكتور، هتعملوا إيه؟",
      "فيه منطقة ألعاب وأول دقايق بتبقى كلام ولعب قبل الكشف."
    ],
    [
      "الأسعار دي نهائية؟",
      "دي أسعار تجريبية للعرض. السعر الفعلي بيتحدد في العيادة."
    ]
  ],
  "branches": [
    {
      "name": "فرع مدينة نصر",
      "addr": "مدينة نصر، الحي الثامن، بجوار النادي، الدور الثاني (عنوان تجريبي)",
      "hours": "يوميًا · 10 ص إلى 8 م"
    },
    {
      "name": "فرع التجمع",
      "addr": "التجمع الأول، شارع التسعين، مجمع العيادات (عنوان تجريبي)",
      "hours": "يوميًا · 12 ظ إلى 9 م"
    }
  ],
  "testimonials": [
    {
      "text": "الدكتور شرح لي كل حاجة عن تغذية بنتي بهدوء، وبنتي ما خافتش خالص.",
      "name": "منى ص.",
      "on": "متابعة نمو · مثال"
    },
    {
      "text": "مواعيد منضبطة ومفيش انتظار. التطعيمات اتسجلت في كارت واضح.",
      "name": "حسام ع.",
      "on": "تطعيمات · مثال"
    },
    {
      "text": "أول أسبوع للمولود كان متوتر، والدكتور طمّنا وشرح الصفرة بالتفصيل.",
      "name": "نهى م.",
      "on": "حديثي الولادة · مثال"
    }
  ]
};
/* extras: branches + sample reviews inserted before the FAQ (engine has no slot for them) */
(function(){
  var V=window.VENUE; if(!V||(!V.branches&&!V.testimonials)) return;
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var st=document.createElement('style');
  st.textContent='.xb{display:grid;gap:10px}.xb>div,.xr>div{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px}.xb b{display:block;font-size:16px;margin-bottom:2px}.xb small,.xr small{color:var(--muted);display:block;line-height:1.7}.xr{display:grid;gap:10px}.xr p{margin:0 0 8px;line-height:1.8}.xr .who{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:var(--muted)}.xr .st{color:#e0a100;letter-spacing:2px;font-size:14px}@media(min-width:760px){.xb,.xr{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}}';
  document.head.appendChild(st);
  function put(){
    var f=document.querySelector('.sx-f'); if(!f||document.getElementById('x-extra')) return;
    var h='<div id="x-extra">';
    if(V.branches&&V.branches.length) h+='<section class="sx"><h2>الفروع</h2><p>اختار الفرع الأقرب ليك.</p><div class="xb">'+V.branches.map(function(b){return '<div><b>'+esc(b.name)+'</b><small>'+esc(b.addr)+'</small><small>'+esc(b.hours)+'</small></div>';}).join('')+'</div></section>';
    if(V.testimonials&&V.testimonials.length) h+='<section class="sx"><h2>آراء العملاء</h2><p>تقييمات تجريبية كأمثلة على شكل الصفحة.</p><div class="xr">'+V.testimonials.map(function(t){return '<div><div class="st">★★★★★</div><p>'+esc(t.text)+'</p><div class="who"><b>'+esc(t.name)+'</b><span>'+esc(t.on)+'</span></div></div>';}).join('')+'</div></section>';
    h+='</div>';
    f.insertAdjacentHTML('beforebegin',h);
  }
  new MutationObserver(put).observe(document.getElementById('app'),{childList:true,subtree:true}); put();
})();
