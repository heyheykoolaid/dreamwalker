/* ---------------------------------------------------------------- the mall */
// three levels, a long concourse and a tall centre court, December, after closing.
// the old back door to the bank stays where it always was: third level, south wall, x 50..51.4
ZONE='mall';AMB=[.13,.145,.15];
var motesM=[],WDC=[0,0,0,0,0,0];
((_C,_L,_box,_face,_poly,_rod,_rail)=>{
// the whole mall is laid out in its own frame and shifted into place: up one floor and along, so its second-floor
// back door lands on the old corridor (world x 50..51.4, y 10) that climbs to the bank
const DX=48,DY=5,G={box:_box,face:_face,poly:_poly,rod:_rod,rail:_rail};
const cols={push:(...a)=>_C.push(...a.map(q=>[q[0]+DX,q[1]+DY,q[2],q[3]+DX,q[4]+DY,q[5]])),some:f=>_C.some(f)};
const light=(x,y,z,c,r,zn)=>_L(x+DX,y+DY,z,c,r,zn);
const box=(x0,y0,z0,x1,y1,z1,...r)=>G.box(x0+DX,y0+DY,z0,x1+DX,y1+DY,z1,...r);
const face=(ax,dir,c,a0,a1,b0,b1,...r)=>ax===0?G.face(0,dir,c+DX,a0,a1,b0+DY,b1+DY,...r):ax===1?G.face(1,dir,c+DY,a0+DX,a1+DX,b0,b1,...r):G.face(2,dir,c,a0+DX,a1+DX,b0+DY,b1+DY,...r);
const T3=p=>[p[0]+DX,p[1]+DY,p[2]];
const poly=(pts,...r)=>G.poly(pts.map(T3),...r);
const rod=(p0,p1,...r)=>G.rod(T3(p0),T3(p1),...r);
const rail=(ax,c,a0,a1,y,gaps=[])=>ax===2?G.rail(2,c,a0+DX,a1+DX,y+DY,gaps.map(g=>[g[0]+DX,g[1]+DX])):G.rail(0,c+DX,a0,a1,y+DY,gaps);
const XW=-16,XE=80,CX=32,CZ=3;
// ---- textures
mk('mtile',64,64,(x,w,h)=>{fill(x,w,h,'#b9b6aa');x.fillStyle='#aeab9f';x.fillRect(0,0,32,32);x.fillRect(32,32,32,32);grain(x,w,h,500,.14);
  x.fillStyle='rgba(60,60,55,.5)';x.fillRect(0,0,w,1);x.fillRect(0,0,1,h);x.fillRect(0,32,w,1);x.fillRect(32,0,1,h);
  x.fillStyle='rgba(255,255,250,.10)';for(let i=0;i<64;i++)x.fillRect(i,(i*.55+6)|0,1,3);},{s:2.4});
mk('xneedle',64,64,(x,w,h)=>{fill(x,w,h,'#1f3d27');for(let i=0;i<700;i++){const a=rnd()*w,b=rnd()*h;x.fillStyle=rnd()<.5?'#2c5434':(rnd()<.5?'#14281a':'#3d6b44');x.fillRect(a|0,b|0,1,2+(rnd()*3|0));}
  for(let y=0;y<h;y+=8){x.fillStyle='rgba(8,20,10,.45)';x.fillRect(0,y,w,1);}},{s:1.3});
mk('xsnow',64,64,(x,w,h)=>{fill(x,w,h,'#dfe4ea');grain(x,w,h,400,.10);for(let i=0;i<60;i++){x.fillStyle='rgba(150,165,190,.35)';x.fillRect(rnd()*w|0,rnd()*h|0,2,1);}},{s:1.5});
mk('xcarpet',32,32,(x,w,h)=>{fill(x,w,h,'#8e1c1c');grain(x,w,h,160,.14);x.fillStyle='#c79a3a';x.fillRect(0,0,3,h);x.fillRect(w-3,0,3,h);x.fillStyle='#5e1010';x.fillRect(3,0,1,h);x.fillRect(w-4,0,1,h);});
mk('xgarland',32,32,(x,w,h)=>{fill(x,w,h,'#173a20');for(let i=0;i<260;i++){x.fillStyle=['#2f6a3a','#0e2614','#4d8a52','#c8b860'][rnd()<.06?3:rnd()*3|0];x.fillRect(rnd()*w|0,rnd()*h|0,1,3);}},{s:.6});
mk('xtinsel',32,32,(x,w,h)=>{fill(x,w,h,'#9a9aa2');for(let i=0;i<200;i++){x.fillStyle=rnd()<.5?'#e8e8f0':'#5a5a66';x.fillRect(rnd()*w|0,rnd()*h|0,1,4);}},{s:.5});
mk('xgift',32,32,(x,w,h)=>{fill(x,w,h,'#e6e2da');grain(x,w,h,100,.08);x.fillStyle='#d8c060';x.fillRect(13,0,6,h);x.fillRect(0,13,w,6);x.fillStyle='#a88a30';x.fillRect(13,0,1,h);x.fillRect(0,13,w,1);},{s:.8});
mk('xshopdark',128,64,(x,w,h)=>{fill(x,w,h,'#0b1013');for(let r=0;r<3;r++){x.fillStyle='#161d22';x.fillRect(8,14+r*16,112,2);for(let i=0;i<14;i++){x.fillStyle=`rgba(${60+rnd()*60|0},${60+rnd()*50|0},${60+rnd()*40|0},.35)`;x.fillRect(10+i*8,6+r*16,4+rnd()*3|0,8);}}
  x.fillStyle='rgba(170,200,210,.07)';for(let i=0;i<50;i++)x.fillRect(30+i,(i*1.1)|0,10,1);x.fillStyle='#2a3036';x.fillRect(0,0,w,2);x.fillRect(0,h-2,w,2);x.fillRect(62,0,3,h);});
mk('sheen',32,32,(x,w,h)=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.6,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);},{clamp:1});
// the tree's face: big round eyes that look just past you, rosy cheeks, a wide smile
// the tree's face in 18 poses: lids (open, half, shut) x gaze (left, ahead, right) x mouth (shut, open)
const tfDraw=(lid,look,mo)=>(x,w,h)=>{x.clearRect(0,0,w,h);
  const eye=(cx,px)=>{x.fillStyle='#1a120c';x.beginPath();x.ellipse(cx,34,17,20,0,0,7);x.fill();x.fillStyle='#f4f0e2';x.beginPath();x.ellipse(cx,34,14,17,0,0,7);x.fill();
    x.fillStyle='#2b6fa8';x.beginPath();x.arc(cx+px,37,8,0,7);x.fill();x.fillStyle='#08080a';x.beginPath();x.arc(cx+px,37,4.5,0,7);x.fill();x.fillStyle='#fff';x.fillRect(cx+px-4,31,3,3);
    if(lid){x.save();x.beginPath();x.ellipse(cx,34,17,20,0,0,7);x.clip();x.fillStyle='#2f5a36';x.fillRect(cx-18,12,36,lid===2?44:20);x.fillStyle='#1a120c';x.fillRect(cx-18,lid===2?33:30,36,3);x.restore();}
    x.fillStyle='#3a5a2e';x.fillRect(cx-16,14,32,6);};
  const px=look*6;eye(40,px+4);eye(88,px+5);
  x.fillStyle='rgba(235,120,140,.9)';x.beginPath();x.ellipse(20,62,11,8,0,0,7);x.fill();x.beginPath();x.ellipse(108,62,11,8,0,0,7);x.fill();
  const dr=mo?9:0;
  x.fillStyle='#3a0d10';x.beginPath();x.moveTo(30,60);x.quadraticCurveTo(64,96+dr,98,60);x.quadraticCurveTo(64,80,30,60);x.fill();
  x.fillStyle='#efe6d2';x.beginPath();x.moveTo(36,63);x.quadraticCurveTo(64,74,92,63);x.quadraticCurveTo(64,70,36,63);x.fill();
  x.fillStyle='#c4404a';x.beginPath();x.ellipse(64,80+dr,10+dr*.3,4,0,0,7);x.fill();
  x.fillStyle='#7a4a2a';x.beginPath();x.ellipse(64,52,6,5,0,0,7);x.fill();};
