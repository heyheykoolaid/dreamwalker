/* ================================================================ DREAM 10 · downtown at night, looking in */
ZN.town={amb:[.1,.11,.17]};ZN.market={amb:[.2,.17,.13]};
mk('townbrick',64,64,(x,w,h)=>{fill(x,w,h,'#4a2f28');for(let r=0;r<16;r++)for(let c=0;c<5;c++){const v=rnd()*18|0;x.fillStyle=`rgb(${78+v},${46+v*.6|0},${38+v*.5|0})`;x.fillRect(c*13+(r%2)*6-6,r*4,12,3);}
  x.fillStyle='#b9b2a2';x.fillRect(17,14,30,36);x.fillStyle='#10131c';x.fillRect(19,16,26,32);x.fillStyle='#b9b2a2';x.fillRect(31,16,2,32);x.fillRect(19,31,26,2);x.fillStyle='rgba(120,140,190,.12)';x.fillRect(19,16,12,15);},{s:4});
mk('cobble',64,64,(x,w,h)=>{fill(x,w,h,'#2e2d30');for(let r=0;r<8;r++)for(let c=0;c<9;c++){const v=rnd()*26|0;x.fillStyle=`rgb(${58+v},${57+v},${62+v})`;x.fillRect(c*8+(r%2)*4-4,r*8+1,7,6);}grain(x,w,h,500,.12);},{s:2.4});
mk('barwin',128,64,(x,w,h)=>{fill(x,w,h,'#20130c');const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffcf7a');g.addColorStop(.6,'#e9963e');g.addColorStop(1,'#8a4a1e');x.fillStyle=g;x.fillRect(4,4,120,56);
  x.fillStyle='rgba(255,240,190,.5)';for(let i=0;i<6;i++){x.beginPath();x.arc(14+i*20,10,3,0,7);x.fill();}x.fillStyle='rgba(90,40,14,.6)';for(let i=0;i<22;i++)x.fillRect(8+i*5,18,3,5+(i%3)*2);
  x.fillStyle='rgba(30,14,8,.82)';for(let i=0;i<11;i++){const px=8+i*11+rnd()*5,py=30+rnd()*10,r=3.5+rnd()*1.5;x.beginPath();x.arc(px,py,r,0,7);x.fill();x.fillRect(px-r-2.5,py+r-1,r*2+5,34);}
  x.fillStyle='#20130c';x.fillRect(0,0,w,4);x.fillRect(0,60,w,4);x.fillRect(0,0,4,h);x.fillRect(124,0,4,h);x.fillRect(41,0,3,h);x.fillRect(84,0,3,h);x.fillRect(0,16,w,2);},{clamp:1});
mk('boutique',192,64,(x,w,h)=>{fill(x,w,h,'#0b0c10');for(let k=0;k<3;k++){x.save();x.translate(k*64,0);x.fillStyle='#14161d';x.fillRect(3,3,58,58);const g=x.createRadialGradient(32,40,2,32,40,30);g.addColorStop(0,'rgba(255,214,150,.34)');g.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g;x.fillRect(3,3,58,58);
    x.fillStyle='#2b2620';x.fillRect(3,50,58,11);if(k===0){[[18,'#6a5a48'],[46,'#4a4f5a']].forEach(m=>{x.fillStyle=m[1];x.beginPath();x.arc(m[0],18,4,0,7);x.fill();x.beginPath();x.moveTo(m[0]-8,50);x.lineTo(m[0]-5,24);x.lineTo(m[0]+5,24);x.lineTo(m[0]+8,50);x.fill();});}
    else if(k===1){[[12,10,'#7a6a52'],[26,16,'#5a6470'],[40,8,'#806850'],[52,13,'#6a5a6a']].forEach(v=>{x.fillStyle=v[2];x.beginPath();x.ellipse(v[0],50-v[1]/2,4,v[1]/2,0,0,7);x.fill();x.fillRect(v[0]-1.5,50-v[1]-4,3,5);});}
    else{x.fillStyle='#3a3026';x.fillRect(8,36,48,2);x.fillRect(8,22,48,2);[[12,30],[22,31],[34,29],[46,31],[16,16],[30,17],[44,15]].forEach(q=>{x.fillStyle='#c9a650';x.fillRect(q[0],q[1],5,5);x.fillStyle='rgba(255,240,200,.7)';x.fillRect(q[0]+1,q[1]+1,2,2);});}
    x.fillStyle='rgba(150,170,220,.08)';x.beginPath();x.moveTo(8,3);x.lineTo(22,3);x.lineTo(6,61);x.lineTo(3,61);x.lineTo(3,30);x.fill();x.fillStyle='#e6e1d2';x.fillRect(26,54,12,5);x.fillStyle='#8a2a22';x.fillRect(28,56,8,1);
    x.fillStyle='#0b0c10';x.fillRect(0,0,3,h);x.fillRect(61,0,3,h);x.fillRect(0,0,64,3);x.fillRect(0,61,64,3);x.restore();}},{clamp:1});
mk('lattice',32,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#6a5236';x.lineWidth=2.4;for(let i=-32;i<64;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i+32,32);x.stroke();x.beginPath();x.moveTo(i+32,0);x.lineTo(i,32);x.stroke();}x.fillStyle='#4a3824';x.fillRect(0,0,w,2);x.fillRect(0,30,w,2);},{s:1});
mk('passer',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let k=0;k<2;k++){const cx=16+k*32;const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(190,200,235,.85)');g.addColorStop(.75,'rgba(150,165,215,.5)');g.addColorStop(1,'rgba(140,155,210,0)');x.fillStyle=g;
    x.beginPath();x.arc(cx,8,4.5,0,7);x.fill();x.beginPath();if(k===0){x.moveTo(cx-7,15);x.lineTo(cx+7,15);x.lineTo(cx+8,44);x.lineTo(cx+5,64);x.lineTo(cx+1,64);x.lineTo(cx,46);x.lineTo(cx-1,64);x.lineTo(cx-5,64);x.lineTo(cx-8,44);}else{x.moveTo(cx-6,15);x.lineTo(cx+6,15);x.lineTo(cx+10,50);x.lineTo(cx+4,50);x.lineTo(cx+3,64);x.lineTo(cx-3,64);x.lineTo(cx-4,50);x.lineTo(cx-10,50);}x.fill();}},{clamp:1});
