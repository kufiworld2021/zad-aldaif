/* zad: صفحة المنتج v2 — نفس ترتيب صفحة منتج كنوز (خطوات مرقمة + اختيارات أزرار + العدد + اسم لكل وحدة + تفاصيل المنتج + التوثيق + أسئلة شائعة) بهوية زاد الضيف + ترجمة إنجليزي */
(function(){
  if(window.__zProd2)return;window.__zProd2=1;window.__zProd=2;
  var GH='https://kufiworld2021.github.io/zad-aldaif/img/';
  var EXE='/سياسة-التنفيذ-والتوثيق/page-321734354';
  function LS(k){try{return localStorage.getItem(k)}catch(e){return null}}
  var EN=/(^|\/)en(\/|$)/.test(location.pathname)||LS('zadlang')==='en';
  var LG=EN?'en':'ar';
  var PD={
    '880309113':{k:'opt',best:1,tag:1},
    '1344516475':{k:'opt'},
    '571002948':{k:'opt'},
    '2144730949':{k:'qty',best:1,u:'q',ch:[10,20,30,40,50,60,70,80,90,100]},
    '463420743':{k:'opt'},
    '1969511488':{k:'opt'},
    '1195473729':{k:'opt'},
    '288332354':{k:'opt'},
    '1660205379':{k:'one'},
    '1020385356':{k:'qty',best:1,u:'c',ch:[10,20,30,40,50,60,70,80,90,100]},
    '247392077':{k:'one'},
    '1486554702':{k:'opt'},
    '475158523':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'jm'},
    '650316536':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'sk'},
    '1648662642':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'jd'},
    '1709388655':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'br'},
    '61787931':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'nr'}
  };
  var BUN={'زاد الإحسان':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'jm'},'زاد العطاء':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'sk'},'زاد الجود':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'jd'},'زاد البركة':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'br'},'زاد النور':{k:'qty',u:'b',ch:[10,20,30,40,50,60,70,80,90,100],sku:1,d:'nr'}};
  var UN={
    ar:{q:['كل وحدة = مصحف. العدد اللي تختاره هو كمية طلبك.','اسم لكل مصحف','كل مصحف يكتب عليه اسمه. عدد الخانات يساوي الكمية اللي تختارها.','اسم المصحف'],
        c:['كل وحدة = كرسي. العدد اللي تختاره هو كمية طلبك.','اسم لكل كرسي','كل كرسي يكتب عليه اسمه. عدد الخانات يساوي الكمية اللي تختارها.','اسم الكرسي'],
        b:['كل وحدة = مجموعة. العدد اللي تختاره هو كمية طلبك.','اسم لكل مجموعة','اكتب الاسم في أول خانة ويتكتب على كل المجموعات أو اكتب اسم مختلف لكل مجموعة.','اسم المجموعة']},
    en:{q:['Each unit = one Quran. The number you pick is your order quantity.','A name for each Quran','Each Quran carries its own name. The number of fields matches the quantity you choose.','Quran name'],
        c:['Each unit = one chair. The number you pick is your order quantity.','A name for each chair','Each chair carries its own name. The number of fields matches the quantity you choose.','Chair name'],
        b:['Each unit = one set. The number you pick is your order quantity.','A name for each set','Write the name in the first field and it goes on every set, or write a different name for each set.','Set name']}
  };
  var DS={
    '880309113':{ar:['حزم مياه شرب معبأة نسلمها باسمك لضيوف الرحمن في مكة.','الحزمة فيها 20 عبوة وأقل طلب 3 حزم (60 عبوة).'],en:['Packs of bottled drinking water, handed out in your name to the guests of Allah in Makkah.','Each pack has 20 bottles; the minimum order is 3 packs (60 bottles).']},
    '1344516475':{ar:['تمر مختار في عبوات مرتبة نوزعه باسمك على ضيوف الرحمن.','العبوة فيها 5 تمرات وأقل طلب 10 عبوات (50 تمرة).'],en:['Selected dates in neat packs, handed out in your name to the guests of Allah.','Each pack has 5 dates; the minimum order is 10 packs (50 dates).']},
    '571002948':{ar:['وجبة متكاملة مرتبة في علبة محكمة نقدمها باسمك لضيوف الرحمن.','الوجبة تجهز طازجة يوم التوزيع وأقل طلب 3 وجبات.'],en:['A complete meal neatly packed in a sealed box, served in your name to the guests of Allah.','Meals are prepared fresh on the day of distribution; the minimum order is 3 meals.']},
    '2144730949':{ar:['مصحف بغلاف فاخر يكتب عليه الاسم أو الإهداء للاقتناء أو الإهداء لضيوف الرحمن.','مصحف واحد لكل وحدة وكل مصحف يكتب عليه اسمه.'],en:['A Quran with a premium cover inscribed with the name or dedication, to keep or to gift to the guests of Allah.','One Quran per unit, each inscribed with its own name.']},
    '463420743':{ar:['سجادة صلاة ناعمة وخفيفة نهديها باسمك لضيوف الرحمن.','أقل طلب 5 سجادات.'],en:['A soft, light prayer rug gifted in your name to the guests of Allah.','The minimum order is 5 rugs.']},
    '1969511488':{ar:['مسبحة إلكترونية (عداد تسبيح) خفيفة تلبس في الإصبع تبقى مع ضيف الرحمن يذكر الله فيها.','أقل طلب 10 مسابح.'],en:['A light digital tasbih counter worn on the finger, staying with the guest of Allah for dhikr.','The minimum order is 10 counters.']},
    '1195473729':{ar:['مسواك طبيعي مغلف بعناية سنة نبوية تهديها لضيوف الرحمن.','أقل طلب 10 أعواد.'],en:['A natural, carefully wrapped miswak, a Sunnah you gift to the guests of Allah.','The minimum order is 10 sticks.']},
    '288332354':{ar:['مظلة شمسية خفيفة تحمي ضيف الرحمن من حرارة الشمس في طريقه.','أقل طلب 5 مظلات.'],en:['A light sun umbrella that shields the guest of Allah from the heat on the way.','The minimum order is 5 umbrellas.']},
    '1660205379':{ar:['طقم متكامل يحتاجه الحاج في طريقه مرتب في حقيبة وحدة.','حقيبة ظهر ومصحف وإسدال صلاة ومظلة رأس وسجادة صلاة وعداد تسبيح.'],en:['A complete set a pilgrim needs on the way, packed in one bag.','A backpack, a Quran, a prayer garment, a head umbrella, a prayer rug and a tasbih counter.']},
    '1020385356':{ar:['كرسي صلاة خفيف قابل للطي للجلوس أثناء الصلاة عند الحاجة.','كرسي واحد لكل وحدة وكل كرسي يكتب عليه اسمه.'],en:['A light foldable prayer chair for sitting during prayer when needed.','One chair per unit, each inscribed with its own name.']},
    '247392077':{ar:['كرسي متحرك يعين كبار السن ومن يحتاجه على الطواف والسعي.','كرسي متحرك واحد لكل وحدة.'],en:['A wheelchair that helps the elderly and anyone in need perform Tawaf and Sa’i.','One wheelchair per unit.']},
    '1486554702':{ar:['طقم إحرام قطني مريح مع حقيبته يحتاجه كل حاج ومعتمر.','أقل طلب طقمين.'],en:['A comfortable cotton ihram set with its bag, needed by every Hajj and Umrah pilgrim.','The minimum order is 2 sets.']},
    jm:{ar:['خمس هدايا في مجموعة وحدة: مصحف يكتب عليه الاسم وسجادة صلاة ومسبحة إلكترونية ومسواك وتمر.','مجموعة كاملة لكل وحدة. تقدر تكتب اسم واحد للكل أو اسم مختلف لكل مجموعة.'],en:['Five gifts in one set: a Quran inscribed with the name, a prayer rug, a digital tasbih, a miswak and dates.','A full set per unit. Write one name for all, or a different name for each set.']},
    sk:{ar:['مصحف يكتب عليه الاسم مع كرسي صلاة قابل للطي هدية تعين ضيف الرحمن على عبادته.','مصحف وكرسي صلاة لكل وحدة وكل مجموعة يكتب عليها اسمها.'],en:['A Quran inscribed with the name plus a foldable prayer chair, a gift that helps the guest of Allah in worship.','A Quran and a prayer chair per unit, each set with its own name.']},
    jd:{ar:['عشر وجبات وعشرة مصاحف وعشرة خواتم تسبيح في مجموعة وحدة نوزعها على ضيوف الرحمن في مكة.','مجموعة كاملة لكل وحدة. تقدر تكتب اسم واحد للكل أو اسم مختلف لكل مجموعة.'],en:['Ten meals ten Qurans and ten tasbih counters in one set handed out to the guests of Allah in Makkah.','A full set per unit. Write one name for all or a different name for each set.']},
    br:{ar:['عشر وجبات وعشر عبوات تمر في مجموعة وحدة نوزعها على ضيوف الرحمن في مكة.','مجموعة كاملة لكل وحدة. تقدر تكتب اسم واحد للكل أو اسم مختلف لكل مجموعة.'],en:['Ten meals and ten packs of dates in one set handed out to the guests of Allah in Makkah.','A full set per unit. Write one name for all or a different name for each set.']},
    nr:{ar:['سبع وجبات وسبعة مصاحف يكتب عليها الاسم في مجموعة وحدة نوزعها على ضيوف الرحمن في مكة.','مجموعة كاملة لكل وحدة. تقدر تكتب اسم واحد للكل أو اسم مختلف لكل مجموعة.'],en:['Seven meals and seven Qurans inscribed with the name in one set handed out to the guests of Allah in Makkah.','A full set per unit. Write one name for all or a different name for each set.']}
  };
  var TX={
    ar:{best:'الأكثر طلبا',pill:'توثيق بالفيديو خلال 24 ساعة',tot:'الإجمالي لـ ',cnt:'العدد',t:'الاسم أو عبارة الإهداء',d:'مثال: عن والدتي فاطمة رحمها الله',p:'اكتب الاسم أو العبارة هنا',s:'راجع الإملاء قبل الإضافة للسلة',
        e:'اكتب الاسم أو عبارة الإهداء قبل الإضافة للسلة',qe:'اكتب اسم لكل وحدة قبل الإضافة للسلة',ok1:'بإضافتك للسلة تفوض متجر زاد الضيف بتنفيذ وتسليم هذا المنتج نيابة عنك وفق وصف الخدمة و',ok2:'سياسة التنفيذ',
        det:'تفاصيل المنتج',inc:'يشمل طلبك:',exe:'التنفيذ:',exeT:'نجهز طلبك ونسلمه لضيوف الرحمن في مكة ويوصلك مقطع التوثيق على واتساب خلال 24 ساعة. بدون رسوم شحن وبدون عنوان.',
        dis:'زاد الضيف متجر تجاري يبيع بسعر معلن ويصدر فاتورة إلكترونية ولا يستقبل التبرعات.',
        dp:'من موقع التسليم في مكة',dt:'شاهد كيف نوثق طلبك',ds:'هذا نفس نوع المقطع اللي يوصلك على واتساب خلال 24 ساعة بعد تنفيذ طلبك.',demo:'عرض توضيحي',real:'مقطع حقيقي',watch:'شاهد المقطع',c1:'ساعة أو أقل',c2:'ويكون المقطع جاهز',
        st:'زاد الضيف',ss:'حساب تجاري',m1:'طلبك جاهز وكتبنا «عن والدتي رحمها الله» على الهدية ✓',m2:'وصلنا موقع التوزيع في مكة وجاري التسليم الآن',m3:'مقطع توثيق طلبك 🎥',t1:'9:12 ص',t2:'4:40 م',t3:'4:52 م',
        ft:'أسئلة شائعة',fs:'إجابات سريعة قبل ما تطلب.',rel:'العملاء اشتروا أيضا'},
    en:{best:'Best seller',pill:'Video proof within 24 hours',tot:'Total for ',cnt:'Quantity',t:'Name or dedication',d:'Example: On behalf of my mother Fatimah, may Allah have mercy on her',p:'Write the name or phrase here',s:'Check the spelling before adding to cart',
        e:'Please write the name or dedication before adding to cart',qe:'Please write a name for each unit before adding to cart',ok1:'By adding to cart you authorise Zaad Al-Daif to fulfil and deliver this product on your behalf, according to the service description and the ',ok2:'fulfilment policy',
        det:'Product details',inc:'Your order includes:',exe:'Fulfilment:',exeT:'We prepare your order and hand it to the guests of Allah in Makkah; the documentation video reaches you on WhatsApp within 24 hours. No shipping fees and no address needed.',
        dis:'Zaad Al-Daif is a commercial store selling at listed prices with an e-invoice, and does not accept donations.',
        dp:'From the delivery spot in Makkah',dt:'See how we document your order',ds:'This is the same kind of video you receive on WhatsApp within 24 hours after your order is fulfilled.',demo:'Demo',real:'Real footage',watch:'Watch the clip',c1:'hours or less',c2:'and your video is ready',
        st:'Zaad Al-Daif',ss:'Business account',m1:'Your order is ready, and we wrote “On behalf of my mother, may Allah have mercy on her” on the gift ✓',m2:'We reached the distribution point in Makkah and are delivering now',m3:'Your order documentation video 🎥',t1:'9:12 AM',t2:'4:40 PM',t3:'4:52 PM',
        ft:'Frequently asked questions',fs:'Quick answers before you order.',rel:'Customers also bought'}
  };
  var L=TX[LG];
  var FAQ={
    ar:[['متى يوصلني مقطع التوثيق؟','يوصلك على واتساب خلال 24 ساعة من تنفيذ طلبك على رقم الجوال المسجل في الطلب.'],
        ['كيف أكتب الاسم؟','اكتب الاسم أو عبارة الإهداء في الخانة المخصصة تحت الخيارات وهي إلزامية. راجع الإملاء قبل الإضافة للسلة لأننا نكتبها مثل ما هي.'],
        ['وش يصير بعد ما أطلب؟','نجهز طلبك ونسلمه لضيوف الرحمن في مكة نيابة عنك وخلال 24 ساعة يوصلك مقطع التوثيق على واتساب مع الفاتورة الإلكترونية.'],
        ['هل فيه رسوم شحن؟','لا. ما نضيف رسوم شحن وما تحتاج تكتب عنوان لإتمام الطلب.']],
    en:[['When will I get the documentation video?','It reaches you on WhatsApp within 24 hours of fulfilling your order, on the mobile number in your order.'],
        ['How do I write the name?','Write the name or dedication in the dedicated field under the options; it is required. Check the spelling before adding to cart, as we write it exactly as is.'],
        ['What happens after I order?','We prepare your order and hand it to the guests of Allah in Makkah on your behalf, and within 24 hours you receive the documentation video on WhatsApp with the e-invoice.'],
        ['Are there shipping fees?','No. We add no shipping fees, and you don’t need to enter an address to complete the order.']]
  };
  var FQ={ar:['أقدر أكتب اسم مختلف لكل وحدة؟','نعم عدد خانات الأسماء يساوي العدد اللي تختاره وكل وحدة يكتب عليها اسمها.'],
          en:['Can I write a different name on each unit?','Yes. The number of name fields matches the number you choose, and each unit carries its own name.']};
  var FP={ar:['كيف أختار الكمية؟','اختر الباقة المناسبة من الخيارات ويتحدث السعر تلقائيا.'],
          en:['How do I choose the quantity?','Pick the package that suits you from the options, and the price updates automatically.']};
  var ZP={"قرآن كريم":"Holy Quran","مصحف يهدى لضيف الرحمن":"A Quran gifted to a guest of Allah","كيف ننفذ طلبك":"How we fulfil your order","سقيا ماء":"Drinking Water","كرتون مياه لضيوف الرحمن":"A carton of water for the guests of Allah","كرسي صلاة قابل للطي":"Foldable Prayer Chair","راحة أثناء الصلاة":"Comfort during prayer","وجبة":"Meal","وجبة متكاملة مرتبة":"A complete well-packed meal","سجادة صلاة":"Prayer Rug","رفيقة الصلاة والسكينة":"For prayer and serenity","طقم إحرام":"Ihram Set","طقم إحرام كامل بحقيبته":"A complete Ihram set with its bag","سبحة الضيف":"Guest Prayer Beads","سبحة تبقى مع الضيف وتذكره بالدعاء":"Beads that stay with the guest as a reminder to pray","تمر الضيافة":"Hospitality Dates","علبة تمر باسمك أو باسم من تحب":"A box of dates in your name or a loved one's name","مسواك الضيف":"Guest Miswak","مسواك مغلف بعناية":"Carefully wrapped miswak","مستلزمات الحجاج":"Pilgrim Essentials","كل اللي يحتاجه الحاج في طريقه":"Everything a pilgrim needs on the way","مظلة الحاج":"Pilgrim Umbrella","مظلة تظلل الحاج في طريقه":"An umbrella that shades the pilgrim on the way","كرسي متحرك":"Wheelchair","عون لكبار السن من ضيوف الرحمن":"A help for elderly guests of Allah","قابل للطي":"Foldable","مصحف بغلاف فاخر يهدى لضيف الرحمن ويبقى معه بعد رحلته. أجر كل حرف يقرأ منه لك بإذن الله":"A Quran with a premium cover, gifted to a guest of Allah to keep after their journey. You earn the reward of every letter they read, God willing","وش تحصل":"What you get","مصحف بطباعة واضحة":"Clearly printed Quran","غلاف فاخر يتحمل الاستخدام":"Premium, durable cover","يسلم لضيف الرحمن في الحرم":"Handed to a guest of Allah at the Haram","نستلم طلبك والاسم أو الإهداء كما كتبته":"We receive your order with the name or dedication exactly as you wrote it","نجهز الهدية ونسلمها لضيوف الرحمن في الحرم":"We prepare the gift and hand it to the guests of Allah at the Haram","نرسل لك مقطع التوثيق على واتساب":"We send you the documentation video on WhatsApp","بعد بدء التجهيز ما يمكن تعديل الاسم أو إلغاء الطلب. راجع سياسة الاستبدال والاسترجاع":"Once preparation starts, the name can’t be changed and the order can’t be cancelled. See the exchange and return policy","عدد الحزم (الحزمة 20 عبوة)":"Number of packs (20 bottles per pack)","اسق ضيف الرحمن ولك الأجر. نوزع كرتون مياه باردة على ضيوف الرحمن في الحرم باسمك أو باسم من تحب":"Give water to the guests of Allah and earn the reward. We hand out cold water cartons to the guests of Allah at the Haram in your name or a loved one’s name","كرتون مياه معبأة بحجم مناسب للحمل":"Bottled water carton, easy to carry","توزيع مباشر على ضيوف الرحمن يدا بيد":"Handed directly to the guests of Allah","مقطع توثيق يوصلك على واتساب":"Documentation video sent to you on WhatsApp","كرسي صلاة خفيف قابل للطي يريح كبار السن ومن يتعب من الوقوف أثناء الصلاة":"A light foldable prayer chair that eases prayer for the elderly and anyone who tires of standing","هيكل معدني متين":"Sturdy metal frame","يطوى ويحمل بسهولة":"Folds and carries easily","مناسب لكبار السن":"Suitable for the elderly","عدد الوجبات (أقل طلب 3)":"Number of meals (minimum 3)","وجبة متكاملة مرتبة تقدم لضيوف الرحمن وقت الإفطار. نجهزها طازجة ونوزعها باسمك":"A complete, neatly packed meal served to the guests of Allah at iftar time. We prepare it fresh and hand it out in your name","وجبة متكاملة في علبة محكمة":"Complete meal in a sealed box","تجهز طازجة يوم التوزيع":"Prepared fresh on the day of distribution","توزيع وقت الإفطار في الحرم":"Handed out at iftar time at the Haram","عدد القطع (أقل طلب 5)":"Number of pieces (minimum 5)","سجادة صلاة ناعمة وخفيفة يحملها ضيف الرحمن معه. رفيقة الصلاة والسكينة في الحرم":"A soft, light prayer rug the guest of Allah carries along, a companion for prayer and serenity at the Haram","خامة ناعمة وخفيفة":"Soft, lightweight fabric","تطوى وتحمل بسهولة":"Folds and carries easily","تهدى باسمك أو باسم من تحب":"Gifted in your name or a loved one’s name","عدد الأطقم (أقل طلب 2)":"Number of sets (minimum 2)","طقم إحرام كامل من قماش قطني مريح مع حقيبته. هدية يحتاجها كل حاج ومعتمر":"A complete ihram set in comfortable cotton with its bag, a gift every Hajj and Umrah pilgrim needs","قطعتين قطن ناعم":"Two pieces of soft cotton","حقيبة حفظ مرتبة":"Neat storage bag","يهدى باسمك أو باسم من تحب":"Gifted in your name or a loved one’s name","عدد القطع (أقل طلب 10)":"Number of pieces (minimum 10)","سبحة أنيقة تبقى مع ضيف الرحمن وتذكره بالدعاء لك ولمن تحب":"An elegant tasbih that stays with the guest of Allah and reminds them to pray for you and your loved ones","حبات متينة بلمسة فاخرة":"Durable build with a premium touch","تغليف مرتب":"Neat packaging","عدد العبوات (العبوة 5 تمرات)":"Number of packs (5 dates per pack)","تمر مختار بعناية في علبة مرتبة تليق بالضيف. يجهز ويوزع على ضيوف الرحمن في الحرم مع كتابة الاسم أو الإهداء اللي تختاره":"Carefully selected dates in a neat box worthy of the guest, prepared and handed out to the guests of Allah at the Haram with the name or dedication you choose","تمر فاخر مختار":"Selected premium dates","علبة مرتبة بشعار زاد الضيف":"Neat box with the Zaad Al-Daif logo","الاسم أو الإهداء مكتوب على العلبة":"Name or dedication written on the box","مسواك طبيعي مغلف بعناية يهدى لضيف الرحمن. سنة نبوية بأجر مستمر":"A natural, carefully wrapped miswak gifted to a guest of Allah, a Sunnah with lasting reward","مسواك طبيعي":"Natural miswak","تغليف صحي محكم":"Hygienic sealed wrap","خفيف ويحمل في الجيب":"Light and pocket-sized","حقيبة فيها أهم ما يحتاجه الحاج والمعتمر في طريقه مرتبة في مكان واحد":"A bag holding the essentials a pilgrim needs on the way, neatly in one place","مستلزمات يومية مختارة":"Selected daily essentials","حقيبة سهلة الحمل":"Easy-to-carry bag","تسلم لضيف الرحمن في الحرم":"Handed to a guest of Allah at the Haram","مظلة خفيفة تحمي ضيف الرحمن من حرارة الشمس في طريقه بين المشاعر":"A light umbrella that protects the guest of Allah from the sun on the way between the holy sites","مظلة خفيفة ومتينة":"Light and sturdy umbrella","تفتح وتطوى بسهولة":"Opens and folds easily","تحمي من الشمس طول اليوم":"Sun protection all day","كرسي متحرك يعين كبار السن وذوي الحاجة من ضيوف الرحمن على التنقل وأداء مناسكهم":"A wheelchair that helps elderly and less mobile guests of Allah move around and perform their rites","هيكل قوي وعجلات ثابتة":"Strong frame and steady wheels","يسلم لمستحقه في الحرم":"Handed to someone in need at the Haram","3 حزم (60 عبوة)":"3 packs (60 bottles)","5 حزم (100 عبوة)":"5 packs (100 bottles)","10 حزم (200 عبوة)":"10 packs (200 bottles)","25 حزمة (500 عبوة)":"25 packs (500 bottles)","50 حزمة (1000 عبوة)":"50 packs (1000 bottles)","10 عبوات (50 تمرة)":"10 packs (50 dates)","20 عبوة (100 تمرة)":"20 packs (100 dates)","50 عبوة (250 تمرة)":"50 packs (250 dates)","100 عبوة (500 تمرة)":"100 packs (500 dates)","3 وجبات":"3 meals","5 وجبات":"5 meals","10 وجبات":"10 meals","20 وجبة":"20 meals","5 سجادات":"5 rugs","10 سجادات":"10 rugs","20 سجادة":"20 rugs","50 سجادة":"50 rugs","طقمين":"2 sets","3 أطقم":"3 sets","5 أطقم":"5 sets","10 أطقم":"10 sets","10 مسابح":"10 tasbihs","20 مسبحة":"20 tasbihs","50 مسبحة":"50 tasbihs","100 مسبحة":"100 tasbihs","10 أعواد":"10 sticks","20 عود":"20 sticks","50 عود":"50 sticks","100 عود":"100 sticks","5 مظلات":"5 umbrellas","10 مظلات":"10 umbrellas","20 مظلة":"20 umbrellas","50 مظلة":"50 umbrellas","١":"1","٢":"2","٣":"3","المصحف الشريف":"The Holy Mushaf","مصحف يكتب عليه اسم من تحب":"A Quran inscribed with a loved one’s name","مياه شرب":"Drinking water","حزم مياه تروي ضيوف الرحمن":"Water packs to refresh the guests of Allah","كرسي الصلاة":"Prayer chair","للجلوس وقت الصلاة لمن يحتاجه":"A seat during prayer for those who need it","سجادة الصلاة":"Prayer rug","طقم الإحرام":"Ihram set","خاتم التسبيح":"Tasbih ring","مسبحة إلكترونية تبقى مع الضيف":"A digital tasbih that stays with the guest","تمر":"Dates","عبوات تمر باسمك أو باسم من تحب":"Date packs in your name or a loved one’s name","سواك":"Miswak","مجموعة نسك":"Nusuk set","مظلة شمسية":"Sun umbrella","للطواف والسعي":"For Tawaf and Sa’i","منتجاتنا":"Our products","يوصلك مقطع التوثيق على واتساب خلال 24 ساعة من التنفيذ":"Your documentation video arrives on WhatsApp within 24 hours of fulfilment","كل المنتجات":"All products","الأكثر طلبا":"Best seller","الأكثر طلبًا":"Best seller","توثيق بالفيديو":"Video proof","يبدأ من":"From","اطلب":"Order","وجبة إفطار":"Iftar meal","أضف للسلة":"Add to cart","إضافة للسلة":"Add to cart","اضف للسلة":"Add to cart","أضف إلى السلة":"Add to cart","اشتر الآن":"Buy now","اشتري الآن":"Buy now","الكمية":"Quantity","السعر":"Price","المرفقات":"Attachments","إضافة ملاحظة":"Add a note","أضف ملاحظة":"Add a note","رقم الموديل":"Model number","الرقم الموديل":"Model number","منتجات مشابهة":"Similar products","قد يعجبك أيضاً":"You may also like","قد يعجبك أيضا":"You may also like","شارك":"Share","مشاركة":"Share","التقييمات":"Reviews","اختر":"Choose","مطلوب":"Required","ر.س":"SAR","شامل الضريبة":"VAT included","السعر شامل الضريبة":"Price includes VAT","متوفر":"In stock","نفدت الكمية":"Out of stock","غير متوفر":"Unavailable","أضف للمفضلة":"Add to wishlist","الرئيسية":"Home","المنتجات":"Products","كل الهدايا":"All Gifts","تفاصيل المنتج":"Product details","الوصف":"Description","وصف المنتج":"Product description","مصاحف وعبادة":"Qurans & Worship","سقيا وضيافة":"Water & Hospitality","مستلزمات الحاج":"Pilgrim Essentials","تقييم المنتج":"Rate the product","جربت هذا المنتج؟ شارك تجربتك 🎉":"Tried this product? Share your experience 🎉","شارك رأيك وساعد غيرك يختار بثقة.":"Share your opinion and help others choose with confidence.","شراء باستخدام":"Buy with","تمت الإضافة إلى السلة":"Added to cart","أطقم وهدايا":"Sets & Gifts","زاد الجمعة":"Zaad Al-Jumuah","زاد السكينة":"Zaad Al-Sakinah","زاد الإحسان":"Zaad Al-Ihsan","زاد العطاء":"Zaad Al-Ataa","زاد الجود":"Zaad Al-Joud","زاد البركة":"Zaad Al-Barakah","زاد النور":"Zaad Al-Noor","10 وجبات + 10 مصاحف + 10 خواتم تسبيح":"10 meals + 10 Qurans + 10 tasbih counters","10 وجبات + 10 عبوات تمر":"10 meals + 10 dates packs","7 وجبات + 7 مصاحف":"7 meals + 7 Qurans","هدية كاملة باسم من تحب":"A complete gift in a loved one’s name","وجبات ومصاحف وخواتم تسبيح باسم من تحب":"Meals Qurans and tasbih counters in a loved one’s name","وجبات وتمر لضيوف الرحمن باسم من تحب":"Meals and dates for the guests of Allah in a loved one’s name","وجبات ومصاحف باسم من تحب":"Meals and Qurans in a loved one’s name","مصحف باسم من تحب + سجادة + سبحة + مسواك + تمر":"A Quran in a loved one’s name + prayer rug + tasbih + miswak + dates","مصحف باسم من تحب + كرسي صلاة":"A Quran in a loved one’s name + prayer chair","العملاء اشتروا أيضًا":"Customers also bought","هدية الجمعة باسم من تحب":"A Friday gift in a loved one’s name","مصحف وكرسي صلاة باسم من تحب":"A Quran and a prayer chair in a loved one’s name"};
  function strip(s){var o='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);if(c===0x640||(c>=0x64b&&c<=0x652))continue;o+=s.charAt(i)}return o}
  function norm(t){return strip(t||'').replace(/\s+/g,' ').trim()}
  var ZN={};for(var zk in ZP){if(ZP.hasOwnProperty(zk))ZN[norm(zk)]=ZP[zk]}
  var AD='٠١٢٣٤٥٦٧٨٩';
  function digits(s){var o='',ok=false;for(var i=0;i<s.length;i++){var p=AD.indexOf(s.charAt(i));if(p>-1){o+=p;ok=true}else if(s.charAt(i)==='٬'){o+=','}else if(s.charAt(i)==='٫'){o+='.'}else o+=s.charAt(i)}return ok?o:null}
  function num(s){var d=digits(s||'')||s||'';var m=String(d).replace(/,/g,'').match(/[0-9]+(\.[0-9]+)?/);return m?parseFloat(m[0]):null}
  function isAr(s){for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);if(c>=0x600&&c<=0x6ff)return true}return false}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function ard(n){return EN?String(n):String(n).replace(/[0-9]/g,function(x){return AD.charAt(+x)})}
  function fmt(n){if(n==null)return '';var r=Math.round(n*100)/100;return String(r)}
  function trn(s){var e=EN&&ZN[norm(s)];return e||s}
  var SAR='<i class="zk-sar" aria-label="'+(EN?'SAR':'ريال')+'"></i>';
  function CUR(){try{var c=salla.config.get('user.currency_code')||'SAR';var a=salla.config.get('currencies')||{};var x=a[c]||{};return {c:c,r:+x.amount||1,s:x.symbol||c}}catch(e){return {c:'SAR',r:1,s:'SAR'}}}
  function SYM(){var k=CUR();return k.c==='SAR'?SAR:'<span class="zk-cs">'+esc(k.s)+'</span>'}
  var IC={
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    chk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  function pid(){var e=document.querySelector('[id^="product-"]');var m=e&&e.id.match(/^product-(\d+)$/);return m?m[1]:''}
  function form(){return document.querySelector('form.product-form')}
  function main(){return document.querySelector('[id^="product-"] .main-content')}
  var CFG=null;
  function cfg(){if(CFG)return CFG;var id=pid();if(!id)return null;var c=PD[id];if(!c){var h=main()&&main().querySelector('h1');var t=norm(h&&h.textContent);for(var n in BUN){if(BUN.hasOwnProperty(n)&&t.indexOf(norm(n))>-1){c=BUN[n];break}}}
    if(!c)c={k:'one'};c.id=id;CFG=c;return c}
  function css(){if(document.getElementById('zk-css'))return;var s=document.createElement('style');s.id='zk-css';s.textContent=[
    '.zk-sar{display:inline-block!important;width:.8em;height:.9em;background:currentColor;-webkit-mask:url('+GH+'sar.png) center/contain no-repeat;mask:url('+GH+'sar.png) center/contain no-repeat;vertical-align:-.1em;margin:0 .2em}',
    '[id^="product-"] .main-content>.zk-h{display:none!important}',
    '#zk-badge{display:flex;align-items:center;gap:6px;color:#B88458;font-weight:800;font-size:13px;margin:0 0 6px}',
    '#zk-badge:before{content:"";width:7px;height:7px;border-radius:50%;background:#B88458}',
    '#zk-meta{margin:10px 0 4px}',
    '#zk-meta .zk-pill{display:inline-flex;align-items:center;gap:8px;background:#2E3A33;color:#F4EFE6;font-weight:700;font-size:12.5px;padding:7px 14px 8px;border-radius:999px}',
    '#zk-meta .zk-pill:before{content:"";width:8px;height:8px;border-radius:50%;background:#7BC48F;box-shadow:0 0 0 3px rgba(123,196,143,.25)}',
    '#zk-meta .zk-pr{display:flex;align-items:center;gap:4px;margin:12px 0 0;color:#425548;font-weight:900;font-size:30px;line-height:1.2}',
    '#zk-meta .zk-pr .zk-sar{width:.72em;height:.82em}','.zk-cs{font-weight:800;font-size:.8em;margin:0 .25em}','#zk-meta .zk-old{margin-inline-start:8px;color:#8a948c;font-size:14px;font-weight:700}',
    '#zk-meta .zk-tl{margin:2px 0 0;color:#2E3A33;font-weight:700;font-size:13px}',
    '.zk-card{background:#fff;border:1px solid #E6DED1;border-radius:18px;padding:16px 18px;margin:14px 0}',
    '.zk-sh{display:flex;align-items:center;gap:8px;font-weight:800;color:#2E3A33;font-size:15px;margin:0 0 4px}',
    '.zk-sh i{color:#B3261E;font-style:normal}',
    '.zk-n{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#425548;color:#F4EFE6;font-size:12.5px;font-weight:800;line-height:1}',
    '.zk-sd{margin:0 0 12px;color:#6B7A70;font-size:12.5px;line-height:1.8}',
    '.zk-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.zk-chip{position:relative;display:inline-flex;align-items:center;gap:6px;background:#F4EFE6;border:1.5px solid #E6DED1;color:#2E3A33;border-radius:12px;padding:9px 14px 10px;font:inherit;font-weight:800;font-size:13px;line-height:1.3;cursor:pointer;transition:background .15s,border-color .15s,color .15s}',
    '.zk-chip:hover{border-color:#B88458}',
    '.zk-chip em{font-style:normal;font-weight:700;opacity:.85;white-space:nowrap}',
    '.zk-chip.on{background:#425548;border-color:#425548;color:#fff;box-shadow:0 8px 16px -10px rgba(46,58,51,.8)}',
    '.zk-chip .zk-tag{background:#F6E6D3;color:#8A5A2E;font-size:10.5px;font-weight:800;padding:2px 7px 3px;border-radius:999px;white-space:nowrap}',
    '.zk-chips.zk-num{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));max-width:340px}',
    '.zk-chips.zk-num .zk-chip{justify-content:center;font-size:15px;padding:10px 6px 11px}',
    '#zname{background:#fff;border:1px solid #E6DED1;border-radius:18px;padding:16px 18px;margin:14px 0}',
    '#zname .zk-sd{margin-bottom:10px}',
    '#zname textarea,#zname input{width:100%;border:1px solid #D9CFBF;border-radius:12px;background:#FBF8F3;padding:11px 13px;font:inherit;font-size:14px;color:#2E3A33;outline:0;box-sizing:border-box;resize:vertical}',
    '#zname textarea{min-height:84px}',
    '#zname textarea:focus,#zname input:focus{border-color:#425548;background:#fff;box-shadow:0 0 0 3px rgba(66,85,72,.12)}',
    '#zname .zn-l{display:grid;gap:8px;max-height:380px;overflow:auto;padding:2px}',
    '#zname .zk-row{display:flex;align-items:center;gap:8px}',
    '#zname .zk-row .zk-n{background:#E9EFE8;color:#425548}',
    '#zname .zk-ft{display:flex;justify-content:space-between;gap:10px;margin:8px 0 0;color:#8A6A4A;font-size:12px}',
    '#zname .zk-ft b{display:inline-block;color:#6B7A70;font-weight:700;direction:ltr;unicode-bidi:isolate}',
    '#zname .zn-e{color:#B3261E;font-size:12.5px;font-weight:700;margin:8px 0 0}',
    '#zname.zn-err textarea,#zname.zn-err input.zn-x{border-color:#B3261E}',
    '#zk-ok{display:flex;align-items:flex-start;gap:7px;margin:4px 2px 12px;color:#6B7A70;font-size:12px;line-height:1.8}',
    '#zk-ok svg{flex:none;width:14px;height:14px;color:#425548;margin-top:4px}',
    '#zk-ok a{color:#425548;font-weight:700;text-decoration:underline}',
    'form.product-form section.zk-b1{background:#EDF1EB!important;border-radius:18px 18px 0 0!important;margin:0!important;padding:16px 18px 6px!important}',
    'form.product-form section.zk-b2{background:#EDF1EB!important;border-radius:0 0 18px 18px!important;margin:0 0 6px!important;padding:8px 18px 18px!important}',
    'form.product-form section.zk-b1 .total-price{color:#2E3A33!important;font-weight:900!important}',
    '#zk-pay{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:12px 0 4px}',
    '#zk-pay span{display:inline-flex;align-items:center;justify-content:center;width:46px;height:30px;background:#fff;border:1px solid #E6DED1;border-radius:7px}',
    '#zk-pay img{max-width:34px;max-height:20px;display:block}',
    '#zk-det h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;color:#425548;font-size:16px;font-weight:800}',
    '#zk-det h3 svg{width:18px;height:18px;color:#B88458}',
    '#zk-det p{margin:0 0 6px;color:#2E3A33;font-size:13.5px;line-height:1.95}',
    '#zk-det p b{font-weight:800}',
    '#zk-det .zk-dis{color:#6B7A70;font-size:12.5px;margin:8px 0 0}',
    '#zk-doc{position:relative;overflow:hidden;border-radius:22px;padding:22px 18px 24px;margin:16px 0;text-align:center;color:#F4EFE6;background:radial-gradient(120% 90% at 90% 0%,#56705d 0%,#425548 38%,#2E3A33 100%)}',
    '#zk-doc .zk-dpill{display:inline-flex;align-items:center;gap:6px;background:rgba(184,132,88,.22);color:#F1D7BB;border:1px solid rgba(184,132,88,.45);font-weight:700;font-size:12px;padding:5px 12px 6px;border-radius:999px}',
    '#zk-doc .zk-dpill svg{width:13px;height:13px}',
    '#zk-doc h3{margin:12px 0 4px;color:#fff;font-size:19px;font-weight:900}',
    '#zk-doc p{margin:0 auto 16px;max-width:420px;color:#D8E0D6;font-size:12.5px;line-height:1.8}',
    '#zk-doc .zk-ph{position:relative;width:232px;max-width:78%;margin:0 auto;background:#141a17;border-radius:30px;padding:9px;box-shadow:0 24px 44px -24px rgba(0,0,0,.8)}',
    '#zk-doc .zk-scr{position:relative;border-radius:23px;overflow:hidden;background:#E9E2D6;height:390px;display:flex;flex-direction:column;text-align:start}',
    '#zk-doc .zk-hd{display:flex;align-items:center;gap:8px;background:#425548;color:#fff;padding:12px 12px 10px}',
    '#zk-doc .zk-av{flex:none;width:30px;height:30px;border-radius:50%;background:#F4EFE6 url('+GH+'logo-olive.svg) center/70% no-repeat}',
    '#zk-doc .zk-hd b{display:block;font-size:13px;font-weight:800;line-height:1.3}',
    '#zk-doc .zk-hd small{display:block;font-size:10.5px;color:#cfd8cd}',
    '#zk-doc .zk-demo{position:absolute;top:56px;left:50%;transform:translateX(-50%);background:rgba(46,58,51,.88);color:#fff;font-size:10.5px;font-weight:700;padding:3px 10px 4px;border-radius:999px;z-index:2;white-space:nowrap}',
    '#zk-doc .zk-msgs{flex:1;display:flex;flex-direction:column;gap:8px;padding:34px 10px 12px}',
    '#zk-doc .zk-m{align-self:flex-start;max-width:86%;background:#fff;color:#2E3A33;border-radius:12px;padding:7px 10px 5px;font-size:11.5px;line-height:1.7;box-shadow:0 1px 1px rgba(0,0,0,.08);opacity:0;transform:translateY(8px);animation:zkMsg 10s infinite}',
    '#zk-doc .zk-m small{display:block;text-align:end;color:#8a948c;font-size:9.5px;direction:ltr}',
    '#zk-doc .zk-m:nth-child(2){animation-delay:1.2s}#zk-doc .zk-m:nth-child(3){animation-delay:2.4s}',
    '#zk-doc .zk-vid{position:relative;display:block;width:150px;aspect-ratio:4/5;border-radius:9px;overflow:hidden;background:#cfd6cc center/cover no-repeat;margin:2px 0 4px}',
    '#zk-doc .zk-vid:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45))}',
    '#zk-doc .zk-vid span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.92);color:#425548;display:flex;align-items:center;justify-content:center;z-index:1}',
    '#zk-doc .zk-vid span svg{width:18px;height:18px;margin-inline-start:2px}',
    '@keyframes zkMsg{0%{opacity:0;transform:translateY(8px)}6%{opacity:1;transform:none}88%{opacity:1;transform:none}96%,100%{opacity:0;transform:translateY(8px)}}',
    '#zfaq{margin:18px 0}',
    '#zfaq h3{margin:0;font-size:17px;font-weight:800;color:#2E3A33}',
    '#zfaq .zf-s{margin:2px 0 10px;color:#6B7A70;font-size:12.5px}',
    '#zfaq details{background:#fff;border:1px solid #E6DED1;border-radius:14px;padding:12px 14px;margin:0 0 8px}',
    '#zfaq summary{cursor:pointer;font-weight:800;color:#2E3A33;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13.5px}',
    '#zfaq summary::-webkit-details-marker{display:none}',
    '#zfaq summary:after{content:"+";flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#E9EFE8;color:#425548;font-weight:800}',
    '#zfaq details[open] summary:after{content:"−";background:#425548;color:#fff}',
    '#zfaq details p{margin:8px 0 2px;color:#4A5850;font-size:13px;line-height:1.85}',
    '[dir=ltr].zk-card,#zfaq[dir=ltr],#zname[dir=ltr]{text-align:left}'
  ].join('');document.head.appendChild(s)}
  function hide(el){if(el&&!el.classList.contains('zk-h'))el.classList.add('zk-h')}
  function nativeNote(){var f=form();return f&&f.querySelector('textarea[name=notes]')}
  function qtyIn(){var f=form();return f&&f.querySelector('input[name=quantity]')}
  function qty(){var q=qtyIn();var n=parseInt(digits(q&&q.value||'')||(q&&q.value),10);return isNaN(n)||n<1?1:Math.min(n,100)}
  function setQty(n){var qi=document.querySelector('form.product-form salla-quantity-input');var q=qtyIn();try{if(qi&&qi.setValue)qi.setValue(n)}catch(e){}
    if(q&&String(q.value)!==String(n)){q.value=n;try{q.dispatchEvent(new Event('input',{bubbles:true}));q.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}}
  function setNative(v){var t=nativeNote();if(!t||t.value===v)return;t.value=v;try{t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}
  function compose(){var b=document.getElementById('zname');if(!b)return '';if(b.__q){var ins=b.querySelectorAll('input.zn-x'),a=[];var one=(cfg()||{}).u==='b',f0=ins[0]?ins[0].value.trim():'',df=false;for(var j=1;j<ins.length;j++){var w=ins[j].value.trim();if(w&&w!==f0)df=true}if(one&&!df)return f0;for(var i=0;i<ins.length;i++){var v=ins[i].value.trim()||(one?f0:'');a.push(ins.length>1?(i+1)+'- '+v:v)}return a.join('\n')}var t=b.querySelector('textarea');return t?t.value.trim():''}
  function sync(){setNative(compose())}
  function filled(){var b=document.getElementById('zname');if(!b)return true;var xs=b.querySelectorAll(b.__q?'input.zn-x':'textarea');var m=(b.__q&&(cfg()||{}).u==='b')?Math.min(1,xs.length):xs.length;for(var i=0;i<m;i++)if(!xs[i].value.trim())return false;return true}
  function hideNativeRow(){var t=nativeNote();if(!t)return;var cc=t.closest('.collapse-content');var row=t.closest('.sm\\:grid')||(cc&&cc.parentElement&&cc.parentElement.parentElement);if(!row||row.__zh)return;row.__zh=1;row.style.display='none';var sec=row.closest('section');if(sec&&!sec.contains(document.getElementById('zname'))){var other=[].some.call(sec.children,function(c){return c!==row&&c.offsetParent!==null&&c.textContent.trim()});if(!other)sec.style.display='none'}}
  /* ===== أعلى الصفحة: شارة + توثيق + السعر ===== */
  var PR={},BASE=null,SEL=null,OLD=null;
  function priceText(n){return '<span>'+esc(fmt(n))+'</span>'+SYM()}
  function top(){var m=main(),c=cfg();if(!m||!c)return;var h1=m.querySelector(':scope>h1');if(!h1)return;
    if(c.best&&!document.getElementById('zk-badge')){var b=document.createElement('div');b.id='zk-badge';b.textContent=L.best;m.insertBefore(b,h1)}
    var meta=document.getElementById('zk-meta');
    if(!meta){meta=document.createElement('div');meta.id='zk-meta';meta.innerHTML='<span class="zk-pill">'+esc(L.pill)+'</span><div class="zk-pr"></div><div class="zk-tl" hidden></div>';
      var sub=m.querySelector(':scope>h2.product-entry__sub-title');var after=sub||h1;m.insertBefore(meta,after.nextSibling)}
    var np=[].filter.call(m.children,function(x){return x.tagName==='DIV'&&!x.id&&x.querySelector('p.font-bold,.total-price')&&x.getBoundingClientRect().height<120&&x.compareDocumentPosition(meta)&Node.DOCUMENT_POSITION_PRECEDING})[0];
    if(np){if(BASE==null){var ps=[].filter.call(np.querySelectorAll('p.font-bold,.total-price'),function(p){return p.offsetParent!==null});var bv=num(ps[0]&&ps[0].textContent);if(bv)BASE=bv;var ol=[].filter.call(np.querySelectorAll('.line-through'),function(p){return p.offsetParent!==null})[0];var ov=num(ol&&ol.textContent);if(ov&&bv&&ov>bv)OLD=ov}hide(np)}
    if(BASE==null){var tpE=[].filter.call(document.querySelectorAll('form.product-form .total-price'),function(x){return x.offsetParent!==null})[0];var tv=num(tpE&&tpE.textContent);if(tv)BASE=Math.round(tv/qty()*100)/100}
    paintPrice()}
  function paintPrice(){var meta=document.getElementById('zk-meta');if(!meta)return;var c=cfg();var v=null;if(c&&c.k==='opt'&&SEL&&PR[SEL]!=null)v=PR[SEL];if(v==null)v=BASE;
    var pr=meta.querySelector('.zk-pr');var want=v==null?'':priceText(v)+(OLD&&c&&c.k!=='opt'?'<s class="zk-old">'+esc((EN?'instead of ':'بدل ')+fmt(OLD))+'</s>':'');if(pr.__v!==want){pr.__v=want;pr.innerHTML=want}
    var tl=meta.querySelector('.zk-tl');var lab=SEL&&OPT&&OPT.vals[SEL];if(lab){var tx=L.tot+trn(lab);if(tl.textContent!==tx)tl.textContent=tx;tl.hidden=false}else tl.hidden=true}
  /* ===== الخطوة ١: اختيارات الباقة كأزرار ===== */
  var OPT=null;
  function getPrice(id,o,v){var c='zkp:'+CUR().c+':'+id+':'+v+':'+Math.floor(Date.now()/60000);try{var s=sessionStorage.getItem(c);if(s)return Promise.resolve(+s)}catch(e){}
    var op={};op[o]=v;if(OPT)OPT.net=1;return salla.product.getPrice({id:+id,quantity:1,options:op}).then(function(r){var p=r&&r.data&&(r.data.price!=null?r.data.price:(r.data.base_currency_price&&r.data.base_currency_price.amount));if(p!=null){try{sessionStorage.setItem(c,String(p))}catch(e){}}return p})}
  function loadPrices(){if(!OPT||OPT.loading)return;if(!(window.salla&&salla.product&&salla.product.getPrice)){setTimeout(loadPrices,700);return}OPT.loading=1;var id=cfg().id;
    OPT.net=0;OPT.order.reduce(function(pr,v){return pr.then(function(){return getPrice(id,OPT.oid,v).then(function(p){if(p!=null){PR[v]=p;var b=document.querySelector('#zk-s1 .zk-chip[data-v="'+v+'"] .zk-cp');if(b){b.innerHTML=priceText(p);b.parentNode.hidden=false}paintPrice()}}).catch(function(){})})},Promise.resolve()).then(function(){if(OPT.net)refreshNative()})}
  function refreshNative(){var c=cfg();if(!(c&&c.k==='opt'&&OPT&&SEL))return;try{var op={};op[OPT.oid]=+SEL;salla.product.getPrice({id:+c.id,quantity:qty(),options:op})}catch(e){}}
  function chooseOpt(v,silent){var oc=form()&&form().querySelector('salla-product-options');var sel=oc&&oc.querySelector('select');if(!sel)return;SEL=String(v);
    if(String(sel.value)!==String(v)){sel.value=v;try{sel.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}
    [].forEach.call(document.querySelectorAll('#zk-s1 .zk-chip'),function(b){b.classList.toggle('on',b.getAttribute('data-v')===String(v))});paintPrice()}
  function step1(){var c=cfg(),f=form();if(!c||!f||document.getElementById('zk-s1'))return;var oc=f.querySelector('salla-product-options');
    if(c.k==='opt'){if(!oc)return;var opts=[];try{opts=JSON.parse(oc.getAttribute('options')||'[]')}catch(e){}if(opts.length!==1||opts[0].type!=='single-option')return;var sel=oc.querySelector('select');if(!sel)return;
      var o=opts[0];OPT={oid:o.id,vals:{},order:[]};o.details.forEach(function(d){OPT.vals[String(d.id)]=d.name;OPT.order.push(String(d.id))});
      var w=document.createElement('div');w.id='zk-s1';w.className='zk-card';if(EN)w.setAttribute('dir','ltr');
      var h='<div class="zk-sh"><span class="zk-n">'+ard(1)+'</span><span>'+esc(trn(o.name))+'</span>'+(o.required?'<i>*</i>':'')+'</div><div class="zk-chips">';
      OPT.order.forEach(function(v,i){h+='<button type="button" class="zk-chip" data-v="'+v+'">'+(c.tag&&i===1?'<span class="zk-tag">'+esc(L.best)+'</span>':'')+'<span>'+esc(trn(OPT.vals[v]))+'</span><em hidden>· <b class="zk-cp"></b></em></button>'});
      w.innerHTML=h+'</div>';f.insertBefore(w,startRef(f));oc.classList.add('zk-h');oc.style.setProperty('display','none','important');
      w.addEventListener('click',function(e){var b=e.target.closest('.zk-chip');if(b)chooseOpt(b.getAttribute('data-v'))});
      var cur=sel.value&&OPT.vals[String(sel.value)]?String(sel.value):OPT.order[0];chooseOpt(cur);loadPrices();return}
  }
  function startRef(f){var a=f.querySelector(':scope>salla-product-options')||f.querySelector(':scope>salla-hook[name="product:single.form.start"]');return a?a.nextSibling:f.firstChild}
  function markQty(){var n=qty();[].forEach.call(document.querySelectorAll('#zk-s1 .zk-chip[data-n]'),function(b){b.classList.toggle('on',+b.getAttribute('data-n')===n)})}
  /* ===== الخطوة ٢: الاسم أو عبارة الإهداء / اسم لكل وحدة ===== */
  function qInputs(b){var n=qty();var box=b.querySelector('.zn-l');if(!box)return;var cur=box.querySelectorAll('input.zn-x');if(cur.length===n)return;var vals=[].map.call(cur,function(x){return x.value});box.innerHTML='';var u=UN[LG][cfg().u||'q'];
    for(var i=0;i<n;i++){var r=document.createElement('div');r.className='zk-row';r.innerHTML='<span class="zk-n">'+ard(i+1)+'</span>';var inp=document.createElement('input');inp.className='zn-x';inp.type='text';inp.maxLength=60;inp.placeholder=u[3]+' '+ard(i+1);inp.value=vals[i]||'';r.appendChild(inp);box.appendChild(r)}sync()}
  function counter(b){var t=b.querySelector('textarea'),k=b.querySelector('.zk-cnt');if(t&&k){var s=t.value.length+' / 120';if(k.textContent!==s)k.textContent=s}}
  function nameCard(){var c=cfg(),f=form();if(!c||!f||!nativeNote())return;var b=document.getElementById('zname');
    if(b&&b.__v2){if(b.__q)qInputs(b);hideNativeRow();return}
    var s1=document.getElementById('zk-s1');
    if(c.k==='opt'&&!s1){var oc0=f.querySelector(':scope>salla-product-options');var chip=false;try{var op0=JSON.parse(oc0&&oc0.getAttribute('options')||'[]');chip=op0.length===1&&op0[0].type==='single-option'}catch(e){}if(chip)return}
    var pre=nativeNote().value;if(b)b.remove();
    b=document.createElement('div');b.id='zname';b.__v2=1;b.__q=(c.k==='qty');if(EN)b.setAttribute('dir','ltr');
    var stepN=(c.k==='one'||c.k==='qty')?1:2;var u=b.__q?UN[LG][c.u]:null;
    var h='<div class="zk-sh"><span class="zk-n">'+ard(stepN)+'</span><span>'+esc(b.__q?u[1]:L.t)+'</span><i>*</i></div><p class="zk-sd">'+esc(b.__q?u[2]:L.d)+'</p>';
    h+=b.__q?'<div class="zn-l"></div>':'<textarea rows="3" maxlength="120" placeholder="'+esc(L.p)+'"></textarea>';
    h+='<div class="zk-ft"><span>'+esc(L.s)+'</span>'+(b.__q?'':'<b class="zk-cnt"></b>')+'</div><p class="zn-e" hidden>'+esc(b.__q?L.qe:L.e)+'</p>';
    b.innerHTML=h;
    if(s1&&s1.parentNode===f)f.insertBefore(b,s1.nextSibling);else f.insertBefore(b,startRef(f));
    if(pre&&!b.__q)b.querySelector('textarea').value=pre.slice(0,120);
    if(b.__q)qInputs(b);counter(b);
    b.addEventListener('input',function(){sync();counter(b);if(filled()){b.classList.remove('zn-err');b.querySelector('.zn-e').hidden=true}});
    b.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT')e.preventDefault()});
    hideNativeRow();sync()}
  /* ===== التفويض + صندوق الشراء + طرق الدفع ===== */
  function box(){var f=form();if(!f)return;var nb=document.getElementById('zname');
    if(nb&&!document.getElementById('zk-ok')){var ok=document.createElement('p');ok.id='zk-ok';if(EN)ok.setAttribute('dir','ltr');ok.innerHTML=IC.chk+'<span>'+esc(L.ok1)+'<a href="'+EXE+'">'+esc(L.ok2)+'</a>.</span>';nb.parentNode.insertBefore(ok,nb.nextSibling)}
    var bar=f.querySelector('section.sticky-product-bar');if(bar&&!bar.classList.contains('zk-b2'))bar.classList.add('zk-b2');
    var ps=[].filter.call(f.querySelectorAll(':scope>section'),function(s){return s.querySelector('.price-wrapper')})[0];if(ps&&!ps.classList.contains('zk-b1'))ps.classList.add('zk-b1');
    if(!document.getElementById('zk-pay')&&f.parentNode){var pay=document.createElement('div');pay.id='zk-pay';pay.innerHTML=['mada','visa','master','apple_pay'].map(function(n){return '<span><img src="'+GH+'pay/'+n+'.svg" alt="'+n+'" loading="lazy"></span>'}).join('');f.parentNode.insertBefore(pay,f.nextSibling)}}
  /* ===== تفاصيل المنتج + شاهد كيف نوثق + أسئلة شائعة ===== */
  function slideImg(){var ims=[].slice.call(document.querySelectorAll('.sidebar img')).map(function(i){return i.currentSrc||i.src||i.getAttribute('data-src')||''}).filter(function(u){return /^https?:/.test(u)});var seen={},u=[];ims.forEach(function(x){if(!seen[x]){seen[x]=1;u.push(x)}});return u[2]||u[1]||u[0]||''}
  function details(){var c=cfg();var pay=document.getElementById('zk-pay');if(!c||!pay)return;var d=document.querySelector('.product__description');
    if(!document.getElementById('zk-det')){var ds=DS[c.d||c.id];var w=document.createElement('div');w.id='zk-det';w.className='zk-card';if(EN)w.setAttribute('dir','ltr');var h='<h3>'+IC.doc+esc(L.det)+'</h3>';
      if(ds){var t=ds[LG];h+='<p>'+esc(t[0])+'</p><p><b>'+esc(L.inc)+'</b> '+esc(t[1])+'</p><p><b>'+esc(L.exe)+'</b> '+esc(L.exeT)+'</p><p class="zk-dis">'+esc(L.dis)+'</p>'}
      else{if(!d)return;h+='<div class="zk-orig"></div>'}
      w.innerHTML=h;if(!ds&&d){var cl=d.cloneNode(true);cl.classList.remove('zk-h');w.querySelector('.zk-orig').appendChild(cl)}
      pay.parentNode.insertBefore(w,pay.nextSibling)}
    if(d&&DS[c.d||c.id])hide(d);
    var det=document.getElementById('zk-det');
    if(det&&!document.getElementById('zk-doc')){var doc=document.createElement('div');doc.id='zk-doc';if(EN)doc.setAttribute('dir','ltr');var im=slideImg();
      doc.innerHTML='<span class="zk-dpill">'+IC.pin+esc(L.dp)+'</span><h3>'+esc(L.dt)+'</h3><p>'+esc(L.ds)+'</p>'
        +chat();
      chatWire(doc);
      det.parentNode.insertBefore(doc,det.nextSibling)}
    else if(det){var vd=document.querySelector('#zk-doc .zk-vid');if(vd&&!vd.style.backgroundImage){var im2=slideImg();if(im2)vd.style.backgroundImage='url("'+im2.replace(/"/g,'')+'")'}}
    var docEl=document.getElementById('zk-doc');var fq=document.getElementById('zfaq');
    if(docEl&&(!fq||!fq.__v2)){if(fq)fq.remove();var items=FAQ[LG].slice();if(c.k==='qty')items.splice(1,0,FQ[LG]);else if(c.k==='opt')items.splice(1,0,FP[LG]);
      var hh='<h3>'+esc(L.ft)+'</h3><p class="zf-s">'+esc(L.fs)+'</p>';for(var i=0;i<items.length;i++)hh+='<details><summary>'+esc(items[i][0])+'</summary><p>'+esc(items[i][1])+'</p></details>';
      var fw=document.createElement('div');fw.id='zfaq';fw.__v2=1;fw.innerHTML=hh;if(EN)fw.setAttribute('dir','ltr');docEl.parentNode.insertBefore(fw,docEl.nextSibling)}}
  function cleanup(){var c=cfg(),m=main();if(!c||!m)return;
    [].forEach.call(m.querySelectorAll(':scope>div.flex'),function(x){if(x.querySelector('salla-social-share'))hide(x)});
    if(!c.sku){var sk=m.querySelector(':scope>.product-sku-wrapper');if(sk)hide(sk)}
    [].forEach.call(document.querySelectorAll('.sidebar .promotion-title'),function(x){x.style.setProperty('display','none','important')});
    var rt=document.querySelector('h2.similar-products__title');if(rt&&rt.textContent.trim()!==L.rel)rt.textContent=L.rel}
  function stop(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  function guard(e){var t=e.target;if(!t||!t.closest)return;var btn=t.closest('salla-add-product-button,salla-quick-buy,.s-add-product-button-main');if(!btn)return;
    var card=btn.closest('.s-product-card-entry,custom-salla-product-card,salla-product-card');
    if(card){var a=card.querySelector('a[href*="/p"]')||card.querySelector('a[href]');if(a){stop(e);location.href=a.href}return}
    var b=document.getElementById('zname');if(!b)return;sync();if(filled())return;stop(e);b.classList.add('zn-err');b.querySelector('.zn-e').hidden=false;try{b.scrollIntoView({behavior:'smooth',block:'center'})}catch(x){}
    var first=[].filter.call(b.querySelectorAll('textarea,input.zn-x'),function(x){return !x.value.trim()})[0];if(first)setTimeout(function(){first.focus()},350)}
  document.addEventListener('click',guard,true);
  function trNode(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode())list.push(n);
    for(var i=0;i<list.length;i++){var t=list[i],v=t.nodeValue,k=norm(v);if(!k||!isAr(k))continue;var e=ZN[k];if(!e&&/^[٠-٩٬٫.,\s]+$/.test(k))e=digits(k);if(e){var lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0];t.nodeValue=lead+e+tail}}
    if(root.querySelectorAll)[].forEach.call(root.querySelectorAll('[placeholder],[aria-label],img[alt],[title]'),function(el){['placeholder','aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);var e=v&&ZN[norm(v)];if(e)el.setAttribute(a,e)})})}
  function trAll(){if(!EN)return;var sel='[id^="product-"],form.product-form,.sticky-product-bar,.breadcrumbs,nav[class*=breadcrumb],.s-product-card-entry,#zkg,#zkh,salla-products-slider,.s-product-options-wrapper';[].forEach.call(document.querySelectorAll(sel),trNode);
    [].forEach.call(document.querySelectorAll('.product__description,.product__description article,.product__description [dir=rtl]'),function(x){x.setAttribute('dir','ltr');x.style.textAlign='left'});
    [].forEach.call(document.querySelectorAll('.product__description ul'),function(u){u.style.padding='0 0 0 18px'});
    var ti=document.title,p0=ti.split('|')[0],k=norm(p0);if(ZN[k])document.title=ti.replace(p0.trim(),ZN[k])}
  var VB='<svg class="zk-vb" viewBox="0 0 24 24" aria-label="verified"><path fill="#3B97EE" d="M12 1.5l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.9-2.5 1.7-.9 2.9-3-.2L12 22.5l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.9-1-2.8 2.5-1.7.9-2.9 3 .2z"/><path fill="none" stroke="#fff" stroke-width="2.6" d="M7.6 12.3l3 3 5.8-6"/></svg>';
  var YT='_s1TWbH0JBk';
  function chat(){var sv=function(p,f){return '<svg viewBox="0 0 24 24"'+(f?' class="f"':'')+'>'+p+'</svg>'};
    var bk=sv('<path d="M9 5l7 7-7 7"/>'),vc=sv('<rect x="2.5" y="6.5" width="13" height="11" rx="2.5"/><path d="M15.5 10.5l5-3v9l-5-3"/>'),pc=sv('<path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>'),
      mc=sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),pl=sv('<path d="M12 5v14M5 12h14"/>');
    return '<div class="zk-chat"'+(EN?' dir="ltr"':'')+'><div class="zk-cph"><div class="zk-cscr">'
    +'<div class="zk-csb" dir="ltr"><b>9:41</b><i class="zk-csi"><s></s><s></s><s></s><s></s><em></em></i></div>'
    +'<div class="zk-chd"><span class="zk-cbk">'+bk+'</span><span class="zk-cav"></span><div class="zk-cnm"><b>'+esc(L.st)+VB+'</b><small>'+esc(L.ss)+'</small></div><span class="zk-cic">'+vc+pc+'</span></div>'
    +'<div class="zk-cms"><div class="zk-cday">'+(EN?'Today':'اليوم')+'</div><div class="zk-cm">'+esc(L.m1)+'<small>'+esc(L.t1)+'</small></div><div class="zk-cm">'+esc(L.m2)+'<small>'+esc(L.t2)+'</small></div>'
    +'<div class="zk-cm zk-cmv"><span class="zk-cv" style="background-image:url('+GH+'doc/zad-tawthiq.jpg?v=2)"><button type="button" aria-label="'+esc(L.watch)+'"><span>'+IC.play+'</span></button></span>'+esc(L.m3)+'<small>'+esc(L.t3)+'</small></div>'
    +'<div class="zk-ctyp"><i></i><i></i><i></i></div></div>'
    +'<div class="zk-cin"><span class="zk-cpl">'+pl+'</span><span class="zk-cfd">'+(EN?'Message':'رسالة')+'</span><span class="zk-cmc">'+mc+'</span></div>'
    +'<div class="zk-cfs"><div class="zk-cfo"><div class="zk-cft"><button type="button" class="zk-cx" aria-label="close">'+sv('<path d="M6 6l12 12M18 6L6 18"/>')+'</button><button type="button" class="zk-csn" aria-label="sound">'+sv('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</button></div>'
    +'<div class="zk-cfb"><div class="zk-cfu"><span class="zk-cav"></span><b>'+esc(L.st)+VB+'</b></div><p>'+esc(L.m3)+'</p><a class="zk-cyt" href="https://youtube.com/shorts/'+YT+'" target="_blank" rel="noopener">'+sv('<path class="f" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8z"/><path class="w" d="M10 15l5-3-5-3z"/>',1)+(EN?'Watch on YouTube':'شاهده على يوتيوب')+'</a></div>'
    +'<i class="zk-cpr"><em></em></i></div></div><span class="zk-ctap"></span></div>'
    +'<span class="zk-c24"><b>24</b><span>'+esc(L.c1)+'<br>'+esc(L.c2)+'</span></span></div></div>'}
  function chatWire(root){var ch=root.querySelector('.zk-chat');if(!ch||ch.__w)return;ch.__w=1;
    var ms=ch.querySelectorAll('.zk-cm'),cv=ch.querySelector('.zk-cv'),scr=ch.querySelector('.zk-cscr'),fs=ch.querySelector('.zk-cfs'),tap=ch.querySelector('.zk-ctap'),pr=ch.querySelector('.zk-cpr em'),done=0,open=0;
    function rel(el){var a=el.getBoundingClientRect(),b=scr.getBoundingClientRect(),k=(b.width/scr.offsetWidth)||1;return{l:(a.left-b.left)/k,t:(a.top-b.top)/k,w:a.width/k,h:a.height/k}}
    function box(r){fs.style.left=r.l+'px';fs.style.top=r.t+'px';fs.style.width=r.w+'px';fs.style.height=r.h+'px'}
    function full(m){if(open)return;open=1;ch.classList.add('zfs');fs.style.transition='none';box(rel(cv));fs.classList.add('on');void fs.offsetWidth;
      fs.style.transition='';box({l:0,t:0,w:scr.offsetWidth,h:scr.offsetHeight});
      setTimeout(function(){if(!open||fs.querySelector('video'))return;var v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
        v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.setAttribute('muted','');v.preload='auto';v.poster=GH+'doc/zad-tawthiq.jpg?v=2';v.src=GH+'doc/zad-tawthiq.mp4?v=2';
        fs.insertBefore(v,fs.firstChild);snd(!m);var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;snd(false);v.play()});
        v.addEventListener('timeupdate',function(){if(v.duration)pr.style.width=(v.currentTime/v.duration*100)+'%'});
        v.addEventListener('click',function(e){e.stopPropagation();if(v.paused)v.play();else v.pause();fs.classList.toggle('zps',v.paused)})},420)}
    function snd(on){var v=fs.querySelector('video');if(v){v.muted=!on;if(on&&v.paused)v.play()}fs.classList.toggle('zsn',!!on)}
    function shut(){if(!open)return;open=0;ch.classList.remove('zfs');var v=fs.querySelector('video');if(v){v.pause();v.remove()}pr.style.width='0';fs.classList.remove('zps','zsn');box(rel(cv));setTimeout(function(){if(!open)fs.classList.remove('on')},480)}
    function demo(){var r=rel(cv);tap.style.left=(scr.offsetWidth*.78)+'px';tap.style.top=(scr.offsetHeight*.9)+'px';tap.classList.add('on');
      setTimeout(function(){tap.style.left=(r.l+r.w/2)+'px';tap.style.top=(r.t+r.h/2)+'px'},60);
      setTimeout(function(){tap.classList.add('hit')},1000);
      setTimeout(function(){tap.classList.remove('on','hit');full(1)},1350)}
    function seq(){if(done)return;done=1;var ty=ch.querySelector('.zk-ctyp');[300,1900,3500].forEach(function(t,i){setTimeout(function(){ty.classList.add('in')},t);setTimeout(function(){ty.classList.remove('in');if(ms[i])ms[i].classList.add('in');if(i===2)setTimeout(demo,1200)},t+1000)})}
    cv.querySelector('button').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();full(0)});
    fs.querySelector('.zk-cx').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();shut()});
    fs.querySelector('.zk-csn').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();snd(!fs.classList.contains('zsn'))});
    try{var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){seq();io.disconnect()}},{threshold:.35});io.observe(ch)}catch(e){seq()}}
  function run(){if(!pid())return;try{css()}catch(e){}try{top()}catch(e){}try{step1()}catch(e){}try{nameCard()}catch(e){}try{box()}catch(e){}try{details()}catch(e){}try{cleanup()}catch(e){}try{trAll()}catch(e){}}
  var tm=0;function later(){clearTimeout(tm);tm=setTimeout(run,250)}
  if(document.readyState!=='loading')run();
  document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
  try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  document.addEventListener('change',function(e){if(e.target&&e.target.name==='quantity'){var b=document.getElementById('zname');if(b&&b.__q)qInputs(b);markQty()}},true);
  setInterval(function(){var cf=cfg();if(cf&&cf.k==='qty'&&cf.ch&&cf.ch[0]>1&&document.getElementById('zk-s1')&&qtyIn()&&qty()<cf.ch[0])setQty(cf.ch[0]);var b=document.getElementById('zname');if(b&&b.__q)qInputs(b);if(document.querySelector('#zk-s1 .zk-chip[data-n]'))markQty()},500);
})();
