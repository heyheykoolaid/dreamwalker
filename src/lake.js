/* ================================================================ DREAM 02 · the house on the lake */
useWorld('lake');
const ZN={out:{amb:[.6,.64,.66],sun:[.3,.3,.25]},house:{amb:[.4,.4,.39]},b1:{amb:[.15,.125,.1]},b2:{amb:[.1,.09,.09]},store:{amb:[.04,.043,.047]}};
const setZ=z=>{ZONE=z;AMB=ZN[z].amb;SUN=ZN[z].sun||null;};
mk('grass',64,64,(x,w,h)=>{fill(x,w,h,'#5d7848');for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd()<.5?'40,70,35':'150,170,95'},${.1+rnd()*.25})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,1+(rnd()*3|0));}},{s:3});
mk('dirt',32,32,(x,w,h)=>{fill(x,w,h,'#6a5e49');grain(x,w,h,300,.2);},{s:3});
mk('gravel',64,64,(x,w,h)=>{fill(x,w,h,'#878378');for(let i=0;i<700;i++){const v=90+rnd()*90|0;x.fillStyle=`rgb(${v},${v-3},${v-10})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*2|0),1+(rnd()*2|0));}},{s:2.5});
mk('water',64,64,(x,w,h)=>{fill(x,w,h,'#5a727e');for(let i=0;i<70;i++){x.fillStyle=`rgba(${rnd()<.6?'205,222,228':'40,60,70'},${.12+rnd()*.2})`;x.fillRect(rnd()*w|0,rnd()*h|0,4+(rnd()*12|0),1);}},{s:9});
mk('forest',64,64,(x,w,h)=>{fill(x,w,h,'#2c4632');for(let r=0;r<5;r++)for(let i=0;i<9;i++){const cx=(i*7+r*4+rnd()*3)|0,cy=r*13+rnd()*4;x.fillStyle=['#233b2a','#31503a','#284431','#3a5a41'][rnd()*4|0];
  x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-5,cy+16);x.lineTo(cx+5,cy+16);x.fill();}},{s:1});
mk('pine',64,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#3d2c1c';x.fillRect(30,96,4,32);for(let k=6;k>=0;k--){const ay=4+k*13,hw=7+k*3.6;x.fillStyle=k%2?'#24402c':'#2e5136';x.beginPath();x.moveTo(32,ay);
  for(let i=0;i<=6;i++){const px=32-hw+i*hw/3;x.lineTo(px,ay+30-(i%2?5:0));}x.closePath();x.fill();}},{clamp:1});
mk('siding',64,64,(x,w,h)=>{fill(x,w,h,'#c6ccc4');grain(x,w,h,300,.08);for(let y=0;y<h;y+=8){x.fillStyle='#9aa39c';x.fillRect(0,y,w,1);x.fillStyle='#dfe4dd';x.fillRect(0,y+1,w,1);}},{s:1.6});
mk('shingle',64,64,(x,w,h)=>{fill(x,w,h,'#4a494c');grain(x,w,h,500,.16);for(let r=0;r<8;r++){x.fillStyle='#2f2e31';x.fillRect(0,r*8,w,1);for(let i=(r%2)*4;i<w;i+=8)x.fillRect(i,r*8,1,8);}},{s:1});
mk('drywall',32,32,(x,w,h)=>{fill(x,w,h,'#d4d0c4');grain(x,w,h,120,.05);},{s:3});
mk('beige',64,64,(x,w,h)=>{fill(x,w,h,'#b0a289');grain(x,w,h,1400,.14);},{s:1.5});
mk('lino',32,32,(x,w,h)=>{fill(x,w,h,'#d6cfae');x.fillStyle='#c4bb93';x.fillRect(0,0,16,16);x.fillRect(16,16,16,16);grain(x,w,h,80,.08);},{s:.8});
mk('cabinet',64,64,(x,w,h)=>{fill(x,w,h,'#a9844f');for(let i=0;i<70;i++){x.fillStyle='rgba(70,45,20,.12)';x.fillRect(rnd()*w|0,0,1,h);}x.strokeStyle='#6f5330';[0,32].forEach(px=>{x.strokeRect(px+3.5,3.5,25,57);x.fillStyle='#d9d2c0';x.fillRect(px+24,30,2,4);});},{s:1.2});
mk('bedding',64,64,(x,w,h)=>{fill(x,w,h,'#e6e3d9');grain(x,w,h,200,.05);x.fillStyle='#f4f2ea';x.fillRect(5,3,24,13);x.fillRect(35,3,24,13);x.strokeStyle='#bdb9ab';x.strokeRect(5.5,3.5,24,13);x.strokeRect(35.5,3.5,24,13);
  x.fillStyle='#d8d5c9';x.fillRect(0,20,w,3);x.fillStyle='#6d7d92';x.fillRect(0,23,w,41);x.fillStyle='#5c6b80';x.fillRect(0,23,w,2);x.fillRect(0,0,2,h);x.fillRect(62,0,2,h);for(let i=0;i<w;i+=8){x.fillStyle='rgba(255,255,255,.06)';x.fillRect(i,25,1,39);}},{clamp:1});
mk('wood',64,64,(x,w,h)=>{fill(x,w,h,'#775837');for(let i=0;i<100;i++){x.fillStyle=`rgba(${rnd()<.5?'40,25,10':'170,130,80'},${.05+rnd()*.13})`;x.fillRect(0,rnd()*h|0,w,1);}},{s:1.5});
mk('panel70',64,64,(x,w,h)=>{fill(x,w,h,'#4e3320');for(let i=0;i<120;i++){x.fillStyle=`rgba(${rnd()<.5?'20,10,4':'130,85,45'},${.05+rnd()*.14})`;x.fillRect(rnd()*w|0,0,1,h);}x.fillStyle='#24150b';for(let i=0;i<w;i+=8)x.fillRect(i+(i%16?1:0),0,1,h);},{s:1.6});
mk('joist',64,64,(x,w,h)=>{fill(x,w,h,'#5e4930');for(let i=0;i<80;i++){x.fillStyle='rgba(30,20,10,.14)';x.fillRect(0,rnd()*h|0,w,1);}[0,32].forEach(px=>{x.fillStyle='#32241a';x.fillRect(px,0,9,h);x.fillStyle='#74593a';x.fillRect(px+9,0,1,h);});},{s:1.6});
mk('shag',64,64,(x,w,h)=>{fill(x,w,h,'#774c21');for(let i=0;i<1500;i++){x.fillStyle=`rgba(${rnd()<.5?'50,28,10':'170,115,55'},${.15+rnd()*.3})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,1+(rnd()*2|0));}},{s:1.2});
mk('crt',32,32,(x,w,h)=>{fill(x,w,h,'#b7b09a');grain(x,w,h,100,.08);x.fillStyle='#8f8975';for(let i=4;i<28;i+=3)x.fillRect(i,3,1,6);},{s:.8});
mk('term',64,48,(x,w,h)=>{fill(x,w,h,'#031206');x.fillStyle='#3dff7a';x.font='7px monospace';x.fillText('HOUSE SYSTEM',4,9);x.fillText('READY.',4,19);x.fillText('> _',4,31);x.fillStyle='rgba(61,255,122,.07)';for(let j=0;j<h;j+=2)x.fillRect(0,j,w,1);},{clamp:1});
mk('couch',32,32,(x,w,h)=>{fill(x,w,h,'#573a23');for(let i=0;i<w;i+=2){x.fillStyle='rgba(25,14,6,.3)';x.fillRect(i,0,1,h);}grain(x,w,h,160,.14);x.fillStyle='rgba(20,12,6,.3)';x.fillRect(8,10,9,6);x.fillRect(20,22,6,5);},{s:.7});
mk('static',32,32,(x,w,h)=>{fill(x,w,h,'#888');grain(x,w,h,900,1);},{clamp:1});
mk('snes',32,32,(x,w,h)=>{fill(x,w,h,'#c4c2c9');x.fillStyle='#8d8b94';x.fillRect(6,4,20,9);x.fillStyle='#5d5b63';x.fillRect(8,6,16,5);x.fillStyle='#8f86c9';x.fillRect(5,20,7,5);x.fillRect(20,20,7,5);x.fillStyle='#a3a1a9';x.fillRect(0,30,w,2);},{clamp:1});
mk('crate',64,64,(x,w,h)=>{fill(x,w,h,'#977850');grain(x,w,h,300,.12);x.fillStyle='#5f4a2e';x.fillRect(0,31,w,2);x.fillRect(31,0,2,h);x.fillStyle='#c2a97c';[0,32].forEach(px=>[0,32].forEach(py=>x.fillRect(px+1,py+13,30,4)));
  x.fillStyle='#3f3020';x.font='bold 7px Arial';[0,32].forEach(px=>[0,32].forEach(py=>x.fillText('WATER',px+4,py+27)));},{clamp:1});
