/* ================================================================ DREAM 11 · the L-shaped mall, just closed, and the game store */
ZN.lmall={amb:[.2,.19,.17]};ZN.gamestore={amb:[.5,.48,.47]};
mk('vacant',128,64,(x,w,h)=>{fill(x,w,h,'#0d0e11');x.fillStyle='#15171c';x.fillRect(3,3,122,58);x.fillStyle='rgba(150,170,210,.07)';x.beginPath();x.moveTo(20,3);x.lineTo(44,3);x.lineTo(14,61);x.lineTo(3,61);x.lineTo(3,40);x.fill();
  [[8,8,34,40],[46,6,30,44],[80,10,36,38]].forEach(q=>{x.fillStyle='#8a7350';x.fillRect(q[0],q[1],q[2],q[3]);x.fillStyle='rgba(50,36,20,.35)';for(let i=0;i<5;i++)x.fillRect(q[0],q[1]+rnd()*q[3]|0,q[2],1);x.fillStyle='rgba(255,240,200,.12)';x.fillRect(q[0],q[1],q[2],2);});
  x.fillStyle='#e8e2d0';x.fillRect(48,22,28,14);x.fillStyle='#a02820';x.font='bold 7px Arial, sans-serif';x.textAlign='center';x.fillText('FOR',62,28);x.fillText('LEASE',62,35);x.fillStyle='#0d0e11';x.fillRect(0,0,w,3);x.fillRect(0,61,w,3);x.fillRect(0,0,3,h);x.fillRect(125,0,3,h);x.fillRect(63,0,2,h);},{clamp:1});
mk('gamewall',128,64,(x,w,h)=>{fill(x,w,h,'#c9c2ae');for(let r=0;r<4;r++){x.fillStyle='#8f8872';x.fillRect(0,r*16+14,w,2);for(let c=0;c<14;c++){const px=c*9+2,py=r*16+1,hue=[[200,40,40],[40,80,200],[240,190,30],[40,160,80],[150,60,180],[240,120,30],[30,170,190],[20,20,26]][rnd()*8|0];x.fillStyle=`rgb(${hue[0]},${hue[1]},${hue[2]})`;x.fillRect(px,py,8,12);
      x.fillStyle='rgba(255,255,255,.75)';const k=rnd()*4|0;if(k===0){x.beginPath();x.arc(px+4,py+7,2.5,0,7);x.fill();}else if(k===1){x.beginPath();x.moveTo(px+1,py+10);x.lineTo(px+4,py+4);x.lineTo(px+7,py+10);x.fill();}else if(k===2)x.fillRect(px+2,py+5,4,4);else{x.fillRect(px+1,py+8,6,1);x.fillRect(px+3,py+5,2,3);}
      x.fillStyle='rgba(0,0,0,.65)';x.fillRect(px,py,8,3);x.fillStyle='rgba(255,255,255,.8)';x.fillRect(px+1,py+1,4+(rnd()*3|0),1);}}},{clamp:1});
mk('gamescr',64,48,(x,w,h)=>{fill(x,w,h,'#1a1040');x.fillStyle='#3a2470';x.fillRect(0,26,w,22);for(let i=0;i<26;i++){x.fillStyle=i%3?'#fff':'#ffd060';x.fillRect((i*23)%64,(i*7)%24,1,1);}x.fillStyle='#f0e0a0';x.beginPath();x.arc(52,9,5,0,7);x.fill();
  x.fillStyle='#28c0a0';[[2,38,18],[26,31,14],[46,36,16],[14,24,8]].forEach(p=>{x.fillRect(p[0],p[1],p[2],3);x.fillStyle='#187a66';x.fillRect(p[0],p[1]+3,p[2],1);x.fillStyle='#28c0a0';});
  x.fillStyle='#ffd040';x.fillRect(30,24,5,6);x.fillStyle='#fff';x.fillRect(31,25,1,1);x.fillRect(33,25,1,1);x.fillStyle='#c09010';x.fillRect(30,30,2,1);x.fillRect(33,30,2,1);x.fillStyle='#ff5aa0';[[16,20],[50,31],[8,33]].forEach(c=>{x.fillRect(c[0],c[1]+1,3,1);x.fillRect(c[0]+1,c[1],1,3);});
  x.fillStyle='#fff';x.font='5px monospace';x.fillText('SCORE 00420',2,6);x.fillText('1UP'.replace('1UP','LV 3'),44,46);},{clamp:1});
