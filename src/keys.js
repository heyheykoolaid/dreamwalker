/* ================================================================ the ten keys, and what is in the vault */
ZN.vault={amb:[.02,.02,.03]};
mk('galaxy',128,128,(x,w,h)=>{fill(x,w,h,'#05030c');[[40,44,34,'90,60,200'],[90,80,30,'200,60,140'],[70,30,22,'40,120,220'],[30,96,24,'230,150,60']].forEach(q=>{const g=x.createRadialGradient(q[0],q[1],1,q[0],q[1],q[2]);g.addColorStop(0,`rgba(${q[3]},.75)`);g.addColorStop(1,`rgba(${q[3]},0)`);x.fillStyle=g;x.fillRect(0,0,w,h);});
  for(let k=0;k<3;k++){const cx=[44,88,66][k],cy=[50,82,28][k];for(let i=0;i<120;i++){const a=i*.21+k,r=i*.16;x.fillStyle=`rgba(255,${220+rnd()*35|0},${200+rnd()*55|0},${.9-i/170})`;x.fillRect(cx+Math.cos(a)*r|0,cy+Math.sin(a)*r*.6|0,1,1);x.fillRect(cx-Math.cos(a)*r|0,cy-Math.sin(a)*r*.6|0,1,1);}}
  for(let i=0;i<260;i++){const v=160+rnd()*95|0;x.fillStyle=`rgba(${v},${v},255,${.4+rnd()*.6})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,1);}},{s:1});
const KEYS=[['forest',WX,PY-.2*70-.2+.9,WZ,3],['forest',JSX+10.6,JHP+5.2+1,JSZ-1.2,2.4],['dart',297.6,4.6,24.45,2.4],['ufo',1.3,1.3,.1,2.4],['junk',0,2.1,0,3.6],['taxi',TXK[0],TXK[1],TXK[2],2.4],['town',18.8,7.9+.9,-22.7,2.4],['lmall',53.3,1.35,66.5,2.4],['inlet',-7.4,.9,13.4,2.6],['dawn',209.9,2.45,105.9,2.6]];
KEYS.forEach((k,i)=>{useWorld(k[0]);DYN='key'+i;const x=k[1],y=k[2],z=k[3],G={nc:1,e:1.6,tint:[1,.82,.36]};ringWall(x,z,.09,y+.1,.09,y+.14,8,'white',{e:1.6,tint:[1,.82,.36],us:1});box(x-.1,y+.1,z-.02,x-.06,y+.14,z+.02,'white',G);box(x+.06,y+.1,z-.02,x+.1,y+.14,z+.02,'white',G);
  box(x-.015,y-.22,z-.015,x+.015,y+.1,z+.015,'white',G);box(x+.015,y-.22,z-.012,x+.08,y-.19,z+.012,'white',G);box(x+.015,y-.15,z-.012,x+.06,y-.12,z+.012,'white',G);
  face(2,1,z,x-.45,x+.45,y-.5,y+.4,'dot',{fit:true,layer:'add',e:.5,tint:[1,.8,.4],nofog:1,cell:99});face(0,1,x,z-.45,z+.45,y-.5,y+.4,'dot',{fit:true,layer:'add',e:.5,tint:[1,.8,.4],nofog:1,cell:99});DYN='';});
// the same keys again, pale: what you find when you replay a dream whose key you already hold
KEYS.forEach((k,i)=>{useWorld(k[0]);DYN='gkey'+i;const x=k[1],y=k[2],z=k[3],G={nc:1,e:1.1,tint:[.55,.68,.9]};ringWall(x,z,.09,y+.1,.09,y+.14,8,'white',{e:1.1,tint:[.55,.68,.9],us:1});box(x-.1,y+.1,z-.02,x-.06,y+.14,z+.02,'white',G);box(x+.06,y+.1,z-.02,x+.1,y+.14,z+.02,'white',G);
  box(x-.015,y-.22,z-.015,x+.015,y+.1,z+.015,'white',G);box(x+.015,y-.22,z-.012,x+.08,y-.19,z+.012,'white',G);box(x+.015,y-.15,z-.012,x+.06,y-.12,z+.012,'white',G);
  face(2,1,z,x-.45,x+.45,y-.5,y+.4,'dot',{fit:true,layer:'add',e:.3,tint:[.5,.65,1],nofog:1,cell:99});face(0,1,x,z-.45,z+.45,y-.5,y+.4,'dot',{fit:true,layer:'add',e:.3,tint:[.5,.65,1],nofog:1,cell:99});DYN='';});
useWorld('vault');setZ('vault');
{face(1,1,0,-90,90,-90,90,'concrete',{tint:[.5,.5,.6],cell:6});cols.push([-100,-1,-100,100,0,100]);light(0,6,0,[1.5,1.4,1.2],11);
 box(-.45,0,-.45,.45,.12,.45,'marble',{tint:[.8,.8,.8]});box(-.3,.12,-.3,.3,1.05,.3,'marble',{tint:[.8,.8,.8]});box(-.4,1.05,-.4,.4,1.15,.4,'marble',{nc:1,tint:[.9,.9,.9]});
 [[0,1],[1.5708,1],[3.14159,1],[4.712,1]].forEach(q=>{});
 poly([[-.35,18,-.35],[.35,18,-.35],[1.6,0.02,-1.6],[-1.6,.02,-1.6]],'shaft',{layer:'add',e:.06,nofog:1,tint:[1,.96,.85],uvs:[[0,1],[1,1],[1,0],[0,0]]});poly([[-.35,18,.35],[.35,18,.35],[1.6,0.02,1.6],[-1.6,.02,1.6]],'shaft',{layer:'add',e:.06,nofog:1,tint:[1,.96,.85],uvs:[[0,1],[1,1],[1,0],[0,0]]});
 poly([[-.35,18,-.35],[-.35,18,.35],[-1.6,.02,1.6],[-1.6,.02,-1.6]],'shaft',{layer:'add',e:.06,nofog:1,tint:[1,.96,.85],uvs:[[0,1],[1,1],[1,0],[0,0]]});poly([[.35,18,-.35],[.35,18,.35],[1.6,.02,1.6],[1.6,.02,-1.6]],'shaft',{layer:'add',e:.06,nofog:1,tint:[1,.96,.85],uvs:[[0,1],[1,1],[1,0],[0,0]]});
 face(1,1,.02,-2.2,2.2,-2.2,2.2,'dot',{fit:true,layer:'add',e:.3,tint:[1,.96,.85],cell:9});
 DYN='pyr';const B=1.3,T=1.72,r=.24,C=[[-r,B,-r],[r,B,-r],[r,B,r],[-r,B,r]],A=[0,T,0];for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];poly([a,b,A],'galaxy',{e:1.5,nofog:1,uvs:[[.1+i*.2,.9],[.5+i*.12,.85-i*.1],[.3+i*.1,.2+i*.12]]});}poly([C[0],C[1],C[2],C[3]],'galaxy',{e:1.2,nofog:1,n:[0,-1,0],uvs:[[0,0],[.4,0],[.4,.4],[0,.4]]});
 face(2,1,0,-.7,.7,.9,2.1,'dot',{fit:true,layer:'add',e:.22,tint:[.6,.5,1],nofog:1,cell:99});face(0,1,0,-.7,.7,.9,2.1,'dot',{fit:true,layer:'add',e:.22,tint:[.6,.5,1],nofog:1,cell:99});DYN='';
}
