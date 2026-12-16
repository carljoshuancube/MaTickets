/* ---------- venue builders: each returns seats (x,y,tier,group,block,number), standing zones and background art ---------- */

function theatre(){
  var tiers=[{id:'prem',name:'Premium stalls',price:60,sold:.62},{id:'std',name:'Stalls',price:45,sold:.45},{id:'circ',name:'Circle',price:35,sold:.38},{id:'bal',name:'Balcony',price:22,sold:.25}];
  var B=mk('th',11+SX,tiers),cx=500,cy=48,ri=0;
  var bl=[{nm:'Stalls',n:10,r0:215,span:50,t:function(i){return i<3?'prem':'std'}},{nm:'Circle',n:6,r0:455,span:46,t:function(){return 'circ'}},{nm:'Balcony',n:4,r0:600,span:40,t:function(){return 'bal'}}];
  bl.forEach(function(b){for(var i=0;i<b.n;i++){
    var R=b.r0+i*22,half=b.span*Math.PI/180,step=21/R,A=half*.34,aw=13/R,row=String.fromCharCode(65+ri++),num=0;
    for(var a=-half+step/2;a<half;a+=step){
      if(Math.abs(Math.abs(a)-A)<aw)continue;
      var blk=a<-A?0:a<A?1:2;num++;
      B.add({x:cx+R*Math.sin(a),y:cy+R*Math.cos(a),rot:-a*180/Math.PI,w:16,h:14,tier:b.t(i),grp:row,blk:blk,n:num,label:b.nm+' · Row '+row+' · Seat '+num,short:'Row '+row+' · Seat '+num});
    }}});
  return {id:'theatre',name:'Baobab Playhouse',type:'Theatre',event:'The Lion’s Share, stage musical',date:'Sat 19 Dec, 19:30',w:1000,h:740,tiers:tiers,tm:B.tm,seats:B.seats,zones:[],focus:{x:500,y:48},
    deco:'<path class="stg" d="M330 12H670L710 62Q500 116 290 62Z"/><text class="lbl" x="500" y="50" text-anchor="middle">STAGE</text>'};
}

function arena(){
  var tiers=[{id:'floor',name:'Floor front',price:110,sold:.7},{id:'low',name:'Lower bowl',price:70,sold:.5},{id:'up',name:'Upper ring',price:40,sold:.3}];
  var B=mk('ar',23+SX,tiers),cx=500,cy=385,rings=[{lo:1,n:8,r0:236,base:100},{lo:0,n:6,r0:395,base:200}],ri=0;
  rings.forEach(function(g){for(var i=0;i<g.n;i++){
    var rx=g.r0+i*17,ry=rx*.6,per=Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry))),n=Math.floor(per/19),row=String.fromCharCode(65+ri++),cnt={};
    var tier=g.lo?(i<3?'floor':'low'):'up';
    for(var k=0;k<n;k++){
      var u=(k+.5)/n,s=Math.floor(u*12),fr=u*12-s;if(fr<.05||fr>.95)continue;
      var sec=g.base+s+1;cnt[sec]=(cnt[sec]||0)+1;var th=u*2*Math.PI;
      B.add({x:cx+rx*Math.cos(th),y:cy+ry*Math.sin(th),r:6,tier:tier,grp:sec+row,blk:sec,n:cnt[sec],label:'Section '+sec+' · Row '+row+' · Seat '+cnt[sec],short:'Sec '+sec+' · Row '+row+' · Seat '+cnt[sec]});
    }}});
  var d='<rect class="fl" x="350" y="318" width="300" height="134" rx="10"/><rect class="stg" x="350" y="318" width="64" height="134" rx="10"/><text class="lbl" x="382" y="385" text-anchor="middle" transform="rotate(-90 382 385)">STAGE</text><text class="lbl" x="532" y="390" text-anchor="middle">FLOOR</text>';
  for(var s=0;s<12;s++){var t=(s+.5)/12*2*Math.PI;d+='<text class="sec" x="'+f(cx+376*Math.cos(t))+'" y="'+f(cy+226*Math.sin(t)+4)+'" text-anchor="middle">'+(s+1)+'</text>'}
  return {id:'arena',name:'Savanna Arena',type:'Arena',event:'Afrobeats Night, live in concert',date:'Fri 25 Dec, 20:00',w:1000,h:760,tiers:tiers,tm:B.tm,seats:B.seats,zones:[],focus:{x:382,y:385},
    deco:d,note:'Sections 1–12 sit in the lower bowl (101–112) and the upper ring (201–212).'};
}