for(let k=0;k<18;k++)mk('tf'+k,128,96,tfDraw(k/6|0,(k/2|0)%3-1,k%2),{clamp:1});
// two laughing poses: eyes squeezed into happy arcs, cheeks up, mouth open (a little, then wide)
[0,1].forEach(o=>mk('tf'+(18+o),128,96,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#1a120c';x.lineWidth=5;x.lineCap='round';
  [40,88].forEach(cx=>{x.beginPath();x.arc(cx,40,13,Math.PI*1.1,Math.PI*1.9);x.stroke();x.fillStyle='#3a5a2e';x.fillRect(cx-16,18,32,6);});
  x.fillStyle='rgba(240,110,135,.95)';x.beginPath();x.ellipse(20,56,12,9,0,0,7);x.fill();x.beginPath();x.ellipse(108,56,12,9,0,0,7);x.fill();
  const dr=o?16:7;x.fillStyle='#3a0d10';x.beginPath();x.moveTo(28,58);x.quadraticCurveTo(64,100+dr,100,58);x.quadraticCurveTo(64,70,28,58);x.fill();
  x.fillStyle='#efe6d2';x.beginPath();x.moveTo(34,61);x.quadraticCurveTo(64,72,94,61);x.quadraticCurveTo(64,67,34,61);x.fill();
  x.fillStyle='#c4404a';x.beginPath();x.ellipse(64,78+dr*.7,13,5,0,0,7);x.fill();x.fillStyle='#7a4a2a';x.beginPath();x.ellipse(64,49,6,5,0,0,7);x.fill();},{clamp:1}));
const cut=(name,fn)=>mk(name,64,64,(x,w,h)=>{x.clearRect(0,0,w,h);fn(x);},{clamp:1});
cut('cutdeer',x=>{x.fillStyle='#8a5a32';x.fillRect(14,26,30,14);x.fillRect(16,40,4,20);x.fillRect(38,40,4,20);x.fillRect(40,12,8,18);x.fillRect(44,8,12,10);x.fillStyle='#c0282d';x.fillRect(54,11,4,4);
  x.strokeStyle='#5a3a1e';x.lineWidth=2;x.beginPath();x.moveTo(46,8);x.lineTo(42,1);x.moveTo(44,4);x.lineTo(38,3);x.moveTo(52,8);x.lineTo(56,1);x.stroke();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(14,38,30,2);});
cut('cutsnow',x=>{x.fillStyle='#eeeeea';x.beginPath();x.arc(32,46,15,0,7);x.arc(32,22,10,0,7);x.fill();x.fillStyle='#111';x.fillRect(28,19,2,2);x.fillRect(35,19,2,2);x.fillRect(31,40,2,2);x.fillRect(31,47,2,2);
  x.fillStyle='#e0782a';x.fillRect(32,23,7,2);x.fillStyle='#b8282a';x.fillRect(22,30,20,4);x.fillRect(36,30,4,10);x.fillStyle='#222';x.fillRect(24,9,16,3);x.fillRect(27,1,10,9);});
cut('cutcane',x=>{x.lineWidth=7;x.lineCap='butt';for(let i=0;i<9;i++){x.strokeStyle=i%2?'#f2efe6':'#c4262a';x.beginPath();if(i<6){x.moveTo(30,62-i*8);x.lineTo(30,54-i*8);}else{const a=Math.PI+(i-6)*Math.PI/3;x.arc(40,14,10,a,a+Math.PI/3);}x.stroke();}});
mk('xsigns',512,512,(x,w,h)=>{fill(x,w,h,'#000');
  const cell=(i,fn)=>{x.save();x.translate((i%2)*256,(i>>1)*48);x.beginPath();x.rect(0,0,256,48);x.clip();fn();x.restore();};
  const sign=(i,t,bg,fg,ff)=>cell(i,()=>{x.fillStyle=bg;x.fillRect(0,0,256,48);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.strokeRect(1,1,254,46);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
    let fs=28;x.font=`bold ${fs}px ${ff||'Arial, Helvetica, sans-serif'}`;const m=x.measureText(t).width;if(m>232){fs=fs*232/m;x.font=`bold ${fs}px ${ff||'Arial, Helvetica, sans-serif'}`;}x.fillText(t,128,25);});
  sign(0,'MAPLE LANE TOYS','#1f4a7a','#ffd94a');sign(1,'BLUENOSE BOOKS','#20384a','#e6e0cc','Georgia, serif');sign(2,'SOUNDWAVE','#141414','#ff6a3a');sign(3,'THE CANDY BARREL','#f2d2d8','#a0283a','Georgia, serif');
  sign(4,'HARBOUR JEWELLERS','#121a2a','#d8c27a','Georgia, serif');sign(5,'VIDEO PALACE','#2a0f3a','#7af0ff');sign(6,'NORTHERN OUTFITTERS','#2a3f2a','#e0dccb');sign(7,'TEA & TRINKETS','#e8dcc0','#4a6a3a','Georgia, serif');
  sign(8,'SPORTS DEN','#7a1a1a','#f0f0f0');sign(9,'GREETINGS','#c8b8d8','#3a2a5a','Georgia, serif');sign(10,'FOOD COURT','#c86a1a','#fff4dc');sign(11,"SANTA'S VILLAGE",'#7a1414','#f4ecd8','Georgia, serif');
  sign(12,'KIDS CORNER','#2a8a6a','#fff04a');sign(13,'COMPUTERLAND','#d8d8d0','#1a3a8a');sign(14,'PHARMACY','#e8e8e0','#2a8a3a');sign(15,'EMPLOYEES ONLY','#d8d6cf','#22252a');
  cell(16,()=>{x.fillStyle='#5a6a7a';x.fillRect(0,0,256,48);});cell(17,()=>{x.fillStyle='#7a5a4a';x.fillRect(0,0,256,48);});
  sign(18,"WOOLCOTT'S",'#958f80','#6b6557','Georgia, serif');sign(19,'EXIT','#0c2a12','#6dff96');},{clamp:1});
