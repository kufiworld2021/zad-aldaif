# -*- coding: utf-8 -*-
"""16/12/2026 (2): documentation video shown like the reference store, in Zaad Al-Daif design:
a phone with a WhatsApp-style chat, the real clip plays inside the chat bubble, plus a "24 hours or less" chip.
Used on the home page (inside the arch viewer) and on every product page.
"""
import io, os, sys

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


def cut(s, start, end, label):
    """remove everything from the unique `start` up to (not including) the unique `end`"""
    if s.count(start) != 1 or s.count(end) < 1:
        sys.exit('CUT FAIL %s: %d %d' % (label, s.count(start), s.count(end)))
    a = s.index(start)
    b = s.index(end, a)
    return s[:a] + s[b:]


CHAT_FN = r"""  function chat(){return '<div class="zk-chat"'+(EN?' dir="ltr"':'')+'><div class="zk-cph"><div class="zk-cscr"><div class="zk-chd"><span class="zk-cav"></span><div><b>'+esc(L.st)+'</b><small>'+esc(L.ss)+'</small></div></div>'
    +'<div class="zk-cms"><div class="zk-cm">'+esc(L.m1)+'<small>'+esc(L.t1)+'</small></div><div class="zk-cm">'+esc(L.m2)+'<small>'+esc(L.t2)+'</small></div>'
    +'<div class="zk-cm"><span class="zk-cv"><video playsinline preload="none" poster="'+GH+'doc/zad-tawthiq.jpg?v=1"><source src="'+GH+'doc/zad-tawthiq.mp4?v=1" type="video/mp4"></video><button type="button" aria-label="'+esc(L.watch)+'"><span>'+IC.play+'</span></button></span>'+esc(L.m3)+'<small>'+esc(L.t3)+'</small></div></div></div>'
    +'<span class="zk-c24"><b>24</b><span>'+esc(L.c1)+'<br>'+esc(L.c2)+'</span></span></div></div>'}
  function chatWire(root){var cv=root.querySelector('.zk-cv'),v=cv&&cv.querySelector('video'),b=cv&&cv.querySelector('button');if(!v||!b||v.__w)return;v.__w=1;
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();cv.classList.add('on');v.controls=true;try{var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}catch(x){}});
    v.addEventListener('ended',function(){cv.classList.remove('on');v.controls=false;try{v.load()}catch(x){}})}
"""

# ---------------------------------------------------------------- zhome.js
h = load('js/zhome.js')

# strings
h = rep(h, "real:'مقطع حقيقي',watch:'شاهد المقطع'}",
        "real:'مقطع حقيقي',watch:'شاهد المقطع',st:'زاد الضيف',ss:'حساب تجاري',m1:'طلبك جاهز وكتبنا «عن والدتي رحمها الله» على الهدية ✓',m2:'وصلنا موقع التوزيع في مكة وجاري التسليم الآن',m3:'مقطع توثيق طلبك 🎥',t1:'9:12 ص',t2:'4:40 م',t3:'4:52 م',c1:'ساعة أو أقل',c2:'ويكون المقطع جاهز'}",
        'H strings ar')
h = rep(h, "real:'Real footage',watch:'Watch the clip'}",
        "real:'Real footage',watch:'Watch the clip',st:'Zaad Al-Daif',ss:'Business account',m1:'Your order is ready, and we wrote “On behalf of my mother, may Allah have mercy on her” on the gift ✓',m2:'We reached the distribution point in Makkah and are delivering now',m3:'Your order documentation video 🎥',t1:'9:12 AM',t2:'4:40 PM',t3:'4:52 PM',c1:'hours or less',c2:'and your video is ready'}",
        'H strings en')

# css: drop the full-screen video rules, keep only the overlay holder
h = cut(h, "    /* مقطع التوثيق الحقيقي داخل إطار جوال */", "    '#zpf.zk-real .tb,#zpf.zk-real .rc{display:none!important}',", 'H css old')
h = rep(h, "    '#zpf.zk-real .tb,#zpf.zk-real .rc{display:none!important}',",
        "    /* مقطع التوثيق الحقيقي داخل محادثة الجوال */\n"
        "    '#zpf .vd .zk-hv{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center}',\n"
        "    '#zpf .vd .zk-hv .zk-cph{flex:none;max-width:none;transform-origin:center center}',\n"
        "    '#zpf.zk-real .tb,#zpf.zk-real .rc{display:none!important}',", 'H css new')

# functions
h = cut(h, "  /* مقطع توثيق حقيقي بدل العرض التوضيحي */", "  /* كل الهدايا: لما يجي الزائر من صفحة ثانية ننزل به على المجموعات والمنتجات */", 'H docvid old')
H_NEW = ("  /* مقطع توثيق حقيقي داخل محادثة الجوال بدل العرض التوضيحي */\n" + CHAT_FN +
         """  function fitDoc(){var vd=document.querySelector('#zpf .vd'),ph=vd&&vd.querySelector('.zk-cph');if(!ph)return;ph.style.transform='';
    var s=Math.min(1,(vd.clientHeight-40)/ph.offsetHeight,(vd.clientWidth-96)/ph.offsetWidth);if(s>0&&s<1)ph.style.transform='scale('+s.toFixed(3)+')'}
  function docvid(){var vd=document.querySelector('#zpf .vd');if(!vd)return;if(vd.__zv){fitDoc();return}vd.__zv=1;
    var w=document.createElement('div');w.className='zk-hv';w.innerHTML=chat();vd.appendChild(w);chatWire(w);
    var zp=document.getElementById('zpf');if(zp)zp.classList.add('zk-real');
    fitDoc();window.addEventListener('resize',fitDoc)}
""")
h = rep(h, "  /* كل الهدايا: لما يجي الزائر من صفحة ثانية ننزل به على المجموعات والمنتجات */",
        H_NEW + "  /* كل الهدايا: لما يجي الزائر من صفحة ثانية ننزل به على المجموعات والمنتجات */", 'H docvid new')
