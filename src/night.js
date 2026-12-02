/* ================================================================ DREAM 03 · the crawlspace and the room under glass */
ZN.crawl={amb:[.035,.035,.04]};ZN.dome={amb:[.1,.12,.2],sun:[.22,.27,.42]};
mk('web',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(215,215,205,1)';x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.moveTo(0,0);x.lineTo(64,i*8);x.stroke();x.beginPath();x.moveTo(0,0);x.lineTo(i*8,64);x.stroke();}
  for(let r=10;r<80;r+=11){x.beginPath();x.arc(0,0,r,0,1.6);x.stroke();}x.clearRect(0,40,64,24);x.strokeStyle='rgba(215,215,205,1)';for(let i=0;i<6;i++){x.beginPath();x.moveTo(6+i*10,40-(i%2)*6);x.lineTo(4+i*10,52+(i*7)%10);x.stroke();}},{clamp:1});
mk('moon',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#e9e6d6';x.beginPath();x.arc(32,32,28,0,7);x.fill();x.fillStyle='#cfccbc';[[22,24,7],[40,38,9],[30,46,4],[44,20,4],[18,40,3]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill();});},{clamp:1});
mk('toyblock',32,32,(x,w,h)=>{const cs=['#c9453a','#3f78b5','#e0b23a','#4f9a55'],L='ABCD';for(let i=0;i<4;i++){const px=(i%2)*16,py=(i>>1)*16;x.fillStyle=cs[i];x.fillRect(px,py,16,16);x.fillStyle='#f1ead6';x.fillRect(px+2,py+2,12,12);x.fillStyle=cs[i];x.font='bold 11px Arial';x.fillText(L[i],px+4,py+12);}},{s:.28});
mk('books',64,32,(x,w,h)=>{fill(x,w,h,'#2b1c10');const cs=['#a5423a','#3d6f93','#d0a93f','#577f4b','#7c5a8e','#c9c2ad','#b86b38'];for(let i=1;i<w-1;){const bw=2+(rnd()*4|0),bh=20+(rnd()*9|0);x.fillStyle=cs[rnd()*cs.length|0];x.fillRect(i,h-1-bh,bw,bh);i+=bw+1;}},{clamp:1});
mk('rug',64,64,(x,w,h)=>{fill(x,w,h,'#7a3f3a');x.fillStyle='#d9c48a';x.fillRect(4,4,56,56);x.fillStyle='#3f5f7f';x.fillRect(8,8,48,48);x.fillStyle='#d9c48a';for(let i=0;i<5;i++)for(let j=0;j<5;j++)if((i+j)%2)x.fillRect(12+i*9,12+j*9,4,4);grain(x,w,h,400,.14);},{clamp:1});
mk('quilt',32,32,(x,w,h)=>{fill(x,w,h,'#34507c');x.fillStyle='#e6d98a';for(let i=0;i<6;i++){const px=3+(i*11)%28,py=4+(i*7)%26;x.fillRect(px,py,2,2);x.fillRect(px-1,py+.5,4,1);x.fillRect(px+.5,py-1,1,4);}grain(x,w,h,80,.1);},{s:.9});
mk('mwin',64,64,(x,w,h)=>{fill(x,w,h,'#5b5d66');grain(x,w,h,400,.12);x.fillStyle='#090b14';x.fillRect(20,10,24,40);x.fillStyle='#3d3f48';x.fillRect(31,10,2,40);x.fillRect(20,28,24,2);x.fillStyle='#77798a';x.fillRect(18,50,28,3);},{s:5});
const CF=-6.4+(-5.2),CC=-5.45+(-5.2),DX=99.8,DZ=-8.5,DR=7.9,DA=7.3;
ZONE='crawl';setZ('crawl');
light(70.4,-10.8,0,[.85,.58,.26],5);light(79.5,-10.8,0,[.22,.18,.13],4);light(79.5,-10.8,-6,[.1,.14,.26],5);light(84,-10.8,-8.5,[.13,.18,.34],6);light(90.6,-10.8,-8.5,[.3,.38,.68],6.5);
function crawl(night){
  setZ('crawl');const B='boards',T={tint:[.8,.76,.7]};
  box(69.25,CF-.3,-.5,80,CF,.5,'dirt');box(69.25,CC,-.5,80,CC+.3,.5,'joist');
  box(69.25,CF,-.8,79,CC,-.5,B,T);box(69.25,CF,.5,80.3,CC,.8,B,T);box(80,CF,-8,80.3,CC,.8,B,T);
  box(79,CF-.3,-9,80,CF,-.5,'dirt');box(79,CC,-9,80,CC+.3,-.5,'joist');box(78.7,CF,-8,79,CC,-.5,B,T);box(78.7,CF,-9.3,79,CC,-8,B,T);
  box(78.7,CF,-9.3,92.5,CC,-9,B,T);box(80,CF-.3,-9,92.5,CF,-8,'dirt');box(80,CC,-9,92.5,CC+.3,-8,'joist');box(80.3,CF,-8,92.5,CC,-7.7,B,T);
  if(night)box(68.95,CF,-.5,69.25,CC,.5,B,T);else box(92.5,CF,-9,92.8,CC,-8,B,T);
  const W={fit:true,e:.42};
  [70.9,73.6,77.2].forEach((x,i)=>face(0,1,x,-.5,.5,CC-.62,CC,'web',{fit:i%2?[1,0,0,1]:true,e:.42}));
  [-2.2,-5.1,-7.3].forEach((z,i)=>face(2,1,z,79,80,CC-.6,CC,'web',{fit:i%2?true:[1,0,0,1],e:.36}));
  [82.4,85.9,88.3,91].forEach((x,i)=>face(0,1,x,-9,-8,CC-.66,CC,'web',{fit:i%2?[1,0,0,1]:true,e:.4+i*.08,tint:[.8,.9,1.2]}));
  box(70.34,CC-.16,-.06,70.46,CC,.06,'white',{nc:1,e:1.5,tint:[1,.78,.4],nofog:1});
  box(72.2,CF,-.5,72.5,CF+.1,-.3,'concrete',{nc:1});box(75.4,CF,.28,75.8,CF+.12,.5,'concrete',{nc:1});box(79.55,CF,-3.6,80,CF+.14,-3.2,'cardboard',{nc:1,tint:[.6,.55,.5]});box(86.1,CF,-9,86.6,CF+.1,-8.8,'concrete',{nc:1});
  box(69.25,CC-.12,.42,80,CC-.06,.48,'metal',{nc:1,tint:[.6,.5,.4]});box(80.3,CC-.12,-8.08,92.5,CC-.06,-8.02,'metal',{nc:1,tint:[.6,.5,.4]});
}
useWorld('lake');crawl(false);
setZ('store');poly([[69.24,CF-.2,-2],[69.24,CF-.2,2],[69.24,CF+2.4,2],[69.24,CF+2.4,-2]],'dot',{layer:'add',e:.3,tint:[1,.72,.36],nofog:1,uvs:[[0,1],[1,1],[1,0],[0,0]]});

useWorld('night');crawl(true);
setZ('dome');
light(DX+4.25,CF+.55,DZ+1.75,[.65,.42,.16],3.6);
const dpt=(k,r)=>{const a=(k+.5)*Math.PI/8;return[DX+Math.cos(a)*r,DZ+Math.sin(a)*r];},VR=DA/Math.cos(Math.PI/16);
// floor, knee wall with the little door, the tower under it
for(let k=0;k<16;k++){const a=dpt(k,VR),b=dpt(k+1,VR);  const o=dpt(k,8.1),p=dpt(k+1,8.1);poly([[a[0],CF+.02,a[1]],[b[0],CF+.02,b[1]],[p[0],CF+.02,p[1]],[o[0],CF+.02,o[1]]],'metal',{n:[0,1,0],tint:[.5,.55,.7]});
  const nx=DX-(a[0]+b[0])/2,nz=DZ-(a[1]+b[1])/2,nl=Math.hypot(nx,nz),N=[nx/nl,0,nz/nl],ON=[-N[0],0,-N[2]];
  if(k===7){const x=a[0];DYN='crawlSeal';poly([[x,CF,-9],[x,CF,-8],[x,CC,-8],[x,CC,-9]],'woodpanel',{n:N,uvs:[[-4.5,-CF/2],[-4,-CF/2],[-4,-CC/2],[-4.5,-CC/2]]});DYN='';[[b[1],-9,CF,CF+1.35],[-8,a[1],CF,CF+1.35],[-9,-8,CC,CF+1.35]].forEach(q=>poly([[x,q[2],q[0]],[x,q[2],q[1]],[x,q[3],q[1]],[x,q[3],q[0]]],'woodpanel',{n:N,uvs:[[q[0]/2,-q[2]/2],[q[1]/2,-q[2]/2],[q[1]/2,-q[3]/2],[q[0]/2,-q[3]/2]]}));
    const X=o[0];[[p[1],-9.3,CF-20,CF+.02],[-7.7,o[1],CF-20,CF+.02],[-9.3,-7.7,CF-20,CF-.3]].forEach(q=>poly([[X,q[2],q[0]],[X,q[2],q[1]],[X,q[3],q[1]],[X,q[3],q[0]]],'mwin',{n:ON,tint:[.6,.64,.76],uvs:[[q[0]/5,-q[2]/5],[q[1]/5,-q[2]/5],[q[1]/5,-q[3]/5],[q[0]/5,-q[3]/5]]}));}
  else{poly([[a[0],CF,a[1]],[b[0],CF,b[1]],[b[0],CF+1.35,b[1]],[a[0],CF+1.35,a[1]]],'woodpanel',{n:N,uvs:[[k*1.5,0],[k*1.5+1.5,0],[k*1.5+1.5,-.7],[k*1.5,-.7]]});
    ((o[0]>DX&&Math.min(o[1],p[1])<DZ-3.4&&Math.max(o[1],p[1])>DZ-5.2)?[[CF-20,CF-12.4],[CF-9.3,CF+.02]]:[[CF-20,CF+.02]]).forEach(q=>poly([[o[0],q[0],o[1]],[p[0],q[0],p[1]],[p[0],q[1],p[1]],[o[0],q[1],o[1]]],'mwin',{n:ON,tint:[.6,.64,.76],uvs:[[k*.7,-q[0]/5],[k*.7+.7,-q[0]/5],[k*.7+.7,-q[1]/5],[k*.7,-q[1]/5]]}));}
  poly([[a[0]-N[0]*.16,CF+1.35,a[1]-N[2]*.16],[b[0]-N[0]*.16,CF+1.35,b[1]-N[2]*.16],[p[0],CF+1.35,p[1]],[o[0],CF+1.35,o[1]]],'wooddark',{n:[0,1,0]});}
{const H=[DX+.2,DZ-4.9,DX+4.6,DZ-3.7];for(let x=-8;x<8;x++)for(let z=-8;z<8;z++){if(Math.hypot(x+.5,z+.5)>7.75)continue;plane(1,CF,DX+x,DX+x+1,DZ+z,DZ+z+1,'wood',{s:1.2},[H]);}slabCol(CF-.3,CF,DX-9,DX+9,DZ-9,DZ+9,H);}
let crawlCol=[92.1,-999,-9.1,92.75,-999,-7.9];cols.push(crawlCol);
for(let k=0;k<56;k++){const a=k/56*6.28318,px=DX+Math.cos(a)*7.62,pz=DZ+Math.sin(a)*7.62;if(px<DX&&Math.abs(pz-DZ)<.92)continue;cols.push([px-.42,CF,pz-.42,px+.42,CF+3,pz+.42]);}
DYN='crawlDoor';box(92.52,CF,-7.95,92.58,CC-.02,-7.1,'wood',{nc:1,tint:[.9,.85,.8]});DYN='';
// the dome
{const t=(1+Math.sqrt(5))/2,IV=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],
  IF=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],
  nrm=v=>{const l=Math.hypot(v[0],v[1],v[2]);return[v[0]/l,v[1]/l,v[2]/l];},NF=3,tris=[],DC=CF+1.35,Wp=v=>[DX+v[0]*DR,DC+v[1]*DR,DZ+v[2]*DR],seen={};
 IF.forEach(f=>{const A=IV[f[0]],Bv=IV[f[1]],Cv=IV[f[2]],pt=(i,j)=>{const k=NF-i-j;return nrm([0,1,2].map(q=>(A[q]*k+Bv[q]*i+Cv[q]*j)/NF));};
   for(let i=0;i<NF;i++)for(let j=0;j<NF-i;j++){tris.push([pt(i,j),pt(i+1,j),pt(i,j+1)]);if(i+j<NF-1)tris.push([pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]);}});
 // cut the dome off level with the sill, so nothing of it hangs below the floor
 const noStrut={},ekey=(a,b)=>{const ka=a.map(v=>v.toFixed(3)).join(),kb=b.map(v=>v.toFixed(3)).join();return ka<kb?ka+'|'+kb:kb+'|'+ka;};
 {const out=[];tris.forEach(tr=>{const pg=[];for(let i=0;i<3;i++){const p=tr[i],q=tr[(i+1)%3];if(p[1]>=0)pg.push(p);if((p[1]>=0)!==(q[1]>=0)){const k=p[1]/(p[1]-q[1]);pg.push([p[0]+(q[0]-p[0])*k,0,p[2]+(q[2]-p[2])*k]);}}
   if(pg.length<3)return;for(let i=1;i+1<pg.length;i++){out.push([pg[0],pg[i],pg[i+1]]);if(i>1)noStrut[ekey(pg[0],pg[i])]=1;}});tris.length=0;out.forEach(t=>tris.push(t));}
 {const Wq=v=>[DX+v[0]*(DR-.07),DC+v[1]*(DR-.07),DZ+v[2]*(DR-.07)],mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];let nweb=0;
   tris.forEach((tr,ti)=>{const cy=(tr[0][1]+tr[1][1]+tr[2][1])/3;if(cy<.04||cy>.5||ti%5!==0||nweb>11)return;nweb++;const o=tr.slice().sort((p,q)=>p[1]-q[1]),A=Wq(o[0]),B=Wq(o[1]),Cc=Wq(o[2]),k=.38+rnd()*.2,m=mix(A,B,k*.6);
     poly([A,mix(A,B,k),mix(A,Cc,k)],'web',{e:.55,tint:[.8,.9,1.2],uvs:[[0,0],[.92,0],[0,.92]]});
     const dl=.35+rnd()*.5;poly([m,[m[0]+.015,m[1],m[2]+.015],[m[0]+.015,m[1]-dl,m[2]+.015],[m[0],m[1]-dl,m[2]]],'white',{e:.32,tint:[.8,.9,1.2],uvs:[[0,0],[1,0],[1,1],[0,1]]});});}
 tris.forEach(tr=>{if(Math.max(tr[0][1],tr[1][1],tr[2][1])<-.02)return;const P3=tr.map(Wp);
   poly(P3,'glass',{layer:'a',e:1,tint:[.6,.72,1.05],uvs:[[0,0],[1,0],[0,1]]});
   for(let i=0;i<3;i++){const a=tr[i],b=tr[(i+1)%3],ka=a.map(v=>v.toFixed(3)).join(),kb=b.map(v=>v.toFixed(3)).join(),key=ka<kb?ka+'|'+kb:kb+'|'+ka;if(seen[key]||noStrut[key])continue;seen[key]=1;
     const pa=Wp(a),pb=Wp(b),d=[pb[0]-pa[0],pb[1]-pa[1],pb[2]-pa[2]],r=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],s=nrm([d[1]*r[2]-d[2]*r[1],d[2]*r[0]-d[0]*r[2],d[0]*r[1]-d[1]*r[0]]).map(v=>v*.05);
     poly([[pa[0]-s[0],pa[1]-s[1],pa[2]-s[2]],[pa[0]+s[0],pa[1]+s[1],pa[2]+s[2]],[pb[0]+s[0],pb[1]+s[1],pb[2]+s[2]],[pb[0]-s[0],pb[1]-s[1],pb[2]-s[2]]],'white',{e:1,tint:[.4,.46,.62],uvs:[[0,0],[1,0],[1,1],[0,1]]});}});
 // night sky
 for(let i=0;i<420;i++){let d=nrm([rnd()*2-1,rnd()*1.15-.15,rnd()*2-1]);const warm=i<9;if(warm)d=nrm([rnd()*2-1,-.035-rnd()*.02,rnd()*2-1]);
   const c=[DX+d[0]*430,DC+d[1]*430,DZ+d[2]*430],u=nrm([d[2],0,-d[0]]),v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],s=warm?1.3:.55+rnd()*rnd()*rnd()*2.4,b=warm?1:.45+rnd()*.55;
   poly([[c[0]-u[0]*s-v[0]*s,c[1]-u[1]*s-v[1]*s,c[2]-u[2]*s-v[2]*s],[c[0]+u[0]*s-v[0]*s,c[1]+u[1]*s-v[1]*s,c[2]+u[2]*s-v[2]*s],[c[0]+u[0]*s+v[0]*s,c[1]+u[1]*s+v[1]*s,c[2]+u[2]*s+v[2]*s],[c[0]-u[0]*s+v[0]*s,c[1]-u[1]*s+v[1]*s,c[2]-u[2]*s+v[2]*s]],'white',{e:1,nofog:1,tint:warm?[1,.7,.35]:[b*.9,b*.95,b],uvs:[[0,0],[1,0],[1,1],[0,1]]});}
 {const d=nrm([.5,.42,-.76]),c=[DX+d[0]*420,DC+d[1]*420,DZ+d[2]*420],u=nrm([d[2],0,-d[0]]),v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],s=19;
   poly([[c[0]-u[0]*s-v[0]*s,c[1]-u[1]*s-v[1]*s,c[2]-u[2]*s-v[2]*s],[c[0]+u[0]*s-v[0]*s,c[1]+u[1]*s-v[1]*s,c[2]+u[2]*s-v[2]*s],[c[0]+u[0]*s+v[0]*s,c[1]+u[1]*s+v[1]*s,c[2]+u[2]*s+v[2]*s],[c[0]-u[0]*s+v[0]*s,c[1]-u[1]*s+v[1]*s,c[2]-u[2]*s+v[2]*s]],'moon',{e:1,nofog:1,uvs:[[0,1],[1,1],[1,0],[0,0]]});}}
