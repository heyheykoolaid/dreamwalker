/* ================================================================ shared helpers for the later dreams */
function rod(p0,p1,r,tex,o={}){const d=[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],dl=Math.hypot(d[0],d[1],d[2])||1;let u=[d[2],0,-d[0]],ul=Math.hypot(u[0],u[2]);if(ul<1e-4){u=[1,0,0];ul=1;}u=[u[0]/ul*r,0,u[2]/ul*r];
  const v=[(d[1]*u[2]-d[2]*u[1])/dl,(d[2]*u[0]-d[0]*u[2])/dl,(d[0]*u[1]-d[1]*u[0])/dl],c=(p,a,b)=>[p[0]+u[0]*a+v[0]*b,p[1]+u[1]*a+v[1]*b,p[2]+u[2]*a+v[2]*b],L=dl/(o.s||1.2);
  [[-1,-1,1,-1,0,-1],[1,-1,1,1,1,0],[1,1,-1,1,0,1],[-1,1,-1,-1,-1,0]].forEach(q=>{const n=[u[0]*q[4]+v[0]*q[5],u[1]*q[4]+v[1]*q[5],u[2]*q[4]+v[2]*q[5]],nl=Math.hypot(n[0],n[1],n[2])||1;
    poly([c(p0,q[0],q[1]),c(p0,q[2],q[3]),c(p1,q[2],q[3]),c(p1,q[0],q[1])],tex,Object.assign({n:[n[0]/nl,n[1]/nl,n[2]/nl],uvs:[[0,0],[.3,0],[.3,L],[0,L]]},o));});}
function ringWall(cx,cz,r0,y0,r1,y1,n,tex,o={}){for(let k=0;k<n;k++){const a0=k/n*6.28318,a1=(k+1)/n*6.28318,am=(a0+a1)/2,P=(a,r,y)=>[cx+Math.cos(a)*r,y,cz+Math.sin(a)*r],sl=(r0-r1)/Math.max(.01,y1-y0),nl=Math.hypot(1,sl),us=o.us||3;
  poly([P(a0,r0,y0),P(a1,r0,y0),P(a1,r1,y1),P(a0,r1,y1)],tex,Object.assign({n:[Math.cos(am)/nl,sl/nl,Math.sin(am)/nl],uvs:[[k*us/n*4,-y0/us],[(k+1)*us/n*4,-y0/us],[(k+1)*us/n*4,-y1/us],[k*us/n*4,-y1/us]]},o));}}
const SG2=i=>{const cx=i%2,cy=i>>1;return[(cx*256+1)/512,(cy*48+1)/512,(cx*256+255)/512,(cy*48+47)/512];};
mk('signs2',512,512,(x,w,h)=>{fill(x,w,h,'#000');const sign=(i,text,bg,fg,ff,fs)=>{x.save();x.translate((i%2)*256,(i>>1)*48);x.beginPath();x.rect(0,0,256,48);x.clip();x.fillStyle=bg;x.fillRect(0,0,256,48);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=fs||30;x.font=`bold ${s}px ${ff||'Arial, Helvetica, sans-serif'}`;const m=x.measureText(text).width;if(m>236){s=s*236/m;x.font=`bold ${s}px ${ff||'Arial, Helvetica, sans-serif'}`;}x.fillText(text,128,25);x.restore();};
  sign(0,'MEGAMART','#1e4fa0','#f2f2ea');sign(1,'FURNITURE BARN','#8a2a1e','#f0e6c8','Georgia, serif');sign(2,'TIRE & LUBE','#e0b020','#1a1a1a');sign(3,'HARBOUR OUTFITTERS','#1f5a3c','#efe9d4','Georgia, serif');
  sign(4,'PANCAKE HOUSE','#d9cfb0','#7a1c16','Georgia, serif',32);sign(5,'CLOSED','#e6e1d2','#a5281f',null,34);sign(6,'NOT IN SERVICE','#0a0a08','#ffb020',null,26);sign(7,'DARTMOUTH TERMINAL','#20262c','#d8dde2');
  x.save();x.translate(0,192);x.fillStyle='#07090a';x.fillRect(0,0,512,96);x.fillStyle='#ffb020';x.font='bold 13px monospace';x.textAlign='left';['1   DOWNTOWN ........ --:--','10  MIC MAC ......... --:--','52  FERRY ........... --:--','60  HARBOUR ROAD .... NOW'].forEach((s,i)=>x.fillText(s,10,18+i*20));x.restore();},{clamp:1});

