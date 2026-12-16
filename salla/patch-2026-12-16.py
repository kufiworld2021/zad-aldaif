# -*- coding: utf-8 -*-
"""16/12/2026 fixes for zaadaldaif.com theme code.
- guest-safe links (all gifts / all products / cards / categories incl. mobile)
- old content never flashes (marquee ready flag)
- FAQ: ordering from outside Saudi Arabia (AR + EN)
- real documentation video on home and product pages
Never touches prices or quantities.
"""
import io, json, os, sys

REPO = '/home/claude/zrebuild/repo'


def load(p):
    return io.open(os.path.join(REPO, p), encoding='utf-8').read()


def save(p, s):
    io.open(os.path.join(REPO, p), 'w', encoding='utf-8').write(s)


def rep(s, old, new, label):
    n = s.count(old)
    if n != 1:
        sys.exit('PATCH FAIL %s: found %d' % (label, n))
    return s.replace(old, new)


# ---------------------------------------------------------------- zhome.js
h = load('js/zhome.js')

h = rep(h, "if(sp[i].textContent!==t)sp[i].textContent=t}m.__zk=sp.length}",
        "if(sp[i].textContent!==t)sp[i].textContent=t}m.__zk=sp.length;m.setAttribute('data-zok','1')}", 'H marquee flag')

AR_Q = "['هل فيه رسوم شحن؟','لا. ما نضيف رسوم شحن وما تحتاج تكتب عنوان لإتمام الطلب.']]"
AR_NEW = ("['هل فيه رسوم شحن؟','لا. ما نضيف رسوم شحن وما تحتاج تكتب عنوان لإتمام الطلب.'],\n"
          "            ['أقدر أطلب من خارج السعودية؟','نعم تقدر تطلب من بريطانيا ودول الخليج وغيرها. ما نشحن المنتج لك. نوزع هديتك على ضيوف الرحمن في مكة المكرمة باسم من تحب ونرسل لك مقطع التوثيق على واتساب خلال 24 ساعة. اكتب رقم واتسابك بمفتاح الدولة.']]")
h = rep(h, AR_Q, AR_NEW, 'H faq ar')

EN_Q = "['Are there shipping fees?','No. We add no shipping fees, and you don’t need to enter an address to complete the order.']]"
EN_NEW = ("['Are there shipping fees?','No. We add no shipping fees, and you don’t need to enter an address to complete the order.'],\n"
          "            ['Can I order from outside Saudi Arabia?','Yes. You can order from the UK, the Gulf countries and elsewhere. We do not ship the product to you. We distribute your gift to the guests of Allah in Makkah in a loved one’s name and send you the documentation video on WhatsApp within 24 hours. Enter your WhatsApp number with the country code.']]")
h = rep(h, EN_Q, EN_NEW, 'H faq en')

h = rep(h, "vid:'توثيق بالفيديو',ord:'اطلب'}", "vid:'توثيق بالفيديو',ord:'اطلب',real:'مقطع حقيقي',watch:'شاهد المقطع'}", 'H strings ar')
h = rep(h, "vid:'Video proof',ord:'Order'}", "vid:'Video proof',ord:'Order',real:'Real footage',watch:'Watch the clip'}", 'H strings en')

