/* ================================================================ later additions to earlier dreams */
// dream 02: the road no longer climbs the hill. it comes round the shore and turns in onto the causeway
useWorld('lake');setZ('out');
{const HN=56,P=(i,r,d)=>{const t=i/HN*6.28318,k=(r-150)/18;return[Math.cos(t)*r,-.6*(1-k)+4*HNs(t)*k+.12+(d||0),Math.sin(t)*r];},G={e:.85},I0=14,I1=41;
 for(let i=I0;i<I1;i++){const w0=i>I1-4?6*(I1-i)/4:6,w1=i+1>I1-4?6*(I1-i-1)/4:6;poly([P(i,150.3),P(i,150.3+w0),P(i+1,150.3+w1),P(i+1,150.3)],'gravel',Object.assign({uvs:[[0,i*3.4],[2.4,i*3.4],[2.4,i*3.4+3.4],[0,i*3.4+3.4]]},G));}
 poly([[0,P(14,150.3)[1],150.3],[2.6,GY+.02,149.6],[2.6,P(14,153)[1],153.4],[0,P(14,156.3)[1],156.3]],'gravel',G);poly([[-2.6,GY+.02,149.6],[2.6,GY+.02,149.6],[0,P(14,150.3)[1],150.3],[-2.2,P(14,150.3)[1],150.25]],'gravel',G);
}
// dream 07: out of the terminal and to the right, the road runs on to the ramps and under a big highway overpass
useWorld('dart');setZ('dart');
{const strip=(pts,w,solid)=>{let s=0;for(let i=0;i+1<pts.length;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,px=-dz/l*w/2,pz=dx/l*w/2,c=pts[Math.min(pts.length-1,i+2)],ex=c[0]-b[0],ez=c[2]-b[2],el=Math.hypot(ex,ez)||1,qx=i+2<pts.length?-ez/el*w/2:px,qz=i+2<pts.length?ex/el*w/2:pz;
     const L0=[a[0]+px,a[1],a[2]+pz],R0=[a[0]-px,a[1],a[2]-pz],L1=[b[0]+qx,b[1],b[2]+qz],R1=[b[0]-qx,b[1],b[2]-qz];
     poly([L0,R0,R1,L1],'road',{n:[0,1,0],uvs:[[s/10,0],[s/10,1],[(s+l)/10,1],[(s+l)/10,0]]});poly([L0,R0,R1,L1].map(p=>[p[0],p[1]-.5,p[2]]),'concrete',{n:[0,-1,0],tint:[.45,.45,.5]});
     [[L0,L1],[R0,R1]].forEach(e=>poly([[e[0][0],e[0][1]-.5,e[0][2]],[e[1][0],e[1][1]-.5,e[1][2]],[e[1][0],e[1][1]+.85,e[1][2]],[e[0][0],e[0][1]+.85,e[0][2]]],'concrete',{tint:[.8,.8,.82],uvs:[[s/3,0],[(s+l)/3,0],[(s+l)/3,.5],[s/3,.5]]}));
     if(a[1]<3.4&&a[2]<114)cols.push([Math.min(a[0],b[0])-w/2,0,Math.min(a[2],b[2])-w/2,Math.max(a[0],b[0])+w/2,Math.max(a[1],b[1])+1,Math.max(a[2],b[2])+w/2]);
     if(solid&&i%3===1&&a[1]>2.6){box(a[0]-.6,0,a[2]-.6,a[0]+.6,a[1]-.5,a[2]+.6,'concrete',{tint:[.75,.75,.78],nc:a[2]>114});box(a[0]-w/2+.3,a[1]-1.1,a[2]-.7,a[0]+w/2-.3,a[1]-.5,a[2]+.7,'concrete',{nc:1,tint:[.75,.75,.78]});}
     s+=l;}};
 face(1,1,0,-340,-70,-90,140,'grass',{cell:14,tint:[.5,.52,.5]});DEC(-340,-70,30,40,'road');DEC(-340,-70,27.5,30,'concrete');DEC(-340,-70,40,42.5,'concrete');cols.push([-350,-.5,-100,-80,0,150]);
 [-30,-62].forEach((x,i)=>{const z=i?41.5:28.5,s=i?-1:1;box(x-.09,0,z-.09,x+.09,7.8,z+.09,'metal',{tint:[.45,.45,.48]});box(x-.1,7.6,Math.min(z,z+s*1.6),x+.1,7.8,Math.max(z,z+s*1.6),'metal',{nc:1,tint:[.45,.45,.48]});box(x-.25,7.45,z+s*1.2-.25,x+.25,7.6,z+s*1.2+.25,'white',{nc:1,e:1.7,tint:[1,.74,.36]});light(x,7.4,z,[.95,.6,.24],15);});
 // the overpass: a wide deck on piers crossing the road, running out of sight both ways
 {const p=[];for(let z=-206;z<=262;z+=12)p.push([-93,8.6,z]);strip(p,14,true);light(-93,6,35,[.5,.34,.18],16);
  p.forEach((q,i)=>{if(i%2)return;const sd=i%4?1:-1,x=q[0]+sd*7.4;box(x-.09,q[1],q[2]-.09,x+.09,q[1]+7,q[2]+.09,'metal',{nc:1,tint:[.4,.4,.44]});box(Math.min(x,x-sd*1.7),q[1]+6.9,q[2]-.06,Math.max(x,x-sd*1.7),q[1]+7.02,q[2]+.06,'metal',{nc:1,tint:[.4,.4,.44]});[-1,1].forEach(f=>face(2,f,q[2]+f*.2,x-sd*1.6-.35,x-sd*1.6+.35,q[1]+6.7,q[1]+7.1,'white',{e:1,nofog:1,tint:[1,.72,.36],cell:99}));});}
 // the ramps: one each side of the road, curling up to meet it
 const ramp=s=>{const p=[],R=34,z0=s>0?45.4:24.6;for(let k=3;k<=16;k++){const t=k/16*1.5708;p.push([-46-R*Math.sin(t),.14+2.5*Math.pow(k/16,2),z0+s*R*(1-Math.cos(t))]);}for(let u=4.6;u<=74;u+=4.6){const k=u/74;p.push([-80-3.2*k,2.64+5.96*k*k*(3-2*k),z0+s*(R+u)]);}return p;};
 strip(ramp(1),5.4,true);strip(ramp(-1),5.4,true);
 // a sign bridge over the road before the ramps: green boards, arrows, no words you can read
 [27.3,42.7].forEach(z=>box(-38.1,0,z-.15,-37.8,8.2,z+.15,'metal',{tint:[.45,.45,.5]}));box(-38.05,7.6,27.3,-37.85,8.1,42.7,'metal',{nc:1,tint:[.45,.45,.5]});
 [[30.4,35],[35.8,40.6]].forEach((q,i)=>{box(-37.82,5.6,q[0],-37.7,7.8,q[1],'white',{nc:1,tint:[.06,.32,.18]});face(0,1,-37.7,q[0]+.12,q[1]-.12,5.72,7.68,'white',{layer:'d',tint:[.07,.38,.2],cell:99});
   [[6.9,7.25,.5,3.4],[6.3,6.6,.5,2.6]].forEach(r=>box(-37.7,r[0],q[0]+r[2],-37.66,r[1],q[0]+r[3],'white',{nc:1,tint:[.85,.88,.85]}));
   const az=i?q[1]-.9:q[0]+2.3;box(-37.7,5.85,az-.07,-37.66,6.2,az+.07,'white',{nc:1,tint:[.85,.88,.85]});box(-37.7,6.1,az-.22,-37.66,6.2,az+.22,'white',{nc:1,tint:[.85,.88,.85]});});
}