/* ================================================================ DREAM 07 · the terminal and the road by the water */
ZN.terminal={amb:[.5,.52,.5]};ZN.dart={amb:[.36,.32,.38],sun:[.34,.2,.1]};
mk('road',64,64,(x,w,h)=>{fill(x,w,h,'#2e2e31');grain(x,w,h,900,.14);x.fillStyle='#b9b08a';x.fillRect(0,31,34,2);x.fillStyle='#8f8f8a';x.fillRect(0,2,w,1);x.fillRect(0,61,w,1);},{s:10});
mk('lot',64,64,(x,w,h)=>{fill(x,w,h,'#333336');grain(x,w,h,900,.14);x.fillStyle='#8f8f8a';for(let i=0;i<w;i+=16)x.fillRect(i,6,1,22);for(let i=0;i<w;i+=16)x.fillRect(i,36,1,22);},{s:11});
mk('dusk',16,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a38');g.addColorStop(.45,'#3c2f52');g.addColorStop(.72,'#8c4a4a');g.addColorStop(.88,'#d98a4a');g.addColorStop(1,'#e8b070');x.fillStyle=g;x.fillRect(0,0,w,h);},{clamp:1});
mk('duskN',256,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a38');g.addColorStop(.45,'#3c2f52');g.addColorStop(.72,'#8c4a4a');g.addColorStop(.88,'#d98a4a');g.addColorStop(1,'#e8b070');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#2a2238';x.fillRect(0,58,w,6);for(let i=0;i<60;i++){const bw=3+(rnd()*5|0),bh=2+(rnd()*rnd()*14|0),px=rnd()*w|0;x.fillRect(px,58-bh,bw,bh);for(let k=0;k<bh/2;k++)if(rnd()<.5){x.fillStyle='#f0c868';x.fillRect(px+1+(rnd()*(bw-1)|0),58-bh+1+k*2,1,1);x.fillStyle='#2a2238';}}
  x.strokeStyle='#2a2238';x.fillRect(150,40,2,18);x.fillRect(200,40,2,18);x.fillRect(120,56,110,1);x.beginPath();x.moveTo(120,56);x.quadraticCurveTo(138,54,151,41);x.quadraticCurveTo(176,62,201,41);x.quadraticCurveTo(214,54,230,56);x.stroke();},{clamp:1});