function banquet(){
  var tiers=[{id:'pat',name:'Patron table',price:150,sold:.5},{id:'std',name:'Standard table',price:95,sold:.4}];
  var B=mk('bq',37+SX,tiers),cols=[150,383,617,850],rows=[300,470,630],t=1,d='<path class="stg" d="M300 18H700V74H300Z"/><text class="lbl" x="500" y="52" text-anchor="middle">STAGE</text><rect class="fl" x="260" y="104" width="480" height="92" rx="10"/><text class="lbl" x="500" y="156" text-anchor="middle">DANCE FLOOR</text>';
  rows.forEach(function(y,ri){cols.forEach(function(x){
    for(var s=0;s<8;s++){var a=-Math.PI/2+s*Math.PI/4;
      B.add({x:x+46*Math.cos(a),y:y+46*Math.sin(a),r:8.5,tier:ri?'std':'pat',grp:'T'+t,blk:t,n:s+1,table:t,label:'Table '+t+' · Seat '+(s+1),short:'Table '+t+' · Seat '+(s+1)});}
    d+='<g class="tbl" data-table="'+t+'"><title>Select the whole table</title><circle cx="'+x+'" cy="'+y+'" r="28"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle">'+t+'</text></g>';t++;
  })});
  return {id:'banquet',name:'Jacaranda Gala Hall',type:'Gala dinner',event:'Founders’ Charity Gala Dinner',date:'Sat 9 Jan, 18:30',w:1000,h:720,tiers:tiers,tm:B.tm,seats:B.seats,zones:[],focus:{x:500,y:40},deco:d,note:'Tap a table number to take the whole table.'};
}

function conference(){
  var tiers=[{id:'vip',name:'Front rows',price:120,sold:.6},{id:'std',name:'Standard',price:75,sold:.45},{id:'eco',name:'Back rows',price:50,sold:.3},{id:'acc',name:'Accessible',price:50,sold:.2}];
  var B=mk('cf',41+SX,tiers),blocks=[{x0:130,c:8},{x0:365,c:14},{x0:750,c:8}],d='<path class="stg" d="M300 16H700V76H300Z"/><text class="lbl" x="500" y="52" text-anchor="middle">STAGE &amp; SCREEN</text>';
  for(var r=0;r<16;r++){
    var y=150+r*29,row=String.fromCharCode(65+r);
    d+='<text class="row" x="98" y="'+(y+4)+'" text-anchor="end">'+row+'</text><text class="row" x="962" y="'+(y+4)+'">'+row+'</text>';
    blocks.forEach(function(b,bi){for(var k=0;k<b.c;k++){
      var acc=r===15&&((bi===0&&k<2)||(bi===2&&k>=b.c-2));
      B.add({x:b.x0+k*25,y:y,rot:0,w:17,h:15,tier:acc?'acc':r<3?'vip':r<12?'std':'eco',acc:acc,grp:row,blk:bi,n:k+1,label:'Row '+row+' · Seat '+(k+1)+(acc?' (accessible)':''),short:'Row '+row+' · Seat '+(k+1)});
    }});
  }
  d+='<rect class="fl" x="430" y="650" width="140" height="44" rx="8"/><text class="lbl" x="500" y="677" text-anchor="middle" style="letter-spacing:.1em">AV DESK</text>';
  return {id:'conference',name:'Kopje Conference Centre',type:'Auditorium',event:'Africa Tech Summit, main hall',date:'Thu 14 Jan, 09:00',w:1000,h:720,tiers:tiers,tm:B.tm,seats:B.seats,zones:[],focus:{x:500,y:40},deco:d,note:'Seats with a dot are accessible spaces with step-free access.'};
}

