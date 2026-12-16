/* MaTickets seat picker: floor plans for ticket tiers that have reserved seating */
(function(){
if(window.MTSeats)return;
var TC=['#58b8ff','#b794ff','#4fd1a1','#f3c64f','#f283b6'],SX=0,KEY='matickets:seats:v1';
var f=function(n){return Math.round(n*10)/10};
function money(n){n=Math.round(n*100)/100;return '$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function rnd(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rp(x,y,w,h){return 'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'z'}
function mk(id,seed,tiers){
  var r=rnd(seed),seats=[],tm={};
  tiers.forEach(function(t,i){t.col=TC[i%5];tm[t.id]=t});
  return {seats:seats,tm:tm,add:function(o){var t=tm[o.tier];o.sold=r()<t.sold;o.id=id+seats.length;seats.push(o);return o}};
}
/*BUILDERS*/
var BUILD={theatre:theatre,arena:arena,banquet:banquet,conference:conference,club:club,festival:festival};
var EV={'afrobeats-unplugged':'arena','laughter-unleashed':'club','flavors-of-africa':'banquet','fight-night-rematch':'arena','rooftop-sunset-groove':'club','jazz-and-soul-savoy':'banquet','africa-tech-summit':'conference','vanguard-runway':'theatre','soul-speaks':'banquet','solar-storm':'festival','zed-laugh-festival':'theatre','one-last-show':'theatre','2raw-live':'club','matchday-watch-party':'arena','tourizim-expo':'conference','african-chefs-assemble':'banquet'};

/* which venue an event uses, and which venue price bands belong to which ticket tier */
function reserved(t){return !!t.seat&&String(t.seat).toLowerCase()!=='ga'}
function kindFor(ev){
  if(EV[ev.id])return EV[ev.id];
  var r=ev.tiers.filter(reserved).sort(function(a,b){return b.price-a.price})[0];
  if(!r)return null;
  var s=String(r.seat).toLowerCase();
  return s==='row'?'theatre':s==='table'?'banquet':'arena';
}
function baseTiers(kind){SX=0;var v=BUILD[kind]();return v.tiers.slice().sort(function(a,b){return b.price-a.price}).map(function(t){return t.id})}
function allowedFor(ev,tier){
  var kind=kindFor(ev);if(!kind||!reserved(tier))return [];
  var ranks=ev.tiers.filter(reserved).sort(function(a,b){return b.price-a.price}),vt=baseTiers(kind),out=[];
  vt.forEach(function(id,j){if(j<ranks.length&&ranks[j].id===tier.id)out.push(id)});
  return out;
}
function store(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

var api={
  has:function(ev,tier){try{return allowedFor(ev,tier).length>0}catch(e){return false}},
  commit:function(evId,items){
    if(!items||!items.length)return;var s=store(),e=s[evId]||{seats:[],zones:{}};
    items.forEach(function(it){if(String(it.key).indexOf('z:')===0){var z=it.key.slice(2);e.zones[z]=(e.zones[z]||0)+1}else if(e.seats.indexOf(it.key)<0)e.seats.push(it.key)});
    s[evId]=e;save(s);
  },
  open:open
};
window.MTSeats=api;

/* ---------- overlay ---------- */
var css='#mts{position:fixed;inset:0;z-index:120;background:#0b0b0d;color:#fff;display:flex;justify-content:center;font-family:inherit}#mts *{box-sizing:border-box}#mts button{font:inherit;color:inherit;cursor:pointer}#mts :focus-visible{outline:2px solid #ffd21f;outline-offset:2px}'+
'#mts .in{width:100%;max-width:640px;height:100%;display:flex;flex-direction:column}'+
'#mts header{display:flex;align-items:center;gap:12px;padding:14px 16px;padding-top:max(14px,env(safe-area-inset-top));border-bottom:1px solid rgba(255,255,255,.1)}'+
'#mts .x{width:38px;height:38px;border-radius:99px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);font-size:20px;line-height:1}'+
'#mts header b{display:block;font-size:17px;font-weight:800}#mts header span{display:block;font-size:12.5px;color:rgba(255,255,255,.55)}'+
'#mts .body{flex:1;overflow-y:auto;padding:14px 16px 12px}'+
'#mts .tier{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px}#mts .tier i{width:12px;height:12px;border-radius:4px;display:block}#mts .tier b{font-weight:800}#mts .tier span{color:rgba(255,255,255,.6)}'+
'#mts .lg{display:flex;flex-wrap:wrap;gap:8px 14px;margin:10px 0 12px;font-size:12.5px;color:rgba(255,255,255,.65)}#mts .lg span{display:inline-flex;align-items:center;gap:6px}#mts .lg i{width:12px;height:12px;border-radius:4px;display:block}'+
'#mts .mapw{position:relative;background:#101217;border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden}'+
'#mts svg.map{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}'+
'#mts .zm{position:absolute;right:10px;bottom:10px;display:flex;gap:6px}#mts .zm button{min-width:38px;height:38px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(11,11,13,.85);font-weight:800}#mts .zm button:disabled{opacity:.35;cursor:default}'+
'#mts .info{margin:10px 2px 0;min-height:21px;font-size:13.5px;color:rgba(255,255,255,.6)}#mts .info b{color:#fff}'+
'#mts .best{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:rgba(255,255,255,.04)}'+
'#mts .st{display:inline-flex;align-items:center;gap:4px;border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:3px}#mts .st button{width:34px;height:34px;border-radius:99px;border:0;background:rgba(255,255,255,.1);font-weight:800}#mts .st button:disabled{opacity:.35;cursor:default}#mts .st output{min-width:24px;text-align:center;font-weight:800}'+
'#mts .bb{flex:1;min-height:44px;border-radius:99px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);font-weight:800;font-size:14.5px}'+
'#mts footer{border-top:1px solid rgba(255,255,255,.1);padding:12px 16px;padding-bottom:max(14px,env(safe-area-inset-bottom));background:rgba(11,11,13,.96)}'+
'#mts .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;min-height:34px;font-size:12.5px;color:rgba(255,255,255,.55);align-items:center}#mts .chips button{flex:0 0 auto;display:inline-flex;gap:6px;align-items:center;border:1px solid rgba(255,255,255,.2);border-radius:99px;background:rgba(255,255,255,.06);padding:5px 10px;font-size:12.5px;font-weight:600}'+
'#mts .ok{width:100%;min-height:52px;border-radius:99px;border:0;background:linear-gradient(90deg,#ff5a1f,#ff3d1f);color:#fff;font-weight:800;font-size:16px;display:flex;justify-content:space-between;align-items:center;padding:0 8px 0 24px}#mts .ok:disabled{opacity:.4}#mts .ok em{font-style:normal;background:rgba(0,0,0,.28);border-radius:99px;padding:9px 16px;font-size:15px}'+
'#mts .toast{position:absolute;left:50%;bottom:132px;transform:translateX(-50%);background:#2a2a30;border:1px solid rgba(255,255,255,.2);padding:9px 14px;border-radius:12px;font-size:13.5px;opacity:0;pointer-events:none;transition:opacity .2s;max-width:calc(100% - 32px);text-align:center}#mts .toast.on{opacity:1}'+
'#mts .s{fill:var(--c);stroke:rgba(0,0,0,.3);stroke-width:1;cursor:pointer}#mts .s.sold{fill:transparent;stroke:#3b4352;stroke-width:1.5;cursor:not-allowed}#mts .s.na{fill:#2a2f3a;stroke:none;cursor:default}#mts .s.sold.na{fill:transparent;stroke:#2a2f3a}#mts .s:not(.sold):not(.na):hover{stroke:#fff;stroke-width:2}#mts .s.sel{fill:#fff;stroke:#ff5a1f;stroke-width:3}'+
'#mts .accdot{fill:#0d0f13;pointer-events:none}'+
'#mts .zone path{fill:var(--c);fill-opacity:.22;stroke:var(--c);stroke-width:2;cursor:pointer}#mts .zone:hover path{fill-opacity:.34}#mts .zone.on path{fill:#ff5a1f;fill-opacity:.3;stroke:#ff5a1f}#mts .zone.full path{fill-opacity:.05;cursor:not-allowed}#mts .zone.na{opacity:.3;pointer-events:none}'+
'#mts .zt{fill:#fff;font:700 15px sans-serif;pointer-events:none}#mts .zs{fill:#9aa3b0;font:500 12.5px sans-serif;pointer-events:none}#mts .zq{fill:#ff8a5c;font:700 13px sans-serif;pointer-events:none}'+
'#mts .stg{fill:#232b38;stroke:#3b4659;stroke-width:1.5}#mts .fl{fill:#151a22;stroke:#2d3646;stroke-width:1.5}#mts .lbl{fill:#7d8796;font:700 13px sans-serif;letter-spacing:.22em;pointer-events:none}#mts .sec{fill:#6c7686;font:600 11px sans-serif;pointer-events:none}#mts .row{fill:#586273;font:500 11px sans-serif;pointer-events:none}#mts .wall{fill:#1a202a;stroke:#2d3646;stroke-width:1.5}'+
'#mts .tbl{cursor:pointer}#mts .tbl circle,#mts .tbl rect{fill:#232b38;stroke:#3b4659;stroke-width:1.5}#mts .tbl.na{pointer-events:none;opacity:.5}#mts .tbl:hover circle,#mts .tbl:hover rect{stroke:#ff5a1f}#mts .tbl text{fill:#c6ceda;font:700 13px sans-serif;pointer-events:none}'+
'@media (prefers-reduced-motion:reduce){#mts *{transition:none!important}}';
(function(){var s=document.createElement('style');s.id='mts-css';s.textContent=css;document.head.appendChild(s)})();

function open(o){
  var ev=o.event,tier=o.tier,max=Math.max(1,o.max||6),kind=kindFor(ev);if(!kind)return;
  var allowed=allowedFor(ev,tier);if(!allowed.length)return;
  SX=hashStr(ev.id)%9973;var v=BUILD[kind]();SX=0;
  v.name=ev.venue||v.name;
  var accent=ev.accent||'#58b8ff',bought=store()[ev.id]||{seats:[],zones:{}},ok={};
  allowed.forEach(function(id){ok[id]=1});
  v.seats.forEach(function(s,i){s.i=i;s.ok=!!ok[s.tier];if(bought.seats.indexOf(s.id)>-1)s.sold=true});
  v.zones.forEach(function(z){z.ok=!!ok[z.tier];z.sold=Math.min(z.cap,z.sold+(bought.zones[z.id]||0))});
  var byId={};v.seats.forEach(function(s){byId[s.id]=s});
  var sel=[],zq={},z=1,vb={x:0,y:0},drag=null,moved=false,party=Math.min(2,max),prev=document.activeElement;
  (o.current||[]).forEach(function(it){var k=String(it.key);if(k.indexOf('z:')===0){var zid=k.slice(2);zq[zid]=(zq[zid]||0)+1}else if(byId[k]&&!byId[k].sold)sel.push(k)});
  var left=v.seats.filter(function(s){return s.ok&&!s.sold}).length+v.zones.reduce(function(a,zn){return a+(zn.ok?zn.cap-zn.sold:0)},0);
  var root=document.createElement('div');root.id='mts';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Choose your seats');
  root.innerHTML='<div class="in"><header><button class="x" aria-label="Back to tickets">‹</button><div><b>Choose your seats</b><span></span></div></header><div class="body"><div class="tier"><i></i><b></b><span></span></div><div class="lg"></div><div class="mapw"><svg class="map" role="group" aria-label="Venue floor plan"></svg><div class="zm"><button data-z="out" aria-label="Zoom out">−</button><button data-z="fit" aria-label="Reset zoom">Fit</button><button data-z="in" aria-label="Zoom in">+</button></div></div><p class="info" aria-live="polite"></p><div class="best"><div class="st"><button data-p="-1" aria-label="Fewer seats">−</button><output></output><button data-p="1" aria-label="More seats">+</button></div><button class="bb">Find best seats together</button></div></div><footer><div class="chips"></div><button class="ok"></button></footer></div><div class="toast" role="status"></div>';
  document.body.appendChild(root);
  var $=function(s){return root.querySelector(s)},svg=$('svg.map');
  $('header span').textContent=ev.title+' · '+v.name;
  $('.tier i').style.background=accent;$('.tier b').textContent=tier.name;$('.tier span').textContent=money(tier.price)+' each · choose up to '+max+' · '+left+' left on this plan';
  $('.lg').innerHTML='<span><i style="background:'+accent+'"></i>Available for '+tier.name+'</span><span><i style="background:#fff;border:3px solid #ff5a1f"></i>Yours</span><span><i style="border:1.5px solid #3b4352"></i>Taken</span><span><i style="background:#2a2f3a"></i>Other tickets</span>'+(v.note?'<span style="flex-basis:100%">'+v.note+'</span>':'');
  svg.style.aspectRatio=v.w+' / '+v.h;
  var h=v.deco;
  v.zones.forEach(function(zn,zi){h+='<g class="zone'+(zn.ok?'':' na')+'" data-z="'+zi+'" style="--c:'+accent+'" tabindex="'+(zn.ok?0:-1)+'" role="button"><path d="'+zn.d+'"/><text class="zt" x="'+zn.lx+'" y="'+zn.ly+'" text-anchor="middle">'+zn.name+'</text><text class="zs" x="'+zn.lx+'" y="'+(zn.ly+19)+'" text-anchor="middle"></text><text class="zq" x="'+zn.lx+'" y="'+(zn.ly+38)+'" text-anchor="middle"></text></g>'});
  v.seats.forEach(function(s,i){
    var c=' class="s'+(s.sold?' sold':'')+(s.ok?'':' na')+'" data-i="'+i+'" style="--c:'+accent+'" role="button" tabindex="'+((s.sold||!s.ok)?-1:0)+'" aria-label="'+s.label+(s.sold?', taken':s.ok?', '+money(tier.price):', not part of this ticket')+'"';
    if(s.r)h+='<circle'+c+' cx="'+f(s.x)+'" cy="'+f(s.y)+'" r="'+s.r+'"/>';
    else h+='<rect'+c+' x="'+f(s.x-s.w/2)+'" y="'+f(s.y-s.h/2)+'" width="'+s.w+'" height="'+s.h+'" rx="3"'+(s.rot?' transform="rotate('+f(s.rot)+' '+f(s.x)+' '+f(s.y)+')"':'')+'/>';
    if(s.acc)h+='<circle class="accdot" cx="'+s.x+'" cy="'+s.y+'" r="2.4"/>';
  });
  svg.innerHTML=h;
  var els=Array.prototype.slice.call(svg.querySelectorAll('.s')),zels=Array.prototype.slice.call(svg.querySelectorAll('.zone'));
  v.zones.forEach(function(zn){zn.price=tier.price});

  function count(){var n=sel.length;for(var k in zq)n+=zq[k];return n}
  function toast(m){var t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},3000)}
  function setInfo(t){$('.info').innerHTML=t||'Tap a seat to pick it. Tap again to remove it.'}
  function applyVB(){
    var w=v.w/z,hh=v.h/z;vb.x=Math.min(Math.max(vb.x,0),v.w-w);vb.y=Math.min(Math.max(vb.y,0),v.h-hh);
    svg.setAttribute('viewBox',f(vb.x)+' '+f(vb.y)+' '+f(w)+' '+f(hh));svg.style.touchAction=z>1?'none':'pan-y';
    $('[data-z=in]').disabled=z>=3;$('[data-z=out]').disabled=z<=1;$('[data-z=fit]').disabled=z===1;
  }
  function zoomTo(n){var cx=vb.x+v.w/z/2,cy=vb.y+v.h/z/2;z=Math.min(3,Math.max(1,n));vb.x=cx-v.w/z/2;vb.y=cy-v.h/z/2;applyVB()}
  function paint(){
    var set={};sel.forEach(function(k){set[k]=1});
    els.forEach(function(el,i){var s=v.seats[i],on=!!set[s.id];el.classList.toggle('sel',on);el.setAttribute('aria-pressed',on)});
    zels.forEach(function(el,zi){var zn=v.zones[zi],q=zq[zn.id]||0,rem=zn.cap-zn.sold;
      el.classList.toggle('on',q>0);el.classList.toggle('full',rem<=0);
      el.querySelector('.zs').textContent=money(tier.price)+' · '+(rem>0?rem.toLocaleString('en-US')+' left':'sold out');
      el.querySelector('.zq').textContent=q?q+' selected':'';
      el.setAttribute('aria-label',zn.name+', standing, '+money(tier.price)+(q?', '+q+' selected':''));el.setAttribute('aria-pressed',q>0)});
    var n=count(),chips='';
    sel.forEach(function(k){chips+='<button data-rm="'+k+'" aria-label="Remove '+byId[k].short+'">'+byId[k].short+' ×</button>'});
    v.zones.forEach(function(zn){var q=zq[zn.id];if(q)chips+='<button data-rz="'+zn.id+'" aria-label="Remove one '+zn.name+'">'+zn.name+' × '+q+' −</button>'});
    $('.chips').innerHTML=chips||'No seats picked yet';
    var okb=$('.ok');okb.disabled=!n;okb.innerHTML='<span>'+(n?'Confirm '+n+' seat'+(n>1?'s':''):'Pick your seats')+'</span><em>'+(n?money(n*tier.price):'—')+'</em>';
    $('.st output').textContent=party;$('.st [data-p="-1"]').disabled=party<=1;$('.st [data-p="1"]').disabled=party>=max;
  }
  function toggleSeat(i){
    var s=v.seats[i];if(!s||s.sold||!s.ok)return;var k=sel.indexOf(s.id);
    if(k>-1)sel.splice(k,1);else{if(count()>=max){toast('You can pick up to '+max+' seats for this ticket.');return}sel.push(s.id)}
    paint();
  }
  function toggleTable(t){
    var ts=v.seats.filter(function(s){return s.table===t&&!s.sold&&s.ok});if(!ts.length)return;
    var all=ts.every(function(s){return sel.indexOf(s.id)>-1});
    if(all)ts.forEach(function(s){sel.splice(sel.indexOf(s.id),1)});
    else{var need=ts.filter(function(s){return sel.indexOf(s.id)<0});if(count()+need.length>max){toast('That is more than the '+max+' seat limit.');return}need.forEach(function(s){sel.push(s.id)})}
    paint();
  }
  function bump(zi){
    var zn=v.zones[zi];if(!zn.ok)return;var q=zq[zn.id]||0;
    if(zn.cap-zn.sold-q<=0){toast(zn.name+' is sold out.');return}
    if(count()>=max){toast('You can pick up to '+max+' tickets for this ticket type.');return}
    zq[zn.id]=q+1;paint();
  }
  function best(){
    var n=party,groups={},bestW=null;
    var keep=0;for(var k in zq)keep+=zq[k];
    if(n+keep>max){toast('That is more than the '+max+' seat limit.');return}
    v.seats.forEach(function(s){var k=s.grp+'|'+s.blk;(groups[k]=groups[k]||[]).push(s)});
    Object.keys(groups).forEach(function(k){
      var g=groups[k].slice().sort(function(a,b){return a.n-b.n});
      for(var a=0;a+n<=g.length;a++){var w=g.slice(a,a+n),good=true;
        for(var j=0;j<n;j++){var s=w[j];if(s.sold||!s.ok||s.acc||(j&&s.n!==w[j-1].n+1)){good=false;break}}
        if(!good)continue;var d=0;w.forEach(function(s){d+=Math.hypot(s.x-v.focus.x,s.y-v.focus.y)});d/=n;
        if(!bestW||d<bestW.d)bestW={d:d,w:w};}
    });
    if(!bestW){toast('No '+n+' seats together. Try fewer, or pick seats on the plan.');return}
    sel=bestW.w.map(function(s){return s.id});paint();
    var cx=0,cy=0;bestW.w.forEach(function(s){cx+=s.x;cy+=s.y});
    if(z>1){vb.x=cx/n-v.w/z/2;vb.y=cy/n-v.h/z/2;applyVB()}
    toast('Found '+n+' seats together');infoSeat(bestW.w[0]);
  }
  function infoSeat(s){setInfo('<b>'+s.label+'</b> · '+(s.sold?'Taken':s.ok?money(tier.price):'Not part of this ticket'))}
  function close(){document.removeEventListener('keydown',onKey);window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);root.remove();try{prev&&prev.focus&&prev.focus()}catch(e){}}
  function done(){
    var out=[];sel.forEach(function(k){out.push({key:k,label:byId[k].short})});
    v.zones.forEach(function(zn){for(var q=0;q<(zq[zn.id]||0);q++)out.push({key:'z:'+zn.id,label:zn.name+' · Standing'})});
    close();o.onDone&&o.onDone(out);
  }
  function act(t){
    var a=t.closest&&t.closest('.s');if(a){toggleSeat(+a.dataset.i);return}
    a=t.closest&&t.closest('.zone');if(a){bump(+a.dataset.z);return}
    a=t.closest&&t.closest('.tbl');if(a)toggleTable(+a.dataset.table);
  }
  function onKey(e){if(e.key==='Escape')close()}
  function onMove(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(!moved)return;var sc=(v.w/z)/svg.getBoundingClientRect().width;vb.x=drag.vx-dx*sc;vb.y=drag.vy-dy*sc;applyVB()}
  function onUp(){drag=null;setTimeout(function(){moved=false},0)}
  svg.addEventListener('click',function(e){if(moved)return;act(e.target)});
  svg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var t=e.target;if(t.closest&&(t.closest('.s')||t.closest('.zone'))){e.preventDefault();act(t)}}});
  function hover(e){var s=e.target.closest&&e.target.closest('.s');if(s)infoSeat(v.seats[+s.dataset.i]);else{var zn=e.target.closest&&e.target.closest('.zone');if(zn){var q=v.zones[+zn.dataset.z];setInfo('<b>'+q.name+'</b> · '+(q.ok?money(tier.price)+' · '+(q.cap-q.sold)+' left':'Not part of this ticket'))}}}
  svg.addEventListener('mouseover',hover);svg.addEventListener('focusin',hover);
  svg.addEventListener('pointerdown',function(e){if(z===1)return;drag={x:e.clientX,y:e.clientY,vx:vb.x,vy:vb.y};moved=false});
  window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);document.addEventListener('keydown',onKey);
  root.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('x')){close();return}
    if(b.dataset.z==='in'){zoomTo(z+.75);return}if(b.dataset.z==='out'){zoomTo(z-.75);return}if(b.dataset.z==='fit'){z=1;vb={x:0,y:0};applyVB();return}
    if(b.dataset.p){party=Math.min(max,Math.max(1,party+(+b.dataset.p)));paint();return}
    if(b.classList.contains('bb')){best();return}
    if(b.dataset.rm){var k=sel.indexOf(b.dataset.rm);if(k>-1)sel.splice(k,1);paint();return}
    if(b.dataset.rz){var zid=b.dataset.rz;if(zq[zid]>1)zq[zid]--;else delete zq[zid];paint();return}
    if(b.classList.contains('ok'))done();
  });
  setInfo();applyVB();paint();$('.x').focus();
}
})();
