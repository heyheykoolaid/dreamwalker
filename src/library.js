/* ================================================================ DREAM 03, continued · down into the mansion's library */
ZN.library={amb:[.15,.14,.18]};
mk('bookwall',64,64,(x,w,h)=>{fill(x,w,h,'#1c120a');const cs=['#5c2420','#23405a','#6b5a22','#2f4a30','#4a2f52','#6d675a','#553018','#1f2f3f'];for(let r=0;r<4;r++){let i=1;while(i<w-1){const bw=2+(rnd()*3|0),bh=10+(rnd()*4|0);x.fillStyle=cs[rnd()*cs.length|0];x.fillRect(i,r*16+15-bh,bw,bh);if(rnd()<.3){x.fillStyle='rgba(200,170,90,.5)';x.fillRect(i,r*16+15-bh+2,bw,1);}i+=bw+(rnd()<.12?2:1);}
  x.fillStyle='#3a2414';x.fillRect(0,r*16+15,w,1);}},{s:2});
mk('stained',64,128,(x,w,h)=>{fill(x,w,h,'#07070a');const cs=['#a3261f','#1f4f9a','#c79a26','#2c7a45','#6a2f8a','#c9c2ad'];x.save();x.beginPath();x.moveTo(4,128);x.lineTo(4,38);x.quadraticCurveTo(4,6,32,2);x.quadraticCurveTo(60,6,60,38);x.lineTo(60,128);x.clip();
  for(let r=0;r<17;r++)for(let c=-1;c<5;c++){const px=c*14+(r%2)*7,py=r*8;x.fillStyle=cs[(r*3+c*5+((r*c)%3))%cs.length];x.beginPath();x.moveTo(px+7,py);x.lineTo(px+14,py+8);x.lineTo(px+7,py+16);x.lineTo(px,py+8);x.fill();}
  x.fillStyle='#c79a26';x.beginPath();x.arc(32,54,13,0,7);x.fill();x.fillStyle='#a3261f';x.beginPath();x.arc(32,54,9,0,7);x.fill();x.fillStyle='#07070a';x.fillRect(31,40,2,28);x.fillRect(22,53,20,2);
  x.strokeStyle='#07070a';x.lineWidth=1;for(let r=0;r<18;r++){x.beginPath();x.moveTo(0,r*8);x.lineTo(64,r*8+32);x.moveTo(64,r*8);x.lineTo(0,r*8+32);x.stroke();}x.fillStyle='#07070a';x.fillRect(31,68,2,60);x.fillRect(4,96,56,2);x.restore();},{clamp:1});
mk('rose',64,64,(x,w,h)=>{fill(x,w,h,'#07070a');const cs=['#a3261f','#1f4f9a','#c79a26','#6a2f8a'];for(let i=0;i<12;i++){const a=i*Math.PI/6;x.fillStyle=cs[i%4];x.beginPath();x.moveTo(32,32);x.arc(32,32,29,a+.05,a+Math.PI/6-.05);x.fill();}
  x.fillStyle='#07070a';x.beginPath();x.arc(32,32,17,0,7);x.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.fillStyle=cs[(i+1)%4];x.beginPath();x.moveTo(32,32);x.arc(32,32,15,a+.08,a+Math.PI/4-.08);x.fill();}x.fillStyle='#c79a26';x.beginPath();x.arc(32,32,5,0,7);x.fill();},{clamp:1});
mk('spirit',64,128,(x,w,h)=>{x.clearRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(150,160,200,.75)');g.addColorStop(.5,'rgba(110,120,170,.45)');g.addColorStop(1,'rgba(90,100,150,0)');x.fillStyle=g;
  x.beginPath();x.moveTo(30,2);x.bezierCurveTo(40,0,43,12,40,24);x.lineTo(47,30);x.lineTo(56,62);x.lineTo(60,92);x.lineTo(57,98);x.lineTo(54,92);x.lineTo(56,104);x.lineTo(52,96);x.lineTo(49,70);x.lineTo(46,58);
  x.lineTo(50,126);x.lineTo(42,112);x.lineTo(38,128);x.lineTo(33,110);x.lineTo(27,128);x.lineTo(22,112);x.lineTo(15,126);x.lineTo(18,58);x.lineTo(14,72);x.lineTo(11,98);x.lineTo(7,106);x.lineTo(9,94);x.lineTo(5,100);x.lineTo(3,92);x.lineTo(8,62);x.lineTo(17,30);x.lineTo(24,24);x.bezierCurveTo(20,12,22,2,30,2);x.fill();
  x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.beginPath();x.moveTo(24,11);x.lineTo(30,14);x.lineTo(25,16);x.fill();x.beginPath();x.moveTo(40,11);x.lineTo(34,14);x.lineTo(39,16);x.fill();x.beginPath();x.ellipse(32,24,3,7,0,0,7);x.fill();
  x.globalCompositeOperation='source-over';x.fillStyle='rgba(255,70,40,1)';x.fillRect(26,13,2,1);x.fillRect(36,13,2,1);},{clamp:1});