function club(){
  var tiers=[{id:'bth',name:'VIP booth',price:60,sold:.5},{id:'stool',name:'Rail stool',price:25,sold:.45},{id:'ga',name:'Standing',price:15,sold:0}];
  var B=mk('cl',53+SX,tiers),d='<path class="stg" d="M420 18H600V84H420Z"/><text class="lbl" x="510" y="58" text-anchor="middle">DJ</text><rect class="wall" x="20" y="120" width="44" height="350" rx="8"/><text class="lbl" x="42" y="300" text-anchor="middle" transform="rotate(-90 42 300)">BAR</text><rect class="wall" x="936" y="120" width="44" height="350" rx="8"/><text class="lbl" x="958" y="300" text-anchor="middle" transform="rotate(90 958 300)">WALL RAIL</text>';
  for(var k=0;k<13;k++){
    B.add({x:92,y:140+k*26,r:8,tier:'stool',grp:'BAR',blk:0,n:k+1,label:'Bar · Stool '+(k+1),short:'Bar · Stool '+(k+1)});
    B.add({x:908,y:140+k*26,r:8,tier:'stool',grp:'WALL',blk:1,n:k+1,label:'Wall rail · Stool '+(k+1),short:'Wall rail · Stool '+(k+1)});
  }
  for(var i=0;i<6;i++){
    var bx=90+i*140,by=540,tb=100+i;
    for(var s=0;s<6;s++){var top=s<3;
      B.add({x:bx+20+(s%3)*40,y:top?by-14:by+70,r:8,tier:'bth',grp:'BOOTH'+(i+1),blk:i,n:s+1,table:tb,label:'VIP booth '+(i+1)+' · Seat '+(s+1),short:'Booth '+(i+1)+' · Seat '+(s+1)});}
    d+='<g class="tbl" data-table="'+tb+'"><title>Select the whole booth</title><rect x="'+bx+'" y="'+by+'" width="120" height="56" rx="10"/><text x="'+(bx+60)+'" y="'+(by+33)+'" text-anchor="middle">Booth '+(i+1)+'</text></g>';
  }
  d+='<text class="lbl" x="500" y="676" text-anchor="middle">ENTRANCE</text>';
  var zones=[{id:'floor',name:'Standing floor',tier:'ga',cap:420,sold:268,d:rp(150,130,720,300),lx:510,ly:262}];
  return {id:'club',name:'Copper Room',type:'Nightclub',event:'Amapiano After Dark',date:'Fri 18 Dec, 22:00',w:1000,h:690,tiers:tiers,tm:B.tm,seats:B.seats,zones:zones,focus:{x:510,y:50},deco:d,note:'Tap a booth to take the whole booth. Standing tickets are by quantity.'};
}

function festival(){
  var tiers=[{id:'pit',name:'Front pit',price:120,sold:0},{id:'gold',name:'Gold standing',price:80,sold:0},{id:'ga',name:'General standing',price:45,sold:0},{id:'lawn',name:'Sunset lawn',price:30,sold:0},{id:'grand',name:'Grandstand',price:65,sold:.5}];
  var B=mk('fs',67+SX,tiers);
  for(var r=0;r<6;r++){var row=String.fromCharCode(65+r);for(var k=0;k<13;k++){
    B.add({x:838+r*24,y:142+k*24,r:8,tier:'grand',grp:row,blk:0,n:k+1,label:'Grandstand · Row '+row+' · Seat '+(k+1),short:'Grandstand · Row '+row+' · Seat '+(k+1)});}}
  var zones=[
    {id:'pit',name:'Front pit',tier:'pit',cap:300,sold:241,d:'M300 130L700 130L740 260L260 260Z',lx:500,ly:188},
    {id:'gold',name:'Gold standing',tier:'gold',cap:800,sold:430,d:'M262 274L738 274L798 420L202 420Z',lx:500,ly:322},
    {id:'ga',name:'General standing',tier:'ga',cap:3000,sold:1260,d:'M196 436L804 436L920 650L80 650Z',lx:500,ly:520},
    {id:'lawn',name:'Sunset lawn',tier:'lawn',cap:600,sold:210,d:rp(30,130,140,290),lx:100,ly:262}];
  var d='<path class="stg" d="M300 22H700L735 100H265Z"/><text class="lbl" x="500" y="68" text-anchor="middle">MAIN STAGE</text><rect class="fl" x="818" y="126" width="150" height="322" rx="8"/><text class="lbl" x="893" y="116" text-anchor="middle" style="letter-spacing:.1em;font-size:11px">GRANDSTAND</text><rect class="wall" x="470" y="384" width="60" height="26" rx="5"/><text class="row" x="500" y="401" text-anchor="middle">FOH</text><rect class="wall" x="100" y="680" width="300" height="48" rx="8"/><text class="lbl" x="250" y="709" text-anchor="middle" style="letter-spacing:.1em">FOOD &amp; BARS</text><rect class="wall" x="600" y="680" width="300" height="48" rx="8"/><text class="lbl" x="750" y="709" text-anchor="middle" style="letter-spacing:.1em">GATES &amp; TOILETS</text>';
  return {id:'festival',name:'Riverbend Festival Grounds',type:'Open-air festival',event:'Riverbend Music Festival, day 1',date:'Sat 6 Feb, 14:00',w:1000,h:760,tiers:tiers,tm:B.tm,seats:B.seats,zones:zones,focus:{x:500,y:60},deco:d,note:'Tap a standing zone to add a ticket, tap again for more.'};
}

