/* ================================================================ DREAM 12 · the wine cellar, and the house on the inlet at night */
ZN.cellar={amb:[.1,.05,.05]};ZN.inlet={amb:[.09,.11,.18],sun:[.05,.06,.1]};
mk('winerack',64,64,(x,w,h)=>{fill(x,w,h,'#2a1a0e');for(let r=0;r<4;r++)for(let c=0;c<4;c++){const px=c*16,py=r*16;x.fillStyle='#120a05';x.fillRect(px+1,py+1,14,14);if(rnd()<.8){x.fillStyle=['#16301c','#0c0c10','#2a1410','#1c2a20'][rnd()*4|0];x.beginPath();x.arc(px+8,py+8,5.5,0,7);x.fill();x.fillStyle='rgba(200,210,190,.18)';x.beginPath();x.arc(px+6.5,py+6.5,1.6,0,7);x.fill();x.fillStyle='rgba(190,180,150,.25)';x.fillRect(px+3,py+3,10,1);}}
  x.fillStyle='#4a321c';for(let i=0;i<=4;i++){x.fillRect(i*16-1,0,2,h);x.fillRect(0,i*16-1,w,2);}},{s:1});
mk('exitred',64,32,(x,w,h)=>{fill(x,w,h,'#1a0504');x.fillStyle='#ff3a28';x.font='bold 22px Arial, Helvetica, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('EXIT',32,17);},{clamp:1});
mk('bbush',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<46;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*12;x.fillStyle=['#122a18','#18381e','#0e2014','#1e4426'][rnd()*4|0];x.beginPath();x.ellipse(16+Math.cos(a)*r,15+Math.sin(a)*r*.8,3+rnd()*3,2.5+rnd()*2.5,0,0,7);x.fill();}x.fillStyle='#3a2a1c';x.fillRect(15,24,2,8);for(let i=0;i<16;i++){x.fillStyle=rnd()<.7?'#4a5ac8':'#7a86e0';x.fillRect(5+rnd()*22|0,5+rnd()*18|0,1,1);}},{clamp:1});
mk('film',256,128,(x,w,h)=>{const C=(k,f)=>{x.save();x.translate((k%2)*128,(k>>1)*64);x.beginPath();x.rect(0,0,128,64);x.clip();f();x.restore();};
  C(0,()=>{x.fillStyle='#c8ccd6';x.fillRect(0,0,128,64);x.fillStyle='#8a90a0';x.fillRect(0,44,128,20);x.fillStyle='#1a1c22';[[40,1],[84,-1]].forEach(q=>{x.beginPath();x.arc(q[0],22,8,0,7);x.fill();x.fillRect(q[0]-11,30,22,34);});});
  C(1,()=>{x.fillStyle='#0c0e14';x.fillRect(0,0,128,64);x.fillStyle='#1c2028';x.fillRect(0,46,128,18);[[46,40],[80,40]].forEach(q=>{const g=x.createRadialGradient(q[0],q[1],1,q[0],q[1],16);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(1,'rgba(255,250,220,0)');x.fillStyle=g;x.fillRect(q[0]-16,q[1]-16,32,32);});});
  C(2,()=>{x.fillStyle='#e6e8ee';x.fillRect(0,0,128,64);x.fillStyle='#fff';x.beginPath();x.arc(90,20,9,0,7);x.fill();x.fillStyle='#6a7080';x.beginPath();x.moveTo(0,48);x.lineTo(30,34);x.lineTo(62,44);x.lineTo(100,36);x.lineTo(128,46);x.lineTo(128,64);x.lineTo(0,64);x.fill();x.fillStyle='#30343c';x.fillRect(20,40,3,12);x.fillRect(14,36,15,6);});
  C(3,()=>{x.fillStyle='#50545e';x.fillRect(0,0,128,64);x.fillStyle='#b8bcc8';x.beginPath();x.ellipse(64,36,22,28,0,0,7);x.fill();x.fillStyle='#16181c';x.beginPath();x.ellipse(64,14,26,14,0,0,7);x.fill();x.fillRect(52,32,7,3);x.fillRect(69,32,7,3);x.fillRect(58,48,12,2);});},{clamp:1});
