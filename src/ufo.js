/* ================================================================ ALIENS.EXE · the room you wake up in */
ZN.ufo={amb:[.15,.18,.2]};
mk('ufowall',64,64,(x,w,h)=>{fill(x,w,h,'#3a434b');grain(x,w,h,500,.08);x.fillStyle='#262d33';x.fillRect(0,0,w,2);x.fillRect(0,31,w,2);x.fillRect(0,0,2,h);x.fillRect(31,0,2,h);
  x.fillStyle='#55606a';x.fillRect(2,2,w,1);x.fillRect(2,33,w,1);x.fillStyle='#1c2227';[[6,6],[26,6],[6,26],[26,26],[38,38],[58,38],[38,58],[58,58]].forEach(p=>x.fillRect(p[0],p[1],2,2));},{s:2});
mk('ufofloor',64,64,(x,w,h)=>{fill(x,w,h,'#2a3036');grain(x,w,h,600,.1);x.strokeStyle='#1a1f23';x.lineWidth=2;for(let i=0;i<=64;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke();}
  x.fillStyle='#3d464e';for(let i=0;i<64;i+=16)for(let j=0;j<64;j+=16)x.fillRect(i+2,j+2,12,1);},{s:2.4});
mk('earth',256,256,(x,w,h)=>{x.clearRect(0,0,w,h);const c=128,r=104;
  let g=x.createRadialGradient(c,c,r-6,c,c,r+22);g.addColorStop(0,'rgba(120,180,255,.9)');g.addColorStop(.35,'rgba(70,130,255,.35)');g.addColorStop(1,'rgba(40,80,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.save();x.beginPath();x.arc(c,c,r,0,7);x.clip();g=x.createRadialGradient(c-40,c-30,10,c,c,r);g.addColorStop(0,'#2f74c8');g.addColorStop(1,'#0c2c66');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const px=40+rnd()*176,py=50+rnd()*156,s=8+rnd()*26;x.fillStyle=['#3d7a3a','#6b7a3c','#8a7448','#2f6635'][rnd()*4|0];x.beginPath();for(let k=0;k<9;k++){const a=k/9*6.28,rr=s*(.6+rnd()*.6);k?x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr*.7):x.moveTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr*.7);}x.fill();}
  x.fillStyle='rgba(240,245,255,.9)';x.fillRect(0,22,w,18);x.fillRect(0,218,w,18);
  for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.25+rnd()*.5})`;const py=30+rnd()*196;x.fillRect(rnd()*w|0,py|0,20+rnd()*60|0,2+rnd()*3|0);}
  g=x.createLinearGradient(c-30,0,c+r,0);g.addColorStop(0,'rgba(0,0,10,0)');g.addColorStop(1,'rgba(0,0,10,.85)');x.fillStyle=g;x.fillRect(0,0,w,h);x.restore();},{clamp:1});
mk('stars',128,128,(x,w,h)=>{fill(x,w,h,'#010104');for(let i=0;i<160;i++){const v=150+rnd()*105|0;x.fillStyle=`rgb(${v},${v},${Math.min(255,v+30)})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,1);}},{s:1});
mk('hud',256,160,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(120,255,190,.85)';x.fillStyle='rgba(120,255,190,.85)';x.lineWidth=2;
  [[8,8,1,1],[248,8,-1,1],[8,152,1,-1],[248,152,-1,-1]].forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]+q[3]*20);x.lineTo(q[0],q[1]);x.lineTo(q[0]+q[2]*20,q[1]);x.stroke();});
  x.lineWidth=1;x.beginPath();x.arc(128,80,26,0,7);x.stroke();x.beginPath();x.moveTo(128,46);x.lineTo(128,58);x.moveTo(128,102);x.lineTo(128,114);x.moveTo(94,80);x.lineTo(106,80);x.moveTo(150,80);x.lineTo(162,80);x.stroke();
  for(let i=0;i<21;i++){x.fillRect(40+i*8.8,140,1,i%5?4:8);}x.font='8px monospace';x.fillText('ALT 0412',14,30);x.fillText('VEL 7.66',14,42);x.fillText('△ ◇ ○',200,30);x.fillText('TGT  01',200,42);},{clamp:1});
