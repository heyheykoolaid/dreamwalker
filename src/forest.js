/* ================================================================ the fall into the ocean, and DREAM 05 · the river */
ZN.forest={amb:[.5,.55,.5],sun:[.36,.33,.24]};ZN.jungle={amb:[.3,.38,.3],sun:[.07,.1,.06]};
mk('jungleflr',64,64,(x,w,h)=>{fill(x,w,h,'#2c2a1c');for(let i=0;i<900;i++){x.fillStyle=`rgba(${['40,70,34','22,18,12','70,60,34','30,54,30','90,70,40'][rnd()*5|0]},${.25+rnd()*.45})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*4|0),1+(rnd()*2|0));}},{s:3});
mk('bark',64,64,(x,w,h)=>{fill(x,w,h,'#3a2c20');for(let i=0;i<70;i++){x.fillStyle=`rgba(${rnd()<.5?'18,12,8':'84,66,46'},${.25+rnd()*.4})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*2|0),6+rnd()*26|0);}for(let i=0;i<16;i++){x.fillStyle='rgba(50,84,40,.5)';x.beginPath();x.ellipse(rnd()*w,rnd()*h,2+rnd()*6,2+rnd()*4,0,0,7);x.fill();}},{s:2});
mk('canopy',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<150;i++){const d=rnd(),a=rnd()*6.28,r=d*30;x.fillStyle=['#12301a','#1a4022','#0e2616','#245030'][rnd()*4|0];x.beginPath();x.ellipse(32+Math.cos(a)*r,32+Math.sin(a)*r,3+rnd()*6,2+rnd()*4,rnd()*3,0,7);x.fill();}},{clamp:1});
mk('crown',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<170;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*27,px=32+Math.cos(a)*r,py=30+Math.sin(a)*r*.82;x.fillStyle=['#12301a','#1a4022','#0e2616','#245030','#17381e'][rnd()*5|0];x.beginPath();x.ellipse(px,py,3+rnd()*5,2.5+rnd()*4,rnd()*3,0,7);x.fill();}},{clamp:1});
mk('vine',32,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<6;i++){let px=3+i*5+rnd()*2,len=24+rnd()*40;x.fillStyle='#1c3a1c';for(let y=0;y<len;y++){px+=rnd()<.3?(rnd()<.5?1:-1):0;x.fillRect(px|0,y,1,1);if(rnd()<.22){x.fillStyle=rnd()<.5?'#2c5a2a':'#1f4a22';x.fillRect((px|0)-1,y,3,2);x.fillStyle='#1c3a1c';}}}},{clamp:1});
mk('coals',32,16,(x,w,h)=>{fill(x,w,h,'#140805');for(let i=0;i<190;i++){x.fillStyle=`rgba(255,${70+rnd()*120|0},20,${.35+rnd()*.65})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*3|0),1);}},{clamp:1});
mk('thatch',64,64,(x,w,h)=>{fill(x,w,h,'#8a7440');for(let i=0;i<500;i++){x.fillStyle=`rgba(${['180,150,80','90,70,34','140,116,60','60,46,22'][rnd()*4|0]},${.3+rnd()*.5})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,4+rnd()*12|0);}for(let r=0;r<4;r++){x.fillStyle='rgba(40,30,14,.5)';x.fillRect(0,r*16+14,w,2);}},{s:1.6});ZN.tomb={amb:[.06,.06,.055]};ZN.deep={amb:[.2,.3,.4]};
mk('forestfloor',64,64,(x,w,h)=>{fill(x,w,h,'#4f4a33');for(let i=0;i<900;i++){x.fillStyle=`rgba(${['70,95,50','40,34,22','120,105,70','58,80,44'][rnd()*4|0]},${.2+rnd()*.4})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*3|0),1+(rnd()*2|0));}},{s:3});
mk('boulder',64,64,(x,w,h)=>{fill(x,w,h,'#77766f');for(let i=0;i<30;i++){x.fillStyle=`rgba(${rnd()<.5?'40,40,38':'160,158,148'},${.1+rnd()*.2})`;x.beginPath();x.ellipse(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*6,rnd()*3,0,7);x.fill();}
  for(let i=0;i<14;i++){x.fillStyle='rgba(70,105,55,.45)';x.beginPath();x.ellipse(rnd()*w,rnd()*18,3+rnd()*7,2+rnd()*3,0,0,7);x.fill();}grain(x,w,h,600,.16);},{s:2.2});
mk('cutstone',64,64,(x,w,h)=>{fill(x,w,h,'#8a8473');for(let r=0;r<2;r++)for(let i=-1;i<2;i++){const px=i*32+(r%2)*16,v=rnd()*16|0;x.fillStyle=`rgb(${128+v},${122+v},${106+v})`;x.fillRect(px+1,r*32+1,31,31);}
  x.fillStyle='rgba(60,90,50,.25)';for(let i=0;i<8;i++)x.fillRect(rnd()*w|0,rnd()*h|0,4+rnd()*8|0,2+rnd()*4|0);grain(x,w,h,700,.15);},{s:2});
mk('glyph',64,64,(x,w,h)=>{fill(x,w,h,'#857f6e');grain(x,w,h,500,.14);x.strokeStyle='#3e392e';x.fillStyle='#3e392e';x.lineWidth=1;
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const px=c*16+2,py=r*16+2,k=rnd()*7|0;x.strokeRect(px+.5,py+.5,11,11);
    if(k===0){x.beginPath();x.arc(px+6,py+6,3,0,7);x.stroke();x.fillRect(px+5,py+5,2,2);}else if(k===1){for(let i=0;i<3;i++)x.fillRect(px+2,py+2+i*3,8,1);x.fillRect(px+3,py+10,1,1);x.fillRect(px+6,py+10,1,1);}
    else if(k===2){x.beginPath();x.moveTo(px+2,py+9);x.lineTo(px+6,py+2);x.lineTo(px+10,py+9);x.stroke();x.fillRect(px+5,py+6,2,2);}else if(k===3){x.beginPath();x.arc(px+6,py+6,4,0,4.4);x.stroke();x.beginPath();x.arc(px+6,py+6,2,2,6);x.stroke();}
    else if(k===4){x.fillRect(px+2,py+3,8,2);x.fillRect(px+4,py+5,1,5);x.fillRect(px+7,py+5,1,5);}else if(k===5){x.beginPath();x.ellipse(px+6,py+6,4,2.5,0,0,7);x.stroke();x.fillRect(px+5,py+5,2,2);}
    else{for(let i=0;i<3;i++)for(let j=0;j<2;j++)x.fillRect(px+3+i*3,py+4+j*4,1,1);x.fillRect(px+2,py+10,8,1);}}},{s:1.6});
mk('stonehead',64,64,(x,w,h)=>{fill(x,w,h,'#8b8574');grain(x,w,h,500,.14);x.fillStyle='#6e6959';x.fillRect(0,0,w,14);x.fillStyle='#575246';x.fillRect(0,13,w,2);x.fillRect(28,2,8,10);
  x.fillStyle='#3e392e';x.fillRect(12,22,14,4);x.fillRect(38,22,14,4);x.fillStyle='#6e6959';x.fillRect(10,18,18,3);x.fillRect(36,18,18,3);x.fillStyle='#75705f';x.fillRect(26,24,12,14);x.fillStyle='#575246';x.fillRect(24,36,16,3);
  x.fillStyle='#4a4539';x.fillRect(18,45,28,4);x.fillStyle='#75705f';x.fillRect(16,42,32,3);x.fillRect(18,49,28,3);x.fillStyle='#6e6959';x.fillRect(0,20,5,26);x.fillRect(59,20,5,26);},{clamp:1});
// ---- the deep
useWorld('deep');setZ('deep');
face(1,-1,0,-46,46,-46,46,'dot',{fit:true,e:1.8,tint:[.45,.85,1],cell:99});
for(let i=0;i<7;i++){const a=i*.9+.3,x=Math.cos(a)*(3+i*1.3),z=Math.sin(a)*(3+i*1.3),w=1+rnd()*1.4,dx=Math.cos(a)*5,dz=Math.sin(a)*5;
  poly([[x-w,0,z],[x+w,0,z],[x+w+dx,-30,z+dz],[x-w+dx,-30,z+dz]],'shaft',{layer:'add',e:.2,tint:[.5,.9,1],uvs:[[0,0],[1,0],[1,1],[0,1]]});}
for(let i=0;i<190;i++){const a=rnd()*6.28318,r=.8+rnd()*9,y=-rnd()*34,s=.03+rnd()*.07;face(1,-1,y,Math.cos(a)*r-s,Math.cos(a)*r+s,Math.sin(a)*r-s,Math.sin(a)*r+s,'dot',{fit:true,layer:'add',e:.6,tint:[.6,.9,1],cell:99});}
// ---- the forest
useWorld('forest');setZ('forest');
const zr=x=>14*Math.sin(x/38),PY=1.6,WX=204,WZ=4,WR=5.3,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);},JSX=40,JSZ=zr(40)+112,JHP=26.5;
function TH(x,z){const d=z-zr(x),a=Math.abs(d);if(a<5.5)return a>3.5?-1.6+(a-3.5)*.8:-1.6;
  let h=Math.min(9.5,(a-5.5)*(d>0?.22:.42))+.55*Math.sin(x*.19+z*.13)*Math.cos(z*.21-x*.07)*Math.min(1,(a-5.5)/6);
  if(d>0){h+=6*Math.exp(-(x*x+(z-45)*(z-45))/420);const k=sm((x-170)/12)*(1-sm((Math.abs(z-4)-13)/7));h=h*(1-k)+(PY-.3)*k;h+=20.4*sm((d-60)/70);const k2=1-sm((Math.hypot(x-JSX,z-JSZ)-15)/9);h=h*(1-k2)+JHP*k2;}
  if(Math.hypot(x-WX,z-WZ)<8.6)return PY;
  return h;}
const noTer=(x,z)=>Math.hypot(x-WX,z-WZ)<WR+.05,fok=(x,z)=>{const d=z-zr(x);return x>-32&&x<226&&d>6.7&&d<138;};
for(let x=-44;x<252;x+=2)for(let z=-78;z<164;z+=2){const d=z+1-zr(x+1);if(d<-72||d>148)continue;setZ(d>64?'jungle':'forest');if(Math.hypot(x+1-WX,z+1-WZ)<7)continue;
  const mh=(a,b)=>{const v=TH(a,b);return Math.hypot(a-WX,b-WZ)<9.4?Math.min(v,PY-.4):v;},h00=mh(x,z),h10=mh(x+2,z),h11=mh(x+2,z+2),h01=mh(x,z+2),nx=(h00+h01-h10-h11)/4,nz=(h00+h10-h01-h11)/4,nl=Math.hypot(nx,1,nz);
  poly([[x,h00,z],[x+2,h10,z],[x+2,h11,z+2],[x,h01,z+2]],Math.abs(d)<5?'dirt':d>64?'jungleflr':'forestfloor',{n:[nx/nl,1/nl,nz/nl]});}setZ('forest');
for(let x=-44;x<252;x+=4)poly([[x,-.4,zr(x)-6],[x+4,-.4,zr(x+4)-6],[x+4,-.4,zr(x+4)+6],[x,-.4,zr(x)+6]],'water',{e:1,tint:[.72,.9,.84],uvs:[[x/9,0],[(x+4)/9,0],[(x+4)/9,1.4],[x/9,1.4]]});
for(let x=-40;x<250;x+=3){const z=zr(x)+(rnd()*9-4.5),s=.5+rnd()*1.6;face(1,1,-.38,x,x+s*2.4,z,z+.2,'white',{e:.9,layer:'d',tint:[.85,.95,.92],cell:99});}
// rocks you walk out onto, squaring up as they go
const CH=[];{const x0=160,z0=zr(160)+12,h0=TH(x0,z0)+.25;let prev=null,T0=0;for(let i=0;i<10;i++){const k=i/9,x=x0+2.8*i,z=i?(zr(x)+12)*(1-k)+4*k+(rnd()-.5)*2.2*(1-k):z0,hw=1.5+rnd()*.5*(1-k);let top=Math.max(h0*(1-k)+PY*k,TH(x,z)+.22);
  if(prev!==null)top=Math.max(prev-.27,Math.min(prev+.27,top));else T0=top;prev=top;CH.push([x,z]);
  box(x-1.45,top-2.6,z-hw,x+1.45,top,z+hw,k<.55?'boulder':'cutstone',{tint:[.92+rnd()*.12,.92+rnd()*.1,.9+rnd()*.1]});}
 [[2.75,.27,1.3],[4.9,.54,1.1],[6.8,.8,.9]].forEach(q=>{CH.push([x0-q[0],z0]);box(x0-q[0]-q[2],T0-q[1]-2,z0-q[2],x0-q[0]+q[2],T0-q[1],z0+q[2],'boulder');});}
const clearOf=(x,z)=>Math.hypot(x,z-45)<7||(x>180&&x<200&&Math.abs(z-4)<10)||Math.hypot(x-WX,z-WZ)<12||CH.some(c=>Math.hypot(x-c[0],z-c[1])<4.2);
for(let i=0;i<620;i++){const x=-42+rnd()*292,south=rnd()<.62,d=(8+rnd()*56)*(south?1:-1),z=zr(x)+d;if(south&&d<12&&rnd()<.75)continue;if(clearOf(x,z))continue;const h=TH(x,z),s=.55+rnd()*.3;
  tree(x,h-.5,z,11+rnd()*10,[s*.85,s,s*.8]);if(south&&d<63)cols.push([x-.22,h-1,z-.22,x+.22,h+4,z+.22]);}
for(let i=0;i<190;i++){const x=-40+rnd()*285,south=rnd()<.7,d=(6.2+rnd()*rnd()*52)*(south?1:-1),z=zr(x)+d;if(clearOf(x,z))continue;const h=TH(x,z),s=.35+rnd()*rnd()*1.7,t=.85+rnd()*.25;
  box(x-s,h-.6,z-s*(.7+rnd()*.5),x+s,h+s*(.7+rnd()*.7),z+s*(.7+rnd()*.5),'boulder',{tint:[t,t,t*.97],nc:!(south&&s>.5)});}
// the stone structure: a platform, guardians, and a round stairwell winding down into the ground
{box(186,PY-2.5,0,196.6,PY-.03,8,'cutstone');box(184.6,PY-2.5,1,186,PY-.25,7,'cutstone');
 const head=(x,y,z,s,dir)=>{box(x-s,y,z-s,x+s,y+s*2,z+s,'cutstone',{tint:[.95,.95,.92]});face(0,dir,x+dir*(s+.004),z-s,z+s,y,y+s*2,'stonehead',{fit:true,layer:'d'});};
 [1.2,6.8].forEach(z=>{box(186.2,PY,z-.7,187.6,PY+.5,z+.7,'cutstone');head(186.9,PY+.5,z,.6,-1);cols.push([186.3,PY,z-.6,187.5,PY+1.7,z+.6]);});
 [[189.5,.4],[193,7.6],[195.5,.4]].forEach(p=>{box(p[0]-.3,PY,p[1]-.3,p[0]+.3,PY+1.9,p[1]+.3,'glyph',{s:1});box(p[0]-.38,PY+1.9,p[1]-.38,p[0]+.38,PY+2.1,p[1]+.38,'cutstone',{nc:1});});
 const NS=28,pt=(k,r,y)=>{const a=k/NS*6.28318;return[WX+Math.cos(a)*r,y,WZ+Math.sin(a)*r];},STEPS=70,DT=6.28318/34,T0=Math.PI,BOT=PY-.2*STEPS-.2,RIM=.9,
  dim=y=>{const v=Math.max(.05,Math.min(1,1-(PY-y)/5.5));return[v,v,v*.98];};
 // paved ring, rim and the wall of the well, darker the deeper it goes
 for(let k=0;k<NS;k++){const am=(k+.5)/NS*6.28318,N=[-Math.cos(am),0,-Math.sin(am)],gap=Math.abs(am-Math.PI)<.36;
   poly([pt(k,WR,PY),pt(k+1,WR,PY),pt(k+1,8.9,PY),pt(k,8.9,PY)],'cutstone',{n:[0,1,0]});poly([pt(k,8.9,PY),pt(k+1,8.9,PY),pt(k+1,9.3,PY-.5),pt(k,9.3,PY-.5)],'cutstone',{n:[0,1,0],tint:[.8,.8,.78]});
   if(!gap){poly([pt(k,WR,PY),pt(k+1,WR,PY),pt(k+1,WR,PY+RIM),pt(k,WR,PY+RIM)],'glyph',{n:N,uvs:[[k,0],[k+1,0],[k+1,-.6],[k,-.6]]});poly([pt(k,WR+.5,PY),pt(k+1,WR+.5,PY),pt(k+1,WR+.5,PY+RIM),pt(k,WR+.5,PY+RIM)],'glyph',{n:[-N[0],0,-N[2]],uvs:[[k,0],[k+1,0],[k+1,-.6],[k,-.6]]});
     poly([pt(k,WR,PY+RIM),pt(k+1,WR,PY+RIM),pt(k+1,WR+.5,PY+RIM),pt(k,WR+.5,PY+RIM)],'cutstone',{n:[0,1,0]});}
   for(let b=0;b<8;b++){const y1=PY-b*1.9,y0=Math.max(BOT,y1-1.9);if(y1<=BOT)break;const B=batch('glyph').d,c1=dim(y1),c0=dim(y0),L=lit(WX,PY,WZ,N[0],0,N[2]);
     [[k,y0,c0,k,-y0/1.6],[k+1,y0,c0,k+1,-y0/1.6],[k+1,y1,c1,k+1,-y1/1.6],[k,y0,c0,k,-y0/1.6],[k+1,y1,c1,k+1,-y1/1.6],[k,y1,c1,k,-y1/1.6]].forEach(v=>{const p=pt(v[0],WR,v[1]);B.push(p[0],p[1],p[2],v[3],v[4],L[0]*v[2][0],L[1]*v[2][1],L[2]*v[2][2],1);});}
   poly([[WX,BOT,WZ],pt(k,WR,BOT),pt(k+1,WR,BOT)],'cutstone',{e:.05});}
 for(let k=0;k<64;k++){const a=k/64*6.28318,px=WX+Math.cos(a)*(WR+.42),pz=WZ+Math.sin(a)*(WR+.42);cols.push([px-.42,BOT,pz-.42,px+.42,PY-.45,pz+.42]);if(Math.abs(a-Math.PI)>.42)cols.push([px-.42,PY-.45,pz-.42,px+.42,PY+RIM,pz+.42]);}
 cols.push([WX-7,BOT-1,WZ-7,WX+7,BOT,WZ+7]);
 // the steps: a landing at the gap in the rim, then round and down
 const wedge=(a0,a1,top,WR=5.3)=>{const c=dim(top),R0=2.9,q=(a,r,y)=>[WX+Math.cos(a)*r,y,WZ+Math.sin(a)*r];
   poly([q(a0,R0,top),q(a1,R0,top),q(a1,WR,top),q(a0,WR,top)],'cutstone',{n:[0,1,0],tint:c});poly([q(a0,R0,top-.2),q(a0,WR,top-.2),q(a0,WR,top),q(a0,R0,top)],'cutstone',{n:[Math.sin(a0),0,-Math.cos(a0)],tint:[c[0]*.7,c[1]*.7,c[2]*.7]});
   poly([q(a0,R0,top-.32),q(a1,R0,top-.32),q(a1,R0,top),q(a0,R0,top)],'cutstone',{n:[-Math.cos(a0),0,-Math.sin(a0)],tint:[c[0]*.8,c[1]*.8,c[2]*.8]});poly([q(a0,R0,top-.32),q(a1,R0,top-.32),q(a1,WR,top-.32),q(a0,WR,top-.32)],'cutstone',{n:[0,-1,0],tint:[c[0]*.4,c[1]*.4,c[2]*.4]});
   const am=(a0+a1)/2,cx=WX+Math.cos(am)*4.1,cz=WZ+Math.sin(am)*4.1;cols.push([cx-1.05,top-.3,cz-1.05,cx+1.05,top,cz+1.05]);};
 wedge(T0-.4,T0+.02,PY-.03,5.75);for(let i=0;i<STEPS;i++)wedge(T0+i*DT,T0+(i+1)*DT,PY-.2*(i+1));
 // small heads set into the wall beside the stair
 for(let i=3;i<STEPS;i+=5){const a=T0+(i+.5)*DT,y=PY-.2*(i+1)+1.35,x=WX+Math.cos(a)*(WR-.16),z=WZ+Math.sin(a)*(WR-.16),t=dim(y),ax=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?0:2,dir=ax===0?(Math.cos(a)>0?-1:1):(Math.sin(a)>0?-1:1);
   box(x-.22,y,z-.22,x+.22,y+.44,z+.22,'cutstone',{nc:1,tint:t});if(ax===0)face(0,dir,x+dir*.224,z-.22,z+.22,y,y+.44,'stonehead',{fit:true,layer:'d',tint:t});else face(2,dir,z+dir*.224,x-.22,x+.22,y,y+.44,'stonehead',{fit:true,layer:'d',tint:t});}
 [T0-.62,T0+6.28318-(-.62)-6.28318].forEach(a=>{const x=WX+Math.cos(a)*(WR+.25),z=WZ+Math.sin(a)*(WR+.25);box(x-.36,PY,z-.36,x+.36,PY+1.5,z+.36,'glyph',{s:1});head(x,PY+1.5,z,.34,-1);});
}

/* ---- up the hill behind the river: the dark wood, and what has been built on the playground */
{setZ('jungle');const BK={tint:[.8,.78,.74]},VN={e:1,tint:[.05,.1,.05]},seg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);},PA=[4,58],PB=[38,112];
 const bigTree=(x,z,H,R)=>{const h=TH(x,z);rod([x,h-1.5,z],[x+(rnd()-.5)*1.2,h+H,z+(rnd()-.5)*1.2],R,'bark',BK);cols.push([x-R*.8,h-2,z-R*.8,x+R*.8,h+9,z+R*.8]);
   for(let k=0;k<4;k++){const a=k*1.57+rnd(),L=R*2.6;rod([x+Math.cos(a)*L,h-.6,z+Math.sin(a)*L],[x,h+2.2+rnd(),z],R*.42,'bark',BK);}
   const nb=3+(rnd()*3|0);for(let k=0;k<nb;k++){const a=rnd()*6.28318,y=h+H*(.42+rnd()*.5),L=4+rnd()*6,e=[x+Math.cos(a)*L,y+1+rnd()*2.5,z+Math.sin(a)*L];rod([x,y-1,z],e,R*.34,'bark',BK);
     DYN='jtop';const nv=1+(rnd()*3|0);for(let v=0;v<nv;v++){const t=.35+rnd()*.65,p=[x+(e[0]-x)*t,y-1+(e[1]-y+1)*t,z+(e[2]-z)*t],dl=3+rnd()*(p[1]-h-4.5);if(dl<1.5)continue;rod(p,[p[0]+(rnd()-.5)*.8,p[1]-dl,p[2]+(rnd()-.5)*.8],.035+rnd()*.03,'white',VN);
       if(rnd()<.5){const ax=rnd()<.5?0:2,vh=Math.min(4.5,p[1]-h-2.5);if(vh>1.5)face(ax,1,ax?p[2]:p[0],(ax?p[0]:p[2])-.7,(ax?p[0]:p[2])+.7,p[1]-vh,p[1],'vine',{fit:true,e:1,tint:[.3,.46,.28],cell:99});}}DYN='';}
   const cs=6+rnd()*4,cy0=h+H*.5,cy1=h+H+5,CT={fit:true,e:1,tint:[.16+rnd()*.06,.26+rnd()*.07,.17],cell:99};face(2,1,z,x-cs,x+cs,cy0,cy1,'crown',CT);face(0,1,x,z-cs,z+cs,cy0,cy1,'crown',CT);face(2,1,z+cs*.45,x-cs*.8+1.5,x+cs*.8+1.5,cy0-2,cy1-3,'crown',CT);};
 for(let i=0;i<150;i++){const x=-30+rnd()*254,d=66+rnd()*76,z=zr(x)+d,H=16+rnd()*9,R=.55+rnd()*.6;if(Math.hypot(x-JSX,z-JSZ)<16||seg(x,z,PA,PB)<3)continue;bigTree(x,z,H,R);}
 [[-17,-3],[-13,12],[2,17],[19,13],[22,-6],[6,-15],[-8,-14]].forEach(q=>bigTree(JSX+q[0],JSZ+q[1],21+rnd()*4,.9+rnd()*.3));
 // undergrowth
 for(let i=0;i<260;i++){const x=-30+rnd()*254,z=zr(x)+66+rnd()*74,h=TH(x,z),s=.8+rnd()*1.4;if(Math.hypot(x-JSX,z-JSZ)<13)continue;const ax=rnd()<.5?0:2;face(ax,1,ax?z:x,(ax?x:z)-s,(ax?x:z)+s,h-.2,h+s*1.3,'fern',{fit:true,tint:[.6,.8,.6],cell:99});}
 // rags on stakes, leading up from where you woke
 for(let i=0;i<7;i++){const t=i/6,x=PA[0]+(PB[0]-PA[0])*t,z=PA[1]+(PB[1]-PA[1])*t,h=TH(x,z);setZ(z-zr(x)>64?'jungle':'forest');rod([x,h-.3,z],[x+.1,h+1.9,z],.05,'wooddark');face(2,1,z,x+.1,x+.6,h+1.35,h+1.85,'white',{tint:[[.7,.2,.16],[.8,.66,.2],[.2,.36,.6]][i%3],cell:99});}
 setZ('jungle');
 // the playground: decks on posts, stairs, a bridge, a slide, swings; and the huts
 const ox=JSX,oz=JSZ,g=JHP,WD={tint:[.62,.56,.46]},PC=[[.62,.2,.16],[.72,.6,.2],[.2,.34,.56]],post=(x,z,y)=>box(ox+x-.11,g-.5,oz+z-.11,ox+x+.11,g+y+1,oz+z+.11,'wood',{tint:[.5,.44,.36]});
 const deck=(x0,z0,x1,z1,y,k)=>{box(ox+x0,g+y-.15,oz+z0,ox+x1,g+y,oz+z1,'wood',WD);[[x0+.11,z0+.11],[x1-.11,z0+.11],[x0+.11,z1-.11],[x1-.11,z1-.11]].forEach(p=>post(p[0],p[1],y));
   box(ox+x0,g+y+.02,oz+z0-.05,ox+x1,g+y+.8,oz+z0,'white',{nc:1,tint:PC[k%3]});face(2,1,oz+z1+.01,ox+x0,ox+x1,g+y-2.6,g+y-.15,'vine',{fit:[0,0,(x1-x0)/1.5,1],e:1,tint:[.3,.46,.28],cell:99});};
 const steps=(x0,x1,z0,z1,ya,yb,n,alongZ)=>{for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,top=g+ya+(yb-ya)*t1;if(alongZ)box(ox+x0,g+Math.min(ya,yb)-.15,oz+Math.min(z0+(z1-z0)*t0,z0+(z1-z0)*t1),ox+x1,top,oz+Math.max(z0+(z1-z0)*t0,z0+(z1-z0)*t1),'wood',WD);else box(ox+x0+(x1-x0)*t0,g+Math.min(ya,yb)-.3,oz+z0,ox+x0+(x1-x0)*t1,top,oz+z1,'wood',WD);}};
 const hut=(x,z,y,r,hh,side)=>{const cx=ox+x,cz=oz+z,Y=g+y;ringWall(cx,cz,r,Y,r,Y+1.6,6,'thatch',{us:2});ringWall(cx,cz,r+.55,Y+1.45,0,Y+1.6+hh,6,'thatch',{us:2,tint:[.8,.74,.6]});cols.push([cx-r*.85,Y,cz-r*.85,cx+r*.85,Y+3,cz+r*.85]);
   const dz=side*r*.866;box(cx-.42,Y,cz+dz-(side>0?.06:.03),cx+.42,Y+1.25,cz+dz+(side>0?.03:.06),'white',{nc:1,tint:[.012,.012,.01]});
   const top=[cx,Y+1.6+hh,cz];DYN='jtop';for(let v=0;v<3;v++){const a=rnd()*6.28318,q=[cx+Math.cos(a)*(r+.6),Y+1.2-rnd()*1.2,cz+Math.sin(a)*(r+.6)];rod([cx+Math.cos(a)*3,g+19,cz+Math.sin(a)*3],top,.03,'white',VN);rod(top,q,.035,'white',VN);}DYN='';};
 deck(-9,-3,-4,2,1.5,0);steps(-12,-9,0,2,0,1.5,6,false);steps(-4,-2,0,2,1.5,3,6,false);
 deck(-2,-4,4,3,3,1);deck(4,0,9,1.4,3,2);[-.02,1.42].forEach(z=>{rod([ox+4,g+3.9,oz+z],[ox+9,g+3.9,oz+z],.03,'white',{tint:[.4,.34,.24]});for(let x=4.5;x<9;x+=.9)rod([ox+x,g+3,oz+z],[ox+x,g+3.9,oz+z],.02,'white',{tint:[.4,.34,.24]});});
 deck(9,-4,15,3,3,0);steps(14,15,2.5,-.5,3,5.2,9,true);box(ox+9.5,g+5.05,oz-4,ox+15,g+5.2,oz-.5,'wood',WD);[[9.6,-3.9],[9.6,-.6],[14.9,-3.9]].forEach(p=>post(p[0],p[1],5.2));
 poly([[ox-8.6,g+1.5,oz-3],[ox-7.2,g+1.5,oz-3],[ox-7.2,g+.1,oz-7.2],[ox-8.6,g+.1,oz-7.2]],'white',{n:[0,.9,-.4],tint:[.72,.6,.2],uvs:[[0,0],[1,0],[1,3],[0,3]]});[-8.6,-7.2].forEach(x=>poly([[ox+x,g+1.5,oz-3],[ox+x,g+1.85,oz-3],[ox+x,g+.45,oz-7.2],[ox+x,g+.1,oz-7.2]],'white',{n:[1,0,0],tint:[.6,.5,.16],uvs:[[0,0],[0,.3],[3,.3],[3,0]]}));
 for(let i=0;i<6;i++)rod([ox-1.6+i*.0,g+5,oz+3+i*.7],[ox+.2,g+5,oz+3+i*.7],.03,'white',{tint:PC[2]});[[-1.6,3],[.2,3],[-1.6,6.6],[.2,6.6]].forEach(p=>rod([ox+p[0],g-.3,oz+p[1]],[ox+p[0],g+5,oz+p[1]],.07,'white',{tint:PC[2]}));[-1.6,.2].forEach(x=>rod([ox+x,g+5,oz+3],[ox+x,g+5,oz+6.6],.05,'white',{tint:PC[2]}));
 {const sx=ox-9,sz=oz+9;[[-2.4,0],[2.4,0]].forEach(e=>{rod([sx+e[0],g+2.9,sz],[sx+e[0]-.5,g-.3,sz-1.2],.07,'white',{tint:PC[0]});rod([sx+e[0],g+2.9,sz],[sx+e[0]+.5,g-.3,sz+1.2],.07,'white',{tint:PC[0]});});rod([sx-2.4,g+2.9,sz],[sx+2.4,g+2.9,sz],.07,'white',{tint:PC[0]});
  [[-1.1,.5],[1.1,-.35]].forEach(q=>{[-.25,.25].forEach(d=>rod([sx+q[0]+d,g+2.9,sz],[sx+q[0]+d,g+.75,sz+q[1]],.012,'white',{e:1,tint:[.1,.1,.1]}));box(sx+q[0]-.3,g+.7,sz+q[1]-.12,sx+q[0]+.3,g+.76,sz+q[1]+.12,'white',{nc:1,tint:[.1,.1,.1]});});}
 hut(-6.5,-1.6,1.5,1.2,1.8,1);hut(1,-2.2,3,1.6,2.4,1);hut(12,-2.4,5.2,1.45,2.6,1);hut(-3,9.5,0,2.2,2.8,-1);hut(8.5,9,0,2,2.6,-1);hut(17.5,6.5,0,1.8,2.2,-1);
 // a fire that is not quite out, and a very large pot
 {const fx=ox+3,fz=oz+6.5;for(let k=0;k<8;k++){const a=k*.785;box(fx+Math.cos(a)*.9-.22,g-.1,fz+Math.sin(a)*.9-.22,fx+Math.cos(a)*.9+.22,g+.22,fz+Math.sin(a)*.9+.22,'boulder',{nc:1,tint:[.5,.5,.5]});}
  face(1,1,g+.06,fx-.6,fx+.6,fz-.6,fz+.6,'coals',{fit:true,e:1.5,cell:99});ringWall(fx,fz,.62,g+.5,.75,g+1.25,8,'white',{tint:[.03,.03,.03]});ringWall(fx,fz,.75,g+1.25,.62,g+1.3,8,'white',{tint:[.05,.05,.05]});face(1,1,g+1.2,fx-.5,fx+.5,fz-.5,fz+.5,'white',{tint:[.02,.02,.02],cell:99});
  [0,2.1,4.2].forEach(a=>rod([fx+Math.cos(a)*1.3,g-.1,fz+Math.sin(a)*1.3],[fx,g+2.5,fz],.04,'wooddark'));cols.push([fx-.8,g,fz-.8,fx+.8,g+1.3,fz+.8]);light(fx,g+.6,fz,[.9,.36,.1],7);light(ox+1,g+4,oz-1,[.12,.16,.1],12);
  [[-1.2,11.9,.2],[9.9,10.9,-.2],[-.9,11.7,.35]].forEach(q=>rod([ox+q[0],g-.1,oz+q[1]-.2],[ox+q[0]+q[2],g+2.3,oz+q[1]-1.5],.025,'wooddark'));}
 setZ('forest');
}
