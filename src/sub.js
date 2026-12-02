/* ================================================================ DREAM 09 · the subdivision behind the cabin door */
ZN.sub={amb:[.085,.1,.17],sun:[.06,.07,.11]};ZN.subhouse={amb:[.36,.35,.33]};ZN.goth={amb:[.2,.19,.27]};
mk('asph',64,64,(x,w,h)=>{fill(x,w,h,'#4a4b4f');grain(x,w,h,900,.12);for(let i=0;i<5;i++){x.strokeStyle='rgba(20,20,22,.5)';x.beginPath();let px=rnd()*w,py=rnd()*h;x.moveTo(px,py);for(let k=0;k<4;k++){px+=rnd()*14-7;py+=rnd()*14-7;x.lineTo(px,py);}x.stroke();}},{s:4});
mk('subwin',64,64,(x,w,h)=>{fill(x,w,h,'#f0eee8');x.fillStyle='#8fa6b8';x.fillRect(5,5,54,54);x.fillStyle='#b9c9d4';x.fillRect(5,5,54,20);x.fillStyle='#e6e0d2';x.fillRect(5,5,12,54);x.fillRect(47,5,12,54);x.fillStyle='#f0eee8';x.fillRect(31,5,2,54);x.fillRect(5,31,54,2);},{clamp:1});
mk('subwinlit',64,64,(x,w,h)=>{fill(x,w,h,'#8c8a84');x.fillStyle='#ffd98a';x.fillRect(5,5,54,54);x.fillStyle='#ffe9b8';x.fillRect(20,5,24,54);x.fillStyle='#d9a860';x.fillRect(5,5,12,54);x.fillRect(47,5,12,54);x.fillStyle='#8c8a84';x.fillRect(31,5,2,54);x.fillRect(5,31,54,2);},{clamp:1});
mk('garage',64,64,(x,w,h)=>{fill(x,w,h,'#e4e2dc');for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle='#cfccc4';x.fillRect(c*16+2,r*16+2,12,12);x.fillStyle='#eceae4';x.fillRect(c*16+3,r*16+3,10,10);}x.fillStyle='#b5b2aa';for(let r=1;r<4;r++)x.fillRect(0,r*16,w,1);},{clamp:1});
mk('fdoor',32,64,(x,w,h)=>{fill(x,w,h,'#f0eee8');x.fillStyle='#7c2f2a';x.fillRect(3,3,26,61);x.fillStyle='#63231f';x.fillRect(7,8,18,20);x.fillRect(7,34,18,24);x.fillStyle='#d8c070';x.fillRect(23,31,3,3);},{clamp:1});
mk('washer',32,32,(x,w,h)=>{fill(x,w,h,'#e6e6e2');x.fillStyle='#c9c9c4';x.fillRect(0,0,w,6);x.fillStyle='#555';x.fillRect(3,2,5,2);x.fillRect(22,2,7,2);x.fillStyle='#8a8f96';x.beginPath();x.arc(16,19,9,0,7);x.fill();x.fillStyle='#1d2126';x.beginPath();x.arc(16,19,7,0,7);x.fill();x.fillStyle='rgba(160,190,210,.3)';x.beginPath();x.arc(14,17,3,0,7);x.fill();},{clamp:1});
mk('gothwall',64,64,(x,w,h)=>{fill(x,w,h,'#1c1424');grain(x,w,h,500,.1);for(let i=0;i<10;i++){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(rnd()*w|0,rnd()*h|0,1,6+rnd()*20|0);}},{s:2});
mk('gothart',128,128,(x,w,h)=>{fill(x,w,h,'#0a0a0c');const T=(s,px,py,f,c)=>{x.fillStyle=c;x.font=f;x.textAlign='center';x.fillText(s,px,py);};
  x.fillStyle='#0c0c0e';x.fillRect(0,0,64,64);x.strokeStyle='#b01818';x.lineWidth=2;x.strokeRect(3,3,58,58);T('KEEP',32,28,'bold 20px Impact, Arial Black, sans-serif','#d02020');T('OUT',32,52,'bold 24px Impact, Arial Black, sans-serif','#d02020');
  x.save();x.translate(64,0);x.fillStyle='#14101c';x.fillRect(0,0,64,64);x.fillStyle='#d8d4c4';x.beginPath();x.arc(32,24,13,0,7);x.fill();x.fillStyle='#14101c';x.beginPath();x.arc(37,21,11,0,7);x.fill();x.fillStyle='#000';for(let i=0;i<5;i++){const bx=8+i*11,by=10+(i%2)*9;x.beginPath();x.moveTo(bx,by);x.lineTo(bx+4,by+3);x.lineTo(bx+8,by);x.lineTo(bx+4,by+1);x.fill();}T('GRAVE MOTH',32,56,'bold 9px Georgia, serif','#c8c4b4');x.restore();
  x.save();x.translate(0,64);x.fillStyle='#090909';x.fillRect(0,0,64,64);T('ASHEN',32,22,'bold 15px Georgia, serif','#e8e8e8');T('CHOIR',32,38,'bold 15px Georgia, serif','#e8e8e8');x.fillStyle='#e8e8e8';for(let i=0;i<9;i++)x.fillRect(8+i*6,40,2,3+rnd()*12|0);x.fillStyle='#d8a020';x.fillRect(30,52,4,8);x.fillStyle='#ffd060';x.fillRect(31,48,2,4);x.restore();
  x.save();x.translate(64,64);x.fillStyle='#1a0808';x.fillRect(0,0,64,64);x.strokeStyle='#c02020';x.lineWidth=2;x.beginPath();x.ellipse(32,26,20,11,0,0,7);x.stroke();x.fillStyle='#c02020';x.beginPath();x.arc(32,26,7,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(32,26,3,0,7);x.fill();T('NO SUN TOUR',32,56,'bold 8px Arial, sans-serif','#c02020');x.restore();},{clamp:1});
const SCX=z=>10+(z>0?.0042*z*z:0),sg0=z=>{if(z>4){const t=z-4;return-.085*t*t/(t+3);}if(z<-8){const u=-8-z;return.06*u*u/(u+3);}return 0;},SUBG=z=>{const k=Math.floor(z/2),f=z/2-k;return sg0(k*2)*(1-f)+sg0(k*2+2)*f;};
const SBH={x0:-13,x1:-3,z0:10,z1:22,L:-.45,F1:.75,FB:-1.85},subNoTer=(x,z)=>x>SBH.x0&&x<SBH.x1&&z>SBH.z0&&z<SBH.z1,subOK=(x,z)=>z>-44&&z<100&&x>SCX(z)-36&&x<SCX(z)+27;
function subStreet(view){setZ('sub');if(!view)for(let z=-34;z<100;z+=22){const sd=(z/22|0)%2?1:-1;light(SCX(z)+sd*3.5,sg0(z)+5.6,z,[1,.7,.34],15);}
  const UP={n:[0,1,0]},Q=(xa0,xb0,xa1,xb1,z0,tex,o)=>{const z1=z0+2;poly([[xa0,sg0(z0),z0],[xb0,sg0(z0),z0],[xb1,sg0(z1),z1],[xa1,sg0(z1),z1]],tex,Object.assign({},UP,o||{}));};
  for(let z=-60;z<130;z+=2){const a=SCX(z),b=SCX(z+2),G={tint:[.8,.95,.7]};
    if(view)Q(3.8,a-5.6,3.8,b-5.6,z,'grass',G);else if(z>=10&&z<22){Q(-70,-13,-70,-13,z,'grass',G);Q(-3,a-5.6,-3,b-5.6,z,'grass',G);}else Q(-70,a-5.6,-70,b-5.6,z,'grass',G);
    Q(a-5.6,a-4,b-5.6,b-4,z,'concrete',{tint:[1.1,1.1,1.08]});Q(a-4,a+4,b-4,b+4,z,'asph');Q(a+4,a+5.6,b+4,b+5.6,z,'concrete',{tint:[1.1,1.1,1.08]});Q(a+5.6,a+80,b+5.6,b+80,z,'grass',G);
    if((z/2|0)%3===0)Q(a-.08,a+.08,b-.08,b+.08,z,'white',{layer:'d',tint:[.85,.72,.2]});}
  const house=(x0,z0,x1,z1,tn,dir,k)=>{if(view&&x0<4)return;const zm=(z0+z1)/2,xm=(x0+x1)/2,b=sg0(zm)+.35,e=b+5.3,r=b+7.3,fx=dir>0?x1:x0,D={layer:'d',fit:true,cell:99};
    box(x0,b-4.5,z0,x1,e,z1,'siding',{tint:tn});
    poly([[x0-.5,e-.1,z0-.4],[x0-.5,e-.1,z1+.4],[xm,r,z1+.4],[xm,r,z0-.4]],'shingle',{n:[-.6,.8,0],tint:[.5,.48,.5]});poly([[x1+.5,e-.1,z0-.4],[x1+.5,e-.1,z1+.4],[xm,r,z1+.4],[xm,r,z0-.4]],'shingle',{n:[.6,.8,0],tint:[.5,.48,.5]});
    [z0,z1].forEach(z=>poly([[x0,e,z],[x1,e,z],[xm,r,z]],'siding',{n:[0,0,z===z0?-1:1],tint:tn,uvs:[[x0/1.6,-e/1.6],[x1/1.6,-e/1.6],[xm/1.6,-r/1.6]]}));
    const g=k%2?z0+.8:z1-3.8;face(0,dir,fx,g,g+3,b,b+2.2,'garage',D);const d=k%2?z1-2.6:z0+1.6;face(0,dir,fx,d,d+1,b,b+2.1,'fdoor',D);const w=k%2?z1-6.4:z0+3.6,LT={layer:'d',fit:true,cell:99,e:1};face(0,dir,fx,w,w+2.2,b+.8,b+2.1,k%3?'subwinlit':'subwin',k%3?LT:D);
    [z0+1.5,zm-.9,z1-3.3].forEach((q,j)=>{const on=(k*3+j)%4===1;face(0,dir,fx,q,q+1.8,b+3.2,b+4.6,on?'subwinlit':'subwin',on?LT:D);});};
  const TN=[[.95,.9,.8],[.75,.82,.9],[.9,.9,.86],[.8,.74,.66],[.7,.78,.72],[.92,.84,.8]];
  [[-36,-25],[-21,-10],[-6,6],[26,38],[42,54],[58,70],[74,86]].forEach((q,i)=>{const x1=SCX((q[0]+q[1])/2)-12;house(x1-10,q[0],x1,q[1],TN[i%6],1,i);});
  [[-30,-18],[-14,-2],[2,14],[18,30],[34,46],[50,62],[66,78],[82,94]].forEach((q,i)=>{const x0=SCX((q[0]+q[1])/2)+12;house(x0,q[0],x0+10,q[1],TN[(i+3)%6],-1,i+1);});
  const car=(x,z,tn)=>{if(view&&x<4)return;const y=sg0(z+2)+.02;box(x-.9,y+.28,z,x+.9,y+.95,z+4.2,'white',{tint:tn});box(x-.8,y+.95,z+.9,x+.8,y+1.5,z+3.1,'white',{nc:1,tint:[.16,.2,.24]});[[-.92,.5],[.72,.5],[-.92,3.1],[.72,3.1]].forEach(w=>box(x+w[0],y,z+w[1],x+w[0]+.2,y+.62,z+w[1]+.62,'white',{nc:1,tint:[.06,.06,.06]}));};
  car(SCX(22)+2.9,20,[.55,.12,.12]);car(SCX(-16)-2.9,-18,[.5,.52,.56]);car(SCX(58)-2.9,56,[.2,.3,.5]);car(SCX(44)+2.9,42,[.8,.8,.76]);
  for(let z=-34;z<100;z+=22){const sd=(z/22|0)%2?1:-1,x=SCX(z)+sd*4.9,y=sg0(z);if(view&&x<4)continue;box(x-.08,y,z-.08,x+.08,y+6.5,z+.08,'metal',{tint:[.5,.5,.52]});box(x-(sd>0?1.4:0),y+6.3,z-.08,x+(sd>0?0:1.4),y+6.45,z+.08,'metal',{nc:1,tint:[.5,.5,.52]});box(x-sd*1.4-.22,y+6.18,z-.22,x-sd*1.4+.22,y+6.3,z+.22,'white',{nc:1,e:1.8,tint:[1,.78,.42]});}
  [[-18,-8,7],[-17,8,9],[-19,24,8],[-22,3,10],[-24,16,11],[-21,40,9],[31,-10,8],[34,8,10],[36,30,9],[30,-34,11],[46,44,10],[-8,-44,12],[14,-52,12],[2,-50,10],[26,-50,11],[60,70,10],[-2,56,9],[8,72,10],[74,92,11],[30,104,12],[50,108,11],[66,104,12],[12,96,10]].forEach(t=>{if(view&&t[0]<4)return;tree(t[0],sg0(t[1])-.3,t[1],t[2],[.1,.13,.14]);cols.push([t[0]-.2,-9,t[1]-.2,t[0]+.2,6,t[1]+.2]);});
}
useWorld('sub');subStreet(false);
// the family house, to the right of where the cabin door let you out
{const H=SBH,X0=H.x0,X1=H.x1,Z0=H.z0,Z1=H.z1,L=H.L,F1=H.F1,FB=H.FB,C1=3.25,EV=6,RG=7.8,SD={tint:[.86,.88,.9]},BC=F1-.2,SHL=[X0+.2,Z0+.2,-9.3,12.6],GA={layer:'a',e:1,tint:[.25,.3,.5]};
 const ext=(y0,y1,W,E,N,S,inner)=>{setZ('sub');wall(0,X0,X0+.1,Z0,Z1,y0,y1,'siding',W,SD);wall(0,X1-.1,X1,Z0,Z1,y0,y1,'siding',E,SD);wall(2,Z0,Z0+.1,X0,X1,y0,y1,'siding',N,SD);wall(2,Z1-.1,Z1,X0,X1,y0,y1,'siding',S,SD);
   if(!inner)return;setZ('subhouse');wall(0,X0+.1,X0+.2,Z0+.2,Z1-.2,y0,y1,'drywall',W);wall(0,X1-.2,X1-.1,Z0+.2,Z1-.2,y0,y1,'drywall',E);wall(2,Z0+.1,Z0+.2,X0+.1,X1-.1,y0,y1,'drywall',N);wall(2,Z1-.2,Z1-.1,X0+.1,X1-.1,y0,y1,'drywall',S);};
 const wW={a0:15,a1:17.5,y0:1.75,y1:2.9},wE={a0:12.6,a1:16.6,y0:1.7,y1:2.9},wN={a0:-8,a1:-5.4,y0:1.75,y1:2.9},wS={a0:-10,a1:-7,y0:1.75,y1:2.9};
 ext(-4,L,[],[],[],[],1);ext(L,1.6,[{a0:11.4,a1:12.4,y0:L,y1:1.6}],[],[],[],1);ext(1.6,C1,[wW],[wE],[wN],[wS],1);ext(C1,EV,[],[],[],[],0);
 setZ('subhouse');face(0,1,X0+.1,wW.a0,wW.a1,wW.y0,wW.y1,'glass',GA);face(0,1,X1-.1,wE.a0,wE.a1,wE.y0,wE.y1,'glass',GA);face(2,1,Z0+.1,wN.a0,wN.a1,wN.y0,wN.y1,'glass',GA);face(2,1,Z1-.1,wS.a0,wS.a1,wS.y0,wS.y1,'glass',GA);
 setZ('sub');[[X0-.5,-1],[X1+.5,1]].forEach(q=>poly([[q[0],EV-.1,Z0-.4],[q[0],EV-.1,Z1+.4],[(X0+X1)/2,RG,Z1+.4],[(X0+X1)/2,RG,Z0-.4]],'shingle',{n:[q[1]*.6,.8,0],tint:[.42,.42,.46]}));
 [Z0,Z1].forEach(z=>poly([[X0,EV,z],[X1,EV,z],[(X0+X1)/2,RG,z]],'siding',{n:[0,0,z===Z0?-1:1],tint:SD.tint,uvs:[[X0/1.6,-EV/1.6],[X1/1.6,-EV/1.6],[(X0+X1)/2/1.6,-RG/1.6]]}));
 const D={layer:'d',fit:true,cell:99};[11.4,14.6,18.6].forEach((z,i)=>face(0,1,X1,z,z+1.9,4,5.4,i===1?'subwinlit':'subwin',i===1?{layer:'d',fit:true,cell:99,e:1}:D));[12,18].forEach(z=>face(0,-1,X0,z,z+1.9,4,5.4,'subwin',D));face(0,1,X1,18.7,19.7,F1,F1+2.05,'fdoor',D);
 box(X1,-4,18.2,X1+1.2,F1,20.2,'concrete');for(let i=0;i<6;i++)box(X1+1.2+i*.3,-4,18.5,X1+1.5+i*.3,F1-.3*(i+1),19.9,'concrete');
 box(X0-1.4,-4,11.1,X0,L-.02,12.7,'concrete');box(X0-.14,1.75,12.55,X0,1.95,12.75,'white',{nc:1,e:1.6,tint:[1,.85,.55]});light(X0-.9,1.5,12.2,[.8,.62,.36],5.5);light(X1+1.2,2.6,19.2,[.7,.55,.32],5);box(X0,-4,11.4,X0+.2,L,12.4,'concrete');
 // floors and ceilings
 setZ('subhouse');box(X0+.1,FB-.3,Z0+.1,X1-.1,FB,Z1-.1,{s:'concrete',t:'beige'});plane(-1,BC,X0+.12,X1-.12,Z0+.12,Z1-.12,'drywall',{},[SHL]);plane(1,F1,X0+.2,X1-.2,Z0+.2,Z1-.2,'wood',{tint:[.9,.84,.74]},[SHL]);slabCol(BC,F1,X0+.2,X1-.2,Z0+.2,Z1-.2,SHL);
 face(1,-1,C1,X0+.05,X1-.05,Z0+.05,Z1-.05,'drywall');cols.push([X0,C1,Z0,X1,C1+.2,Z1]);
 light(-8,2.8,17,[.5,.46,.38],7.5);light(-11.8,1.9,11.3,[.42,.4,.36],4.5);light(-6.2,FB+2,11.4,[.42,.38,.3],4.5);light(-10.2,FB+2.1,17.2,[.5,.56,.58],5.5);
 // back door landing: six steps up, six down
 box(X0+.1,FB,Z0+.1,-11.3,L,12.6,{s:'drywall',t:'lino'});
 for(let i=0;i<6;i++){const x=-11.3+.28*i;box(x,FB,11.45,i===5?-9.3:x+.28,L+.2*(i+1),12.6,{s:'drywall',t:'wood'});box(x,FB-.05,Z0+.1,x+.28,L-.2*(i+1),11.35,'wood',{tint:[.8,.74,.66]});}
 box(-11.3,FB,11.35,-9.3,F1+.95,11.45,'drywall');box(X0+.2,F1,12.6,-9.3,F1+.95,12.68,'wooddark');box(-9.3,F1,Z0+.2,-9.22,F1+.95,11.45,'wooddark');
 box(X0+.2,L,12.38,X0+.26,L+2,13.3,'fdoor',{fit:true,nc:1});
 // living room and kitchen
 face(1,1,F1,-8.6,-4.4,13.2,17,'rug',{fit:true,layer:'d'});box(-8.4,F1,17.4,-4.8,F1+.42,18.3,'couch',{tint:[.7,.8,1.1]});box(-8.4,F1+.42,18,-4.8,F1+.9,18.3,'couch',{nc:1,tint:[.65,.75,1.05]});
 box(-7.4,F1,14.8,-5.8,F1+.4,15.7,'wood');box(-7.6,F1,12.3,-5.6,F1+.5,12.75,'wooddark');box(-7.4,F1+.5,12.4,-5.8,F1+1.45,12.5,'white',{nc:1,tint:[.05,.05,.06]});
 box(-3.9,F1,13.4,-3.3,F1+1.9,15,'wooddark');[.5,1,1.5].forEach(y=>face(0,-1,-3.9,13.45,14.95,F1+y-.4,F1+y,'books',{layer:'d'}));
 box(-12.7,F1,19.2,-12.1,F1+.92,21.7,'cabinet');box(-12.7,F1,21.1,-9.4,F1+.92,21.7,'cabinet');box(-9.3,F1,20.9,-8.5,F1+1.8,21.7,'white',{tint:[.9,.9,.9]});
 box(-11.6,F1+.72,14.4,-10,F1+.78,16.6,'wood',{nc:1});box(-11.5,F1,14.5,-10.1,F1+.72,16.5,'wooddark',{s:.4});[[-12.2,15],[-12.2,16],[-9.6,15],[-9.6,16]].forEach(q=>box(q[0],F1,q[1],q[0]+.42,F1+.46,q[1]+.42,'wood',{nc:1}));
 box(-4,F1,20.4,-3.5,F1+.5,20.9,'wood');box(-3.82,F1+.5,20.58,-3.68,F1+1.3,20.72,'brass',{nc:1});box(-3.95,F1+1.3,20.45,-3.55,F1+1.6,20.85,'white',{nc:1,e:1.3,tint:[1,.86,.6]});
 face(0,-1,X1-.2,18.7,19.7,F1,F1+2.05,'fdoor',D);[[-11.5,0],[-10.4,1],[-4.6,0]].forEach(q=>face(2,-1,Z1-.2,q[0],q[0]+.6,F1+1.3,F1+1.8,'white',{layer:'d',tint:q[1]?[.7,.6,.5]:[.6,.66,.7]}));
 // basement: hall, laundry, and the other room
 wall(2,12.6,12.8,X0+.2,X1-.2,FB,BC,'drywall',[{a0:-8.9,a1:-8,y0:FB,y1:FB+2.05},{a0:-5.6,a1:-4.7,y0:FB,y1:FB+2.05}]);wall(0,-7.1,-6.9,12.8,Z1-.2,FB,BC,'drywall');
 face(1,1,FB,X0+.2,-7.1,12.8,Z1-.2,'lino',{layer:'d'});
 [[19.5,[.95,.95,.95]],[20.35,[.9,.92,.95]]].forEach(q=>{box(X0+.25,FB,q[0],X0+.95,FB+.9,q[0]+.75,'white',{tint:q[1]});face(0,1,X0+.95,q[0],q[0]+.75,FB,FB+.9,'washer',D);});
 box(X0+.25,FB+1.5,18.8,X0+.6,FB+1.55,21.5,'wood',{nc:1});[19,19.5,20.1,20.8].forEach((z,i)=>box(X0+.3,FB+1.55,z,X0+.55,FB+1.85,z+.28,'white',{nc:1,tint:[[.9,.5,.2],[.3,.5,.8],[.9,.9,.9],[.8,.3,.5]][i]}));
 box(-10.9,FB,18.4,-10.2,FB+.5,19,'white',{tint:[.75,.78,.9]});box(-10.85,FB+.5,18.45,-10.25,FB+.62,18.95,'bedding',{nc:1});rod([-12,FB,14],[-12,FB+1.6,14],.32,'white',{tint:[.8,.8,.78]});cols.push([-12.3,FB,13.7,-11.7,FB+1.6,14.3]);
 rod([X0+.3,FB+1.95,16.2],[-7.2,FB+1.95,16.2],.012,'white',{e:1,tint:[.7,.7,.7]});[[-11.6,.5,[.85,.85,.9]],[-10.7,.7,[.3,.3,.34]],[-9.8,.45,[.7,.2,.2]],[-8.9,.6,[.9,.9,.86]]].forEach(q=>face(2,1,16.2,q[0],q[0]+.6,FB+1.95-q[1]-.25,FB+1.95,'white',{tint:q[2]}));
 box(-10.4,FB+2.28,16.9,-10,FB+2.33,18.1,'white',{nc:1,e:1.4,tint:[.9,1,1]});
 face(2,-1,12.6,-4.55,-3.95,FB+1.25,FB+1.85,'gothart',{fit:[0,0,.5,.5],layer:'d'});
 setZ('goth');const GW={layer:'d',cell:3},x0=-6.9,x1=X1-.2,z0=12.8,z1=Z1-.2;light(-4.2,FB+.9,20.9,[.3,.05,.07],3);light(-6.2,FB+1.2,14.9,[.55,.44,.3],4.2);light(-3.9,FB+1.9,16.9,[.26,.32,.55],7.5);
 {const m=.06;face(1,1,FB,x0-m,x1+m,z0-m,z1+m,'shag',{layer:'d',tint:[.42,.22,.46]});face(1,-1,BC,x0-m,x1+m,z0-m,z1+m,'gothwall',GW);face(0,1,x0,z0-m,z1+m,FB-m,BC+m,'gothwall',GW);face(0,-1,x1,z0-m,z1+m,FB-m,BC+m,'gothwall',GW);face(2,-1,z1,x0-m,x1+m,FB-m,BC+m,'gothwall',GW);
 face(2,1,z0,x0-m,-5.6,FB-m,BC+m,'gothwall',GW);face(2,1,z0,-4.7,x1+m,FB-m,BC+m,'gothwall',GW);face(2,1,z0,-5.6,-4.7,FB+2.05,BC+m,'gothwall',GW);}
 box(-5.1,FB,19.2,x1,FB+.4,21.6,'wooddark',{tint:[.4,.4,.4]});box(-5.05,FB+.4,19.25,x1-.02,FB+.58,21.55,'white',{nc:1,tint:[.06,.05,.07]});box(-4.9,FB+.58,19.6,-3.5,FB+.68,21,'white',{nc:1,tint:[.25,.04,.06]});box(-4.6,FB+.58,21.1,-3.6,FB+.72,21.5,'white',{nc:1,tint:[.1,.09,.12]});
 box(x0+.05,FB,13.4,x0+.75,FB+.74,15.2,'wooddark',{tint:[.5,.5,.5]});box(x0+.1,FB+.74,13.9,x0+.6,FB+1.2,14.5,'crt',{nc:1,tint:[.4,.4,.42]});face(0,1,x0+.6,13.96,14.44,FB+.8,FB+1.14,'term',{layer:'d',fit:true,e:.75,tint:[.8,.7,1]});box(x0+.9,FB,14,x0+1.35,FB+.45,14.45,'white',{nc:1,tint:[.08,.08,.1]});
 box(x0+.05,FB,16.4,x0+.6,FB+.62,17.3,'white',{tint:[.07,.07,.08]});face(0,1,x0+.6,16.5,17.2,FB+.08,FB+.54,'grille',{fit:true,layer:'d',tint:[.3,.3,.32]});box(x0+.1,FB+.62,16.5,x0+.5,FB+.8,17.2,'white',{nc:1,tint:[.1,.1,.12]});box(x0+.13,FB+.8,16.6,x0+.47,FB+.835,17.08,'white',{nc:1,tint:[.13,.06,.11]});box(x0+.15,FB+.8,16.62,x0+.46,FB+.828,17.07,'white',{nc:1,tint:[.75,.72,.62]});box(x0+.2,FB+.835,16.66,x0+.42,FB+.84,17.02,'white',{nc:1,tint:[.32,.06,.1]});box(x0+.36,FB+.835,16.95,x0+.38,FB+.845,17.12,'white',{nc:1,tint:[.05,.05,.05]});
 rod([x0+.3,FB,18.2],[x0+.12,FB+1.05,18.3],.05,'wooddark',{tint:[.4,.3,.3]});box(x0+.08,FB+.02,18,x0+.2,FB+.5,18.45,'white',{nc:1,tint:[.3,.03,.05]});
 [[-6,15.8,.32],[-5.2,17.5,.4],[-4.1,14.2,.3],[-5.8,20.3,.36],[-3.9,16.6,.26]].forEach((q,i)=>box(q[0]-q[2],FB,q[1]-q[2]*.8,q[0]+q[2],FB+.1+q[2]*.4,q[1]+q[2]*.8,'white',{nc:1,tint:[[.05,.05,.06],[.2,.04,.06],[.1,.08,.14],[.04,.04,.05],[.16,.14,.2]][i]}));
 const PD={layer:'d',e:.5,cell:99};[[13.3,[.5,0,1,.5]],[14.5,[0,.5,.5,1]],[18,[.5,.5,1,1]]].forEach(q=>{box(x1-.06,FB+.95,q[0],x1,FB+2.1,q[0]+.9,'white',{nc:1,tint:[.03,.03,.04]});face(0,-1,x1-.06,q[0],q[0]+.9,FB+.95,FB+2.1,'gothart',Object.assign({fit:q[1]},PD));});
 box(-6.3,FB+1,z1-.06,-5.5,FB+2.05,z1,'white',{nc:1,tint:[.03,.03,.04]});face(2,-1,z1-.06,-6.3,-5.5,FB+1,FB+2.05,'gothart',Object.assign({fit:[.5,0,1,.5]},PD));
 // a small high window, the only cold light; a lamp left on at the desk
 box(x1-.08,FB+1.65,16.2,x1,FB+2.2,17.6,'white',{nc:1,tint:[.5,.5,.52]});face(0,-1,x1-.08,16.28,17.52,FB+1.72,FB+2.13,'white',{layer:'d',e:1,tint:[.3,.38,.62],cell:99});
 box(x0+.3,FB+.74,15,x0+.42,FB+1.02,15.12,'white',{nc:1,tint:[.1,.1,.12]});box(x0+.24,FB+1.02,14.94,x0+.48,FB+1.16,15.18,'white',{nc:1,e:1.3,tint:[1,.82,.55]});
 box(x0+.12,FB+.74,13.5,x0+.4,FB+.76,13.72,'white',{nc:1,tint:[.3,.26,.2]});
 box(-4.3,FB,20.9,-3.9,FB+.5,21.3,'white',{nc:1,tint:[.06,.05,.07]});box(-4.2,FB+.5,21,-4,FB+.78,21.2,'white',{nc:1,e:1.5,tint:[1,.12,.14]});
 [[-6.6,FB+.76,15],[-3.4,FB+.02,18.6]].forEach(q=>{box(q[0],q[1],q[2],q[0]+.07,q[1]+.16,q[2]+.07,'white',{nc:1,tint:[.7,.66,.56]});box(q[0]+.02,q[1]+.16,q[2]+.02,q[0]+.05,q[1]+.22,q[2]+.05,'white',{nc:1,e:1.8,tint:[1,.7,.3]});});
 box(-5.62,FB,12.82,-5.56,FB+2,13.7,'door',{fit:true,nc:1,tint:[.25,.22,.28]});
}
// the same street, seen through the cabin's open door
useWorld('cabin');{const n=cols.length;DYN='subview';subStreet(true);DYN='';cols.length=n;cols.push([3.8,-.5,-3,9,0,3]);}
// ---- dream 02: the visitors you watch on the screens (a black car, and the two who get out of it)
useWorld('lake');setZ('out');
{const BKT={nc:1,tint:[.035,.035,.04]};DYN='bcar';box(-.9,.32,-2.2,.9,.95,2.2,'white',BKT);box(-.8,.95,-1,.8,1.46,1.4,'white',{nc:1,tint:[.02,.025,.03]});
 [[-.95,-1.6],[.75,-1.6],[-.95,1.1],[.75,1.1]].forEach(w=>box(w[0],0,w[1],w[0]+.2,.64,w[1]+.64,'white',{nc:1,tint:[.01,.01,.01]}));
 [-.7,.45].forEach(x=>{box(x,.6,-2.24,x+.25,.78,-2.2,'white',{nc:1,e:1.8,tint:[1,.95,.8]});box(x,.62,2.2,x+.25,.76,2.24,'white',{nc:1,e:1.2,tint:[.9,.08,.06]});});
 ['sp1','sp2'].forEach(n=>{DYN=n;const o={fit:true,layer:'a',e:1,tint:[.02,.02,.03],nofog:1,cell:99};face(2,1,0,-.5,.5,0,2.7,'spirit',o);face(0,1,0,-.5,.5,0,2.7,'spirit',o);});DYN='';}
useWorld('cabin');
