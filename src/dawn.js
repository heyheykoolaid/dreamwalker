/* ================================================================ DREAM 13 · behind the mall at first light: the lots, the club house, the school left as it was */
ZN.dawnlot={amb:[.3,.3,.4],sun:[.16,.1,.08]};ZN.school={amb:[.3,.24,.16]};
mk('dawnsky',8,64,(x,w,h)=>{x.clearRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,170,120,0)');g.addColorStop(.55,'rgba(255,150,120,.5)');g.addColorStop(.85,'rgba(255,190,120,.95)');g.addColorStop(1,'rgba(255,220,160,1)');x.fillStyle=g;x.fillRect(0,0,w,h);},{clamp:1});
mk('fence',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#8a9096';x.lineWidth=1;for(let i=-32;i<64;i+=6){x.beginPath();x.moveTo(i,0);x.lineTo(i+32,32);x.stroke();x.beginPath();x.moveTo(i+32,0);x.lineTo(i,32);x.stroke();}x.fillStyle='#8a9096';x.fillRect(0,0,w,2);},{s:1.6});
mk('locker',32,64,(x,w,h)=>{fill(x,w,h,'#5a7a72');grain(x,w,h,200,.1);x.fillStyle='#3e5650';x.fillRect(0,0,1,h);x.fillRect(31,0,1,h);x.fillRect(0,0,w,1);for(let i=0;i<5;i++)x.fillRect(8,6+i*3,16,1);x.fillStyle='#c0c4c0';x.fillRect(25,30,3,6);x.fillStyle='rgba(90,50,20,.35)';for(let i=0;i<7;i++)x.fillRect(rnd()*w|0,40+rnd()*24|0,2+rnd()*5|0,1+rnd()*3|0);},{s:.45});
mk('chalk',128,64,(x,w,h)=>{fill(x,w,h,'#1e3a2c');grain(x,w,h,400,.06);x.fillStyle='rgba(230,230,220,.18)';for(let i=0;i<8;i++)x.fillRect(rnd()*w|0,rnd()*h|0,10+rnd()*30|0,2+rnd()*6|0);x.strokeStyle='rgba(235,235,225,.85)';x.lineWidth=1;
  for(let r=0;r<4;r++){let px=8+rnd()*10;const py=14+r*11;x.beginPath();x.moveTo(px,py);while(px<70+rnd()*40){px+=2+rnd()*3;x.lineTo(px,py+(rnd()*5-2.5));}x.stroke();}x.fillStyle='rgba(235,235,225,.9)';x.font='7px Georgia, serif';x.fillText('Monday',92,10);x.fillStyle='#8a6a40';x.fillRect(0,60,w,4);x.fillRect(0,0,w,2);},{clamp:1});
mk('gymfloor',64,64,(x,w,h)=>{fill(x,w,h,'#a8793e');for(let i=0;i<w;i+=4){x.fillStyle=`rgba(${rnd()<.5?'60,36,10':'220,170,100'},${.08+rnd()*.12})`;x.fillRect(i,0,4,h);x.fillStyle='rgba(50,30,10,.35)';x.fillRect(i,0,1,h);}x.fillStyle='rgba(255,255,255,.08)';x.fillRect(0,0,w,3);},{s:3});
mk('sbrick',64,64,(x,w,h)=>{fill(x,w,h,'#5a3a2e');for(let r=0;r<16;r++)for(let c=0;c<5;c++){const v=rnd()*20|0;x.fillStyle=`rgb(${104+v},${62+v*.6|0},${48+v*.5|0})`;x.fillRect(c*13+(r%2)*6-6,r*4,12,3);}grain(x,w,h,400,.1);},{s:3});
mk('tanbrick',64,64,(x,w,h)=>{fill(x,w,h,'#8a7a5e');for(let r=0;r<16;r++)for(let c=0;c<5;c++){const v=rnd()*22|0;x.fillStyle=`rgb(${176+v},${148+v},${106+v*.8|0})`;x.fillRect(c*13+(r%2)*6-6,r*4,12,3);}x.fillStyle='rgba(60,50,30,.25)';for(let i=0;i<10;i++)x.fillRect(rnd()*w|0,rnd()*h|0,2+rnd()*6|0,6+rnd()*18|0);grain(x,w,h,400,.1);},{s:3});
const SG6=i=>[1/256,(i*32+1)/256,255/256,(i*32+31)/256];
mk('signs6',256,256,(x,w,h)=>{fill(x,w,h,'#000');[['HOME OF THE HERONS','#1c3a6a','#f0d060'],['ASSEMBLY TODAY 2:15','#e8e2d0','#202020'],['OFFICE','#3a2c1c','#e8dcc0'],['GYMNASIUM','#3a2c1c','#e8dcc0'],['WELCOME BACK','#c03028','#f8f0d8'],['CLASS OF 84','#1c3a6a','#f0d060'],['NO PARKING FIRE LANE','#e8e2d0','#a02820'],['HARVEST DANCE FRIDAY','#f0c020','#202020']].forEach((q,i)=>{x.fillStyle=q[1];x.fillRect(0,i*32,256,32);x.fillStyle=q[2];x.textAlign='center';x.textBaseline='middle';let s=20;x.font=`bold ${s}px Georgia, serif`;const m=x.measureText(q[0]).width;if(m>240){s=s*240/m;x.font=`bold ${s}px Georgia, serif`;}x.fillText(q[0],128,i*32+17);});},{clamp:1});
const SCH=[130,96,190,116],GYM=[190,88,214,124],CLB=[101,100,108,106.5],dawnOK=(x,z)=>x>-74&&x<222&&z>-2.6&&z<204;
useWorld('dawn');setZ('dawnlot');
{const D={layer:'d',fit:true,cell:99},GD={tint:[.62,.62,.6]};let sd=11;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 face(1,1,0,-120,70,-40,220,'grass',{tint:[.6,.66,.6],cell:14});face(1,1,0,70,260,-40,240,'tallgrass',{tint:[.6,.62,.62],cell:14});cols.push([-130,-1,-50,270,0,250]);
 DEC(-120,70,0,8,'road');DEC(-120,70,8,10.5,'concrete');DEC(-70,70,12,90,'lot',{tint:[.9,.9,1]});DEC(40,70,90,150,'lot',{tint:[.9,.9,1]});
 // first light: a warm band low in the east, cool everywhere else
 face(0,-1,430,-500,500,-10,110,'dawnsky',{fit:true,e:1,nofog:1,layer:'a',cell:99});face(2,-1,430,-500,430,-10,70,'dawnsky',{fit:true,e:.5,nofog:1,layer:'a',tint:[.9,.7,1],cell:99});face(2,1,-430,-500,430,-10,70,'dawnsky',{fit:true,e:.5,nofog:1,layer:'a',tint:[.9,.7,1],cell:99});
 for(let i=0;i<60;i++){const a=(i*2.399)%6.28318,e=.35+((i*.618)%1)*.9,d=[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)];if(d[0]>.3)continue;const c=[d[0]*400,d[1]*400,d[2]*400],s=.6;face(1,-1,c[1],c[0]-s,c[0]+s,c[2]-s,c[2]+s,'white',{e:1,nofog:1,tint:[.8,.8,.9],cell:99});}
 // the houses along the street
 const TN=[[.95,.9,.8],[.75,.82,.9],[.9,.9,.86],[.8,.74,.66],[.7,.78,.72]];
 for(let i=0;i<9;i++){const x0=-66+i*15,x1=x0+11,z0=-19,z1=-7,xm=(x0+x1)/2,e=5.3,r=7.3,tn=TN[i%5];box(x0,-.5,z0,x1,e,z1,'siding',{tint:tn});
   poly([[x0-.5,e-.1,z1+.4],[x1+.5,e-.1,z1+.4],[x1+.5,r,(z0+z1)/2],[x0-.5,r,(z0+z1)/2]],'shingle',{n:[0,.8,.6],tint:[.5,.48,.5]});poly([[x0-.5,e-.1,z0-.4],[x1+.5,e-.1,z0-.4],[x1+.5,r,(z0+z1)/2],[x0-.5,r,(z0+z1)/2]],'shingle',{n:[0,.8,-.6],tint:[.5,.48,.5]});
   [x0,x1].forEach(x=>poly([[x,e,z0],[x,e,z1],[x,r,(z0+z1)/2]],'siding',{n:[x===x0?-1:1,0,0],tint:tn,uvs:[[0,-3.3],[7.5,-3.3],[3.7,-4.6]]}));
   face(2,1,z1,x0+.8,x0+3.8,0,2.2,'garage',D);face(2,1,z1,x0+5,x0+6,0,2.1,'fdoor',D);face(2,1,z1,x0+7,x0+9.4,.8,2.1,i%4===1?'subwinlit':'subwin',i%4===1?Object.assign({e:1},D):D);[x0+1.4,xm-.9,x1-3.2].forEach((q,j)=>{const on=(i+j)%5===0;face(2,1,z1,q,q+1.8,3.2,4.6,on?'subwinlit':'subwin',on?Object.assign({e:1},D):D);});}
 cols.push([-130,0,-40,270,6,-3]);
 // the lots: tall standards, still lit
 for(let x=-56;x<=64;x+=24)for(let z=22;z<=82;z+=20){box(x-.12,0,z-.12,x+.12,9,z+.12,'metal',{tint:[.4,.4,.44]});[-1,1].forEach(s=>{box(x+s*.1,8.8,z-.1,x+s*1.6,8.95,z+.1,'metal',{nc:1,tint:[.4,.4,.44]});box(x+s*1.2,8.62,z-.25,x+s*1.9,8.8,z+.25,'white',{nc:1,e:1.8,tint:[1,.8,.5]});});light(x,7.6,z,[1,.72,.4],15);}
 [[-30,30,[.3,.32,.36]],[-27.2,30,[.4,.12,.1]],[10,52,[.6,.6,.58]],[44,70,[.12,.16,.3]]].forEach(c=>{const x=c[0],z=c[1];box(x-.9,.28,z,x+.9,.95,z+4.2,'white',{tint:c[2]});box(x-.8,.95,z+.9,x+.8,1.5,z+3.1,'white',{nc:1,tint:[.06,.07,.1]});[[-.92,.5],[.72,.5],[-.92,3.1],[.72,3.1]].forEach(w=>box(x+w[0],0,z+w[1],x+w[0]+.2,.62,z+w[1]+.62,'white',{nc:1,tint:[.04,.04,.04]}));});
 for(let x=-60;x<70;x+=26){box(x-.08,0,9.2,x+.08,6.5,9.36,'metal',{tint:[.4,.4,.44]});box(x-.22,6.2,8.6,x+.22,6.34,9.3,'white',{nc:1,e:1.6,tint:[1,.8,.5]});light(x,5.6,7.5,[.8,.6,.34],10);}
 // the mall: a long low mass with one canopy and nothing lit inside
 box(-50,0,90,40,12,150,'bigbox',{cell:6,tint:[.86,.86,.92]});box(-50.3,9.6,89.7,40.3,12.2,90,'white',{nc:1,tint:[.3,.32,.38]});box(-8,3.6,84,8,4.1,90,'white',{nc:1,tint:[.32,.34,.4]});[[-7.6,84.4],[7.3,84.4]].forEach(q=>box(q[0],0,q[1],q[0]+.3,3.6,q[1]+.3,'metal',{tint:[.4,.4,.44]}));
 face(2,-1,89.99,-6,6,0,3.2,'entrance',{fit:[0,0,3,1],layer:'d',e:.25,cell:99});box(-30,0,86,-22,6.5,90,'bigbox',{tint:[.8,.8,.86]});box(18,0,82,34,5,90,'bigbox',{tint:[.8,.8,.86]});
 face(2,-1,89.98,-44,-34,4.6,5.4,'signs6',{layer:'d',fit:SG6(6),tint:[.6,.6,.6],cell:99});
 // the fence along the east side of the lots, the gap in it, the path through
 [[12,96.2],[99.4,150]].forEach(q=>{face(0,1,70,q[0],q[1],0,2.1,'fence',{tint:[.9,.9,1]});cols.push([69.9,0,q[0],70.1,2.1,q[1]]);for(let z=q[0];z<=q[1];z+=3.1)box(69.95,0,z-.04,70.05,2.2,z+.04,'metal',{nc:1,tint:[.5,.5,.54]});});
 poly([[69.9,0,96.3],[70.1,0,96.3],[70.1,1.3,97],[69.9,1.3,97]],'fence',{n:[1,0,0],tint:[.9,.9,1],uvs:[[0,0],[.4,0],[.6,.8],[.2,.8]]});
 const PD={layer:'d',n:[0,1,0],tint:[.8,.74,.66]};poly([[58,0,96.7],[98,0,96.9],[98,0,98.5],[58,0,98.9]],'dirt',PD);poly([[98,0,96.9],[114,0,98.4],[114,0,100],[98,0,98.5]],'dirt',PD);poly([[114,0,98.4],[130,0,105.2],[130,0,106.8],[114,0,100]],'dirt',PD);
 for(let i=0;i<26;i++){const x=74+R()*140,z=44+R()*150;if((x>96&&x<116&&z>96&&z<112)||(x>126&&x<218&&z>84&&z<128))continue;tree(x,-.3,z,7+R()*6,[.22,.26,.3]);cols.push([x-.2,0,z-.2,x+.2,4,z+.2]);}
 for(let i=0;i<30;i++){const x=72+i*5+R()*3;tree(x,-.3,206+R()*20,10+R()*6,[.2,.24,.28]);tree(226+R()*20,-.3,-20+i*8,10+R()*6,[.2,.24,.28]);}
 // ---- the club house: tan brick, three storeys, taller than it is wide; every window put in, glass in the grass
 {const [X0,Z0,X1,Z1]=CLB,HT=10,TB={tint:[1,1,1]},win=a=>({a0:a,a1:a+1.3,y0:1,y1:2.3}),sw={a0:Z0+2.4,a1:Z0+3.9,y0:1,y1:2.3};
  wall(2,Z0,Z0+.25,X0,X1,0,3.1,'tanbrick',[win(X0+.9),{a0:104.4,a1:105.4,y0:0,y1:2.2},win(X0+5.2)],TB);wall(2,Z1-.25,Z1,X0,X1,0,3.1,'tanbrick',[win(X0+1.2),win(X0+4.5)],TB);wall(0,X0,X0+.25,Z0+.25,Z1-.25,0,3.1,'tanbrick',[sw],TB);wall(0,X1-.25,X1,Z0+.25,Z1-.25,0,3.1,'tanbrick',[sw],TB);
  box(X0,3.3,Z0,X1,HT,Z1,'tanbrick',Object.assign({nc:1},TB));cols.push([X0,3.1,Z0,X1,HT,Z1]);box(X0-.1,3.1,Z0-.1,X1+.1,3.3,Z1+.1,'concrete',{nc:1,tint:[.8,.78,.7]});box(X0-.18,HT,Z0-.18,X1+.18,HT+.4,Z1+.18,'concrete',{nc:1,tint:[.8,.78,.7]});
  [4.3,7.3].forEach((y,j)=>{[X0+.9,X0+2.85,X0+5.2].forEach((x,i)=>{const t=(i+j)%2?[.04,.05,.07]:[.1,.11,.13];face(2,-1,Z0,x,x+1.3,y,y+1.7,'white',{layer:'d',tint:t,cell:99});face(2,1,Z1,x,x+1.3,y,y+1.7,'white',{layer:'d',tint:t,cell:99});});
    [Z0+1.1,Z0+3.9].forEach((z,i)=>{const t=(i+j)%2?[.1,.11,.13]:[.04,.05,.07];face(0,-1,X0,z,z+1.3,y,y+1.7,'white',{layer:'d',tint:t,cell:99});face(0,1,X1,z,z+1.3,y,y+1.7,'white',{layer:'d',tint:t,cell:99});});});
  rod([103.5,3.5,Z0-.08],[106.3,4.05,Z0-.08],.04,'wood',{tint:[.7,.6,.4]});rod([103.5,4.05,Z0-.08],[106.3,3.5,Z0-.08],.04,'wood',{tint:[.7,.6,.4]});
  DEC(104.4,105.4,99.9,100.02,'dirt');face(1,1,0,X0+.25,X1-.25,Z0+.25,Z1-.25,'wood',{layer:'d',tint:[.5,.46,.4]});light((X0+X1)/2,1.9,(Z0+Z1)/2,[.36,.28,.22],5.5);
  // inside: a long thin boat on trestles, oars against the wall, a locker, a board nobody updated
  box(X0+.9,.75,104.5,X0+6.1,1.02,104.95,'wood',{nc:1,tint:[.75,.62,.42]});[X0+1.8,X0+5.2].forEach(x=>box(x-.06,0,104.3,x+.06,.75,105.15,'wooddark',{nc:1}));cols.push([X0+.9,0,104.4,X0+6.1,1.02,105.05]);
  [0,.22,.44,.66].forEach(dz=>rod([X0+.75,0,105.3+dz],[X0+.32,2.9,105.3+dz],.03,'wood',{tint:[.7,.6,.4]}));box(X1-.75,0,Z0+.4,X1-.3,1.8,Z0+2.1,'locker');
  box(X0+.25,1.3,Z0+.5,X0+.29,2.3,Z0+2.1,'white',{nc:1,tint:[.06,.07,.06]});[[.6,1.9],[1.3,1.9],[.6,1.5],[1.3,1.5]].forEach(q=>box(X0+.29,q[1],Z0+q[0],X0+.32,q[1]+.25,Z0+q[0]+.45,'white',{nc:1,tint:[.5,.46,.3]}));
  for(let i=0;i<70;i++){const sd=1+(R()*3|0),d=.1+R()*R()*4.5,s2=.05+R()*.16,px=sd===1?X0+R()*7:sd===2?X0-d:X1+d,pz=sd===1?Z1+d:Z0+R()*6.5;face(1,1,.012,px,px+s2,pz,pz+s2*(.5+R()),'white',{layer:'d',e:.75+R()*.5,tint:[.8,.9,1],cell:99});}}
 // ---- the school
 const [SX0,SZ0,SX1,SZ1]=SCH,CH=3.4,GW={tint:[1.2,1.15,1]},w2=(ax,cIn,cOut,a0,a1,ops)=>{const m=(cIn+cOut)/2;setZ('school');wall(ax,Math.min(cIn,m),Math.max(cIn,m),a0,a1,0,CH,'peelwhite',ops,GW);setZ('dawnlot');wall(ax,Math.min(m,cOut),Math.max(m,cOut),a0,a1,0,CH,'sbrick',ops);};
 const SR=[[130.2,142],[142.2,154],[154.2,166],[166.2,178],[178.2,189.8]],NR=[[130.2,140],[140.2,152],[152.2,164],[164.2,172],[172.2,189.8]],wins=rs=>{const o=[];rs.forEach(r=>{const n=Math.floor((r[1]-r[0]-1)/3.4);for(let k=0;k<n;k++){const a=r[0]+.9+k*3.4;o.push({a0:a,a1:a+2.2,y0:1,y1:2.9});}});return o;};
 w2(2,SZ0+.3,SZ0,SX0,SX1,wins(SR));w2(2,SZ1-.3,SZ1,SX0,SX1,wins(NR));w2(0,SX0+.3,SX0,SZ0+.3,SZ1-.3,[{a0:104.6,a1:107.4,y0:0,y1:2.6}]);w2(0,SX1-.3,SX1,SZ0+.3,SZ1-.3,[{a0:104.6,a1:107.4,y0:0,y1:2.6}]);
 box(SX0,CH,SZ0,SX1,7.4,SZ1,{s:'sbrick',b:'peelwhite'},{nc:1,zb:'school'});box(SX0-.3,7.4,SZ0-.3,SX1+.3,7.7,SZ1+.3,'concrete',{nc:1,tint:[.6,.6,.64]});cols.push([SX0,CH,SZ0,SX1,7.4,SZ1]);
 for(let x=SX0+2;x<SX1-2;x+=3.4){[[SZ0,-1],[SZ1,1]].forEach(q=>{const br=((x*7|0)%5)===0;face(2,q[1],q[0],x,x+2.2,4.4,6.3,'white',{layer:'d',tint:br?[.2,.16,.12]:[.05,.06,.09],cell:99});});}
 box(SX0-3,2.7,103.6,SX0,2.95,108.4,'concrete',{nc:1,tint:[.6,.6,.64]});[103.8,108].forEach(z=>box(SX0-2.9,0,z,SX0-2.7,2.7,z+.2,'metal',{tint:[.4,.4,.44]}));box(SX0-.2,0,104.6,SX0-.1,2.5,105.9,'fdoor',{fit:true,nc:1,tint:[.5,.46,.4]});
 setZ('school');face(1,1,0,SX0+.3,SX1-.3,SZ0+.3,SZ1-.3,'tile',{layer:'d',tint:[.7,.6,.5]});
 const cdoor=rs=>rs.map((r,i)=>r[1]-r[0]<9?{a0:r[0]+.3,a1:r[1]-.3,y0:0,y1:2.9}:{a0:r[0]+2,a1:r[0]+3.1,y0:0,y1:2.2});
 wall(2,104,104.2,SX0+.3,SX1-.3,0,CH,'peelwhite',cdoor(SR),GW);wall(2,107.8,108,SX0+.3,SX1-.3,0,CH,'peelwhite',cdoor(NR),GW);
 SR.slice(0,4).forEach(r=>box(r[1],0,SZ0+.3,r[1]+.2,CH,104,'peelwhite',GW));NR.slice(0,4).forEach(r=>box(r[1],0,108,r[1]+.2,CH,SZ1-.3,'peelwhite',GW));
 // lockers down the corridor, some hanging open; paper everywhere
 [[104.2,1,SR],[107.8,-1,NR]].forEach(q=>q[2].forEach((r,i)=>{if(r[1]-r[0]<9)return;const xa=r[0]+3.5,xb=r[1]-.4,z0=q[1]>0?q[0]:q[0]-.36;box(xa,0,z0,xb,1.9,z0+.36,'locker');if(i%2===0)box(xa+1.2,0,q[1]>0?z0+.36:z0-.42,xa+1.24,1.9,q[1]>0?z0+.78:z0,'locker',{nc:1,tint:[.8,.8,.8]});}));
 const paper=(x0,x1,z0,z1,n)=>{for(let i=0;i<n;i++){const x=x0+R()*(x1-x0-.4),z=z0+R()*(z1-z0-.4),w=R()<.5;face(1,1,.008,x,x+(w?.3:.21),z,z+(w?.21:.3),'white',{layer:'d',tint:[.86-R()*.2,.84-R()*.2,.74-R()*.2],cell:99});}};
 paper(SX0+1,SX1-1,104.4,107.6,90);
 // classrooms: rows of desks, some gone over; the board still written on; coats on the hooks
 const room=(r,z0,z1,south,k)=>{const x0=r[0],x1=r[1],zb=south?z0:z1,zc=south?z1:z0;light((x0+x1)/2,2.2,(z0+z1)/2,[1,.72,.38],9);
   box(x0+.02,.95,z0+1.2,x0+.08,2.25,z1-1.2,'wooddark',{nc:1});face(0,1,x0+.08,z0+1.3,z1-1.3,1,2.2,'chalk',{layer:'d',fit:true,cell:99});
   box(x0+1,0,(z0+z1)/2-.8,x0+1.7,.76,(z0+z1)/2+.8,'wood',{tint:[.6,.5,.4]});box(x0+1.15,.76,(z0+z1)/2-.2,x0+1.5,.84,(z0+z1)/2+.25,'books',{nc:1,s:.3});
   for(let i=0;i<4;i++)for(let j=0;j<3;j++){const dx=x0+3.4+i*1.9,dz=z0+1.3+j*((z1-z0-2.6)/2),over=R()<.22;if(dx>x1-1.2)continue;
     if(over){box(dx-.1,0,dz-.3,dx+.6,.42,dz+.3,'wood',{nc:1,tint:[.7,.6,.46]});box(dx+.7,0,dz-.1,dx+1.2,.3,dz+.3,'wooddark',{nc:1});}
     else{box(dx,.66,dz-.3,dx+.5,.72,dz+.3,'wood',{nc:1,tint:[.7,.6,.46]});box(dx+.05,0,dz-.26,dx+.09,.66,dz+.26,'metal',{nc:1,tint:[.3,.3,.3]});box(dx+.4,0,dz-.26,dx+.44,.66,dz+.26,'metal',{nc:1,tint:[.3,.3,.3]});cols.push([dx,0,dz-.3,dx+.5,.72,dz+.3]);
       box(dx+.75,.4,dz-.2,dx+1.12,.45,dz+.2,'wooddark',{nc:1});box(dx+1.08,.45,dz-.2,dx+1.12,.85,dz+.2,'wooddark',{nc:1});if(R()<.5)box(dx+.1,.72,dz-.12,dx+.36,.76,dz+.1,'white',{nc:1,tint:[[.7,.2,.2],[.2,.4,.6],[.8,.8,.7]][(i+j)%3]});}}
   paper(x0+1,x1-.6,z0+.5,z1-.5,26);
   const hz=south?z1-.06:z0+.06;for(let h=0;h<5;h++){const hx=x0+4.6+h*.55;if(hx>x1-1)break;if(R()<.7)face(2,south?-1:1,hz,hx,hx+.42,1,1.75,'white',{tint:[[.5,.16,.14],[.16,.26,.5],[.5,.44,.2],[.2,.4,.3],[.3,.3,.34]][h],cell:99});}
   wins([r]).forEach((o,i)=>{if((k+i)%3!==1)face(2,south?1:-1,zb+(south?.15:-.15),o.a0,o.a1,o.y0,o.y1,'glass',{layer:'a',e:1,tint:[1,.8,.55]});
     if(south)poly([[o.a0,o.y1,zb+.3],[o.a1,o.y1,zb+.3],[o.a1+2.2,.02,zb+4.6],[o.a0+2.2,.02,zb+4.6]],'shaft',{layer:'add',e:.3,tint:[1,.78,.5],uvs:[[0,0],[1,0],[1,1],[0,1]]});});};
 SR.forEach((r,k)=>room(r,SZ0+.3,104,true,k));[NR[1],NR[2],NR[4]].forEach((r,k)=>room(r,108,SZ1-.3,false,k));
 // the office: a counter, cabinets left open, the microphone for the announcements
 {const r=NR[0];light(135,2.2,112,[.6,.44,.24],7);box(r[0]+.6,0,110,r[1]-1,1.05,110.5,'wooddark');box(r[0]+1,1.05,110.1,r[0]+1.3,1.3,110.4,'metal',{nc:1,tint:[.3,.3,.3]});box(r[0]+1.12,1.3,110.22,r[0]+1.18,1.5,110.28,'metal',{nc:1,tint:[.6,.6,.6]});
  [r[0]+.5,r[0]+1.4,r[0]+2.3].forEach((x,i)=>{box(x,0,115,x+.7,1.4,115.6,'metal',{tint:[.4,.42,.4]});if(i!==1)box(x+.04,.5+i*.2,114.5,x+.66,.82+i*.2,115,'metal',{nc:1,tint:[.46,.48,.46]});});box(r[1]-3.2,0,113,r[1]-1.6,.76,114,'wood');box(r[1]-2.8,.76,113.2,r[1]-2.3,1.1,113.7,'crt',{nc:1,tint:[.5,.5,.5]});
  face(2,-1,107.8,r[0]+1.6,r[0]+3.4,2.3,2.75,'signs6',{layer:'d',fit:SG6(2),cell:99});paper(r[0]+.5,r[1]-.5,108.4,115.4,34);
  box(r[1]-.6,0,108.4,r[1]-.2,1.7,109.2,'wooddark');face(0,-1,r[1]-.6,108.45,109.15,1.9,2.4,'clock1111',{fit:true,cell:99});}
 // the alcove: trophies behind glass, a banner
 {const r=NR[3];box(r[0]+.6,0,115,r[1]-.6,2.1,115.6,'wooddark');face(2,-1,115,r[0]+.8,r[1]-.8,.5,1.9,'glass',{layer:'a',e:1,tint:[1,.85,.6]});[0,1,2,3,4].forEach(i=>{box(r[0]+1.2+i*1.2,1,115.15,r[0]+1.45+i*1.2,1.4+(i%2)*.2,115.4,'brass',{nc:1});});
  face(2,-1,115.7,r[0]+.8,r[1]-.8,2.4,3,'signs6',{fit:SG6(0),cell:99});box(r[0]+1,0,109,r[0]+3,.44,109.5,'wooddark');light(168,2.4,112,[.6,.46,.26],7);}
 face(2,1,104.2,150.2,153.6,2.3,2.8,'signs6',{layer:'d',fit:SG6(7),cell:99});face(2,-1,107.8,157,160.6,2.3,2.8,'signs6',{layer:'d',fit:SG6(1),cell:99});face(0,-1,SX1-.3,104.8,107.2,2.7,3.15,'signs6',{layer:'d',fit:SG6(3),cell:99});face(0,1,SX0+.3,104.8,107.2,2.7,3.15,'signs6',{layer:'d',fit:SG6(4),cell:99});
 for(let x=SX0+5;x<SX1;x+=10){light(x,2.6,106,[.7,.52,.28],8);face(1,-1,CH,x-.6,x+.6,105.7,106.3,'white',{layer:'d',tint:[.3,.3,.28],cell:99});}
 box(147,0,104.3,147.5,.5,104.8,'metal',{tint:[.5,.5,.3]});rod([147.25,.5,104.55],[147.6,1.5,104.4],.02,'wooddark');box(175,0,107.2,176.6,.44,107.7,'wooddark');
 // ---- the gym: chairs set out in rows, the stage, the banner; an assembly that is still waiting
 {const [X0,Z0,X1,Z1]=GYM,GH=9;setZ('dawnlot');const hw=(a0,a1)=>{const o=[];for(let a=a0+2;a<a1-3;a+=5)o.push({a0:a,a1:a+2.6,y0:5,y1:7.6});return o;};
  wall(2,Z0,Z0+.3,X0,X1,0,GH,'sbrick',hw(X0,X1));wall(2,Z1-.3,Z1,X0,X1,0,GH,'sbrick',hw(X0,X1));wall(0,X1-.3,X1,Z0+.3,Z1-.3,0,GH,'sbrick',[]);wall(0,X0,X0+.3,Z0+.3,104,0,GH,'sbrick',[]);wall(0,X0,X0+.3,108,Z1-.3,0,GH,'sbrick',[]);box(X0,CH,104,X0+.3,GH,108,'sbrick',{nc:1});box(X0,2.6,104,X0+.3,CH,108,'sbrick',{nc:1});
  box(X0-.3,GH,Z0-.3,X1+.3,GH+.3,Z1+.3,{s:'concrete',b:'wooddark'},{nc:1,zb:'school',tint:[.6,.6,.64]});
  setZ('school');face(1,1,0,X0+.3,X1-.3,Z0+.3,Z1-.3,'gymfloor',{layer:'d',cell:5});[96,106,116].forEach(z=>box(X0+.3,GH-.5,z-.15,X1-.3,GH-.2,z+.15,'metal',{nc:1,tint:[.3,.3,.32]}));
  hw(X0,X1).forEach(o=>{poly([[o.a0,o.y1,Z0+.3],[o.a1,o.y1,Z0+.3],[o.a1+3,.02,Z0+13],[o.a0+3,.02,Z0+13]],'shaft',{layer:'add',e:.3,tint:[1,.78,.5],uvs:[[0,0],[1,0],[1,1],[0,1]]});face(1,1,.02,o.a0+2.4,o.a1+3.6,Z0+11.6,Z0+14.4,'dot',{fit:true,layer:'add',e:.26,tint:[1,.8,.5],cell:9});});
  light(200,5,100,[.8,.56,.3],13);light(204,5,116,[.5,.38,.22],12);light(210,2.4,106,[.5,.38,.22],7);
  box(X1-6,0,Z0+.3,X1-.3,.9,Z1-.3,'wood',{tint:[.6,.5,.38]});for(let i=0;i<3;i++)box(X1-6-.3*(i+1),0,103,X1-6-.3*i,.9-.3*(i+1),109,'wood',{tint:[.6,.5,.38]});
  box(X1-4.4,.9,105.5,X1-3.8,2,106.3,'wooddark');box(X1-4.46,2,105.44,X1-3.74,2.06,106.36,'wooddark',{nc:1});rod([X1-4.5,2.06,105.9],[X1-4.75,2.4,105.9],.015,'metal');face(0,-1,X1-.32,100,112,5.2,6.8,'signs6',{layer:'d',fit:SG6(5),cell:99});
  box(X1-3,.9,Z0+1,X1-1.2,2.1,Z0+2.4,'wooddark',{tint:[.4,.36,.3]});box(X1-3.1,1.55,Z0+2.4,X1-1.1,1.62,Z0+2.8,'white',{nc:1,tint:[.86,.84,.78]});
  for(let rw=0;rw<7;rw++)for(let c=0;c<12;c++){const x=X0+3+rw*1.9,z=95.4+c*1.9;if(z>103.6&&z<108.4)continue;const gone=R()<.12;if(gone){box(x-.3,0,z-.22,x+.3,.1,z+.22,'metal',{nc:1,tint:[.4,.36,.3]});continue;}box(x-.22,.42,z-.22,x+.22,.46,z+.22,'metal',{nc:1,tint:[.44,.4,.34]});box(x-.26,.46,z-.22,x-.22,.9,z+.22,'metal',{nc:1,tint:[.44,.4,.34]});box(x-.2,0,z-.2,x-.16,.42,z+.2,'metal',{nc:1,tint:[.2,.2,.2]});box(x+.16,0,z-.2,x+.2,.42,z+.2,'metal',{nc:1,tint:[.2,.2,.2]});
    if(R()<.16)box(x-.14,.46,z-.12,x+.12,.5,z+.1,'white',{nc:1,tint:[[.5,.16,.14],[.8,.8,.7],[.16,.26,.5]][(rw+c)%3]});}
  [[Z0+.32,1],[Z1-.32,-1]].forEach(q=>{box(201.2,3,q[0]-(q[1]>0?0:.1),202.8,4.2,q[0]+(q[1]>0?.1:0),'white',{nc:1,tint:[.8,.8,.76]});ringWall(202,q[0]+q[1]*.5,.24,3.05,.24,3.1,8,'white',{tint:[.8,.3,.1]});});paper(X0+1,X1-7,Z0+1,Z1-1,60);
  box(X0+1,0,Z1-2.4,X0+2.6,1.2,Z1-.5,'wooddark',{tint:[.3,.26,.22]});box(X0+.9,.72,Z1-2.75,X0+2.7,.78,Z1-2.4,'white',{nc:1,tint:[.86,.84,.78]});}
 setZ('dawnlot');
}
// an ocean of pines beyond everything built: dream 07 and dream 13
{let sd=77;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},inB=(x,z,b)=>x>b[0]&&x<b[2]&&z>b[1]&&z<b[3];
 useWorld('dart');setZ('dart');
 {const G={cell:14,tint:[.5,.52,.5]},W={tint:[.55,.5,.62],cell:16};face(1,1,0,-340,390,140,260,'grass',G);face(1,1,0,-340,197,-200,-90,'grass',G);face(1,1,0,390,640,15,260,'grass',G);face(1,1,0,197,640,-200,-90,'water',W);face(1,1,0,390,640,-90,15,'water',W);
  const NO=[[-345,24,645,46],[-30,-14,30,30],[20,-44,180,110],[195,-205,645,17.5],[262,14,345,66],[-104,-205,-82,265],[-100,-62,-40,132],[225,17,247,30]];
  for(let i=0;i<4200;i++){const x=-335+R()*965,z=-195+R()*450;if(NO.some(b=>inB(x,z,b)))continue;const s=.26+R()*.16;tree(x,-.4,z,11+R()*10,[s*.95,s,s*1.05]);if(x>-152&&x<348&&z>-36&&z<116)cols.push([x-.2,0,z-.2,x+.2,3,z+.2]);}}
 useWorld('dawn');setZ('dawnlot');
 {const G={tint:[.6,.66,.6],cell:14};face(1,1,0,-430,-120,-430,430,'grass',G);face(1,1,0,260,430,-430,430,'grass',G);face(1,1,0,-120,260,-430,-40,'grass',G);face(1,1,0,-120,70,220,430,'grass',G);face(1,1,0,70,260,240,430,'grass',G);
  const NO=[[-125,-3,75,11],[-70,-22,72,-3],[-72,8,72,92],[36,88,72,152],[-54,80,44,154],[68,40,224,202],[124,82,220,130]];
  for(let i=0;i<5200;i++){const x=-420+R()*840,z=-420+R()*840;if(NO.some(b=>inB(x,z,b)))continue;const s=.18+R()*.1;tree(x,-.4,z,11+R()*10,[s*.9,s,s*1.15]);if(x>-76&&x<224&&z>-4&&z<206)cols.push([x-.2,0,z-.2,x+.2,3,z+.2]);}}
}