const XS=i=>{const cx=i%2,cy=i>>1;return[(cx*256+1)/512,(cy*48+1)/512,(cx*256+255)/512,(cy*48+47)/512];};
mk('xbanner',256,192,(x,w,h)=>{const row=(r,t,bg,fg)=>{x.fillStyle=bg;x.fillRect(0,r*64,256,64);x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<256;i+=4)x.fillRect(i,r*64,1,64);
    x.fillStyle='#d8c070';x.fillRect(0,r*64+4,256,3);x.fillRect(0,r*64+57,256,3);x.fillStyle=fg;x.font='bold 26px "Courier New", monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,r*64+33);
    x.fillStyle='rgba(120,100,70,.18)';for(let i=0;i<30;i++)x.fillRect(rnd()*w|0,r*64+rnd()*64|0,6,3);};
  row(0,"SEASON'S GREETINGS",'#7e2a26','#efe2c4');row(1,'HAPPY HOLIDAYS','#2c5232','#efe2c4');row(2,'JOYEUX NOEL','#7e2a26','#efe2c4');},{clamp:1});

// ---- lights first (geometry bakes them in)
const FLU=[.36,.43,.37],fixtures=[];
[[-6,4.4,2.5],[10,4.4,21.5],[18,4.4,2.5],[50,4.4,2.5],[66,4.4,21.5],[-12,9.4,12],[4,9.4,21.5],[46,9.4,2.5],[60,9.4,21.5],[24.5,9.4,-8],[39.5,4.4,-8],[74,14.4,21.5],[-4,14.4,2.5],[30,14.4,-15.5]].forEach((p,i)=>{light(p[0],p[1],p[2],FLU,10);fixtures.push(p);});
[[-13.5,8.8,12],[2,8.8,2.5],[18,8.8,21.5],[24.5,8.8,-3],[39.5,8.8,-3],[32,8.8,-15.5],[32,8.8,21.5],[46,8.8,21.5],[56,8.8,2.5],[72,8.8,21.5],[77.5,8.8,12],[11,8.8,12],[53,8.8,12]].forEach(p=>light(p[0],p[1],p[2],FLU,9));
[[-13.5,13,12],[10,13,21.5],[32,13,-15.5],[56,13,2.5],[77.5,13,12],[24.5,13,-3],[39.5,13,-3]].forEach(p=>light(p[0],p[1],p[2],[.12,.15,.24],9));
[[4,13.5,12],[20,13.5,12],[48,13.5,12],[66,13.5,12]].forEach(p=>light(p[0],p[1],p[2],[.13,.16,.19],26));
light(CX,4.5,CZ+5,[1.15,.55,.25],16);light(CX,7.5,CZ+6,[.7,.35,.2],10);light(CX,10,CZ+3,[.75,.3,.22],13);light(CX-5,1.6,CZ+6,[.62,.12,.1],7);light(CX+5,1.6,CZ+6,[.12,.5,.2],7);light(CX,1.5,CZ-5,[.5,.35,.1],8);
light(XW+2,2.4,12,[.22,.27,.4],9);light(2.7,7.5,23.2,[.12,.55,.25],6);
DYN='bkdr';box(2,5,23.84,3.4,7.2,23.96,'metal',{nc:1,tint:[.62,.6,.56]});box(3.05,5.95,23.78,3.25,6.05,23.84,'metal',{nc:1,tint:[.9,.85,.6]});DYN='';WDC[0]=2+DX;WDC[1]=5+DY;WDC[2]=23.7;WDC[3]=3.4+DX;WDC[4]=7.2+DY;WDC[5]=24.3;_C.push(WDC);light(XE-2,2.4,12,[.25,.2,.15],8);

// ---- floor, ceiling, outer walls
box(XW,-.5,0,XE,0,24,{s:'concrete',t:'mtile'});box(22,-.5,-18,42,0,0,{s:'concrete',t:'mtile'});
box(XW,15,0,XE,15.5,24.3,'ceil',{nc:1});box(22,15,-18,42,15.5,0,'ceil',{nc:1});
face(1,-1,14.97,26,38,-14,-1,'skylight',{layer:'d',e:1,cell:4});[[0,14],[16,24],[42,50],[60,72]].forEach(s=>face(1,-1,14.97,s[0],s[1],8,16,'skylight',{layer:'d',e:1,cell:4}));
cols.push([XW,15,-18,XE,16,25]);
// walls (colliders; faces come with the shopfronts)
cols.push([XW,0,-1,22,15,0],[42,0,-1,XE,15,0],[22,0,-19,42,15,-18],[21,0,-18,22,15,0],[42,0,-18,43,15,0],[XW-1,0,-1,XW,15,25],[XE,0,-1,XE+1,15,25]);
cols.push([XW,0,24,XE,5,25],[XW,5,24,2,15,25],[3.4,5,24,XE,15,25],[2,7.2,24,3.4,15,25]);
{const BK={e:1,tint:[.03,.04,.05],cell:99};
 face(2,1,-.6,XW,22,-.5,15.6,'white',BK);face(2,1,-.6,42,XE,-.5,15.6,'white',BK);face(2,1,-18.6,22,42,-.5,15.6,'white',BK);face(0,1,21.4,-18,0,-.5,15.6,'white',BK);face(0,-1,42.6,-18,0,-.5,15.6,'white',BK);
 face(0,1,XW-.6,0,24,-.5,15.6,'white',BK);face(0,-1,XE+.6,0,24,-.5,15.6,'white',BK);face(2,-1,24.6,XW,2,-.5,15.6,'white',BK);face(2,-1,24.6,3.4,XE,-.5,15.6,'white',BK);face(2,-1,24.62,1.9,3.5,7.2,15.6,'white',BK);face(2,-1,24.62,1.9,3.5,-.5,5,'white',BK);
 face(1,-1,15.6,XW,XE,0,24.3,'white',BK);face(1,-1,15.6,22,42,-18,0,'white',BK);}

