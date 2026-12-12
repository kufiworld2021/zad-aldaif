/* zad: اللغة والعملة مثل كنوز — زر «العربية | ريال» مكان EN يفتح نافذة (اللغة + العملة + موافق) + تحويل أسعار الأقسام الخاصة + رقم الجوال في تواصل معنا */
(function(){
  if(window.__zCur)return;window.__zCur=1;
  function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  function PATHEN(){return /(^|\/)en(\/|$)/.test(location.pathname)}
  var EN=PATHEN()||LS('zadlang')==='en';
  var GH='https://kufiworld2021.github.io/zad-aldaif/img/';
  var PHONE='966598995024';
  var S=EN?'right':'left';
  var LIST=[['SAR','ريال سعودي','Saudi Riyal','ر.س'],['USD','دولار أمريكي','US Dollar','$'],['GBP','جنيه إسترليني','British Pound','£'],['EUR','يورو','Euro','€']];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function cur(){try{var c=salla.config.get('user.currency_code')||'SAR';var a=salla.config.get('currencies')||{};var x=a[c]||{};return {c:c,r:+x.amount||1,s:x.symbol||c,on:Object.keys(a)}}catch(e){return {c:'SAR',r:1,s:'ر.س',on:['SAR']}}}
  function fmt(v){var r=Math.round(v*100)/100;return r%1===0?String(r):r.toFixed(2)}
  var AD='٠١٢٣٤٥٦٧٨٩';
  function num(t){t=String(t||'');var o='';for(var i=0;i<t.length;i++){var ch=t.charAt(i),q=AD.indexOf(ch);if(q>-1)o+=q;else if(ch==='٫')o+='.';else if(ch==='٬'||ch===',')continue;else o+=ch}var m=o.match(/[0-9]+(\.[0-9]+)?/);return m?parseFloat(m[0]):null}
  var CSS=[
    '.zl-sar{display:inline-block;width:.8em;height:.9em;background:currentColor;-webkit-mask:url('+GH+'sar.png) center/contain no-repeat;mask:url('+GH+'sar.png) center/contain no-repeat;vertical-align:-.1em}',
    '.zl-cs{font-weight:800}',
    '#zh .zhlg.zl-t{width:auto!important;min-width:0!important;padding:0 12px!important;border-radius:999px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:7px;white-space:nowrap}',
    '#zh .zhlg.zl-t b{font-size:12.5px;font-weight:700;letter-spacing:0}',
    '#zh .zl-t .zl-gl{width:17px;height:17px;flex:none;display:inline-block;vertical-align:middle;position:static!important}',
    '#zh .zhlg.zl-t .zl-gl{color:#F4EFE6}#zh .zhlgd.zl-t .zl-gl{margin-inline-end:6px}',
    '#zh .zl-t em{display:inline-block;width:1px;height:13px;background:currentColor;opacity:.45;position:static!important}',
    '#zh .zhlg.zl-t em,#zh .zhlg.zl-t .zl-sar{background:#F4EFE6!important}#zh .zhlg.zl-t .zl-cs{color:#F4EFE6!important}',
    '#zh .zl-t .zl-sar{position:static!important;top:auto!important;right:auto!important;left:auto!important;border-radius:0!important;padding:0!important;min-width:0!important}',
    '#zh .zhlg.zl-t .zl-sar{width:13px;height:14px;vertical-align:middle}',
    '#zh .zhlg.zl-t .zl-cs{font-size:13px}',
    '#zh .zhlgd.zl-t .zl-gl{color:#425548!important;stroke:#425548!important;fill:none!important}#zh .zhlgd.zl-t em,#zh .zhlgd.zl-t .zl-sar{background:#425548!important}#zh .zhlgd.zl-t .zl-cs{color:#425548!important}',
    '#zh .zhlgd.zl-t{cursor:pointer}#zh .zhlgd.zl-t b{font-weight:inherit}#zh .zhlgd.zl-t em{margin:0 8px;vertical-align:middle}#zh .zhlgd.zl-t .zl-sar{vertical-align:middle}',
    '#zloc{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(30,38,33,.55)}',
    '#zloc .zl-box{position:relative;width:100%;max-width:380px;background:#fff;border-radius:16px;box-shadow:0 30px 70px -25px rgba(0,0,0,.5);padding:24px 26px 22px;color:#2E3A33;text-align:start;font-family:inherit;animation:zlIn .18s ease-out}',
    '@keyframes zlIn{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}',
    '#zloc .zl-x{position:absolute;top:12px;'+S+':12px;width:34px;height:34px;border:0;background:transparent;color:#B88458;font-size:26px;line-height:1;cursor:pointer;border-radius:50%;padding:0}',
    '#zloc .zl-x:hover{background:#F4EFE6}',
    '#zloc h4{margin:0 0 8px;font-size:16px;font-weight:800;color:#2E3A33;font-family:inherit}',
    '#zloc .zl-h2{margin-top:20px}',
    '#zloc .zl-r{display:flex;align-items:center;gap:10px;padding:7px 2px;font-size:15px;font-weight:600;cursor:pointer;color:#2E3A33;margin:0}',
    '#zloc .zl-r input{width:19px;height:19px;margin:0;accent-color:#425548;color:#425548!important;border-color:#9AA39C;cursor:pointer;flex:none;box-shadow:none!important;outline:none!important}',
    '#zloc .zl-sel{position:relative}',
    '#zloc select{width:100%;height:48px;border:1px solid #E6DED1;border-radius:10px;background:#fff;padding:0 14px;font:inherit;font-size:15px;font-weight:600;color:#2E3A33;-webkit-appearance:none;appearance:none;cursor:pointer;outline:none;box-shadow:none}',
    '#zloc select:focus{border-color:#425548}',
    '#zloc .zl-sel:after{content:"";position:absolute;top:50%;'+S+':17px;width:8px;height:8px;border-right:2px solid #425548;border-bottom:2px solid #425548;transform:translateY(-70%) rotate(45deg);pointer-events:none}',
    '#zloc .zl-dd{position:relative}',
    '#zloc .zl-dv{display:flex;align-items:center;gap:6px;width:100%;height:48px;border:1px solid #E6DED1;border-radius:10px;background:#fff;padding:0 14px;font:inherit;font-size:15px;font-weight:600;color:#2E3A33;cursor:pointer;text-align:start;position:relative}',
    '#zloc .zl-dd.op .zl-dv{border-color:#425548}',
    '#zloc .zl-dv:after{content:"";position:absolute;top:50%;'+S+':17px;width:8px;height:8px;border-right:2px solid #425548;border-bottom:2px solid #425548;transform:translateY(-70%) rotate(45deg)}',
    '#zloc .zl-dl{position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:3;background:#fff;border:1px solid #E6DED1;border-radius:12px;box-shadow:0 18px 40px -18px rgba(46,58,51,.45);padding:5px}',
    '#zloc .zl-dl[hidden]{display:none}',
    '#zloc .zl-dl button{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;border-radius:8px;padding:10px 12px;font:inherit;font-size:15px;font-weight:600;color:#2E3A33;cursor:pointer;text-align:start}',
    '#zloc .zl-dl button:hover{background:#F4EFE6}#zloc .zl-dl button.on{background:#425548;color:#F4EFE6}',
    '#zloc .zl-sy{display:inline-flex;align-items:center;gap:1px;color:inherit;opacity:.85}#zloc .zl-sy .zl-sar{width:.8em;height:.9em}',
    '#zloc .zl-ok{display:block;width:100%;height:48px;margin-top:24px;border:0;border-radius:10px;background:#425548;color:#F4EFE6;font:inherit;font-size:16px;font-weight:800;cursor:pointer}',
    '#zloc .zl-ok:hover{background:#2E3A33}#zloc .zl-ok[disabled]{opacity:.7;cursor:wait}',
    '.zk-strip{position:relative!important;z-index:6!important;margin-top:30px!important;margin-bottom:14px!important;clear:both}',
    '.zk-strip #ztr{position:relative;z-index:6}',
    '@media (max-width:768px){.zk-strip{margin-top:22px!important}}',
    '#zh .zhlo{display:flex!important;align-items:center;justify-content:center;gap:8px;color:#B4463C!important;font-weight:800;cursor:pointer;text-decoration:none}',
    '#zh .zhlo svg{width:18px;height:18px;stroke:currentColor!important;fill:none!important;flex:none}',
    '#zh .zh2 nav .zhlo{display:none!important}',
    '@media (max-width:760px){#zh .zh2 nav .zhlo{display:flex!important}}',
    '#zft .zdn{margin:12px auto 0;max-width:560px;font-size:14px;line-height:1.9;font-weight:700;color:inherit;opacity:.92;text-align:center}',
    '#zft .zk-reg{margin:12px auto 0;max-width:560px;font-size:14px;line-height:1.9;color:inherit;opacity:.92;text-align:center}',
    '#zft .zk-reg b{font-weight:700;unicode-bidi:isolate}',
    '#zft .zk-tr{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:20px auto 8px;padding:0 12px}',
    '#zft .zk-tb{display:flex;align-items:center;gap:12px;padding:10px 18px 10px 12px;border:1px solid rgba(244,239,230,.18);border-radius:16px;background:rgba(244,239,230,.06);min-width:250px}',
    '#zft .zk-ti{flex:none;width:50px;height:50px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.18)}',
    '#zft .zk-ti img{width:38px;height:38px;object-fit:contain;display:block}',
    '#zft .zk-tx{display:flex;flex-direction:column;align-items:flex-start;line-height:1.55}',
    '#zft .zk-tx small{font-size:12.5px;opacity:.85;font-weight:500}',
    '#zft .zk-tx b{font-size:16px;font-weight:700;letter-spacing:.6px}',
    '@media (max-width:760px){#zft .zk-tr{flex-direction:column;align-items:center}#zft .zk-tb{width:100%;max-width:320px;min-width:0}}',
    '.zk-cs{font-weight:800;font-size:.8em;margin:0 .25em}'
  ].join('');
  function css(){if(document.head&&!document.getElementById('zcur-css')){var s=document.createElement('style');s.id='zcur-css';s.textContent=CSS;document.head.appendChild(s)}}
  function sym(k){return k.c==='SAR'?'<span class="zl-sar" role="img" aria-label="'+(EN?'SAR':'ريال')+'"></span>':'<span class="zl-cs">'+esc(k.s)+'</span>'}
  function oname(x){return '<span>'+esc(EN?x[2]:x[1])+'</span><span class="zl-sy">('+(x[0]==='SAR'?'<span class="zl-sar" aria-label="'+(EN?'SAR':'ريال')+'"></span>':esc(x[3]))+')</span>'}
  var GLOBE='<svg class="zl-gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="3.9" ry="9.3"/><path d="M3.2 9.2h17.6M3.2 14.8h17.6"/></svg>';
  function tl(k){return GLOBE+'<em></em>'+sym(k)}
  /* نافذة اللغة والعملة */
  function close(){var w=document.getElementById('zloc');if(w)w.remove();document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape')close()}
  function setLang(L){if(L==='en'){LS('zadlang','en');location.reload();return}LS('zadlang',null);if(PATHEN()){var p=location.pathname.replace(/\/en(?=\/|$)/,'')||'/';location.href=p+location.search;return}location.reload()}
  function apply(w){var r=w.querySelector('input[name="zl-lang"]:checked');var L=r?r.value:(EN?'en':'ar');var dd=w.querySelector('.zl-dd');var k=cur();var C=dd?dd.getAttribute('data-v'):k.c;var lc=(L==='en')!==EN,cc=C!==k.c;if(!lc&&!cc){close();return}
    var b=w.querySelector('.zl-ok');b.disabled=true;
    var p=cc?new Promise(function(res){setTimeout(res,5000);try{salla.api.currency.change(C).then(res,res)}catch(e){res()}}):Promise.resolve();
    p.then(function(){if(lc)setLang(L);else location.reload()})}
  function open(){close();css();var k=cur();var on=LIST.filter(function(x){return k.on.indexOf(x[0])>-1});
    var w=document.createElement('div');w.id='zloc';w.setAttribute('dir',EN?'ltr':'rtl');w.setAttribute('lang',EN?'en':'ar');
    w.innerHTML='<div class="zl-box" role="dialog" aria-modal="true" aria-label="'+(EN?'Language and currency':'اللغة والعملة')+'">'
      +'<button type="button" class="zl-x" aria-label="'+(EN?'Close':'إغلاق')+'">×</button>'
      +'<h4>'+(EN?'Language':'اللغة')+'</h4>'
      +'<label class="zl-r"><input type="radio" name="zl-lang" value="ar"'+(EN?'':' checked')+'><span>العربية</span></label>'
      +'<label class="zl-r"><input type="radio" name="zl-lang" value="en"'+(EN?' checked':'')+'><span>English</span></label>'
      +(on.length>1?'<h4 class="zl-h2">'+(EN?'Currency':'العملة')+'</h4><div class="zl-dd" data-v="'+k.c+'"><button type="button" class="zl-dv" aria-haspopup="listbox" aria-label="'+(EN?'Currency':'العملة')+'">'+oname(LIST.filter(function(x){return x[0]===k.c})[0]||on[0])+'</button><div class="zl-dl" role="listbox" hidden>'+on.map(function(x){return '<button type="button" role="option" data-c="'+x[0]+'"'+(x[0]===k.c?' class="on" aria-selected="true"':'')+'>'+oname(x)+'</button>'}).join('')+'</div></div>':'')
      +'<button type="button" class="zl-ok">'+(EN?'OK':'موافق')+'</button></div>';
    document.body.appendChild(w);
    var dd=w.querySelector('.zl-dd');if(dd){var dv=dd.querySelector('.zl-dv'),dl=dd.querySelector('.zl-dl');
      dv.onclick=function(e){e.stopPropagation();dl.hidden=!dl.hidden;dd.classList.toggle('op',!dl.hidden)};
      dl.addEventListener('click',function(e){var o=e.target.closest('button[data-c]');if(!o)return;e.stopPropagation();dd.setAttribute('data-v',o.getAttribute('data-c'));dv.innerHTML=o.innerHTML;[].forEach.call(dl.children,function(x){x.classList.toggle('on',x===o);x.setAttribute('aria-selected',x===o?'true':'false')});dl.hidden=true;dd.classList.remove('op')});
      w.querySelector('.zl-box').addEventListener('click',function(e){if(!dd.contains(e.target)){dl.hidden=true;dd.classList.remove('op')}})}
    w.addEventListener('click',function(e){if(e.target===w||e.target.closest('.zl-x'))close()});
    w.querySelector('.zl-ok').onclick=function(){apply(w)};
    document.addEventListener('keydown',onKey)}
  window.zLocOpen=open;
  /* زر «العربية | ريال» مكان EN في الهيدر + القائمة الجانبية */
  function go(e){e.stopPropagation();e.preventDefault();open()}
  function trig(){var k=cur();var b=document.querySelector('#zh .zhg .zhlg');
    if(b&&b.getAttribute('data-zl')!==k.c){b.classList.add('zl-t');b.setAttribute('data-zl',k.c);b.innerHTML=tl(k);b.setAttribute('aria-label',EN?'Language and currency':'اللغة والعملة');b.onclick=go}
    [].forEach.call(document.querySelectorAll('#zh .zhlgd'),function(a){if(a.getAttribute('data-zl')===k.c)return;a.classList.add('zl-t');a.setAttribute('data-zl',k.c);a.innerHTML=tl(k);a.onclick=go})}
  /* تحويل أسعار الأقسام المصممة (منتجاتنا الأكثر طلبا العجلة) من الريال للعملة المختارة */
  function conv(){var k=cur();if(k.c==='SAR')return;[].forEach.call(document.querySelectorAll('#zkg i.zsar, .zadx i.zsar'),function(ic){var p=ic.parentElement;if(!p)return;var hold=null,tn=null;
      var bs=p.querySelector('b');if(bs&&/[0-9٠-٩]/.test(bs.textContent))hold=bs;
      if(!hold){for(var n=p.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&/[0-9٠-٩]/.test(n.nodeValue)){tn=n;break}}}
      var sar=p.getAttribute('data-sar');if(sar==null){var v0=num(hold?hold.textContent:(tn?tn.nodeValue:''));if(v0==null)return;sar=v0;p.setAttribute('data-sar',String(v0))}else sar=+sar;
      var v=fmt(sar*k.r);if(hold)hold.textContent=v;else if(tn)tn.nodeValue=v+' ';else return;
      var s=document.createElement('span');s.className='zk-cs';s.textContent=k.s;ic.parentNode.replaceChild(s,ic)})}
  /* رقم الجوال في تواصل معنا (زي كنوز: واتساب + جوال) */
  function phone(){var ct=document.querySelector('#zft .ct');if(!ct||ct.querySelector('.zph'))return;var r=document.createElement('div');r.className='zph';
    r.innerHTML='<u><svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"></rect><path d="M10.5 18.5h3"></path></svg></u><span><small>'+(EN?'Mobile':'الجوال')+'</small><b style="direction:ltr;cursor:pointer">+'+PHONE+'</b></span>';
    r.querySelector('b').onclick=function(){location.href='tel:+'+PHONE};var kids=ct.children;ct.insertBefore(r,kids.length>1?kids[1]:null)}
  /* التوزيع في مكة بدل الحرم في أقسام الرئيسية */
  var FIX=[['توزيع في الحرم','توزيع في مكة'],['لضيوف الرحمن يدا بيد','للحجاج والمعتمرين'],['وصلنا الحرم وجاري التوزيع','وصلنا موقع التوزيع في مكة'],['وجبة الحرم','وجبة الضيف'],['في الحرم','في مكة']];
  function fix(){[].forEach.call(document.querySelectorAll('.zadx,.s-block-html-content'),function(r){var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var v=n.nodeValue;if(v.indexOf('الحرم')<0)continue;var o=v;FIX.forEach(function(p){o=o.split(p[0]).join(p[1])});if(o!==v)n.nodeValue=o}})}
  /* شريط المميزات الاربعة: تحت البنر مباشرة ومنفصل عنه وما يدخل تحته */
  function strip(){var t=document.getElementById('ztr');if(!t)return;var sb=t.closest('section.s-block')||t.closest('.s-block');if(!sb||sb.classList.contains('zk-strip'))return;sb.classList.add('zk-strip')}
  /* تسجيل الخروج في قائمة الجوال للعميل المسجل */
  function guest(){try{if(salla.config.isGuest)return salla.config.isGuest()}catch(e){}try{return salla.config.get('user.type')==='guest'}catch(e){}return true}
  function mklo(){var a=document.createElement('a');a.className='zhlo';a.href='/logout';
    a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h11"/></svg><span>'+(EN?'Log out':'تسجيل الخروج')+'</span>';
    a.onclick=function(e){e.stopPropagation()};return a}
  function lout(){if(guest())return;[].forEach.call(document.querySelectorAll('#zh .zh2 nav, #zh .zhdr'),function(c){if(!c.querySelector('.zhlo'))c.appendChild(mklo())})}
  /* السجل التجاري وتوثيق المركز السعودي للأعمال مثل كنوز */
  var CRN='7033055398',ECA='0000352494';
  function tb(img,alt,l,n){return '<div class="zk-tb"><span class="zk-ti"><img src="'+GH+'trust/'+img+'" alt="'+alt+'" width="38" height="38" loading="lazy"></span><span class="zk-tx"><small>'+l+'</small><b dir="ltr">'+n+'</b></span></div>'}
  function trust(){var f=document.querySelector('#zft');if(!f)return;
    var top=f.querySelector('.top');if(top&&!top.querySelector('.zk-reg')){var r=document.createElement('p');r.className='zk-reg';if(EN)r.dir='ltr';
      r.innerHTML=EN?'Zad Al-Daif is registered with the Saudi Business Center<br>E-commerce authentication number: <b dir="ltr">'+ECA+'</b>':'متجر زاد الضيف مسجل لدى المركز السعودي للأعمال<br>رقم توثيق التجارة الإلكترونية: <b dir="ltr">'+ECA+'</b>';
      var ref=top.querySelector('.zdn')||top.querySelector('.dv');if(ref)top.insertBefore(r,ref);else top.appendChild(r)}
    if(f.querySelector('.zk-tr'))return;var w=document.createElement('div');w.className='zk-tr';
    w.innerHTML=tb('moc.png',EN?'Ministry of Commerce':'وزارة التجارة',EN?'Commercial Registration':'السجل التجاري',CRN)+tb('sbc.png',EN?'Saudi Business Center':'المركز السعودي للأعمال',EN?'E-Commerce Authentication':'توثيق التجارة الإلكترونية',ECA);
    var lg2=f.querySelector('.lg2'),fl=f.querySelector('.fl');if(lg2)lg2.parentNode.insertBefore(w,lg2);else if(fl)fl.parentNode.insertBefore(w,fl.nextSibling);else f.appendChild(w)}
  function run(){try{css()}catch(e){}try{lout()}catch(e){}try{trig()}catch(e){}try{fix()}catch(e){}try{strip()}catch(e){}try{conv()}catch(e){}try{phone()}catch(e){}try{trust()}catch(e){}}
  var tm=0;function later(){clearTimeout(tm);tm=setTimeout(run,200)}
  if(document.readyState!=='loading')run();
  document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
  try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  var n=0,t=setInterval(function(){run();if(++n>30)clearInterval(t)},500);
})();
