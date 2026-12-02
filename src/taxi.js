/* ================================================================ DREAM 14 · the taxi */
ZN.taxi={amb:[.085,.09,.125],sun:[.025,.025,.035]};ZN.txtown={amb:[.13,.13,.17],sun:[.03,.03,.045]};ZN.txcar={amb:[.3,.3,.3]};
mk('txsnow',64,64,(x,w,h)=>{fill(x,w,h,'#d4dae4');for(let i=0;i<500;i++){const v=200+rnd()*55|0;x.fillStyle=`rgba(${v-20},${v-10},${v},${.3+rnd()*.4})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*3|0),1);}},{s:3});
mk('txroad',64,64,(x,w,h)=>{fill(x,w,h,'#3d4046');grain(x,w,h,700,.12);for(let i=0;i<14;i++){x.fillStyle=`rgba(225,230,238,${.25+rnd()*.35})`;x.fillRect(rnd()*w|0,rnd()*h|0,6+rnd()*20|0,2+rnd()*5|0);}
  x.fillStyle='rgba(205,175,70,.55)';x.fillRect(31,0,2,26);x.fillStyle='rgba(225,230,238,.5)';x.fillRect(0,0,3,h);x.fillRect(61,0,3,h);},{s:7.5});
mk('txrock',64,64,(x,w,h)=>{fill(x,w,h,'#4b4f56');grain(x,w,h,800,.16);for(let i=0;i<22;i++){x.fillStyle=`rgba(225,230,240,${.4+rnd()*.4})`;x.fillRect(rnd()*w|0,rnd()*h|0,6+rnd()*18|0,2+rnd()*3|0);}},{s:4});
mk('spine',64,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#3a2a1c';x.fillRect(30,96,4,32);for(let k=6;k>=0;k--){const ay=4+k*13,hw=7+k*3.6;x.fillStyle=k%2?'#1f3626':'#27432f';x.beginPath();x.moveTo(32,ay);
  for(let i=0;i<=6;i++){const px=32-hw+i*hw/3;x.lineTo(px,ay+30-(i%2?5:0));}x.closePath();x.fill();x.fillStyle='rgba(235,240,248,.85)';x.beginPath();x.moveTo(32,ay);x.lineTo(32-hw*.8,ay+22);x.lineTo(32+hw*.8,ay+22);x.closePath();x.fill();}},{clamp:1});
mk('taxisign',64,16,(x,w,h)=>{fill(x,w,h,'#f4e7a0');x.fillStyle='#1a1a1a';x.font='bold 13px Arial';x.textAlign='center';x.fillText('TAXI',32,13);},{clamp:1});
mk('txsign1',64,32,(x,w,h)=>{fill(x,w,h,'#1d5d36');x.strokeStyle='#e8efe8';x.strokeRect(2,2,60,28);x.fillStyle='#e8efe8';x.font='bold 9px Arial';x.textAlign='center';x.fillText('WEIGH SCALE',32,14);x.fillText('CLOSED',32,25);},{clamp:1});
mk('txsign2',64,32,(x,w,h)=>{fill(x,w,h,'#1d5d36');x.strokeStyle='#e8efe8';x.strokeRect(2,2,60,28);x.fillStyle='#e8efe8';x.font='bold 9px Arial';x.textAlign='center';x.fillText('VIEWPOINT',32,14);x.fillText('2 km',32,25);},{clamp:1});
mk('txsign3',64,32,(x,w,h)=>{fill(x,w,h,'#e8c83a');x.fillStyle='#111';x.font='bold 8px Arial';x.textAlign='center';x.fillText('CHAINS',32,12);x.fillText('REQUIRED',32,22);},{clamp:1});
mk('txmotel',64,48,(x,w,h)=>{fill(x,w,h,'#120a0e');x.font='bold 16px Arial';x.textAlign='center';x.fillStyle='#ff3a4a';x.fillText('MOTEL',32,20);x.font='bold 9px Arial';x.fillStyle='#ff7ad0';x.fillText('VAC NCY',32,38);},{clamp:1});
mk('txshop',64,64,(x,w,h)=>{fill(x,w,h,'#3c342e');x.fillStyle='#ffcf7a';x.fillRect(6,22,52,30);x.fillStyle='#e0a050';for(let i=0;i<8;i++)x.fillRect(8+i*6.4,24,3,26);x.fillStyle='#3c342e';x.fillRect(31,22,2,30);x.fillStyle='#6a3a2a';x.fillRect(4,6,56,12);},{clamp:1});
mk('txdark',64,64,(x,w,h)=>{fill(x,w,h,'#3c342e');x.fillStyle='#141a22';x.fillRect(6,22,52,30);x.fillStyle='#3c342e';x.fillRect(31,22,2,30);x.fillStyle='#4a3a32';x.fillRect(4,6,56,12);},{clamp:1});
mk('carved',64,64,(x,w,h)=>{fill(x,w,h,'#5a3b22');for(let i=0;i<60;i++){x.strokeStyle=`rgba(${rnd()<.5?'30,18,8':'120,84,52'},.6)`;x.beginPath();const px=rnd()*w,py=rnd()*h;x.moveTo(px,py);x.lineTo(px+rnd()*10-5,py+6+rnd()*10);x.stroke();}},{s:.8});
mk('vinyl',32,32,(x,w,h)=>{fill(x,w,h,'#3a2c24');grain(x,w,h,200,.12);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<32;i+=8)x.fillRect(0,i,w,1);},{s:.6});

// ---- the road: a long run down the mountain, built from straights and curves
var TXSEG=[[400,0],[150,1/75],[90,0],[170,-1/55],[60,0],[220,1/110],[140,-1/48],[80,0],[160,1/60],[120,-1/90],[200,0],[150,1/52],[100,-1/70],[160,0],[140,-1/60],[120,1/85],[180,0]];
{let h=0;for(const q of TXSEG)h+=q[0]*q[1];TXSEG.push([140,-h/140],[360,0]);}
var TXN=TXSEG.reduce((a,q)=>a+q[0],0),TX0=360,TXEND=TXN-200,TXPX=new Float32Array(TXN+2),TXPY=new Float32Array(TXN+2),TXPZ=new Float32Array(TXN+2),TXPH=new Float32Array(TXN+2),TXPK=new Float32Array(TXN+2),TXY0=100;
{const ss=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
 // curvature per metre, eased in and out of every bend so the car never snaps into a turn
 const K=new Float32Array(TXN);let i=0,c0=0;for(const q of TXSEG){for(let j=0;j<q[0];j++)K[i++]=q[1];}c0=TXN-360-140;
 const box=(A,w)=>{const B=new Float32Array(A.length);let acc=0;for(let j=0;j<A.length;j++){acc+=A[j];if(j>=w)acc-=A[j-w];B[j]=acc/Math.min(j+1,w);}const C=new Float32Array(A.length);for(let j=0;j<A.length;j++)C[j]=B[Math.min(A.length-1,j+(w>>1))];return C;};
 let S=box(box(K,36),36);let H=0;for(let j=0;j<TXN;j++)H+=S[j];for(let j=c0;j<c0+140;j++)S[j]-=H/140*Math.sin((j-c0)/140*Math.PI)*Math.PI/2;
 let x=0,z=0,h=0,y=TXY0;for(i=0;i<TXN;i++){TXPX[i]=x;TXPY[i]=y;TXPZ[i]=z;TXPH[i]=h;TXPK[i]=S[i];h+=S[i];x-=Math.sin(h);z-=Math.cos(h);y-=.032*ss(TX0+60,TX0+160,i)*(1-ss(2560,2660,i));}
 TXPX[i]=x;TXPY[i]=y;TXPZ[i]=z;TXPH[i]=h;TXPX[i+1]=x;TXPY[i+1]=y;TXPZ[i+1]=z-1;TXPH[i+1]=h;}
function txAt(s){s=Math.max(0,Math.min(TXN,s));const i=Math.floor(s),f=s-i,j=Math.min(TXN,i+1);return[TXPX[i]+(TXPX[j]-TXPX[i])*f,TXPY[i]+(TXPY[j]-TXPY[i])*f,TXPZ[i]+(TXPZ[j]-TXPZ[i])*f,TXPH[i]+(TXPH[j]-TXPH[i])*f];}
function txK(s){return TXPK[Math.max(0,Math.min(TXN,Math.floor(s)))];}
// where something sits: s along the road, lat to the right, up above the road
function txP(s,lat,up){const a=txAt(s),c=Math.cos(a[3]),sn=Math.sin(a[3]);return[a[0]+c*lat,a[1]+(up||0),a[2]-sn*lat];}
var TXE=txAt(TXEND),TXK=[TXE[0]+14,TXE[1]+1.05,TXE[2]],TXS=[4.8,TXY0,-TX0+.4,Math.PI*.88];
const TXBR=[2030,2100],TXSH=[1640,1740],TXTN=[2600,2680];
function txProf(s,lat){const ss=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
  const town=ss(TXTN[0],TXTN[1],s),br=ss(TXBR[0]-25,TXBR[0],s)*(1-ss(TXBR[1],TXBR[1]+25,s));
  const DROP=[[5.75,0],[6.4,-.3],[9,-10],[22,-34],[60,-80]],WALL=[[5.75,0],[6.6,.5],[9,8],[16,22],[60,48]];
  const L=Math.abs(lat),pf=P=>{if(L<=P[0][0])return 0;for(let i=1;i<P.length;i++)if(L<=P[i][0]){const k=(L-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1]+(P[i][1]-P[i-1][1])*k;}return P[P.length-1][1];};
  let v=lat>0?pf(DROP):pf(DROP)*br+pf(WALL)*(1-br);return v*(1-town);}
useWorld('taxi');setZ('taxi');cols.push([-6,TXY0-1,-TX0-30,6.2,TXY0,-TX0+30]);
{const ST=5,LAT=[-60,-16,-9,-6.6,-5.75,-3.75,3.75,5.75,6.4,9,22,60],TX={snow:'txsnow',rock:'txrock',road:'txroad'};
 for(let s=0;s<TXN;s+=ST){const s1=Math.min(TXN,s+ST);
   for(let k=0;k<LAT.length-1;k++){const a=LAT[k],b=LAT[k+1],road=a===-3.75,tex=road?'txroad':(Math.abs(a)>=5.75||Math.abs(b)>5.75)&&a<0&&!(s>TXTN[0])&&!(s>TXBR[0]-20&&s<TXBR[1]+20)&&b<-6?'txrock':'txsnow';
     const p=[txP(s,a,txProf(s,a)),txP(s1,a,txProf(s1,a)),txP(s1,b,txProf(s1,b)),txP(s,b,txProf(s,b))];
     const uv=road?[[0,-s/7.5],[0,-s1/7.5],[1,-s1/7.5],[1,-s/7.5]]:[[s/3,-(Math.abs(a)+Math.abs(txProf(s,a)))/3],[s1/3,-(Math.abs(a)+Math.abs(txProf(s1,a)))/3],[s1/3,-(Math.abs(b)+Math.abs(txProf(s1,b)))/3],[s/3,-(Math.abs(b)+Math.abs(txProf(s,b)))/3]];
     if(road&&s>TXBR[0]&&s1<TXBR[1]+1){poly(p,tex,{uvs:uv,n:[0,1,0]});continue;}
     poly(p,tex,{uvs:uv});}}
 // guardrail on the drop side, a reflector on every post
 for(let s=8;s<TXTN[0];s+=4){const inBr=s>TXBR[0]&&s<TXBR[1];if(inBr)continue;const p=txP(s,5.95,0);box(p[0]-.06,p[1]-.4,p[2]-.06,p[0]+.06,p[1]+.78,p[2]+.06,'wood',{nc:1,tint:[.55,.5,.45]});box(p[0]-.03,p[1]+.62,p[2]-.03,p[0]+.03,p[1]+.68,p[2]+.03,'white',{nc:1,e:1.3,tint:[1,.9,.7]});}
 for(let s=8;s<TXTN[0];s+=4){if(s>TXBR[0]-4&&s<TXBR[1])continue;const a=txP(s,5.9,.48),b=txP(s+4,5.9,.48),a2=txP(s,5.9,.76),b2=txP(s+4,5.9,.76);poly([a,b,b2,a2],'white',{tint:[.55,.58,.62]});}
 // left side snow poles
 for(let s=20;s<TXTN[0];s+=25){const p=txP(s,-6.1,txProf(s,-6.1));box(p[0]-.03,p[1],p[2]-.03,p[0]+.03,p[1]+1.6,p[2]+.03,'white',{nc:1,tint:[.9,.9,.9]});box(p[0]-.035,p[1]+1.3,p[2]-.035,p[0]+.035,p[1]+1.6,p[2]+.035,'white',{nc:1,e:1,tint:[1,.45,.1]});}
 // trees: down the drop, up the slope
 for(let s=0;s<TXN;s+=6){for(let n=0;n<4;n++){const right=n<2,lat=right?10+rnd()*45:-(10+rnd()*40);if(s>TXTN[0]&&Math.abs(lat)<40)continue;if(s>TXBR[0]-6&&s<TXBR[1]+6&&lat<0&&lat>-24)continue;
   const p=txP(s+rnd()*6,lat,txProf(s,lat)-.3),hh=8+rnd()*9,w=hh*.46,sh=.55+rnd()*.3,o={fit:true,cell:99,tint:[sh,sh,sh*1.06]};face(2,1,p[2],p[0]-w/2,p[0]+w/2,p[1],p[1]+hh,'spine',o);face(0,1,p[0],p[2]-w/2,p[2]+w/2,p[1],p[1]+hh,'spine',o);}}
 // signs, standing square to the road
 const sign=(s,lat,y0,w,h,tex,o)=>{const a=txAt(s),c=Math.cos(a[3]),sn=Math.sin(a[3]),p=txP(s,lat,0),r=[c*w/2,-sn*w/2];poly([[p[0]-r[0],p[1]+y0,p[2]-r[1]],[p[0]+r[0],p[1]+y0,p[2]+r[1]],[p[0]+r[0],p[1]+y0+h,p[2]+r[1]],[p[0]-r[0],p[1]+y0+h,p[2]-r[1]]],tex,Object.assign({n:[Math.sin(a[3]),0,Math.cos(a[3])],uvs:[[0,1],[1,1],[1,0],[0,0]]},o||{}));
   [-w*.35,w*.35].forEach(d=>{const q=txP(s,lat+d,0);box(q[0]-.05,q[1]+txProf(s,lat+d),q[2]-.05,q[0]+.05,q[1]+y0,q[2]+.05,'white',{nc:1,tint:[.5,.5,.52]});});};
 sign(500,-7,1.6,2.6,1.2,'txsign3');sign(670,-7.2,1.8,3,1.5,'txsign1',{e:.8});sign(1080,7.4,1.8,3,1.5,'txsign2',{e:.8});
 // the weigh scale, shut
 const obox=(s,l0,l1,a0,a1,y0,y1,tex,o)=>{const a=txAt(s),c=Math.cos(a[3]),sn=Math.sin(a[3]),P=(l,f,y)=>[a[0]+c*l-sn*f,a[1]+y,a[2]-sn*l-c*f],O=o||{};
   poly([P(l0,a0,y0),P(l1,a0,y0),P(l1,a0,y1),P(l0,a0,y1)],tex,O);poly([P(l0,a1,y0),P(l1,a1,y0),P(l1,a1,y1),P(l0,a1,y1)],tex,O);poly([P(l0,a0,y0),P(l0,a1,y0),P(l0,a1,y1),P(l0,a0,y1)],tex,O);poly([P(l1,a0,y0),P(l1,a1,y0),P(l1,a1,y1),P(l1,a0,y1)],tex,O);poly([P(l0,a0,y1),P(l1,a0,y1),P(l1,a1,y1),P(l0,a1,y1)],'txsnow',O);};
 obox(690,-20,-12,-6,6,-.2,4,'concrete',{tint:[.6,.6,.62]});obox(690,-13,-11.9,-2,2,.9,2.2,'white',{e:.2,tint:[.08,.1,.12]});
 // a cross on the rail, plastic flowers
 {const p=txP(1360,6.05,0);box(p[0]-.03,p[1],p[2]-.03,p[0]+.03,p[1]+1.25,p[2]+.03,'white',{nc:1,e:.9,tint:[.95,.95,.95]});const a=txAt(1360),c=Math.cos(a[3]),sn=Math.sin(a[3]);
  poly([[p[0]-c*.3,p[1]+.88,p[2]+sn*.3],[p[0]+c*.3,p[1]+.88,p[2]-sn*.3],[p[0]+c*.3,p[1]+.95,p[2]-sn*.3],[p[0]-c*.3,p[1]+.95,p[2]+sn*.3]],'white',{e:.9,tint:[.95,.95,.95]});
  [[.9,.1,.2],[1,.8,.2],[.8,.2,.6]].forEach((col,i)=>box(p[0]-.07+i*.05,p[1]+.55,p[2]-.05,p[0]-.03+i*.05,p[1]+.62,p[2]-.01,'white',{nc:1,e:.8,tint:col}));}
 // the snow shed: a concrete roof over the road, open on the drop side
 setZ('taxi');for(let s=TXSH[0];s<TXSH[1];s+=5){const q=[-6.6,7];poly([txP(s,q[0],6.3),txP(s+5,q[0],6.3),txP(s+5,q[1],6.3),txP(s,q[1],6.3)],'concrete',{n:[0,-1,0],tint:[.45,.45,.47]});poly([txP(s,q[0],6.9),txP(s+5,q[0],6.9),txP(s+5,q[1],6.9),txP(s,q[1],6.9)],'txsnow');
   poly([txP(s,7,6.3),txP(s+5,7,6.3),txP(s+5,7,6.9),txP(s,7,6.9)],'concrete',{tint:[.5,.5,.52]});poly([txP(s,-6.3,0),txP(s+5,-6.3,0),txP(s+5,-6.3,6.3),txP(s,-6.3,6.3)],'concrete',{tint:[.4,.4,.42]});
   if((s-TXSH[0])%10===0){const p=txP(s,6.6,0);box(p[0]-.25,p[1]-.3,p[2]-.25,p[0]+.25,p[1]+6.3,p[2]+.25,'concrete',{nc:1,tint:[.5,.5,.52]});}}
 {const p=txP((TXSH[0]+TXSH[1])/2,-5,5.6);light(p[0],p[1],p[2],[.5,.42,.25],14);box(p[0]-.15,p[1]+.3,p[2]-.15,p[0]+.15,p[1]+.45,p[2]+.15,'white',{nc:1,e:1.6,tint:[1,.8,.45]});}
 // the bridge: parapets both sides, a deep cut below
 for(let s=TXBR[0];s<TXBR[1];s+=5){[-6,6].forEach(l=>{poly([txP(s,l,0),txP(s+5,l,0),txP(s+5,l,.9),txP(s,l,.9)],'concrete',{tint:[.55,.55,.57]});poly([txP(s,l,.9),txP(s+5,l,.9),txP(s+5,l+(l<0?-.3:.3),.9),txP(s,l+(l<0?-.3:.3),.9)],'txsnow');});
   poly([txP(s,-6,-1.2),txP(s+5,-6,-1.2),txP(s+5,6,-1.2),txP(s,6,-1.2)],'concrete',{n:[0,-1,0],tint:[.35,.35,.37]});[-6,6].forEach(l=>poly([txP(s,l,-1.2),txP(s+5,l,-1.2),txP(s+5,l,0),txP(s,l,0)],'concrete',{tint:[.45,.45,.47]}));}
 {const m=(TXBR[0]+TXBR[1])/2;[-3,3].forEach(l=>{const p=txP(m,l,0);box(p[0]-.8,p[1]-60,p[2]-.8,p[0]+.8,p[1]-1.2,p[2]+.8,'concrete',{nc:1,tint:[.4,.4,.42]});});}
 // the motel nobody should stay at
 obox(2400,-30,-14,-12,12,-.2,3.6,'siding',{tint:[.5,.42,.42]});obox(2400,-14.05,-14,-9,-7.4,1,2.2,'white',{e:1,tint:[1,.78,.45]});
 {const p=txP(2410,-8,0);box(p[0]-.08,p[1],p[2]-.08,p[0]+.08,p[1]+4,p[2]+.08,'white',{nc:1,tint:[.3,.3,.32]});}sign(2410,-8,4,2.4,1.8,'txmotel',{e:1.4});{const p=txP(2410,-8,4.5);light(p[0],p[1],p[2],[.8,.25,.35],12);}
}
// ---- the town at the bottom: two carved bears, and a key between them
setZ('txtown');
{const X=TXE[0],Y=TXE[1],Z=TXE[2];cols.push([X-10,Y-1,Z-50,X+36,Y,Z+50]);
 const bld=(x0,x1,z0,z1,h,front,lit)=>{box(x0,Y,z0,x1,Y+h,z1,'siding',{tint:[.62,.58,.55]});box(x0-.3,Y+h,z0-.3,x1+.3,Y+h+.35,z1+.3,'txsnow',{nc:1});
   const fx=front<0?x0-.01:x1+.01;for(let z=z0+1;z<z1-3;z+=4.5)face(0,front,fx,z,z+3.4,Y+.2,Y+3.2,lit&&rnd()<.75?'txshop':'txdark',{layer:'d',fit:true,e:lit?.95:.6,cell:99});};
 bld(X+7,X+15,Z-44,Z-27,6,-1,1);bld(X+7,X+14,Z-25,Z-12,5,-1,1);bld(X+7,X+15,Z+11,Z+24,5.5,-1,0);bld(X+7,X+14,Z+26,Z+44,6.5,-1,1);bld(X+26,X+35,Z-10,Z+10,7.5,-1,1);
 bld(X-22,X-9,Z-40,Z-22,6,1,1);bld(X-22,X-9,Z-18,Z-2,5,1,0);bld(X-22,X-9,Z+2,Z+20,7,1,1);bld(X-22,X-9,Z+24,Z+44,5.5,1,1);
 // snowbanks along the curb, lamps
 [[5.9,7],[-5.9,-7]].forEach(q=>{for(let z=-48;z<48;z+=8)if(q[0]<0||Math.abs(z+4)>10)box(X+Math.min(q[0],q[1]),Y,Z+z,X+Math.max(q[0],q[1]),Y+.45+rnd()*.3,Z+z+7,'txsnow',{nc:1});});
 for(let z=-40;z<=40;z+=20)[[6.4,1],[-6.4,-1]].forEach(q=>{const x=X+q[0];box(x-.07,Y,Z+z-.07,x+.07,Y+4.6,Z+z+.07,'white',{nc:1,tint:[.25,.25,.27]});box(x-q[1]*.9-.18,Y+4.5,Z+z-.18,x+.18-q[1]*.9+.18*0,Y+4.7,Z+z+.18,'white',{nc:1,e:1.6,tint:[1,.85,.55]});light(x-q[1]*.9,Y+4.2,Z+z,[.75,.6,.4],13);});
 // the square, and the bears facing the road
 box(X+8,Y-.2,Z-9,X+23,Y+.05,Z+8,{s:'concrete',t:'concrete'},{nc:1,tint:[.6,.6,.64],cell:4});light(X+12,Y+3.6,Z,[.85,.7,.48],9);
 const bear=(z)=>{const x=X+14,B={tint:[.95,.95,.95]},W='carved',S={nc:1};box(x-1.15,Y,z-.6,x+1.0,Y+.5,z+.6,'concrete',{tint:[.55,.55,.58]});box(x-1.2,Y+.5,z-.65,x+1.05,Y+.56,z+.65,'txsnow',S);const b=Y+.56;
   [[-.75,-.25],[-.75,.13],[.35,-.25],[.35,.13]].forEach(q=>box(x+q[0],b,z+q[1]-.04,x+q[0]+.28,b+.58,z+q[1]+.16,W,B));
   box(x-.85,b+.5,z-.36,x+.75,b+1.12,z+.36,W,B);box(x-.8,b+1.1,z-.3,x-.25,b+1.3,z+.3,W,B);box(x+.45,b+.62,z-.3,x+.85,b+1.05,z+.3,W,{tint:[.85,.82,.8]});
   box(x-1.3,b+.72,z-.24,x-.82,b+1.18,z+.24,W,B);box(x-1.55,b+.76,z-.13,x-1.28,b+.98,z+.13,W,{tint:[.8,.76,.7]});box(x-1.6,b+.86,z-.06,x-1.54,b+.95,z+.06,'white',{nc:1,tint:[.05,.04,.03]});
   [-.17,.17].forEach(d=>{box(x-1.08,b+1.18,z+d-.07,x-.94,b+1.32,z+d+.07,W,B);box(x-1.31,b+1.04,z+d-.03,x-1.295,b+1.09,z+d+.03,'white',{nc:1,tint:[.03,.03,.03]});});
   box(x-.86,b+1.12,z-.37,x+.76,b+1.17,z+.37,'txsnow',S);box(x-.81,b+1.3,z-.31,x-.24,b+1.35,z+.31,'txsnow',S);box(x-1.31,b+1.18,z-.25,x-.81,b+1.22,z+.25,'txsnow',S);};
 bear(Z-2.4);bear(Z+2.4);
 // a gazebo behind them, snow on its roof, a lantern left burning
 {const cx=X+19.6,cz=Z,R=2.6,N=8,H=2.5,pt=(k,r,y)=>[cx+Math.cos(k/N*6.28318+.39)*r,y,cz+Math.sin(k/N*6.28318+.39)*r];
  box(cx-R,Y,cz-R,cx+R,Y+.18,cz+R,{s:'wood',t:'wood'},{nc:1,tint:[.55,.5,.46]});box(cx-R-.05,Y+.18,cz-R-.05,cx+R+.05,Y+.2,cz+R+.05,'txsnow',{nc:1});
  for(let k=0;k<N;k++){const p=pt(k,R-.2,0);box(p[0]-.08,Y+.2,p[2]-.08,p[0]+.08,Y+H,p[2]+.08,'white',{tint:[.85,.85,.82]});
    if(k!==4){const q=pt(k+1,R-.2,0);poly([[p[0],Y+.75,p[2]],[q[0],Y+.75,q[2]],[q[0],Y+.85,q[2]],[p[0],Y+.85,p[2]]],'white',{tint:[.85,.85,.82]});}
    const a=pt(k,R+.35,Y+H),c=pt(k+1,R+.35,Y+H),top=[cx,Y+H+1.6,cz];poly([a,c,top],'shingle',{tint:[.4,.38,.4]});poly([pt(k,R+.37,Y+H+.06),pt(k+1,R+.37,Y+H+.06),[cx,Y+H+1.66,cz]],'txsnow');
    poly([a,c,pt(k+1,R+.35,Y+H-.25),pt(k,R+.35,Y+H-.25)],'white',{tint:[.85,.85,.82]});}
  rod([cx,Y+H+1.4,cz],[cx,Y+H-.3,cz],.015,'white',{tint:[.2,.2,.2]});box(cx-.12,Y+H-.6,cz-.12,cx+.12,Y+H-.3,cz+.12,'white',{nc:1,e:1.7,tint:[1,.78,.42]});light(cx,Y+H-.5,cz,[.9,.66,.36],7);}
}
// ---- the taxi itself, built at the origin; the engine moves and turns it
setZ('txcar');
// flat colours as textures, so the dashboard's glow warms them without washing them pale
[['txpaint','#1c2a52'],['txliner','#4a4038'],['txdash','#221f1c'],['txcoat','#4a3626'],['txskin','#b8957c'],['txgrey','#8a8a88'],['txredc','#5a1a1a'],['txhair','#0e0c0c'],['txcase','#26345a']].forEach(q=>mk(q[0],8,8,(x,w,h)=>{fill(x,w,h,q[1]);grain(x,w,h,20,.05);},{s:1}));
{const E={e:.42},Y={e:.6},I={e:.035},GL={layer:'a',e:.5,tint:[.18,.2,.26]},car='txcar';DYN=car;
 box(-.9,.22,-2.45,.9,.85,-1.2,'txpaint',Y);box(-.9,.22,1.5,.9,.85,2.45,'txpaint',Y);box(-.9,.22,-1.2,.9,.35,1.5,'txdash',Y);
 box(-.9,.35,-1.2,-.84,.95,1.5,'txpaint',Y);box(.84,.35,-1.2,.9,.95,.15,'txpaint',Y);box(.84,.35,1.25,.9,.95,1.5,'txpaint',Y);
 box(-.85,.35,-1.2,-.78,.92,1.5,'vinyl',I);box(.78,.35,-1.2,.85,.92,.15,'vinyl',I);
 [-1.2,.15,1.45].forEach(z=>[-1,1].forEach(sd=>box(sd>0?.85:-.9,.92,z,sd>0?.9:-.85,1.52,z+.05,'txpaint',{e:.5})));box(-.9,1.5,-1.2,.9,1.58,1.52,'txpaint',Y);face(1,-1,1.495,-.88,.88,-1.18,1.5,'txliner',{e:.05});
 face(2,1,-1.2,-.84,.84,.85,1.5,'glass',GL);face(2,1,1.5,-.84,.84,.85,1.5,'glass',GL);face(0,1,-.88,-1.13,.15,.95,1.5,'glass',GL);face(0,1,-.88,.22,1.45,.95,1.5,'glass',GL);face(0,1,.88,-1.13,.15,.95,1.5,'glass',GL);
 box(-.5,1.58,-.2,.5,1.8,.15,'taxisign',{nc:1,fit:true,e:1.3});
 box(-.88,.55,-1.2,.88,.92,-.95,'txdash',{e:.1});face(2,1,-.949,-.62,-.32,.74,.84,'white',{layer:'d',e:1.5,tint:[1,.6,.22]});face(2,1,-.949,.12,.3,.76,.83,'white',{layer:'d',e:1.4,tint:[1,.42,.15]});
 box(-.52,.88,-.92,-.38,.98,-.84,'white',{nc:1,e:.2,tint:[.1,.1,.1]});box(-.58,.95,-.86,-.32,1.0,-.82,'white',{nc:1,e:.2,tint:[.1,.1,.1]});
 [-.45,.45].forEach(x=>{box(x-.28,.35,-.35,x+.28,.58,.2,'vinyl',I);box(x-.26,.58,.08,x+.26,1.0,.2,'vinyl',I);box(x-.11,1.0,.12,x+.11,1.13,.18,'vinyl',I);});
 box(-.82,.35,.75,.82,.6,1.3,'vinyl',I);box(-.82,.6,1.22,.82,1.12,1.42,'vinyl',I);
 // the driver: an old man in a heavy coat, grey hair cut short
 box(-.68,.6,-.25,-.22,1.08,.06,'txcoat',{e:.12});box(-.7,.98,-.24,-.2,1.1,.04,'txcoat',{e:.12});box(-.53,1.08,-.2,-.37,1.15,-.04,'txskin',{e:.12});
 box(-.56,1.14,-.24,-.34,1.4,-.0,'txskin',{e:.12});box(-.57,1.26,-.22,-.33,1.42,.01,'txgrey',{e:.12});box(-.585,1.22,-.14,-.555,1.3,-.06,'txskin',{e:.12});box(-.345,1.22,-.14,-.315,1.3,-.06,'txskin',{e:.12});
 box(-.62,.86,-.6,-.52,.96,-.2,'txcoat',{e:.12});
 // the woman up front: small, dark hair pinned up, a red coat
 box(.27,.6,-.2,.63,.98,.04,'txredc',{e:.12});box(.38,.98,-.17,.52,1.03,-.05,'txskin',{e:.12});box(.36,1.03,-.2,.54,1.24,-.02,'txhair',{e:.12});box(.4,1.17,-.04,.5,1.27,.05,'txhair',{e:.12});
 // your suitcase beside you
 box(-.75,.6,.8,-.2,1.02,1.12,'txcase',{e:.12});box(-.55,1.02,.93,-.4,1.06,.99,'white',{nc:1,e:.35,tint:[.1,.1,.1]});
 // lights: headlamps and the beams they throw into the snow, tail lamps
 [-.62,.62].forEach(x=>{box(x-.16,.62,-2.47,x+.16,.76,-2.44,'white',{nc:1,e:2,tint:[1,.95,.8]});DYN='txglare';face(2,-1,-2.5,x-.7,x+.7,.0,1.4,'dot',{fit:true,layer:'add',e:.9,tint:[1,.92,.75],nofog:1,cell:99});DYN=car;
   poly([[x-.12,.72,-2.5],[x+.12,.72,-2.5],[x+2.4,.0,-26],[x-2.4,.0,-26]],'shaft',{layer:'add',e:.09,tint:[1,.95,.8],uvs:[[0,1],[1,1],[1,0],[0,0]]});poly([[x,.82,-2.5],[x,.62,-2.5],[x,-.2,-26],[x,2.2,-26]],'shaft',{layer:'add',e:.07,tint:[1,.95,.8],uvs:[[0,1],[1,1],[1,0],[0,0]]});
   box(x-.12,.62,2.44,x+.12,.75,2.47,'white',{nc:1,e:1.6,tint:[1,.12,.1]});face(2,1,2.5,x-.4,x+.4,.4,1,'dot',{fit:true,layer:'add',e:.45,tint:[1,.1,.08],nofog:1,cell:99});});
 DYN='txdoor';box(-.06,.35,0,0,.95,1.1,'txpaint',Y);box(-.12,.35,0,-.06,.92,1.1,'vinyl',I);box(-.06,.92,1.05,0,1.5,1.1,'txpaint',{e:.5});face(0,1,-.03,.0,1.05,.95,1.5,'glass',GL);
 DYN='txarm';rod([0,0,0],[0,.06,-.5],.045,'txcoat',{e:.12});box(-.035,.03,-.6,.035,.1,-.5,'txskin',{nc:1,e:.12});
 DYN='txbag0';box(-.28,0,-.17,.28,.72,.17,'white',{e:.6,tint:[.18,.24,.4]});box(-.08,.72,-.03,.08,.78,.03,'white',{nc:1,e:.5,tint:[.1,.1,.1]});box(.35,0,-.2,.85,.32,.18,'white',{e:.6,tint:[.3,.26,.2]});
 DYN='';}

// ---- tractor trailers coming up the mountain the other way
mk('txtrailer',64,32,(x,w,h)=>{fill(x,w,h,'#c9ccd0');grain(x,w,h,400,.1);for(let i=0;i<64;i+=4){x.fillStyle='rgba(60,60,64,.35)';x.fillRect(i,0,1,h);}for(let i=0;i<18;i++){x.fillStyle=`rgba(70,60,50,${.15+rnd()*.25})`;x.fillRect(rnd()*w|0,h-2-rnd()*10|0,4+rnd()*14|0,2+rnd()*6|0);}x.fillStyle='rgba(230,235,240,.8)';x.fillRect(0,0,w,2);},{s:1});
[['txcab0','#7a1c18'],['txcab1','#1f3d2a'],['txcab2','#d8d4cc'],['txtire','#141414']].forEach(q=>mk(q[0],8,8,(x,w,h)=>{fill(x,w,h,q[1]);grain(x,w,h,20,.06);},{s:1}));
[0,1,2].forEach(n=>{DYN='trk'+n;const C='txcab'+n,E={e:.55},M={nc:1,e:1.8,tint:[1,.6,.15]};
 box(-1.25,.55,-8.1,1.25,3.5,-5,C,E);box(-1.2,.6,-9.3,1.2,2.1,-8.1,C,E);box(-1.25,3.5,-7.4,1.25,4.0,-5,C,E);face(2,-1,-8.11,-1.1,1.1,2.2,3.2,'glass',{layer:'a',e:.5,tint:[.15,.18,.24]});
 box(-.9,.25,-9.4,.9,.75,-9.25,'txtire',{nc:1,e:.5,tint:[1.6,1.6,1.6]});box(-1.3,1.1,-4.7,1.3,4.1,9.2,'txtrailer',{e:.5,fit:true});
 [-7.6,-4,-2.6,6.2,7.6].forEach(z=>[-1.3,1.05].forEach(x=>box(x,0,z-.5,x+.25,1.05,z+.5,'txtire',{nc:1,e:.5})));
 for(let z=-4.5;z<9.2;z+=2.4)[-1.32,1.3].forEach(x=>box(x,4.0,z,x+.02,4.08,z+.1,'white',M));[-1.1,-.6,0,.6,1.1].forEach(x=>box(x-.06,4.0,-7.45,x+.06,4.08,-7.38,'white',M));
 [-.85,.85].forEach(x=>{box(x-.18,1.0,-9.33,x+.18,1.25,-9.3,'white',{nc:1,e:2,tint:[1,.96,.85]});face(2,-1,-9.36,x-.9,x+.9,.2,2,'dot',{fit:true,layer:'add',e:1,tint:[1,.94,.8],nofog:1,cell:99});
   poly([[x-.15,1.1,-9.4],[x+.15,1.1,-9.4],[x+2.6,0,-36],[x-2.6,0,-36]],'shaft',{layer:'add',e:.08,tint:[1,.95,.82],uvs:[[0,1],[1,1],[1,0],[0,0]]});
   box(x-.15,1.0,9.2,x+.15,1.2,9.24,'white',{nc:1,e:1.8,tint:[1,.1,.08]});face(2,1,9.27,x-.5,x+.5,.7,1.5,'dot',{fit:true,layer:'add',e:.5,tint:[1,.12,.08],nofog:1,cell:99});});
 DYN='';});