H_CSS_ANCHOR = "'#zkg .kc[data-zb] .kp img{object-fit:contain!important}',"
H_CSS_NEW = H_CSS_ANCHOR + """
    /* مقطع التوثيق الحقيقي داخل إطار جوال */
    '#zpf .vd .zk-hv{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 90% at 90% 0%,#56705d 0%,#425548 38%,#2E3A33 100%)}',
    '#zpf .vd .zk-hph{position:relative;width:min(62%,290px);aspect-ratio:9/16;max-height:88%;background:#141a17;border-radius:30px;padding:9px;box-shadow:0 24px 44px -20px rgba(0,0,0,.8);box-sizing:border-box}',
    '#zpf .vd .zk-hsc{position:relative;width:100%;height:100%;border-radius:22px;overflow:hidden;background:#141a17}',
    '#zpf .vd .zk-hsc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#141a17}',
    '#zpf .vd .zk-hvb{position:absolute;top:12px;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;background:rgba(20,26,23,.72);color:#fff;font-size:11px;font-weight:700;padding:4px 10px 5px;border-radius:999px;z-index:2;white-space:nowrap}',
    '#zpf .vd .zk-hvb i{width:7px;height:7px;border-radius:50%;background:#e5533d;display:block}',
    '#zpf .vd .zk-hsc button{position:absolute;inset:0;z-index:3;border:0;margin:0;padding:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.55));cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-family:inherit}',
    '#zpf .vd .zk-hsc button span{width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.94);color:#425548;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 10px rgba(255,255,255,.16)}',
    '#zpf .vd .zk-hsc button span svg{width:26px;height:26px;margin-inline-start:3px}',
    '#zpf .vd .zk-hsc button b{position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:13px;font-weight:800}',
    '#zpf .vd .zk-hsc.on button,#zpf .vd .zk-hsc.on .zk-hvb{display:none}',
    '#zpf.zk-real .tb,#zpf.zk-real .rc{display:none!important}',"""
h = rep(h, H_CSS_ANCHOR, H_CSS_NEW, 'H css')

H_FN_ANCHOR = "  function home(){return !!document.getElementById('zkg')}"
H_FN_NEW = """  /* مقطع توثيق حقيقي بدل العرض التوضيحي */
  function docvid(){var vd=document.querySelector('#zpf .vd');if(!vd||vd.__zv)return;vd.__zv=1;
    var w=document.createElement('div');w.className='zk-hv';
    w.innerHTML='<div class="zk-hph"><div class="zk-hsc"><video playsinline preload="none" poster="'+GH+'doc/zad-tawthiq.jpg?v=1"><source src="'+GH+'doc/zad-tawthiq.mp4?v=1" type="video/mp4"></video><span class="zk-hvb"><i></i>'+esc(L.real)+'</span><button type="button" aria-label="'+esc(L.watch)+'"><span>'+IC.play+'</span><b>'+esc(L.watch)+'</b></button></div></div>';
    vd.appendChild(w);var sc=w.querySelector('.zk-hsc'),v=w.querySelector('video'),b=w.querySelector('button');
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();sc.classList.add('on');v.controls=true;try{var p=v.play();if(p&&p.catch)p.catch(function(){})}catch(x){}});
    v.addEventListener('ended',function(){sc.classList.remove('on');v.controls=false;try{v.load()}catch(x){}});
    var zp=document.getElementById('zpf');if(zp)zp.classList.add('zk-real')}
  /* كل الهدايا: لما يجي الزائر من صفحة ثانية ننزل به على المجموعات والمنتجات */
  var allDone=0;
  function allgo(){if(allDone||location.hash!=='#zall')return;var t=document.getElementById('zk-bnd')||document.getElementById('zkh');if(!t)return;allDone=1;
    setTimeout(function(){var y=t.getBoundingClientRect().top+pageYOffset-90;try{scrollTo({top:y,behavior:'smooth'})}catch(e){scrollTo(0,y)}},400)}
""" + H_FN_ANCHOR
h = rep(h, H_FN_ANCHOR, H_FN_NEW, 'H fns')

h = rep(h, "try{reviews()}catch(e){}try{hfaq()}catch(e){}}", "try{reviews()}catch(e){}try{hfaq()}catch(e){}try{docvid()}catch(e){}try{allgo()}catch(e){}}", 'H run')
save('js/zhome.js', h)

# ---------------------------------------------------------------- zprod2.js
p = load('js/zprod2.js')

P_OLD = ("""        +'<div class="zk-ph"><div class="zk-scr"><div class="zk-hd"><span class="zk-av"></span><div><b>'+esc(L.st)+'</b><small>'+esc(L.ss)+'</small></div></div><span class="zk-demo">'+esc(L.demo)+'</span>'
        +'<div class="zk-msgs"><div class="zk-m">'+esc(L.m1)+'<small>'+esc(L.t1)+'</small></div><div class="zk-m">'+esc(L.m2)+'<small>'+esc(L.t2)+'</small></div>'
        +'<div class="zk-m"><span class="zk-vid"><span>'+IC.play+'</span></span>'+esc(L.m3)+'<small>'+esc(L.t3)+'</small></div></div></div></div>';
      if(im)doc.querySelector('.zk-vid').style.backgroundImage='url("'+im.replace(/"/g,'')+'")';
      det.parentNode.insertBefore(doc,det.nextSibling)}""")