save('js/zhome.js', h)

# ---------------------------------------------------------------- zprod2.js
p = load('js/zprod2.js')
p = rep(p, "real:'مقطع حقيقي',watch:'شاهد المقطع',", "real:'مقطع حقيقي',watch:'شاهد المقطع',c1:'ساعة أو أقل',c2:'ويكون المقطع جاهز',", 'P strings ar')
p = rep(p, "real:'Real footage',watch:'Watch the clip',", "real:'Real footage',watch:'Watch the clip',c1:'hours or less',c2:'and your video is ready',", 'P strings en')

P_OLD_A = """        +'<div class="zk-ph"><div class="zk-scr zk-vp"><video class="zk-v" playsinline preload="none" poster="'+GH+'doc/zad-tawthiq.jpg?v=1"><source src="'+GH+'doc/zad-tawthiq.mp4?v=1" type="video/mp4"></video>'"""
P_OLD_B = """        v.addEventListener('ended',function(){sc.classList.remove('on');v.controls=false;try{v.load()}catch(x){}})})();
"""
if p.count(P_OLD_A) != 1 or p.count(P_OLD_B) != 1:
    sys.exit('P builder markers %d %d' % (p.count(P_OLD_A), p.count(P_OLD_B)))
a = p.index(P_OLD_A)
b = p.index(P_OLD_B) + len(P_OLD_B)
# the line before P_OLD_A ends with "...+'</p>'\n" and continues with a "+"; close the statement here
p = p[:a] + "        +chat();\n      chatWire(doc);\n" + p[b:]

# drop the full-screen video css of the first attempt
p = cut(p, "    '#zk-doc .zk-scr.zk-vp{", "    '@keyframes zkMsg{", 'P css old')

# shared chat builder placed right before the run loop of the product module
P_ANCHOR = "  function run(){if(!pid())return;"
p = rep(p, P_ANCHOR, CHAT_FN + P_ANCHOR, 'P chat fn')
save('js/zprod2.js', p)

# ---------------------------------------------------------------- theme css
c = load('salla/zad-aldaif-salla.css')
MARK = '/* ===== 16/12: محادثة التوثيق مع المقطع الحقيقي ===== */'
if MARK in c:
    sys.exit('chat css already present')
CSS = MARK + """
.zk-chat{display:flex;justify-content:center;font-family:inherit}
.zk-chat .zk-cph{position:relative;width:250px;max-width:84%;background:#141a17;border-radius:34px;padding:9px;box-shadow:0 24px 44px -22px rgba(0,0,0,.8);box-sizing:border-box}
.zk-chat .zk-cscr{border-radius:26px;overflow:hidden;background:#E9E2D6;display:flex;flex-direction:column;text-align:start}
.zk-chat .zk-chd{display:flex;align-items:center;gap:8px;background:#425548;color:#fff;padding:14px 12px 10px}
.zk-chat .zk-cav{flex:none;width:30px;height:30px;border-radius:50%;background:#F4EFE6 url(https://kufiworld2021.github.io/zad-aldaif/img/logo-olive.svg) center/70% no-repeat}
.zk-chat .zk-chd b{display:block;font-size:13px;font-weight:800;line-height:1.3;color:#fff;margin:0}
.zk-chat .zk-chd small{display:block;font-size:10.5px;color:#cfd8cd;line-height:1.5}
.zk-chat .zk-cms{display:flex;flex-direction:column;gap:8px;padding:32px 10px 14px}
.zk-chat .zk-cm{align-self:flex-start;max-width:88%;background:#fff;color:#2E3A33;border-radius:12px;padding:7px 10px 5px;font-size:11.5px;font-weight:500;line-height:1.7;box-shadow:0 1px 1px rgba(0,0,0,.08);animation:zkCm .6s both;margin:0}
.zk-chat .zk-cm:nth-child(2){animation-delay:.5s}
.zk-chat .zk-cm:nth-child(3){animation-delay:1s}
.zk-chat .zk-cm small{display:block;text-align:end;color:#8a948c;font-size:9.5px;direction:ltr}
.zk-chat .zk-cv{position:relative;display:block;width:150px;max-width:100%;aspect-ratio:9/16;border-radius:10px;overflow:hidden;background:#141a17;margin:2px 0 5px}
.zk-chat .zk-cv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#141a17}
.zk-chat .zk-cv button{position:absolute;inset:0;border:0;margin:0;padding:0;cursor:pointer;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45));display:flex;align-items:center;justify-content:center}
.zk-chat .zk-cv button span{width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.94);color:#425548;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 8px rgba(255,255,255,.18)}
.zk-chat .zk-cv button span svg{width:20px;height:20px;margin-inline-start:2px}
.zk-chat .zk-cv.on button{display:none}
.zk-chat .zk-c24{position:absolute;top:36px;left:-30px;display:flex;align-items:center;gap:8px;background:#fff;color:#2E3A33;border-radius:16px;padding:7px 12px 8px;box-shadow:0 10px 24px -10px rgba(0,0,0,.45);z-index:3;text-align:start}
.zk-chat .zk-c24 b{font-size:26px;font-weight:800;color:#B88458;line-height:1}
.zk-chat .zk-c24 span{font-size:10.5px;font-weight:700;line-height:1.5;color:#6f7a72}
@keyframes zkCm{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.zk-chat .zk-cm{animation:none}}
"""
save('salla/zad-aldaif-salla.css', c.rstrip() + '\n' + CSS)
print('patch 2 ok')