// ---- shopfronts: a run of units along one wall, on one level
const SDK=[16,17],SNAMES=[0,1,2,3,4,5,6,7,8,9,12,13,14];
function front(ax,c,dir,a0,a1,y0,n,kinds){const uw=(a1-a0)/n,dz=dir*.18;
  face(ax,dir,c,a0,a1,y0+4.6,y0+5,'plaster');
  for(let u=0;u<n;u++){const p0=a0+u*uw,pa=p0+.6,pb=p0+uw,k=kinds?kinds[u]:(rnd()<.55?'dark':rnd()<.6?'shut':'lit');
    if(ax===2)box(p0,y0,Math.min(c,c+dz),p0+.6,y0+4.6,Math.max(c,c+dz),'plaster',{nc:1});else box(Math.min(c,c+dz),y0,p0,Math.max(c,c+dz),y0+4.6,p0+.6,'plaster',{nc:1});
    if(k==='door'){const d0=p0+2,d1=p0+3.4;face(ax,dir,c,pa,d0,y0,y0+4.6,'plaster');face(ax,dir,c,d1,pb,y0,y0+4.6,'plaster');face(ax,dir,c,d0,d1,y0+2.2,y0+4.6,'plaster');
      face(ax,dir,c,d1+.3,d1+1.5,y0+1.35,y0+1.62,'xsigns',{layer:'d',fit:XS(15),tint:[1.5,1.5,1.5]});face(ax,dir,c,d0+.25,d1-.25,y0+2.36,y0+2.64,'xsigns',{layer:'d',fit:XS(19),e:1.5});continue;}
    if(k==='entr'){for(let z=pa;z<pb-.01;z+=(pb-pa)/4)face(ax,dir,c,z,z+(pb-pa)/4,y0,y0+3.2,'entrance',{fit:true,e:.9,cell:4});face(ax,dir,c,pa,pb,y0+3.2,y0+4.6,'plaster');continue;}
    if(k==='anchor'){face(ax,dir,c,pa,pb,y0,y0+3.2,'shutter',{tint:[.75,.75,.78]});face(ax,dir,c,pa,pb,y0+3.2,y0+4.6,'xsigns',{fit:XS(18),cell:99});continue;}
    if(k==='plain'){face(ax,dir,c,pa,pb,y0,y0+4.6,'plaster');continue;}
    const sg=k==='lit'?SNAMES[rnd()*SNAMES.length|0]:rnd()<.45?SDK[rnd()*2|0]:SNAMES[rnd()*SNAMES.length|0];
    if(k==='lit'){face(ax,dir,c,pa,pb,y0,y0+3.2,'shoplit',{fit:true,e:.75,tint:[.85,.8,.72],cell:99});const m=(pa+pb)/2;if(ax===2)light(m,y0+1.8,c+dir*1.2,[.55,.42,.25],7);else light(c+dir*1.2,y0+1.8,m,[.55,.42,.25],7);}
    else if(k==='dark')face(ax,dir,c,pa,pb,y0,y0+3.2,'xshopdark',{fit:true,cell:99,tint:[.9,.95,1]});
    else face(ax,dir,c,pa,pb,y0,y0+3.2,'shutter',{tint:[.7,.72,.74]});
    face(ax,dir,c,pa,pb,y0+3.2,y0+4.6,'xsigns',{fit:XS(sg),cell:99,e:k==='lit'?1.05:undefined,tint:k==='lit'?undefined:[.8,.8,.8]});}}
// lit shops are few and placed by hand; the rest are dark glass or shutters
for(let f=0;f<3;f++){const y0=f*5;DYN=f===1?'l2':f===2?'l3':'';
  front(2,0,1,XW,22,y0,5,f===0?['dark','lit','dark','shut','dark']:null);
  front(2,0,1,42,XE,y0,5,f===0?['dark','shut','lit','dark','dark']:null);
  front(2,24,-1,XW,XE,y0,12,f===1?['dark','shut','door','plain','dark','dark','shut','dark','dark','dark','shut','dark']:f===0?['dark','dark','lit','dark','shut','dark','dark','lit','dark','dark','shut','dark']:null);
  front(2,-18,1,22,42,y0,2,f===0?['lit','lit']:f===1?['lit','dark']:null);
  front(0,22,1,-18,0,y0,2,f===0?['dark','lit']:null);front(0,42,-1,-18,0,y0,2,f===0?['lit','dark']:null);
  front(0,XW,1,0,24,y0,1,[f===0?'entr':'plain']);front(0,XE,-1,0,24,y0,1,[f===0?'anchor':'plain']);}
// the food court sign over the court, santa's village in the corner
face(2,1,-17.95,28.5,35.5,11.1,12.4,'xsigns',{fit:XS(10),e:1.2,cell:99});

// ---- galleries, bridges, rails
const slab=(x0,x1,z0,z1,y)=>box(x0,y-.4,z0,x1,y,z1,{s:'plaster',t:'mtile',b:'ceil'});
const RAILS=[];
function railX(ax,c,a0,a1,y,gaps=[]){rail(ax,c,a0,a1,y,gaps);RAILS.push([ax,c,a0,a1,y,gaps]);
  let cur=a0;const segs=[];gaps.slice().sort((p,q)=>p[0]-q[0]).forEach(g=>{segs.push([cur,g[0]]);cur=g[1];});segs.push([cur,a1]);
  segs.forEach(([a,b])=>{if(b-a<.3)return;const n=Math.max(1,Math.round((b-a)/3.2));for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;if(ax===2)box(t-.07,y,c-.09,t+.07,y+1.1,c+.09,'white',{tint:[.42,.44,.48],nc:1});else box(c-.09,y,t-.07,c+.09,y+1.1,t+.07,'white',{tint:[.42,.44,.48],nc:1});}});}