mk('bigbox',64,64,(x,w,h)=>{fill(x,w,h,'#9c9a90');for(let i=0;i<w;i+=8){x.fillStyle='rgba(0,0,0,.1)';x.fillRect(i,0,1,h);x.fillStyle='rgba(255,255,255,.06)';x.fillRect(i+1,0,1,h);}grain(x,w,h,400,.08);},{s:4});
mk('redsiding',64,64,(x,w,h)=>{fill(x,w,h,'#8e221c');for(let y=0;y<h;y+=6){x.fillStyle='#5e1410';x.fillRect(0,y,w,1);x.fillStyle='#a8322a';x.fillRect(0,y+1,w,1);}grain(x,w,h,500,.14);for(let i=0;i<10;i++){x.fillStyle='rgba(40,20,16,.25)';x.fillRect(rnd()*w|0,rnd()*h|0,2+rnd()*5|0,6+rnd()*14|0);}},{s:1.5});
mk('vicwin',32,64,(x,w,h)=>{fill(x,w,h,'#e0d8c2');x.fillStyle='#0d0f14';x.fillRect(4,6,24,52);x.fillStyle='#e0d8c2';x.fillRect(15,6,2,52);x.fillRect(4,30,24,2);x.fillStyle='#b9b09a';x.fillRect(0,0,w,3);x.fillRect(0,60,w,4);x.fillStyle='rgba(120,130,160,.18)';x.fillRect(5,7,9,22);},{clamp:1});
mk('busside',128,32,(x,w,h)=>{fill(x,w,h,'#d8d6cc');x.fillStyle='#1c3f7a';x.fillRect(0,20,w,4);x.fillStyle='#10141a';for(let i=6;i<w-8;i+=16)x.fillRect(i,5,13,11);x.fillStyle='#22262c';x.fillRect(0,28,w,4);x.fillStyle='#111';[18,98].forEach(px=>{x.beginPath();x.arc(px,29,5,0,7);x.fill();});},{clamp:1});
useWorld('dart');
// lights, then the ground
setZ('terminal');for(let x=-14;x<=14;x+=7)[-4.5,4.5].forEach(z=>light(x,5.6,z,[.5,.52,.5],9));
setZ('dart');const LAMPX=[];for(let x=30;x<=330;x+=30)LAMPX.push(x);LAMPX.forEach(x=>{light(x,7.4,28.5,[.95,.6,.24],15);light(x+15,7.4,41.5,[.95,.6,.24],15);});
light(236,4,13,[.5,.34,.16],9);light(298,3,46,[.25,.14,.1],9);
face(1,1,0,-70,390,-90,140,'grass',{cell:14,tint:[.5,.52,.5]});
const DEC=(x0,x1,z0,z1,tex,o)=>face(1,1,0,x0,x1,z0,z1,tex,Object.assign({layer:'d',cell:10},o||{}));
DEC(-70,390,30,40,'road');DEC(-70,390,27.5,30,'concrete');DEC(-70,390,40,42.5,'concrete');DEC(-24,24,9,27.5,'concrete',{tint:[.9,.9,.9]});
DEC(197,390,-90,15,'water',{tint:[.55,.5,.62],cell:16});
[[-200,1],[260,-1]].forEach(q=>face(2,q[1],q[0],-340,640,-6,170,q[1]>0?'duskN':'dusk',{fit:q[1]>0?[0,0,3,1]:true,e:1,nofog:1,cell:99}));[[-340,1],[640,-1]].forEach(q=>face(0,q[1],q[0],-200,260,-6,170,'dusk',{fit:true,e:1,nofog:1,cell:99}));
face(1,-1,170,-340,640,-200,260,'white',{e:1,nofog:1,tint:[.078,.1,.22],cell:99});
cols.push([-80,-.5,-100,400,0,150]);
const dartOK=(x,z)=>x>-150&&x<346&&z>-34&&z<114&&!(x>197&&z<16.5&&Math.hypot(x-236,z-6)>9.5&&!(x>233&&x<239&&z>5));
// the terminal
setZ('terminal');
{const TX0=-18,TX1=18,TZ0=-9,TZ1=9,TH_=6.4;face(1,1,0,TX0,TX1,TZ0,TZ1+.25,'tile',{layer:'d',cell:3});box(TX0-.4,TH_,TZ0-.4,TX1+.4,TH_+.5,TZ1+3.5,'ceil',{nc:1});
 box(TX0-.4,0,TZ0-.4,TX1+.4,TH_,TZ0,'plaster');box(TX0-.4,0,TZ0,TX0,TH_,TZ1,'plaster');box(TX1,0,TZ0,TX1+.4,TH_,TZ1,'plaster');
 [[TX0,-1.6],[1.6,TX1]].forEach(q=>{box(q[0],0,TZ1,q[1],.5,TZ1+.25,'metal');box(q[0],4.6,TZ1,q[1],TH_,TZ1+.25,'metal',{nc:1});cols.push([q[0],0,TZ1,q[1],TH_,TZ1+.25]);face(2,1,TZ1+.12,q[0],q[1],.5,4.6,'glass',{layer:'a',e:1,tint:[1.4,1.2,1.2]});for(let x=q[0];x<=q[1]+.01;x+=(q[1]-q[0])/5)box(x-.05,.5,TZ1,x+.05,4.6,TZ1+.25,'metal',{nc:1});});
 box(-1.6,3,TZ1,1.6,TH_,TZ1+.25,'metal',{nc:1});face(2,-1,TZ1-.01,-1.4,1.4,3.2,3.75,'signs2',{fit:SG2(7),layer:'d',e:1});
 for(let x=-14;x<=14;x+=7)[-4.5,4.5].forEach(z=>face(1,-1,TH_-.01,x-1.4,x+1.4,z-.3,z+.3,'white',{layer:'d',e:1.7,tint:[.95,1,.95]}));
 face(2,1,TZ0+.01,-5,5,3.4,5.3,'signs2',{fit:[0,192/512,1,288/512],layer:'d',e:1.15});
 [-13,-8.5,8.5,13].forEach(x=>{face(2,1,TZ0+.01,x-1.6,x+1.6,.9,2.6,'shutter',{layer:'d',tint:[.7,.7,.72]});box(x-1.7,0,TZ0,x+1.7,.9,TZ0+.5,'metal');});
 [-12,-4,4,12].forEach(x=>[-3,2.5].forEach(z=>{box(x-2.2,.42,z-.25,x+2.2,.5,z+.25,'metal',{nc:1,tint:[.6,.65,.75]});box(x-2.2,.5,z-.25,x+2.2,.95,z-.17,'metal',{nc:1,tint:[.6,.65,.75]});box(x-2,0,z-.2,x-1.9,.42,z+.2,'metal',{nc:1});box(x+1.9,0,z-.2,x+2,.42,z+.2,'metal',{nc:1});cols.push([x-2.2,0,z-.25,x+2.2,.95,z+.25]);}));
 [-9,0,9].forEach(x=>box(x-.3,0,5.6,x+.3,TH_,6.2,'plaster',{tint:[.8,.8,.82]}));box(15.5,0,-8.9,17,2,-8,'metal',{tint:[.35,.4,.5]});
 // bays and two buses that aren't going anywhere
 setZ('dart');[-16,0,16].forEach(x=>box(x-.2,0,12,x+.2,TH_,12.4,'metal'));box(TX0-.4,TH_,TZ1+3.5,TX1+.4,TH_+.3,TZ1+6,'metal',{nc:1,tint:[.5,.5,.52]});
 [[-15.5,-3.5],[5,17]].forEach((q,i)=>{const z0=16,z1=18.6;box(q[0],.4,z0,q[1],3.3,z1,'white',{tint:[.75,.75,.72]});face(2,1,z1+.004,q[0],q[1],.4,3.3,'busside',{fit:true,layer:'d'});face(2,-1,z0-.004,q[0],q[1],.4,3.3,'busside',{fit:true,layer:'d'});
   face(0,i?1:-1,i?q[1]+.004:q[0]-.004,z0+.3,z1-.3,2.6,3.1,'signs2',{fit:SG2(6),layer:'d',e:1.2});cols.push([q[0],0,z0,q[1],3.3,z1]);});}