P_NEW = ("""        +'<div class="zk-ph"><div class="zk-scr zk-vp"><video class="zk-v" playsinline preload="none" poster="'+GH+'doc/zad-tawthiq.jpg?v=1"><source src="'+GH+'doc/zad-tawthiq.mp4?v=1" type="video/mp4"></video>'
        +'<span class="zk-vb"><i></i>'+esc(L.real)+'</span><button type="button" class="zk-vplay" aria-label="'+esc(L.watch)+'"><span>'+IC.play+'</span><b>'+esc(L.watch)+'</b></button></div></div>';
      (function(){var sc=doc.querySelector('.zk-vp'),v=doc.querySelector('video.zk-v'),b=doc.querySelector('.zk-vplay');if(!sc||!v||!b)return;
        b.addEventListener('click',function(e){e.preventDefault();sc.classList.add('on');v.controls=true;try{var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}catch(x){}});
        v.addEventListener('ended',function(){sc.classList.remove('on');v.controls=false;try{v.load()}catch(x){}})})();
      det.parentNode.insertBefore(doc,det.nextSibling)}""")
p = rep(p, P_OLD, P_NEW, 'P builder')

P_CSS_ANCHOR = "'#zk-doc .zk-vid span svg{width:18px;height:18px;margin-inline-start:2px}',"
P_CSS_NEW = P_CSS_ANCHOR + """
    '#zk-doc .zk-scr.zk-vp{display:block;height:auto;aspect-ratio:9/16;background:#141a17}',
    '#zk-doc .zk-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#141a17}',
    '#zk-doc .zk-vb{position:absolute;top:12px;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;background:rgba(20,26,23,.72);color:#fff;font-size:11px;font-weight:700;padding:4px 10px 5px;border-radius:999px;z-index:2;white-space:nowrap}',
    '#zk-doc .zk-vb i{width:7px;height:7px;border-radius:50%;background:#e5533d;display:block}',
    '#zk-doc .zk-vplay{position:absolute;inset:0;z-index:3;border:0;margin:0;padding:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.55));cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-family:inherit}',
    '#zk-doc .zk-vplay span{width:60px;height:60px;border-radius:50%;background:rgba(255,255,255,.94);color:#425548;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 10px rgba(255,255,255,.16)}',
    '#zk-doc .zk-vplay span svg{width:24px;height:24px;margin-inline-start:3px}',
    '#zk-doc .zk-vplay b{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:12.5px;font-weight:800}',
    '#zk-doc .zk-vp.on .zk-vplay,#zk-doc .zk-vp.on .zk-vb{display:none}',"""
p = rep(p, P_CSS_ANCHOR, P_CSS_NEW, 'P css')

p = rep(p, "demo:'عرض توضيحي',", "demo:'عرض توضيحي',real:'مقطع حقيقي',watch:'شاهد المقطع',", 'P strings ar')
p = rep(p, "demo:'Demo',", "demo:'Demo',real:'Real footage',watch:'Watch the clip',", 'P strings en')
save('js/zprod2.js', p)

# ---------------------------------------------------------------- zcur.js
z = load('js/zcur.js')

Z_OLD = "var p=id?LV.i[id]:LV.n[lk(a.getAttribute('data-n'))];var e=a.querySelector('.kpr');if(!p||!e)return;"
Z_NEW = Z_OLD + "if(p.url&&a.getAttribute('href')!==p.url)a.setAttribute('href',p.url);"
z = rep(z, Z_OLD, Z_NEW, 'Z card url')