for(let f=1;f<3;f++){DYN=f===1?'l2':'l3';const y=f*5,brA=f===1?[8,14]:[-6,0],brB=f===1?[50,56]:[64,70];
  slab(XW,XE,19,24.3,y);slab(XW,27,0,5,y);slab(37,XE,0,5,y);slab(22,27,-18,0,y);slab(37,42,-18,0,y);slab(27,37,-18,-13,y);slab(XW,-11,5,19,y);slab(75,XE,5,19,y);
  const BR=f===1?[brA,brB]:[];BR.forEach(b=>slab(b[0],b[1],5,19,y));
  railX(2,19,-11,75,y,BR);railX(2,5,-11,27,y,f===1?[brA]:[]);railX(2,5,37,75,y,f===1?[brB]:[]);railX(0,-11,5,19,y);railX(0,75,5,19,y);
  railX(0,27,-13,5,y);railX(0,37,-13,5,y);railX(2,-13,27,37,y);
  if(f===1){railX(0,8,5,19,y,[[9,11]]);railX(0,14,5,19,y);railX(0,50,5,19,y);railX(0,56,5,19,y,[[13,15]]);}}
// escalators: dir +1 climbs toward +x, -1 toward -x
function escX(x0,y0,z0,dir){for(let i=0;i<20;i++){const xa=x0+dir*i*.4,xb=xa+dir*.4,lo=Math.min(xa,xb),hi=Math.max(xa,xb),top=y0+(i+1)*.25,bot=Math.max(y0,top-.7);
  box(lo,bot,z0+.2,hi,top,z0+1.8,{s:'metal',t:'tread'});box(lo,bot,z0,hi,top+.95,z0+.2,'metal',{tint:[.75,.8,.86]});box(lo,bot,z0+1.8,hi,top+.95,z0+2,'metal',{tint:[.75,.8,.86]});}
  // garland along both handrails
  [z0+.1,z0+1.9].forEach(z=>{for(let i=0;i<4;i++){const a=x0+dir*i*2,b=x0+dir*(i+1)*2,ya=y0+i*1.25+1.05,yb=y0+(i+1)*1.25+1.05,m=[(a+b)/2,(ya+yb)/2-.28,z];rod([a,ya,z],m,.09,'xgarland',{tint:[.8,.9,.8]});rod(m,[b,yb,z],.09,'xgarland',{tint:[.8,.9,.8]});}});}
escX(0,0,9,1);escX(64,0,13,-1);

// ---- fluorescent panels (some of them flicker), skylight trim
DYN='';fixtures.forEach((p,i)=>{DYN=p[1]>9&&p[1]<10?'l2':p[1]>14?'l3':i%4===1?'mflk':'';face(1,-1,p[1]+.18,p[0]-.8,p[0]+.8,p[2]-.16,p[2]+.16,'white',{e:1.6,tint:[.86,.98,.92]});DYN='';});
[[-2,9],[-2,15],[20,15],[44,9],[60,15],[70,9],[24.5,-12],[39.5,-4]].forEach(([x,z])=>[4.58,9.58].forEach(y=>(DYN=y>9?'l2':'',face(1,-1,y,x-.8,x+.8,z-.16,z+.16,'white',{e:1.25,tint:[.8,.92,.86]}))));DYN='';
// reflections in the floor: soft sheens under the lights
const sheen=(x,y,z,r,c)=>face(1,1,y+.012,x-r,x+r,z-r,z+r,'sheen',{layer:'add',fit:true,e:1,tint:c,cell:99});
fixtures.forEach(p=>{const fy=p[1]<5?0:p[1]<10?5:p[1]<15?10:0;DYN=fy===5?'l2':fy===10?'l3':'';if(p[1]<14)sheen(p[0],fy,p[2],1.6,[.22,.27,.24]);});DYN='';
[[-8,12],[14,12],[50,12],[70,12],[32,-8]].forEach(([x,z])=>sheen(x,0,z,3.2,[.1,.13,.15]));
[[CX-4.5,CZ+9,[.5,.12,.08]],[CX+4.5,CZ+9.5,[.12,.4,.15]],[CX,CZ+12,[.45,.32,.12]],[CX-8,CZ+3,[.35,.2,.08]],[CX+8,CZ+3,[.12,.18,.4]],[CX,CZ-8,[.4,.12,.1]]].forEach(([x,z,c])=>sheen(x,0,z,2.4,c));

// ---- the tree in the centre court
const TN=18;
const ring=(r,y,i)=>{const a=i/TN*6.28318;return[CX+Math.cos(a)*r,y,CZ+Math.sin(a)*r];};
// platform: two octagonal steps, red trim
function oct(r,y0,y1,top,side,tint){const P8=[];for(let i=0;i<8;i++){const a=i/8*6.28318+Math.PI/8;P8.push([CX+Math.cos(a)*r,CZ+Math.sin(a)*r]);}
  poly(P8.map(p=>[p[0],y1,p[1]]),top,{n:[0,1,0],tint});for(let i=0;i<8;i++){const p=P8[i],q=P8[(i+1)%8];poly([[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],side,{uvs:[[0,0],[2,0],[2,.3],[0,.3]],n:[Math.cos((i+.5)/8*6.28318+Math.PI/8),0,Math.sin((i+.5)/8*6.28318+Math.PI/8)]});}
  const k=r*.92,m=r*.38,g=r*.66;cols.push([CX-k,y0,CZ-m,CX+k,y1,CZ+m],[CX-m,y0,CZ-k,CX+m,y1,CZ+k],[CX-g,y0,CZ-g,CX+g,y1,CZ+g]);}
oct(6.9,0,.22,'xcarpet','xcarpet',[.9,.85,.85]);oct(6.1,.22,.45,'mtile','xcarpet',[1,1,1]);
// snow mound
{const R0=5.4,R1=4.5;for(let i=0;i<TN;i++){const a=ring(R0,.45,i),b=ring(R0,.45,i+1),c=ring(R1,1.05,i+1),d=ring(R1,1.05,i);poly([a,b,c,d],'xsnow',{uvs:[[i*.6,0],[i*.6+.6,0],[i*.6+.6,.5],[i*.6,.5]]});}
 const T=[];for(let i=0;i<TN;i++)T.push(ring(R1,1.05,i));poly(T,'xsnow',{n:[0,1,0]});}
// trunk peeking out
box(CX-.5,1,CZ-.5,CX+.5,2.2,CZ+.5,'wooddark',{nc:1});
// five tiers of needles
const TIERS=[[1.0,4.3,4.7,2.5],[3.3,7.2,4.2,2.15],[6.6,9.4,3.3,1.6],[8.5,11.2,2.6,1.05],[10.3,12.8,1.85,.42]];
const tierR=(t,y)=>t[2]+(t[3]-t[2])*(y-t[0])/(t[1]-t[0]);
TIERS.forEach((t,k)=>{const sh=1.2+k*.06;
  for(let i=0;i<TN;i++){const a=ring(t[2],t[0],i),b=ring(t[2],t[0],i+1),c=ring(t[3],t[1],i+1),d=ring(t[3],t[1],i),am=(i+.5)/TN*6.28318;
    poly([a,b,c,d],'xneedle',{uvs:[[i*.9,0],[i*.9+.9,0],[i*.9+.9,(t[1]-t[0])/1.3],[i*.9,(t[1]-t[0])/1.3]],n:[Math.cos(am)*.8,.5,Math.sin(am)*.8],tint:[sh,sh,sh]});}
  const B=[];for(let i=TN-1;i>=0;i--)B.push(ring(t[2],t[0],i));poly(B,'xneedle',{n:[0,-1,0],tint:[.55,.6,.55]});
  if(k===4){const T=[];for(let i=0;i<TN;i++)T.push(ring(t[3],t[1],i));poly(T,'xneedle',{n:[0,1,0]});}});
// the face, laid over the four front facets of the second tier (facing the corridor)
{const t=TIERS[1],y0=3.75,y1=6.45;for(let k=0;k<20;k++){DYN='tf'+k;
 for(let j=0;j<3;j++){const i=3+j;const ra=tierR(t,y0)+.05,rb=tierR(t,y1)+.05;
   const a=ring(ra,y0,i+1),b=ring(ra,y0,i),c=ring(rb,y1,i),d=ring(rb,y1,i+1);poly([a,b,c,d],'tf'+k,{layer:'d',uvs:[[1-(j+1)/3,1],[1-j/3,1],[1-j/3,0],[1-(j+1)/3,0]],n:[0,.3,1],e:.95});}}DYN='';}
// ornaments: chunky low-poly balls
const OC=[[.85,.12,.12],[.15,.55,.22],[.95,.75,.22],[.8,.82,.88],[.25,.35,.85]];
function ball(x,y,z,r,c){const P6=[[x+r,y,z],[x-r,y,z],[x,y+r,z],[x,y-r,z],[x,y,z+r],[x,y,z-r]];
  [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]].forEach(f=>{const a=P6[f[0]],b=P6[f[1]],d=P6[f[2]],n=[(a[0]+b[0]+d[0])/3-x,(a[1]+b[1]+d[1])/3-y,(a[2]+b[2]+d[2])/3-z],l=Math.hypot(...n);poly([a,b,d],'white',{n:n.map(v=>v/l),tint:c});});}