// lamp posts along the road
LAMPX.forEach(x=>[[x,28.5,1],[x+15,41.5,-1]].forEach(q=>{box(q[0]-.09,0,q[1]-.09,q[0]+.09,7.8,q[1]+.09,'metal',{tint:[.45,.45,.48]});box(q[0]-.1,7.6,q[1]-.1+(q[2]>0?0:-1.6)+.0,q[0]+.1,7.8,q[1]+.1+(q[2]>0?1.6:0),'metal',{nc:1,tint:[.45,.45,.48]});
  box(q[0]-.25,7.45,q[1]+q[2]*1.2-.25,q[0]+.25,7.6,q[1]+q[2]*1.2+.25,'white',{nc:1,e:1.7,tint:[1,.74,.36]});}));
// box stores and their empty lots
[[40,96,-34,10,0,1],[112,172,-40,8,3,1],[26,84,62,104,1,-1],[104,168,60,104,2,-1]].forEach(s=>{const front=s[5]>0?s[3]:s[2],d=s[5];box(s[0],0,s[2],s[1],9,s[3],'bigbox',{cell:6});box(s[0]-.2,7.4,front-(d>0?0:.25),s[1]+.2,9.2,front+(d>0?.25:0),'white',{nc:1,tint:[.3,.32,.36]});
  const mx=(s[0]+s[1])/2;face(2,d,front+d*.26,mx-9,mx+9,7.5,9.1,'signs2',{fit:SG2(s[4]),layer:'d',e:1.15,cell:99});face(2,d,front+d*.01,mx-5,mx+5,0,3.2,'entrance',{fit:[0,0,3,1],layer:'d',e:.5,cell:99});
  DEC(s[0],s[1],d>0?s[3]:42.5,d>0?27.5:s[2],'lot');});
// the spire by the water
{const TXc=236,TZc=6;for(let i=0;i<26;i++){const a=rnd()*6.28318,r=7+rnd()*4,s=.5+rnd()*1.2,x=TXc+Math.cos(a)*r,z=TZc+Math.sin(a)*r;box(x-s,-.3,z-s,x+s,s*.9,z+s,'boulder',{nc:1,tint:[.6,.56,.6]});}
 for(let i=0;i<20;i++){const x=198+i*9+rnd()*4,s=.6+rnd()*1.1;if(Math.abs(x-236)<6)continue;box(x-s,-.3,15.4-s,x+s,s*.8,15.4+s,'boulder',{nc:1,tint:[.6,.56,.6]});}
 DEC(234,238,6,27.5,'gravel',{tint:[.7,.65,.65]});const ST={tint:[.78,.7,.72],us:3};
 ringWall(TXc,TZc,5.4,0,4.9,3,12,'cabinstone',ST);ringWall(TXc,TZc,4.6,3,3.7,31,12,'cabinstone',ST);ringWall(TXc,TZc,3.7,31,4.6,32.6,12,'cabinstone',ST);ringWall(TXc,TZc,4.6,32.6,4.6,35,12,'cabinstone',ST);ringWall(TXc,TZc,4.9,3,4.6,3,12,'cabinstone',ST);
 ringWall(TXc,TZc,5.2,35,0,48,12,'shingle',{tint:[.5,.42,.6],us:2});rod([TXc,48,TZc],[TXc,51,TZc],.06,'white',{e:1,tint:[.2,.2,.24]});
 cols.push([TXc-4.2,0,TZc-4.2,TXc+4.2,40,TZc+4.2]);
 {const ZB=TZc+4.8,ZD=TZc+5.45,ZF=TZc+5.95,R=.9,SP=2.2,AT=SP+R,uv=p=>[p[0]/1.5,-p[1]/1.5];
  [-1,1].forEach(s=>box(TXc+(s<0?-1.4:R),0,ZB,TXc+(s<0?-R:1.4),AT,ZF,'cabinstone',ST));box(TXc-1.5,AT,ZB,TXc+1.5,AT+.45,ZF+.06,'cabinstone',Object.assign({nc:1},ST));
  box(TXc-R,0,ZB,TXc+R,SP,ZD,'mahog',{s:.9,tint:[.6,.5,.45]});
  for(let k=0;k<8;k++){const a0=k*Math.PI/8,a1=(k+1)*Math.PI/8,p0=[TXc+Math.cos(a0)*R,SP+Math.sin(a0)*R],p1=[TXc+Math.cos(a1)*R,SP+Math.sin(a1)*R],c=[TXc,SP];
   poly([[p0[0],p0[1],ZF],[p1[0],p1[1],ZF],[p1[0],AT,ZF],[p0[0],AT,ZF]],'cabinstone',{n:[0,0,1],tint:ST.tint,uvs:[uv(p0),uv(p1),uv([p1[0],AT]),uv([p0[0],AT])]});
   poly([[p0[0],p0[1],ZF],[p1[0],p1[1],ZF],[p1[0],p1[1],ZD],[p0[0],p0[1],ZD]],'cabinstone',{n:[-Math.cos((a0+a1)/2),-Math.sin((a0+a1)/2),.3],tint:[.5,.45,.47],uvs:[[0,0],[.25,0],[.25,.35],[0,.35]]});
   poly([[c[0],c[1],ZD],[p0[0],p0[1],ZD],[p1[0],p1[1],ZD]],'mahog',{n:[0,0,1],tint:[.6,.5,.45],uvs:[uv(c),uv(p0),uv(p1)]});}
  box(TXc+.5,1,ZD,TXc+.58,1.12,ZD+.06,'white',{nc:1,tint:[.5,.4,.2]});light(TXc,2.4,ZF+1.2,[.4,.28,.16],4.5);}
 // pines along the shore either side of the tower path
 for(let i=0;i<46;i++){const x=203+rnd()*86,z=17.6+rnd()*8.6;if(Math.abs(x-236)<3.4)continue;const s=.3+rnd()*.16;tree(x,0,z,7+rnd()*7,[s*.95,s,s*1.05]);cols.push([x-.2,0,z-.2,x+.2,3,z+.2]);}
 for(let i=0;i<10;i++){const a=rnd()*6.28318,r=6.6+rnd()*2.4,x=TXc+Math.cos(a)*r,z=TZc+Math.sin(a)*r;if(Math.abs(x-TXc)<3&&z>TZc)continue;const s=.28+rnd()*.14;tree(x,0,z,5+rnd()*5,[s*.95,s,s*1.05]);}
 // and thick around the pancake house and the white house
 for(let i=0;i<120;i++){const x=266+rnd()*76,z=44.5+rnd()*66;if(x>286.5&&x<309.5&&z<65.5)continue;const s=.3+rnd()*.18;tree(x,0,z,8+rnd()*9,[s*.95,s,s*1.05]);cols.push([x-.2,0,z-.2,x+.2,3,z+.2]);}
 for(let i=0;i<22;i++){const x=303+rnd()*38,z=17.6+rnd()*8.6;const s=.3+rnd()*.16;tree(x,0,z,7+rnd()*7,[s*.95,s,s*1.05]);cols.push([x-.2,0,z-.2,x+.2,3,z+.2]);}

 [[7,1.1],[13,2.6],[19,4.2],[25,5.6]].forEach(q=>{const x=TXc+Math.cos(q[1])*4.4,z=TZc+Math.sin(q[1])*4.4;box(x-.35,q[0],z-.35,x+.35,q[0]+1.3,z+.35,'white',{nc:1,e:.5,tint:[.12,.1,.14]});});
 {const x=TXc+Math.cos(1.57)*4.75,z=TZc+Math.sin(1.57)*4.75;box(x-.5,33,z-.3,x+.5,34.6,z+.3,'white',{nc:1,e:1.6,tint:[1,.78,.4]});}}
