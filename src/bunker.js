/* ================================================================ DREAM 04 · RAMOS */
ZN.bunker={amb:[.1,.092,.085]};ZN.sewer={amb:[.04,.05,.045]};ZN.theatre={amb:[.026,.022,.028]};
mk('rock',64,64,(x,w,h)=>{fill(x,w,h,'#3b3733');for(let i=0;i<26;i++){x.fillStyle=`rgba(${rnd()<.5?'18,16,14':'95,88,78'},${.1+rnd()*.18})`;x.beginPath();const px=rnd()*w,py=rnd()*h;x.moveTo(px,py);x.lineTo(px+8+rnd()*14,py+rnd()*6);x.lineTo(px+rnd()*10,py+8+rnd()*12);x.fill();}
  x.strokeStyle='rgba(120,112,100,.25)';for(let i=0;i<40;i++){const px=rnd()*w,py=rnd()*h;x.beginPath();x.moveTo(px,py);x.lineTo(px+3+rnd()*4,py+5+rnd()*5);x.stroke();}grain(x,w,h,700,.16);},{s:3});
mk('rockfloor',64,64,(x,w,h)=>{fill(x,w,h,'#2e2b28');grain(x,w,h,1300,.2);for(let i=0;i<10;i++){x.fillStyle='rgba(12,11,10,.3)';x.fillRect(rnd()*w|0,rnd()*h|0,3+rnd()*8|0,2+rnd()*4|0);}},{s:3});
mk('grate',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#565b61';for(let i=0;i<w;i+=8){x.fillRect(i,0,3,h);x.fillRect(0,i,w,3);}x.fillStyle='#7b8187';for(let i=0;i<w;i+=8){x.fillRect(i,0,1,h);x.fillRect(0,i,w,1);}},{s:.8});
mk('pipe',64,64,(x,w,h)=>{fill(x,w,h,'#4a6553');x.fillStyle='rgba(190,215,195,.14)';x.fillRect(0,8,w,7);x.fillStyle='rgba(10,20,14,.3)';x.fillRect(0,46,w,18);for(let i=0;i<14;i++){x.fillStyle='rgba(120,62,28,.4)';x.fillRect(rnd()*w|0,rnd()*h|0,2+rnd()*5|0,4+rnd()*14|0);}grain(x,w,h,400,.14);},{s:2});
mk('brickwet',64,64,(x,w,h)=>{fill(x,w,h,'#353a35');for(let r=0;r<8;r++)for(let i=-1;i<4;i++){const px=i*16+(r%2)*8,v=rnd()*18|0;x.fillStyle=`rgb(${48+v},${52+v},${46+v})`;x.fillRect(px+1,r*8+1,15,7);}for(let i=0;i<9;i++){x.fillStyle='rgba(30,70,50,.22)';x.fillRect(rnd()*w|0,0,2+rnd()*4|0,h);}grain(x,w,h,400,.12);},{s:3});
mk('sewwater',64,64,(x,w,h)=>{fill(x,w,h,'#0f211d');for(let i=0;i<40;i++){x.fillStyle=`rgba(120,170,150,${.05+rnd()*.12})`;x.fillRect(rnd()*w|0,rnd()*h|0,5+rnd()*14|0,1);}},{s:7});
mk('ladder',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#7d858c';x.fillRect(3,0,4,h);x.fillRect(25,0,4,h);x.fillRect(3,13,26,4);x.fillStyle='#4b5157';x.fillRect(6,0,1,h);x.fillRect(28,0,1,h);x.fillRect(3,16,26,1);});
mk('seat',32,32,(x,w,h)=>{fill(x,w,h,'#6e1418');for(let i=0;i<w;i+=16){x.fillStyle='#2a0708';x.fillRect(i,0,2,h);x.fillStyle='#8d2327';x.fillRect(i+3,2,11,3);}grain(x,w,h,160,.14);},{s:1.1});
mk('carpetred',32,32,(x,w,h)=>{fill(x,w,h,'#3d1014');x.fillStyle='#5a1a1c';for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*8+2,j*8+2,4,4);grain(x,w,h,200,.14);},{s:2});
mk('curtain',32,32,(x,w,h)=>{for(let i=0;i<w;i++){const v=.5+.5*Math.sin(i*.8);x.fillStyle=`rgb(${60+v*90|0},${8+v*14|0},${12+v*16|0})`;x.fillRect(i,0,1,h);}},{s:1.6});
mk('velvetwall',64,64,(x,w,h)=>{fill(x,w,h,'#2b1216');x.fillStyle='#1a0a0d';x.fillRect(0,0,2,h);x.fillRect(0,0,w,2);x.fillStyle='#3a181d';x.fillRect(4,4,56,56);grain(x,w,h,400,.1);},{s:4});
mk('ramos',128,48,(x,w,h)=>{fill(x,w,h,'#28402f');grain(x,w,h,500,.14);x.fillStyle='#d9c24a';x.font='bold 30px Arial';x.textAlign='center';x.fillText('RAMOS',64,30);x.font='bold 9px Arial';x.fillText('PUMP HOUSE  No. 1',64,42);x.fillStyle='rgba(120,62,28,.35)';for(let i=0;i<10;i++)x.fillRect(rnd()*w|0,rnd()*h|0,3+rnd()*6|0,6+rnd()*18|0);},{clamp:1});
mk('gauge',32,32,(x,w,h)=>{fill(x,w,h,'#22262a');x.fillStyle='#d8d4c2';x.beginPath();x.arc(16,16,12,0,7);x.fill();x.strokeStyle='#22262a';x.lineWidth=2;x.beginPath();x.moveTo(16,16);x.lineTo(24,9);x.stroke();x.fillStyle='#a5281f';x.fillRect(22,20,4,3);},{clamp:1});
useWorld('bunker');setZ('bunker');
const BF=CF,BH=2.6,GX=-1,GZ=-8,TF=-12,
 MAP=['##############','.....#.......#','#.##.#.###.#.#','#.#..#.#...#.#','#.#.##.#.###.#','#.#....#.#...#','#.####.#.#.###','#......#.#...#','#.####.#.###.#','#....#.....#..','##############'],
 LAD=[[49.3,19.8,50.7,21.2,-21.65,BF+.25],[107,23.9,108.4,25.3,-21.4,TF+.25]];
function plane(dir,y,x0,x1,z0,z1,tex,o,holes){const h=(holes||[]).find(q=>q[0]<x1&&q[2]>x0&&q[1]<z1&&q[3]>z0);if(!h){face(1,dir,y,x0,x1,z0,z1,tex,o);return;}
  const R=holes.filter(q=>q!==h);plane(dir,y,x0,h[0],z0,z1,tex,o,R);plane(dir,y,h[2],x1,z0,z1,tex,o,R);plane(dir,y,h[0],h[2],z0,h[1],tex,o,R);plane(dir,y,h[0],h[2],h[3],z1,tex,o,R);}
function slabCol(y0,y1,x0,x1,z0,z1,h){cols.push([x0,y0,z0,h[0],y1,z1],[h[2],y0,z0,x1,y1,z1],[h[0],y0,z0,h[2],y1,h[1]],[h[0],y0,h[3],h[2],y1,z1]);}
function shaftWalls(h,y0,y1,tex){box(h[0]-.2,y0,h[1]-.2,h[0],y1,h[3]+.2,tex);box(h[2],y0,h[1]-.2,h[2]+.2,y1,h[3]+.2,tex);box(h[0],y0,h[1]-.2,h[2],y1,h[1],tex);box(h[0],y0,h[3],h[2],y1,h[3]+.2,tex);}
// a real ladder: two rails standing off the wall and round rungs between them
var LADDER3=(x,dir,z0,z1,y0,y1,tex,o)=>{o=Object.assign({nc:1},o||{});const a=x+dir*.03,b=x+dir*.1,lo=Math.min(a,b),hi=Math.max(a,b);box(lo,y0,z0,hi,y1,z0+.06,tex,o);box(lo,y0,z1-.06,hi,y1,z1,tex,o);for(let y=y0+.25;y<y1-.05;y+=.3)box(lo+.015,y,z0+.06,hi-.015,y+.035,z1-.06,tex,o);};
const ladder=(x,z0,z1,y0,y1)=>LADDER3(x,-1,z0,z1,y0,y1,'metal',{tint:[.55,.58,.62]});
// lamps first
[[2,1],[4,3],[6,5],[6,2],[9,1],[12,3],[11,5],[10,7],[12,9],[1,5],[3,7],[8,9],[1,9],[8,3]].forEach(c=>light(GX+3*c[0]+1.5,BF+2.25,GZ+3*c[1]+1.5,[.85,.62,.3],8));
light(-3,BF+2.2,-3.5,[.5,.4,.22],5.5);light(46,BF+3.4,20.5,[1,.8,.46],10);light(49.2,BF+1,23.6,[.2,.5,.3],3.5);
// where the floor from the house arrives
box(-7,-9,-5,-6.75,-3.3,-2.1,'concrete');box(-7,-9,-5,-4.1,-3.3,-4.75,'concrete');box(-4.35,-9,-5,-4.1,-3.3,-2.1,'concrete');box(-7,-9,-2.35,-4.1,-3.3,-2.1,'concrete');
buildPlat();
{const PH=[[-6.75,-4.75,-4.35,-2.35]];plane(1,BF,-7,-1,-5,-2,'rockfloor',{},PH);plane(-1,BF+BH,-7,-1,-5,-2,'rock',{},PH);
 face(2,1,-5,-7,-1,BF,BF+BH,'rock');face(2,-1,-2,-7,-1,BF,BF+BH,'rock');face(0,1,-7,-5,-2,BF,BF+BH,'rock');
 cols.push([-8,BF,-6,-1,BF+3,-5],[-8,BF,-2,-1,BF+3,-1],[-8,BF,-5,-7,BF+3,-2],[-8,BF-1,-9,41,BF,26]);}
// the maze
{const open=(c,r)=>(c===-1&&r===1)||(c===14&&r===9)||(r>=0&&r<11&&c>=0&&c<14&&MAP[r][c]==='.');
 for(let r=0;r<11;r++)for(let c=0;c<14;c++){const x=GX+3*c,z=GZ+3*r;
   if(!open(c,r)){if(open(c-1,r)||open(c+1,r)||open(c,r-1)||open(c,r+1))cols.push([x,BF,z,x+3,BF+3,z+3]);continue;}
   face(1,1,BF,x,x+3,z,z+3,'rockfloor');face(1,-1,BF+BH,x,x+3,z,z+3,'rock');
   if(!open(c-1,r))face(0,1,x,z,z+3,BF,BF+BH,'rock');if(!open(c+1,r))face(0,-1,x+3,z,z+3,BF,BF+BH,'rock');
   if(!open(c,r-1))face(2,1,z,x,x+3,BF,BF+BH,'rock');if(!open(c,r+1))face(2,-1,z+3,x,x+3,BF,BF+BH,'rock');}
 [[2,1],[4,3],[6,5],[6,2],[9,1],[12,3],[11,5],[10,7],[12,9],[1,5],[3,7],[8,9],[1,9],[8,3]].forEach(c=>{const x=GX+3*c[0]+1.5,z=GZ+3*c[1]+1.5;box(x-.09,BF+BH-.2,z-.09,x+.09,BF+BH-.02,z+.09,'white',{nc:1,e:1.5,tint:[1,.76,.4]});});
 // a pipe along the roof of the last stretch, leading the way
 box(GX+36.2,BF+2.25,GZ+21,GX+36.45,BF+2.5,GZ+27.2,'pipe',{nc:1,s:1});box(GX+36.2,BF+2.25,GZ+28,GX+42,BF+2.5,GZ+28.25,'pipe',{nc:1,s:1});}
// a trail of water toward the pump house: drops, and now and then a puddle
mk('puddle',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);const g=x.createRadialGradient(16,16,2,16,16,15);g.addColorStop(0,'rgba(150,185,205,.85)');g.addColorStop(.55,'rgba(70,105,130,.8)');g.addColorStop(.9,'rgba(30,50,65,.6)');g.addColorStop(1,'rgba(30,50,65,0)');x.fillStyle=g;x.beginPath();x.ellipse(16,16,15,12,0,0,7);x.fill();x.fillStyle='rgba(235,245,250,.7)';x.fillRect(9,10,6,1);x.fillRect(11,12,3,1);},{clamp:1});
{const PT=[[-5.5,-3.5],[-3,-3.5]].concat([[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3], [3, 3], [3, 4], [3, 5], [4, 5], [5, 5], [6, 5], [6, 4], [6, 3], [6, 2], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [12, 2], [12, 3], [12, 4], [12, 5], [11, 5], [10, 5], [10, 6], [10, 7], [11, 7], [12, 7], [12, 8], [12, 9], [13, 9]].map(c=>[GX+3*c[0]+1.5,GZ+3*c[1]+1.5]),[[42.5,20.5],[44.5,20.5]]);let n=0;
 for(let i=0;i<PT.length-1;i++){const a=PT[i],b=PT[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<L;s+=1.5){const k=s/L,x=a[0]+(b[0]-a[0])*k+(rnd()-.5)*.5,z=a[1]+(b[1]-a[1])*k+(rnd()-.5)*.5,big=(n++%11)===6,r=big?.2+rnd()*.14:.03+rnd()*.035;
   face(1,1,BF+.012+(n%5)*.001,x-r,x+r,z-r*.8,z+r*.8,'puddle',{fit:true,layer:'a',e:big?.2:.36,tint:[.75,.88,.98],cell:99});}}}