# dictionary additions (FAQ page + policy page wording without «في الحرم»)
a = z.find('var RAW=')
b = z.find(']];', a) + 2
RAW = json.loads(z[a + 8:b])
ADD = [
    ["نجهز الطلب ونسلمه لضيوف الرحمن في مكة المكرمة نيابة عنك ويوصلك مقطع التوثيق على واتساب",
     "We prepare the order and deliver it to the guests of Allah in Makkah on your behalf, and you receive the documentation video on WhatsApp"],
    ["لا. التسليم يتم في مكة المكرمة فما تحتاج عنوان",
     "No. Delivery takes place in Makkah, so you don't need an address"],
    ["لا يحتاج الطلب عنوان شحن لأن التسليم يتم في مكة المكرمة",
     "No shipping address is needed because delivery takes place in Makkah"],
    ["أقدر أطلب من خارج السعودية؟", "Can I order from outside Saudi Arabia?"],
    ["نعم تقدر تطلب من بريطانيا ودول الخليج وغيرها. ما نشحن المنتج لك. نوزع هديتك على ضيوف الرحمن في مكة المكرمة باسم من تحب ونرسل لك مقطع التوثيق على واتساب خلال 24 ساعة. اكتب رقم واتسابك بمفتاح الدولة.",
     "Yes. You can order from the UK, the Gulf countries and elsewhere. We do not ship the product to you. We distribute your gift to the guests of Allah in Makkah in a loved one’s name and send you the documentation video on WhatsApp within 24 hours. Enter your WhatsApp number with the country code."],
    ["مقطع حقيقي", "Real footage"],
    ["شاهد المقطع", "Watch the clip"],
]
have = set(k for k, _ in RAW)
for k, v in ADD:
    if k not in have:
        RAW.append([k, v])
z = z[:a + 8] + json.dumps(RAW, ensure_ascii=False, separators=(',', ':')) + z[b:]

FIX = r"""/* zad: روابط تفتح للزائر — سلة تمنع صفحة products على غير المسجل فنوجه كل الهدايا والأقسام والبطاقات لصفحات تعمل + أقسام الجوال */
(function(){
  if(window.__zFix)return;window.__zFix=1;
  var PID={'سقيا ماء':880309113,'تمر الضيافة':1344516475,'وجبة':571002948,'قرآن كريم':2144730949,'سجادة صلاة':463420743,'سبحة الضيف':1969511488,'مسواك الضيف':1195473729,'مظلة الحاج':288332354,'مستلزمات الحجاج':1660205379,'كرسي صلاة قابل للطي':1020385356,'كرسي متحرك':247392077,'طقم إحرام':1486554702,'زاد الإحسان':475158523,'زاد العطاء':650316536,'زاد الجود':1648662642,'زاد البركة':1709388655,'زاد النور':61787931};
  var MEGA=['سقيا ماء','تمر الضيافة','وجبة','قرآن كريم','سجادة صلاة','سبحة الضيف','مسواك الضيف','مظلة الحاج','مستلزمات الحجاج','كرسي صلاة قابل للطي','كرسي متحرك','طقم إحرام'];
  var CAT=[['سقيا وضيافة','/سقيا-وضيافة/c618526747'],['مصاحف وعبادة','/مصاحف-وعبادة/c1991903076'],['مستلزمات الحاج','/مستلزمات-الحاج/c1082599013'],['أطقم وهدايا','/أطقم-وهدايا/c309085542']];
  function nk(t){return String(t||'').replace(/[\s ‎‏ـً-ْ]/g,'').toLowerCase()}
  var PK={};Object.keys(PID).forEach(function(n){PK[nk(n)]='/'+n.replace(/\s+/g,'-')+'/p'+PID[n]});
  function purl(n){return PK[nk(n)]||null}
  var ALL={};ALL[nk('كل الهدايا')]=1;ALL[nk('All Gifts')]=1;
  function bad(h){return !h||/\/products\/?(\?.*)?$/.test(h)}
  function zh(){return document.getElementById('zh')}
  function shut(){var h=zh();if(h){h.classList.remove('nopen');h.classList.remove('mopen')}}
  function toAll(){var t=document.getElementById('zk-bnd')||document.getElementById('zkh');
    if(t){shut();var y=t.getBoundingClientRect().top+pageYOffset-90;try{scrollTo({top:y,behavior:'smooth'})}catch(e){scrollTo(0,y)}return}
    location.href='/#zall'}
  function stop(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  /* بطاقات منتجاتنا: كل بطاقة تفتح صفحة منتجها مباشرة */
  function cards(){[].forEach.call(document.querySelectorAll('#zkg a.kc'),function(a){if(!bad(a.getAttribute('href')))return;var u=purl(a.getAttribute('data-n'));if(u)a.setAttribute('href',u)});
    var al=document.querySelector('#zkh > a');if(al&&bad(al.getAttribute('href')))al.setAttribute('href','#zk-bnd')}
  /* أقسام الجوال: تفتح قائمة الأقسام تحت الزر */
  function mcat(a){var box=a.parentNode.querySelector('.zmc');
    if(!box){box=document.createElement('div');box.className='zmc';CAT.forEach(function(c){var l=document.createElement('a');l.setAttribute('href',c[1]);l.textContent=c[0];box.appendChild(l)});a.parentNode.insertBefore(box,a.nextSibling)}
    var on=!box.classList.contains('on');box.classList.toggle('on',on);a.classList.toggle('zmco',on)}
  document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var h=zh();if(!h||!h.contains(t))return;
    if(t.closest('.zmc'))return;
    var a=t.closest('a');
    if(a){var dt=a.getAttribute('data-t');
      if(dt==='كل الهدايا'||(!dt&&!a.getAttribute('href')&&ALL[nk(a.textContent)])){stop(e);toAll();return}
      if(dt==='الأقسام'&&innerWidth<=760&&!a.closest('.zhdr')){stop(e);mcat(a);return}}
    var h5=t.closest('.zmg .col h5,.zhdr .dc .col h5');
    if(h5){var bx=h5.closest('.in,.dc');var cols=bx?[].slice.call(bx.querySelectorAll('.col')):[];var i=cols.indexOf(h5.closest('.col'));if(CAT[i]){stop(e);location.href=CAT[i][1]}return}
    var it=t.closest('.zmg .it,.zmg .pv');
    if(it){var its=[].slice.call(h.querySelectorAll('.zmg .it'));var on=it.classList.contains('pv')?h.querySelector('.zmg .it.on'):it;var u=purl(MEGA[its.indexOf(on)]);if(u){stop(e);location.href=u}}
  },true);
  function run(){try{cards()}catch(e){}}
  var tm=0;function later(){clearTimeout(tm);tm=setTimeout(run,200)}
  if(document.readyState!=='loading')run();
  document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
  try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
"""
TR = '/* zad: ترجمة الإنجليزي لكل النصوص الباقية */'
if z.count(TR) != 1:
    sys.exit('Z translation marker count %d' % z.count(TR))
