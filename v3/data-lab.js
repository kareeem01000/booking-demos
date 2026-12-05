window.VENUE = {
  "id": "vn_lab_shifa",
  "slug": "lab",
  "mode": "slot",
  "kind": "معمل تحاليل وأشعة",
  "name": "معمل الشفاء للتحاليل والأشعة",
  "tagline": "تحاليل وأشعة بنتائج على الإيميل، وسحب عينات من البيت",
  "city": "مدينة تجريبية",
  "area": "وسط البلد",
  "rating": 4.6,
  "reviews": 521,
  "currency": "ج.م",
  "phone": "0100 088 9309",
  "whatsapp": "201000889309",
  "email": "kareeem01000@gmail.com",
  "checkIn": "الموعد",
  "checkOut": "",
  "resWord": "الفرع",
  "unitWord": "الموعد",
  "anyRes": "أي فرع متاح",
  "slotPlural": "مواعيد متاحة",
  "hours": "يوميًا · 8 ص إلى 10 م",
  "gallery": [
    IMG.v_lab
  ],
  "palette": { bg:'#f2f9fa', surface:'#ffffff', ink:'#0f2b33', muted:'#5f7c85', brand:'#0e7f8f', brand2:'#12a3b5', accent:'#a7e8ef', soft:'#e3f2f5', line:'#d6e7eb' },
  "amenities": [
    "سحب عينة في البيت",
    "نتائج على الإيميل",
    "بدون انتظار",
    "حجز أونلاين"
  ],
  "policies": {
    "cancelHours": 3,
    "deposit": 0.1,
    "pay": "الباقي في المعمل",
    "cancel": "إلغاء أو تغيير الموعد مجاني لحد 3 ساعات قبل الموعد."
  },
  "cats": [
    {
      "id": "c_blood",
      "name": "تحاليل الدم"
    },
    {
      "id": "c_pack",
      "name": "باقات الفحص"
    },
    {
      "id": "c_rad",
      "name": "أشعة وسونار"
    },
    {
      "id": "c_home",
      "name": "خدمة المنزل"
    }
  ],
  "services": [
    {
      "id": "s_cbc",
      "cat": "c_blood",
      "name": "صورة دم كاملة CBC",
      "dur": 10,
      "price": 150,
      "desc": "نتيجة في نفس اليوم."
    },
    {
      "id": "s_sugar",
      "cat": "c_blood",
      "name": "سكر صائم / فاطر",
      "dur": 10,
      "price": 80,
      "desc": "يتطلب صيام 8 ساعات للصائم."
    },
    {
      "id": "s_thy",
      "cat": "c_blood",
      "name": "وظائف غدة درقية TSH",
      "dur": 10,
      "price": 250,
      "desc": ""
    },
    {
      "id": "s_vitd",
      "cat": "c_blood",
      "name": "فيتامين د",
      "dur": 10,
      "price": 550,
      "desc": ""
    },
    {
      "id": "s_check",
      "cat": "c_pack",
      "name": "باقة الفحص الشامل",
      "dur": 30,
      "price": 1400,
      "badge": "الأكثر طلبًا",
      "desc": "CBC وسكر ودهون وكبد وكلى."
    },
    {
      "id": "s_women",
      "cat": "c_pack",
      "name": "باقة صحة المرأة",
      "dur": 30,
      "price": 1800,
      "desc": "هرمونات وغدة وفيتامينات وأنيميا."
    },
    {
      "id": "s_pre",
      "cat": "c_pack",
      "name": "باقة فحص ما قبل الزواج",
      "dur": 30,
      "price": 1600,
      "desc": "تحاليل معتمدة."
    },
    {
      "id": "s_xray",
      "cat": "c_rad",
      "name": "أشعة سينية",
      "dur": 20,
      "price": 250,
      "desc": "النتيجة في 30 دقيقة."
    },
    {
      "id": "s_sono",
      "cat": "c_rad",
      "name": "سونار بطن وحوض",
      "dur": 30,
      "price": 500,
      "desc": ""
    },
    {
      "id": "s_echo",
      "cat": "c_rad",
      "name": "إيكو على القلب",
      "dur": 40,
      "price": 900,
      "desc": ""
    },
    {
      "id": "s_home",
      "cat": "c_home",
      "name": "سحب عينة في البيت",
      "dur": 30,
      "price": 150,
      "desc": "رسوم الزيارة، والتحاليل بسعرها."
    }
  ],
  "resources": [
    {
      "id": "r_down",
      "name": "فرع وسط البلد",
      "title": "تحاليل وأشعة وسونار · يوميًا 8 ص إلى 10 م",
      "rating": 4.6,
      "tags": [
        "أشعة",
        "سونار",
        "تحاليل"
      ],
      "bio": "شارع 26 يوليو، فوق الصيدلية (عنوان تجريبي).",
      "slots": [
        "08:00",
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "14:00",
        "16:00",
        "18:00"
      ]
    },
    {
      "id": "r_maadi",
      "name": "فرع المعادي",
      "title": "تحاليل ومنزل · يوميًا 9 ص إلى 9 م",
      "rating": 4.5,
      "tags": [
        "تحاليل",
        "خدمة منزلية"
      ],
      "bio": "شارع 9، بجوار المترو (عنوان تجريبي).",
      "slots": [
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "17:00",
        "18:00",
        "19:00"
      ]
    },
    {
      "id": "r_nasr",
      "name": "فرع مدينة نصر",
      "title": "تحاليل وسونار · يوميًا 9 ص إلى 9 م",
      "rating": 4.6,
      "tags": [
        "تحاليل",
        "سونار"
      ],
      "bio": "عباس العقاد، الدور الأول (عنوان تجريبي).",
      "slots": [
        "09:00",
        "10:30",
        "12:00",
        "14:00",
        "16:00",
        "18:00",
        "20:00"
      ]
    }
  ],
  "packages": [
    {
      "name": "باقة الفحص الشامل",
      "price": "1,400 ج بدل 1,900",
      "items": [
        "صورة دم وسكر ودهون",
        "وظائف كبد وكلى",
        "نتيجة على الإيميل"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة الفحص الشامل في معمل الشفاء للتحاليل والأشعة"
    },
    {
      "name": "باقة صحة المرأة",
      "price": "1,800 ج بدل 2,300",
      "items": [
        "هرمونات وغدة",
        "فيتامين د وحديد",
        "استشارة مجانية للنتيجة"
      ],
      "wa": "السلام عليكم، عايزة أسأل عن باقة صحة المرأة في معمل الشفاء للتحاليل والأشعة"
    },
    {
      "name": "باقة الأسرة",
      "price": "خصم 20% لفردين أو أكتر",
      "items": [
        "تحاليل الأسرة في موعد واحد",
        "سحب في البيت مجانًا"
      ],
      "wa": "السلام عليكم، عايز أسأل عن باقة الأسرة في معمل الشفاء للتحاليل والأشعة"
    }
  ],
  "steps": [
    [
      "اختار التحليل",
      "من القايمة، وشوف المدة والسعر."
    ],
    [
      "اختار الفرع والوقت",
      "وشوف المواعيد المتاحة على طول."
    ],
    [
      "أكد بعربون 10%",
      "والباقي في المعمل يوم الموعد."
    ]
  ],
  "faq": [
    [
      "أقدر ألغي أو أغيّر الموعد؟",
      "أيوه، مجانًا لحد 3 ساعات قبل الموعد."
    ],
    [
      "لازم أصوم قبل التحليل؟",
      "لبعض التحاليل زي السكر الصائم والدهون، 8 ساعات. بنبلغك لما تحجز."
    ],
    [
      "النتايج بتوصل إمتى؟",
      "أغلب التحاليل في نفس اليوم على الإيميل. بعض التحاليل بتاخد 24 إلى 48 ساعة."
    ],
    [
      "بتسحبوا عينات في البيت؟",
      "أيوه، بسعر زيارة ثابت وبتحدد الميعاد من الصفحة."
    ],
    [
      "إيه مواعيد المعمل؟",
      "كل يوم من 8 الصبح لـ 10 بالليل."
    ],
    [
      "الأسعار دي نهائية؟",
      "دي أسعار تجريبية للعرض. السعر الفعلي في المعمل."
    ]
  ],
  "branches": [
    {
      "name": "فرع وسط البلد",
      "addr": "شارع 26 يوليو، فوق الصيدلية (عنوان تجريبي)",
      "hours": "يوميًا · 8 ص إلى 10 م"
    },
    {
      "name": "فرع المعادي",
      "addr": "شارع 9، بجوار المترو (عنوان تجريبي)",
      "hours": "يوميًا · 9 ص إلى 9 م"
    }
  ],
  "testimonials": [
    {
      "text": "الحجز أونلاين وفر عليا الانتظار، والنتيجة وصلت على الإيميل بعد ساعتين.",
      "name": "محمد ن.",
      "on": "تحاليل · مثال"
    },
    {
      "text": "السحب في البيت كان سريع ومن غير ألم، والفني محترم.",
      "name": "أمل ع.",
      "on": "خدمة منزلية · مثال"
    },
    {
      "text": "الباقة الشاملة سعرها أحسن من أماكن تانية والنتايج واضحة.",
      "name": "عمرو ج.",
      "on": "فحص شامل · مثال"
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