function star(x,y,z,r,c,e){const P=[];for(let i=0;i<10;i++){const a=i/10*6.28318-Math.PI/2,rr=i%2?r*.45:r;P.push([x+Math.cos(a)*rr,y-Math.sin(a)*rr,z]);}
  for(let i=0;i<10;i++){poly([[x,y,z],P[i],P[(i+1)%10]],'white',{n:[0,0,1],e,tint:c});poly([[x,y,z-.02],P[(i+1)%10],P[i]].map(p=>[p[0],p[1],p[2]-.02]),'white',{n:[0,0,-1],e,tint:c});}}
TIERS.forEach((t,k)=>{const n=[16,14,12,9,6][k];for(let i=0;i<n;i++){const a=(i+k*.37)/n*6.28318+(rnd()-.5)*.2,yy=t[0]+.35+(t[1]-t[0]-.7)*rnd()*.55,r=tierR(t,yy)+.12;
  if(k===1&&Math.sin(a)>.8&&yy>3.5)continue;const c=OC[rnd()*OC.length|0];ball(CX+Math.cos(a)*r,yy,CZ+Math.sin(a)*r,.26+rnd()*.14,c);}});
[[0,2.6],[1.2,5.2],[2.4,7.5],[3.7,9.4],[5,4.1],[4.1,6.2]].forEach(([a,y],i)=>{const t=TIERS.find(t=>y>=t[0]&&y<=t[1])||TIERS[0],r=tierR(t,y)+.2;if(Math.sin(a)>.8&&y<6.8&&y>3.5)return;star(CX+Math.cos(a)*r,y,CZ+Math.sin(a)*r,.42,[1,.85,.35],1.1);});
star(CX,13.35,CZ,.85,[1,.88,.4],1.6);star(CX,13.35,CZ+.04,.85,[1,.88,.4],1.6);
// slow-blinking lights: four colour groups, spiralling up the tree
const BULB=[[1,.25,.18],[1,.7,.25],[.3,1,.4],[.4,.55,1]];
function bulb(x,y,z,g,s){const pd=DYN;DYN='wl'+g;const c=BULB[g];box(x-s,y-s,z-s,x+s,y+s,z+s,'white',{nc:1,e:1.7,tint:c});DYN=pd;}
for(let i=0;i<150;i++){const y=1.3+i*.075,t=TIERS.find(t=>y>=t[0]&&y<=t[1]-.1);if(!t)continue;const a=i*.55,r=tierR(t,y)+.08;if(Math.sin(a)>.8&&y>3.6&&y<6.6)continue;bulb(CX+Math.cos(a)*r,y,CZ+Math.sin(a)*r,i%4,.09);}
// tree colliders: a rough cylinder
{const r=4.3,k=r*.92,m=r*.38,g=r*.66;cols.push([CX-k,.45,CZ-m,CX+k,12,CZ+m],[CX-m,.45,CZ-k,CX+m,12,CZ+k],[CX-g,.45,CZ-g,CX+g,12,CZ+g]);}
// the runner leading up to it from the corridor
face(1,1,.03,CX-1.4,CX+1.4,CZ+6.2,18.4,'xcarpet',{layer:'d',fit:[0,0,1,6],cell:1.2});
// little figures around the base: a reindeer, a bear, a moose
function deer(x,z,ry,tn){const B=(a,b,c,d,e,f,t)=>{const p=ry?[z-c,b,x+a,z-f,e,x+d]:[x+a,b,z+c,x+d,e,z+f];box(Math.min(p[0],p[3]),p[1],Math.min(p[2],p[5]),Math.max(p[0],p[3]),p[4],Math.max(p[2],p[5]),t,{nc:1,tint:tn});};
  if(ry){B(-.5,1.55,-.18,.5,1.95,.18,'cardboard');}else B(-.5,1.55,-.18,.5,1.95,.18,'cardboard');
  [[-.4,-.12],[.32,-.12],[-.4,.08],[.32,.08]].forEach(l=>B(l[0],1.05,l[1],l[0]+.1,1.55,l[1]+.1,'cardboard'));B(.38,1.9,-.08,.52,2.3,.08,'cardboard');B(.42,2.2,-.1,.75,2.42,.1,'cardboard');
  B(.44,2.42,-.16,.48,2.75,-.12,'wooddark');B(.44,2.42,.12,.48,2.75,.16,'wooddark');B(.4,2.62,-.26,.52,2.66,-.12,'wooddark');B(.4,2.62,.12,.52,2.66,.26,'wooddark');}