if '__zFix' in z:
    sys.exit('fix module already present')
z = z.replace(TR, FIX + TR)
save('js/zcur.js', z)

# ---------------------------------------------------------------- theme css
c = load('salla/zad-aldaif-salla.css')
MARK = '/* ===== 16/12: إصلاحات الدليل ===== */'
if MARK in c:
    sys.exit('css block already present')
CSS = MARK + """
/* المحتوى القديم ما يظهر وقت التحميل: آراء تجريبية + بطاقات قديمة + نص الشريط */
#main-content>section.s-block:has(#zadx-14){display:none!important}
#zadx-06 .zcs>.zg,#zadx-06 .zcs>.s-block__title{display:none!important}
#zmq:not([data-zok]) span{visibility:hidden}
/* رابط كل المنتجات كان يفتح صفحة ممنوعة على الزائر والقسم نفسه يعرض كل المنتجات */
#zkh>a{display:none!important}
/* العرض التوضيحي يتبدل بمقطع التوثيق الحقيقي */
#zpf .vd .cl{visibility:hidden!important}
#zpf .tb,#zpf .rc{display:none!important}
/* أقسام الجوال داخل القائمة */
#zh .zh2 nav .zmc{display:none}
@media (max-width:760px){
#zh .zh2 nav .zmc.on{display:block;padding:2px 0 10px}
#zh .zh2 nav .zmc a{display:block!important;margin:5px 22px!important;padding:9px 12px!important;border-radius:12px!important;background:rgba(66,85,72,.08)!important;color:#425548!important;font-size:14px!important;font-weight:700!important;text-align:center!important;border:0!important}
#zh .zh2 nav a.mg.zmco{color:#B88458!important}
}
"""
save('salla/zad-aldaif-salla.css', c.rstrip() + '\n' + CSS)
print('patched ok')