// the red house that used to serve pancakes
{const X0=290,X1=306,Z0=48,Z1=62,H=9.6,RD={tint:[1,.95,.95]};box(X0,0,Z0,X1,H,Z1,'redsiding',RD);
 [[Z0-.9,1],[Z1+.9,-1]].forEach(q=>poly([[X0-.8,H,q[0]],[X1+.8,H,q[0]],[X1+.8,H+5.2,(Z0+Z1)/2],[X0-.8,H+5.2,(Z0+Z1)/2]],'shingle',{n:[0,.7,-q[1]*.7],tint:[.5,.45,.5],uvs:[[0,3],[9,3],[9,0],[0,0]]}));
 [X0,X1].forEach(x=>poly([[x,H,Z0],[x,H,Z1],[x,H+5.2,(Z0+Z1)/2]],'redsiding',{n:[x===X0?-1:1,0,0],uvs:[[Z0/1.5,-H/1.5],[Z1/1.5,-H/1.5],[(Z0+Z1)/3,-(H+5.2)/1.5]]}));
 box(295.5,H,Z0-1.2,300.5,H+2.4,Z0+3,'redsiding',{nc:1});[[295.5,1],[300.5,-1]].forEach(q=>poly([[q[0]-q[1]*.4,H+2.4,Z0-1.5],[q[0]-q[1]*.4,H+2.4,Z0+4],[298,H+5,Z0+4],[298,H+5,Z0-1.5]],'shingle',{n:[-q[1]*.7,.7,0],tint:[.5,.45,.5],uvs:[[0,1.5],[3,1.5],[3,0],[0,0]]}));
 poly([[295.5,H+2.4,Z0-1.2],[300.5,H+2.4,Z0-1.2],[298,H+5,Z0-1.2]],'redsiding',{n:[0,0,-1],uvs:[[0,0],[3.3,0],[1.65,-1.7]]});
 ringWall(X0,Z0,2.4,0,2.4,12.4,8,'redsiding',{us:1.5,tint:RD.tint});ringWall(X0,Z0,2.8,12.4,0,17,8,'shingle',{tint:[.5,.45,.5],us:2});cols.push([X0-2.4,0,Z0-2.4,X0+2.4,12,Z0+2.4]);
 box(X0+2.2,2.9,Z0-3,X1+.4,3.15,Z0,'shingle',{nc:1,s:1,tint:[.5,.45,.5]});for(let x=X0+2.6;x<=X1+.2;x+=2.6)box(x-.1,0,Z0-2.9,x+.1,2.9,Z0-2.7,'white',{tint:[.85,.82,.72]});box(X0+2.2,0,Z0-3,X1+.4,.3,Z0,'wood');
 for(let f=0;f<3;f++)for(let i=0;i<5;i++){const x=X0+3.2+i*2.5,y=.9+f*3.1;if(f===0&&i===2){box(x-.6,.3,Z0-.08,x+.6,2.6,Z0,'mahog',{nc:1,s:.9});face(2,-1,Z0-.09,x-.42,x+.42,1.45,1.75,'signs2',{fit:SG2(5),layer:'d',tint:[1.2,1.2,1.2]});continue;}face(2,-1,Z0-.005,x-.5,x+.5,y,y+2.1,'vicwin',{fit:true,layer:'d'});}
 for(let f=0;f<3;f++)for(let i=0;i<4;i++){const z=Z0+2.4+i*3.1,y=.9+f*3.1;face(0,-1,X0-.005,z-.5,z+.5,y,y+2.1,'vicwin',{fit:true,layer:'d'});face(0,1,X1+.005,z-.5,z+.5,y,y+2.1,'vicwin',{fit:true,layer:'d'});}
 box(X0+4.9,3.15,Z0-3.12,X1-1.9,4.55,Z0-3,'white',{nc:1,tint:[.3,.25,.22]});face(2,-1,Z0-3.12,X0+5,X1-2,3.2,4.5,'signs2',{fit:SG2(4),layer:'d',tint:[.9,.85,.8],cell:99});
 box(X1-3,H+2,Z1-4,X1-1.8,H+7.2,Z1-2.8,'concrete',{nc:1,tint:[1,.7,.62]});[X0,X1].forEach(x=>[Z0,Z1].forEach(z=>box(x-.12,0,z-.12,x+.12,H,z+.12,'white',{nc:1,tint:[.85,.82,.72]})));DEC(296,300,42.5,45,'concrete');}