mk('cans',64,64,(x,w,h)=>{fill(x,w,h,'#17181a');const lc=['#b33a2e','#2f6f9a','#d2a53a','#4d8a45','#c9c4b4'];for(let r=0;r<4;r++)for(let i=0;i<8;i++){const px=i*8,py=r*16+1;x.fillStyle='#9a9ea3';x.fillRect(px+1,py,6,14);x.fillStyle=lc[(r*3+((i/2)|0))%5];x.fillRect(px+1,py+3,6,8);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(px+2,py,1,14);}},{clamp:1});
mk('sacks',64,64,(x,w,h)=>{fill(x,w,h,'#2a241c');const nm=['RICE','FLOUR','BEANS','OATS'];for(let r=0;r<4;r++){for(let i=0;i<2;i++){const px=i*32+(r%2?-8:0),py=r*16;x.fillStyle=r%2?'#b9a987':'#c6b792';x.beginPath();x.ellipse(px+16,py+8,16,7.5,0,0,7);x.fill();if(r%2){x.beginPath();x.ellipse(px+48,py+8,16,7.5,0,0,7);x.fill();}
  x.fillStyle='#5a4a30';x.font='bold 7px Arial';x.fillText(nm[(r+i)%4],px+6,py+11);}}},{clamp:1});