mk('uhand',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);const g=x.createRadialGradient(32,40,2,32,38,30);g.addColorStop(0,'rgba(140,255,230,.55)');g.addColorStop(1,'rgba(40,200,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='rgba(170,255,240,1)';x.beginPath();x.ellipse(32,44,10,12,0,0,7);x.fill();
  [[-9,-.5,22],[-3,-.15,27],[4,.12,26],[10,.45,20]].forEach(f=>{x.save();x.translate(32+f[0],36);x.rotate(f[1]);x.fillRect(-1.6,-f[2],3.2,f[2]);x.beginPath();x.arc(0,-f[2],2.6,0,7);x.fill();x.restore();});},{clamp:1});
mk('ucon',64,32,(x,w,h)=>{fill(x,w,h,'#1b2228');for(let i=0;i<22;i++){x.fillStyle=['#2ff0c0','#f0b030','#e04040','#4080ff','#9ff'][rnd()*5|0];x.globalAlpha=.25+rnd()*.35;x.fillRect(rnd()*60|0,rnd()*29|0,2+(rnd()*4|0),2);}x.globalAlpha=1;x.fillStyle='#2a343c';x.fillRect(24,6,16,20);},{s:1});
mk('ufire',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<90;i++){const px=rnd()*w,py=rnd()*h,l=10+rnd()*40;const g=x.createLinearGradient(px,py,px+l*.3,py-l);g.addColorStop(0,`rgba(255,${120+rnd()*120|0},40,${.4+rnd()*.5})`);g.addColorStop(1,'rgba(255,60,10,0)');x.strokeStyle=g;x.lineWidth=1+rnd()*3;x.beginPath();x.moveTo(px,py);x.lineTo(px+l*.3,py-l);x.stroke();}},{s:1});
mk('alien',64,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#000';x.strokeStyle='#000';x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=4;x.lineCap='round';
  x.beginPath();x.moveTo(32,3);x.bezierCurveTo(52,3,52,26,40,36);x.quadraticCurveTo(32,44,24,36);x.bezierCurveTo(12,26,12,3,32,3);x.fill();
  x.fillRect(29.5,38,5,9);x.beginPath();x.moveTo(20,47);x.quadraticCurveTo(32,44,44,47);x.lineTo(40,66);x.quadraticCurveTo(38,80,36,84);x.lineTo(28,84);x.quadraticCurveTo(26,80,24,66);x.closePath();x.fill();
  x.lineWidth=3;[[21,49,13,70,12,98],[43,49,51,70,52,98]].forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]);x.quadraticCurveTo(q[2],q[3],q[4],q[5]);x.stroke();});
  x.lineWidth=1.4;[[12,98,9,104],[12,98,12,106],[12,98,15,104],[52,98,49,104],[52,98,52,106],[52,98,55,104]].forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke();});
  x.lineWidth=3.6;[[29,82,26,126],[35,82,38,126]].forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]);x.quadraticCurveTo(q[0]+(q[2]-q[0])*.3,104,q[2],q[3]);x.stroke();});},{clamp:1});