deer(CX-3.6,CZ+3.1,0,[1,.95,.9]);deer(CX+3.7,CZ+2.6,1,[.95,.9,.85]);
{const bx=CX-2.2,bz=CZ-3.9;box(bx-.45,1.05,bz-.3,bx+.45,1.7,bz+.3,'cardboard',{nc:1,tint:[.55,.4,.3]});box(bx-.3,1.7,bz-.25,bx+.3,2.15,bz+.25,'cardboard',{nc:1,tint:[.55,.4,.3]});box(bx-.38,2.05,bz-.08,bx-.22,2.25,bz+.08,'cardboard',{nc:1,tint:[.5,.36,.27]});box(bx+.22,2.05,bz-.08,bx+.38,2.25,bz+.08,'cardboard',{nc:1,tint:[.5,.36,.27]});
 box(bx-.12,1.82,bz+.25,bx+.12,1.98,bz+.33,'white',{nc:1,tint:[.1,.08,.07]});box(bx-.3,1.6,bz+.28,bx+.3,1.72,bz+.33,'white',{nc:1,tint:[.75,.15,.12]});}
{const mx=CX+2.6,mz=CZ-3.4;box(mx-.7,1.6,mz-.25,mx+.7,2.2,mz+.25,'cardboard',{nc:1,tint:[.42,.3,.2]});[[-.6,-.2],[.5,-.2],[-.6,.1],[.5,.1]].forEach(l=>box(mx+l[0],1.05,mz+l[1],mx+l[0]+.12,1.6,mz+l[1]+.12,'cardboard',{nc:1,tint:[.4,.28,.2]}));
 box(mx+.55,2.0,mz-.14,mx+1.05,2.35,mz+.14,'cardboard',{nc:1,tint:[.42,.3,.2]});box(mx+.6,2.35,mz-.55,mx+.75,2.42,mz+.55,'wooddark',{nc:1,tint:[.9,.85,.7]});}
// gifts and empty display tables round the court
[[CX-6.4,CZ+8.6,.9,.6,[.8,.2,.2]],[CX-5.6,CZ+9.1,.6,.5,[.2,.5,.3]],[CX+6,CZ+8.9,.8,.7,[.3,.4,.8]],[CX+6.8,CZ+8.2,.5,.4,[.9,.8,.3]],[CX-6.2,CZ-6.6,.7,.55,[.85,.85,.9]],[CX+5.9,CZ-7,.9,.5,[.8,.2,.25]]].forEach(g=>box(g[0]-g[2]/2,0,g[1]-g[2]/2,g[0]+g[2]/2,g[3],g[1]+g[2]/2,'xgift',{tint:g[4]}));
const table=(x,z)=>{box(x-1,.85,z-.5,x+1,.92,z+.5,'wooddark',{nc:1});[[-.9,-.4],[.84,-.4],[-.9,.34],[.84,.34]].forEach(l=>box(x+l[0],0,z+l[1],x+l[0]+.06,.85,z+l[1]+.06,'metal',{nc:1}));box(x-.95,.92,z-.45,x+.95,.93,z+.45,'white',{nc:1,tint:[.75,.12,.12]});cols.push([x-1,0,z-.5,x+1,.93,z+.5]);};
table(CX-9.5,-9);table(CX+9.5,-9);table(CX-9,15.5);

const solidAt=(x,y,z)=>{x+=DX;y+=DY;return cols.some(q=>x>q[0]&&x<q[3]&&y>q[1]&&y<q[4]&&z>q[2]&&z<q[5]);};
const sideOpen=(ax,c,m,y)=>{const t=d=>ax===2?solidAt(m,y-.2,c+d):solidAt(c+d,y-.2,m);return t(.6)&&!t(-.6)?-1:1;};
// ---- garland and tinsel draped along the upper rails, light strings along the gallery edges
DYN='';RAILS.forEach(([ax,c,a0,a1,y,gaps])=>{DYN=y===5?'l2':'l3';let cur=a0;const segs=[];gaps.slice().sort((p,q)=>p[0]-q[0]).forEach(g=>{segs.push([cur,g[0]]);cur=g[1];});segs.push([cur,a1]);
  segs.forEach(([a,b])=>{if(b-a<1)return;const n=Math.max(1,Math.round((b-a)/2.6)),side=sideOpen(ax,c,(a+b)/2,y)*.12;
    for(let i=0;i<n;i++){const s0=a+(b-a)*i/n,s1=a+(b-a)*(i+1)/n,sm=(s0+s1)/2,P=s=>ax===2?[s,0,c+side]:[c+side,0,s];
      const p0=P(s0),p1=P(s1),pm=P(sm);p0[1]=p1[1]=y+1.02;pm[1]=y+.62;rod(p0,pm,.1,'xgarland');rod(pm,p1,.1,'xgarland');
      const q0=P(s0+.1),q1=P(s1-.1),qm=P(sm);q0[1]=q1[1]=y+.98;qm[1]=y+.78;rod(q0,qm,.025,'xtinsel',{e:.8,tint:i%2?[1,.85,.5]:[.85,.85,.95]});rod(qm,q1,.025,'xtinsel',{e:.8,tint:i%2?[1,.85,.5]:[.85,.85,.95]});}
    // bulbs on the slab edge below the rail
    const m=y===10?-1:Math.floor((b-a)/.7);for(let i=0;i<=m;i++){const s=a+(b-a)*i/m,p=ax===2?[s,y-.22,c+side*1.4]:[c+side*1.4,y-.22,s];bulb(p[0],p[1],p[2],i%4,.06);}});});

DYN='';
// ---- banners hung across the concourse
[[-4,0],[18,1],[46,2],[66,0]].forEach(([x,r])=>{const z0=6,z1=18,y0=11.4,y1=12.8,uv=[0,r/3+.005,1,(r+1)/3-.005];
  face(0,1,x+.03,z0,z1,y0,y1,'xbanner',{fit:uv,cell:99,tint:[.82,.78,.74]});face(0,-1,x,z0,z1,y0,y1,'xbanner',{fit:uv,cell:99,tint:[.82,.78,.74]});
  [z0+.4,z1-.4].forEach(z=>rod([x+.015,y1,z],[x+.015,15,z],.012,'white',{tint:[.3,.3,.32]}));});