mk('drum',64,64,(x,w,h)=>{fill(x,w,h,'#15171a');[1,33].forEach(px=>{const g=x.createLinearGradient(px,0,px+30,0);g.addColorStop(0,'#1d3f6a');g.addColorStop(.4,'#3b6ea8');g.addColorStop(1,'#16335a');x.fillStyle=g;x.fillRect(px,3,30,61);x.fillStyle='#17335a';[18,40].forEach(py=>x.fillRect(px,py,30,2));x.fillStyle='#0f2440';x.fillRect(px,3,30,2);});},{clamp:1});
mk('jugs',64,64,(x,w,h)=>{fill(x,w,h,'#14171a');for(let r=0;r<2;r++)for(let i=0;i<4;i++){const px=i*16+2,py=r*32+6;x.fillStyle='#7fa8bd';x.fillRect(px,py,12,24);x.fillStyle='#a9cbd9';x.fillRect(px+2,py+2,2,20);x.fillStyle='#2e5fa0';x.fillRect(px+4,py-4,4,4);x.fillStyle='#5f8ba3';x.fillRect(px,py+12,12,1);}},{clamp:1});
mk('note',32,40,(x,w,h)=>{fill(x,w,h,'#e3dec8');x.fillStyle='#3a3a48';[[4,8,22],[4,13,18],[4,18,24],[4,26,20],[4,31,14]].forEach(l=>x.fillRect(l[0],l[1],l[2],1));x.fillStyle='#b33a2e';x.fillRect(14,1,4,3);},{clamp:1});
mk('glass',8,8,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(185,208,216,.17)';x.fillRect(0,0,w,h);});
// live camera feeds + the door between the dreams
const CAMW=64,CAMH=48,cams=[];
function mkTarget(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,fb,rb,w,h};}
[[-6.4,2.3,4.4,-.785,-.35,'out'],[6.5,2.3,0,1.5708,-.32,'out'],[5,-.8,2.5,.785,-.22,'b1'],[4,3.2,14,.418,-.22,'out'],[-22,5,-20,-2.31,-.13,'out'],[0,4,30,3.14159,-.12,'out']]
  .forEach((c,i)=>{const T=mkTarget(CAMW,CAMH);TEX['cam'+i]={t:T.t,s:1,cam:1};cams.push({T,p:c.slice(0,3),yaw:c[3],pitch:c[4],fog:c[5]});});

/* ---- outdoors */
setZ('out');
const GY=-.06,IR=t=>36+3*Math.sin(3*t)+2*Math.sin(5*t+1);
const land=(x,z)=>{const r=Math.hypot(x,z);return r<IR(Math.atan2(z,x))-1.3||(Math.abs(x)<2.1&&z>20&&z<115.4);};
{const WO={cell:35,e:1,tint:[.95,1,1.02]};face(1,1,-.4,-420,420,-420,-20,'water',WO);face(1,1,-.4,-420,420,20,420,'water',WO);face(1,1,-.4,-420,-20,-20,20,'water',WO);face(1,1,-.4,20,420,-20,20,'water',WO);}
face(1,1,GY,-12,12,-12,-4.8,'grass');face(1,1,GY,-12,12,4.8,12,'grass');face(1,1,GY,-12,-6.8,-5.3,5.3,'grass');face(1,1,GY,6.8,12,-5.3,5.3,'grass');
{const NS=44,FR=[0,.22,.42,.62,.82,1],sq=t=>11.5/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));
 const pt=(t,j)=>{const r0=sq(t),r=r0+(IR(t)-r0)*FR[j];return[Math.cos(t)*r,GY,Math.sin(t)*r];};
 for(let i=0;i<NS;i++){const t0=i/NS*6.28318,t1=(i+1)/NS*6.28318;
   for(let j=0;j<5;j++)poly([pt(t0,j),pt(t1,j),pt(t1,j+1),pt(t0,j+1)],'grass',{n:[0,1,0]});
   const a=pt(t0,5),b=pt(t1,5),k0=1+4/IR(t0),k1=1+4/IR(t1);poly([a,b,[b[0]*k1,-.8,b[2]*k1],[a[0]*k0,-.8,a[2]*k0]],'dirt',{n:[0,1,0]});}}