// the mansion below, and its grounds
{const RT={tint:[.5,.55,.72]},WT2={nc:1,tint:[.6,.64,.76],cell:6},G=CF-20;
 {const BT=CF+1.3,MO={tint:[.6,.64,.76],cell:6};face(1,1,BT,66,92.05,-13,4,'metal',{tint:[.5,.55,.7],cell:5});face(2,-1,-13,66,92.05,G,BT,'mwin',MO);face(2,1,4,66,92.05,G,BT,'mwin',MO);face(0,-1,66,-13,4,G,BT,'mwin',MO);face(0,1,92.05,-13,-9.3,G,BT,'mwin',MO);face(0,1,92.05,-7.7,4,G,BT,'mwin',MO);face(0,1,92.05,-9.3,-7.7,G,CF-.3,'mwin',MO);}
 box(70,CF+1.3,-11,71.2,CF+4.2,-9.8,'concrete',{nc:1,tint:[.7,.6,.6]});box(84,CF+1.3,1.2,85.2,CF+3.8,2.4,'concrete',{nc:1,tint:[.7,.6,.6]});
 const wing=(x0,x1,z0,z1,alongX)=>{const ye=CF-8,yr=CF-3,MO={tint:[.6,.64,.76],cell:6};face(2,-1,z0,x0,x1,G,ye,'mwin',MO);face(2,1,z1,x0,x1,G,ye,'mwin',MO);face(0,1,x1,z0,z1,G,ye,'mwin',MO);
   if(alongX){const M2={tint:MO.tint};face(0,-1,x0,z0,DZ-7,G,ye,'mwin',MO);face(0,-1,x0,DZ-1,z1,G,ye,'mwin',MO);face(0,-1,x0,DZ-7,DZ-5.2,G,ye,'mwin',M2);face(0,-1,x0,DZ-3.4,DZ-1,G,ye,'mwin',M2);face(0,-1,x0,DZ-5.2,DZ-3.4,G,CF-12.4,'mwin',M2);face(0,-1,x0,DZ-5.2,DZ-3.4,CF-9.3,ye,'mwin',M2);}else face(0,-1,x0,z0,z1,G,ye,'mwin',MO);
   if(alongX){const zm=(z0+z1)/2;poly([[x0,ye,z0-.6],[x1,ye,z0-.6],[x1,yr,zm],[x0,yr,zm]],'shingle',{n:[0,.85,-.5],tint:RT.tint,uvs:[[0,3],[14,3],[14,0],[0,0]]});poly([[x0,ye,z1+.6],[x1,ye,z1+.6],[x1,yr,zm],[x0,yr,zm]],'shingle',{n:[0,.85,.5],tint:RT.tint,uvs:[[0,3],[14,3],[14,0],[0,0]]});
     [x0,x1].forEach(x=>poly([[x,ye,z0],[x,ye,z1],[x,yr,zm]],'mwin',{n:[x===x0?-1:1,0,0],tint:[.6,.64,.76],uvs:[[0,0],[3.6,0],[1.8,-1]]}));box(x1-6,yr-1,zm-.6,x1-4.8,yr+2.4,zm+.6,'concrete',{nc:1,tint:[.7,.6,.6]});}
   else{const xm=(x0+x1)/2;poly([[x0-.6,ye,z0],[x0-.6,ye,z1],[xm,yr,z1],[xm,yr,z0]],'shingle',{n:[-.5,.85,0],tint:RT.tint,uvs:[[0,3],[14,3],[14,0],[0,0]]});poly([[x1+.6,ye,z0],[x1+.6,ye,z1],[xm,yr,z1],[xm,yr,z0]],'shingle',{n:[.5,.85,0],tint:RT.tint,uvs:[[0,3],[14,3],[14,0],[0,0]]});
     [z0,z1].forEach(z=>poly([[x0,ye,z],[x1,ye,z],[xm,yr,z]],'mwin',{n:[0,0,z===z0?-1:1],tint:[.6,.64,.76],uvs:[[0,0],[3.6,0],[1.8,-1]]}));box(xm-.6,yr-1,z0+5,xm+.6,yr+2.4,z0+6.2,'concrete',{nc:1,tint:[.7,.6,.6]});}};
 wing(DX+7,DX+52,DZ-9,DZ+9,true);wing(DX-9,DX+9,DZ+7,DZ+46,false);wing(DX-9,DX+9,DZ-50,DZ-7,false);
 face(1,1,G,-160,360,-270,250,'grass',{e:.2,tint:[.42,.55,.8],cell:65});
 for(let i=0;i<150;i++){const a=rnd()*6.28318,r=62+rnd()*150,x=DX+Math.cos(a)*r,z=DZ+Math.sin(a)*r,s=.1+rnd()*.07;tree(x,G,z,13+rnd()*11,[s*.7,s,s*1.5]);}}