setZ('library');
var MCP=[0,0,0];const CPOS=[],SX0=DX+.2,LA0=DZ-4.9,LA1=DZ-3.7,LB1=DZ-2.5,MZL=CF-12,LF=CF-18,LX0=DX+9,LX1=DX+51,HOLE=[SX0,LA0,SX0+4.4,LA1],DKP={tint:[.5,.44,.42]};
const WCOL=[[.75,.2,.16],[.18,.36,.8],[.8,.62,.18],[.2,.6,.34]];
[CF-2.4,CF-4.8,CF-7.2,CF-9.6].forEach((y,i)=>light(i%2?SX0-.4:SX0+4,y+1.9,DZ-3.7,[.1,.1,.14],4.5));light(SX0+6.5,MZL+2,DZ-4.3,[.1,.1,.15],5);
[12,20,28,36].forEach((dx,i)=>{light(LX0+dx,LF+6,DZ-6.2,WCOL[i%4].map(v=>v*.8+.1),13);light(LX0+dx,LF+6,DZ+6.2,WCOL[(i+2)%4].map(v=>v*.8+.1),13);});
light(LX1-3,LF+7,DZ,[.3,.24,.34],13);light(LX0+34,LF+7.6,DZ,[.12,.18,.42],9);light(LX0+3.5,MZL+2.2,DZ,[.07,.07,.1],8);
// the stair shaft under the dome room: five flights, back and forth
wall(0,SX0+4.4,SX0+4.6,LA0-.2,LB1+.2,MZL-.3,CF-.02,'woodpanel',[{a0:LA0,a1:LA1,y0:MZL,y1:MZL+2.4}],DKP);
box(SX0-1,MZL-.3,LA0-.2,SX0+4.4,CF-.02,LA0,'woodpanel',DKP);box(SX0-1,MZL-.3,LB1,SX0+4.4,CF-.02,LB1+.2,'woodpanel',DKP);box(SX0-1,MZL-.3,LA0,SX0-.8,CF-.02,LB1,'woodpanel',DKP);
face(1,-1,CF-.3,SX0-.8,SX0,LA0,LA1,'woodpanel',DKP);face(1,-1,CF-.3,SX0-.8,SX0+4.4,LA1,LB1,'woodpanel',DKP);face(2,-1,LA1,SX0,SX0+4.4,CF-.3,CF,'woodpanel',DKP);face(0,1,SX0,LA0,LA1,CF-.3,CF,'woodpanel',DKP);
box(SX0,MZL-.3,LA1-.05,SX0+3.6,CF-.3,LA1+.05,'woodpanel',DKP);box(SX0-1,MZL-.6,LA0-.2,SX0+4.6,MZL-.3,LB1+.2,'wooddark',{nc:1});
{const ST={s:'wooddark',t:'wood'},SO={tint:[.6,.55,.5]};
 const flight=(lane,dir,ytop)=>{const za=lane?LA1:LA0,zb=lane?LB1:LA1;for(let i=0;i<12;i++){const top=ytop-.2*(i+1),xa=dir>0?SX0+.3*i:SX0+3.6-.3*(i+1);box(xa,top-.3,za,xa+.3,top,zb,ST,SO);}
   const y=ytop-2.4;if(dir>0)box(SX0+3.6,y-.3,LA0,SX0+4.4,y,LB1,ST,SO);else box(SX0-.8,y-.3,LA0,SX0,y,LB1,ST,SO);};
 box(SX0+3.5,MZL-.3,LA1,SX0+3.6,CF-7.7,LB1,'woodpanel',DKP);
 flight(0,1,CF);flight(1,-1,CF-2.4);flight(0,1,CF-4.8);flight(1,-1,CF-7.2);flight(0,1,CF-9.6);
 setZ('dome');box(SX0,CF,LA0-.08,SX0+4.48,CF+.9,LA0,'wooddark');box(SX0,CF,LA1,SX0+4.48,CF+.9,LA1+.08,'wooddark');box(SX0+4.4,CF,LA0,SX0+4.48,CF+.9,LA1,'wooddark');setZ('library');
 // passage to the library
 box(SX0+4.4,MZL-.3,LA0,LX0,MZL,LA1,ST,SO);box(SX0+4.6,MZL+2.4,LA0-.2,LX0,MZL+2.7,LA1+.2,'wooddark',{nc:1});box(SX0+4.6,MZL,LA0-.2,LX0-.4,MZL+2.4,LA0,'woodpanel',DKP);box(SX0+4.6,MZL,LA1,LX0-.4,MZL+2.4,LA1+.2,'woodpanel',DKP);}