face(1,1,GY,-2.5,2.5,5.6,33.4,'gravel',{layer:'d'});
box(-2.5,-1.3,33,2.5,GY,150,{s:'dirt',t:'gravel'},{nc:1});
box(-2.6,0,115.6,-2.4,1.1,115.8,'wood');box(2.4,0,115.6,2.6,1.1,115.8,'wood');box(-2.6,.75,115.62,2.6,.95,115.78,'wood',{tint:[1.3,1.25,1.1]});
cols.push([-460,-.5,-460,460,0,-5],[-460,-.5,5,460,0,460],[-460,-.5,-5,-7,0,5],[7,-.5,-5,460,0,5]);
// the valley
const HNs=t=>.78+.25*Math.sin(2*t+.5)+.18*Math.sin(5*t+2)+.1*Math.sin(9*t),HR=[150,168,195,235,300],HH=[-.6,4,30,58,86];
const hillY=(r,t)=>{for(let j=0;j<4;j++)if(r<=HR[j+1]){const k=(r-HR[j])/(HR[j+1]-HR[j]);return(j?HH[j]*HNs(t):HH[0])*(1-k)+HH[j+1]*HNs(t)*k;}return HH[4]*HNs(t);};
{const HN=56,hp=(t,j)=>[Math.cos(t)*HR[j],j?HH[j]*HNs(t):HH[0],Math.sin(t)*HR[j]];
 for(let i=0;i<HN;i++){const t0=i/HN*6.28318,t1=(i+1)/HN*6.28318;for(let j=0;j<4;j++){DYN=j?'lhillA':'';const sh=(.55+j*.05)*(.85+rnd()*.3);
   poly([hp(t0,j),hp(t1,j),hp(t1,j+1),hp(t0,j+1)],j?'forest':'dirt',{e:1,tint:j?[sh*.9,sh*1.05,sh*.92]:[.8,.8,.75],uvs:[[i*2,-j*1.5],[i*2+2,-j*1.5],[i*2+2,-j*1.5-1.5],[i*2,-j*1.5-1.5]]});
   if(j){DYN='lhillB';poly([hp(t0,j),hp(t1,j),hp(t1,j+1),hp(t0,j+1)],'grass',{e:1,tint:[sh*1.15,sh*1.12,sh*1.0],uvs:[[i*3,-j*4],[i*3+3,-j*4],[i*3+3,-j*4-4],[i*3,-j*4-4]]});}DYN='';}}
}
const tree=(x,y,z,h,tn)=>{const w=h*.46,o={fit:true,e:1,tint:tn,cell:99};face(2,1,z,x-w/2,x+w/2,y,y+h,'pine',o);face(0,1,x,z-w/2,z+w/2,y,y+h,'pine',o);};
const LTC=[];DYN='ltree';
for(let i=0;i<230;i++){const t=rnd()*6.28318,r=153+rnd()*rnd()*75;if(Math.abs(Math.cos(t)*r)<6&&Math.sin(t)>0)continue;const s=.5+rnd()*.25,hh=11+rnd()*9;if(r<160&&t>1.5&&t<4.6)continue;tree(Math.cos(t)*r,hillY(r,t)-.5,Math.sin(t)*r,hh,[s*.85,s,s*.88]);}
for(let i=0;i<30;i++){const t=rnd()*6.28318,r=15+rnd()*17,x=Math.cos(t)*r,z=Math.sin(t)*r;if((Math.abs(x)<5&&z>0)||(Math.abs(x)<10&&Math.abs(z)<8))continue;const s=.62+rnd()*.25;tree(x,GY,z,6+rnd()*5,[s*.85,s,s*.88]);{const q=[x-.2,0,z-.2,x+.2,3,z+.2];cols.push(q);LTC.push(q);}}

for(let i=0;i<150;i++){const t=rnd()*6.28318,r=9+rnd()*(IR(t)-12),x=Math.cos(t)*r,z=Math.sin(t)*r;
  if((Math.abs(x)<4.2&&z>0)||(Math.abs(x)<9.2&&Math.abs(z)<7.2)||(x>6&&x<15&&Math.abs(z)<2.4))continue;const s=.5+rnd()*.3;tree(x,GY,z,8+rnd()*7,[s*.85,s,s*.88]);{const q=[x-.2,0,z-.2,x+.2,3,z+.2];cols.push(q);LTC.push(q);}}
DYN='lhillB';
// when the candles are spent: the hills built over, row on row
{const SD=[[.95,.93,.88],[.8,.84,.9],[.9,.82,.7],[.72,.78,.72],[.88,.74,.7],[.78,.76,.82]];
 for(let ring=0;ring<7;ring++){const r=162+ring*19,n=Math.round(r*6.28318/15);for(let i=0;i<n;i++){const t=(i+(ring%2)*.5+(rnd()-.5)*.3)/n*6.28318,x=Math.cos(t)*r,z=Math.sin(t)*r;if(Math.abs(x)<9&&z>0)continue;
   const y=hillY(r,t),w=3.2+rnd()*1.6,d=2.6+rnd()*1.2,h=3+(rnd()<.45?2.6:0),tn=SD[rnd()*6|0],alongX=Math.abs(Math.sin(t))>.7,a=alongX?w:d,b=alongX?d:w;
   box(x-a,y-6,z-b,x+a,y+h,z+b,'siding',{nc:1,e:1,tint:tn.map(v=>v*.8)});box(x-a-.4,y+h,z-b-.4,x+a+.4,y+h+.5,z+b+.4,'shingle',{nc:1,e:1,tint:[.8,.8,.82]});box(x-a*.55,y+h+.5,z-b*.55,x+a*.55,y+h+1.3,z+b*.55,'shingle',{nc:1,e:1,tint:[.7,.7,.72]});
   // dark windows facing the lake
   const fx=-Math.cos(t),fz=-Math.sin(t);if(Math.abs(fx)>Math.abs(fz)){const X=x+Math.sign(fx)*(a+.03);for(let k=-1;k<=1;k+=2)for(let f=0;f<h-1;f+=2.6)face(0,Math.sign(fx),X,z+k*b*.5-.5,z+k*b*.5+.5,y+f+1,y+f+2.1,'white',{e:1,tint:[.12,.14,.17]});}
   else{const Z=z+Math.sign(fz)*(b+.03);for(let k=-1;k<=1;k+=2)for(let f=0;f<h-1;f+=2.6)face(2,Math.sign(fz),Z,x+k*a*.5-.5,x+k*a*.5+.5,y+f+1,y+f+2.1,'white',{e:1,tint:[.12,.14,.17]});}}}}
