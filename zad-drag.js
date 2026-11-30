/* ترتيب أقسام الرئيسية بالسحب: زر «ترتيب الأقسام» فوق، ومقبض لكل قسم، والترتيب ينحفظ */
(function(){
  var f=document.getElementById('frame');if(!f)return;
  var bar=document.querySelector('.bar'),on=false,KEY='zadSecOrder';
  var btn=document.createElement('button');btn.className='guide-btn';btn.id='zdragBtn';btn.textContent='ترتيب الأقسام';btn.style.cssText='border:0;background:#b88458;color:#fff;border-radius:999px;padding:8px 16px;font:600 13px "Noto Sans Arabic",sans-serif;cursor:pointer';
  bar.appendChild(btn);
  var CSS='.zdg-h{position:absolute;top:10px;left:16px;z-index:2147482000;display:flex;align-items:center;gap:6px;background:#b88458;color:#fff;border-radius:999px;padding:6px 8px 6px 14px;font:800 13px "Noto Kufi Arabic",sans-serif;box-shadow:0 10px 24px -8px rgba(0,0,0,.45);direction:rtl;user-select:none;touch-action:none;cursor:grab;white-space:nowrap}'
   +'.zdg-h:active{cursor:grabbing}.zdg-h svg{width:18px;height:18px;fill:currentColor;flex:none}'
   +'.zdg-h button{border:0;background:rgba(255,255,255,.22);color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font:700 14px/1 sans-serif;display:grid;place-items:center;padding:0}.zdg-h button:hover{background:#fff;color:#b88458}'
   +'.zdg-s{position:relative!important;outline:2px dashed rgba(184,132,88,.55);outline-offset:-4px;transition:opacity .2s}'
   +'.zdg-s.zdg-on{opacity:.45;outline:3px solid #b88458}'
   +'html.zdg-mode .zdg-s *{pointer-events:auto}';
  function doc(){try{return f.contentDocument}catch(e){return null}}
  function home(d){return d&&(d.querySelector('section.page.on')||null)}
  function vis(e){return e.getBoundingClientRect().height>20&&getComputedStyle(e).display!=='none'}
  function keyOf(e){if(e.id)return '#'+e.id;if(e.classList.contains('zad-home'))return 'zad-home';var h=e.querySelector('h1,h2,h3');var c=(e.className+'').split(' ')[0];return c+'|'+(h?h.textContent.replace(/[\sـ]+/g,'').slice(0,24):'')}
  function nameOf(e){
    if(e.classList.contains('zad-home'))return 'البنر وشريط المميزات';
    if(e.classList.contains('zcs'))return 'منتجاتنا';
    var h=[].slice.call(e.querySelectorAll('h1,h2,h3')).filter(vis)[0]||e.querySelector('h1,h2,h3');
    return h?h.textContent.replace(/ـ/g,'').replace(/\s+/g,' ').trim():'قسم';
  }
  function secs(d){var h=home(d);return h?[].slice.call(h.children).filter(function(e){return e.nodeType===1&&e.tagName!=='SCRIPT'&&e.tagName!=='STYLE'}):[]}
  function save(d){try{localStorage.setItem(KEY,JSON.stringify(secs(d).map(keyOf)))}catch(e){}}
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  function apply(d){
    var o=load(),h=home(d);if(!o||!h)return;
    var list=secs(d),m={};list.forEach(function(e){m[keyOf(e)]=e});
    var want=o.map(function(k){return m[k]}).filter(Boolean);if(want.length<2)return;
    var cur=list.filter(function(e){return want.indexOf(e)>-1});
    if(cur.every(function(e,i){return e===want[i]}))return;
    var anchor=null;for(var i=list.length-1;i>=0;i--){if(want.indexOf(list[i])<0)continue;anchor=list[i].nextSibling;break}
    want.forEach(function(e){h.insertBefore(e,anchor)});
  }
  var G='<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>';
  function mount(d){
    if(!d.getElementById('zdg-css')){var s=d.createElement('style');s.id='zdg-css';s.textContent=CSS;d.head.appendChild(s)}
    d.documentElement.classList.add('zdg-mode');
    secs(d).filter(vis).forEach(function(sec){
      if(sec.querySelector(':scope>.zdg-h'))return;
      sec.classList.add('zdg-s');
      var hd=d.createElement('div');hd.className='zdg-h';hd.innerHTML=G+'<span></span><button data-m="-1" title="فوق">▲</button><button data-m="1" title="تحت">▼</button>';
      hd.querySelector('span').textContent=nameOf(sec);
      sec.insertBefore(hd,sec.firstChild);
      hd.querySelectorAll('button').forEach(function(b){b.onpointerdown=function(e){e.stopPropagation()};b.onclick=function(e){e.preventDefault();e.stopPropagation();move(d,sec,+b.dataset.m)}});
      hd.addEventListener('pointerdown',function(e){drag(d,sec,hd,e)});
    });
  }
  function unmount(d){
    d.documentElement.classList.remove('zdg-mode');
    [].slice.call(d.querySelectorAll('.zdg-h')).forEach(function(e){e.remove()});
    [].slice.call(d.querySelectorAll('.zdg-s')).forEach(function(e){e.classList.remove('zdg-s','zdg-on')});
  }
  function move(d,sec,dir){
    var v=secs(d).filter(vis),i=v.indexOf(sec),t=v[i+dir];if(!t)return;
    var h=home(d);if(dir<0)h.insertBefore(sec,t);else h.insertBefore(sec,t.nextSibling);
    save(d);sec.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function drag(d,sec,hd,e){
    e.preventDefault();var w=f.contentWindow,h=home(d),y=e.clientY,raf;
    sec.classList.add('zdg-on');try{hd.setPointerCapture(e.pointerId)}catch(x){}
    function tick(){var vh=w.innerHeight;if(y<90)w.scrollBy(0,-18);else if(y>vh-90)w.scrollBy(0,18);place();raf=w.requestAnimationFrame(tick)}
    function place(){
      var v=secs(d).filter(vis).filter(function(x){return x!==sec});
      var tgt=null;for(var i=0;i<v.length;i++){var r=v[i].getBoundingClientRect();if(y<r.top+r.height/2){tgt=v[i];break}}
      if(tgt){if(sec.nextElementSibling!==tgt)h.insertBefore(sec,tgt)}
      else{var last=v[v.length-1];if(last&&last.nextSibling!==sec)h.insertBefore(sec,last.nextSibling)}
    }
    function mv(ev){y=ev.clientY}
    function up(){w.cancelAnimationFrame(raf);d.removeEventListener('pointermove',mv,true);d.removeEventListener('pointerup',up,true);d.removeEventListener('pointercancel',up,true);w.removeEventListener('blur',up);sec.classList.remove('zdg-on');save(d)}
    d.addEventListener('pointermove',mv,true);d.addEventListener('pointerup',up,true);d.addEventListener('pointercancel',up,true);w.addEventListener('blur',up);raf=w.requestAnimationFrame(tick);
  }
  btn.onclick=function(){var d=doc();if(!d)return;on=!on;btn.textContent=on?'خلصت الترتيب':'ترتيب الأقسام';btn.style.background=on?'#425548':'#b88458';
    try{if(on&&(f.contentWindow.location.hash||'#home')!=='#home')f.contentWindow.location.hash='home'}catch(e){}
    setTimeout(function(){on?mount(d):unmount(d)},on?150:0)};
  var n=0,t=setInterval(function(){var d=doc();if(d&&home(d)){apply(d);if(on)mount(d)}if(++n>40&&!on)clearInterval(t)},250);
  f.addEventListener('load',function(){n=0;clearInterval(t);t=setInterval(function(){var d=doc();if(d&&home(d)){apply(d);if(on)mount(d)}if(++n>40&&!on)clearInterval(t)},250)});
})();