const SG4=i=>{const cx=i%2,cy=i>>1;return[(cx*256+1)/512,(cy*48+1)/1024,(cx*256+255)/512,(cy*48+47)/1024];};
mk('signs4',512,1024,(x,w,h)=>{fill(x,w,h,'#000');const sign=(i,text,bg,fg,ff,fs)=>{x.save();x.translate((i%2)*256,(i>>1)*48);x.beginPath();x.rect(0,0,256,48);x.clip();x.fillStyle=bg;x.fillRect(0,0,256,48);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=fs||26;x.font=`bold ${s}px ${ff||'Georgia, serif'}`;const m=x.measureText(text).width;if(m>236){s=s*236/m;x.font=`bold ${s}px ${ff||'Georgia, serif'}`;}x.fillText(text,128,25);x.restore();};
  [['THE SALT HORSE','#1c3a2a','#e6c877'],["FIDDLER'S REST",'#3a1414','#e9dcc0'],['THE HARBOUR LAMP','#101a2e','#f0c060'],['THE GREY HERON','#2a2c30','#d8dde2'],["MOLLY DUNN'S",'#0f2c1c','#f2e6c0'],['THE TIN WHISTLE','#40200c','#f0d090'],
   ['MAISON ALDER','#0c0c0e','#d8c9a0'],['SALT & LINEN','#e8e4da','#2a2a2c'],['TIDEWATER OYSTER ROOM','#12222c','#e8dcc0'],['NORTHLIGHT GOLDSMITHS','#0c0c0e','#c9a650'],['PERIWINKLE PAPER CO.','#2c3050','#e6e6f0'],
   ['THE COPPER FIG','#3a1c10','#e0a060'],['BRINE & BARLEY','#1a2418','#e6dcb8'],['ATELIER WREN','#e8e4da','#3a3030'],['FERN & FLINT','#16261c','#d8e0c8'],['CAFE MARGUERITE','#f0e8d8','#7a3040'],['THE GILDED ROPE','#0c0c0e','#c9a650'],
   ['TIDE POOL BOOKS','#20303a','#e6e0c8'],['ODD & ENDS ANTIQUES','#3a2c18','#e6d6a8'],["WREN'S NEST TEA",'#2a3a2c','#f0e8d0'],['THE ROPEWALK MARKET','#1a1a1c','#d8c9a0'],['THE LAST GAMESTORE','#2a2418','#c9b98a'],['EVERYTHING MUST GO','#d8cfb4','#8a2a20'],['LITTLE DOVER KITCHEN','#3a2418','#f0dcb0'],['SMOKE & CEDAR','#141a16','#e0a050'],['NOODLE WHARF','#a02820','#f4ead0'],['THE GANNET GRILL','#10243a','#e8e0c8']].forEach((q,i)=>sign(i,q[0],q[1],q[2]));},{clamp:1});