mk('gameposter',128,128,(x,w,h)=>{const T=(s,px,py,f,c)=>{x.fillStyle=c;x.font=f;x.textAlign='center';x.fillText(s,px,py);};
  x.fillStyle='#0c1030';x.fillRect(0,0,64,64);for(let i=0;i<30;i++){x.fillStyle='#fff';x.fillRect(rnd()*64|0,rnd()*40|0,1,1);}x.fillStyle='#e03020';x.beginPath();x.moveTo(14,44);x.lineTo(40,30);x.lineTo(50,34);x.lineTo(26,48);x.fill();x.fillStyle='#fcbc3c';x.fillRect(8,44,8,3);T('NEBULA',32,14,'bold 11px Impact, Arial Black, sans-serif','#fcbc3c');T('RALLY',32,25,'bold 11px Impact, Arial Black, sans-serif','#fff');T('COMING SOON',32,60,'5px Arial, sans-serif','#9ab');
  x.save();x.translate(64,0);x.fillStyle='#2a0c3a';x.fillRect(0,0,64,64);x.fillStyle='#7ae0f0';x.beginPath();x.moveTo(32,18);x.lineTo(42,34);x.lineTo(32,50);x.lineTo(22,34);x.fill();x.fillStyle='#fff';x.fillRect(30,26,2,8);T('CRYSTAL SAGA III',32,12,'bold 7px Georgia, serif','#f0e0a0');T('2 DISCS',32,60,'5px Arial, sans-serif','#c8b0e0');x.restore();
  x.save();x.translate(0,64);x.fillStyle='#f0c020';x.fillRect(0,0,64,64);x.fillStyle='#808a90';x.beginPath();x.arc(32,36,13,0,7);x.fill();x.beginPath();x.arc(21,24,6,0,7);x.arc(43,24,6,0,7);x.fill();x.fillStyle='#101010';x.fillRect(26,32,3,3);x.fillRect(35,32,3,3);x.fillRect(29,39,6,4);T('TURBO KOALA',32,11,'bold 9px Impact, Arial Black, sans-serif','#c02010');T('IN STORES NOW',32,60,'5px Arial, sans-serif','#402000');x.restore();
  x.save();x.translate(64,64);x.fillStyle='#141414';x.fillRect(0,0,64,64);x.fillStyle='#703010';x.fillRect(22,22,20,28);x.fillStyle='#000';x.fillRect(27,30,10,20);x.fillStyle='#e06010';x.fillRect(30,24,4,4);T('DUNGEON',32,10,'bold 9px Georgia, serif','#c8c0b0');T('OF ASH',32,19,'bold 9px Georgia, serif','#e06010');T('RATED T',32,60,'5px Arial, sans-serif','#888');x.restore();},{clamp:1});