DYN='';
/* ---- the bungalow */
function extWall(ax,cin,cout,a0,a1,ops){const m=(cin+cout)/2;
  setZ('house');wall(ax,Math.min(cin,m),Math.max(cin,m),a0,a1,0,2.5,'drywall',ops);
  setZ('out');wall(ax,Math.min(m,cout),Math.max(m,cout),a0,a1,-.7,2.62,'siding',ops);
  ops.forEach(o=>{if(o.y0>.1)face(ax,cout>cin?1:-1,m,o.a0,o.a1,o.y0,o.y1,'glass',{layer:'a',e:1});});}
setZ('house');
light(-3.8,1.5,3.9,[.5,.55,.6],6);light(-4.5,1.5,-3.9,[.45,.5,.55],6);light(-5.9,1.5,0,[.45,.5,.55],6);light(2.45,1.6,3.9,[.5,.55,.6],5.5);light(4,1.6,-3.9,[.45,.5,.55],5.5);light(6,1.5,0,[.5,.55,.6],5);light(-.5,1.2,4.2,[.5,.55,.58],5);
extWall(2,4.75,5,-7,7,[{a0:-5,a1:-2.6,y0:.9,y1:2},{a0:-1,a1:-.1,y0:0,y1:2.05},{a0:1.9,a1:3,y0:1.2,y1:2}]);
extWall(2,-4.75,-5,-7,7,[{a0:-5.5,a1:-3.5,y0:1.1,y1:2},{a0:3,a1:5,y0:1.1,y1:2}]);
extWall(0,-6.75,-7,-4.75,4.75,[{a0:-1.2,a1:1.2,y0:.9,y1:2}]);
extWall(0,6.75,7,-4.75,4.75,[{a0:-.45,a1:.45,y0:0,y1:2.05}]);
setZ('out');
poly([[-7.6,2.45,5.6],[7.6,2.45,5.6],[7.6,4.3,0],[-7.6,4.3,0]],'shingle',{n:[0,.95,.31],uvs:[[0,3],[8,3],[8,0],[0,0]]});
poly([[-7.6,2.45,-5.6],[7.6,2.45,-5.6],[7.6,4.3,0],[-7.6,4.3,0]],'shingle',{n:[0,.95,-.31],uvs:[[0,3],[8,3],[8,0],[0,0]]});
[-7,7].forEach(x=>poly([[x,2.6,-5],[x,2.6,5],[x,4.3,0]],'siding',{n:[x<0?-1:1,0,0],uvs:[[-5/1.6,-2.6/1.6],[5/1.6,-2.6/1.6],[0,-4.3/1.6]]}));
box(-1.4,-.2,5,.3,.04,5.9,'concrete',{nc:1});box(7,-.2,-.8,7.9,.04,.8,'concrete',{nc:1});box(7,0,.45,7.85,2.02,.51,'wood',{nc:1,tint:[1.25,1.2,1.1]});DYN='jamdoor';box(6.86,0,-.45,6.93,2.04,.45,'wood',{nc:1,tint:[1.15,1.1,1]});box(6.8,.95,.3,6.86,1.02,.36,'brass',{nc:1});DYN='';var JDC=[6.8,-999,-.5,7.05,-998,.5];cols.push(JDC);box(3,3.5,-1.2,3.7,5,-.5,'concrete',{nc:1,tint:[1.1,.8,.7]});
setZ('house');
box(-7,2.5,-5,7,2.62,5,'drywall',{nc:1,tint:[1.08,1.08,1.08]});
const GF={s:'concrete',t:'beige',b:'joist'},GO={zb:'b1'};
box(-7,-.4,-5,2,0,5,GF,GO);box(1.9,-.4,-3.6,6.3,0,5,GF,GO);box(6.2,-.4,-5,7,0,5,GF,GO);box(1.9,-.4,-5,6.3,0,-4.75,GF,GO);
face(1,1,.004,-6.75,-1.2,-4.75,-2,'lino',{layer:'d'});
// partitions: hallway down the middle of the east half, spare bedroom south of it, stair room north
wall(2,.6,.72,.5,6.75,0,2.5,'drywall',[{a0:2,a1:2.9,y0:0,y1:2.05}]);
wall(2,-.72,-.6,.5,6.75,0,2.5,'drywall',[{a0:3.5,a1:4.4,y0:0,y1:2.05}]);
box(.5,0,-4.75,.62,2.5,-.6,'drywall');box(.5,0,.72,.62,2.5,4.75,'drywall');box(4,0,.72,4.12,2.5,4.75,'drywall');
box(1.94,0,.74,2,2.02,1.6,'wood',{nc:1,tint:[1.35,1.3,1.2]});
// spare bedroom: made up and never slept in
box(1.75,0,2.7,3.15,.3,4.7,'wood');box(1.75,.3,2.7,3.15,.52,4.7,'white',{nc:1,tint:[.9,.89,.85]});face(1,1,.524,1.75,3.15,2.7,4.7,'bedding',{layer:'d',fit:[0,1,1,0]});
box(1.7,0,4.62,3.2,1.0,4.72,'wood',{nc:1});box(3.3,0,4.2,3.8,.5,4.7,'wood');box(3.5,.5,4.4,3.6,.72,4.5,'white',{nc:1,tint:[.8,.8,.75]});box(3.4,.72,4.3,3.7,.92,4.6,'white',{nc:1,tint:[.95,.92,.82]});
box(.7,0,3.2,1.2,1.1,4.7,'wood');
// living room and kitchen: furnished like a showroom
box(-6.6,0,1.5,-5.75,.42,3.7,'white',{tint:[.72,.7,.66]});box(-6.6,.42,1.5,-6.4,.85,3.7,'white',{nc:1,tint:[.72,.7,.66]});box(-4.9,0,2.1,-4.2,.38,3.1,'wood');
box(-3.6,.68,-2.7,-2.4,.74,-1.5,'wood',{nc:1});box(-3.1,0,-2.2,-2.9,.68,-2,'wood');cols.push([-3.6,0,-2.7,-2.4,.74,-1.5]);
[[-3.25,-3.25],[-3.25,-1.4]].forEach(p=>{box(p[0],0,p[1],p[0]+.45,.44,p[1]+.45,'wood');});
box(-6.75,0,-4.75,-2,.9,-4.15,'cabinet');box(-6.76,.9,-4.76,-1.98,.94,-4.12,'white',{nc:1,tint:[.75,.75,.72]});box(-3.3,1.4,-4.75,-2,2.1,-4.4,'cabinet',{nc:1});
box(-1.9,0,-4.75,-1.2,1.7,-4.05,'white',{tint:[.9,.9,.88]});face(2,1,-4.045,-1.72,-1.44,1.14,1.5,'note',{layer:'d',fit:true,tint:[1.35,1.35,1.3]});
// basement stairs
for(let k=0;k<13;k++)box(2+.3*k,-2.8,-4.75,2.3+.3*k,-.2*(k+1),-3.6,{s:'panel70',t:'wood'});
box(2,0,-3.6,6.2,.95,-3.48,'drywall');box(6.2,0,-4.75,6.32,.95,-3.6,'drywall');