[[CX-3,1],[CX+3,2]].forEach(([x,r])=>{const uv=[0,r/3+.005,1,(r+1)/3-.005];face(2,1,-12.57,x-2.6,x+2.6,12.6,13.8,'xbanner',{fit:uv,cell:99,tint:[.8,.76,.72]});face(2,-1,-12.6,x-2.6,x+2.6,12.6,13.8,'xbanner',{fit:uv,cell:99,tint:[.8,.76,.72]});});

// ---- the corridors: small trees (some crooked), benches, planters, cut-outs against the pillars
function xtree(x,y,z,h,lean){const n=8,tiers=3;for(let k=0;k<tiers;k++){const y0=y+.5+k*h*.27,y1=y0+h*.42,r0=h*.3*(1-k*.25),r1=r0*.35,ox=lean*k*.22,ox1=lean*(k+.8)*.22;
  for(let i=0;i<n;i++){const a0=i/n*6.28318,a1=(i+1)/n*6.28318,P=(r,yy,a,o)=>[x+o+Math.cos(a)*r,yy,z+Math.sin(a)*r];poly([P(r0,y0,a0,ox),P(r0,y0,a1,ox),P(r1,y1,a1,ox1),P(r1,y1,a0,ox1)],'xneedle',{uvs:[[0,0],[.8,0],[.8,1],[0,1]],n:[Math.cos((a0+a1)/2)*.8,.5,Math.sin((a0+a1)/2)*.8]});}
  const B=[];for(let i=n-1;i>=0;i--)B.push([x+ox+Math.cos(i/n*6.28318)*r0,y0,z+Math.sin(i/n*6.28318)*r0]);poly(B,'xneedle',{n:[0,-1,0],tint:[.5,.55,.5]});}
  box(x-.4,y,z-.4,x+.4,y+.5,z+.4,'xgift',{tint:[.75,.2,.2]});cols.push([x-.5,y,z-.5,x+.5,y+h*.8,z+.5]);
  for(let i=0;i<10;i++){const a=i*1.9,yy=y+.9+(i/10)*h*.6,r=h*.3*(1-(yy-y)/(h*1.1))+.05;ball(x+lean*(yy-y)*.22/h*2.5+Math.cos(a)*r,yy,z+Math.sin(a)*r,.12,OC[i%5]);}
  star(x+lean*.6,y+h*1.02,z,.22,[1,.85,.35],1.3);}
xtree(18,0,7,3.4,0);xtree(46,0,17.2,2.8,.6);xtree(70,0,7,3.8,-.4);xtree(-6,0,17.5,2.6,.5);xtree(-13.5,5,12,2.4,0);xtree(24.5,5,-15.5,2.2,.4);DYN='l3';xtree(77.5,10,12,3,-.5);xtree(39.5,10,-15.5,2.6,0);DYN='';
const bench=(x,z,rot)=>{const w=rot?[.45,1.4]:[1.4,.45];box(x-w[0],.42,z-w[1],x+w[0],.52,z+w[1],'wooddark');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(s=>box(x+s[0]*(w[0]-.12)-.05,0,z+s[1]*(w[1]-.12)-.05,x+s[0]*(w[0]-.12)+.05,.42,z+s[1]*(w[1]-.12)+.05,'metal',{nc:1}));};
bench(12,12,0);bench(26,12,0);bench(40,15,0);bench(52,7,0);bench(76,15,1);bench(-2,7,0);bench(26,-10,1);bench(38,-10,1);
const planter=(x,z)=>{box(x-.7,0,z-.7,x+.7,.7,z+.7,'plaster',{tint:[.65,.62,.58]});face(0,1,x,z-.8,z+.8,.7,2.2,'fern',{fit:true});face(2,1,z,x-.8,x+.8,.7,2.2,'fern',{fit:true});};
planter(-10,7);planter(6,17.5);planter(28,17.5);planter(36,17.5);planter(60,17.5);planter(74,7);
function cutout(x,z,dir,ax,tex,h){const w=h*.8,lean=.18;if(ax===2){poly([[x-w/2,0,z],[x+w/2,0,z],[x+w/2,h,z-dir*lean],[x-w/2,h,z-dir*lean]],tex,{uvs:[[0,1],[1,1],[1,0],[0,0]],n:[0,.2,dir]});}
  else poly([[x,0,z-w/2],[x,0,z+w/2],[x-dir*lean,h,z+w/2],[x-dir*lean,h,z-w/2]],tex,{uvs:[[0,1],[1,1],[1,0],[0,0]],n:[dir,.2,0]});}
cutout(-0.3,1.2,1,2,'cutdeer',1.5);cutout(16.3,1.2,1,2,'cutsnow',1.4);cutout(55.7,22.8,-1,2,'cutcane',1.5);cutout(63.7,1.2,1,2,'cutsnow',1.3);cutout(23.2,-9,1,0,'cutdeer',1.5);cutout(40.8,-14,-1,0,'cutcane',1.4);cutout(7.7,22.8,-1,2,'cutdeer',1.4);
cutout(31.7,1.2+5,1,2,'cutsnow',1.2);
// motes and drifting flecks in the court's light (drawn by the frame loop)
for(let i=0;i<260;i++)motesM.push({x:26+DX+rnd()*12,y:1+DY+rnd()*13,z:-12+rnd()*22,ph:rnd()*6.28,s:.018+rnd()*.03});
for(let i=0;i<420;i++)motesM.push({x:-11+DX+rnd()*86,y:1+DY+rnd()*13,z:6+rnd()*12,ph:rnd()*6.28,s:.016+rnd()*.028});
// moonlight: pale shafts slanting down from every skylight, a soft pool where each lands
{const MO={layer:'add',tint:[.55,.68,1],uvs:[[0,0],[1,0],[1,1],[0,1]]},dz=3.2,dx=1.6;
 const shaft=(x0,x1,z,e)=>{poly([[x0,14.9,z],[x1,14.9,z],[x1+dx,.06,z+dz],[x0+dx,.06,z+dz]],'shaft',Object.assign({e},MO));};
 [[0,14],[16,24],[42,50],[60,72]].forEach(([a,b])=>{[8.6,11.2,13.8].forEach((z,i)=>shaft(a+.3,b-.3,z,i===1?.42:.3));face(1,1,.04,a+dx,b+dx,8+dz,16+dz,'dot',{fit:true,layer:'add',e:.4,tint:[.5,.62,.95],cell:99});});
 [-13,-10,-7,-4].forEach((z,i)=>shaft(26.4,37.6,z,i%2?.38:.28));face(1,1,.04,26+dx,38+dx,-13+dz,-1+dz,'dot',{fit:true,layer:'add',e:.36,tint:[.5,.62,.95],cell:99});}
})(cols,light,box,face,poly,rod,rail);