const INH=x=>x>24?(x-24)*.22:0,inletOK=(x,z)=>x>-34&&x<82&&z>-24&&z<13.2;
useWorld('inlet');setZ('inlet');
{const GD={tint:[.5,.62,.5]},YL={tint:[1.5,.3,.26]},D={layer:'d',fit:true,cell:99};
 // ground, the hill to the left, the water, the far shore
 face(1,1,0,-90,24,-70,13.6,'grass',GD);poly([[24,0,-70],[114,19.8,-70],[114,19.8,13.6],[24,0,13.6]],'grass',{n:[-.21,.98,0],tint:GD.tint});cols.push([-100,-1,-80,120,0,20]);
 face(1,1,-.5,-320,420,13.6,150,'water',{e:1,tint:[.1,.14,.24],cell:99});face(1,1,.15,-320,420,150,360,'grass',{tint:[.3,.4,.34],cell:20});face(2,-1,150,-320,420,-.6,.15,'dirt',{tint:[.3,.3,.3],cell:99});
 for(let i=0;i<40;i++){const x=-60+i*4.4+((i*7)%5)*.5,s=.5+((i*13)%7)*.14;box(x-s,INH(x)-.7,13.6-s,x+s,INH(x)+s*.5,13.6+s*.8,'boulder',{nc:1,tint:[.4,.42,.5]});}
 box(-8.2,-.9,13,-6.6,.3,23,'wood',{nc:1,tint:[.5,.46,.4]});[[-8.2,16],[-6.7,16],[-8.2,22.8],[-6.7,22.8]].forEach(q=>box(q[0],-1.2,q[1],q[0]+.14,.9,q[1]+.14,'wooddark',{nc:1}));box(-6.3,-.6,18,-4.9,-.1,21.6,'white',{nc:1,tint:[.3,.5,.4]});box(-6.2,-.1,18.1,-5,0,21.5,'white',{nc:1,tint:[.12,.1,.08]});
 // sky: stars, a moon, its light on the water
 for(let i=0;i<150;i++){const a=(i*2.399)%6.28318,e=.08+((i*.618)%1)*1.2,d=[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)],c=[d[0]*390,d[1]*390,d[2]*390],s=.5+((i*7)%5)*.3,b=.5+((i*11)%6)*.1;if(Math.abs(d[2])>Math.abs(d[0]))face(2,d[2]>0?-1:1,c[2],c[0]-s,c[0]+s,c[1]-s,c[1]+s,'white',{e:1,nofog:1,tint:[b,b,b*1.1],cell:99});else face(0,d[0]>0?-1:1,c[0],c[2]-s,c[2]+s,c[1]-s,c[1]+s,'white',{e:1,nofog:1,tint:[b,b,b*1.1],cell:99});}
 face(2,-1,385,-150,-126,96,120,'dot',{fit:true,e:1.6,nofog:1,layer:'add',tint:[1,.98,.86],cell:99});for(let k=0;k<9;k++)face(1,1,-.48,-58-k*7-1.6,-58-k*7+1.6+k*.4,26+k*6.6,27+k*6.6,'white',{e:.22,nofog:1,layer:'d',tint:[1,.98,.86],cell:99});
 // ---- the house: stone below, yellow clapboard above, a deck over the water side, a line of washing
 const w2=(ax,cIn,cOut,a0,a1,ops)=>{const m=(cIn+cOut)/2;setZ('cellar');wall(ax,Math.min(cIn,m),Math.max(cIn,m),a0,a1,0,2.4,'block',ops,{tint:[1.5,1.5,1.5]});setZ('inlet');wall(ax,Math.min(m,cOut),Math.max(m,cOut),a0,a1,0,2.6,'cabinstone',ops,{tint:[.8,.8,.86]});};
 w2(2,-.3,0,-5,5,[{a0:-.5,a1:.5,y0:0,y1:2.05}]);w2(2,-7.7,-8,-5,5,[]);w2(0,-4.7,-5,-7.7,-.3,[]);w2(0,4.7,5,-7.7,-.3,[]);
 box(-5,2.6,-8,5,8,0,'siding',YL);setZ('cellar');face(1,-1,2.4,-4.7,4.7,-7.7,-.3,'plaster',{tint:[1.3,1.3,1.3]});face(1,1,0,-4.7,4.7,-7.7,-.3,'concrete',{layer:'d',tint:[1.2,1.2,1.2]});setZ('inlet');
 [[.6,-1],[-8.6,1]].forEach(q=>poly([[-5.5,7.9,q[0]],[5.5,7.9,q[0]],[5.5,11.6,-4],[-5.5,11.6,-4]],'shingle',{n:[0,.8,-q[1]*.6],tint:[.4,.4,.46]}));[-5,5].forEach(x=>poly([[x,8,0],[x,8,-8],[x,11.6,-4]],'siding',{n:[x<0?-1:1,0,0],tint:YL.tint,uvs:[[0,-5],[5,-5],[2.5,-7.2]]}));box(2,10.2,-5,2.8,12.6,-4.2,'cabinstone',{nc:1});
 {const WT={nc:1,tint:[1.5,1.5,1.5]};[[-5.06,-.06],[4.94,-.06],[-5.06,-8.06],[4.94,-8.06]].forEach(q=>box(q[0],2.6,q[1],q[0]+.12,8,q[1]+.12,'white',WT));box(-5.06,2.6,-8.06,5.06,2.78,.06,'white',WT);box(-5.5,7.82,.4,5.5,8,.62,'white',WT);box(-5.5,7.82,-8.62,5.5,8,-8.4,'white',WT);
  [-5.08,5.02].forEach(x=>{[[.5,-4],[-8.5,-4]].forEach(q=>poly([[x,7.9,q[0]],[x+.06,7.9,q[0]],[x+.06,11.62,q[1]],[x,11.62,q[1]]],'white',{tint:[1.5,1.5,1.5],n:[x<0?-1:1,0,0]}));[[.5,-4],[-8.5,-4]].forEach(q=>poly([[x,7.9,q[0]],[x,8.14,q[0]],[x,11.86,q[1]],[x,11.62,q[1]]],'white',{tint:[1.5,1.5,1.5],n:[x<0?-1:1,0,0]}));});}
 [[-3.6,1],[1.9,0]].forEach(q=>face(2,1,0,q[0],q[0]+1.7,3.9,5.5,q[1]?'subwinlit':'subwin',Object.assign({e:q[1]?1:null},D)));face(2,1,0,-.6,.5,2.9,5,'fdoor',D);face(2,1,0,-.9,.9,6.4,7.5,'subwin',D);
 [[-5,-6,1],[-5,-3,0]].forEach(q=>face(0,-1,-5,q[1],q[1]+1.6,4,5.5,q[2]?'subwinlit':'subwin',Object.assign({e:q[2]?1:null},D)));[-6.4,-2.6].forEach(z=>face(0,1,5,z,z+1.6,4,5.5,'subwin',D));
 box(-5,2.74,0,5,2.9,3.2,'wood',{nc:1,tint:[.6,.52,.42]});[[-4.9,3.05],[4.76,3.05],[-2.2,3.05],[2.06,3.05]].forEach(q=>box(q[0],0,q[1],q[0]+.14,2.74,q[1]+.14,'wood',{tint:[.8,.76,.7]}));
 [[-5,3.14,5,3.2],[-5,0,-4.94,3.2],[4.94,0,5,3.2]].forEach(q=>{box(q[0],3.8,q[1],q[2],3.88,q[3],'white',{nc:1,tint:[.7,.7,.72]});});for(let x=-4.9;x<5;x+=.5)box(x,2.9,3.15,x+.05,3.8,3.19,'white',{nc:1,tint:[.7,.7,.72]});
 light(0,2.3,1.6,[.6,.48,.3],6);box(-.08,2.5,1.5,.08,2.72,1.66,'white',{nc:1,e:1.3,tint:[1,.85,.55]});light(-2.8,4.6,1.4,[.5,.4,.26],5);
 {const A=[4.96,3.95,3.17],B=[16,INH(16)+4.3,9.5],L=k=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k-.5*Math.sin(k*3.14159),A[2]+(B[2]-A[2])*k];rod([16,INH(16)-.2,9.5],[16,INH(16)+4.4,9.5],.07,'wood',{tint:[.6,.56,.5]});cols.push([15.8,0,9.3,16.2,5,9.7]);
  for(let k=0;k<12;k++)rod(L(k/12),L((k+1)/12),.012,'white',{e:1,tint:[.5,.5,.55]});
  [[.14,.2,1.5,[.8,.8,.84]],[.36,.1,.75,[.2,.3,.6]],[.48,.1,.7,[.7,.2,.2]],[.6,.07,.5,[.8,.76,.6]],[.7,.04,.3,[.5,.5,.5]],[.76,.04,.3,[.5,.5,.5]]].forEach(q=>{const a=L(q[0]),b=L(q[0]+q[1]);poly([[a[0],a[1],a[2]],[b[0],b[1],b[2]],[b[0],b[1]-q[2],b[2]],[a[0],a[1]-q[2],a[2]]],'white',{n:[.47,0,-.88],tint:q[3]});});}
 // ---- the cellar
 setZ('cellar');light(0,2,-1.2,[1,.1,.07],8);light(0,1.6,-5,[.4,.04,.04],7);
 box(-.34,2.1,-.42,.34,2.36,-.32,'white',{nc:1,tint:[.08,.02,.02]});face(2,-1,-.42,-.3,.3,2.12,2.34,'exitred',{layer:'d',fit:true,e:1.7,cell:99});
 box(-4.7,0,-7.3,-4.25,2.1,-.9,'winerack');box(4.25,0,-7.3,4.7,2.1,-.9,'winerack');box(-1.4,0,-4.6,-.95,1.7,-2.2,'winerack');box(.95,0,-5.6,1.4,1.7,-3.2,'winerack');
 [[-3.4,0],[-2.2,0],[-2.8,1.05],[2.4,0],[3.5,0]].forEach(q=>{box(q[0]-.5,q[1],-7.7,q[0]+.5,q[1]+1,-6.6,'wooddark',{nc:1,tint:[.7,.6,.5]});face(2,1,-6.6,q[0]-.5,q[0]+.5,q[1],q[1]+1,'dot',{layer:'d',fit:true,tint:[.5,.36,.24],cell:99});});cols.push([-3.9,0,-7.7,-1.7,2,-6.6],[1.9,0,-7.7,4,1,-6.6]);
 box(-.4,0,-6.3,.4,.8,-5.7,'wood',{tint:[.6,.5,.4]});box(-.12,.8,-6.1,-.02,1.1,-6,'white',{nc:1,tint:[.1,.2,.12]});box(.1,.8,-6.05,.26,.84,-5.9,'white',{nc:1,tint:[.6,.56,.44]});box(2.6,0,-2,3.2,.5,-1.4,'cardboard',{tint:[.6,.5,.4]});
 poly([[-4.68,2.38,-7.68],[-3.5,2.38,-7.68],[-4.68,1.3,-7.68]],'web',{e:.3,tint:[1,.7,.7],uvs:[[0,0],[.92,0],[0,.92]]});poly([[4.68,2.38,-.32],[3.6,2.38,-.32],[4.68,1.4,-.32]],'web',{e:.3,tint:[1,.7,.7],uvs:[[0,0],[.92,0],[0,.92]]});
 DYN='wdoor';box(-.5,0,-.22,.5,2.05,-.1,'plankdoor',{fit:true});var wdoorCol=cols[cols.length-1],wdoorY=[wdoorCol[1],wdoorCol[4]];box(-.36,.95,-.28,-.3,1.05,-.22,'white',{nc:1,tint:[.3,.3,.32]});DYN='wdoorOpen';setZ('inlet');box(.5,0,0,.6,2.05,.98,'plankdoor',{fit:true,nc:1});DYN='';
 // ---- the hill to the left: highbush blueberries in rows
 for(let r=0;r<13;r++){const x=36+r*3.6,y=INH(x);for(let z=-20;z<11;z+=1.7){const zz=z+((r*5+z*3|0)%3)*.12,t=.36+((r*7+(z*10|0))%5)*.03,o={fit:true,e:1,tint:[t,t*1.1,t*1.25],cell:99};face(2,1,zz,x-.9,x+.9,y-.1,y+1.9,'bbush',o);face(0,1,x,zz-.9,zz+.9,y-.1,y+1.9,'bbush',o);}}
 {const x=31,z=-12;box(x,0,z,x+.12,1.9,z+.12,'wooddark');box(x,0,z+2.2,x+.12,1.9,z+2.32,'wooddark');box(x-.04,1,z,x,1.8,z+2.32,'white',{nc:1,tint:[.7,.7,.74]});[[1.55,1.7,.2,2.1],[1.32,1.44,.5,1.8],[1.1,1.2,.8,1.5]].forEach(q=>box(x-.06,q[0],z+q[2],x-.04,q[1],z+q[3],'white',{nc:1,tint:[.16,.2,.5]}));
  box(32,INH(32),-17,35,INH(35)+2.4,-14.6,'wood',{tint:[.5,.44,.4]});poly([[31.7,INH(35)+2.4,-17.3],[35.3,INH(35)+2.4,-17.3],[35.3,INH(35)+3.2,-15.8],[31.7,INH(35)+3.2,-15.8]],'shingle',{tint:[.4,.4,.46]});poly([[31.7,INH(35)+2.4,-14.3],[35.3,INH(35)+2.4,-14.3],[35.3,INH(35)+3.2,-15.8],[31.7,INH(35)+3.2,-15.8]],'shingle',{tint:[.4,.4,.46]});}
 // trees behind the house and along the top of the hill
 for(let i=0;i<46;i++){const x=-70+i*3.4+((i*7)%5),z=-26-((i*13)%9)*2.2;tree(x,INH(x)-.3,z,9+((i*5)%7),[.1,.14,.16]);}for(let i=0;i<16;i++){const z=-22+i*2.3;tree(86+((i*3)%4),INH(86)-.4,z,9+((i*5)%6),[.1,.14,.16]);}
 for(let i=0;i<10;i++){const x=-34-((i*7)%20),z=-18+i*3;tree(x,-.3,z,9+((i*5)%6),[.1,.14,.16]);}
 // ---- across the way, on a point of land jutting into the water: the drive-in, its screen turned partly away
 {const O=[-67,122],N=[.17,-.985],R=[.985,.17],W=(u,y,v)=>[O[0]+R[0]*u+N[0]*v,y,O[1]+R[1]*u+N[1]*v],PT=[[-30,150],[-112,150],[-106,74],[-39,71]],DK={e:1,nofog:1,tint:[.03,.03,.04]};
  poly(PT.map(p=>[p[0],.16,p[1]]),'gravel',{n:[0,1,0],tint:[.26,.27,.32]});for(let i=0;i<4;i++){const a=PT[i],b=PT[(i+1)%4];if(i===0)continue;poly([[a[0],-.6,a[1]],[b[0],-.6,b[1]],[b[0],.16,b[1]],[a[0],.16,a[1]]],'dirt',{tint:[.3,.3,.32]});
    for(let k=0;k<9;k++){const t=k/9+.05,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,q=.6+(k%3)*.3;box(x-q,-.8,z-q,x+q,q*.5,z+q,'boulder',{nc:1,tint:[.3,.32,.4]});}}
  poly([W(-17.6,3.4,-.5),W(17.6,3.4,-.5),W(17.6,19.6,-.5),W(-17.6,19.6,-.5)],'white',DK);poly([W(-17.6,3.4,0),W(17.6,3.4,0),W(17.6,19.6,0),W(-17.6,19.6,0)],'white',DK);[-17.6,17.6].forEach(u=>poly([W(u,3.4,-.5),W(u,3.4,0),W(u,19.6,0),W(u,19.6,-.5)],'white',DK));
  [-13,-4.5,4.5,13].forEach(u=>{rod(W(u,0,-.3),W(u,3.4,-.3),.35,'metal',{tint:[.2,.2,.24]});rod(W(u,0,-5),W(u,12,-.5),.2,'metal',{tint:[.2,.2,.24]});});
  [[0,0,.5,.5],[.5,0,1,.5],[0,.5,.5,1],[.5,.5,1,1]].forEach((f,i)=>{DYN='dscr'+i;poly([W(-17,4,.18),W(17,4,.18),W(17,19,.18),W(-17,19,.18)],'film',{e:1.15,nofog:1,uvs:[[f[2],f[3]],[f[0],f[3]],[f[0],f[1]],[f[2],f[1]]]});});DYN='';
  poly([W(-.4,3.3,37),W(.4,3.3,37),W(17,11.5,.3),W(-17,11.5,.3)],'shaft',{layer:'add',e:.1,nofog:1,tint:[.8,.86,1],uvs:[[0,1],[1,1],[1,0],[0,0]]});
  {const c=W(0,0,40);box(c[0]-6,.16,c[2]-3,c[0]+6,3.4,c[2]+3,'white',{nc:1,tint:[.14,.13,.16]});[-4.6,-1,2.6].forEach(x=>face(2,-1,c[2]-3,c[0]+x,c[0]+x+2,1.2,2.5,'subwinlit',Object.assign({e:1,nofog:1},D)));face(2,-1,c[2]-3.04,c[0]-5.6,c[0]+5.6,3,3.25,'white',{e:1,nofog:1,tint:[1,.25,.6],cell:99});}
  for(let r=0;r<4;r++)for(let c=0;c<10;c++){const u=-27+c*6,v=9+r*7;if((r*5+c*3)%7===0)continue;const p=W(u,0,v),x=p[0],z=p[2];if(x>-42||x<-104||z<75)continue;const t=[[.06,.07,.1],[.1,.05,.05],[.08,.08,.08],[.05,.08,.07]][(r+c)%4];
    box(x-.9,.6,z-2,x+.9,1.3,z+2.1,'white',{nc:1,tint:t});box(x-.8,1.3,z-.6,x+.8,1.8,z+1.5,'white',{nc:1,tint:[.03,.04,.06]});[-.8,.55].forEach(d=>face(2,-1,z-2.01,x+d,x+d+.25,.95,1.1,'white',{e:1,nofog:1,tint:[.8,.06,.05],cell:99}));}
  [[-34,144],[-38,104],[-108,120],[-106,92]].forEach(q=>tree(q[0],.1,q[1],9,[.06,.09,.11]));}
 for(let i=0;i<40;i++){const x=-200+i*10.5+((i*7)%6);tree(x,.1,156+((i*13)%9)*3,10+((i*5)%8),[.06,.09,.11]);}
 // three steeples further along the far shore, a few lit windows
 [[150,[.5,.5,.56]],[172,[.56,.5,.5]],[194,[.5,.54,.5]]].forEach((q,i)=>{const x=q[0],z=164+i*3;box(x-5,.15,z,x+5,7,z+12,'white',{nc:1,tint:[q[1][0]*.2,q[1][1]*.2,q[1][2]*.2]});box(x-1.6,.15,z-2,x+1.6,13+i,z+1,'white',{nc:1,tint:[q[1][0]*.2,q[1][1]*.2,q[1][2]*.2]});
   [[-1,1],[1,1]].forEach(s=>poly([[x-1.7,13+i,z-2],[x+1.7,13+i,z-2],[x,22+i*1.5,z-.5]],'white',{e:1,nofog:1,tint:[.05,.05,.07]}));[-3.4,2.2].forEach(d=>face(2,-1,z-.02,x+d,x+d+1.2,2,5,'white',{e:1,nofog:1,tint:[.9,.7,.36],cell:99}));face(1,1,-.48,x-1,x+1,110,149,'white',{e:.12,nofog:1,layer:'d',tint:[1,.8,.5],cell:99});});
 for(let i=0;i<26;i++){const x=-300+i*9.5+((i*7)%5);if(Math.abs(x)<50)continue;face(2,-1,156+((i*3)%4)*6,x,x+1.2,1.4,2.4,'white',{e:1,nofog:1,tint:[[1,.8,.45],[1,.9,.7],[.7,.8,1]][i%3],cell:99});}
}