mk('arcadecarpet',64,64,(x,w,h)=>{fill(x,w,h,'#161436');for(let i=0;i<16;i++){const px=rnd()*w,py=rnd()*h,c=['#e83a8a','#28d0d8','#f0d020','#7a4ae0','#30d060'][i%5];x.strokeStyle=c;x.fillStyle=c;x.lineWidth=1.5;const k=i%4;if(k===0){x.beginPath();x.moveTo(px,py);x.lineTo(px+4,py-4);x.lineTo(px+8,py);x.lineTo(px+12,py-4);x.stroke();}else if(k===1){x.beginPath();x.moveTo(px,py);x.lineTo(px+5,py-7);x.lineTo(px+9,py+1);x.closePath();x.stroke();}else if(k===2){x.beginPath();x.arc(px,py,3,0,7);x.stroke();}else x.fillRect(px,py,3,3);}},{s:2.4});
const SG5=i=>{const cx=i%2,cy=i>>1;return[(cx*256+1)/512,(cy*48+1)/512,(cx*256+255)/512,(cy*48+47)/512];};
mk('signs5',512,512,(x,w,h)=>{fill(x,w,h,'#000');const sign=(i,text,bg,fg,ff,fs)=>{x.save();x.translate((i%2)*256,(i>>1)*48);x.beginPath();x.rect(0,0,256,48);x.clip();x.fillStyle=bg;x.fillRect(0,0,256,48);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=fs||28;x.font=`bold ${s}px ${ff||'Arial, Helvetica, sans-serif'}`;const m=x.measureText(text).width;if(m>236){s=s*236/m;x.font=`bold ${s}px ${ff||'Arial, Helvetica, sans-serif'}`;}x.fillText(text,128,25);x.restore();};
  sign(0,'CARTRIDGE CLUB','#12082a','#ff4fa8','Impact, Arial Black, sans-serif',34);sign(1,'SOLE MATES SHOES','#f0ece0','#1c3a6a');sign(2,'FOTO HUT','#f0c020','#c02010','Arial Black, sans-serif');sign(3,'RECORD ROW','#101010','#e8e8e8','Georgia, serif');sign(4,'COAST DRUGS','#f4f4f0','#107040');sign(5,'KITE & KEY TOYS','#2060c0','#f8e040');
  sign(6,'CUT ABOVE HAIR','#3a1c3a','#f0d0e0','Georgia, serif');sign(7,'MAPLE TRAVEL','#f4f4f0','#c02020');sign(8,'SUNDAE SCHOOL','#f8c8d8','#703020','Georgia, serif');sign(9,'THE CARD NOOK','#205040','#f0e8c8','Georgia, serif');sign(10,"WOODMERE'S",'#1a1a1c','#d8c9a0','Georgia, serif',34);sign(11,'FOR LEASE','#e8e2d0','#a02820');
  sign(12,'BUY  -  SELL  -  TRADE','#f8e040','#101010',null,22);sign(13,'USED GAMES 2 FOR $30','#e03020','#fff',null,22);sign(14,'MALL CLOSES AT 9','#20262c','#d8dde2',null,22);sign(15,'TRY IT HERE','#28d0d8','#12082a','Impact, Arial Black, sans-serif',30);},{clamp:1});