// the pump house
{const X0=41,X1=51,Z0=16,Z1=25,Y1=BF+4,H=[LAD[0].slice(0,4)][0];
 plane(1,BF,X0,X1,Z0,Z1,'rockfloor',{},[H]);slabCol(BF-.6,BF,X0,X1,Z0,Z1,H);face(1,-1,Y1,X0,X1,Z0,Z1,'rock');
 face(2,1,Z0,X0,X1,BF,Y1,'rock');face(2,-1,Z1,X0,X1,BF,Y1,'rock');face(0,-1,X1,Z0,Z1,BF,Y1,'rock');face(0,1,X0,Z0,19,BF,Y1,'rock');face(0,1,X0,22,Z1,BF,Y1,'rock');face(0,1,X0,19,22,BF+BH,Y1,'rock');
 cols.push([X0,BF,Z0-1,X1,Y1,Z0],[X0,BF,Z1,X1,Y1,Z1+1],[X1,BF,Z0,X1+1,Y1,Z1],[X0-1,BF,Z0,X0,Y1,19],[X0-1,BF,22,X0,Y1,Z1]);
 box(X0+4.6,BF+Y1-BF-.25,20.4,X0+4.8,Y1-.05,20.6,'white',{nc:1,e:1.6,tint:[1,.82,.5]});
 const PG={tint:[.8,.95,.85]};
 [17,23.2].forEach(z=>{box(43,BF,z-.6,45.4,BF+.3,z+.6,'concrete');box(43.2,BF+.3,z-.45,44.3,BF+1.1,z+.45,'pipe',{nc:1,s:1});box(44.3,BF+.4,z-.3,45.2,BF+.95,z+.3,'metal',{nc:1,tint:[.6,.65,.6]});box(43.5,BF+1.1,z-.12,43.74,Y1,z+.12,'pipe',{nc:1,s:1});cols.push([43,BF,z-.6,45.4,BF+1.1,z+.6]);
   box(44.6,BF+.95,z-.05,44.7,BF+1.2,z+.05,'white',{nc:1,tint:[.6,.1,.08]});box(44.5,BF+1.2,z-.16,44.8,BF+1.24,z+.16,'white',{nc:1,tint:[.6,.1,.08]});});
 box(46.2,BF,16,48.8,BF+3,17.7,'pipe',PG);face(2,1,17.705,46.5,48.5,BF+1.5,BF+2.25,'ramos',{fit:true,layer:'d',tint:[1.3,1.3,1.3]});
 [[45.8,BF+1.6],[49.2,BF+1.6]].forEach(g=>face(2,-1,24.995,g[0],g[0]+.4,g[1],g[1]+.4,'gauge',{fit:true,layer:'d',tint:[1.4,1.4,1.3]}));
 box(41.6,BF+3.4,24.5,50.8,BF+3.7,24.8,'pipe',{nc:1,s:1});box(50.5,BF,24.4,50.9,BF+3.7,24.8,'pipe',{nc:1,s:1});box(48.6,BF+.3,24.2,49.8,BF+1.5,25,'metal',{tint:[.45,.5,.48]});box(49,BF+1.2,24.15,49.4,BF+1.3,24.2,'white',{nc:1,e:1.2,tint:[.3,1,.5]});
 // the ladder at the back
 [[H[0],H[1]-.06,H[2],H[1]],[H[0],H[3],H[2],H[3]+.06],[H[2],H[1]-.06,H[2]+.06,H[3]+.06]].forEach(q=>box(q[0],BF,q[1],q[2],BF+1,q[3],'grate'));
 shaftWalls(H,-14,BF-.02,'rock');ladder(H[2]-.04,20.2,20.8,-21.6,BF+1.1);
}
/* ---- the water hall */
setZ('sewer');
[[58,10],[58,31],[82,10],[82,31],[104,10],[104,31]].forEach(l=>light(l[0],-17.5,l[1],[.85,.62,.26],17));light(51,-19.5,20.5,[.3,.34,.3],7);light(77,-19.6,21,[.45,.36,.2],7);light(107.7,-18.5,24.6,[.4,.42,.36],8);
{const X0=44,X1=112,Z0=8.5,Z1=32.5,B=-30,T=-14,HS=[LAD[0].slice(0,4),LAD[1].slice(0,4)],WO={cell:6};
 face(1,1,-27,X0,X1,Z0,Z1,'sewwater',{e:.5,cell:9});plane(-1,T,X0,X1,Z0,Z1,'concrete',{cell:6},HS);
 face(2,1,Z0,X0,X1,B,T,'brickwet',WO);face(2,-1,Z1,X0,X1,B,T,'brickwet',WO);face(0,1,X0,Z0,Z1,B,T,'brickwet',WO);face(0,-1,X1,Z0,Z1,B,T,'brickwet',WO);
 cols.push([X0,B,Z0-1,X1,T,Z0],[X0,B,Z1,X1,T,Z1+1],[X0-1,B,Z0,X0,T,Z1],[X1,B,Z0,X1+1,T,Z1],[X0,B-1,Z0,X1,B,Z1]);
 [50,64,78,92,106].forEach(x=>[11.5,29.5].forEach(z=>box(x-1.1,B,z-1.1,x+1.1,T,z+1.1,'brickwet',{cell:5})));
 [[56,0],[80,0],[98,0],[68,1],[92,1]].forEach(p=>{const z=p[1]?Z1-.01:Z0+.01,d=p[1]?-1:1;face(2,d,z,p[0]-2,p[0]+2,-25.5,-21.5,'dot',{fit:true,layer:'d',tint:[0,0,0]});face(2,d,z+d*.02,p[0]-1.1,p[0]+1.1,-27,-24.2,'shaft',{fit:[0,1,1,0],layer:'add',e:.16,tint:[.6,1,.85]});});
 [[58,10],[58,31],[82,10],[82,31],[104,10],[104,31]].forEach(l=>{const z=l[1]<20?Z0+.05:Z1-.25;box(l[0]-.25,-17.3,z,l[0]+.25,-17.05,z+.2,'white',{nc:1,e:1.5,tint:[1,.76,.36]});});
 // catwalk, hung from the roof; it just stops
 const D=-21.6;box(47,D-.1,19.9,78,D,21.1,'grate');
 box(47,D,19.84,78,D+1,19.9,'grate');box(47,D,21.1,74,D+1,21.16,'grate');box(78,D,19.84,78.06,D+1,21.16,'grate');box(46.94,D,19.84,47,D+1,21.16,'grate');
 [[47,78,19.84,19.9],[47,74,21.1,21.16]].forEach(r=>box(r[0],D+1,r[2]-.02,r[1],D+1.06,r[3]+.02,'white',{nc:1,tint:[.4,.42,.45]}));
 for(let x=48;x<=78;x+=6)[19.87,21.13].forEach(z=>box(x-.03,D+1,z-.03,x+.03,T,z+.03,'white',{nc:1,tint:[.3,.32,.35]}));
 // the pipes
 const PT=D+.28,PB=PT-1.18;box(74,PB,21.1,90,PT,22.3,'pipe');box(88.8,PB,22.3,90,PT,25.2,'pipe');box(88.8,PB,24,112,PT,25.2,'pipe');
 for(let x=76;x<88;x+=4)box(x,PB-.07,21.03,x+.22,PT-.02,22.37,'pipe',{nc:1,tint:[.7,.7,.7]});for(let x=92;x<108;x+=4)box(x,PB-.07,23.93,x+.22,PT-.02,25.27,'pipe',{nc:1,tint:[.7,.7,.7]});
 [78,86,96,104].forEach((x,i)=>{const z=i<2?21.7:24.6;box(x-.18,-27,z-.18,x+.18,PB,z+.18,'metal',{nc:1,tint:[.5,.5,.5]});});
 box(44,PB+.1,21.3,74,PT-.2,22.1,'pipe',{nc:1});
 ladder(LAD[1][2]-.04,24.3,24.9,PT,TF+1.1);shaftWalls(LAD[1].slice(0,4),-14,TF-.02,'concrete');
}
/* ---- the theatre */
setZ('theatre');
const MX=167,MZ=21,MY=TF-.25*34;
light(MX-3.2,MY+8,MZ,[2.6,2.4,1.9],13);light(MX,MY+11.5,MZ,[1.6,1.5,1.2],9);light(MX+.5,MY+3,MZ+3,[.5,.45,.35],7);light(MX+.5,MY+3,MZ-3,[.5,.45,.35],7);light(101.2,-9.6,21,[.1,.4,.16],9);light(108,-10.5,24.6,[.16,.14,.12],5);
{const X0=100,X1=178,Z0=-9,Z1=51,TOP=11,H=LAD[1].slice(0,4),WO={cell:7};
 plane(1,TF,X0,112,Z0,Z1,'carpetred',{},[H]);slabCol(TF-.4,TF,X0,112,Z0,Z1,H);
 [[H[0],H[1]-.06,H[2],H[1]],[H[0],H[3],H[2],H[3]+.06],[H[0]-.06,H[1]-.06,H[0],H[3]+.06]].forEach(q=>box(q[0],TF,q[1],q[2],TF+1,q[3],'grate'));
 for(let i=0;i<34;i++){const x=112+1.3*i,y=TF-.25*(i+1);box(x,-23,Z0,x+1.3,y,Z1,'carpetred',{cell:4});
   if(i<33)[[-6,8],[11,19.5],[22.5,31],[34,48]].forEach(s=>{box(x+.2,y,s[0],x+.36,y+.95,s[1],'seat',{nc:1});box(x+.36,y,s[0],x+.9,y+.42,s[1],'seat',{nc:1,tint:[.8,.8,.8]});cols.push([x+.2,y,s[0],x+.9,y+.95,s[1]]);});}
 DYN='tfloor';box(156.2,-23,Z0,X1,MY,Z1,'carpetred',{cell:4});tfloorCol=cols[cols.length-1];DYN='';
 face(0,1,X0,Z0,Z1,TF-.4,TOP,'velvetwall',WO);face(0,-1,X1,Z0,Z1,-23,TOP,'velvetwall',WO);[[Z0,1],[Z1,-1]].forEach(q=>{face(2,q[1],q[0],X0,112,TF-.4,TOP,'velvetwall',WO);face(2,q[1],q[0],112,X1,-23,TOP,'velvetwall',WO);});face(1,-1,TOP,X0,X1,Z0,Z1,'concrete',{cell:7,tint:[.4,.4,.45]});
 cols.push([X0-1,TF-.4,Z0,X0,TOP,Z1],[X1,-23,Z0,X1+1,TOP,Z1],[X0,TF-.4,Z0-1,112,TOP,Z0],[X0,TF-.4,Z1,112,TOP,Z1+1],[112,-23,Z0-1,X1,TOP,Z0],[112,-23,Z1,X1,TOP,Z1+1]);
 face(0,-1,X1-.01,0,42,MY+1.5,MY+27,'white',{layer:'d',tint:[.5,.5,.55],cell:8});box(X1-1,MY,Z0,X1,TOP,0,'curtain',{nc:1,cell:5});box(X1-1,MY,42,X1,TOP,Z1,'curtain',{nc:1,cell:5});box(X1-1.2,TOP-3.4,0,X1,TOP,42,'curtain',{nc:1,tint:[.8,.8,.8],cell:5});
 face(0,1,X0+.01,20.3,21.7,-9.9,-9.4,'signs',{fit:SG(16),e:1.4,layer:'d'});
 // the gumball machine
 const ring=(r,y,k)=>{const a=k/12*6.28318;return[MX+Math.cos(a)*r,y,MZ+Math.sin(a)*r];},RED={tint:[.85,.1,.1]},CH={tint:[.75,.78,.82]};
 for(let k=0;k<12;k++){const a=(k+.5)/12*6.28318,N=[Math.cos(a),0,Math.sin(a)],q=(r0,y0,r1,y1,tex,o)=>poly([ring(r0,y0,k),ring(r0,y0,k+1),ring(r1,y1,k+1),ring(r1,y1,k)],tex,Object.assign({n:N,uvs:[[k*.5,1],[k*.5+.5,1],[k*.5+.5,0],[k*.5,0]]},o));
   q(1.7,MY,1.5,MY+.5,'white',CH);q(1.5,MY+.5,1.5,MY+3,'white',RED);q(1.5,MY+3,1.75,MY+3.3,'white',CH);q(1.75,MY+3.3,1.1,MY+3.7,'white',CH);
   q(1.25,MY+8.05,1.3,MY+8.4,'white',RED);poly([ring(1.3,MY+8.4,k),ring(1.3,MY+8.4,k+1),[MX,MY+9.2,MZ]],'white',{n:[N[0]*.6,.8,N[2]*.6],tint:RED.tint,uvs:[[0,0],[1,0],[.5,1]]});}
 box(MX-.14,MY+9.15,MZ-.14,MX+.14,MY+9.5,MZ+.14,'white',{nc:1,tint:[.8,.82,.86]});
 box(MX-1.85,MY+1.2,MZ-.45,MX-1.45,MY+2.4,MZ+.45,'metal',{nc:1,tint:[1.2,1.25,1.3]});face(0,-1,MX-1.855,MZ-.06,MZ+.06,MY+1.95,MY+2.25,'white',{layer:'d',tint:[.02,.02,.02]});box(MX-2.05,MY+1.45,MZ-.2,MX-1.85,MY+1.6,MZ+.2,'white',{nc:1,tint:[.7,.72,.76]});
 box(MX-1.7,MY+.15,MZ-.4,MX-1.45,MY+.8,MZ+.4,'white',{nc:1,tint:[.05,.05,.05]});
 cols.push([MX-1.75,MY,MZ-1.75,MX+1.75,MY+9,MZ+1.75]);
 DYN='capsule';{const cx=MX-3.5,cz=MZ+.4;box(cx-.16,MY,cz-.16,cx+.16,MY+.16,cz+.16,'white',{nc:1,tint:[.2,.5,.95]});box(cx-.16,MY+.16,cz-.16,cx+.16,MY+.32,cz+.16,'white',{nc:1,tint:[.95,.95,1]});box(cx-.07,MY+.1,cz-.07,cx+.07,MY+.24,cz+.07,'white',{nc:1,e:1.2,tint:[1,.85,.2]});}DYN='';
 DYN='capsuleR';{const cx=MX-3.5,cz=MZ+.4;box(cx-.16,MY,cz-.16,cx+.16,MY+.16,cz+.16,'white',{nc:1,tint:[.9,.15,.12]});box(cx-.16,MY+.16,cz-.16,cx+.16,MY+.32,cz+.16,'white',{nc:1,tint:[.95,.95,1]});box(cx-.07,MY+.1,cz-.07,cx+.07,MY+.24,cz+.07,'white',{nc:1,e:1.2,tint:[.3,.3,.9]});}DYN='';
 DYN='capsuleW';{const cx=MX-3.5,cz=MZ+.4;box(cx-.16,MY,cz-.16,cx+.16,MY+.16,cz+.16,'white',{nc:1,tint:[.95,.95,.92]});box(cx-.16,MY+.16,cz-.16,cx+.16,MY+.32,cz+.16,'white',{nc:1,tint:[.95,.95,1]});box(cx-.07,MY+.1,cz-.07,cx+.07,MY+.24,cz+.07,'white',{nc:1,e:1.2,tint:[1,1,1]});}DYN='';
DYN='capsuleG';{const cx=MX-3.5,cz=MZ+.4;box(cx-.16,MY,cz-.16,cx+.16,MY+.16,cz+.16,'white',{nc:1,tint:[.2,.7,.35]});box(cx-.16,MY+.16,cz-.16,cx+.16,MY+.32,cz+.16,'white',{nc:1,tint:[.95,.95,1]});box(cx-.07,MY+.1,cz-.07,cx+.07,MY+.24,cz+.07,'white',{nc:1,e:1.2,tint:[.85,.95,1]});}DYN='';
 {const t=(1+Math.sqrt(5))/2,IV=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],
   IF=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],
   nrm=v=>{const l=Math.hypot(v[0],v[1],v[2]);return[v[0]/l,v[1]/l,v[2]/l];},GR=2.35,GC=MY+5.9,Wp=v=>[MX+v[0]*GR,GC+v[1]*GR,MZ+v[2]*GR];
  IF.forEach(f=>{const A=IV[f[0]],Bv=IV[f[1]],Cv=IV[f[2]],pt=(i,j)=>{const k=2-i-j;return nrm([0,1,2].map(q=>(A[q]*k+Bv[q]*i+Cv[q]*j)/2));},T3=[];
    for(let i=0;i<2;i++)for(let j=0;j<2-i;j++){T3.push([pt(i,j),pt(i+1,j),pt(i,j+1)]);if(i+j<1)T3.push([pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]);}
    T3.forEach(tr=>poly(tr.map(Wp),'glass',{layer:'a',e:1,tint:[1.5,1.5,1.6],uvs:[[0,0],[1,0],[0,1]]}));});
  const GC2=[[.9,.15,.15],[.95,.75,.1],[.15,.45,.9],[.2,.75,.3],[.95,.45,.1],[.85,.3,.7],[.95,.95,.9]];
  for(let i=0;i<260;i++){const a=rnd()*6.28318,yy=-2.05+rnd()*rnd()*3.1,rm=Math.sqrt(Math.max(0,4.4-yy*yy)),r=Math.sqrt(rnd())*rm,x=MX+Math.cos(a)*r,z=MZ+Math.sin(a)*r,y=GC+yy,s=.17;
    box(x-s,y-s,z-s,x+s,y+s,z+s,'white',{nc:1,tint:GC2[rnd()*GC2.length|0]});}}
 // one stage light, looking down on it
 const SP=[MX-15,TOP-.6,21];box(SP[0]-.5,SP[1]-.5,SP[2]-.5,SP[0]+.5,TOP,SP[2]+.5,'metal',{nc:1,tint:[.4,.4,.42]});face(1,-1,SP[1]-.51,SP[0]-.35,SP[0]+.35,SP[2]-.35,SP[2]+.35,'white',{e:2,layer:'d',tint:[1,.96,.85]});
 for(let k=0;k<14;k++){const a0=k/14*6.28318,a1=(k+1)/14*6.28318,c=[MX,MY+4.5,MZ],R=3.6,dx=[0,0,1],dy=[.35,.94,0],pp=a=>[c[0]+Math.cos(a)*R*dy[0],c[1]+Math.cos(a)*R*dy[1],c[2]+Math.sin(a)*R];
   const B=batch('white','add').d;[[SP[0],SP[1]-.5,SP[2]],pp(a0),pp(a1)].forEach((p,i)=>B.push(p[0],p[1],p[2],0,0,i?.035:.11,i?.033:.105,i?.028:.09,.3));}
 face(1,1,MY+.02,MX-6,MX+4,MZ-5,MZ+5,'dot',{fit:true,layer:'add',e:.55,tint:[1,.95,.8],cell:11});
}
