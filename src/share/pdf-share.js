(function(){
if(window.MXPdf)return;
var W=1080,H=1900,P=60,FONT='Poppins,system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,t,x,y,mw,lh,max){var w=String(t||'').split(/\s+/),l='',n=0;for(var i=0;i<w.length;i++){var tt=l?l+' '+w[i]:w[i];if(c.measureText(tt).width>mw&&l){c.fillText(l,x,y);y+=lh;n++;l=w[i];if(n>=max-1){var rest=w.slice(i).join(' ');while(c.measureText(rest+'…').width>mw&&rest.length>1)rest=rest.slice(0,-1);c.fillText(rest+(w.slice(i).join(' ').length>rest.length?'…':''),x,y);return y+lh}}else l=tt}c.fillText(l,x,y);return y+lh}
function img(src){return new Promise(function(res){if(!src)return res(null);var i=new Image();i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=src})}
function qrPath(gl,Ra,v){var o=gl(Ra(String(v))),n=function(d,s){var f=function(x,g){var h=d-x,y=s-g;if(h<-1||y<-1||h>7||y>7)return null;if(h===-1||y===-1||h===7||y===7)return 0;var w=h===0||y===0||h===6||y===6,C=h>=2&&h<=4&&y>=2&&y<=4;return w||C?1:0};var a=f(0,0);if(a===null)a=f(18,0);if(a===null)a=f(0,18);return a},l='';for(var d=0;d<25;d++)for(var s=0;s<25;s++){var v2=n(s,d);if(v2!==null?v2===1:o()>.52)l+='M'+(s+1)+' '+(d+1)+'h1v1h-1z'}return l}
function bars(gl,Ra,v){var e=gl(Ra(String(v)+'bar')),r=[],o=0;while(o<118){var n=1+Math.floor(e()*3);if(e()>.28)r.push([o,n]);o+=n+1+Math.floor(e()*2)}return r}
async function draw(d){
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');var acc=d.accent||'#ffd21f';
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#17171b');g.addColorStop(1,'#0a0a0c');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.textBaseline='alphabetic';c.fillStyle='#fff';c.font='800 44px '+FONT;c.fillText('MaTix',P,100);
 var tier=String(d.tier||'').toUpperCase();c.font='700 26px '+FONT;var tw=c.measureText(tier).width+48;rr(c,W-P-tw,62,tw,54,27);c.fillStyle=acc;c.fill();c.fillStyle='#000';c.fillText(tier,W-P-tw+24,98);
 var im=await img(d.poster),py=140,ph=560,pw=W-2*P;
 c.save();rr(c,P,py,pw,ph,36);c.clip();c.fillStyle='#222';c.fillRect(P,py,pw,ph);
 if(im){var s=Math.max(pw/im.width,ph/im.height),iw=im.width*s,ih=im.height*s,fx=0.5,fy=0.3;if(d.focus){var m=String(d.focus).match(/([\d.]+)%\s+([\d.]+)%/);if(m){fx=m[1]/100;fy=m[2]/100}}c.drawImage(im,P-(iw-pw)*fx,py-(ih-ph)*fy,iw,ih)}
 var gg=c.createLinearGradient(0,py+ph-200,0,py+ph);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=gg;c.fillRect(P,py+ph-200,pw,200);c.restore();
 if(d.tag){c.font='700 22px '+FONT;var tg=String(d.tag).toUpperCase(),w2=c.measureText(tg).width+36;rr(c,P+24,py+ph-70,w2,44,22);c.fillStyle='rgba(0,0,0,.6)';c.fill();c.fillStyle='#fff';c.fillText(tg,P+42,py+ph-40)}
 c.fillStyle='#fff';c.font='800 66px '+FONT;var y=wrap(c,d.title,P,790,W-2*P,70,2);
 c.fillStyle='rgba(255,255,255,.6)';c.font='500 30px '+FONT;if(d.subtitle&&d.subtitle!=='Subtitle goes here')y=wrap(c,d.subtitle,P,y+4,W-2*P,40,2);
 y=Math.max(y+10,930);
 function tile(x,yy,w,h,l,v){rr(c,x,yy,w,h,26);c.fillStyle='rgba(255,255,255,.07)';c.fill();c.fillStyle=acc;c.font='700 20px '+FONT;c.fillText(String(l).toUpperCase().split('').join(' '),x+28,yy+40);c.fillStyle='#fff';c.font='700 34px '+FONT;wrap(c,v,x+28,yy+86,w-56,40,1)}
 var cw=(W-2*P-24)/2;
 tile(P,y,cw,120,'Date',d.date);tile(P+cw+24,y,cw,120,'Time',d.time);y+=144;
 tile(P,y,W-2*P,120,'Venue',d.venue);y+=144;
 tile(P,y,cw,120,'Holder',d.holder);tile(P+cw+24,y,cw,120,'Seat',d.seat);y+=144;
 var sy=Math.max(y+20,1370);
 c.fillStyle='#fff';c.globalAlpha=1;
 // stub
 rr(c,0,sy+30,W,H-sy-30,0);c.fillStyle='#fff7e0';c.fill();
 c.setLineDash([18,14]);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=4;c.beginPath();c.moveTo(60,sy+30);c.lineTo(W-60,sy+30);c.stroke();c.setLineDash([]);
 c.fillStyle='#0a0a0c';c.beginPath();c.arc(0,sy+30,34,0,Math.PI*2);c.arc(W,sy+30,34,0,Math.PI*2);c.fill();
 var qy=sy+90,qs=270;rr(c,P,qy,qs,qs,24);c.fillStyle='#fff';c.fill();
 try{c.save();c.translate(P+14,qy+14);var k=(qs-28)/27;c.scale(k,k);c.fillStyle='#000';c.fill(new Path2D(qrPath(d.gl,d.Ra,d.code)));c.restore()}catch(e){}
 var tx=P+qs+50;c.fillStyle='#8a6a00';c.font='700 22px '+FONT;c.fillText('P A S S   C O D E',tx,qy+44);
 c.fillStyle='#111';c.font='800 44px '+FONT;wrap(c,d.code,tx,qy+104,W-tx-P,50,1);
 try{var b=bars(d.gl,d.Ra,d.code),bx=tx,bw=W-tx-P,by=qy+135;rr(c,bx,by,bw,96,16);c.fillStyle='#fff';c.fill();c.fillStyle='#000';var sc=(bw-40)/118;b.forEach(function(r){c.fillRect(bx+20+r[0]*sc,by+14,Math.max(2,r[1]*sc),68)})}catch(e){}
 c.fillStyle='#5b5340';c.font='500 24px '+FONT;wrap(c,'Scan at the gate'+(d.doors?' · Doors '+d.doors:''),tx,qy+270,W-tx-P,30,2);
 c.fillStyle='#9a8f70';c.font='500 22px '+FONT;c.fillText('Issued by MaTix · one entry per pass',P,H-44);
 return cv}
function pdfFrom(jpg,w,h){var enc=new TextEncoder(),parts=[],off=[],len=0;function add(x){var b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length}
 var pw=Math.round(w*0.4),ph=Math.round(h*0.4);add('%PDF-1.4\n');
 off[1]=len;add('1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n');off[2]=len;add('2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n');
 off[3]=len;add('3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>endobj\n');
 off[4]=len;add('4 0 obj<</Type/XObject/Subtype/Image/Width '+w+'/Height '+h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.length+'>>stream\n');add(jpg);add('\nendstream endobj\n');
 var ct='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';off[5]=len;add('5 0 obj<</Length '+ct.length+'>>stream\n'+ct+'\nendstream endobj\n');
 var x=len;add('xref\n0 6\n0000000000 65535 f \n');for(var i=1;i<=5;i++)add(('0000000000'+off[i]).slice(-10)+' 00000 n \n');
 add('trailer<</Size 6/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');var out=new Uint8Array(len),p=0;parts.forEach(function(b){out.set(b,p);p+=b.length});return out}
function canvasJpg(cv){return new Promise(function(res){cv.toBlob(function(b){b.arrayBuffer().then(function(a){res(new Uint8Array(a))})},'image/jpeg',.92)})}
var css='#mxp{position:fixed;inset:0;z-index:2147483001;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.78);backdrop-filter:blur(6px);font-family:Poppins,system-ui,sans-serif;color:#fff}#mxp.on{display:flex}#mxp .c{width:100%;max-width:400px;max-height:100%;overflow:auto;background:#0b0b0d;border:1px solid rgba(255,255,255,.12);border-radius:28px;padding:20px;text-align:center}#mxp h2{margin:0 0 4px;font-size:20px;font-weight:800}#mxp p{margin:0 0 12px;font-size:12.5px;color:rgba(255,255,255,.6)}#mxp img{display:block;margin:0 auto;height:34vh;max-height:300px;border-radius:14px;border:1px solid rgba(255,255,255,.12)}#mxp button,#mxp a.b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:999px;padding:14px;font:inherit;font-size:15px;font-weight:800;cursor:pointer;text-decoration:none;margin-top:10px}#mxp .wa{background:#25D366;color:#04200e;margin-top:14px}#mxp .dl{background:rgba(255,255,255,.1);color:#fff}#mxp .dn{background:transparent;color:rgba(255,255,255,.55);font-weight:600}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var el=document.createElement('div');el.id='mxp';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);
var url=null;function close(){el.classList.remove('on');el.innerHTML='';if(url){URL.revokeObjectURL(url);url=null}}
window.MXPdf={share:async function(d,toast){
 try{toast&&toast('Preparing your PDF…');
  var cv=await draw(d),jpg=await canvasJpg(cv),pdf=pdfFrom(jpg,W,H);
  var name='MaTix-ticket-'+String(d.code||'pass').replace(/[^A-Za-z0-9-]/g,'')+'.pdf';
  var blob=new Blob([pdf],{type:'application/pdf'});window.MXPdf.lastBlob=blob;
  var file=null;try{file=new File([blob],name,{type:'application/pdf'})}catch(e){}
  var can=false;try{can=!!(file&&navigator.canShare&&navigator.canShare({files:[file]}))}catch(e){}
  var text='🎟️ My ticket for '+d.title+'\n'+[d.date,d.time].filter(Boolean).join(' · ')+'\n📍 '+d.venue;
  var prev=URL.createObjectURL(new Blob([jpg],{type:'image/jpeg'}));url=prev;var dl=URL.createObjectURL(blob);
  el.innerHTML='<div class="c"><h2>Your ticket PDF</h2><p>'+(can?'Tap WhatsApp to pick a chat and send it.':'Download the PDF, then attach it in WhatsApp.')+'</p><img alt="Ticket preview" src="'+prev+'">'+
   (can?'<button class="wa" type="button">Send on WhatsApp</button>':'<a class="b wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(text)+'">Open WhatsApp</a>')+
   '<a class="b dl" href="'+dl+'" download="'+name+'">Download PDF</a><button class="dn" type="button">Close</button></div>';
  var b=el.querySelector('button.wa');if(b)b.onclick=function(){navigator.share({files:[file],title:'MaTix ticket – '+d.title,text:text}).catch(function(){})};
  el.querySelector('.dn').onclick=close;el.onclick=function(e){if(e.target===el)close()};el.classList.add('on');
 }catch(e){toast&&toast('Could not create the PDF')}
}};
})();