useWorld('ufo');setZ('ufo');
{const R=6,H=4,N=12,ang=k=>(-105+30*k)*Math.PI/180,V=(a,y)=>[Math.cos(a)*R,y,Math.sin(a)*R];
 cols.push([-8,-1,-8,8,0,8],[-8,H,-8,8,H+1,8]);
 for(let k=0;k<N;k++){const a0=ang(k),a1=ang(k+1),am=(a0+a1)/2,n=[-Math.cos(am),0,-Math.sin(am)];
   poly([[0,0,0],V(a0,0),V(a1,0)],'ufofloor',{n:[0,1,0]});poly([[0,H,0],V(a0,H),V(a1,H)],'ufowall',{n:[0,-1,0],tint:[.7,.72,.75]});
   if(k)poly([V(a0,0),V(a1,0),V(a1,H),V(a0,H)],'ufowall',{n,uvs:[[0,0],[1.55,0],[1.55,-2],[0,-2]]});
   for(let i=0;i<=6;i++){const p=V(a0+(a1-a0)*i/6,0),cx=p[0]-n[0]*.45,cz=p[2]-n[2]*.45;if(k)cols.push([cx-.35,0,cz-.35,cx+.35,H,cz+.35]);}
   // a ring of small cold lights where wall meets ceiling
   const m=V(am,H-.25);box(m[0]*.97-.12,H-.3,m[2]*.97-.12,m[0]*.97+.12,H-.22,m[2]*.97+.12,'white',{nc:1,e:1.6,tint:[.5,.9,1]});}
 // the front wall, and its window onto space
 wall(2,-5.95,-5.796,-1.56,1.56,0,H,'ufowall',[{a0:-1.35,a1:1.35,y0:1.25,y1:3.3}]);
 box(-1.45,1.15,-5.9,1.45,1.25,-5.6,'ufowall',{nc:1,tint:[.6,.6,.62]});box(-1.45,3.3,-5.9,1.45,3.4,-5.7,'ufowall',{nc:1,tint:[.6,.6,.62]});
 face(2,1,-5.84,-1.35,1.35,1.25,3.3,'hud',{fit:true,layer:'add',e:.9,nofog:1,cell:99});
 face(2,1,-70,-90,90,-60,70,'stars',{e:1,nofog:1,cell:30});
 DYN='uearth';face(2,1,-34,-9,9,2.3-9,2.3+9,'earth',{fit:true,layer:'a',e:1.1,nofog:1,cell:99});DYN='';
 DYN='ufire';face(2,1,-6.25,-1.6,1.6,1.1,3.5,'ufire',{fit:true,layer:'add',e:1.6,nofog:1,cell:99});face(2,1,-6.4,-1.6,1.6,1.1,3.5,'ufire',{fit:[1,0,0,1],layer:'add',e:1.2,nofog:1,cell:99});DYN='';
 // the operating table, the lights over it, the tray beside it
 box(-.3,0,-.3,.3,.72,.3,'ufowall');box(-.48,.72,-1.15,.48,.9,1.15,'white',{tint:[.78,.82,.84]});box(-.4,.9,.75,.4,.96,1.05,'white',{nc:1,tint:[.7,.74,.76]});
 [[0,0],[-.7,-.5],[.7,-.5]].forEach((q,i)=>{const x=q[0],z=q[1],y=3.05+i*.08;rod([x,H,z],[x,y+.12,z],.03,'white',{tint:[.4,.42,.45]});box(x-.32,y,z-.32,x+.32,y+.14,z+.32,'ufowall',{nc:1,tint:[.6,.62,.65]});
   face(1,-1,y-.005,x-.26,x+.26,z-.26,z+.26,'dot',{fit:true,layer:'add',e:1.6,tint:[1,1,1.05],cell:99});face(1,-1,y-.01,x-.6,x+.6,z-.6,z+.6,'dot',{fit:true,layer:'add',e:.35,tint:[.9,.95,1],cell:99});});
 light(0,2.9,0,[1.5,1.5,1.6],7.5);light(0,2.2,-4.4,[.25,.6,.6],5);light(-3.6,3,2.6,[.2,.28,.32],6);light(3.6,3,2.6,[.2,.28,.32],6);
 box(1.2,0,-.05,1.3,.95,.05,'ufowall');box(1.0,.95,-.25,1.6,1,.45,'white',{tint:[.7,.74,.78]});box(1.1,1,.25,1.35,1.02,.3,'white',{nc:1,e:1.2,tint:[.8,.85,.9]});box(1.42,1,-.15,1.5,1.03,.1,'white',{nc:1,e:1.2,tint:[.8,.85,.9]});
 // the console, under the window, and the hand print on it
 box(-2,0,-5.6,2,1,-4.4,'ufowall',{tint:[.75,.78,.8]});face(1,1,1.002,-1.95,1.95,-5.55,-4.45,'ucon',{layer:'d',e:.7});
 face(1,1,1.01,-.22,.22,-4.98,-4.5,'uhand',{fit:[0,1,1,0],layer:'add',e:1.3,cell:99});face(1,1,1.012,-.5,.5,-5.2,-4.3,'dot',{fit:true,layer:'add',e:.3,tint:[.3,1,.9],cell:99});
}
// the one that comes down the hall: a shadow against the light
useWorld('sub');DYN='alien';{const o={fit:true,layer:'a',e:1,tint:[.01,.01,.015],nofog:1,cell:99};face(2,1,0,-.45,.45,0,1.75,'alien',o);face(0,1,0,-.45,.45,0,1.75,'alien',o);}DYN='';
DYN='abeam';{const F=SBH.FB;face(0,1,-9.25,10.2,12.6,F,F+2.4,'dot',{fit:true,layer:'add',e:30,tint:[.85,.95,1.1],nofog:1,cell:99});face(0,1,-9.1,9.6,13.2,F-.4,F+2.8,'dot',{fit:true,layer:'add',e:14,tint:[.7,.85,1.1],nofog:1,cell:99});
 face(1,1,F+.012,-5.9,-4.4,12.8,15.6,'dot',{fit:true,layer:'add',e:9,tint:[.7,.85,1.1],cell:99});face(1,1,F+.012,-9.2,-3.3,10.3,12.5,'dot',{fit:true,layer:'add',e:8,tint:[.7,.85,1.1],cell:99});}DYN='';