// across the road from the pancake house: a small white house with a porch, and the bedroom upstairs
ZN.whouse={amb:[.3,.27,.29]};
mk('peelwhite',64,64,(x,w,h)=>{fill(x,w,h,'#d2cec2');grain(x,w,h,300,.06);for(let i=0;i<16;i++){const px=rnd()*w,py=rnd()*h;x.fillStyle=rnd()<.5?'#9a9486':'#b9b3a4';x.beginPath();x.moveTo(px,py);for(let k=0;k<5;k++)x.lineTo(px+rnd()*12-4,py+rnd()*12-3);x.fill();x.strokeStyle='rgba(60,55,45,.35)';x.stroke();}},{s:2.2});
mk('drawers',64,64,(x,w,h)=>{fill(x,w,h,'#4b331d');for(let r=0;r<8;r++)for(let c=0;c<4;c++){const px=c*16+1,py=r*8+1;x.fillStyle=(r+c)%2?'#6a4a2a':'#624325';x.fillRect(px,py,14,6);x.fillStyle='#2c1c0e';x.fillRect(px,py+6,14,1);x.fillStyle='#b89a55';x.fillRect(px+5,py+2,4,2);x.fillStyle='#e6dfc8';x.fillRect(px+4,py+4,6,1);}},{s:1.3});
mk('drawings',128,128,(x,w,h)=>{[[0,0],[64,0],[0,64],[64,64]].forEach((o,i)=>{x.save();x.translate(o[0],o[1]);x.fillStyle=['#e4dfcc','#dcd6c2','#e8e3d2','#d8d2bd'][i];x.fillRect(0,0,64,64);x.strokeStyle='rgba(40,40,52,.75)';x.lineWidth=1;x.beginPath();
  if(i===0){x.moveTo(14,50);x.lineTo(14,28);x.lineTo(32,14);x.lineTo(50,28);x.lineTo(50,50);x.closePath();x.rect(27,36,9,14);x.rect(18,32,6,6);x.moveTo(6,50);x.lineTo(58,50);}
  else if(i===1){x.moveTo(26,54);x.lineTo(28,20);x.lineTo(36,20);x.lineTo(38,54);x.moveTo(24,20);x.lineTo(32,6);x.lineTo(40,20);x.closePath();x.rect(30,28,4,6);x.moveTo(8,54);x.quadraticCurveTo(32,50,58,56);}
  else if(i===2){x.moveTo(10,40);x.lineTo(54,40);x.lineTo(46,50);x.lineTo(16,50);x.closePath();x.moveTo(32,40);x.lineTo(32,12);x.lineTo(48,34);x.lineTo(32,34);for(let k=0;k<4;k++){x.moveTo(6+k*14,56);x.quadraticCurveTo(12+k*14,53,18+k*14,56);}}
  else{for(let k=0;k<5;k++){const px=10+k*11;x.moveTo(px,52);x.lineTo(px,30+k%2*6);x.moveTo(px-5,40);x.lineTo(px,26+k%2*6);x.lineTo(px+5,40);}x.moveTo(4,52);x.lineTo(60,52);x.moveTo(40,14);x.arc(46,14,6,3.14,9.4);}
  x.stroke();x.fillStyle='rgba(120,110,90,.18)';x.fillRect(0,0,64,2);x.fillRect(0,0,2,64);x.restore();});},{clamp:1});
{const HX0=294,HX1=301,HZ0=18,HZ1=25,F1=.12,F2=2.8,EV=4.4,RG=6,ZM=(HZ0+HZ1)/2,PW={tint:[.95,.93,.92]},SH=[HX0+.2,19.8,HX0+1.25,24],DR=[[0,0,.5,.5],[.5,0,1,.5],[0,.5,.5,1],[.5,.5,1,1]];
 setZ('whouse');light(HX1-.6,3.7,ZM,[.62,.36,.2],4.6);light(299.6,1.6,HZ1-.7,[.5,.3,.18],4.2);light(HX0+.8,3.6,ZM,[.3,.2,.16],3.6);light(297.4,1.4,HZ1-.5,[.4,.26,.16],3.5);
 const band=(y0,y1,S,N,Wd,E)=>{wall(2,HZ1-.2,HZ1,HX0,HX1,y0,y1,'peelwhite',S,PW);wall(2,HZ0,HZ0+.2,HX0,HX1,y0,y1,'peelwhite',N,PW);wall(0,HX0,HX0+.2,HZ0+.2,HZ1-.2,y0,y1,'peelwhite',Wd,PW);wall(0,HX1-.2,HX1,HZ0+.2,HZ1-.2,y0,y1,'peelwhite',E,PW);};
 band(F1,F2,[{a0:297,a1:297.9,y0:F1,y1:2.2},{a0:299,a1:300.3,y0:1,y1:2}],[{a0:296.5,a1:298,y0:1,y1:2}],[],[{a0:20.5,a1:22,y0:1,y1:2}]);
 band(F2,EV,[],[],[{a0:20.6,a1:22.2,y0:3.3,y1:4.2}],[{a0:20.6,a1:22.4,y0:3.2,y1:4.25}]);
 [[297,297.9,HZ1-.1,2,F1],[299,300.3,HZ1-.1,2,1],[296.5,298,HZ0+.1,2,1]].forEach(q=>{if(q[4]>.5)face(2,1,q[2],q[0],q[1],1,2,'glass',{layer:'a',e:1,tint:[1.5,1.1,.9]});});[[HX1-.1,20.5,22,1,2],[HX1-.1,20.6,22.4,3.2,4.25],[HX0+.1,20.6,22.2,3.3,4.2]].forEach(q=>face(0,1,q[0],q[1],q[2],q[3],q[4],'glass',{layer:'a',e:1,tint:[1.5,1.1,.9]}));
 box(HX0,-.1,HZ0,HX1,F1,HZ1,{s:'concrete',t:'wood'},{tint:[.62,.6,.56],nc:1});cols.push([HX0,-.1,HZ0,HX1,F1,HZ1]);
 plane(1,F2,HX0+.2,HX1-.2,HZ0+.2,HZ1-.2,'wood',{tint:[.62,.6,.56]},[SH]);plane(-1,F2-.2,HX0+.2,HX1-.2,HZ0+.2,HZ1-.2,'peelwhite',PW,[SH]);slabCol(F2-.2,F2,HX0+.2,HX1-.2,HZ0+.2,HZ1-.2,SH);
 for(let i=0;i<14;i++){const z1=24-.3*i,top=F1+(F2-F1)*(i+1)/14;box(SH[0],F1,z1-.3,SH[2],top,z1,'wood',{tint:[.6,.56,.5]});}
 box(SH[2],F2,SH[1],SH[2]+.07,F2+.85,SH[3],'wooddark');box(SH[0],F2,SH[3],SH[2]+.07,F2+.85,SH[3]+.07,'wooddark');
 [[HZ0-.35,1],[HZ1+.35,-1]].forEach(q=>{poly([[HX0-.35,EV-.12,q[0]],[HX1+.35,EV-.12,q[0]],[HX1+.35,RG,ZM],[HX0-.35,RG,ZM]],'peelwhite',{n:[0,-.8,q[1]*.6],tint:[.9,.88,.86],uvs:[[0,0],[3.4,0],[3.4,1.9],[0,1.9]]});
   setZ('dart');poly([[HX0-.4,EV-.1,q[0]-q[1]*.05],[HX1+.4,EV-.1,q[0]-q[1]*.05],[HX1+.4,RG+.06,ZM],[HX0-.4,RG+.06,ZM]],'shingle',{n:[0,.8,-q[1]*.6],tint:[.5,.46,.5],uvs:[[0,2.5],[5,2.5],[5,0],[0,0]]});setZ('whouse');});
 [HX0,HX1].forEach(x=>{poly([[x+(x===HX0?.2:-.2),EV,HZ0],[x+(x===HX0?.2:-.2),EV,HZ1],[x+(x===HX0?.2:-.2),RG,ZM]],'peelwhite',{n:[x===HX0?1:-1,0,0],tint:PW.tint,uvs:[[HZ0/2.2,-EV/2.2],[HZ1/2.2,-EV/2.2],[ZM/2.2,-RG/2.2]]});});
 // outside skin: white boards, a porch
 setZ('dart');const WS={tint:[1,.96,.94],cell:3};face(2,1,HZ1+.004,HX0,297,F1,EV,'siding',WS);face(2,1,HZ1+.004,297.9,299,F1,EV,'siding',WS);face(2,1,HZ1+.004,300.3,HX1,F1,EV,'siding',WS);face(2,1,HZ1+.004,297,297.9,2.2,EV,'siding',WS);face(2,1,HZ1+.004,299,300.3,2,EV,'siding',WS);face(2,1,HZ1+.004,299,300.3,F1,1,'siding',WS);
 face(2,-1,HZ0-.004,HX0,296.5,F1,EV,'siding',WS);face(2,-1,HZ0-.004,298,HX1,F1,EV,'siding',WS);face(2,-1,HZ0-.004,296.5,298,2,EV,'siding',WS);face(2,-1,HZ0-.004,296.5,298,F1,1,'siding',WS);
 face(0,-1,HX0-.004,HZ0,HZ1,F1,3.3,'siding',WS);face(0,-1,HX0-.004,HZ0,20.6,3.3,EV,'siding',WS);face(0,-1,HX0-.004,22.2,HZ1,3.3,EV,'siding',WS);face(0,-1,HX0-.004,20.6,22.2,4.2,EV,'siding',WS);
 face(0,1,HX1+.004,HZ0,20.5,F1,EV,'siding',WS);face(0,1,HX1+.004,22.4,HZ1,F1,EV,'siding',WS);face(0,1,HX1+.004,20.5,22.4,F1,1,'siding',WS);face(0,1,HX1+.004,20.5,22.4,2,3.2,'siding',WS);face(0,1,HX1+.004,20.5,22.4,4.25,EV,'siding',WS);
 [[HX0-.004,-1],[HX1+.004,1]].forEach(q=>poly([[q[0],EV,HZ0],[q[0],EV,HZ1],[q[0],RG,ZM]],'siding',{n:[q[1],0,0],tint:WS.tint,uvs:[[HZ0/1.6,-EV/1.6],[HZ1/1.6,-EV/1.6],[ZM/1.6,-RG/1.6]]}));
 box(HX0,-.1,HZ1,HX1,F1,HZ1+1.7,'wood',{tint:[.75,.72,.68]});box(HX0-.2,2.5,HZ1,HX1+.2,2.62,HZ1+1.9,'shingle',{nc:1,s:1,tint:[.5,.46,.5]});[HX0+.1,296.4,298.5,HX1-.1].forEach(x=>box(x-.07,F1,HZ1+1.5,x+.07,2.5,HZ1+1.64,'white',{tint:[.85,.82,.78]}));
 DEC(297,298,HZ1+1.7,27.5,'concrete');
 // downstairs: almost nothing
 setZ('whouse');box(299.3,F1,19,300.4,F1+.74,19.8,'wood',{tint:[.7,.66,.6]});box(298.5,F1,19.1,298.95,F1+.45,19.55,'wood',{tint:[.7,.66,.6]});
 // the bedroom: big bed, the cabinet of many drawers, drawings all over the floor
 box(HX1-2.5,F2,HZ0+.3,HX1-.3,F2+.42,HZ0+2.3,'wood',{tint:[.7,.62,.52]});box(HX1-2.48,F2+.42,HZ0+.32,HX1-.32,F2+.62,HZ0+2.28,'white',{nc:1,tint:[.8,.78,.74]});box(HX1-2.4,F2+.62,HZ0+.9,HX1-.4,F2+.7,HZ0+2.25,'quilt',{nc:1,tint:[.7,.62,.6]});box(HX1-1.9,F2+.62,HZ0+.36,HX1-.9,F2+.74,HZ0+.82,'white',{nc:1,tint:[.86,.84,.8]});box(HX1-2.5,F2,HZ0+.22,HX1-.3,F2+1.05,HZ0+.3,'wood',{nc:1,tint:[.7,.62,.52]});
 box(HX0+1.5,F2,HZ1-.78,HX0+4.4,F2+1.42,HZ1-.22,'drawers');box(HX0+1.46,F2+1.42,HZ1-.82,HX0+4.44,F2+1.47,HZ1-.2,'wooddark',{nc:1});box(HX0+2,F2+1.47,HZ1-.7,HX0+2.5,F2+1.52,HZ1-.36,'white',{nc:1,tint:[.84,.8,.7]});
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(rnd()<.25)continue;const x=HX0+1.5+i*.92+rnd()*.3,z=HZ0+2.6+j*.62+rnd()*.14,ww=rnd()<.5;if(x>HX1-.7||z>HZ1-1.3)continue;face(1,1,F2,x,x+(ww?.4:.3),z,z+(ww?.3:.4),'drawings',{fit:DR[rnd()*4|0],layer:'d',tint:[.95,.9,.86]});}
 [[HX0+2.2,HZ1-.56],[HX0+3.4,HZ1-.6]].forEach(q=>face(1,1,F2+1.47,q[0]+.6,q[0]+.9,q[1],q[1]+.34,'drawings',{fit:DR[rnd()*4|0],layer:'d'}));
}
