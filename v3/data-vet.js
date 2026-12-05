window.VENUE = {
  "id": "vn_vet_paw",
  "slug": "vet",
  "mode": "slot",
  "kind": "عيادة بيطرية",
  "name": "عيادة باو لايف البيطرية",
  "tagline": "كشف وتطعيمات وجراحة وحلاقة للقطط والكلاب",
  "city": "مدينة تجريبية",
  "area": "الشيخ زايد",
  "rating": 4.8,
  "reviews": 203,
  "currency": "ج.م",
  "phone": "0100 088 9309",
  "whatsapp": "201000889309",
  "email": "kareeem01000@gmail.com",
  "checkIn": "الموعد",
  "checkOut": "",
  "resWord": "الطبيب",
  "unitWord": "الموعد",
  "anyRes": "أي طبيب متاح",
  "slotPlural": "مواعيد متاحة",
  "hours": "يوميًا · 10 ص إلى 10 م",
  "gallery": [
    IMG.v_vet
  ],
  "palette": { bg:'#fbf8f2', surface:'#ffffff', ink:'#241a10', muted:'#7a6a58', brand:'#7a4a1e', brand2:'#a5692c', accent:'#f0dcc2', soft:'#f8eede', line:'#ecdfcd' },
  "amenities": [
    "غرفة عمليات",
    "حجز طوارئ",
    "فندقة حيوانات",
    "مواعيد بدون انتظار"
  ],
  "policies": {
    "cancelHours": 6,
    "deposit": 0.2,
    "pay": "الباقي في العيادة",
    "cancel": "إلغاء أو تغيير الموعد مجاني لحد 6 ساعات قبل الموعد."
  },
  "cats": [
    {
      "id": "c_exam",
      "name": "كشف وعلاج"
    },
    {
      "id": "c_vac",
      "name": "تطعيمات ووقاية"
    },
    {
      "id": "c_groom",
      "name": "حلاقة وعناية"
    },
    {
      "id": "c_surg",
      "name": "جراحة وإقامة"
    }
  ],
  "services": [
    {
      "id": "s_exam",
      "cat": "c_exam",
      "name": "كشف بيطري عام",
      "dur": 30,
      "price": 250,
      "badge": "الأكثر حجزًا",
      "desc": "كشف وتشخيص وروشتة."
    },
    {
      "id": "s_follow",
      "cat": "c_exam",
      "name": "متابعة",
      "dur": 20,
      "price": 150,
      "desc": "خلال أسبوعين من الكشف."
    },
    {
      "id": "s_lab",
      "cat": "c_exam",
      "name": "تحاليل دم وإشعة",
      "dur": 40,
      "price": 600,
      "desc": "حسب الحالة."
    },
    {
      "id": "s_vac",
      "cat": "c_vac",
      "name": "تطعيم سنوي (كلاب)",
      "dur": 20,
      "price": 300,
      "desc": "تطعيم سباعي مع كارت تطعيم."
    },
    {
      "id": "s_vacc",
      "cat": "c_vac",
      "name": "تطعيم سنوي (قطط)",
      "dur": 20,
      "price": 280,
      "desc": "تطعيم ثلاثي مع كارت."
    },
    {
      "id": "s_para",
      "cat": "c_vac",
      "name": "مضاد طفيليات داخلي وخارجي",
      "dur": 15,
      "price": 180,
      "desc": "حسب الوزن."
    },
    {
      "id": "s_groomd",
      "cat": "c_groom",
      "name": "حلاقة وتنظيف كلاب",
      "dur": 60,
      "price": 400,
      "desc": "حمام وحلاقة وتنظيف أذن."
    },
    {
      "id": "s_groomc",
      "cat": "c_groom",
      "name": "حمام وتنظيف قطط",
      "dur": 45,
      "price": 350,
      "desc": "حمام وتنظيف أذن."
    },
    {
      "id": "s_nail",
      "cat": "c_groom",
      "name": "قص مخالب وتنظيف أسنان",
      "dur": 30,
      "price": 200,
      "desc": ""
    },
    {
      "id": "s_neuter",
      "cat": "c_surg",
      "name": "تعقيم / خصي",
      "dur": 90,
      "price": 1800,
      "desc": "شامل التخدير والمتابعة."
    },
    {
      "id": "s_board",
      "cat": "c_surg",
      "name": "فندقة ليلة",
      "dur": 1440,
      "price": 250,
      "desc": "تغذية ومتابعة يومية."
    }
  ],
  "resources": [
    {
      "id": "r_omar",
      "name": "د. عمر الشناوي",
      "title": "طبيب باطنة وجراحة بيطرية",
      "rating": 4.8,
      "tags": [
        "جراحة",
        "باطنة"
      ],
      "bio": "خبرة 12 سنة في جراحات القطط والكلاب.",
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
      "id": "r_laila",
      "name": "د. ليلى حسن",
      "title": "طبيب تطعيمات وطب وقائي",
      "rating": 4.7,
      "tags": [
        "تطعيمات",
        "قطط"
      ],
      "bio": "خبرة 8 سنين في رعاية القطط والجراء.",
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
      "id": "r_sami",
      "name": "د. سامي نجيب",
      "title": "طبيب جلدية وحيوانات صغيرة",
      "rating": 4.8,
      "tags": [
        "جلدية",
        "طوارئ"
      ],
      "bio": "خبرة 10 سنين في حالات الطوارئ.",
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
      "name": "باقة الجرو الجديد",
      "price": "بـ 1,400 ج",
      "items": [
        "كشف شامل",
        "تطعيمين",
        "مضاد طفيليات"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة الجرو الجديد في عيادة باو لايف البيطرية"
    },
    {
      "name": "باقة العناية الشهرية",
      "price": "بـ 600 ج",
      "items": [
        "حمام وحلاقة",
        "قص مخالب",
        "تنظيف أذن"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة العناية الشهرية في عيادة باو لايف البيطرية"
    },
    {
      "name": "باقة التعقيم",
      "price": "بـ 2,200 ج",
      "items": [
        "كشف قبل العملية",
        "تعقيم",
        "متابعتين بعدها"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة التعقيم في عيادة باو لايف البيطرية"
    }
  ],
  "steps": [
    [
      "اختار الخدمة",
      "من القايمة، وشوف المدة والسعر."
    ],
    [
      "اختار الطبيب والوقت",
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
      "أيوه، مجانًا لحد 6 ساعات قبل الموعد."
    ],
    [
      "بدفع إيه وقت الحجز؟",
      "عربون 20% بس. الباقي في العيادة."
    ],
    [
      "فيه طوارئ؟",
      "أيوه، كلمنا واتساب أو تليفون وهنحجز لك أقرب وقت. في الحالات الخطيرة تعالى على طول."
    ],
    [
      "أجيب إيه معايا؟",
      "كارت التطعيمات لو موجود. والقطط لازم تتنقل في كارير."
    ],
    [
      "بتقبلوا كل الحيوانات؟",
      "بنستقبل القطط والكلاب بس."
    ],
    [
      "الأسعار دي نهائية؟",
      "دي أسعار تجريبية للعرض. السعر الفعلي بيتحدد بعد الكشف."
    ]
  ],
  "branches": [
    {
      "name": "فرع الشيخ زايد",
      "addr": "الشيخ زايد، الحي الأول، بجوار المول (عنوان تجريبي)",
      "hours": "يوميًا · 10 ص إلى 10 م"
    },
    {
      "name": "فرع التجمع الخامس",
      "addr": "التجمع الخامس، شارع التسعين (عنوان تجريبي)",
      "hours": "يوميًا · 12 ظ إلى 10 م"
    }
  ],
  "testimonials": [
    {
      "text": "القطة بتاعتي كانت خايفة جدًا، والدكتورة هدّتها وعملت التطعيم من غير ما تتوتر.",
      "name": "نورهان ع.",
      "on": "تطعيمات · مثال"
    },
    {
      "text": "الجراحة اتعملت بسلامة وكلموني بعدها كل يوم يطمنوا. فريق محترم.",
      "name": "وليد ك.",
      "on": "جراحة · مثال"
    },
    {
      "text": "حلاقة الكلب جت أحسن من المتوقع والمواعيد كانت منضبطة.",
      "name": "إيمان ش.",
      "on": "حلاقة · مثال"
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
