/* zad: إضافات كنوز في الرئيسية بهوية زاد الضيف — الشريط + هدية كاملة (البكجات) + شاهد توثيق طلبك + تسوق وأنت مطمن + آراء العملاء الحقيقية + أسئلة شائعة */
(function(){
  if(window.__zHome)return;window.__zHome=1;
  var GH='https://kufiworld2021.github.io/zad-aldaif/img/';
  var WA='966598995024';
  function LS(k){try{return localStorage.getItem(k)}catch(e){return null}}
  var EN=/(^|\/)en(\/|$)/.test(location.pathname)||LS('zadlang')==='en';
  var BN=[
    {id:'475158523',n:'زاد الإحسان',ne:'Zaad Al-Ihsan',sub:'هدية كاملة باسم من تحب',sube:'A complete gift in a loved one’s name',tag:'٥ هدايا في مجموعة',tage:'5 gifts in one set',it:['مصحف باسم من تحب','سجادة','سبحة','مسواك','تمر'],ite:['A Quran in a loved one’s name','Prayer rug','Tasbih','Miswak','Dates'],img:'zad-ihsan',lab:'زاد الإحسان',labe:'Al-Ihsan'},
    {id:'650316536',n:'زاد العطاء',ne:'Zaad Al-Ataa',sub:'مصحف وكرسي صلاة باسم من تحب',sube:'A Quran and a prayer chair in a loved one’s name',tag:'مصحف + كرسي',tage:'Quran + chair',it:['مصحف باسم من تحب','كرسي صلاة قابل للطي'],ite:['A Quran in a loved one’s name','Foldable prayer chair'],img:'zad-ataa',lab:'زاد العطاء',labe:'Al-Ataa'},
    {id:'1648662642',n:'زاد الجود',ne:'Zaad Al-Joud',sub:'وجبات ومصاحف وخواتم تسبيح باسم من تحب',sube:'Meals Qurans and tasbih counters in a loved one’s name',tag:'30 هدية في مجموعة',tage:'30 gifts in one set',it:['10 وجبات','10 مصاحف','10 خواتم تسبيح'],ite:['10 meals','10 Qurans','10 tasbih counters'],img:'zad-joud',lab:'زاد الجود',labe:'Al-Joud'},
    {id:'1709388655',n:'زاد البركة',ne:'Zaad Al-Barakah',sub:'وجبات وتمر لضيوف الرحمن باسم من تحب',sube:'Meals and dates for the guests of Allah in a loved one’s name',tag:'20 هدية في مجموعة',tage:'20 gifts in one set',it:['10 وجبات','10 عبوات تمر'],ite:['10 meals','10 dates packs'],img:'zad-baraka',lab:'زاد البركة',labe:'Al-Barakah'},
    {id:'61787931',n:'زاد النور',ne:'Zaad Al-Noor',sub:'وجبات ومصاحف باسم من تحب',sube:'Meals and Qurans in a loved one’s name',tag:'14 هدية في مجموعة',tage:'14 gifts in one set',it:['7 وجبات','7 مصاحف'],ite:['7 meals','7 Qurans'],img:'zad-noor',lab:'زاد النور',labe:'Al-Noor'}
  ];
  var T={
    ar:{mq:['ما يهدى بمحبة… يبقى أثره','هدايا نافعة نجهزها بعناية','التسليم والتوثيق خلال 24 ساعة','السعر واضح داخل كل منتج','فاتورة إلكترونية مع كل طلب','تشوف تفاصيل طلبك قبل الدفع'],
        bh:'هدية كاملة… باسم من تحب',bs:'مجموعات جاهزة نجهزها ونسلمها لضيوف الرحمن ويوصلك التوثيق خلال 24 ساعة.',order:'اطلبها الآن',instead:'بدل',
        lh:'شاهد توثيق طلبك',ls:'اكتب رقم طلبك ونرسل لك مقطع التوثيق على واتساب.',lp:'رقم الطلب',lb:'اطلب التوثيق',ln:'رقم الطلب تلقاه في رسالة تأكيد الطلب.',le:'اكتب رقم الطلب',lw:'السلام عليكم أبغى مقطع توثيق طلبي رقم: ',
        th:'تسوق وأنت مطمن',ts:'متجر تجاري يبيع بأسعار معلنة.',tc:[['بدون رسوم شحن','ولا تحتاج تدخل عنوان'],['فاتورة إلكترونية','مع كل طلب'],['أسعار معلنة','السعر واضح داخل كل منتج'],['دفع آمن','مدى وأبل باي والبطاقات']],
        td:'زاد الضيف متجر تجاري لبيع الهدايا والمنتجات ولا نستقبل أي تبرعات ولسنا مؤهلين لجمعها. جميع منتجاتنا تباع بأسعار معلنة مع فاتورة إلكترونية ونجهز طلبك ونسلمه لضيوف الرحمن نيابة عنك وفق خيارات التنفيذ المتاحة والشروط والأحكام.',
        rh:'آراء عملائنا',rs:'تقييمات حقيقية من عملاء طلبوا من زاد الضيف.',rof:'من',rr:'تقييم',rb:'اشترى من المتجر',
        fh:'أسئلة شائعة',fs:'إجابات سريعة قبل ما تطلب. ما لقيت سؤالك؟',fw:'كلمنا على واتساب',
        fq:[['كيف أكتب الاسم أو عبارة الإهداء؟','في صفحة المنتج فيه خانة «الاسم أو عبارة الإهداء» وهي إلزامية. اكتبها وراجع الإملاء قبل الإضافة للسلة وما تحتاج تراسلنا على واتساب.'],
            ['طلبت أكثر من منتج كم عبارة أكتب؟','كل منتج له خانته الخاصة. وفي المصاحف والكراسي والمجموعات تكتب اسم لكل وحدة وعدد الخانات يساوي العدد اللي تختاره.'],
            ['متى يوصلني مقطع التوثيق؟','خلال 24 ساعة من تنفيذ طلبك يوصلك على واتساب وتقدر تطلبه برقم طلبك من خانة «شاهد توثيق طلبك».'],
            ['هل فيه رسوم شحن؟','لا. ما نضيف رسوم شحن وما تحتاج تكتب عنوان لإتمام الطلب.'],
            ['أقدر أطلب من خارج السعودية؟','نعم تقدر تطلب من بريطانيا ودول الخليج وغيرها. ما نشحن المنتج لك. نوزع هديتك على ضيوف الرحمن في مكة المكرمة باسم من تحب ونرسل لك مقطع التوثيق على واتساب خلال 24 ساعة. اكتب رقم واتسابك بمفتاح الدولة.']],
        vid:'توثيق بالفيديو',ord:'اطلب',real:'مقطع حقيقي',watch:'شاهد المقطع',st:'زاد الضيف',ss:'حساب تجاري',m1:'طلبك جاهز وكتبنا «عن والدتي رحمها الله» على الهدية ✓',m2:'وصلنا موقع التوزيع في مكة وجاري التسليم الآن',m3:'مقطع توثيق طلبك 🎥',t1:'9:12 ص',t2:'4:40 م',t3:'4:52 م',c1:'ساعة أو أقل',c2:'ويكون المقطع جاهز'},
    en:{mq:['What is gifted with love leaves a lasting mark','Useful gifts, prepared with care','Delivery and video proof within 24 hours','Clear prices inside every product','An e-invoice with every order','See your order details before paying'],
        bh:'A complete gift… in a loved one’s name',bs:'Ready sets we prepare and hand to the guests of Allah, with video proof within 24 hours.',order:'Order now',instead:'instead of',
        lh:'Watch your order’s documentation',ls:'Enter your order number and we’ll send the documentation video on WhatsApp.',lp:'Order number',lb:'Request video',ln:'Your order number is in the order confirmation message.',le:'Enter the order number',lw:'Hello, I’d like the documentation video for my order number: ',
        th:'Shop with confidence',ts:'A commercial store selling at listed prices.',tc:[['No shipping fees','No address needed'],['E-invoice','With every order'],['Listed prices','Clear price inside every product'],['Secure payment','mada, Apple Pay and cards']],
        td:'Zaad Al-Daif is a commercial store selling gifts and products. We do not accept donations and are not eligible to collect them. All our products are sold at listed prices with an e-invoice, and we prepare your order and hand it to the guests of Allah on your behalf, according to the available fulfilment options and the terms and conditions.',
        rh:'Customer reviews',rs:'Real reviews from customers who ordered from Zaad Al-Daif.',rof:'from',rr:'reviews',rb:'Bought from the store',
        fh:'Frequently asked questions',fs:'Quick answers before you order. Didn’t find your question?',fw:'Chat with us on WhatsApp',
        fq:[['How do I write the name or dedication?','On the product page there is a required “Name or dedication” field. Write it and check the spelling before adding to cart; no need to message us on WhatsApp.'],
            ['I ordered several products, how many phrases do I write?','Each product has its own field. For Qurans, chairs and sets you write a name for each unit, and the number of fields matches the number you choose.'],
            ['When will I get the documentation video?','It reaches you on WhatsApp within 24 hours of fulfilling your order, and you can request it with your order number from “Watch your order’s documentation”.'],
            ['Are there shipping fees?','No. We add no shipping fees, and you don’t need to enter an address to complete the order.'],
            ['Can I order from outside Saudi Arabia?','Yes. You can order from the UK, the Gulf countries and elsewhere. We do not ship the product to you. We distribute your gift to the guests of Allah in Makkah in a loved one’s name and send you the documentation video on WhatsApp within 24 hours. Enter your WhatsApp number with the country code.']],
        vid:'Video proof',ord:'Order',real:'Real footage',watch:'Watch the clip',st:'Zaad Al-Daif',ss:'Business account',m1:'Your order is ready, and we wrote “On behalf of my mother, may Allah have mercy on her” on the gift ✓',m2:'We reached the distribution point in Makkah and are delivering now',m3:'Your order documentation video 🎥',t1:'9:12 AM',t2:'4:40 PM',t3:'4:52 PM',c1:'hours or less',c2:'and your video is ready'}
  };
  var L=EN?T.en:T.ar;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function url(b){return '/'+b.n.replace(/\s+/g,'-')+'/p'+b.id}
  var SAR='<i class="zk-sar" aria-label="'+(EN?'SAR':'ريال')+'"></i>';
  function CUR(){try{var c=salla.config.get('user.currency_code')||'SAR';var a=salla.config.get('currencies')||{};var x=a[c]||{};return {c:c,r:+x.amount||1,s:x.symbol||c}}catch(e){return {c:'SAR',r:1,s:'SAR'}}}
  function num2(v){var r=Math.round(v*100)/100;return r%1===0?String(r):r.toFixed(2)}
  function amt(sar){var k=CUR();return k.c==='SAR'?String(sar):num2(sar*k.r)}
  function sym(cls){var k=CUR();return k.c==='SAR'?(cls?'<i class="'+cls+'" aria-label="ريال"></i>':SAR):'<span class="zk-cs">'+esc(k.s)+'</span>'}
  var IC={
    play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    arr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>',
    truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    rec:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'
  };
  var CSS=[
    '.zk-sar{display:inline-block!important;width:.8em;height:.9em;background:currentColor;-webkit-mask:url('+GH+'sar.png) center/contain no-repeat;mask:url('+GH+'sar.png) center/contain no-repeat;vertical-align:-.1em;margin:0 .2em}',
    '.zk-cs{font-weight:800;font-size:.8em;margin:0 .25em}',
    '.zk-sec{direction:rtl;font-family:inherit}.zk-sec *{box-sizing:border-box}.zk-sec[dir=ltr]{direction:ltr}',
    '.zk-in{width:min(1140px,calc(100% - 32px));margin:0 auto}',
    '.zk-hd h2{margin:0!important;font-weight:900!important;font-size:clamp(22px,2.4vw,30px)!important;line-height:1.45!important;color:#2E3A33!important}',
    '.zk-hd p{margin:4px 0 0!important;color:#7a827c!important;font-weight:600;font-size:13.5px;line-height:1.7}',
    '#zk-bnd{background:radial-gradient(120% 120% at 85% 0%,#56705d 0%,#425548 40%,#2E3A33 100%);padding:34px 0 38px;margin:18px 0 26px}',
    '#zk-bnd .zk-hd{text-align:center;margin-bottom:20px}#zk-bnd .zk-hd h2{color:#F4EFE6!important}#zk-bnd .zk-hd p{color:#cfd8cd!important}',
    '#zk-bnd .zk-bg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}',
    '#zk-bnd .zk-bc{display:flex;background:#F4EFE6;border-radius:22px;overflow:hidden;text-decoration:none!important;color:#2E3A33!important;min-height:250px;box-shadow:0 22px 40px -28px rgba(0,0,0,.7);transition:transform .25s}',
    '#zk-bnd .zk-bc:hover{transform:translateY(-4px)}',
    '#zk-bnd .zk-bc:last-child:nth-child(odd){grid-column:1/-1}',
    '#zk-bnd .zk-bi{position:relative;width:44%;flex:none;background:#F8F4EC}',
    '#zk-bnd .zk-bi img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain;display:block}',
    '#zkg .kc[data-zb] .kl,#zkg .kc[data-zb] .kv{display:none!important}',
    '#zk-bnd .zk-pu,#zkg .zk-pu{font-style:normal;font-size:12px;font-weight:700;color:#7d877f;margin-inline-start:3px;white-space:nowrap}',
    '#zkg .kc[data-zb] .kp{background:#F8F4EC!important}',
    '#zkg .kc[data-zb] .kp img{object-fit:contain!important}',
    /* مقطع التوثيق الحقيقي داخل محادثة الجوال */
    '#zpf .vd .zk-hv{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center}',
    '#zpf .vd .zk-hv .zk-cph{flex:none;max-width:none;transform-origin:center center}',
    '#zpf.zk-real .tb,#zpf.zk-real .rc{display:none!important}',
    '#zk-bnd .zk-bt{position:absolute;top:12px;right:12px;background:#425548;color:#F4EFE6;font-weight:800;font-size:11.5px;padding:5px 11px 6px;border-radius:999px;white-space:nowrap}',
    '#zk-bnd .zk-bb{flex:1;display:flex;flex-direction:column;padding:20px 20px 18px;min-width:0}',
    '#zk-bnd .zk-bb h3{margin:0;font-size:21px;font-weight:900;color:#2E3A33}',
    '#zk-bnd .zk-bb p{margin:2px 0 10px;color:#6B7A70;font-size:13px;font-weight:600}',
    '#zk-bnd .zk-bb ul{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-wrap:wrap;gap:6px}',
    '#zk-bnd .zk-bb li{background:#fff;border:1px solid #E6DED1;border-radius:999px;padding:4px 10px 5px;font-size:12px;font-weight:700;color:#425548}',
    '#zk-bnd .zk-bf{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
    '#zk-bnd .zk-bp{display:inline-flex;align-items:baseline;gap:6px;color:#2E3A33}#zk-bnd .zk-bp b{font-size:26px;font-weight:900}#zk-bnd .zk-bp s{color:#8a948c;font-size:13px;font-weight:700}',
    '#zk-bnd .zk-bo{display:inline-flex;align-items:center;gap:6px;background:#B88458;color:#fff;border-radius:999px;padding:9px 16px 10px;font-weight:800;font-size:13px;white-space:nowrap}',
    '#zk-bnd .zk-bo svg{width:15px;height:15px}#zk-bnd .zk-bc:hover .zk-bo{background:#a5734a}',
    '#zk-look{padding:8px 0 34px}',
    '#zk-look .zk-lk{width:min(420px,calc(100% - 32px));margin:0 auto;background:#fff;border:1px solid #E6DED1;border-radius:20px;overflow:hidden;box-shadow:0 18px 34px -28px rgba(46,58,51,.55)}',
    '#zk-look .zk-lh{background:linear-gradient(135deg,#425548,#2E3A33);color:#F4EFE6;text-align:center;padding:18px 18px 16px}',
    '#zk-look .zk-pl{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:rgba(244,239,230,.16);color:#F4EFE6}#zk-look .zk-pl svg{width:16px;height:16px}',
    '#zk-look h3{margin:8px 0 2px;color:#fff;font-size:17px;font-weight:900}#zk-look .zk-lh p{margin:0;color:#d8e0d6;font-size:12.5px}',
    '#zk-look form{display:flex;gap:8px;padding:14px 14px 6px}',
    '#zk-look input{flex:1;min-width:0;border:1px solid #D9CFBF;border-radius:12px;background:#FBF8F3;padding:10px 12px;font:inherit;font-size:14px;color:#2E3A33;outline:0}',
    '#zk-look input:focus{border-color:#425548;background:#fff}',
    '#zk-look button{border:0;border-radius:12px;background:#425548;color:#fff;font:inherit;font-weight:800;font-size:13.5px;padding:0 16px;cursor:pointer;white-space:nowrap}#zk-look button:hover{background:#B88458}',
    '#zk-look small{display:block;padding:0 16px 14px;color:#7a827c;font-size:11.5px}#zk-look small.zk-er{color:#B3261E;font-weight:700}',
    '#zk-trust{padding:30px 0 10px}',
    '#zk-trust .zk-tg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:16px}',
    '#zk-trust .zk-tc{background:#fff;border:1px solid #E6DED1;border-radius:18px;padding:16px}',
    '#zk-trust .zk-ti{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:#EDF1EB;color:#425548;margin-bottom:10px}#zk-trust .zk-ti svg{width:21px;height:21px}',
    '#zk-trust .zk-tc b{display:block;color:#2E3A33;font-size:14.5px;font-weight:900}#zk-trust .zk-tc span{display:block;color:#7a827c;font-size:12.5px;font-weight:600;margin-top:2px}',
    '#zk-trust .zk-disc{margin:12px 0 0;color:#7a827c;font-size:12px;line-height:1.9}',
    '#zk-rev{background:#EDF1EB;padding:30px 0 34px;margin:16px 0 0}',
    '#zk-rev .zk-rt{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap}',
    '#zk-rev .zk-ra{display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid #DCE4DA;border-radius:14px;padding:8px 14px}',
    '#zk-rev .zk-ra b{font-size:26px;font-weight:900;color:#2E3A33}#zk-rev .zk-ra small{display:block;color:#7a827c;font-size:11.5px}',
    '#zk-rev .zk-st{display:inline-flex;gap:1px;color:#C9A24B}#zk-rev .zk-st svg{width:14px;height:14px}',
    '#zk-rev .zk-rl{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px 2px 6px;scrollbar-width:thin}',
    '#zk-rev .zk-rc{flex:0 0 min(270px,78%);scroll-snap-align:start;background:#fff;border:1px solid #DCE4DA;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:8px}',
    '#zk-rev .zk-rc q{color:#2E3A33;font-size:13.5px;font-weight:700;line-height:1.8;quotes:"“" "”"}',
    '#zk-rev .zk-rp{align-self:flex-start;background:#EDF1EB;color:#425548;font-size:11px;font-weight:800;padding:3px 9px 4px;border-radius:999px}',
    '#zk-rev .zk-rn{margin-top:auto;border-top:1px solid #EFE8DC;padding-top:8px;font-size:12px;color:#2E3A33;font-weight:800}#zk-rev .zk-rn span{color:#3d8b5a;font-weight:700;margin-inline-start:6px}',
    '#zk-hfaq{padding:34px 0 40px}',
    '#zk-hfaq .zk-fg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:26px;align-items:start}',
    '#zk-hfaq .zk-fw{display:inline-flex;align-items:center;gap:8px;margin-top:14px;background:#25A35A;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:10px 18px 11px;font-weight:800;font-size:13.5px}#zk-hfaq .zk-fw svg{width:18px;height:18px}',
    '#zk-hfaq .zk-fn{display:table;margin-top:8px;color:#7a827c;font-size:12.5px;direction:ltr;unicode-bidi:isolate}',
    '#zk-hfaq details{border-bottom:1px solid #E6DED1;padding:14px 2px}',
    '#zk-hfaq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;font-weight:800;color:#2E3A33;font-size:14.5px}',
    '#zk-hfaq summary::-webkit-details-marker{display:none}',
    '#zk-hfaq summary:after{content:"+";flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#E9EFE8;color:#425548;font-weight:800}',
    '#zk-hfaq details[open] summary:after{content:"−";background:#425548;color:#fff}',
    '#zk-hfaq details p{margin:8px 0 0;color:#4A5850;font-size:13.5px;line-height:1.9}',
    '@media (max-width:900px){#zk-bnd .zk-bg{grid-template-columns:1fr}#zk-trust .zk-tg{grid-template-columns:repeat(2,minmax(0,1fr))}#zk-hfaq .zk-fg{grid-template-columns:1fr;gap:10px}}',
    '@media (max-width:560px){#zk-bnd .zk-bc{flex-direction:column}#zk-bnd .zk-bi{width:100%;aspect-ratio:1/1}#zk-bnd .zk-bb{padding:16px}}'
  ].join('');
  function css(){if(document.head&&!document.getElementById('zkh-css')){var s=document.createElement('style');s.id='zkh-css';s.textContent=CSS;document.head.appendChild(s)}}
  function sec(id){var s=document.createElement('section');s.id=id;s.className='zk-sec s-block';if(EN)s.setAttribute('dir','ltr');return s}
  function after(ref,el){if(ref&&ref.parentNode)ref.parentNode.insertBefore(el,ref.nextSibling)}
  function blockOf(id){var e=document.getElementById(id);return e&&(e.closest('section.s-block')||e.closest('section')||e)}
  /* الشريط المتحرك: نفس رسائل كنوز بصيغة زاد الضيف */
  function marquee(){var m=document.getElementById('zmq');if(!m)return;var sp=m.querySelectorAll('span');if(!sp.length||m.__zk===sp.length)return;for(var i=0;i<sp.length;i++){var t=L.mq[i%L.mq.length];if(sp[i].textContent!==t)sp[i].textContent=t}m.__zk=sp.length;m.setAttribute('data-zok','1')}
  /* هدية كاملة… باسم من تحب */
  function bundles(){if(document.getElementById('zk-bnd'))return;var g=document.getElementById('zkg');if(!g)return;var blk=g.closest('section.s-block')||g.parentNode;
    var s=sec('zk-bnd');var h='<div class="zk-in"><div class="zk-hd"><h2>'+esc(L.bh)+'</h2><p>'+esc(L.bs)+'</p></div><div class="zk-bg">';
    BN.forEach(function(b){var items=EN?b.ite:b.it;h+='<a class="zk-bc" href="'+esc(url(b))+'"><div class="zk-bi"><img src="'+GH+'bundles/'+(EN?'en/':'')+b.img+'.jpg?v=3" alt="'+esc(EN?b.ne:b.n)+'" loading="lazy"><span class="zk-bt">'+esc(EN?b.tage:b.tag)+'</span></div>'
      +'<div class="zk-bb"><h3>'+esc(EN?b.ne:b.n)+'</h3><p>'+esc(EN?b.sube:b.sub)+'</p><ul>'+items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'
      +'<div class="zk-bf"><span class="zk-bp" data-zlp="'+b.id+'"></span><span class="zk-bo">'+esc(L.order)+IC.arr+'</span></div></div></a>'});
    s.innerHTML=h+'</div></div>';blk.parentNode.insertBefore(s,blk)}
  /* كروت البكجات داخل منتجاتنا */
  function gridCards(){var g=document.getElementById('zkg');if(!g||g.querySelector('.kc[data-zb]'))return;if(!g.children.length)return;var f=g.querySelector('.kc.f');
    BN.forEach(function(b){var a=document.createElement('a');a.className='kc';a.setAttribute('data-zb',b.id);a.setAttribute('data-n',b.n);a.href=url(b);
      a.innerHTML='<div class="kp"><img alt="" loading="lazy"><div class="kl"><i></i><b></b></div><span class="kv">'+IC.play+esc(L.vid)+'</span></div><div class="kb"><div class="kt"></div><div class="ks"></div><div class="kf"><span class="kpr" data-zlp="'+b.id+'"></span><span class="kbt">'+IC.bag+esc(L.ord)+IC.arr+'</span></div></div>';
      var im=a.querySelector('img');im.__cut=1;im.src=GH+'bundles/'+(EN?'en/':'')+b.img+'.jpg?v=3';im.alt=EN?b.ne:b.n;a.querySelector('.kl b').textContent=EN?b.labe:b.lab;a.querySelector('.kt').textContent=EN?b.ne:b.n;a.querySelector('.ks').textContent=EN?b.sube:b.sub;
      if(f)g.insertBefore(a,f);else g.appendChild(a)})}
  /* شاهد توثيق طلبك */
  function lookup(){if(document.getElementById('zk-look'))return;var g=document.getElementById('zkg');if(!g)return;var blk=g.closest('section.s-block')||g.parentNode;
    var s=sec('zk-look');s.innerHTML='<div class="zk-lk"><div class="zk-lh"><span class="zk-pl">'+IC.play+'</span><h3>'+esc(L.lh)+'</h3><p>'+esc(L.ls)+'</p></div><form novalidate><input type="text" inputmode="numeric" autocomplete="off" placeholder="'+esc(L.lp)+'"><button type="submit">'+esc(L.lb)+'</button></form><small>'+esc(L.ln)+'</small></div>';
    var fm=s.querySelector('form'),inp=s.querySelector('input'),sm=s.querySelector('small');
    fm.addEventListener('submit',function(e){e.preventDefault();var v=(inp.value||'').trim();if(!v){sm.textContent=L.le;sm.className='zk-er';inp.focus();return}sm.textContent=L.ln;sm.className='';
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(L.lw+v),'_blank')});
    after(blk,s)}
  /* تسوق وأنت مطمن */
  function trust(){if(document.getElementById('zk-trust'))return;var ref=blockOf('zadx-11');if(!ref)return;var s=sec('zk-trust');var ic=[IC.truck,IC.rec,IC.tag,IC.lock];
    s.innerHTML='<div class="zk-in"><div class="zk-hd"><h2>'+esc(L.th)+'</h2><p>'+esc(L.ts)+'</p></div><div class="zk-tg">'+L.tc.map(function(c,i){return '<div class="zk-tc"><span class="zk-ti">'+ic[i]+'</span><b>'+esc(c[0])+'</b><span>'+esc(c[1])+'</span></div>'}).join('')+'</div><p class="zk-disc">'+esc(L.td)+'</p></div>';
    after(ref,s)}
  /* آراء عملائنا: التقييمات الحقيقية فقط وإذا ما فيه تقييمات نخفي القسم التجريبي */
  var REV=null,revTry=0;
  function reviews(){var ref=blockOf('zadx-14');if(!ref)return;if(REV===null){if(revTry)return;revTry=1;
      if(!(window.salla&&salla.api&&salla.api.component&&salla.api.component.getReviews)){revTry=0;return}
      salla.api.component.getReviews({source:'store',limit:12}).then(function(r){REV=(r&&r.data)||[];reviews()}).catch(function(){REV=[];reviews()});return}
    if(!REV.length){if(ref.style.display!=='none')ref.style.setProperty('display','none','important');return}
    if(document.getElementById('zk-rev'))return;ref.style.setProperty('display','none','important');
    var sum=0,n=0;REV.forEach(function(x){var v=+(x.rating||x.stars||0);if(v){sum+=v;n++}});var avg=n?(Math.round(sum/n*10)/10):5;
    function stars(k){var o='<span class="zk-st">';for(var i=0;i<5;i++)o+=i<Math.round(k)?IC.star:'<span style="opacity:.25">'+IC.star+'</span>';return o+'</span>'}
    var s=sec('zk-rev');var h='<div class="zk-in"><div class="zk-rt"><div class="zk-hd"><h2>'+esc(L.rh)+'</h2><p>'+esc(L.rs)+'</p></div><div class="zk-ra"><b>'+avg+'</b><div>'+stars(avg)+'<small>'+esc(L.rof)+' '+REV.length+' '+esc(L.rr)+'</small></div></div></div><div class="zk-rl">';
    REV.forEach(function(x){var txt=x.content||x.comment||x.text||'';var who=(x.customer&&(x.customer.name||x.customer.first_name))||x.name||'';var pn=(x.product&&x.product.name)||'';
      h+='<div class="zk-rc">'+stars(+(x.rating||x.stars||5))+(txt?'<q>'+esc(txt)+'</q>':'')+(pn?'<span class="zk-rp">'+esc(pn)+'</span>':'')+'<div class="zk-rn">'+esc(who)+'<span>✓ '+esc(L.rb)+'</span></div></div>'});
    s.innerHTML=h+'</div></div>';after(ref,s)}
  /* أسئلة شائعة + واتساب */
  function hfaq(){if(document.getElementById('zk-hfaq'))return;var ref=blockOf('zadx-14')||blockOf('zadx-13');if(!ref)return;var s=sec('zk-hfaq');
    var h='<div class="zk-in zk-fg"><div class="zk-hd"><h2>'+esc(L.fh)+'</h2><p>'+esc(L.fs)+'</p><a class="zk-fw" href="https://wa.me/'+WA+'" target="_blank" rel="noopener">'+IC.wa+esc(L.fw)+'</a><span class="zk-fn">059 899 5024</span></div><div>';
    L.fq.forEach(function(q,i){h+='<details'+(i===0?' open':'')+'><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>'});
    s.innerHTML=h+'</div></div>';var rv=document.getElementById('zk-rev');after(rv||ref,s)}
  /* مقطع توثيق حقيقي داخل محادثة الجوال بدل العرض التوضيحي */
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
  function fitDoc(){var vd=document.querySelector('#zpf .vd'),ph=vd&&vd.querySelector('.zk-cph');if(!ph)return;ph.style.transform='';
    var s=Math.min(1,(vd.clientHeight-40)/ph.offsetHeight,(vd.clientWidth-96)/ph.offsetWidth);if(s>0&&s<1)ph.style.transform='scale('+s.toFixed(3)+')'}
  function docvid(){var vd=document.querySelector('#zpf .vd');if(!vd)return;if(vd.__zv){fitDoc();return}vd.__zv=1;
    var w=document.createElement('div');w.className='zk-hv';w.innerHTML=chat();vd.appendChild(w);chatWire(w);
    var zp=document.getElementById('zpf');if(zp)zp.classList.add('zk-real');
    fitDoc();window.addEventListener('resize',fitDoc)}
  /* كل الهدايا: لما يجي الزائر من صفحة ثانية ننزل به على المجموعات والمنتجات */
  var allDone=0;
  function allgo(){if(allDone||location.hash!=='#zall')return;var t=document.getElementById('zk-bnd')||document.getElementById('zkh');if(!t)return;allDone=1;
    setTimeout(function(){var y=t.getBoundingClientRect().top+pageYOffset-90;try{scrollTo({top:y,behavior:'smooth'})}catch(e){scrollTo(0,y)}},400)}
  function home(){return !!document.getElementById('zkg')}
  function run(){try{css()}catch(e){}try{marquee()}catch(e){}if(!home())return;try{gridCards()}catch(e){}try{bundles()}catch(e){}try{lookup()}catch(e){}try{trust()}catch(e){}try{reviews()}catch(e){}try{hfaq()}catch(e){}try{docvid()}catch(e){}try{allgo()}catch(e){}}
  var tm=0;function later(){clearTimeout(tm);tm=setTimeout(run,200)}
  if(document.readyState!=='loading')run();
  document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
  try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
