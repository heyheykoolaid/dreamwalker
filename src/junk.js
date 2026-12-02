/* ================================================================ DREAM 08 · the house full of fallen chimes */
ZN.field={amb:[.62,.62,.56],sun:[.34,.31,.22]};ZN.junk={amb:[.21,.165,.115]};
mk('tallgrass',64,64,(x,w,h)=>{fill(x,w,h,'#8a9450');for(let i=0;i<1100;i++){x.fillStyle=`rgba(${['120,140,60','170,170,90','90,110,50','190,180,110'][rnd()*4|0]},${.25+rnd()*.5})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,2+(rnd()*5|0));}},{s:3});
mk('weathered',64,64,(x,w,h)=>{fill(x,w,h,'#75726a');for(let i=0;i<w;i+=8){x.fillStyle='#3d3b36';x.fillRect(i,0,1,h);const v=rnd()*26-13|0;x.fillStyle=`rgba(${v>0?255:0},${v>0?255:0},${v>0?255:0},${Math.abs(v)/90})`;x.fillRect(i+1,0,7,h);}
  for(let i=0;i<40;i++){x.fillStyle='rgba(40,36,30,.3)';x.fillRect(rnd()*w|0,rnd()*h|0,1,4+rnd()*16|0);}for(let i=0;i<6;i++){x.fillStyle='#1a1917';x.fillRect((rnd()*8|0)*8+1,rnd()*h|0,7,3+rnd()*9|0);}grain(x,w,h,500,.14);},{s:2.4});
mk('rust',64,64,(x,w,h)=>{fill(x,w,h,'#7a4424');for(let i=0;i<60;i++){x.fillStyle=`rgba(${['150,80,30','60,30,16','180,110,50','40,36,34','110,56,24'][rnd()*5|0]},${.2+rnd()*.5})`;x.beginPath();x.ellipse(rnd()*w,rnd()*h,2+rnd()*8,1.5+rnd()*5,rnd()*3,0,7);x.fill();}grain(x,w,h,800,.2);},{s:1.4});
useWorld('junk');
const JX=15,JZ=10,JH=12,JR=18,JRD=13;
setZ('junk');light(0,13,0,[.3,.24,.15],15);
setZ('field');
face(1,1,0,-220,220,-200,240,'tallgrass',{cell:14});cols.push([-240,-.5,-220,240,0,260]);
face(1,1,0,-1.6,1.6,JRD+3.2,82,'dirt',{layer:'d',tint:[1.1,1.05,.95],cell:9});
// the shell: a round house of grey boards, most of the glass gone, the roof blown open
{const W='weathered',N=20,R=JRD,RI=JRD-.25,AP=20,ang=k=>Math.PI/2+(k-.5)*6.28318/N,PT=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r],L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,0,p[2]+(q[2]-p[2])*t],at=(p,y)=>[p[0],y,p[2]];
 const WT={tint:[1,1,1]},IT={tint:[.8,.78,.74]},JT={tint:[.5,.48,.45]};
 const panel=(k,t0,t1,y0,y1)=>{const a0=ang(k),a1=ang(k+1),am=(a0+a1)/2,n=[Math.cos(am),0,Math.sin(am)],u0=(k+t0)*1.7,u1=(k+t1)*1.7,uv=[[u0,-y0/2.4],[u1,-y0/2.4],[u1,-y1/2.4],[u0,-y1/2.4]];
   [[R,'field',WT,1],[RI,'junk',IT,-1]].forEach(q=>{setZ(q[1]);const A=PT(a0,q[0],0),B=PT(a1,q[0],0),p=L(A,B,t0),r=L(A,B,t1);poly([at(p,y0),at(r,y0),at(r,y1),at(p,y1)],W,{n:[n[0]*q[3],0,n[2]*q[3]],tint:q[2].tint,uvs:uv});});};
 const hole=(k,t0,t1,y0,y1)=>{setZ('junk');const a0=ang(k),a1=ang(k+1),A=PT(a0,R,0),B=PT(a1,R,0),Ai=PT(a0,RI,0),Bi=PT(a1,RI,0),p=L(A,B,t0),r=L(A,B,t1),pi=L(Ai,Bi,t0),ri=L(Ai,Bi,t1),U=[[0,0],[.2,0],[.2,1],[0,1]];
   poly([at(p,y0),at(pi,y0),at(pi,y1),at(p,y1)],'wooddark',{n:[0,0,0],tint:JT.tint,uvs:U});poly([at(r,y0),at(ri,y0),at(ri,y1),at(r,y1)],'wooddark',{tint:JT.tint,uvs:U});
   poly([at(p,y1),at(r,y1),at(ri,y1),at(pi,y1)],'wooddark',{n:[0,-1,0],tint:JT.tint,uvs:U});if(y0>.1)poly([at(p,y0),at(r,y0),at(ri,y0),at(pi,y0)],'wooddark',{n:[0,1,0],tint:JT.tint,uvs:U});};
 const WIN=[];for(let k=0;k<N;k++){if(k===0){panel(k,0,.2,0,JH);panel(k,.8,1,0,JH);panel(k,.2,.8,3.2,JH);hole(k,.2,.8,0,3.2);continue;}
   const lo=k%2===0&&k!==10,hi=k%2===1||k===10;panel(k,0,.3,0,JH);panel(k,.7,1,0,JH);let y=0;[[lo,1.2,3.8],[hi,6,8.6]].forEach(q=>{if(!q[0])return;panel(k,.3,.7,y,q[1]);hole(k,.3,.7,q[1],q[2]);y=q[2];WIN.push([k,q[1]]);});panel(k,.3,.7,y,JH);}
 // roof: a cone with pieces gone, the rafters still there
 const RO=R+.9,rp=(a,f)=>PT(a,RO*(1-f),JH-.3+(AP-JH+.3)*f),GONE={};[1,2,3,8,9,14,15,16].forEach(k=>GONE[k+'u']=1);[2,6,9,10,15,18,19].forEach(k=>GONE[k+'l']=1);[5,12].forEach(k=>GONE[k+'h']=1);
 for(let k=0;k<N;k++){const a0=ang(k),a1=ang(k+1),am=(a0+a1)/2,n=[Math.cos(am)*.5,.85,Math.sin(am)*.5];
   [['l',0,.45],['u',.45,.82]].forEach(q=>{if(GONE[k+q[0]])return;let f0=q[1],f1=q[2];if(GONE[k+'h']&&q[0]==='u')f1=.62;const P4=[rp(a0,f0),rp(a1,f0),rp(a1,f1),rp(a0,f1)];
     setZ('field');poly(P4,'shingle',{n,tint:[.5,.48,.46],uvs:[[k*1.5,f0*5],[k*1.5+1.5,f0*5],[k*1.5+1.5,f1*5],[k*1.5,f1*5]]});
     setZ('junk');poly(P4.map(p=>[p[0]*.985,p[1]-.12,p[2]*.985]),W,{n:[-n[0],-.85,-n[2]],tint:[.42,.4,.37],uvs:[[k,f0*3],[k+1,f0*3],[k+1,f1*3],[k,f1*3]]});});
   setZ('junk');rod(rp(a0,0).map((v,i)=>i===1?v-.16:v*.98),rp(a0,k%4===1?.6:.82).map((v,i)=>i===1?v-.16:v),.09,'wooddark',{tint:[.6,.56,.5]});}
 setZ('junk');for(let k=0;k<N;k++)rod(rp(ang(k),.82).map((v,i)=>i===1?v-.16:v),rp(ang(k+1),.82).map((v,i)=>i===1?v-.16:v),.08,'wooddark',{tint:[.6,.56,.5]});
 for(let k=0;k<N;k+=2){rod(PT(ang(k),RI,11.6),PT(ang(k+N/2),RI,11.6),.12,'wooddark',{tint:[.7,.66,.6]});}
 for(let k=0;k<N;k++){rod(PT(ang(k),RI*.62,8.3),PT(ang(k+1),RI*.62,8.3),.1,'wooddark',{tint:[.7,.66,.6]});if(k%2===0)rod(PT(ang(k),RI*.62,8.3),PT(ang(k),RI,8.3),.1,'wooddark',{tint:[.7,.66,.6]});if(k%5===0)rod(PT(ang(k),RI*.62,8.3),PT(ang(k),RI*.62,11.6),.07,'wooddark',{tint:[.7,.66,.6]});}
 // collapsed porch
 setZ('field');{const ZP=R-.2;poly([[-4,3.4,ZP],[4,3.4,ZP],[4.4,1.2,ZP+3.4],[-3.6,2.6,ZP+3.2]],W,{uvs:[[0,0],[4,0],[4,1.4],[0,1.4]]});[[-3.5,2.5],[4.2,1.1]].forEach(q=>box(q[0]-.1,0,ZP+3,q[0]+.1,q[1],ZP+3.2,W));box(-4,0,ZP,4,.25,ZP+3.4,'wood',{nc:1,tint:[.7,.68,.62]});}
 // inside: what is left of the floor, with the grass coming up through it
 setZ('junk');{const gap=(x,z)=>[[-6,4,2.7],[5,-5,3.2],[8.5,5.5,2],[-3,-8,2.4],[-9.5,-3,1.8],[1.5,8.5,1.6]].some(g=>Math.hypot(x-g[0],z-g[1])<g[2]);
  const NG=[];for(let k=0;k<N;k++){const p=PT(ang(k),R-.04,0);NG.push([p[0],p[2]]);}
  const clip=(pg)=>{let out=pg;for(let k=0;k<N&&out.length;k++){const A=NG[k],B=NG[(k+1)%N],inp=out,side=p=>(B[0]-A[0])*(p[1]-A[1])-(B[1]-A[1])*(p[0]-A[0]);out=[];for(let i=0;i<inp.length;i++){const p=inp[i],q=inp[(i+1)%inp.length],sp=side(p),sq=side(q);if(sp>=0)out.push(p);if((sp>=0)!==(sq>=0)){const t=sp/(sp-sq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}}}return out;};
  for(let x=-14;x<14;x+=1)for(let z=-14;z<14;z+=1){const cx=x+.5,cz=z+.5,r=Math.hypot(cx,cz);if(r>R+1)continue;const g=gap(cx,cz)&&r<RI-.6,tex=g?'tallgrass':'wood',o={layer:'d',n:[0,1,0],tint:g?[.75,.72,.6]:[.75,.68,.58]};
    if(r<R-1.6){face(1,1,0,x,x+1,z,z+1,tex,{layer:'d',tint:o.tint,cell:99});continue;}const pg=clip([[x,z],[x+1,z],[x+1,z+1],[x,z+1]]);for(let i=1;i+1<pg.length;i++)poly([[pg[0][0],0,pg[0][1]],[pg[i][0],0,pg[i][1]],[pg[i+1][0],0,pg[i+1][1]]],tex,o);}}
 // light through the holes: warm shafts, a pool where each lands
 [[2,.63],[8.5,.63],[15,.63],[6,.22],[18.5,.22],[9.5,.22]].forEach(q=>{const am=ang(q[0]+.5),T=rp(am,q[1]),px=-Math.sin(am)*1.9,pz=Math.cos(am)*1.9,h=T[1];let bx=T[0]+.3*h,bz=T[2]+.22*h;const br=Math.hypot(bx,bz);if(br>RI-2.2){bx*=(RI-2.2)/br;bz*=(RI-2.2)/br;}
   poly([[T[0]-px,h,T[2]-pz],[T[0]+px,h,T[2]+pz],[bx+px,.05,bz+pz],[bx-px,.05,bz-pz]],'shaft',{layer:'add',e:.42,tint:[1,.86,.6],uvs:[[0,0],[1,0],[1,1],[0,1]]});
   poly([[T[0]-pz*.6,h,T[2]+px*.6],[T[0]+pz*.6,h,T[2]-px*.6],[bx+pz*.6,.05,bz-px*.6],[bx-pz*.6,.05,bz+px*.6]],'shaft',{layer:'add',e:.26,tint:[1,.86,.6],uvs:[[0,0],[1,0],[1,1],[0,1]]});
   face(1,1,.03,bx-2.3,bx+2.3,bz-2.3,bz+2.3,'dot',{fit:true,layer:'add',e:.34,tint:[1,.84,.56],cell:9});light(bx,1.4,bz,[.62,.46,.24],6.5);});
 // the bright day outside, seen from in here
 setZ('field');{const SK={e:1,tint:[.78,.8,.72],nofog:1,cell:99};face(2,1,-198,-218,218,-6,150,'white',SK);face(2,-1,238,-218,218,-6,150,'white',SK);face(0,1,-218,-198,238,-6,150,'white',SK);face(0,-1,218,-198,238,-6,150,'white',SK);face(1,-1,150,-218,218,-198,238,'white',SK);}
 setZ('junk');
 // what fell: the ring it all hung from, the tubes splayed out where they landed, and everything else on top
 const RU=()=>{const t=.6+rnd()*.6;return{tint:[t,t*(.82+rnd()*.2),t*(.7+rnd()*.25)]};},ringP=(a,r)=>[Math.cos(a)*r,.35+Math.cos(a)*.75+.8,Math.sin(a)*r],inR=(x,z,m)=>Math.hypot(x,z)<RI-m;
 for(let k=0;k<14;k++){const a0=k/14*6.28318,a1=(k+1)/14*6.28318;rod(ringP(a0,2.6),ringP(a1,2.6),.13,'rust',RU());if(k%2)rod(ringP(a0,2.6),[0,1.5,0],.05,'rust',RU());}
 for(let i=0;i<30;i++){const a=i/30*6.28318+rnd()*.25,p=ringP(a,2.6),Ln=3.2+rnd()*6,b=a+(rnd()-.5)*.9,q=[p[0]+Math.cos(b)*Ln,.12+rnd()*.5,p[2]+Math.sin(b)*Ln];if(!inR(q[0],q[2],1))continue;
   rod(p,q,.06+rnd()*.13,'rust',RU());rod(p,[p[0]*.6,p[1]+.3+rnd()*.4,p[2]*.6],.012,'white',{e:1,tint:[.08,.07,.06]});}
 for(let i=0;i<80;i++){const a=rnd()*6.28318,r=rnd()*rnd()*11.5,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!inR(x,z,1.2)||(Math.abs(x)<2&&z>7))continue;const sz=.18+rnd()*rnd()*.9,hgt=sz*(.5+rnd()*1.6),y=rnd()<.3&&r<5?rnd()*1.2:.0;
   box(x-sz,y,z-sz*(.5+rnd()),x+sz,y+hgt,z+sz*(.5+rnd()),rnd()<.8?'rust':'metal',Object.assign({nc:sz<.55||y>0},RU()));}
 for(let i=0;i<22;i++){const a=rnd()*6.28318,r=1+rnd()*8,p=[Math.cos(a)*r,.1+rnd()*1.2,Math.sin(a)*r],Ln=1+rnd()*3,b=rnd()*6.28318;rod(p,[p[0]+Math.cos(b)*Ln,p[1]+rnd()*1.6,p[2]+Math.sin(b)*Ln],.03+rnd()*.06,'rust',RU());}
 cols.push([-2.4,0,-2.4,2.4,1.6,2.4]);
 // what is still up: a great deal of it, on cords from the rafters and beams, down to just over your head
 const CORD={e:1,tint:[.08,.07,.06]},roofY=r=>JH-.5+(AP-JH)*(1-r/RO);
 for(let i=0;i<150;i++){const a=rnd()*6.28318,r=Math.sqrt(rnd())*(RI-1),x=Math.cos(a)*r,z=Math.sin(a)*r,top=rnd()<.35?(r>RI*.62?8.3:11.6):Math.min(roofY(r),16.5),len=.7+rnd()*3.4,bot=1.95+rnd()*rnd()*7;if(bot+len>top-.4)continue;const lean=(rnd()-.5)*.5,kind=rnd();
   rod([x,top,z],[x,bot+len,z],.012,'white',CORD);
   if(kind<.6)rod([x,bot+len,z],[x+lean,bot,z+lean*.6],.05+rnd()*.08,'rust',RU());
   else if(kind<.85){const sz=.14+rnd()*.3,h=Math.min(len,.25+rnd()*.7);box(x-sz,bot+len-h,z-sz*(.6+rnd()*.6),x+sz,bot+len,z+sz*(.6+rnd()*.6),rnd()<.75?'rust':'metal',Object.assign({nc:1},RU()));}
   else{const rr=.3+rnd()*.5,y=bot+len,tl=rnd()*.3;for(let j=0;j<8;j++){const b0=j/8*6.28318,b1=(j+1)/8*6.28318;rod([x+Math.cos(b0)*rr,y+Math.cos(b0)*tl,z+Math.sin(b0)*rr],[x+Math.cos(b1)*rr,y+Math.cos(b1)*tl,z+Math.sin(b1)*rr],.035,'rust',RU());
       if(j%2){rod([x+Math.cos(b0)*rr,y+Math.cos(b0)*tl,z+Math.sin(b0)*rr],[x,y+.5,z],.01,'white',CORD);const tl2=.5+rnd()*Math.max(.3,len-.6);rod([x+Math.cos(b0)*rr,y-.25,z+Math.sin(b0)*rr],[x+Math.cos(b0)*rr,y-.25-tl2,z+Math.sin(b0)*rr],.035+rnd()*.03,'rust',RU());rod([x+Math.cos(b0)*rr,y+Math.cos(b0)*tl,z+Math.sin(b0)*rr],[x+Math.cos(b0)*rr,y-.25,z+Math.sin(b0)*rr],.01,'white',CORD);}}}}
 // the biggest one still up: a second great ring high in the middle, tubes all the way round
 {const y=10.2,rr=3.4;for(let j=0;j<16;j++){const b0=j/16*6.28318,b1=(j+1)/16*6.28318,p=[Math.cos(b0)*rr+1.5,y+Math.cos(b0)*.5,Math.sin(b0)*rr-1],q=[Math.cos(b1)*rr+1.5,y+Math.cos(b1)*.5,Math.sin(b1)*rr-1];rod(p,q,.11,'rust',RU());
   if(j%4===0)rod(p,[p[0]*.5+.75,roofY(2)-.4,p[2]*.5-.5],.014,'white',CORD);const d=.4+rnd()*.8,tl=1.5+rnd()*3.6;rod(p,[p[0],p[1]-d,p[2]],.012,'white',CORD);rod([p[0],p[1]-d,p[2]],[p[0]+(rnd()-.5)*.3,Math.max(2.1,p[1]-d-tl),p[2]+(rnd()-.5)*.3],.07+rnd()*.07,'rust',RU());}}
 var JSPOT=[[-8,0,-6],[8.5,0,5],[1,0,-9.5],[-9.5,0,4]].concat(WIN.filter((q,i)=>i%2===0).map(q=>{const p=PT((ang(q[0])+ang(q[0]+1))/2,R*.975,q[1]-.1);return p;}));
 // outside: more of it in the grass, a car, dead trees
 setZ('field');for(let i=0;i<34;i++){const a=rnd()*6.28318,r=19+rnd()*30,x=Math.cos(a)*r,z=Math.sin(a)*r,s=.25+rnd()*.7;if(Math.abs(x)<2.5&&z>0)continue;box(x-s,0,z-s,x+s,s*(.6+rnd()),z+s*(.6+rnd()),'rust',Object.assign({nc:s<.5},RU()));}
 box(9,0,24,13.2,.9,26,'rust',RU());box(10,.9,24.2,12.2,1.6,25.8,'rust',RU());[[9.6,24],[12.4,24],[9.6,26],[12.4,26]].forEach(q=>box(q[0]-.35,0,q[1]-.12,q[0]+.35,.7,q[1]+.12,'white',{nc:1,tint:[.07,.07,.07]}));
 [[-28,30],[24,44],[-40,-12],[34,-20],[-14,58],[46,14]].forEach(q=>{const h=6+rnd()*4,DT={tint:[.3,.27,.24]};rod([q[0],0,q[1]],[q[0]+.4,h,q[1]-.3],.28,'wooddark',DT);for(let k=0;k<5;k++){const a=rnd()*6.28318,y=h*(.45+rnd()*.5),L=1.5+rnd()*2.6;rod([q[0]+.4*y/h,y,q[1]-.3*y/h],[q[0]+Math.cos(a)*L,y+.6+rnd()*1.8,q[1]+Math.sin(a)*L],.09,'wooddark',DT);}cols.push([q[0]-.3,0,q[1]-.3,q[0]+.5,4,q[1]+.3]);});
}