/* ---- basement */
setZ('b1');
light(0,-.9,0,[1.1,.85,.5],11);light(-.4,-1.7,-.2,[.1,.5,.2],3.6);light(6.3,-1,-4.1,[.3,.3,.28],4.5);
box(-7,-3,-5,7,-.2,-4.75,'panel70');box(-7,-3,-5,-6.75,-.2,5,'panel70');box(6.75,-3,-5,7,-.2,5,'concrete');box(-7,-3,4.75,7,-.2,5,'concrete');
const SL={s:'concrete',t:'concrete',b:'concrete'},SO={zb:'b2'};
box(-7,-3.4,-5,-1.2,-2.8,5,SL,SO);box(1.2,-3.4,-5,7,-2.8,5,SL,SO);box(-1.2,-3.4,-5,1.2,-2.8,-1.2,SL,SO);box(-1.2,-3.4,1.2,1.2,-2.8,5,SL,SO);
face(1,1,-2.796,-2.3,-1.2,-2.3,2.3,'shag',{layer:'d'});face(1,1,-2.796,1.2,2.3,-2.3,2.3,'shag',{layer:'d'});face(1,1,-2.796,-1.2,1.2,-2.3,-1.2,'shag',{layer:'d'});face(1,1,-2.796,-1.2,1.2,1.2,2.3,'shag',{layer:'d'});
for(let z=-3.3;z<4.7;z+=.6)box(6.6,-2.8,z,6.75,-.4,z+.05,'wood',{nc:1});
face(1,-1,-.42,-.06,.06,-.06,.06,'white',{layer:'d',e:1.8,tint:[1,.85,.55]});box(-.01,-.75,-.01,.01,-.4,.01,'white',{nc:1,tint:[.3,.3,.3]});box(-.05,-.86,-.05,.05,-.74,.05,'white',{nc:1,e:1.6,tint:[1,.85,.55]});
box(4.8,-2.8,3.6,5.8,-1.1,4.6,'metal');box(3.6,-2.8,3.9,4.3,-1.2,4.6,'white',{tint:[.75,.75,.72]});
box(6.05,-2.8,-1.5,6.7,-1.9,-.8,'white',{tint:[.8,.8,.78]});box(6.05,-2.8,-.7,6.7,-1.9,0,'white',{tint:[.8,.8,.78]});
box(-5,-1.96,4.1,-2.5,-1.9,4.72,'wood',{nc:1});box(-4.9,-2.8,4.2,-4.8,-1.96,4.3,'wood',{nc:1});box(-2.7,-2.8,4.2,-2.6,-1.96,4.3,'wood',{nc:1});cols.push([-5,-2.8,4.1,-2.5,-1.9,4.72]);
box(-1.5,-2.8,3.9,-.8,-2.2,4.6,'cardboard');box(-1.4,-2.2,4,-.9,-1.75,4.5,'cardboard',{tint:[.9,.85,.8]});box(-.6,-2.8,4,.1,-2.3,4.6,'cardboard');
// the corner that goes down: a square of floor, the desk and the computer on it
const HATCH=2.42,platCols=[];
const PLX=5.55,PLZ=3.55;
function buildPlat(ox,oz){ox=ox||0;oz=oz||0;const z=ZONE;setZ('b1');DYN='plat';
box(-6.73+ox,-3.4,-4.73+oz,-4.37+ox,-2.8,-2.37+oz,'concrete');face(1,1,-2.796,-6.73+ox,-4.37+ox,-4.73+oz,-2.37+oz,'shag',{layer:'d'});
box(-6.2+ox,-2.8,-4.62+oz,-4.9+ox,-2.08,-4.02+oz,'wood');box(-5.83+ox,-2.08,-4.6+oz,-5.28+ox,-1.62,-4.2+oz,'crt',{nc:1});face(2,1,-4.195+oz,-5.76+ox,-5.35+ox,-2.02,-1.68,'term',{layer:'d',fit:true,e:1.15});
box(-5.78+ox,-2.08,-4.16+oz,-5.33+ox,-2.05,-4.04+oz,'crt',{nc:1,tint:[.8,.8,.78]});
DYN='hatch';
box(-6.75+ox,-3.38,-4.75+oz,-4.35+ox,-3.3,-2.35+oz,'metal',{nc:1,tint:[.7,.72,.75]});
DYN='';setZ(z);}
buildPlat(PLX,PLZ);