// the bedroom: a big bed left unmade, toys where they were dropped
{const F=CF,WH={tint:[.95,.95,1.05]};
 face(1,1,F+.004,DX-2.6,DX+1.4,DZ-2,DZ+2,'rug',{fit:true,layer:'d'});
 box(DX+2,F,DZ-1.3,DX+4.6,F+.42,DZ+1.3,'wood',WH);box(DX+2.02,F+.42,DZ-1.28,DX+4.58,F+.68,DZ+1.28,'white',{nc:1,tint:[.86,.86,.9]});box(DX+4.6,F,DZ-1.4,DX+4.78,F+1.55,DZ+1.4,'wood',WH);box(DX+1.9,F,DZ-1.4,DX+2,F+.8,DZ+1.4,'wood',{nc:1,tint:[.95,.95,1.05]});
 box(DX+2.3,F+.68,DZ-.9,DX+3.5,F+.86,DZ+.2,'quilt',{nc:1});box(DX+2.9,F+.68,DZ+.1,DX+3.9,F+.95,DZ+.95,'quilt',{nc:1,tint:[.9,.9,.9]});box(DX+2.1,F+.68,DZ+.5,DX+2.8,F+.8,DZ+1.2,'quilt',{nc:1,tint:[1.1,1.1,1.1]});
 poly([[DX+2.2,F+.7,DZ-1.3],[DX+3.7,F+.7,DZ-1.3],[DX+3.5,F+.03,DZ-2.25],[DX+1.9,F+.03,DZ-2.05]],'quilt',{uvs:[[0,0],[2,0],[2,1.4],[0,1.4]]});
 box(DX+3.95,F+.68,DZ-1.1,DX+4.5,F+.84,DZ-.35,'white',{nc:1,tint:[.95,.95,1]});box(DX+3.8,F+.68,DZ+.2,DX+4.45,F+.82,DZ+.8,'white',{nc:1,tint:[.9,.9,.96]});box(DX+1.2,F,DZ+1.5,DX+1.8,F+.14,DZ+2.05,'white',{nc:1,tint:[.9,.9,.96]});
 box(DX+4.1,F,DZ+1.55,DX+4.5,F+.45,DZ+1.95,'wood',WH);box(DX+4.2,F+.45,DZ+1.65,DX+4.4,F+.63,DZ+1.85,'white',{nc:1,e:1.3,tint:[1,.72,.36]});
 // blocks
 [[-1.6,.4],[-1.42,.52],[-1.5,.46,.14],[-.4,-1.1],[.3,.9],[-2.2,-.9],[.9,-.3],[-.9,1.4],[-1.05,1.52],[1.6,2.4],[-3.3,.2]].forEach(b=>{const y=F+(b[2]||0);box(DX+b[0],y,DZ+b[1],DX+b[0]+.14,y+.14,DZ+b[1]+.14,'toyblock',{nc:1});});
 // train
 [[0,'#'],[.3],[.58]].forEach((c,i)=>{const x=DX-.2+c[0],z=DZ-.55;box(x,F+.03,z,x+.24,F+.15+(i?0:.08),z+.13,'white',{nc:1,tint:i===0?[.75,.2,.18]:i===1?[.2,.4,.7]:[.8,.65,.2]});box(x+.02,F,z-.01,x+.08,F+.06,z+.14,'white',{nc:1,tint:[.1,.1,.1]});box(x+.16,F,z-.01,x+.22,F+.06,z+.14,'white',{nc:1,tint:[.1,.1,.1]});});
 box(DX-.12,F+.23,DZ-.52,DX-.06,F+.31,DZ-.46,'white',{nc:1,tint:[.1,.1,.1]});
 // bear, slumped against the bed
 {const bx=DX+1.55,bz=DZ-.5,BR={nc:1,tint:[.55,.38,.22]};box(bx,F,bz,bx+.26,F+.3,bz+.26,'white',BR);box(bx+.03,F+.3,bz+.03,bx+.23,F+.5,bz+.23,'white',BR);box(bx+.01,F+.47,bz+.09,bx+.07,F+.55,bz+.17,'white',BR);box(bx+.19,F+.47,bz+.09,bx+.25,F+.55,bz+.17,'white',BR);
  box(bx-.16,F,bz+.02,bx,F+.09,bz+.11,'white',BR);box(bx-.16,F,bz+.15,bx,F+.09,bz+.24,'white',BR);box(bx+.02,F+.34,bz+.12,bx+.04,F+.37,bz+.14,'white',{nc:1,tint:[.05,.05,.05]});}
 // rocking horse
 {const hx=DX-3.6,hz=DZ-2.4,HC={nc:1,tint:[.8,.74,.62]};box(hx,F+.34,hz,hx+.75,F+.58,hz+.22,'white',HC);box(hx+.62,F+.5,hz+.03,hx+.82,F+.92,hz+.19,'white',HC);box(hx+.74,F+.8,hz+.03,hx+1.0,F+.94,hz+.19,'white',HC);
  box(hx+.08,F+.06,hz+.02,hx+.14,F+.34,hz+.2,'white',HC);box(hx+.6,F+.06,hz+.02,hx+.66,F+.34,hz+.2,'white',HC);box(hx-.2,F,hz-.02,hx+1.0,F+.06,hz+.04,'white',{nc:1,tint:[.6,.2,.18]});box(hx-.2,F,hz+.18,hx+1.0,F+.06,hz+.24,'white',{nc:1,tint:[.6,.2,.18]});cols.push([hx-.2,F,hz-.02,hx+1,F+.9,hz+.24]);}
 // toy chest, table and chairs, bookshelf, dollhouse
 box(DX-4.9,F,DZ+2.6,DX-3.8,F+.5,DZ+3.3,'wood',{tint:[.7,.85,1.1]});poly([[DX-4.9,F+.5,DZ+3.3],[DX-3.8,F+.5,DZ+3.3],[DX-3.8,F+1.1,DZ+3.6],[DX-4.9,F+1.1,DZ+3.6]],'wood',{tint:[.7,.85,1.1],uvs:[[0,0],[1,0],[1,.6],[0,.6]]});
 box(DX-4.6,F+.5,DZ+2.8,DX-4.3,F+.62,DZ+3.1,'toyblock',{nc:1});box(DX-4.2,F+.5,DZ+2.75,DX-3.95,F+.7,DZ+2.95,'white',{nc:1,tint:[.7,.25,.5]});
 box(DX-1.5,F+.44,DZ+3.4,DX-.5,F+.5,DZ+4.4,'wood',WH);box(DX-1.06,F,DZ+3.84,DX-.94,F+.44,DZ+3.96,'wood',{nc:1});cols.push([DX-1.5,F,DZ+3.4,DX-.5,F+.5,DZ+4.4]);
 [[DX-2.1,DZ+3.7],[DX-.3,DZ+3.9]].forEach(p=>{box(p[0],F,p[1],p[0]+.34,F+.28,p[1]+.34,'wood',WH);});box(DX-1.2,F+.5,DZ+3.7,DX-1.08,F+.58,DZ+3.82,'white',{nc:1,tint:[.9,.9,1]});box(DX-.9,F+.5,DZ+4,DX-.8,F+.56,DZ+4.1,'white',{nc:1,tint:[.9,.9,1]});
 box(DX-2.6,F,DZ-6.3,DX+.6,F+1,DZ-5.9,'wood',WH);[F+.12,F+.56].forEach(y=>face(2,1,DZ-5.895,DX-2.5,DX+.5,y,y+.38,'books',{layer:'d',fit:true}));
 box(DX+2.2,F,DZ+4.2,DX+3.4,F+.8,DZ+5,'white',{tint:[.8,.76,.7]});poly([[DX+2.1,F+.8,DZ+4.1],[DX+3.5,F+.8,DZ+4.1],[DX+3.5,F+1.25,DZ+4.6],[DX+2.1,F+1.25,DZ+4.6]],'shingle',{tint:[.8,.5,.5],uvs:[[0,1],[2,1],[2,0],[0,0]]});poly([[DX+2.1,F+.8,DZ+5.1],[DX+3.5,F+.8,DZ+5.1],[DX+3.5,F+1.25,DZ+4.6],[DX+2.1,F+1.25,DZ+4.6]],'shingle',{tint:[.8,.5,.5],uvs:[[0,1],[2,1],[2,0],[0,0]]});
 [[2.35,.15],[2.9,.15],[2.35,.5],[2.9,.5]].forEach(w=>face(2,-1,DZ+4.195,DX+w[0],DX+w[0]+.22,F+w[1],F+w[1]+.22,'white',{layer:'d',tint:[.1,.12,.2]}));
 // telescope by the glass, and a mobile hanging from the top of the dome
 {const tx=DX+.5,tz=DZ+5.6,TC={e:1,tint:[.3,.32,.4],uvs:[[0,0],[1,0],[1,1],[0,1]]};[[-.35,-.3],[.35,-.3],[0,.4]].forEach(l=>poly([[tx+l[0],F,tz+l[1]],[tx+l[0]+.04,F,tz+l[1]],[tx+.02,F+1.1,tz],[tx-.02,F+1.1,tz]],'white',TC));
  poly([[tx-.06,F+1.02,tz-.5],[tx+.06,F+1.02,tz-.5],[tx+.06,F+1.5,tz+.45],[tx-.06,F+1.5,tz+.45]],'white',{e:1,tint:[.55,.45,.2],uvs:TC.uvs});poly([[tx,F+.96,tz-.5],[tx,F+1.08,tz-.5],[tx,F+1.56,tz+.45],[tx,F+1.44,tz+.45]],'white',{e:1,tint:[.5,.4,.18],uvs:TC.uvs});cols.push([tx-.3,F,tz-.3,tx+.3,F+1.4,tz+.3]);}
 box(DX-.01,F+5.2,DZ-.01,DX+.01,F+8.7,DZ+.01,'white',{nc:1,tint:[.4,.4,.5]});box(DX-.7,F+5.18,DZ-.01,DX+.7,F+5.2,DZ+.01,'white',{nc:1,tint:[.4,.4,.5]});box(DX-.01,F+5.18,DZ-.7,DX+.01,F+5.2,DZ+.7,'white',{nc:1,tint:[.4,.4,.5]});
 [[-.7,0,.5],[.7,0,.8],[0,-.7,.65],[0,.7,.4]].forEach((m,i)=>{box(DX+m[0]-.005,F+5.2-m[2],DZ+m[1]-.005,DX+m[0]+.005,F+5.2,DZ+m[1]+.005,'white',{nc:1,tint:[.4,.4,.5]});face(2,1,DZ+m[1],DX+m[0]-.13,DX+m[0]+.13,F+5.2-m[2]-.26,F+5.2-m[2],i%2?'moon':'dot',{fit:true,e:1,tint:i%2?[.9,.85,.6]:[1,.9,.5]});});

}
