(function(){
if(window.MXShare)return;
var css='#mxs{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.72);backdrop-filter:blur(6px);font-family:Poppins,system-ui,sans-serif;color:#fff}#mxs.on{display:flex}#mxs .c{width:100%;max-width:400px;background:#0b0b0d;border:1px solid rgba(255,255,255,.12);border-radius:28px;padding:26px 22px 20px;text-align:center;box-shadow:0 30px 80px -20px rgba(0,0,0,.9)}#mxs .ok{width:56px;height:56px;border-radius:50%;background:rgba(52,211,153,.15);color:#34d399;display:grid;place-items:center;margin:0 auto 12px;font-size:28px;font-weight:800}#mxs h2{margin:0;font-size:22px;font-weight:800;letter-spacing:-.02em}#mxs .t{margin:10px 0 2px;font-size:16px;font-weight:700;color:#ffd21f}#mxs .m{margin:0;font-size:13px;color:rgba(255,255,255,.6);line-height:1.5}#mxs .p{margin:14px 0 0;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.05);font-size:12.5px;color:rgba(255,255,255,.7);text-align:left;white-space:pre-line;line-height:1.5}#mxs a.wa,#mxs button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:999px;padding:14px;font:inherit;font-size:15px;font-weight:800;cursor:pointer;text-decoration:none;margin-top:10px}#mxs a.wa{background:#25D366;color:#04200e;margin-top:16px}#mxs .cp{background:rgba(255,255,255,.08);color:#fff}#mxs .dn{background:transparent;color:rgba(255,255,255,.55);font-weight:600}';
var st=document.createElement('style');st.id='mxs-css';st.textContent=css;document.head.appendChild(st);
var el=document.createElement('div');el.id='mxs';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);
function fmtDate(d){try{var x=new Date(d+'T00:00:00');return x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}catch(e){return d||''}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function msg(ev){
 var prices=(ev.tiers||[]).map(function(t){return Number(t.price)}).filter(function(n){return n>=0});
 var from=prices.length?Math.min.apply(null,prices):null;
 var url=location.href.split('#')[0];
 var L=['🎟️ *'+ev.title+'* is now on MaTix!'];
 if(ev.subtitle&&ev.subtitle!=='Subtitle goes here')L.push(ev.subtitle);
 L.push('📍 '+[ev.venue,ev.city].filter(Boolean).join(', '));
 L.push('📅 '+[fmtDate(ev.date),ev.time].filter(Boolean).join(' · '));
 if(from!==null)L.push('💵 Tickets '+(from===0?'free':'from $'+from.toFixed(2)));
 L.push('','Get your tickets: '+url);
 return L.join('\n');
}
function close(){el.classList.remove('on');el.innerHTML=''}
window.MXShare={show:function(ev){
 if(!ev)return;var text=msg(ev);
 el.innerHTML='<div class="c"><div class="ok">✓</div><h2>Event published!</h2><div class="t">'+esc(ev.title)+'</div><p class="m">'+esc([ev.venue,ev.city].filter(Boolean).join(', '))+'<br>'+esc([fmtDate(ev.date),ev.time].filter(Boolean).join(' · '))+'</p><div class="p">'+esc(text)+'</div><a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(text)+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.04L2 22l5.1-1.34A9.93 9.93 0 1 0 12.04 2zm0 18.1c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.03.8.81-2.95-.2-.31A8.1 8.1 0 1 1 12.04 20.1zm4.45-6.05c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z"/></svg>Share on WhatsApp</a><button class="cp" type="button">Copy message</button><button class="dn" type="button">Done</button></div>';
 var cp=el.querySelector('.cp');
 cp.onclick=function(){try{navigator.clipboard.writeText(text).then(function(){cp.textContent='Copied ✓'},function(){cp.textContent='Select the text above to copy'})}catch(e){cp.textContent='Select the text above to copy'}};
 el.querySelector('.dn').onclick=close;
 el.onclick=function(e){if(e.target===el)close()};
 el.classList.add('on');
}};
})();