/* ---- the basement under the basement */
setZ('b2');
// the shaft the floor rides down
box(-1.45,-8.5,-1.45,-1.2,-3.3,1.45,'concrete');box(-1.45,-8.5,-1.45,1.45,-3.3,-1.2,'concrete');box(1.2,-8.5,-1.45,1.45,-3.3,1.45,'concrete');box(-1.45,-8.5,1.2,1.45,-3.3,1.45,'concrete');
YO=-5.2;
box(-7,-3.4,-5,-1.2,-3.1,3.25,'concrete',{nc:1});box(1.2,-3.4,-5,3.25,-3.1,3.25,'concrete',{nc:1});box(-1.2,-3.4,-5,1.2,-3.1,-1.2,'concrete',{nc:1});box(-1.2,-3.4,1.2,1.2,-3.1,3.25,'concrete',{nc:1});
light(-.9,-5,-3.3,[.4,.55,.5],7.5);light(-3.55,-5.3,2.72,[.8,.52,.22],6.5);light(0,-4,0,[.12,.1,.08],4);light(6,-4.6,-.2,[.16,.16,.14],4.5);
box(-7,-7,-5,3.25,-3.2,-4.75,'panel70');box(-7,-7,-4.75,-6.75,-3.2,3,'panel70');box(-7,-7,3,3.25,-3.2,3.25,'panel70');
wall(0,3,3.25,-4.75,3,-6.4,-3.2,'panel70',[{a0:-1,a1:.6,y0:-6.4,y1:-4.2}]);
box(-7,-7,-5,-1.2,-6.4,3.25,{s:'concrete',t:'shag'});box(1.2,-7,-5,3.25,-6.4,3.25,{s:'concrete',t:'shag'});box(-1.2,-7,-5,1.2,-6.4,-1.2,{s:'concrete',t:'shag'});box(-1.2,-7,1.2,1.2,-6.4,3.25,{s:'concrete',t:'shag'});
box(3.25,-7,-1.25,8.75,-6.4,.85,'concrete');box(3.25,-6.4,-1.25,8.75,-4.2,-1,'concrete');box(3.25,-6.4,.6,8.75,-4.2,.85,'concrete');box(3.25,-4.2,-1.25,8.75,-4,.85,'concrete',{nc:1});
// the wall of screens
box(-3.4,-6.4,-4.75,1.6,-5.6,-4,'metal');
for(let i=0;i<6;i++){const x=-3.25+(i%3)*1.62,y=-5.6+(i/3|0)*.76;box(x,y,-4.75,x+1.5,y+.74,-4.25,'crt',{nc:1,tint:[.5,.5,.48]});DYN='camon';face(2,1,-4.245,x+.12,x+1.38,y+.08,y+.66,'cam'+i,{layer:'d',fit:[0,1,1,0],e:1.1,cell:9});DYN='';}
cols.push([-3.4,-6.4+YO,-4.75,1.6,-4+YO,-4.25]);
// the screens stay dark until something comes up the road
DYN='camoff';for(let i=0;i<6;i++){const x=-3.25+(i%3)*1.62,y=-5.6+(i/3|0)*.76;face(2,1,-4.245,x+.12,x+1.38,y+.08,y+.66,'white',{layer:'d',e:.3,tint:[.03,.035,.04],cell:9});}DYN='';
box(-1.2,-6.4,-3.4,-.7,-5.95,-2.9,'metal',{tint:[.5,.5,.5]});box(-1.2,-5.95,-2.98,-.7,-5.4,-2.9,'metal',{nc:1,tint:[.5,.5,.5]});
// the couch, the television, the console
box(-4.3,-6.4,0,-3.3,-6.02,2.4,'couch');box(-3.52,-6.02,0,-3.3,-5.5,2.4,'couch',{nc:1,tint:[.9,.9,.9]});box(-4.3,-6.02,0,-3.5,-5.78,.18,'couch',{nc:1});box(-4.3,-6.02,2.22,-3.5,-5.78,2.4,'couch',{nc:1});
box(-4.26,-6.02,.2,-3.54,-5.94,1.18,'couch',{nc:1,tint:[1.1,1.05,1]});box(-4.22,-6.02,1.22,-3.54,-5.9,2.2,'couch',{nc:1,tint:[.85,.85,.85]});
box(-6.72,-6.4,.55,-6.1,-5.5,1.85,'panel70',{s:.9});face(0,1,-6.095,.72,1.48,-6.18,-5.6,'static',{fit:true,e:1.2,layer:'d'});DYN='tv';face(1,1,-6.39,-6.1,-3.6,-.3,2.7,'dot',{layer:'add',fit:true,e:.34,tint:[.75,.85,1.1],cell:9});face(0,-1,-4.31,.0,2.4,-6.4,-5.4,'dot',{layer:'add',fit:true,e:.2,tint:[.75,.85,1.1],cell:9});DYN='';box(-6.09,-6.12,1.56,-6.07,-5.7,1.76,'white',{nc:1,tint:[.2,.18,.15]});
box(-5.72,-6.4,1.0,-5.46,-6.32,1.3,'snes',{fit:true,nc:1});box(-5.2,-6.4,.8,-5.08,-6.37,.98,'white',{nc:1,tint:[.6,.6,.63]});box(-5.15,-6.4,1.35,-5.03,-6.37,1.53,'white',{nc:1,tint:[.6,.6,.63]});
box(-6.1,-6.4,1.13,-5.72,-6.385,1.15,'white',{nc:1,tint:[.1,.1,.1]});box(-5.46,-6.4,.9,-5.2,-6.385,.92,'white',{nc:1,tint:[.1,.1,.1]});
box(-3.8,-6.4,2.5,-3.3,-5.85,2.95,'wood');box(-3.58,-5.85,2.69,-3.52,-5.55,2.75,'white',{nc:1,tint:[.4,.35,.25]});box(-3.7,-5.55,2.57,-3.4,-5.3,2.87,'white',{nc:1,e:1.3,tint:[1,.75,.4]});