const GSR=[24.5,10.2,32,18];
useWorld('lmall');setZ('lmall');
{const CH=4.2,PL={tint:[.86,.82,.76]},D={layer:'d',cell:99};
 // floors, ceilings, the raised court at the corner
 face(1,1,0,0,60,0,10,'tile',{tint:[.8,.7,.6]});face(1,1,0,50,60,10,60,'tile',{tint:[.8,.7,.6]});cols.push([-2,-1,-2,62,0,62]);
 face(1,-1,CH,0,50,0,10,'ceil',PL);face(1,-1,CH,50,60,10,60,'ceil',PL);face(1,-1,7,50,60,0,10,'plaster',PL);face(1,-1,6.98,52,58,2,8,'skylight',{layer:'d',fit:true,e:.5,tint:[.3,.36,.6],cell:99});
 face(0,1,50,0,10,CH,7,'plaster',PL);face(0,-1,60,0,10,CH,7,'plaster',PL);face(2,1,0,50,60,CH,7,'plaster',PL);face(2,-1,10,50,60,CH,7,'plaster',PL);
 for(let x=4;x<50;x+=6){const on=(x/6|0)%3===0;face(1,-1,CH,x,x+1.2,4.4,5.6,'white',{layer:'d',e:on?1.5:.12,tint:[1,.96,.86],cell:99});if(on)light(x+.6,3.6,5,[.55,.5,.42],8.5);}
 for(let z=14;z<60;z+=6){const on=(z/6|0)%3===0;face(1,-1,CH,54.4,55.6,z,z+1.2,'white',{layer:'d',e:on?1.5:.12,tint:[1,.96,.86],cell:99});if(on)light(55,3.6,z+.6,[.55,.5,.42],8.5);}
 light(55,5.6,5,[.2,.26,.44],9);
 // shopfronts
 const NAMES=[1,2,3,4,5,6,7,8,9];let ni=0;
 const bay=(ax,c,dir,a0,a1,kind)=>{const F=(b0,b1,y0,y1,tex,o)=>face(ax,dir,c,b0,b1,y0,y1,tex,o);
   if(kind==='lit'){const g=[[1,.86,.6],[.7,.86,1],[1,.75,.8],[.8,1,.8]][ni%4];F(a0+.25,a1-.25,0,3.2,'shoplit',{fit:true,e:1.02,tint:[.5+g[0]*.4,.5+g[1]*.4,.5+g[2]*.4],cell:8});const m=(a0+a1)/2;if(ax===2)light(m,1.8,c+dir*1.6,[g[0]*.5,g[1]*.5,g[2]*.5],6.5);else light(c+dir*1.6,1.8,m,[g[0]*.5,g[1]*.5,g[2]*.5],6.5);}
   else if(kind==='shutter')F(a0+.25,a1-.25,0,3.2,'shutter',{tint:[.8,.8,.82]});else F(a0+.25,a1-.25,0,3.2,'vacant',{fit:true,cell:99});
   F(a0,a1,3.2,CH,'plaster',PL);const m=(a0+a1)/2;F(m-2.2,m+2.2,3.42,3.98,'signs5',Object.assign({fit:SG5(kind==='vacant'?11:NAMES[ni%9]),e:kind==='lit'?.85:.4},D));if(kind!=='vacant')ni++;
   [a0,a1].forEach(q=>{if(ax===2)box(q-.25,0,Math.min(c,c+dir*.16),q+.25,CH,Math.max(c,c+dir*.16),'plaster',Object.assign({nc:1},PL));else box(Math.min(c,c+dir*.16),0,q-.25,Math.max(c,c+dir*.16),CH,q+.25,'plaster',Object.assign({nc:1},PL));});};
 ['lit','vacant','shutter','lit','vacant','shutter'].forEach((k,i)=>bay(2,0,1,2+i*7.5,9.5+i*7.5,k));
 ['shutter','vacant','lit',null,'vacant','lit'].forEach((k,i)=>{if(k)bay(2,10,-1,2+i*7.5,9.5+i*7.5,k);});
 ['vacant','lit','shutter','vacant','vacant','lit'].forEach((k,i)=>bay(0,50,1,12+i*7.5,19.5+i*7.5,k));
 ['shutter','lit','vacant','shutter','lit','vacant'].forEach((k,i)=>bay(0,60,-1,12+i*7.5,19.5+i*7.5,k));
 [[2,0,1,0,2],[2,0,1,47,60],[2,10,-1,0,2],[2,10,-1,47,50],[0,50,1,10,12],[0,50,1,57,60],[0,60,-1,0,12],[0,60,-1,57,60]].forEach(q=>face(q[0],q[2],q[1],q[3],q[4],0,CH,'plaster',PL));
 cols.push([0,0,-.5,60,5,0],[0,0,10,26.5,5,10.2],[30.5,0,10,50,5,10.2],[49.5,0,10,50,5,60],[60,0,-.5,60.5,5,60]);
 // the doors you came in by (locked now), and the big store at the far end
 face(0,1,0,0,10,0,CH,'plaster',PL);face(0,1,.02,2.5,7.5,0,2.6,'white',{layer:'d',e:1,tint:[.03,.04,.07],cell:99});[3.75,5,6.25].forEach(z=>box(0,0,z-.04,.08,2.6,z+.04,'metal',{nc:1,tint:[.4,.4,.42]}));box(0,2.6,2.4,.1,2.72,7.6,'metal',{nc:1,tint:[.4,.4,.42]});
 face(0,1,.03,3.2,4.6,1.2,1.5,'signs5',Object.assign({fit:SG5(14)},D));cols.push([-.5,0,0,0,5,10]);face(0,1,.03,5.6,5.9,1.5,2.3,'white',{layer:'d',e:1,tint:[1,.75,.4],cell:99});
 face(2,-1,60,50,60,0,CH,'plaster',PL);face(2,-1,59.98,51,59,0,3.3,'shutter',{layer:'d',tint:[.7,.7,.74]});face(2,-1,59.98,52.4,57.6,3.42,4.02,'signs5',Object.assign({fit:SG5(10),e:.4},D));cols.push([50,0,60,60,5,60.5]);
 // the court: planter, benches, a ride nobody is on
 box(53.5,0,3.5,56.5,.5,6.5,'plaster',{tint:[.7,.62,.52]});face(2,1,5,53.6,56.4,.5,2.6,'fern',{fit:true,cell:99});face(0,1,55,3.6,6.4,.5,2.6,'fern',{fit:true,cell:99});
 [[52,1.2],[57,8.2]].forEach(q=>{box(q[0],0,q[1],q[0]+2,.44,q[1]+.6,'wooddark');});
 [[12,4.7],[30,4.7],[42,4.7]].forEach(q=>{box(q[0],0,q[1],q[0]+2,.44,q[1]+.6,'wooddark');box(q[0]+2.6,0,q[1]-.1,q[0]+3.3,.55,q[1]+.7,'plaster',{tint:[.7,.62,.52]});face(2,1,q[1]+.3,q[0]+2.5,q[0]+3.4,.55,1.5,'fern',{fit:true,cell:99});});
 [[54.6,24],[54.6,42]].forEach(q=>{box(q[0],0,q[1],q[0]+.6,.44,q[1]+2,'wooddark');});
 box(57.4,0,13,58.9,.5,14.2,'white',{tint:[.75,.2,.16]});box(57.8,.5,13.3,58.5,1.05,13.9,'white',{nc:1,tint:[.9,.7,.2]});box(58.3,.95,13.45,58.75,1.3,13.75,'white',{nc:1,tint:[.9,.7,.2]});box(57.5,.5,13.1,57.62,1,13.22,'metal',{nc:1});
 box(20,0,4.2,21.6,1.1,5.8,'wooddark');box(19.9,1.1,4.1,21.7,1.9,5.9,'white',{nc:1,tint:[.5,.5,.46]});
 box(46,0,.2,46.5,.8,.7,'metal',{tint:[.4,.4,.42]});box(51,0,30,51.5,.8,30.5,'metal',{tint:[.4,.4,.42]});
 // ---- the game store: the one gate still up, the lights still on
 const X0=GSR[0],X1=GSR[2],Z1=GSR[3],SH=3.2;
 face(2,-1,10,X0,26.5,0,CH,'plaster',PL);face(2,-1,10,30.5,X1,0,CH,'plaster',PL);face(2,-1,10,26.5,30.5,2.7,CH,'plaster',PL);[X0,X1].forEach(q=>box(q-.25,0,9.84,q+.25,CH,10,'plaster',Object.assign({nc:1},PL)));
 face(2,-1,9.99,X0+.4,26.3,.5,2.5,'gamewall',{layer:'d',fit:[0,0,.45,1],e:.9,cell:99});face(2,-1,9.99,30.7,X1-.4,.5,2.5,'gamewall',{layer:'d',fit:[.55,0,1,1],e:.9,cell:99});
 face(2,-1,9.99,26.2,30.8,3.34,4.08,'signs5',{layer:'d',fit:SG5(0),e:1.2,cell:99});light(28.5,3.2,8.6,[.7,.25,.5],6);face(2,-1,9.99,30.9,X1-.5,2.62,2.95,'signs5',{layer:'d',fit:SG5(12),e:.9,cell:99});
 {const FR={nc:1,tint:[.16,.15,.2]};box(26.3,0,9.88,26.5,2.7,10.2,'metal',FR);box(30.5,0,9.88,30.7,2.7,10.2,'metal',FR);box(26.3,2.7,9.88,30.7,3.25,10.2,'metal',FR);}setZ('gamestore');
 face(1,1,0,X0,X1,10.2,Z1,'arcadecarpet',{layer:'d',cell:4});face(1,-1,SH,X0,X1,10.2,Z1,'ceil',{tint:[1,1,1]});[[26.2,12],[30,12],[26.2,15.6],[30,15.6]].forEach(q=>{face(1,-1,SH,q[0],q[0]+1.3,q[1],q[1]+1.3,'white',{layer:'d',e:1.7,tint:[1,.98,.92],cell:99});light(q[0]+.65,2.6,q[1]+.65,[.6,.58,.54],6.5);});
 face(0,1,X0,10.2,Z1,0,SH,'gamewall',{fit:[0,0,1,1],e:.85,cell:6});face(0,-1,X1,10.2,Z1,0,SH,'gamewall',{fit:[1,0,0,1],e:.85,cell:6});face(2,-1,Z1,X0,X1,0,SH,'plaster',{tint:[.9,.3,.5]});
 face(2,1,10.2,X0,26.3,0,SH,'plaster',PL);face(2,1,10.2,30.7,X1,0,SH,'plaster',PL);
 cols.push([X0-.3,0,10.2,X0,5,Z1],[X1,0,10.2,X1+.3,5,Z1],[X0,0,Z1,X1,5,Z1+.3]);
 [[25,0,0,.5,.5],[26.9,.5,0,1,.5],[28.8,0,.5,.5,1],[30.6,.5,.5,1,1]].forEach(q=>{box(q[0],.95,Z1-.05,q[0]+1.2,2.75,Z1,'white',{nc:1,tint:[.1,.1,.12]});face(2,-1,Z1-.05,q[0]+.05,q[0]+1.15,1,2.7,'gameposter',{layer:'d',fit:[q[1],q[2],q[3],q[4]],e:.9,cell:99});});
 // the counter and the glass case
 box(25,0,16.2,28.4,.95,16.9,'wooddark');box(25,.95,16.2,28.4,1.02,16.9,'white',{nc:1,tint:[.2,.2,.24]});face(2,-1,16.2,25.1,28.3,.2,.85,'gamewall',{layer:'d',fit:[0,.5,.6,1],e:.8,cell:99});
 box(25.3,1.02,16.35,25.9,1.4,16.8,'crt',{nc:1,tint:[.5,.5,.5]});box(27.4,1.02,16.4,27.9,1.1,16.75,'white',{nc:1,tint:[.6,.6,.7]});face(2,-1,16.19,26.2,27.6,.52,.84,'signs5',{layer:'d',fit:SG5(13),e:.9,cell:99});
 // two try-it-here stations
 [[X0+.05,12.2,1],[X1-.75,13.8,-1]].forEach((q,i)=>{const x=q[0],z=q[1];box(x,0,z,x+.7,.9,z+1,'wooddark',{tint:[.5,.5,.6]});box(x+.05,.9,z+.12,x+.65,1.5,z+.88,'crt',{nc:1,tint:[.42,.42,.46]});const fx=q[2]>0?x+.65:x+.05;face(0,q[2],fx+q[2]*.004,z+.2,z+.8,.98,1.44,'gamescr',{fit:true,e:1.25,cell:99});
   box(x+(q[2]>0?.72:-.36),0,z+.25,x+(q[2]>0?1.06:-.02),.5,z+.75,'white',{nc:1,tint:i?[.3,.3,.36]:[.66,.66,.7]});rod([x+(q[2]>0?.9:-.2),.52,z+.5],[x+(q[2]>0?1.25:-.55),.62,z+.3],.012,'white',{e:1,tint:[.1,.1,.1]});box(x+(q[2]>0?1.2:-.72),.58,z+.2,x+(q[2]>0?1.4:-.52),.63,z+.42,'white',{nc:1,tint:[.4,.4,.46]});
   face(0,q[2],fx+q[2]*.004,z+.1,z+.9,1.56,1.8,'signs5',{fit:SG5(15),e:1,cell:99});light(x+.35+q[2]*.9,1.3,z+.5,[.25,.4,.75],3.2);});
 // a bargain bin and a rack of guides in the middle of the floor
 box(27.4,0,12,29.4,.7,13.2,'wooddark',{tint:[.8,.7,.3]});face(1,1,.7,27.5,29.3,12.1,13.1,'gamewall',{layer:'d',fit:[.1,.1,.6,.9],e:.85,cell:99});
 box(29.6,0,14.6,30.2,1.5,15.8,'metal',{tint:[.3,.3,.34]});face(0,-1,29.6,14.65,15.75,.2,1.45,'gamewall',{layer:'d',fit:[.5,0,.9,1],e:.85,cell:99});face(0,1,30.2,14.65,15.75,.2,1.45,'gamewall',{layer:'d',fit:[.2,0,.6,1],e:.85,cell:99});
 setZ('lmall');
}