const TOWNG=x=>x<0?-.07*x:0,townOK=(x,z)=>x>-78&&x<70.6&&Math.abs(z)<(x<0?44:33),BARS=[];
useWorld('town');setZ('town');
{const UP={n:[0,1,0]},SL=(x0,x1,z0,z1,tex,o)=>{const O=Object.assign({},UP,o||{}),lf=O.layer==='d'?.012:0,na=Math.max(1,Math.ceil((x1-x0)/6)),nb=Math.max(1,Math.ceil((z1-z0)/6));for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const a0=x0+(x1-x0)*i/na,a1=x0+(x1-x0)*(i+1)/na,b0=z0+(z1-z0)*j/nb,b1=z0+(z1-z0)*(j+1)/nb;poly([[a0,TOWNG(a0)+lf,b0],[a1,TOWNG(a1)+lf,b0],[a1,TOWNG(a1)+lf,b1],[a0,TOWNG(a0)+lf,b1]],tex,O);}},SW={layer:'d',tint:[1.05,1.05,1.05]};
 SL(-84,0,-62,62,'asph');face(1,1,0,0,74,-48,48,'cobble',{cell:6});cols.push([-90,-1,-70,80,0,70]);
 [[-80,-54.6],[-45.4,-19.6],[-10.4,0]].forEach(q=>[[-5.5,-3.5],[3.5,5.5]].forEach(z=>SL(q[0],q[1],z[0],z[1],'concrete',SW)));
 [-50,-15].forEach(cx=>[[cx-4.6,cx-3],[cx+3,cx+4.6]].forEach(xx=>[[-46,-5.5],[5.5,46]].forEach(z=>SL(xx[0],xx[1],z[0],z[1],'concrete',SW))));
 for(let x=-78;x<-2;x+=6)SL(x,x+2.4,-.08,.08,'white',{layer:'d',tint:[.8,.68,.2]});
 SL(62,72,-33,33,'wood',{layer:'d',tint:[.55,.5,.44]});
 // the blocks: brick, three and four storeys, the ground floors all bars
 const BH=[12.5,14,11.5,13,12,14.5,11,13.5,12.5,11.5],PUB=[0,1,2,3,4,5];let bi=0,pi=0;
 const building=(x0,x1,sd)=>{const z0=sd>0?5.5:-40,z1=sd>0?40:-5.5,fz=sd>0?5.5:-5.5,top=TOWNG(x0)+BH[bi%10],tn=[[.95,.9,.88],[.8,.8,.86],[1,.92,.84],[.86,.84,.8]][bi%4],bar=bi%3!==2;bi++;
   box(x0,TOWNG(x1)-1.5,z0,x1,top,z1,'townbrick',{tint:tn});
   const n=Math.max(2,Math.round((x1-x0)/4.3)),w=(x1-x0)/n,f0=fz-sd*.12;
   for(let k=0;k<n;k++){const xa=x0+k*w,xb=xa+w,yb=TOWNG((xa+xb)/2);box(xa,TOWNG(xb)-.6,Math.min(fz,f0),xb,yb+3.7,Math.max(fz,f0),'wooddark',{nc:1,tint:bar?[.5,.36,.3]:[.3,.32,.36]});
     if(k===n-1)face(2,-sd,f0,xa+w/2-.5,xa+w/2+.5,yb+.05,yb+2.15,'fdoor',{layer:'d',fit:true,tint:[.6,.55,.5],cell:99});
     else if(bar){face(2,-sd,f0,xa+.3,xb-.3,yb+.75,yb+2.75,'barwin',{layer:'d',fit:k%2?[1,0,0,1]:true,e:1,cell:99});BARS.push([(xa+xb)/2,fz-sd*.5]);if(k%2===0)light((xa+xb)/2,yb+1.7,fz-sd*1.6,[.95,.6,.28],6.5);}
     else face(2,-sd,f0,xa+.3,xb-.3,yb+.75,yb+2.75,'boutique',{layer:'d',fit:[(k%3)/3,0,(k%3+1)/3,1],tint:[.7,.7,.8],cell:99});}
   if(bar){const xm=(x0+x1)/2,ys=TOWNG(xm)+2.95;face(2,-sd,f0,xm-2.4,xm+2.4,ys,ys+.62,'signs4',{layer:'d',fit:SG4(PUB[pi%6]),e:.75,cell:99});pi++;}
   for(let i=0;i<3;i++){const kx=Math.ceil(x0/4)+1+((bi*3+i*2)%Math.max(1,Math.floor((x1-x0)/4)-1)),ky=Math.ceil((TOWNG(x0)+5)/4)+(i%2);if(kx*4+2.8>x1||ky*4+3>top)continue;face(2,-sd,fz,kx*4+1.25,kx*4+2.75,ky*4+1.05,ky*4+2.95,'white',{layer:'d',e:1,tint:[[1,.8,.45],[.6,.7,1],[1,.86,.6]][i],cell:99});}};
 [[-80,-67.3],[-67.3,-54.6],[-45.4,-32.5],[-32.5,-19.6],[-10.4,0]].forEach(q=>{building(q[0],q[1],-1);building(q[0],q[1],1);});
 box(-90,-2,-62,-80,20,62,'townbrick',{tint:[.7,.7,.76]});[-50,-15].forEach(cx=>[-1,1].forEach(s=>box(cx-5,-2,s>0?46:-54,cx+5,TOWNG(cx)+13,s>0?54:-46,'townbrick',{tint:[.7,.7,.76]})));
 [-1,1].forEach(s=>box(0,-2,s>0?34:-48,74,12,s>0?48:-34,'cabinstone',{tint:[.6,.6,.66]}));
 // lamps
 for(let x=-74;x<8;x+=14){const sd=((x+74)/14|0)%2?1:-1,z=sd*5.1,y=TOWNG(x);if(Math.abs(x+50)<5||Math.abs(x+15)<5)continue;box(x-.07,y,z-.07,x+.07,y+3.6,z+.07,'metal',{tint:[.3,.3,.32]});box(x-.2,y+3.6,z-.2,x+.2,y+4,z+.2,'white',{nc:1,e:1.7,tint:[1,.82,.5]});light(x,y+3.4,z-sd*.8,[.8,.62,.36],9);}
 [[-62,2.4,[.3,.32,.36]],[-30,-2.4,[.4,.1,.1]],[-6,2.4,[.1,.14,.24]]].forEach(c=>{const y=TOWNG(c[0]+2)+.02,x=c[0],z=c[1];box(x,y+.28,z-.9,x+4.2,y+.95,z+.9,'white',{tint:c[2]});box(x+.9,y+.95,z-.8,x+3.1,y+1.5,z+.8,'white',{nc:1,tint:[.05,.06,.08]});[[.5,-.92],[.5,.72],[3.1,-.92],[3.1,.72]].forEach(w=>box(x+w[0],y,z+w[1],x+w[0]+.62,y+.62,z+w[1]+.2,'white',{nc:1,tint:[.03,.03,.03]}));});
 // the harbour, and the far side
 face(1,1,-1.3,72,420,-320,320,'water',{e:1,tint:[.1,.13,.2],cell:99});box(71.6,-2,-33,72,0,33,'cabinstone',{nc:1});for(let z=-32;z<33;z+=4)box(71.5,0,z-.06,71.62,1,z+.06,'metal',{nc:1,tint:[.3,.3,.32]});box(71.5,.95,-33,71.62,1.03,33,'metal',{nc:1,tint:[.3,.3,.32]});
 for(let i=0;i<70;i++){const z=-300+i*8.6+((i*37)%7),y=1+((i*13)%9)*.9,c=[[1,.8,.45],[1,.9,.7],[.7,.8,1],[1,.5,.3]][i%4];face(0,-1,400,z,z+1.6,y,y+1.4,'white',{e:1,nofog:1,tint:c,cell:99});}
 for(let i=0;i<70;i+=3){const z=-300+i*8.6;face(1,1,-1.28,180,396,z,z+1.2,'white',{e:.16,nofog:1,layer:'d',tint:[1,.8,.5],cell:99});}
 // ---- the market: two stone warehouses, a glass roof over the lane between them, a passage cut through
 const ST={tint:[.82,.8,.8]},Y1=10;box(40,-.5,-26,62,Y1,-16,'cabinstone',ST);box(12,-.5,8,34,Y1,26,'cabinstone',ST);box(40,-.5,16,62,Y1,26,'cabinstone',ST);[-1,1].forEach(s=>{box(61.5,-.5,s>0?8:-16,62,Y1,s>0?16:-8,'cabinstone',ST);box(40,Y1,s>0?8:-16,62,Y1+.3,s>0?16:-8,'cabinstone',Object.assign({nc:1},ST));});box(12,-.5,-26,18.3,Y1,-8,'cabinstone',ST);box(18.3,-.5,-26,22,Y1,-24.5,'cabinstone',ST);box(18.3,-.5,-20.5,22,Y1,-8,'cabinstone',ST);box(18.3,Y1,-24.5,22,Y1+.3,-20.5,'cabinstone',ST);box(22,-.5,-26,34,Y1,-24.5,'cabinstone',ST);box(22,-.5,-20.5,34,Y1,-8,'cabinstone',ST);box(22,4.9,-24.5,34,Y1,-20.5,'cabinstone',ST);
 [-1,1].forEach(s=>box(34,4.5,s>0?8:-26,40,Y1,s>0?26:-8,'cabinstone',Object.assign({nc:1},ST)));
 setZ('market');wall(0,12,12.5,-8,8,0,Y1,'cabinstone',[{a0:-5,a1:5,y0:0,y1:7}],ST);wall(0,61.5,62,-8,8,0,Y1,'cabinstone',[{a0:-5,a1:5,y0:0,y1:7}],ST);
 setZ('town');face(0,-1,12,-2.6,2.6,7.6,8.3,'signs4',{layer:'d',fit:SG4(20),e:.7,cell:99});light(8,5,0,[.7,.56,.36],9);
 setZ('market');face(1,1,.012,12.5,61.5,-8,8,'wood',{layer:'d',tint:[.62,.54,.44],cell:5});[-1,1].forEach(s=>{face(1,1,.012,34,40,s>0?8:-26,s>0?26:-8,'wood',{layer:'d',tint:[.62,.54,.44],cell:5});face(1,1,.012,40,61.5,s>0?8:-16,s>0?16:-8,'wood',{layer:'d',tint:[.56,.48,.4],cell:5});for(let x=42.5;x<61;x+=4.5)box(x-.1,Y1-.35,s>0?8:-16,x+.1,Y1,s>0?16:-8,'wooddark',{nc:1});});
 [-1,1].forEach(s=>poly([[12,Y1,s*8],[62,Y1,s*8],[62,12.6,0],[12,12.6,0]],'glass',{layer:'a',e:1,tint:[.5,.6,.9],uvs:[[0,0],[10,0],[10,2],[0,2]]}));
 for(let x=13;x<62;x+=4.9){[-1,1].forEach(s=>rod([x,Y1,s*8],[x,12.6,0],.07,'metal',{tint:[.25,.25,.28]}));rod([x,Y1,-8],[x,Y1,8],.05,'metal',{tint:[.25,.25,.28]});}rod([12.5,12.6,0],[61.5,12.6,0],.07,'metal',{tint:[.25,.25,.28]});
 for(let x=13;x<61.5;x+=.9)[-3.2,3.2].forEach((z,j)=>{const sag=.5*Math.sin(((x-13)%4.9)/4.9*3.14159);box(x,7.4-sag,z,x+.09,7.49-sag,z+.09,'white',{nc:1,e:1.8,tint:[[1,.85,.5],[1,.7,.4],[1,.9,.7]][((x*10|0)+j)%3]});});
 for(let x=16;x<61;x+=7.5){light(x,6.2,-2.5,[.8,.6,.34],8.5);light(x+3.7,6.2,2.5,[.8,.6,.34],8.5);}[-17,17].forEach(z=>light(37,3.4,z,[.6,.46,.3],7));
 const front=(ax,c,dir,a0,a1,y,tex,fit,sg,lit)=>{const c1=c+dir*.12;if(ax===2)box(a0,y,Math.min(c,c1),a1,y+3.5,Math.max(c,c1),'wooddark',{nc:1,tint:lit?[.5,.38,.3]:[.24,.25,.28]});else box(Math.min(c,c1),y,a0,Math.max(c,c1),y+3.5,a1,'wooddark',{nc:1,tint:[.24,.25,.28]});
   face(ax,dir,c1,a0+.3,a1-.3,y+.5,y+2.75,tex,{layer:'d',fit,e:lit?1:.55,cell:99});if(sg!=null){const m=(a0+a1)/2,hw=Math.min(2.3,(a1-a0)/2-.3);face(ax,dir,c1,m-hw,m+hw,y+2.86,y+3.4,'signs4',{layer:'d',fit:SG4(sg),e:.7,cell:99});}
   if(lit&&ax===2){BARS.push([(a0+a1)/2,c+dir*.5]);light((a0+a1)/2,1.8,c+dir*1.6,[.95,.62,.3],6.5);}},B3=k=>[(k%3)/3,0,(k%3+1)/3,1];
 front(2,-8,1,20.5,26.5,0,'boutique',B3(0),6);front(2,-8,1,27,33.5,0,'boutique',B3(1),7);front(2,-16,1,41,47.5,0,'barwin',true,8,1);front(2,-16,1,48,54.5,0,'barwin',[1,0,0,1],23,1);front(2,-16,1,55,61.3,0,'barwin',true,24,1);
 front(2,8,-1,13.5,20.5,0,'barwin',true,11,1);front(2,8,-1,21.5,27.5,0,'barwin',[1,0,0,1],12,1);front(2,8,-1,28,33.5,0,'boutique',B3(0),13);front(2,16,-1,41,47.5,0,'barwin',[1,0,0,1],25,1);front(2,16,-1,48,54.5,0,'boutique',B3(1),15);front(2,16,-1,55,61.3,0,'barwin',true,26,1);
 front(0,40,-1,-24.5,-18.5,0,'boutique',B3(0),null);front(0,34,1,11,16.5,0,'boutique',B3(1),null);front(0,40,-1,18,24,0,'boutique',B3(2),null);
 // a stair up to a gallery of smaller shops
 for(let i=0;i<20;i++)box(14+.3*i,0,-8,14.3+.3*i,.2*(i+1),-6.4,'wood',{tint:[.6,.52,.42]});box(20,3.8,-8,33.8,4,-5.5,'wood',{tint:[.6,.52,.42]});[20.2,26.9,33.6].forEach(x=>box(x-.1,0,-5.7,x+.1,3.8,-5.5,'wooddark'));
 box(20,4.9,-5.56,33.8,4.98,-5.5,'wooddark',{nc:1});for(let x=20;x<33.9;x+=.6)box(x,4,-5.55,x+.05,4.9,-5.51,'wooddark',{nc:1});box(14,4.6,-6.46,20,4.68,-6.4,'wooddark',{nc:1});
 front(2,-8,1,20.3,24.5,4,'boutique',B3(2),17);front(2,-8,1,24.8,29,4,'boutique',B3(1),18);front(2,-8,1,29.3,33.6,4,'boutique',B3(0),19);light(27,6,-6.4,[.6,.48,.32],6);
 box(31.6,4,-6.6,33.4,4.42,-5.8,'couch',{tint:[.7,.5,.5]});box(31.6,4.42,-6.6,31.8,4.9,-5.8,'couch',{nc:1,tint:[.7,.5,.5]});box(30.6,4,-6.4,31.2,4.5,-5.9,'wood');
 // the fountain where the lanes cross; benches and planters in the corners
 {const fx=37,fz=0;ringWall(fx,fz,1.5,0,1.5,.6,10,'cabinstone',{us:2});ringWall(fx,fz,1.25,.6,1.5,.6,10,'cabinstone',{us:2});face(1,1,.5,fx-1.3,fx+1.3,fz-1.3,fz+1.3,'water',{e:1,tint:[.2,.3,.4],cell:99});rod([fx,0,fz],[fx,1.5,fz],.14,'cabinstone');ringWall(fx,fz,.14,1.5,.5,1.62,8,'cabinstone',{us:1});cols.push([fx-1.4,0,fz-1.4,fx+1.4,.7,fz+1.4]);light(fx,1.4,fz,[.3,.4,.55],5);}
 [[16,5.6,1],[30,5.6,1],[45,-5.6,-1],[58,-5.6,-1],[44,5.6,1],[57,5.6,1]].forEach(q=>{box(q[0],0,q[1]-.25,q[0]+1.8,.45,q[1]+.25,'wood',{tint:[.6,.5,.4]});box(q[0]+2.2,0,q[1]-.35,q[0]+2.9,.6,q[1]+.35,'cabinstone');face(2,1,q[1],q[0]+2.1,q[0]+3,.6,1.7,'fern',{fit:true,cell:99});face(0,1,q[0]+2.55,q[1]-.45,q[1]+.45,.6,1.7,'fern',{fit:true,cell:99});});
 [[34.6,-13],[39.4,14],[34.6,20],[39.4,-21]].forEach(q=>{box(q[0]-.25,0,q[1],q[0]+.25,.45,q[1]+1.6,'wood',{tint:[.6,.5,.4]});});
 [[18.5,3],[23,3.6],[25.5,2.6]].forEach(q=>{box(q[0]-.35,.68,q[1]-.35,q[0]+.35,.74,q[1]+.35,'wood',{nc:1});box(q[0]-.05,0,q[1]-.05,q[0]+.05,.68,q[1]+.05,'metal',{tint:[.2,.2,.2]});[-.6,.6].forEach(d=>box(q[0]+d-.18,0,q[1]-.18,q[0]+d+.18,.45,q[1]+.18,'wood',{nc:1,tint:[.5,.42,.34]}));});
 setZ('town');
}
// the dining hall at the harbour end of the market: each restaurant's seating fenced off with lattice
useWorld('town');setZ('market');
{const Y1=10,LT={tint:[.9,.8,.66]},seat=(x,z,up)=>{box(x-.38,.7,z-.38,x+.38,.75,z+.38,'wood',{nc:1,tint:[.7,.6,.48]});box(x-.05,0,z-.05,x+.05,.7,z+.05,'metal',{nc:1,tint:[.2,.2,.2]});cols.push([x-.38,0,z-.38,x+.38,.75,z+.38]);
   [[-.7,0],[.7,0],[0,-.7],[0,.7]].forEach((d,k)=>{if(up){if(k<2)box(x+d[0]*.35-.17,.75,z-.17,x+d[0]*.35+.17,1.2,z+.17,'wood',{nc:1,tint:[.5,.42,.34]});}else{box(x+d[0]-.18,0,z+d[1]-.18,x+d[0]+.18,.45,z+d[1]+.18,'wood',{nc:1,tint:[.5,.42,.34]});box(x+d[0]*1.24-.18+(d[0]?0:0),.45,z+d[1]*1.24-.18,x+d[0]*1.24+.18,.9,z+d[1]*1.24+.18,'wood',{nc:1,tint:[.46,.38,.3]});}});
   if(!up){box(x-.04,.75,z-.04,x+.04,.86,z+.04,'white',{nc:1,tint:[.8,.76,.66]});box(x-.02,.86,z-.02,x+.02,.92,z+.02,'white',{nc:1,e:1.7,tint:[1,.75,.35]});}};
 const fenceX=(x,z0,z1)=>{box(x-.14,0,z0,x+.14,.5,z1,'wooddark',{nc:1,tint:[.6,.5,.42]});face(0,1,x,z0,z1,.5,1.9,'lattice',LT);box(x-.06,1.9,z0,x+.06,1.98,z1,'wooddark',{nc:1});cols.push([x-.14,0,z0,x+.14,1.9,z1]);[z0+.4,(z0+z1)/2,z1-.4].forEach(z=>face(0,1,x+.15,z-.35,z+.35,.5,1.05,'fern',{fit:true,cell:99}));};
 const fenceZ=(z,x0,x1)=>{box(x0,0,z-.14,x1,.5,z+.14,'wooddark',{nc:1,tint:[.6,.5,.42]});face(2,1,z,x0,x1,.5,1.9,'lattice',LT);box(x0,1.9,z-.06,x1,1.98,z+.06,'wooddark',{nc:1});cols.push([x0,0,z-.14,x1,1.9,z+.14]);};
 [[-1,[[41,47.5,0],[48,54.5,0],[55,61.3,0]]],[1,[[41,47.5,0],[48,54.5,1],[55,61.3,0]]]].forEach(sd=>{const s=sd[0],zw=s*16,zf=s*9.2;sd[1].forEach((a,i)=>{const x0=a[0],x1=a[1],xm=(x0+x1)/2;
     if(i===0)fenceX(x0-.4,Math.min(zw,zf)+(s<0?.3:0),Math.max(zw,zf)-(s>0?.3:0));fenceX(x1+.25,Math.min(zw,zf)+(s<0?.3:0),Math.max(zw,zf)-(s>0?.3:0));
     fenceZ(zf,x0-.4,xm-.75);fenceZ(zf,xm+.75,x1+.25);[xm-.75,xm+.75].forEach(x=>box(x-.09,0,zf-.09,x+.09,2.3,zf+.09,'wooddark',{nc:1}));box(xm-.84,2.2,zf-.07,xm+.84,2.32,zf+.07,'wooddark',{nc:1});
     [[x0+1.3,zw-s*2.6],[x1-1.3,zw-s*2.6],[x0+1.3,zw-s*5],[x1-1.3,zw-s*5]].forEach(q=>seat(q[0],q[1],a[2]));
     light(xm,2.6,zw-s*3.6,a[2]?[.16,.16,.2]:[.75,.56,.3],6);if(!a[2]){box(xm-.12,2.7,zw-s*3.72,xm+.12,2.95,zw-s*3.48,'white',{nc:1,e:1.3,tint:[1,.8,.45]});box(xm-.01,2.95,zw-s*3.61,xm+.01,Y1-.35,zw-s*3.59,'white',{nc:1,tint:[.1,.1,.1]});}
     box(xm+1.1,0,zf-s*.9-.2,xm+1.5,1.1,zf-s*.9+.2,'wooddark',{tint:[.5,.42,.36]});});});
}
// in the side passage: a narrow shop up a few steps, left as it was. THE LAST GAMESTORE
useWorld('town');setZ('town');
{const X0=22,X1=34,Z0=-24.5,Z1=-20.5,F=.8,C=4.9,DW={tint:[.62,.52,.4]},NW=Object.assign({nc:1},DW),PN={nc:1,tint:[.8,.7,.56]};
 box(X0,-.5,Z0,X1,F,Z1,{s:'cabinstone',t:'wood'},DW);
 // wooden lining: walls, ceiling, a few beams
 box(X0,F,Z0,X1-.2,C,Z0+.1,'woodpanel',PN);box(X0,F,Z1-.1,X1-.2,C,Z1,'woodpanel',PN);wall(0,X0-.2,X0,Z0,Z1,F,C,'woodpanel',[{a0:-23,a1:-22.1,y0:F,y1:F+2.05}],{tint:[.8,.7,.56]});box(X0+.1,C-.1,Z0+.1,X1-.2,C,Z1-.1,'wood',{nc:1,tint:[.5,.42,.32]});
 for(let x=X0+2;x<X1-1;x+=2.5)box(x-.08,C-.28,Z0+.1,x+.08,C-.1,Z1-.1,'wooddark',{nc:1});
 // front: the door on the left as you face it, the big window on the right, the name over both
 wall(0,X1-.2,X1,Z0,Z1,F,C,'wooddark',[{a0:-24.2,a1:-23.3,y0:F,y1:2.95},{a0:-22.8,a1:-20.8,y0:1.35,y1:3.35}],{tint:[.5,.42,.36]});
 face(0,1,X1-.1,-22.8,-20.8,1.35,3.35,'glass',{layer:'a',e:1,tint:[.7,.66,.5]});box(X1-.16,2.33,-22.8,X1-.04,2.39,-20.8,'wooddark',{nc:1});box(X1-.16,1.35,-21.83,X1-.04,3.35,-21.77,'wooddark',{nc:1});
 face(0,1,X1,-24.3,-20.7,3.5,4.06,'signs4',{layer:'d',fit:SG4(21),e:.5,cell:99});
 for(let i=0;i<3;i++)box(X1+.3*i,0,-24.35,X1+.3*(i+1),F-.2*(i+1),-23.15,'concrete',{tint:[1.1,1.05,1]});
 box(X1-1.15,F,Z0+.12,X1-.25,2.9,Z0+.18,'fdoor',{fit:true,nc:1,tint:[.5,.46,.42]});
 [[32,-22.5],[28,-22.5],[24.2,-22.5]].forEach((q,i)=>{light(q[0],C-.9,q[1],i?[.75,.62,.4]:[1,.82,.5],6.5);box(q[0]-.02,C-.6,q[1]-.02,q[0]+.02,C-.1,q[1]+.02,'white',{nc:1,tint:[.2,.2,.2]});box(q[0]-.08,C-.74,q[1]-.08,q[0]+.08,C-.6,q[1]+.08,'white',{nc:1,e:i?.8:1.1,tint:[1,.85,.55]});});light(35.3,2.3,-23.8,[.6,.48,.3],4.5);
 // shelving: a run of it against a wall (side +1 faces +z, -1 faces -z), or free-standing
 const unit=(xa,xb,z0,z1,h,n)=>{for(let k=0;k<=n;k++){const y=F+.12+(h-.16)*k/n;box(xa,y,z0,xb,y+.04,z1,'wood',NW);}for(let x=xa;x<xb-.01;x+=Math.min(1.4,xb-xa-.05)){box(x,F,z0,x+.05,F+h,z1,'wood',NW);}box(xb-.05,F,z0,xb,F+h,z1,'wood',NW);cols.push([xa,F,z0,xb,F+h,z1]);};
 unit(X0+.3,X1-1.5,Z0+.1,Z0+.42,3.2,5);unit(X0+.3,31.6,Z1-.42,Z1-.1,3.2,5);
 unit(24.4,27,-22.76,-22.24,1.6,3);unit(27.9,30.5,-22.76,-22.24,1.6,3);
 // the nook by the window: a low sill to stand things on, shelves on three sides
 box(31.9,F,-22.7,32,F+2.1,Z1-.1,'wood',NW);cols.push([31.9,F,-22.7,32,F+2.1,Z1-.1]);for(let k=1;k<=4;k++)box(32,F+.02+.5*k,-22.7,32.3,F+.06+.5*k,Z1-.1,'wood',NW);
 for(let k=1;k<=4;k++)box(32.3,F+.02+.5*k,Z1-.42,X1-.2,F+.06+.5*k,Z1-.1,'wood',NW);box(32.6,F,-22.75,X1-.2,F+.5,-21,'wood',DW);
 box(33.1,F+.5,-22.4,33.5,F+.78,-21.9,'white',{nc:1,tint:[.3,.42,.5]});box(32.8,F+.5,-21.6,33,F+.8,-21.38,'white',{nc:1,tint:[.7,.16,.14]});box(32.34,F+1.08,Z1-.38,32.44,F+1.38,Z1-.14,'white',{nc:1,tint:[.16,.3,.7]});
 // what is left on the shelves: a few cases, a couple of kits, jars of paint gone hard
 const GC=[[.7,.16,.14],[.16,.3,.7],[.8,.66,.14],[.16,.5,.26],[.5,.2,.6],[.08,.08,.1]],sy=k=>F+.16+3.04*k/5;
 [[23.2,1,0],[23.32,1,3],[25.6,2,1],[27.9,1,4],[28.02,1,2],[28.14,1,5],[30.6,3,0],[31.4,0,2]].forEach(q=>box(q[0],sy(q[1]),Z0+.16,q[0]+.1,sy(q[1])+.3,Z0+.38,'white',{nc:1,tint:GC[q[2]]}));
 [[24.6,2,4],[26.9,1,1],[29.3,3,3],[29.42,3,0]].forEach(q=>box(q[0],sy(q[1]),Z1-.38,q[0]+.1,sy(q[1])+.3,Z1-.16,'white',{nc:1,tint:GC[q[2]]}));
 box(24.4,sy(0),Z0+.15,25,sy(0)+.22,Z0+.4,'white',{nc:1,tint:[.3,.42,.5]});box(29.2,sy(2),Z0+.15,29.9,sy(2)+.2,Z0+.4,'white',{nc:1,tint:[.5,.4,.26]});box(26,sy(4),Z0+.14,26.6,sy(4)+.24,Z0+.4,'cardboard',{nc:1});box(27.6,sy(0),Z1-.4,28.2,sy(0)+.2,Z1-.15,'white',{nc:1,tint:[.6,.56,.44]});
 [0,.14,.28,.5].forEach((d,i)=>box(25.4+d,sy(3),Z1-.34,25.48+d,sy(3)+.11,Z1-.26,'white',{nc:1,tint:[[.6,.2,.2],[.2,.3,.6],[.7,.7,.66],[.2,.5,.3]][i]}));
 // the counter at the back, an old till, a set that is switched off
 box(23.3,F,-24.3,23.95,F+.95,-22.9,'wooddark',{tint:[.5,.46,.4]});box(23.3,F+.95,-24.3,23.95,F+1,-22.9,'white',{nc:1,tint:[.16,.18,.2]});box(23.4,F+1,-23.4,23.82,F+1.3,-23,'metal',{nc:1,tint:[.4,.4,.42]});
 box(23.36,F+1,-24.2,23.9,F+1.46,-23.6,'crt',{nc:1,tint:[.4,.4,.4]});face(0,1,23.904,-24.14,-23.66,F+1.06,F+1.4,'white',{layer:'d',tint:[.03,.04,.05],cell:99});
 box(X0,F+3.45,-23.2,X0+.06,F+3.9,-21.8,'white',{nc:1,tint:[.5,.46,.38]});face(0,1,X0+.06,-23.15,-21.85,F+3.5,F+3.86,'signs4',{layer:'d',fit:SG4(22),tint:[.8,.76,.66],cell:99});
 
 poly([[X0+.02,C-.12,Z0+.12],[X0+1.2,C-.12,Z0+.12],[X0+.02,C-1.2,Z0+.12]],'web',{e:.45,tint:[.9,.9,1],uvs:[[0,0],[.92,0],[0,.92]]});poly([[X1-.22,C-.12,Z1-.12],[X1-1.2,C-.12,Z1-.12],[X1-.22,C-1.1,Z1-.12]],'web',{e:.45,tint:[.9,.9,1],uvs:[[0,0],[.92,0],[0,.92]]});
}
// behind the shop: a back room, and above it three very small flats stacked one on another, joined by ladders
mk('tapestry',64,64,(x,w,h)=>{fill(x,w,h,'#5a1c3a');const C=['#e8a020','#28a0a0','#e04a2a','#f0e0a0','#7a3ac0'];for(let r=30;r>2;r-=4){x.strokeStyle=C[(r/4|0)%5];x.lineWidth=2;x.beginPath();for(let k=0;k<=16;k++){const a=k/16*6.28318,q=r+(k%2?2.5:-1.5);x.lineTo(32+Math.cos(a)*q,32+Math.sin(a)*q);}x.closePath();x.stroke();}x.fillStyle='#f0e0a0';x.beginPath();x.arc(32,32,3,0,7);x.fill();x.strokeStyle='#e8a020';x.strokeRect(1.5,1.5,61,61);},{clamp:1});
const LADT=[];
useWorld('town');setZ('town');
{const X0=18.3,X1=21.8,Z0=-24.5,Z1=-20.5,F=.8,FL=[3.3,5.6,7.9],TOP=10,HA=[18.5,-24.5,19.9,-23.1],HB=[20.4,-21.9,21.8,-20.5],WD={tint:[.6,.52,.42]};
 box(X0,-.5,Z0,22,F,Z1,{s:'cabinstone',t:'wood'},WD);
 // floors with a hatch each; linings in a different colour on every level
 FL.forEach((y,i)=>{const H=i===1?HB:HA;plane(1,y,X0,22,Z0,Z1,'wood',WD,[H]);plane(-1,y-.2,X0,22,Z0,Z1,'plaster',{tint:[.8,.76,.7]},[H]);slabCol(y-.2,y,X0,22,Z0,Z1,H);});
 [[F,3.1,[.9,.86,.8]],[3.3,5.4,[1.25,.95,.5]],[5.6,7.7,[.85,.7,1.15]],[7.9,TOP,[.7,1.05,.75]]].forEach((q,i)=>{const o={nc:1,tint:q[2]};box(X0,q[0],Z0,X0+.08,q[1],Z1,'plaster',o);box(X0+.08,q[0],Z0,22,q[1],Z0+.08,'plaster',o);box(X0+.08,q[0],Z1-.08,22,q[1],Z1,'plaster',o);if(i)box(21.9,i===1?4.9:q[0],Z0+.08,21.98,q[1],Z1-.08,'plaster',o);});
 face(1,-1,TOP,X0,22,Z0,Z1,'plaster',{tint:[.7,1,.75]});
 // the ladders
 [[HA,F,FL[0],1],[HB,FL[0],FL[1],-1],[HA,FL[1],FL[2],1]].forEach(q=>{const H=q[0],x=q[3]>0?H[2]-.04:H[0]+.04,z0=H[1]+.4,z1=H[3]-.4;LADDER3(x,q[3]>0?-1:1,z0,z1,q[1],q[2]+1.1,'wood',{tint:[.62,.5,.36]});LADT.push([H[0],H[1],H[2],H[3],q[1]-.02,q[2]+.25]);});
 // back room: stock that never sold, a bare bulb
 light(20.2,2.6,-22.4,[.9,.75,.5],5.5);box(20.18,2.75,-22.42,20.22,3.1,-22.38,'white',{nc:1,tint:[.2,.2,.2]});box(20.12,2.63,-22.48,20.28,2.76,-22.32,'white',{nc:1,e:1.1,tint:[1,.85,.55]});
 box(20.4,F,-24.4,21.6,F+.5,-23.6,'cardboard');box(20.5,F+.5,-24.35,21.2,F+.95,-23.7,'cardboard',{nc:1,tint:[.85,.8,.75]});box(18.5,F,-21.4,19.3,F+.45,-20.7,'cardboard',{tint:[.8,.76,.7]});box(19.5,F,-21.3,20.5,F+1.5,-20.62,'wood',{tint:[.6,.52,.42]});
 // flat one: orange. a mattress, a tapestry, a lamp left on
 {const y=FL[0];light(20,y+1.5,-22.5,[1.5,.85,.35],6.5);box(18.5,y,-22.6,20.3,y+.22,-20.7,'white',{tint:[.8,.76,.66]});box(18.52,y+.22,-22.5,20.28,y+.3,-20.72,'quilt',{nc:1});box(18.55,y+.3,-21.1,19.2,y+.42,-20.75,'white',{nc:1,tint:[.9,.86,.8]});
  box(X0+.08,y+.8,-22.5,X0+.12,y+1.9,-21.1,'white',{nc:1,tint:[.3,.1,.2]});face(0,1,X0+.12,-22.45,-21.15,y+.85,y+1.85,'tapestry',{layer:'d',fit:true,cell:99});
  box(21.3,y,-24.3,21.7,y+.5,-23.9,'wood');box(21.42,y+.5,-24.18,21.58,y+.86,-24.02,'white',{nc:1,e:1.4,tint:[1,.5,.15]});face(2,1,-24.2,20.3,21.1,y,y+1.1,'fern',{fit:true,cell:99});
  [[20.6,-23],[21.1,-22.5],[20.5,-22.3]].forEach((q,k)=>box(q[0],y,q[1],q[0]+.45,y+.14,q[1]+.45,'white',{nc:1,tint:[[.7,.3,.2],[.3,.5,.6],[.8,.6,.2]][k]}));}
 // flat two: violet. floor cushions round a low table, records, a string of little lights
 {const y=FL[1];light(19.8,y+1.4,-22.8,[.9,.55,1.5],6.5);box(19.2,y,-23.4,20.2,y+.3,-22.4,'wood',{tint:[.6,.5,.4]});box(19.55,y+.3,-23.05,19.85,y+.42,-22.75,'white',{nc:1,e:1.2,tint:[.7,.4,1]});
  [[18.6,-22.6],[20.5,-23.3],[19.4,-22.1],[20.7,-24.2]].forEach((q,k)=>box(q[0],y,q[1],q[0]+.55,y+.16,q[1]+.55,'white',{nc:1,tint:[[.6,.2,.5],[.2,.4,.6],[.7,.5,.2],[.3,.6,.4]][k]}));
  box(18.5,y,-21.3,19.5,y+.34,-20.7,'cardboard',{tint:[.5,.4,.34]});for(let k=0;k<9;k++)box(18.56+k*.1,y+.34,-21.24,18.6+k*.1,y+.62,-20.76,'white',{nc:1,tint:[[.1,.1,.1],[.6,.2,.2],[.2,.3,.5]][k%3]});
  for(let k=0;k<12;k++)box(X0+.3+k*.28,y+1.85-.12*Math.sin(k/11*3.14159),Z0+.1,X0+.36+k*.28,y+1.91-.12*Math.sin(k/11*3.14159),Z0+.16,'white',{nc:1,e:1.6,tint:[[1,.4,.4],[.4,1,.5],[.5,.6,1],[1,.9,.4]][k%4]});
  box(18.4,y+.7,Z1-.14,19.6,y+1.8,Z1-.08,'white',{nc:1,tint:[.3,.1,.2]});face(2,-1,Z1-.14,18.45,19.55,y+.75,y+1.75,'tapestry',{layer:'d',fit:true,tint:[.8,1,1.1],cell:99});
  rod([21.5,y,-24.2],[21.3,y+1.05,-24.3],.05,'wooddark',{tint:[.6,.4,.3]});box(21.2,y+.02,-24.45,21.62,y+.5,-24.35,'white',{nc:1,tint:[.7,.5,.2]});}
 // flat three, under the roof: green. a hammock, plants, a little window that looks at the water
 {const y=FL[2];light(20.3,y+1.3,-22.3,[.7,1.3,.75],6.5);poly([[20.2,y+.9,-24.3],[21.7,y+.9,-24.3],[21.6,y+.55,-22.6],[20.3,y+.55,-22.6]],'quilt',{n:[0,1,0],tint:[.7,.9,.7]});poly([[20.3,y+.55,-22.6],[21.6,y+.55,-22.6],[21.7,y+.9,-20.8],[20.2,y+.9,-20.8]],'quilt',{n:[0,1,0],tint:[.7,.9,.7]});
  [[20.2,-24.3],[21.7,-24.3],[20.2,-20.8],[21.7,-20.8]].forEach(q=>rod([q[0],y+.9,q[1]],[q[0]<21?20.95:20.95,y+1.9,q[1]<-22?-24.4:-20.6],.012,'white',{e:1,tint:[.5,.46,.4]}));
  [[18.5,-21.2],[19.1,-20.9],[18.6,-22.2]].forEach((q,k)=>{box(q[0],y,q[1],q[0]+.36,y+.3,q[1]+.36,'white',{nc:1,tint:[.6,.36,.24]});face(2,1,q[1]+.18,q[0]-.3,q[0]+.66,y+.3,y+1.3+k*.2,'fern',{fit:true,cell:99});face(0,1,q[0]+.18,q[1]-.3,q[1]+.66,y+.3,y+1.3+k*.2,'fern',{fit:true,cell:99});});
  box(X0+.08,y+.9,-23,X0+.14,y+1.7,-22,'white',{nc:1,tint:[.8,.8,.76]});face(0,1,X0+.14,-22.94,-22.06,y+.96,y+1.64,'white',{layer:'d',e:1,tint:[.05,.07,.14],cell:99});
  box(18.5,y,-22.9,19.1,y+.36,-22.5,'wood');box(18.7,y+.36,-22.8,18.9,y+.62,-22.6,'white',{nc:1,e:1.3,tint:[.5,1,.6]});}
}
// the people going by: pale, in twos and threes, not seeing you
const WPATH=[[[-76,-4.5],[8,-4.5],[14,-2],[68,-2]],[[68,2],[14,2],[8,4.5],[-76,4.5]],[[-46.2,-42],[-46.2,42]],[[-18.8,42],[-18.8,-42]],[[37,-32],[37,32]]].map(p=>{const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,c,L:c[c.length-1]};}),WALK=[];
[[0,0,2],[0,34,3],[0,71,2],[0,105,2],[1,12,2],[1,50,2],[1,88,3],[1,120,1],[2,10,2],[2,52,1],[3,20,2],[3,60,2],[4,8,2],[4,40,1]].forEach((q,gi)=>{for(let k=0;k<q[2];k++)WALK.push({pa:q[0],s:q[1]+k*.25,v:1.05+(gi%4)*.09,off:(k-(q[2]-1)/2)*.62,vr:(gi+k)%2,ph:gi*1.7+k});});
// the bridge across the harbour to the north: two towers, the long sag of the cables, a line of lamps
useWorld('town');setZ('town');
const harbourBridge=(BZ,DK,TT,T1,T2,A0,A1,plain)=>{const sg=BZ<0?1:-1,G={e:1,nofog:1,tint:plain?[.1,.15,.16]:[.1,.17,.15],uvs:[[0,0],[1,0],[1,1],[0,1]]},Q=(x0,y0,x1,y1,w)=>poly([[x0,y0-w,BZ],[x1,y1-w,BZ],[x1,y1+w,BZ],[x0,y0+w,BZ]],'white',Object.assign({n:[0,0,1]},G));
 Q(A0,DK,A1,DK,.7);Q(A0,DK-1.8,A1,DK-1.8,.18);for(let x=A0;x<A1;x+=8){Q(x,DK-1.8,x+4,DK-.7,.12);Q(x+4,DK-.7,x+8,DK-1.8,.12);}
 [T1,T2].forEach(tx=>{const hw=plain?2.6:1.9;[-hw,hw].forEach(d=>poly([[tx+d-.9,-1.3,BZ],[tx+d+.9,-1.3,BZ],[tx+d*(plain?.9:.75)+.7,TT,BZ],[tx+d*(plain?.9:.75)-.7,TT,BZ]],'white',Object.assign({n:[0,0,1]},G)));
   if(plain){[DK+9,TT-1].forEach(y=>Q(tx-hw-.4,y,tx+hw+.4,y,1));}else{[26,36,46,TT-.8].forEach(y=>Q(tx-2.4,y,tx+2.4,y,.7));[[20,26],[28,36],[38,46]].forEach(q=>{Q(tx-2,q[0],tx+2,q[1],.22);Q(tx-2,q[1],tx+2,q[0],.22);});}
   poly([[tx-hw-1.5,-1.3,BZ],[tx+hw+1.5,-1.3,BZ],[tx+hw+1.1,3,BZ],[tx-hw-1.1,3,BZ]],'white',Object.assign({n:[0,0,1]},G,{tint:[.14,.14,.15]}));
   face(2,1,BZ+sg*.2,tx-.5,tx+.5,TT+.6,TT+1.6,'white',{e:1,nofog:1,tint:[1,.12,.1],cell:99});});
 const cab=x=>{if(x<T1)return DK+1+(TT-DK-1)*Math.pow((x-A0)/(T1-A0),1.6);if(x>T2)return DK+1+(TT-DK-1)*Math.pow((A1-x)/(A1-T2),1.6);const k=(x-(T1+T2)/2)/((T2-T1)/2);return DK+3+(TT-DK-3)*k*k;};
 for(let x=A0;x<A1;x+=5){const xb=Math.min(A1,x+5);Q(x,cab(x),xb,cab(xb),.3);if(Math.abs(x-T1)>3&&Math.abs(x-T2)>3&&cab(x)>DK+1.6)poly([[x-.09,DK,BZ],[x+.09,DK,BZ],[x+.09,cab(x),BZ],[x-.09,cab(x),BZ]],'white',Object.assign({n:[0,0,1]},G));}
 for(let x=A0+4;x<A1;x+=9){face(2,1,BZ+sg*.3,x,x+.9,DK+1.2,DK+2,'white',{e:1,nofog:1,tint:plain?[1,.9,.7]:[1,.8,.45],cell:99});face(1,1,-1.27,x-.4,x+1.3,sg>0?BZ+6:BZ-40,sg>0?BZ+40:BZ-6,'white',{e:.1,nofog:1,layer:'d',tint:[1,.8,.5],cell:99});}
 Q(A0-30,DK-3,A0,DK,.7);poly([[A0-34,-1.3,BZ],[A0+2,-1.3,BZ],[A0+2,DK-.7,BZ],[A0-34,DK-4,BZ]],'white',Object.assign({n:[0,0,1]},G,{tint:[.06,.07,.09]}));};
harbourBridge(-175,21,60,150,300,88,380,false);harbourBridge(215,27,74,165,345,92,400,true);

// the mall at closing time has its own: shoppers who never left, on both floors
const MWPATH=[[[3,1.6],[58.5,1.6],[58.5,57]],[[51.5,57],[51.5,8.5],[3,8.5]],[[1,1.4],[58.6,1.4],[58.6,58]],[[51.4,58],[51.4,8.6],[1,8.6]]].map((p,i)=>{const c=[0];for(let j=1;j<p.length;j++)c.push(c[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));return{p,c,L:c[c.length-1],y:i<2?0:4.6};}),MWALK=[];
[[0,4,2],[0,52,1],[0,84,2],[1,10,1],[1,40,2],[1,77,1],[2,20,1],[2,66,2],[3,30,1],[3,70,1]].forEach((q,gi)=>{for(let k=0;k<q[2];k++)MWALK.push({pa:q[0],s:q[1]+k*.25,v:.8+(gi%4)*.08,off:(k-(q[2]-1)/2)*.55,vr:(gi+k)%2,ph:gi*1.3+k});});