// the library
{const Z0=DZ-8,Z1=DZ+8,EV=CF-8.2,RG=CF-3.5,WP={tint:[.42,.38,.38],cell:4},BK={tint:[.8,.78,.8]};
 box(LX0,LF-.4,Z0,LX1,LF,Z1,{s:'concrete',t:'wood'},{tint:[.55,.5,.48],cell:3});
 box(LX0,LF,Z0-.4,LX1,EV,Z0,'woodpanel',WP);box(LX0,LF,Z1,LX1,EV,Z1+.4,'woodpanel',WP);box(LX1,LF,Z0-.4,LX1+.4,RG,Z1+.4,'woodpanel',WP);
 wall(0,LX0-.4,LX0,Z0-.4,Z1+.4,LF,RG,'woodpanel',[{a0:LA0,a1:LA1,y0:MZL,y1:MZL+2.4}],WP);
 for(let x=LX0;x<LX1;x+=6){const xb=Math.min(x+6,LX1),u0=x/1.6,u1=xb/1.6;[[Z0,-1],[Z1,1]].forEach(q=>poly([[x,EV,q[0]],[xb,EV,q[0]],[xb,RG,DZ],[x,RG,DZ]],'joist',{n:[0,-.85,-q[1]*.5],tint:[.5,.45,.42],uvs:[[u0,0],[u1,0],[u1,6],[u0,6]]}));
   box(x-.14,EV-.3,Z0,x+.14,EV,Z1,'wooddark',{nc:1,tint:[.6,.6,.6]});}
 // mezzanine and the stair down to the main level
 box(LX0,MZL-.4,Z0,LX0+7,MZL,Z1,{s:'wooddark',t:'wood',b:'joist'},{tint:[.6,.55,.5],cell:3});
 [[Z0,DZ-2],[DZ+2,Z1]].forEach(q=>{box(LX0+6.9,MZL,q[0],LX0+7,MZL+1,q[1],'wooddark');box(LX0+6.86,MZL+1,q[0],LX0+7.04,MZL+1.07,q[1],'wooddark',{nc:1,tint:[1.3,1.2,1.1]});});
 [Z0+.4,DZ-2.2,DZ+2.2,Z1-.4].forEach(z=>box(LX0+6.6,LF,z-.25,LX0+7,MZL-.4,z+.25,'wooddark',{tint:[.8,.8,.8]}));
 box(LX0,MZL,DZ-3,LX0+.5,MZL+3.4,Z1,'bookwall',BK);box(LX0,MZL,Z0,LX0+.5,MZL+3.4,DZ-5.3,'bookwall',BK);box(LX0,MZL,Z1-.5,LX0+6.5,MZL+3.4,Z1,'bookwall',BK);box(LX0+2,MZL,Z0,LX0+6.5,MZL+3.4,Z0+.5,'bookwall',BK);
 box(LX0+2.6,MZL,DZ+3.2,LX0+4.4,MZL+.76,DZ+4.4,'wooddark');box(LX0+3.2,MZL+.76,DZ+3.6,LX0+3.7,MZL+.8,DZ+4,'white',{nc:1,tint:[.6,.58,.5]});
 // a candle left burning beside the open journal; something puts it out as you come near
 {const cx=LX0+4.05,cz=DZ+3.45,ty=MZL+.76;MCP=[cx,ty,cz];box(cx-.07,ty,cz-.07,cx+.07,ty+.04,cz+.07,'brass',{nc:1});box(cx-.03,ty+.04,cz-.03,cx+.03,ty+.3,cz+.03,'white',{nc:1,tint:[.8,.76,.64]});box(cx-.004,ty+.3,cz-.004,cx+.004,ty+.33,cz+.004,'white',{nc:1,tint:[.1,.1,.1]});
  DYN='mcf';box(cx-.022,ty+.31,cz-.022,cx+.022,ty+.4,cz+.022,'white',{nc:1,e:1.9,tint:[1,.8,.4]});face(2,1,cz,cx-.35,cx+.35,ty+.05,ty+.75,'dot',{fit:true,layer:'add',e:.5,tint:[1,.7,.35],cell:99});face(0,1,cx,cz-.35,cz+.35,ty+.05,ty+.75,'dot',{fit:true,layer:'add',e:.5,tint:[1,.7,.35],cell:99});
  DYN='msmk';face(2,1,cz,cx-.12,cx+.12,ty+.32,ty+.95,'dot',{fit:true,layer:'add',e:.22,tint:[.7,.72,.78],cell:99});face(0,1,cx,cz-.12,cz+.12,ty+.32,ty+.95,'dot',{fit:true,layer:'add',e:.22,tint:[.7,.72,.78],cell:99});DYN='';}
 for(let i=0;i<30;i++){const x=LX0+7+.32*i,top=MZL-.2*(i+1);box(x,LF,DZ-2,x+.32,top,DZ+2,{s:'wooddark',t:'wood'},{tint:[.6,.55,.5]});face(1,1,top,x,x+.32,DZ-.8,DZ+.8,'carpet',{fit:true,layer:'d',tint:[.7,.6,.6]});
   if(i%3===0){const xb=Math.min(x+.96,LX0+16.6);box(x,LF,DZ-2.16,xb,top+.95,DZ-2,'wooddark');box(x,LF,DZ+2,xb,top+.95,DZ+2.16,'wooddark');}}
 [DZ-2.08,DZ+2.08].forEach(z=>{box(LX0+16.6,LF,z-.2,LX0+17,LF+1.3,z+.2,'wooddark');box(LX0+16.7,LF+1.3,z-.1,LX0+16.9,LF+1.55,z+.1,'white',{nc:1,tint:[.5,.48,.4]});});
 // shelves two storeys high, coloured glass above them
 [[Z0,Z0+.6,1],[Z1-.6,Z1,-1]].forEach(q=>{box(LX0+7.6,LF,q[0],LX1-1,LF+4.4,q[1],'bookwall',BK);box(LX0+7.5,LF+4.4,q[0]-(q[2]<0?.1:0),LX1-.9,LF+4.6,q[1]+(q[2]>0?.1:0),'wooddark',{nc:1});
   [12,20,28,36].forEach((dx,i)=>{const c=WCOL[(i+(q[2]>0?0:2))%4],zf=q[2]>0?Z0:Z1;face(2,q[2],zf,LX0+dx-1.3,LX0+dx+1.3,LF+5.2,LF+10.2,'stained',{fit:true,layer:'d',e:.62,tint:[1,1,1.1]});
     face(1,1,LF+.02,LX0+dx-2.2,LX0+dx+2.2,zf+q[2]*1.2,zf+q[2]*6.4,'dot',{fit:true,layer:'add',e:.1,tint:c,cell:9});});});
 face(0,-1,LX1,DZ-3,DZ+3,LF+5.4,LF+11.4,'rose',{fit:true,layer:'d',e:.7,tint:[1,1,1.1]});
 box(LX1-.25,LF+2.3,DZ-1.4,LX1,LF+3.4,DZ+1.4,'mahog',{nc:1,s:1.4,tint:[.8,.8,.8]});box(LX1-.3,LF+2.3,DZ-1.4,LX1-.25,LF+2.42,DZ+1.4,'wooddark',{nc:1});DYN='ldoorM';box(LX1-.25,LF,DZ-1.4,LX1,LF+2.3,DZ+1.4,'mahog',{nc:1,s:1.4});DYN='ldoorO';box(LX1-1.65,LF,DZ-1.5,LX1-.25,LF+2.3,DZ-1.4,'mahog',{nc:1,s:1.4});box(LX1-1.65,LF,DZ+1.4,LX1-.25,LF+2.3,DZ+1.5,'mahog',{nc:1,s:1.4});DYN='';
 for(let k=0;k<3;k++){const x=LX0+2.2+k*1.6;box(x,LF,Z0+1.2,x+.5,LF+3.6,DZ-2.6,'bookwall',BK);box(x,LF,DZ+2.6,x+.5,LF+3.6,Z1-1.2,'bookwall',BK);}
 // reading tables, as they were left; a candle on each
 [26,33,40,19].forEach((dx,i)=>{{const cx=LX0+dx-1.05,cz=DZ+(i%2?2.4:-2.4);CPOS.push([cx,LF+1.1,cz]);box(cx-.07,LF+.8,cz-.07,cx+.07,LF+.84,cz+.07,'brass',{nc:1});box(cx-.03,LF+.84,cz-.03,cx+.03,LF+1.06,cz+.03,'white',{nc:1,tint:[.8,.76,.64]});DYN='cf'+i;box(cx-.025,LF+1.07,cz-.025,cx+.025,LF+1.17,cz+.025,'white',{nc:1,e:1.9,tint:[1,.8,.4]});DYN='';}const x=LX0+dx,z=DZ+(i%2?2.4:-2.4);box(x-1.6,LF+.72,z-.6,x+1.6,LF+.8,z+.6,'wooddark',{nc:1});box(x-1.4,LF,z-.4,x-1.2,LF+.72,z+.4,'wooddark',{nc:1});box(x+1.2,LF,z-.4,x+1.4,LF+.72,z+.4,'wooddark',{nc:1});cols.push([x-1.6,LF,z-.6,x+1.6,LF+.8,z+.6]);
   box(x-.5,LF+.8,z-.2,x-.05,LF+.84,z+.15,'white',{nc:1,tint:[.6,.58,.5]});box(x+.5,LF+.8,z-.1,x+.56,LF+1.06,z-.04,'brass',{nc:1});box(x+.36,LF+1.04,z-.16,x+.7,LF+1.14,z+.02,'white',{nc:1,tint:[.1,.25,.14]});
   [[-.9,-1.1],[.6,.95]].forEach(c=>{box(x+c[0],LF,z+c[1],x+c[0]+.45,LF+.46,z+c[1]+.45,'wooddark');});});
 box(LX0+20.5,LF,DZ+5,LX0+21.1,LF+1,DZ+5.6,'wooddark');box(LX0+20.5,LF+1,DZ+5,LX0+21.1,LF+1.6,DZ+5.6,'white',{nc:1,tint:[.25,.34,.36]});
 face(1,1,LF+.004,LX0+19,LX0+25,DZ-2.6,DZ+2.6,'rug',{fit:true,layer:'d',tint:[.4,.34,.36]});
 // chandeliers; the far one is burning cold
 [14,24,34].forEach((dx,i)=>{const x=LX0+dx,y=LF+8.4;box(x-.03,y+.2,DZ-.03,x+.03,RG,DZ+.03,'white',{nc:1,tint:[.1,.1,.1]});
   [[-1.3,-1.3,1.3,-1.2],[-1.3,1.2,1.3,1.3],[-1.3,-1.3,-1.2,1.3],[1.2,-1.3,1.3,1.3],[-1.3,-.05,1.3,.05],[-.05,-1.3,.05,1.3]].forEach(r=>box(x+r[0],y,DZ+r[1],x+r[2],y+.12,DZ+r[3],'white',{nc:1,tint:[.12,.11,.1]}));
   [[-1.25,-1.25],[1.25,-1.25],[-1.25,1.25],[1.25,1.25],[0,-1.25],[0,1.25],[-1.25,0],[1.25,0]].forEach(c=>{box(x+c[0]-.04,y+.12,DZ+c[1]-.04,x+c[0]+.04,y+.34,DZ+c[1]+.04,'white',{nc:1,tint:[.6,.58,.5]});
     if(i===2)box(x+c[0]-.03,y+.34,DZ+c[1]-.03,x+c[0]+.03,y+.44,DZ+c[1]+.03,'white',{nc:1,e:1.5,tint:[.4,.6,1.2]});});});
}
const GSPOT=[[LX0+30,LF,DZ],[LX0+38,LF,DZ-5],[LX0+21,LF,DZ+5.6],[LX0+3.5,MZL,DZ+5.5],[LX0+41,LF,DZ+4.5],[LX0+27,LF,DZ-5.6],[LX0+18,LF,DZ-6]];
