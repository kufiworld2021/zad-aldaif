/* zad: العملات (ريال + دولار + يورو + جنيه) — زر العملة في الهيدر والقائمة الجانبية + تحويل أسعار الأقسام الخاصة + رقم الجوال في تواصل معنا */
(function(){
  if(window.__zCur)return;window.__zCur=1;
  function LS(k){try{return localStorage.getItem(k)}catch(e){return null}}
  var EN=/(^|\/)en(\/|$)/.test(location.pathname)||LS('zadlang')==='en';
  var PHONE='966598995024';
  var LIST=[['SAR','ريال سعودي','Saudi Riyal','ر.س'],['USD','دولار أمريكي','US Dollar','$'],['EUR','يورو','Euro','€'],['GBP','جنيه إسترليني','British Pound','£']];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function cur(){try{var c=salla.config.get('user.currency_code')||'SAR';var a=salla.config.get('currencies')||{};var x=a[c]||{};return {c:c,r:+x.amount||1,s:x.symbol||c,on:Object.keys(a)}}catch(e){return {c:'SAR',r:1,s:'ر.س',on:['SAR']}}}
  function fmt(v){var r=Math.round(v*100)/100;return r%1===0?String(r):r.toFixed(2)}
  var AD='٠١٢٣٤٥٦٧٨٩';
  function num(t){t=String(t||'');var o='';for(var i=0;i<t.length;i++){var ch=t.charAt(i),q=AD.indexOf(ch);if(q>-1)o+=q;else if(ch==='٫')o+='.';else if(ch==='٬'||ch===',')continue;else o+=ch}var m=o.match(/[0-9]+(\.[0-9]+)?/);return m?parseFloat(m[0]):null}
  var CSS=[
    '#zh .zhcur b{font-size:12px;font-weight:800;letter-spacing:0}',
    '#zcur-menu{position:absolute;z-index:2147483000;min-width:190px;background:#fff;border:1px solid #E6DED1;border-radius:14px;box-shadow:0 18px 40px -18px rgba(46,58,51,.45);padding:6px;direction:'+(EN?'ltr':'rtl')+'}',
    '#zcur-menu button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;border-radius:10px;padding:9px 10px;font:inherit;font-weight:700;font-size:13.5px;color:#2E3A33;cursor:pointer;text-align:start}',
    '#zcur-menu button span{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:26px;border-radius:8px;background:#F4EFE6;color:#425548;font-weight:900;font-size:12px}',
    '#zcur-menu button:hover{background:#F4EFE6}#zcur-menu button.on{background:#425548;color:#fff}#zcur-menu button.on span{background:rgba(244,239,230,.18);color:#fff}',
    '#zh .zhcurd{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:12px 16px;border-top:1px solid rgba(66,85,72,.15)}',
    '#zh .zhcurd small{width:100%;font-weight:800;color:#7a827c;font-size:12px}',
    '#zh .zhcurd a{display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:34px;border-radius:10px;border:1px solid #E6DED1;background:#fff;color:#425548;font-weight:900;cursor:pointer}',
    '#zh .zhcurd a.on{background:#425548;color:#fff;border-color:#425548}',
    '.zk-cs{font-weight:800;font-size:.8em;margin:0 .25em}'
  ].join('');
  function css(){if(document.head&&!document.getElementById('zcur-css')){var s=document.createElement('style');s.id='zcur-css';s.textContent=CSS;document.head.appendChild(s)}}
  function label(k){return k.c==='SAR'?(EN?'SAR':'ر.س'):k.s}
  function change(c){var m=document.getElementById('zcur-menu');if(m)m.remove();if(c===cur().c)return;try{salla.api.currency.change(c).then(function(){location.reload()}).catch(function(){location.reload()})}catch(e){location.reload()}}
  function menu(b){var m=document.getElementById('zcur-menu');if(m){m.remove();return}var k=cur();m=document.createElement('div');m.id='zcur-menu';
    m.innerHTML=LIST.filter(function(x){return k.on.indexOf(x[0])>-1}).map(function(x){return '<button type="button" data-c="'+x[0]+'"'+(x[0]===k.c?' class="on"':'')+'><span>'+esc(x[3])+'</span>'+esc(EN?x[2]:x[1])+'</button>'}).join('');
    document.body.appendChild(m);var r=b.getBoundingClientRect();var left=r.left+window.scrollX+r.width/2-m.offsetWidth/2;left=Math.max(8,Math.min(left,document.documentElement.clientWidth-m.offsetWidth-8));m.style.top=(r.bottom+window.scrollY+8)+'px';m.style.left=left+'px';
    m.addEventListener('click',function(e){var x=e.target.closest('button[data-c]');if(x){e.stopPropagation();change(x.getAttribute('data-c'))}});
    setTimeout(function(){document.addEventListener('click',function h(ev){if(!m.contains(ev.target)){m.remove();document.removeEventListener('click',h)}})},0)}
  function btn(){var g=document.querySelector('#zh .zhg');if(!g||g.querySelector('.zhcur'))return;var k=cur();if(k.on.length<2)return;var b=document.createElement('button');b.type='button';b.className='zhb zhcur';b.setAttribute('aria-label',EN?'Currency':'العملة');b.innerHTML='<b>'+esc(label(k))+'</b>';
    var lg=g.querySelector('.zhlg');g.insertBefore(b,lg?lg.nextSibling:g.firstChild);b.onclick=function(e){e.stopPropagation();e.preventDefault();menu(b)}}
  function drawer(){var dr=document.querySelector('#zh .zhdr');if(!dr||dr.querySelector('.zhcurd'))return;var k=cur();if(k.on.length<2)return;var w=document.createElement('div');w.className='zhcurd';
    w.innerHTML='<small>'+(EN?'Currency':'العملة')+'</small>'+LIST.filter(function(x){return k.on.indexOf(x[0])>-1}).map(function(x){return '<a data-c="'+x[0]+'"'+(x[0]===k.c?' class="on"':'')+' title="'+esc(EN?x[2]:x[1])+'">'+esc(x[3])+'</a>'}).join('');
    w.addEventListener('click',function(e){var a=e.target.closest('a[data-c]');if(a){e.stopPropagation();e.preventDefault();change(a.getAttribute('data-c'))}});dr.appendChild(w)}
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
  function run(){try{css()}catch(e){}try{btn()}catch(e){}try{drawer()}catch(e){}try{conv()}catch(e){}try{phone()}catch(e){}}
  var tm=0;function later(){clearTimeout(tm);tm=setTimeout(run,200)}
  if(document.readyState!=='loading')run();
  document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
  try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  var n=0,t=setInterval(function(){run();if(++n>30)clearInterval(t)},500);
})();
