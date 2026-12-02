/* ================================================================ DREAM 06 · the cabin in the storm */
ZN.cabin={amb:[.06,.052,.058]};
mk('cabinstone',64,64,(x,w,h)=>{fill(x,w,h,'#2c2a28');for(let i=0;i<34;i++){const v=58+rnd()*46|0;x.fillStyle=`rgb(${v},${v-2},${v-6})`;x.beginPath();x.ellipse(rnd()*w,rnd()*h,5+rnd()*7,3.5+rnd()*4,rnd()*.6-.3,0,7);x.fill();}grain(x,w,h,700,.18);},{s:1.8});
mk('plankdoor',64,64,(x,w,h)=>{fill(x,w,h,'#4a3420');for(let i=0;i<w;i+=13){x.fillStyle='#22160c';x.fillRect(i,0,1,h);for(let k=0;k<8;k++){x.fillStyle='rgba(20,12,6,.2)';x.fillRect(i+1+(rnd()*11|0),0,1,h);}}
  x.fillStyle='#1c1c1e';x.fillRect(0,9,w,4);x.fillRect(0,50,w,4);x.fillStyle='#55565a';for(let i=5;i<w;i+=13){x.fillRect(i,10,2,2);x.fillRect(i,51,2,2);}},{s:1});
mk('ember',32,16,(x,w,h)=>{fill(x,w,h,'#140805');for(let i=0;i<190;i++){x.fillStyle=`rgba(255,${70+rnd()*120|0},20,${.35+rnd()*.65})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*3|0),1);}},{clamp:1});
mk('storm',128,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5d6a86');g.addColorStop(1,'#2a3142');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#10141c';for(let i=0;i<14;i++){const px=rnd()*w,ph=18+rnd()*30;x.beginPath();x.moveTo(px,h-ph);x.lineTo(px-7,h);x.lineTo(px+7,h);x.fill();}
  x.strokeStyle='rgba(200,215,240,.35)';for(let i=0;i<120;i++){const px=rnd()*w,py=rnd()*h;x.beginPath();x.moveTo(px,py);x.lineTo(px-3,py+8);x.stroke();}},{clamp:1});
mk('wolf',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#030304';x.beginPath();x.moveTo(8,64);x.lineTo(10,40);x.lineTo(16,28);x.lineTo(20,18);x.lineTo(19,5);x.lineTo(26,12);x.lineTo(32,10);x.lineTo(38,12);x.lineTo(45,5);x.lineTo(44,18);x.lineTo(48,28);x.lineTo(54,40);x.lineTo(57,64);x.fill();
  x.beginPath();x.moveTo(26,22);x.lineTo(38,22);x.lineTo(35,36);x.lineTo(29,36);x.fill();x.fillStyle='#e8d23a';x.fillRect(25,18,3,2);x.fillRect(36,18,3,2);x.fillStyle='#b9b4a6';x.fillRect(29,33,1,2);x.fillRect(34,33,1,2);},{clamp:1});
mk('rainpane',16,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(150,170,200,.14)';x.fillRect(0,0,w,h);x.fillStyle='rgba(200,215,240,.45)';for(let i=0;i<9;i++)x.fillRect(rnd()*w|0,rnd()*h|0,1,3+(rnd()*7|0));},{s:.5});
useWorld('cabin');setZ('cabin');
light(-2.85,.45,0,[1,.42,.12],5);light(-2.3,1.3,0,[.32,.13,.05],6.5);light(2.6,1.6,0,[.05,.07,.12],3.5);light(1.2,1.5,2.1,[.06,.08,.14],3.5);
box(-3.8,-.3,-2.8,3.8,0,2.8,{s:'cutstone',t:'wood'});box(-3.8,2.6,-2.8,3.8,2.9,2.8,'joist',{nc:1});
[-2,0,2].forEach(x=>box(x-.1,2.38,-2.5,x+.1,2.6,2.5,'wooddark',{nc:1}));
box(-3.8,0,-2.8,-3.5,2.6,2.8,'cabinstone');box(-3.8,0,-2.8,3.8,2.6,-2.5,'cabinstone');
wall(2,2.5,2.8,-3.8,3.8,0,2.6,'cabinstone',[{a0:.6,a1:1.8,y0:1,y1:1.9}]);
wall(0,3.5,3.8,-2.8,2.8,0,2.6,'cabinstone',[{a0:-.5,a1:.5,y0:0,y1:2.05}]);
// window: frame, wet glass, the night beyond
box(1.17,1,2.6,1.23,1.9,2.66,'wooddark',{nc:1});box(.6,1.42,2.6,1.8,1.48,2.66,'wooddark',{nc:1});face(2,1,2.63,.6,1.8,1,1.9,'rainpane',{layer:'a',e:1});
DYN='cstorm';face(2,-1,5.2,-3,5,-1,4,'storm',{fit:true,e:.17,nofog:1,cell:99});DYN='';
// the door, its small pane, and what stands outside it
DYN='cdoor';var cdoorN=cols.length;wall(0,3.56,3.66,-.5,.5,0,2.05,'plankdoor',[{a0:-.2,a1:.2,y0:1.42,y1:1.84}]);var cdoorCols=cols.slice(cdoorN).map(q=>({c:q,a:q[1],b:q[4]}));box(3.5,.95,.36,3.56,1.05,.42,'white',{nc:1,tint:[.2,.2,.22]});DYN='';
DYN='cdoor';face(0,1,3.6,-.2,.2,1.42,1.84,'rainpane',{layer:'a',e:1});DYN='cstorm';face(0,-1,6.4,-4,4,-1,4,'storm',{fit:true,e:.17,nofog:1,cell:99});DYN='';
DYN='wolf';face(0,-1,4.25,-1.15,1.15,-.1,2.55,'wolf',{fit:true,e:1,nofog:1,cell:99});DYN='';
// the fire, nearly out
box(-3.5,0,-1.05,-3.05,1.45,-.6,'cabinstone',{s:1.2});box(-3.5,0,.6,-3.05,1.45,1.05,'cabinstone',{s:1.2});box(-3.5,1.45,-1.15,-2.95,1.62,1.15,'wooddark');box(-3.5,1.62,-.85,-3.2,2.6,.85,'cabinstone',{nc:1,s:1.2});
face(0,1,-3.495,-.6,.6,0,1.45,'white',{layer:'d',tint:[.02,.015,.012]});box(-3.5,0,-.6,-2.7,.06,.6,'cutstone',{nc:1,tint:[.5,.5,.5]});
box(-3.4,.06,-.4,-3.15,.2,.35,'white',{nc:1,tint:[.09,.06,.04]});box(-3.3,.16,-.3,-3.1,.3,.42,'white',{nc:1,tint:[.08,.05,.035]});
face(1,1,.305,-3.3,-3.1,-.3,.42,'ember',{fit:true,layer:'d',e:1.7});face(0,1,-3.095,-.3,.42,.16,.3,'ember',{fit:true,layer:'d',e:1.7});face(0,1,-3.145,-.4,-.3,.06,.2,'ember',{fit:true,layer:'d',e:1.4});
face(1,1,.07,-3.1,-2.2,-.8,.8,'dot',{fit:true,layer:'add',e:.16,tint:[1,.45,.12],cell:9});
// couch facing the fire, rug, a few belongings
box(-1.3,0,-1,-.3,.45,1,'couch');box(-.5,.45,-1,-.3,.98,1,'couch',{nc:1,tint:[.9,.9,.9]});box(-1.3,.45,-1,-.5,.66,-.84,'couch',{nc:1});box(-1.3,.45,.84,-.5,.66,1,'couch',{nc:1});
box(-1.25,.45,-.8,-.55,.5,.2,'quilt',{nc:1,tint:[.5,.4,.4]});
face(1,1,.004,-2.7,-1.45,-1,1,'rug',{fit:true,layer:'d',tint:[.55,.5,.5]});
box(.9,0,-2.45,2.1,.78,-1.75,'wood');box(1.2,.78,-2.2,1.32,.98,-2.08,'white',{nc:1,tint:[.75,.72,.6]});box(1.6,.78,-2.3,1.9,.84,-2,'white',{nc:1,tint:[.3,.3,.32]});
box(2.3,0,-2.45,2.75,.45,-2,'wood');box(-3.45,0,1.7,-2.6,.7,2.45,'wood',{tint:[.7,.6,.5]});[0,.22,.44].forEach(y=>box(-3.4,y,1.75,-2.65,y+.2,2.4,'wooddark',{nc:1,s:.4}));
box(-1.5,1.5,-2.5,.2,1.56,-2.25,'wooddark',{nc:1});[-1.3,-.9,-.4,0].forEach(x=>box(x,1.56,-2.46,x+.16,1.78,-2.3,'white',{nc:1,tint:[.35,.4,.38]}));
box(2.9,0,1.9,3.3,.5,2.3,'metal',{tint:[.5,.5,.5]});box(3.42,1.1,-1.6,3.5,1.9,-1.2,'white',{nc:1,tint:[.22,.18,.14]});
