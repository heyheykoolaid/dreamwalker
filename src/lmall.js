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
// a quarry-tile floor and a slatted wood ceiling: an older two-level mall, built in the sixties
mk('quarry',64,64,(x,w,h)=>{fill(x,w,h,'#5a2e20');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=rnd()*.18;x.fillStyle=`rgb(${150-v*200|0},${78-v*90|0},${54-v*60|0})`;x.fillRect(i*16+1,j*16+1,14,14);}grain(x,w,h,500,.1);},{s:1.6});
mk('slats',64,64,(x,w,h)=>{fill(x,w,h,'#2a1c12');for(let i=0;i<64;i+=8){x.fillStyle='#7a5434';x.fillRect(0,i+1,w,6);x.fillStyle='rgba(255,220,170,.12)';x.fillRect(0,i+1,w,1);}grain(x,w,h,300,.1);},{s:2});
mk('lbrick',64,64,(x,w,h)=>{fill(x,w,h,'#4a3a32');for(let r=0;r<8;r++)for(let c=0;c<4;c++){const v=rnd()*.25;x.fillStyle=`rgb(${128-v*60|0},${70-v*30|0},${52-v*24|0})`;x.fillRect(c*16+(r%2)*8-8+1,r*8+1,14,6);}},{s:1.2});
var GSR=[51,60.2,58.5,68];
const LM_face=face,LM_box=box,LM_light=light,LM_rod=rod;
useWorld('lmall');setZ('lmall');
{const CH=4.2,U=4.6,RH=9.4,PL={tint:[.86,.82,.76]},D={layer:'d',cell:99},Q={s:'plaster',t:'quarry'},SL={tint:[1,1,1]};
 // ground floor and roof; the wells down the middle are open to the skylights
 face(1,1,0,0,60,0,10,'quarry',{tint:[.85,.85,.85]});face(1,1,0,50,60,10,60,'quarry',{tint:[.85,.85,.85]});cols.push([-2,-1,-2,62,0,62],[49,-1,59,61,0,69]);
 face(1,-1,RH,0,60,0,10,'ceil',PL);face(1,-1,RH,50,60,10,60,'ceil',PL);
 // the upper galleries: an outer ring and an inner ring, joined by two landings
 const G=[[0,0,60,2.8],[57.2,2.8,60,60],[0,7.2,52.8,10],[50,10,52.8,60],[37.5,2.8,40,7.2],[52.8,35.5,57.2,38]];
 G.forEach(g=>{box(g[0],CH,g[1],g[2],U,g[3],Q,{tint:[.82,.8,.78]});face(1,-1,CH-.01,g[0],g[2],g[1],g[3],'slats',{layer:'d',cell:4});});
 [[2.8,0,57.2],[7.2,0,52.8]].forEach(q=>{for(let x=q[1]+5;x<q[2]-1;x+=10){box(x-.22,0,q[0]-.22,x+.22,CH,q[0]+.22,'lbrick');box(x-.22,U,q[0]-.22,x+.22,RH,q[0]+.22,'lbrick');}});
 [[52.8,10,60],[57.2,10,60]].forEach(q=>{for(let z=q[1]+5;z<q[2];z+=10){box(q[0]-.22,0,z-.22,q[0]+.22,CH,z+.22,'lbrick');box(q[0]-.22,U,z-.22,q[0]+.22,RH,z+.22,'lbrick');}});
 // parapets with a wooden rail along every edge of the well
 const par=(ax,c,a0,a1)=>{if(a1-a0<.05)return;if(ax===2){box(a0,U,c-.06,a1,U+.95,c+.06,'plaster',{tint:[.75,.68,.6]});box(a0,U+.95,c-.1,a1,U+1.03,c+.1,'wooddark',{nc:1});}else{box(c-.06,U,a0,c+.06,U+.95,a1,'plaster',{tint:[.75,.68,.6]});box(c-.1,U+.95,a0,c+.1,U+1.03,a1,'wooddark',{nc:1});}};
 par(2,2.8,0,37.5);par(2,2.8,40,57.2);par(2,7.2,0,37.5);par(2,7.2,40,52.8);par(0,52.8,7.2,35.5);par(0,52.8,38,60);par(0,57.2,2.8,35.5);par(0,57.2,38,60);
 par(0,37.5,2.8,3.8);par(0,37.5,6.2,7.2);par(0,40,2.8,7.2);par(2,35.5,52.8,57.2);par(2,38,52.8,53.6);par(2,38,55.2,57.2);
 // the stairs up from the long arm, and a stopped escalator in the short one
 for(let k=0;k<16;k++){const x=29.5+k*.5,y=(k+1)*U/16;box(x,0,3.8,x+.5,y,6.2,Q,{tint:[.82,.8,.78]});}
 [3.75,6.25].forEach(z=>{LM_rod([29.5,1,z],[37.5,U+1,z],.03,'wooddark');for(let x=30;x<37.5;x+=1.5)LM_rod([x,(x-29.5)*U/8,z],[x,(x-29.5)*U/8+1,z],.02,'metal');});
 for(let k=0;k<16;k++){const z=46-k*.5,y=(k+1)*U/16;box(53.6,0,z-.5,55.2,y,z,'metal',{tint:[.45,.45,.48]});box(53.6,y-.01,z-.5,55.2,y+.005,z-.44,'white',{nc:1,tint:[.7,.62,.2]});}
 [53.5,55.3].forEach(x=>{poly([[x,0,46.4],[x,1,46.4],[x,U+1,38],[x,U,38]],'metal',{tint:[.32,.32,.35]});poly([[x,0,46.4],[x,U,38],[x,0,38]],'metal',{tint:[.28,.28,.3]});LM_rod([x,1.02,46.4],[x,U+1.02,38],.05,'white',{tint:[.06,.06,.06]});});
 // later, the stair landing gives way: rubble down the steps, tape across the bottom
 DYN='lmcollapse';{const RB={nc:1,tint:[.6,.56,.52]};[[33,1.2,4.1,1],[34.6,2.1,5.2,1.3],[36,3,4.4,.9],[31.4,.3,5.4,.7],[37.2,3.6,5.6,1.1]].forEach(q=>box(q[0],q[1],q[2],q[0]+q[3],q[1]+q[3]*.5,q[2]+q[3]*.8,'plaster',RB));
  poly([[35.2,4.6,3.9],[38.4,4.0,3.9],[38.4,3.1,6.1],[35.2,4.1,6.1]],'quarry',{tint:[.7,.68,.66]});box(37.5,3.4,2.9,40,4.2,7.1,'plaster',{nc:1,tint:[.5,.48,.46]});
  [.9,1.05].forEach(y=>box(29.15,y,3.6,29.2,y+.05,6.4,'white',{nc:1,e:.8,tint:[1,.85,.1]}));[3.6,6.4].forEach(z=>box(29.1,0,z-.04,29.25,1.1,z+.04,'metal',{nc:1,tint:[.9,.5,.1]}));}DYN='';
 var LMC=[29,-999,3.7,29.6,-998,6.3];cols.push(LMC);
 // light: tubes under the galleries, globes hung in the wells, the skylights dark with night
 [[0,57,1.4,'x'],[0,52,8.6,'x'],[10,58,51.4,'z'],[3,58,58.6,'z']].forEach(q=>{for(let a=q[0]+3;a<q[1];a+=6){const on=((a/6)|0)%2===0;if(q[3]==='x'){face(1,-1,CH-.02,a,a+1.2,q[2]-.3,q[2]+.3,'white',{layer:'d',e:on?1.5:.12,tint:[1,.94,.8],cell:99});if(on)LM_light(a+.6,3.6,q[2],[.5,.44,.34],7.5);}
   else{face(1,-1,CH-.02,q[2]-.3,q[2]+.3,a,a+1.2,'white',{layer:'d',e:on?1.5:.12,tint:[1,.94,.8],cell:99});if(on)LM_light(q[2],3.6,a+.6,[.5,.44,.34],7.5);}}});
 [[8,5],[20,5],[32,5],[46,5],[55,5],[55,18],[55,28],[55,44],[55,54]].forEach((q,i)=>{const on=i%3!==1;LM_rod([q[0],RH,q[1]],[q[0],6.3,q[1]],.015,'metal');box(q[0]-.32,5.65,q[1]-.32,q[0]+.32,6.3,q[1]+.32,'white',{nc:1,e:on?1.4:.15,tint:[1,.92,.74]});if(on)LM_light(q[0],5.6,q[1],[.5,.43,.32],11);});
 [[2,50,2.9,7.1],[52.9,57.1,9,58]].forEach(q=>{for(let a=q[0];a<q[1]-4;a+=8){if(q[2]===2.9)face(1,-1,RH-.02,a+.5,a+4.5,q[2]+.4,q[3]-.4,'skylight',{layer:'d',fit:true,e:.45,tint:[.3,.36,.6],cell:99});else face(1,-1,RH-.02,q[0]+.4,q[1]-.4,a+.5,a+4.5,'skylight',{layer:'d',fit:true,e:.45,tint:[.3,.36,.6],cell:99});}});
 face(1,-1,RH-.02,52,58,2,8,'skylight',{layer:'d',fit:true,e:.5,tint:[.3,.36,.6],cell:99});LM_light(55,8,5,[.18,.24,.42],12);
 // shopfronts, both levels
 const NAMES=[1,2,3,4,5,6,7,8,9];let ni=0;
 const bay=(ax,c,dir,a0,a1,kind,Y0,TOP)=>{Y0=Y0||0;TOP=TOP||CH;const F=(b0,b1,y0,y1,tex,o)=>face(ax,dir,c,b0,b1,Y0+y0,Y0+y1,tex,o);
   if(kind==='lit'){const g=[[1,.86,.6],[.7,.86,1],[1,.75,.8],[.8,1,.8]][ni%4];F(a0+.25,a1-.25,0,3.2,'shoplit',{fit:true,e:1.02,tint:[.5+g[0]*.4,.5+g[1]*.4,.5+g[2]*.4],cell:8});const m=(a0+a1)/2;if(ax===2)LM_light(m,Y0+1.8,c+dir*1.6,[g[0]*.5,g[1]*.5,g[2]*.5],6.5);else LM_light(c+dir*1.6,Y0+1.8,m,[g[0]*.5,g[1]*.5,g[2]*.5],6.5);}
   else if(kind==='shutter')F(a0+.25,a1-.25,0,3.2,'shutter',{tint:[.8,.8,.82]});else F(a0+.25,a1-.25,0,3.2,'vacant',{fit:true,cell:99});
   face(ax,dir,c,a0,a1,Y0+3.2,TOP,'plaster',PL);const m=(a0+a1)/2;F(m-2.2,m+2.2,3.42,3.98,'signs5',Object.assign({fit:SG5(kind==='vacant'?11:NAMES[ni%9]),e:kind==='lit'?.85:.4},D));if(kind!=='vacant')ni++;
   [a0,a1].forEach(q=>{if(ax===2)box(q-.25,Y0,Math.min(c,c+dir*.16),q+.25,TOP,Math.max(c,c+dir*.16),'lbrick',{nc:1});else box(Math.min(c,c+dir*.16),Y0,q-.25,Math.max(c,c+dir*.16),TOP,q+.25,'lbrick',{nc:1});});};
 ['lit','vacant','shutter','lit','vacant','shutter'].forEach((k,i)=>bay(2,0,1,2+i*7.5,9.5+i*7.5,k));
 ['shutter','vacant','lit','shutter','vacant','lit'].forEach((k,i)=>bay(2,10,-1,2+i*7.5,9.5+i*7.5,k));
 ['vacant','lit','shutter','vacant','vacant','lit'].forEach((k,i)=>bay(0,50,1,12+i*7.5,19.5+i*7.5,k));
 ['shutter','lit','vacant','shutter','lit','vacant'].forEach((k,i)=>bay(0,60,-1,12+i*7.5,19.5+i*7.5,k));
 ['vacant','shutter','vacant','lit','vacant','vacant','shutter'].forEach((k,i)=>bay(2,0,1,2+i*7.5,9.5+i*7.5,k,U,RH));
 ['vacant','shutter','vacant','vacant','lit','shutter'].forEach((k,i)=>bay(2,10,-1,2+i*7.5,9.5+i*7.5,k,U,RH));
 ['shutter','vacant','vacant','lit','vacant','shutter'].forEach((k,i)=>bay(0,50,1,12+i*7.5,19.5+i*7.5,k,U,RH));
 ['vacant','vacant','lit','vacant','shutter','vacant','vacant'].forEach((k,i)=>bay(0,60,-1,2+i*7.5+.5,9.5+i*7.5+.5,k,U,RH));
 [[2,0,1,0,2],[2,0,1,47,60],[2,10,-1,0,2],[2,10,-1,47,50],[0,50,1,10,12],[0,50,1,57,60],[0,60,-1,0,12],[0,60,-1,57,60]].forEach(q=>face(q[0],q[2],q[1],q[3],q[4],0,CH,'plaster',PL));
 [[2,0,1,0,2],[2,0,1,54.5,60],[2,10,-1,0,2],[2,10,-1,47,50],[0,50,1,10,12],[0,50,1,57,60],[0,60,-1,0,2.5],[0,60,-1,55,60]].forEach(q=>face(q[0],q[2],q[1],q[3],q[4],CH,RH,'plaster',PL));
 cols.push([0,0,-.5,60,10,0],[0,0,10,50,10,10.2],[49.5,0,10,50,10,60],[60,0,-.5,60.5,10,60]);
 // the doors you came in by (locked now)
 face(0,1,0,0,10,0,RH,'plaster',PL);face(0,1,.02,2.5,7.5,0,2.6,'white',{layer:'d',e:1,tint:[.03,.04,.07],cell:99});[3.75,5,6.25].forEach(z=>box(0,0,z-.04,.08,2.6,z+.04,'metal',{nc:1,tint:[.4,.4,.42]}));box(0,2.6,2.4,.1,2.72,7.6,'metal',{nc:1,tint:[.4,.4,.42]});
 face(0,1,.03,3.2,4.6,1.2,1.5,'signs5',Object.assign({fit:SG5(14)},D));cols.push([-.5,0,0,0,10,10]);face(0,1,.03,5.6,5.9,1.5,2.3,'white',{layer:'d',e:1,tint:[1,.75,.4],cell:99});
 // the far end: the game store below, the old department store shuttered above it
 face(2,-1,60,50,51,0,CH,'plaster',PL);face(2,-1,60,58.5,60,0,CH,'plaster',PL);face(2,-1,60,50,60,CH,RH,'plaster',PL);face(2,-1,59.98,50.3,59.7,U,U+3.2,'shutter',{layer:'d',tint:[.6,.6,.64]});face(2,-1,59.97,52.4,57.6,U+3.42,U+4.02,'signs5',Object.assign({fit:SG5(10),e:.4},D));
 cols.push([50,0,60,53,10,60.5],[57,0,60,60,10,60.5],[53,2.7,60,57,10,60.5]);
 // the court: planter, benches, a ride nobody is on
 box(53.5,0,3.5,56.5,.5,6.5,'lbrick');face(2,1,5,53.6,56.4,.5,2.6,'fern',{fit:true,cell:99});face(0,1,55,3.6,6.4,.5,2.6,'fern',{fit:true,cell:99});
 [[52,1.2],[57,8.2]].forEach(q=>{box(q[0],0,q[1],q[0]+2,.44,q[1]+.6,'wooddark');});
 [[12,4.7],[24,4.7],[44,4.7]].forEach(q=>{box(q[0],0,q[1],q[0]+2,.44,q[1]+.6,'wooddark');box(q[0]+2.6,0,q[1]-.1,q[0]+3.3,.55,q[1]+.7,'lbrick');face(2,1,q[1]+.3,q[0]+2.5,q[0]+3.4,.55,1.5,'fern',{fit:true,cell:99});});
 [[54.6,24],[54.6,52]].forEach(q=>{box(q[0],0,q[1],q[0]+.6,.44,q[1]+2,'wooddark');});
 box(57.4,0,13,58.9,.5,14.2,'white',{tint:[.75,.2,.16]});box(57.8,.5,13.3,58.5,1.05,13.9,'white',{nc:1,tint:[.9,.7,.2]});box(58.3,.95,13.45,58.75,1.3,13.75,'white',{nc:1,tint:[.9,.7,.2]});box(57.5,.5,13.1,57.62,1,13.22,'metal',{nc:1});
 box(18,0,4.2,19.6,1.1,5.8,'wooddark');box(17.9,1.1,4.1,19.7,1.9,5.9,'white',{nc:1,tint:[.5,.5,.46]});
 box(46,0,.2,46.5,.8,.7,'metal',{tint:[.4,.4,.42]});box(51,0,30,51.5,.8,30.5,'metal',{tint:[.4,.4,.42]});
 // upstairs: a few benches, a dead planter, a payphone
 [[14,.9],[30,9.1],[58.6,30]].forEach(q=>box(q[0]-.9,U,q[1]-.3,q[0]+.9,U+.44,q[1]+.3,'wooddark'));box(22,U,8.3,24,U+.6,9.6,'lbrick');face(2,1,8.95,22.1,23.9,U+.6,U+1.5,'fern',{fit:true,cell:99,tint:[.6,.5,.3]});
 box(51.2,U+1,22,51.4,U+1.8,22.5,'metal',{nc:1,tint:[.25,.27,.3]});
}
// ---- the game store, at the far end of the short arm, the one gate still up, the lights still on
{const OX=26.5,OZ=50;
 const face=(ax,dir,c,a0,a1,y0,y1,t,o)=>LM_face(ax,dir,ax===2?c+OZ:ax===0?c+OX:c,a0+(ax===0?OZ:OX),a1+(ax===0?OZ:OX),ax===1?y0+OZ:y0,ax===1?y1+OZ:y1,t,o);
 const box=(x0,y0,z0,x1,y1,z1,t,o)=>LM_box(x0+OX,y0,z0+OZ,x1+OX,y1,z1+OZ,t,o),light=(x,y,z,c,r)=>LM_light(x+OX,y,z+OZ,c,r),rod=(p,q,r,t,o)=>LM_rod([p[0]+OX,p[1],p[2]+OZ],[q[0]+OX,q[1],q[2]+OZ],r,t,o);
 const cpush=(...a)=>a.forEach(c=>cols.push([c[0]+OX,c[1],c[2]+OZ,c[3]+OX,c[4],c[5]+OZ]));const CH=4.2,PL={tint:[.86,.82,.76]};
 // ---- the game store: the one gate still up, the lights still on
 const X0=24.5,X1=32,Z1=18,SH=3.2;
 face(2,-1,10,X0,26.5,0,CH,'plaster',PL);face(2,-1,10,30.5,X1,0,CH,'plaster',PL);face(2,-1,10,26.5,30.5,2.7,CH,'plaster',PL);[X0,X1].forEach(q=>box(q-.25,0,9.84,q+.25,CH,10,'plaster',Object.assign({nc:1},PL)));
 face(2,-1,9.99,X0+.4,26.3,.5,2.5,'gamewall',{layer:'d',fit:[0,0,.45,1],e:.9,cell:99});face(2,-1,9.99,30.7,X1-.4,.5,2.5,'gamewall',{layer:'d',fit:[.55,0,1,1],e:.9,cell:99});
 face(2,-1,9.99,26.2,30.8,3.34,4.08,'signs5',{layer:'d',fit:SG5(0),e:1.2,cell:99});light(28.5,3.2,8.6,[.7,.25,.5],6);face(2,-1,9.99,30.9,X1-.5,2.62,2.95,'signs5',{layer:'d',fit:SG5(12),e:.9,cell:99});
 {const FR={nc:1,tint:[.16,.15,.2]};box(26.3,0,9.88,26.5,2.7,10.2,'metal',FR);box(30.5,0,9.88,30.7,2.7,10.2,'metal',FR);box(26.3,2.7,9.88,30.7,3.25,10.2,'metal',FR);}setZ('gamestore');
 face(1,1,0,X0,X1,10.2,Z1,'arcadecarpet',{layer:'d',cell:4});face(1,-1,SH,X0,X1,10.2,Z1,'ceil',{tint:[1,1,1]});[[26.2,12],[30,12],[26.2,15.6],[30,15.6]].forEach(q=>{face(1,-1,SH,q[0],q[0]+1.3,q[1],q[1]+1.3,'white',{layer:'d',e:1.7,tint:[1,.98,.92],cell:99});light(q[0]+.65,2.6,q[1]+.65,[.6,.58,.54],6.5);});
 face(0,1,X0,10.2,Z1,0,SH,'gamewall',{fit:[0,0,1,1],e:.85,cell:6});face(0,-1,X1,10.2,Z1,0,SH,'gamewall',{fit:[1,0,0,1],e:.85,cell:6});face(2,-1,Z1,X0,X1,0,SH,'plaster',{tint:[.9,.3,.5]});
 face(2,1,10.2,X0,26.3,0,SH,'plaster',PL);face(2,1,10.2,30.7,X1,0,SH,'plaster',PL);
 cpush([X0-.3,0,10.2,X0,5,Z1],[X1,0,10.2,X1+.3,5,Z1],[X0,0,Z1,X1,5,Z1+.3]);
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