/* ---- the storage room */
setZ('store');
const LAMPS=[[12.5,-.2,1.2,.82,.46,13],[30,-9.6,.75,.56,.3,12],[48,14.4,.65,.48,.26,12],[62,-19.2,.5,.38,.2,11],[22,19.2,.5,.38,.2,11],[56,-.5,.4,.3,.17,11],[40,.3,.3,.23,.13,10]];
LAMPS.forEach(l=>light(l[0],-2.1,l[1],[l[2],l[3],l[4]],l[5]));
wall(0,8.75,9,-28.25,28.25,-6.4,4,'concrete',[{a0:-1,a1:.6,y0:-6.4,y1:-4.2}],{cell:3});
box(8.75,-6.4,-28.25,69.25,4,-28,'concrete',{cell:3.5});box(8.75,-6.4,28,69.25,4,28.25,'concrete',{cell:3.5});wall(0,69,69.25,-28.25,28.25,-6.4,4,'concrete',[{a0:-.5,a1:.5,y0:-6.4,y1:-5.45}],{cell:3.5});
box(8.75,-7,-28.25,69.25,-6.4,28.25,'concrete',{cell:2.6});box(8.75,4,-28.25,69.25,4.25,28.25,'concrete',{cell:5,nc:1});
LAMPS.forEach(l=>{box(l[0]-.012,-1.9,l[1]-.012,l[0]+.012,4,l[1]+.012,'white',{nc:1,tint:[.2,.2,.2]});box(l[0]-.12,-2.02,l[1]-.12,l[0]+.12,-1.9,l[1]+.12,'white',{nc:1,e:1.5,tint:[l[2]/1.1,l[3]/1.1,l[4]/1.1]});});
{const KT=['crate','cans','sacks','drum','jugs','crate','cans','sacks'],ST={tint:[.45,.47,.5],nc:1,cell:9};
 for(let k=0;k<11;k++){if(k===5)continue;const zc=-24+4.8*k;
  for(let j=0;j<5;j++){const x0=13+12.5*j,x1=Math.min(x0+10,68);if(x1-x0<3)continue;
   cols.push([x0,-6.4+YO,zc-.6,x1,2.2+YO,zc+.6]);
   for(let x=x0;x<=x1+.01;x+=2){box(x-.04,-6.4,zc-.6,x+.04,2.2,zc-.52,'metal',ST);box(x-.04,-6.4,zc+.52,x+.04,2.2,zc+.6,'metal',ST);}
   [.15,1.6,3.05,4.5,5.95,7.4].forEach(sy=>{box(x0,-6.4+sy-.06,zc-.6,x1,-6.4+sy,zc+.6,'metal',ST);
     for(let x=x0;x<x1-.5;x+=2){if(rnd()<.2)continue;const w=1.1+rnd()*.75,d=.42+rnd()*.12,h=.65+rnd()*.6,xa=x+.08+rnd()*(1.84-w),t=.7+rnd()*.5;
       box(xa,-6.4+sy,zc-d,xa+w,-6.4+sy+h,zc+d,KT[rnd()*KT.length|0],{fit:true,nc:1,cell:9,tint:[t,t,t]});}});}}
 [[11,3.4,'sacks'],[11,-4.2,'jugs'],[14.5,3.5,'drum'],[18,-3.6,'crate'],[21,3.3,'cans']].forEach(p=>{box(p[0],-6.4,p[1]-.6,p[0]+1.3,-6.28,p[1]+.6,'wood',{nc:1});box(p[0]+.05,-6.28,p[1]-.55,p[0]+1.25,-5.1,p[1]+.55,p[2],{fit:true});});}
YO=0;
