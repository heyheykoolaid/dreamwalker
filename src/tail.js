/* ---------------------------------------------------------------- GL program */
const VS=`attribute vec3 aP;attribute vec2 aUV;attribute vec4 aC;uniform mat4 uVP;uniform vec2 uRes;uniform vec2 uFog;uniform vec3 uOff;uniform vec4 uClip;uniform float uSnap;uniform float uYaw;
varying vec3 vC;varying vec3 vA;varying vec2 vUV;varying float vF;varying float vK;varying vec3 vW;
void main(){float cy=cos(uYaw),sy=sin(uYaw);vec3 wp=vec3(cy*aP.x+sy*aP.z,aP.y,-sy*aP.x+cy*aP.z)+uOff;vW=wp;vK=dot(vec4(wp,1.),uClip);vec4 p=uVP*vec4(wp,1.);if(uSnap>.5&&p.w>0.){vec2 s=p.xy/p.w;s=floor(s*uRes*.5+.5)/(uRes*.5);p.xy=s*p.w;}
float fo=aC.a;if(fo>1.99){float q=fo-2.;fo=step(.95,q);p.z-=(q-fo)*10.*3.2e-5;}
gl_Position=p;vC=aC.rgb;vUV=aUV;vA=vec3(aUV*p.w,p.w);vF=clamp((p.w-uFog.x)/(uFog.y-uFog.x),0.,1.)*fo;}`;
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uT;uniform vec3 uFogC;uniform float uMode;uniform float uBright;uniform float uMono;uniform vec2 uRes;uniform vec4 uDL[5];uniform vec3 uDC[5];uniform float uAge;uniform float uAff;
varying vec3 vC;varying vec3 vA;varying vec2 vUV;varying float vF;varying float vK;varying vec3 vW;
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
void main(){if(uMode>2.5){gl_FragColor=vec4(texture2D(uT,gl_FragCoord.xy/uRes).rgb,1.);return;}
if(vK<0.)discard;
vec2 uv=mix(vUV,vA.xy/vA.z,uAff);vec4 t=texture2D(uT,uv);vec3 c;float a=1.;
if(uMode<.5){if(t.a<.5)discard;float L=0.;vec3 LC=vec3(0.);for(int i=0;i<5;i++){float q=max(0.,1.-distance(vW,uDL[i].xyz)/5.5);L+=uDL[i].w*q*q;LC+=uDC[i]*uDL[i].w*q*q;}vec3 lit=t.rgb*(vC*uBright+LC);if(uAge>0.){vec3 g=floor(vW*3.+.01);float hs=fract(sin(dot(g,vec3(12.9898,78.233,37.719)))*43758.5453);float l=dot(lit,vec3(.3,.6,.1));lit=mix(lit,vec3(l)*vec3(.86,.78,.66),uAge*.6)*(1.-uAge*.22)*(1.-uAge*.4*step(1.-uAge*.55,hs));}c=mix(lit,uFogC,vF*(1.-min(.85,L)));}
else if(uMode<1.5){c=mix(t.rgb*vC*min(1.,uBright),uFogC,vF*.6);a=t.a;}
else{c=t.rgb*t.a*vC*(1.-vF)*min(1.,uBright);}
if(uMono>.5)c=vec3(dot(c,vec3(.3,.6,.1)))*vec3(.82,1.,.88);
vec2 f=gl_FragCoord.xy;float d=b2(.5*f)*.25+b2(f);
c=floor(c*31.+d)/31.;gl_FragColor=vec4(c,a);}`;
function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);
const U={};['uVP','uRes','uFog','uT','uFogC','uMode','uBright','uOff','uClip','uMono','uSnap','uDL','uDC','uAge','uYaw','uAff'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
const A={p:gl.getAttribLocation(prog,'aP'),uv:gl.getAttribLocation(prog,'aUV'),c:gl.getAttribLocation(prog,'aC')};
const bind=()=>{gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(A.uv,2,gl.FLOAT,false,36,12);gl.vertexAttribPointer(A.c,4,gl.FLOAT,false,36,20);};
gl.enableVertexAttribArray(A.p);gl.enableVertexAttribArray(A.uv);gl.enableVertexAttribArray(A.c);
for(const wn in worlds){const w=worlds[wn];w.draws={o:[],d:[],a:[],add:[]};
  for(const k in w.batches){const b=w.batches[k];if(!b.d.length)continue;const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.d),gl.STATIC_DRAW);
    w.draws[b.layer].push({buf,n:b.d.length/9,tex:TEX[b.tex].t,dyn:b.dyn,cam:!!TEX[b.tex].cam});b.d=null;}}
const MOTES=230,motes=[],moteArr=new Float32Array(MOTES*54),moteBuf=gl.createBuffer();
for(let i=0;i<MOTES;i++)motes.push({x:7.6+rnd()*rnd()*29,y:15.3+rnd()*6.2,z:26+rnd()*14,ph:rnd()*6.28,s:.014+rnd()*.022});
// the door between the dreams: bank doorway (mall world) shows the hallway of the house (lake world)
const PORT={x:13.4,z:26.05,d:[2.45-13.4,-15,.74-26.05]},portBuf=gl.createBuffer();
{const q=[[12.95,15],[13.85,15],[13.85,17.05],[12.95,15],[13.85,17.05],[12.95,17.05]],a=[];q.forEach(p=>a.push(p[0],p[1],PORT.z,0,0,1,1,1,0));gl.bindBuffer(gl.ARRAY_BUFFER,portBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);}
let portT=null;
// the library's front door: a second portal, turned to face wherever the candles send it
const LP={open:false,d:0},LPS=[LX1-.245,LF,DZ],portBuf2=gl.createBuffer(),LDST={10:['town',-72,TOWNG(-72),0,-Math.PI/2],11:['lmall',2.5,0,5,-Math.PI/2],12:['inlet',0,0,-7.2,Math.PI],13:['dawn',-40,0,4,-Math.PI/2],8:['junk',0,0,72,0]};
{const a=[];[[-1.4,0],[1.4,0],[1.4,2.3],[-1.4,0],[1.4,2.3],[-1.4,2.3]].forEach(p=>a.push(LPS[0],LF+p[1],DZ+p[0],0,0,1,1,1,0));gl.bindBuffer(gl.ARRAY_BUFFER,portBuf2);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);}
function lpMap(x,y,z){const D=LDST[LP.d],dl=D[4]+Math.PI/2,c=Math.cos(dl),s=Math.sin(dl),rx=x-LPS[0],rz=z-LPS[2];return[D[1]+rx*c+rz*s,D[2]+y-LPS[1],D[3]-rx*s+rz*c,dl];}
function lpOpen(d){LP.open=true;LP.d=d;HIDE.ldoorM=true;HIDE.ldoorO=false;const D=LDST[d],sv=[P.world,P.x,P.y,P.z];P.world=D[0];P.x=D[1];P.y=D[2];P.z=D[3];LP.fog=FOG[zoneOf()]||FOG.out;P.world=sv[0];P.x=sv[1];P.y=sv[2];P.z=sv[3];}
function lpCross(){const D=LDST[LP.d],m=lpMap(P.x,P.y,P.z);P.world=D[0];cols=worlds[D[0]].cols;P.x=m[0];P.y=m[1];P.z=m[2];if(hit(P.x,P.y,P.z)){P.x=D[1];P.y=D[2];P.z=D[3];}P.eye=P.y;P.vy=0;P.yaw+=m[3];LP.open=false;zone=zoneOf();snapFog();}
// affine texture mapping (the PS1 swim) is off: textures stay put on every surface
const AFF=0;const dynOff={plat:[0,0,0],hatch:[HATCH,0,0],tv:[0,0,0],capsule:[0,0,0],tfloor:[0,0,0],cdoor:[0,0,0],bcar:[0,0,150],sp1:[0,0,0],sp2:[0,0,0],pyr:[0,0,0],alien:[0,0,0],uearth:[0,0,0],ufire:[0,0,0],key0:[0,0,0],key1:[0,0,0],key2:[0,0,0],key3:[0,0,0],key4:[0,0,0],key5:[0,0,0],key6:[0,0,0],key7:[0,0,0],key8:[0,0,0],key9:[0,0,0]},Z0=[0,0,0];dynOff.capsuleR=dynOff.capsuleW=dynOff.capsuleG=dynOff.capsule;const dynYaw={txbag0:.3},dynFade={},NOAFF=new Set(['pine','spine','crown','vine','grass','tallgrass'].filter(n=>TEX[n]).map(n=>TEX[n].t));Object.assign(dynOff,{txglare:null,txcar:[0,0,0],txdoor:[0,0,0],txarm:[0,0,0],txbag0:[5.4,TXY0,-TX0+1.1]});dynOff.txglare=dynOff.txcar;dynOff.trk0=[0,0,0];dynOff.msmk=[0,0,0];dynOff.trk1=[0,0,0];dynOff.trk2=[0,0,0];let capKind='fall';const ST={open:false,t:0,nextL:3,flash:0,wolf:false,nextB:0,jolt:9,shake:0,beat:0};let dispensed=false,capT=0,seq=null;let tvOn=true,solved=false,bankOpen=false,modal=null;const HIDE={jamdoor:true,lmcollapse:true,camoff:false,mcf:false,msmk:true,trk0:true,trk1:true,trk2:true,txglare:true,txcar:true,txdoor:true,txarm:true,txbag0:false,capsuleG:true,alien:true,abeam:true,ufire:true,ldoorM:false,ldoorO:true,ltree:false,lhillA:false,lhillB:true,tv:false,gcA:false,gcB:true,gcDoor:false,gcOpen:true,bdoor:false,bdoorOpen:true,capsule:true,capsuleR:true,capsuleW:true,tfloor:false,wolf:true,crawlSeal:true,crawlDoor:false,cdoor:false,cstorm:false,subview:true,bcar:true,sp1:true,sp2:true,cf0:true,cf1:true,cf2:true,cf3:true,wdoor:false,wdoorOpen:true,dscr0:false,dscr1:true,dscr2:true,dscr3:true};let sealed=false;const GH={a:0,st:'wait',t:4,p:[0,0,0],ph:0},ghArr=new Float32Array(54),ghBuf=gl.createBuffer();
const staticPix=new Uint8Array(32*32*4);

/* ---------------------------------------------------------------- player */
const P={world:'mall',x:3,y:0,z:12,vy:0,yaw:-Math.PI/2,pitch:0,ground:true,eye:0,ph:0,h:1.75,eh:1.6};
const HW=.3,HT=1.75;
function hit(x,y,z,h){h=h||P.h;for(let i=0;i<cols.length;i++){const c=cols[i];if(x+HW>c[0]&&x-HW<c[3]&&z+HW>c[2]&&z-HW<c[5]&&y+h>c[1]&&y<c[4])return true;}return false;}
const off=(x,z)=>(P.world==='dart'&&!dartOK(x,z))||(P.world==='junk'&&(Math.abs(x)>200||z<-180||z>220||(Math.abs(Math.hypot(x,z)-JRD+.12)<.5&&!(Math.abs(x)<.95&&z>0))))||(P.world==='lake'&&P.y>-.3&&!land(x,z))||(P.world==='forest'&&!fok(x,z))||(P.world==='sub'&&!subOK(x,z))||(P.world==='town'&&!townOK(x,z))||(P.world==='taxi'&&!txOK(x,z))||(P.world==='inlet'&&!inletOK(x,z))||(P.world==='dawn'&&!dawnOK(x,z))||(P.world==='vault'&&Math.hypot(x,z)>80);
function tryMove(nx,nz){if(off(nx,nz))return;if(!hit(nx,P.y,nz)){P.x=nx;P.z=nz;}else if(P.ground&&!hit(nx,P.y+.3,nz)){P.x=nx;P.z=nz;P.y+=.3;}
  else if(P.h>1&&!hit(nx,P.y,nz,.8)){P.h=.8;P.x=nx;P.z=nz;}} // too low to walk: get down and crawl
function slide(dx,dz){if(dx)tryMove(P.x+dx,P.z);if(dz)tryMove(P.x,P.z+dz);if(P.h<HT&&!hit(P.x,P.y,P.z,HT))P.h=HT;}
let climbing=false;
function fall(dt){
  if(P.world==='forest'&&!noTer(P.x,P.z)){const h=TH(P.x,P.z);if(P.y<h||(P.vy<=0&&P.y-h<.42&&!hit(P.x,h+.002,P.z))){P.y=h;P.vy=0;P.ground=true;return;}}
  if(P.world==='sub'&&!subNoTer(P.x,P.z)){const h=SUBG(P.z);if(P.y<h||(P.vy<=0&&P.y-h<.42&&!hit(P.x,h+.002,P.z))){P.y=h;P.vy=0;P.ground=true;return;}}
  if(P.world==='inlet'){const h=INH(P.x);if(P.y<h||(P.vy<=0&&P.y-h<.42&&!hit(P.x,h+.002,P.z))){P.y=h;P.vy=0;P.ground=true;return;}}
  if(P.world==='town'){const h=TOWNG(P.x);if(P.y<h||(P.vy<=0&&P.y-h<.42&&!hit(P.x,h+.002,P.z))){P.y=h;P.vy=0;P.ground=true;return;}}
  if(P.world==='town'){for(const L of LADT)if(P.x>L[0]&&P.x<L[2]&&P.z>L[1]&&P.z<L[3]&&P.y>=L[4]&&P.y<=L[5]){P.vy=climbing?2.4:-2.1;const ny=P.y+P.vy*dt;if(!hit(P.x,ny,P.z)){P.y=ny;P.ground=false;}else P.ground=true;P.vy=0;return;}}
  if(P.world==='bunker'){for(const L of LAD)if(P.x>L[0]&&P.x<L[2]&&P.z>L[1]&&P.z<L[3]&&P.y>=L[4]&&P.y<=L[5]){P.vy=climbing?2.4:-2.1;const ny=P.y+P.vy*dt;if(!hit(P.x,ny,P.z)){P.y=ny;P.ground=false;}else P.ground=true;P.vy=0;return;}
    if(P.y<-26.4&&P.x<113&&!seq){P.x=52;P.y=-21.6;P.z=20.5;P.vy=0;P.eye=P.y;P.yaw=-Math.PI/2;burst(500,.5,.5,.3);caption('the water gives you back.');return;}}
  P.vy-=18*dt;let ny=P.y+P.vy*dt;
  if(hit(P.x,ny,P.z)){
    if(P.vy<0){let top=-1e9;for(const c of cols)if(P.x+HW>c[0]&&P.x-HW<c[3]&&P.z+HW>c[2]&&P.z-HW<c[5]&&ny<c[4]&&ny+P.h>c[1]&&c[4]<=P.y+1e-3)top=Math.max(top,c[4]);
      ny=top>-1e8?top:P.y;P.ground=true;}else ny=P.y;
    P.vy=0;}else P.ground=false;
  P.y=ny;if(P.y<-60&&P.world==='vault'){enterVault();}else if(P.y<-60&&P.world==='ufo'){P.x=0;P.y=.9;P.z=.35;P.eye=P.y;P.vy=0;}else if(P.y<-60)spawn(P.world==='mall'?1:P.world==='lake'?2:P.world==='night'?3:P.world==='forest'?5:P.world==='cabin'?6:P.world==='dart'?7:P.world==='junk'?8:P.world==='sub'?9:P.world==='town'?10:P.world==='lmall'?11:P.world==='inlet'?12:P.world==='dawn'?13:P.world==='taxi'?14:4);
}
function spawn(d){if(d===14){P.world='taxi';P.x=TXS[0];P.y=TXS[1];P.z=TXS[2];P.yaw=TXS[3];txReset();}else if(d===13){P.world='dawn';P.x=-40;P.y=0;P.z=4;P.yaw=-Math.PI/2;}else if(d===12){P.world='inlet';P.x=0;P.y=0;P.z=-4.6;P.yaw=Math.PI;}else if(d===11){P.world='lmall';P.x=2.5;P.y=0;P.z=5;P.yaw=-Math.PI/2;}else if(d===10){P.world='town';P.x=-72;P.y=TOWNG(-72);P.z=0;P.yaw=-Math.PI/2;}else if(d===9){P.world='sub';P.x=4.8;P.y=0;P.z=0;P.yaw=-Math.PI/2;}else if(d===1){P.world='mall';P.x=36;P.y=5;P.z=12;P.yaw=-Math.PI/2;}else if(d===3){P.world='night';P.x=94.2;P.y=-11.6;P.z=-8.5;P.yaw=-Math.PI/2;}else if(d===7){P.world='dart';P.x=-7;P.y=0;P.z=-1;P.yaw=Math.PI;}else if(d===8){P.world='junk';P.x=0;P.y=0;P.z=72;P.yaw=0;}else if(d===6){P.world='cabin';P.x=-.8;P.y=.45;P.z=0;P.yaw=Math.PI/2;ST.t=0;ST.wolf=false;ST.nextL=2.5;HIDE.wolf=true;}else if(d===5){P.world='forest';P.x=0;P.z=45;P.y=TH(0,45);P.yaw=0;}else if(d===4){P.world='bunker';P.x=-3.2;P.y=-11.6;P.z=-3.5;P.yaw=-Math.PI/2;PL.off=-8.8;PL.hx=0;PL.dest='bunker';}else{P.world='lake';P.x=0;P.y=0;P.z=104;P.yaw=0;}P.pitch=0;P.h=HT;P.vy=0;P.eye=P.y;cols=worlds[P.world].cols;zone=zoneOf();snapFog();}
const zoneOf=()=>P.world==='mall'?((P.x<37.5&&P.z>25&&P.y>14)?'bank':P.z>24.6?'corr':'mall')
  :P.world==='night'?(P.x<92.5?'crawl':P.y>CF-1?'dome':'library'):P.world==='dart'?((P.x>-18&&P.x<18&&P.z>-9&&P.z<9.25)?'terminal':'dart'):P.world==='junk'?((Math.hypot(P.x,P.z)<JRD)?'junk':'field'):P.world==='taxi'?(TX.town?'txtown':'taxi'):P.world==='ufo'?'ufo':P.world==='vault'?'vault':P.world==='dawn'?(((P.x>SCH[0]&&P.x<SCH[2]&&P.z>SCH[1]&&P.z<SCH[3])||(P.x>GYM[0]&&P.x<GYM[2]&&P.z>GYM[1]&&P.z<GYM[3]))?'school':(P.x>CLB[0]&&P.x<CLB[2]&&P.z>CLB[1]&&P.z<CLB[3])?'clubhouse':'dawnlot'):P.world==='inlet'?((Math.abs(P.x)<4.8&&P.z>-7.8&&P.z<-.1&&P.y<2.3)?'cellar':'inlet'):P.world==='lmall'?((P.x>GSR[0]&&P.x<GSR[2]&&P.z>GSR[1]-.1)?'gamestore':'lmall'):P.world==='town'?((P.x>18.3&&P.x<34&&P.z>-24.5&&P.z<-20.5)?(P.x<22&&P.y>3?'flats':'lastshop'):(P.x>12&&P.x<62&&Math.abs(P.z)<26)?'market':'town'):P.world==='cabin'?(ST.open?'sub':'cabin'):P.world==='sub'?(subNoTer(P.x,P.z)?((P.y<SBH.F1-.4&&P.z>12.7&&P.x>-7)?'goth':'subhouse'):'sub'):P.world==='deep'?'deep':P.world==='forest'?((P.y<PY-3&&Math.hypot(P.x-WX,P.z-WZ)<WR+.3)?'tomb':(P.z-zr(P.x)>66?'jungle':'forest')):P.world==='bunker'?(P.y<-13.95?'sewer':P.x>99?'theatre':'bunker'):P.y>-.5?((Math.abs(P.x)<7&&Math.abs(P.z)<5)?'house':'out'):P.y>-3.3?'b1':P.x>69.1?'crawl':P.x>8.9?'store':'b2';

// the corner of the basement floor
const PL={off:0,dir:0,hx:HATCH,dest:'lake'};
const inPlat=()=>{const ox=P.world==='lake'?PLX:0,oz=P.world==='lake'?PLZ:0;return(P.world==='lake'||P.world==='bunker')&&P.x>-6.75+ox&&P.x<-4.35+ox&&P.z>-4.75+oz&&P.z<-2.35+oz&&Math.abs(P.y-(-2.8+PL.off))<.2;};
function elevator(){if(PL.dir)return;PL.dir=PL.off<-1?1:-1;motor(true);if(PL.dir>0)scrape();}
const VIS={st:0,t:0,d:[0,0],step:[0,0]},VPATH=[[1.4,0,10.5],[1.4,0,7.6],[-.55,0,6.4],[-.55,0,0],[3.95,0,0],[3.95,0,-2],[1.3,0,-2.6],[1.3,0,-4.2],[2,0,-4.2],[5.9,-2.6,-4.2],[6.2,-2.8,-4.2],[5.5,-2.8,-2],[0,-2.8,0],[-3,-2.8,-1.5],[-1,-2.8,2],[-3.6,-2.8,-1.2]],VCUM=[0];
for(let i=1;i<VPATH.length;i++)VCUM.push(VCUM[i-1]+Math.hypot(VPATH[i][0]-VPATH[i-1][0],VPATH[i][1]-VPATH[i-1][1],VPATH[i][2]-VPATH[i-1][2]));
function vpos(d){d=Math.max(0,Math.min(VCUM[VCUM.length-1],d));let i=1;while(i<VCUM.length-1&&VCUM[i]<d)i++;const k=(d-VCUM[i-1])/(VCUM[i]-VCUM[i-1]),a=VPATH[i-1],b=VPATH[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];}
function visitStep(dt){VIS.t+=dt;const T=VIS.t,TOT=VCUM[VCUM.length-1];if(T<0){HIDE.camoff=Math.random()<(T<-.6?.75:.35);return;}HIDE.camoff=true;
  if(VIS.st===4){const k=Math.min(1,T/3.5);dynFade.bcar=dynFade.sp1=dynFade.sp2=1-k;if(k>=1){VIS.st=3;HIDE.sp1=HIDE.sp2=HIDE.bcar=true;delete dynFade.bcar;delete dynFade.sp1;delete dynFade.sp2;}return;}
  if(VIS.st===1){HIDE.bcar=false;const k=Math.min(1,T/15),e=1-(1-k)*(1-k);dynOff.bcar[2]=150-139.5*e;if(T>17){VIS.st=2;VIS.t=0;VIS.d=[0,-2];VIS.step=[0,.27];HIDE.sp1=HIDE.sp2=false;}}
  else if(VIS.st===2){for(let i=0;i<2;i++){VIS.d[i]+=1.2*dt;const d=VIS.d[i],p=vpos(d),o=dynOff['sp'+(i+1)];o[0]=p[0];o[1]=p[1]+.04*Math.sin(T*3+i);o[2]=p[2];
      VIS.step[i]-=dt;if(VIS.step[i]<0&&d>0&&d<TOT){VIS.step[i]=.56;const v=d<VCUM[2]?0:d<VCUM[7]?.03+.1*(d-VCUM[2])/(VCUM[7]-VCUM[2]):d<VCUM[10]?.16+.3*(d-VCUM[7])/(VCUM[10]-VCUM[7]):.55+.45*(d-VCUM[10])/(TOT-VCUM[10]);
        if(v>0&&P.world==='lake'){const w=Math.min(1.7,v*1.8+.05);burst(95+Math.random()*20,.8,.17,w,'lowpass');burst(420+Math.random()*120,1.2,.05,w*.3);}}}
    if(VIS.d[1]>=TOT+2.5){VIS.st=4;VIS.t=0;visMusic(false);burst(240,.5,1.2,.25,'lowpass');setTimeout(()=>caption('you remain undetected.'),3000);}}}
function visMusic(on){if(!AC||AC.state!=='running')return;if(on){if(VIS.mus)return;const f=AC.createBiquadFilter(),g=AC.createGain();f.type='lowpass';f.frequency.value=380;g.gain.value=0;g.gain.linearRampToValueAtTime(.05,AC.currentTime+3);f.connect(g);g.connect(master);
    const os=[[55,'sawtooth',1],[58.27,'sawtooth',1],[110.4,'sine',.5],[155.6,'sine',.35]].map(q=>{const o=AC.createOscillator(),a=AC.createGain();o.type=q[1];o.frequency.value=q[0];a.gain.value=q[2];o.connect(a);a.connect(f);o.start();return o;});{const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.07;lg.gain.value=140;l.connect(lg);lg.connect(f.frequency);l.start();os.push(l);}
    const bell=()=>{if(!VIS.mus)return;const t0=AC.currentTime,o=AC.createOscillator(),a=AC.createGain();o.type='sine';o.frequency.value=[233.1,311.1,220,349.2,207.7][Math.random()*5|0];a.gain.setValueAtTime(0,t0);a.gain.linearRampToValueAtTime(.025,t0+.04);a.gain.exponentialRampToValueAtTime(.0005,t0+3.5);o.connect(a);a.connect(g);o.start(t0);o.stop(t0+3.6);VIS.mus.tm=setTimeout(bell,2600+Math.random()*2800);};
    VIS.mus={os,g,tm:setTimeout(bell,1500)};}
  else if(VIS.mus){const m=VIS.mus;VIS.mus=null;clearTimeout(m.tm);m.g.gain.cancelScheduledValues(AC.currentTime);m.g.gain.setValueAtTime(m.g.gain.value,AC.currentTime);m.g.gain.linearRampToValueAtTime(0,AC.currentTime+4);setTimeout(()=>m.os.forEach(o=>{try{o.stop();}catch(e){}}),4300);}}
function platStep(dt){
  const riding=inPlat();
  if(PL.dir<0){PL.off=Math.max(-8.8,PL.off-1.05*dt);if(PL.off<-2.4){if(PL.hx===HATCH)scrape();PL.hx=Math.max(0,PL.hx-1.5*dt);}if(PL.off<=-8.8&&PL.hx<=0){PL.dir=0;motor(false);if(P.world==='lake'&&PL.dest!=='bunker'&&VIS.st===0){VIS.st=1;VIS.t=-1.4;visMusic(true);burst(1800,3,.08,.12);}}}
  else if(PL.dir>0){if(PL.hx<HATCH)PL.hx=Math.min(HATCH,PL.hx+1.5*dt);else{PL.off=Math.min(0,PL.off+1.05*dt);if(PL.off>=0){PL.dir=0;motor(false);}}}
  dynOff.plat[1]=PL.off;dynOff.hatch[0]=PL.hx;platCols.forEach(c=>{c.c[1]=c.b0+PL.off;c.c[4]=c.b1+PL.off;});
  if(riding&&PL.dest==='bunker'){if(P.world==='lake'&&PL.off<-5.2){P.world='bunker';P.x-=PLX;P.z-=PLZ;cols=worlds.bunker.cols;}else if(P.world==='bunker'&&PL.off>-5.2){P.world='lake';P.x+=PLX;P.z+=PLZ;cols=worlds.lake.cols;}}
  if(riding){P.y=-2.8+PL.off;P.vy=0;P.ground=true;if(PL.dir){const ox=P.world==='lake'?PLX:0,oz=P.world==='lake'?PLZ:0;P.x=Math.max(-6.42+ox,Math.min(-4.68+ox,P.x));P.z=Math.max(-4.42+oz,Math.min(-2.68+oz,P.z));}}
}

/* ---------------------------------------------------------------- input */
const keys={};let started=false,locked=false,drag=false,muted=false,typing=false,paused=false,pauseAt=0;
const $=id=>document.getElementById(id),startEl=$('start'),capEl=$('cap'),hintEl=$('hint'),useEl=$('use'),termEl=$('term'),tout=$('tout'),tin=$('tin');
addEventListener('keydown',e=>{if(paused){if(e.code==='Escape'&&performance.now()-pauseAt>350){e.preventDefault();resume();}return;}
  if(typing){if(e.code==='Escape')closeModal();else if(modal==='note'&&(e.code==='KeyE'||e.code==='Enter')){e.preventDefault();closeModal();}else if(modal==='clock'){const k={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowUp:[1,0],ArrowDown:[-1,0]}[e.code];if(k){e.preventDefault();CK.h=(CK.h+k[0]+11)%12+1;CK.m=(CK.m+k[1]+60)%60;clockDraw();clockCheck();}}return;}keys[e.code]=true;
  if(e.code==='KeyF'){strike();}
  if(e.code==='KeyM'){muted=!muted;if(master)master.gain.value=muted?0:.85;}
  if(e.code==='Escape'&&started){e.preventDefault();pauseOpen();return;}
  if((e.code==='KeyE'||e.code==='Enter')&&canUse()){e.preventDefault();use();}
  if(started&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();});
addEventListener('keyup',e=>{keys[e.code]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const look=(dx,dy,s)=>{if(seq)return;P.yaw-=dx*s;P.pitch=Math.max(-1.35,Math.min(1.35,P.pitch-dy*s));};
function grab(){try{const r=cv.requestPointerLock&&cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{});}catch(e){}}
document.addEventListener('pointerlockchange',()=>{const was=locked;locked=document.pointerLockElement===cv;if(was&&!locked&&started&&!typing&&!paused)pauseOpen();hintEl.style.opacity=(!locked&&started&&!touchUsed&&!typing&&!paused)?.8:0;});
function begin(d){if(started)return;started=true;startEl.style.display='none';$('pbtn').style.display='block';spawn(d);audioInit();grab();
  setTimeout(()=>caption(INT.st===1?'huh? where am i? i can\'t see a thing...':d===1?'the mall is closed for the day.':d===2?'one road in.':d===3?'it is still night.':d===5?'running water, close by.':d===6?'the fire is nearly out.':d===7?'the last bus has gone.':d===8?'a house alone in the grass.':d===4?'RAMOS.':d===9?'the street is quiet.':d===14?'the snow will not stop.':''),1800);if(d===3)seen.dome=1;setTimeout(()=>{if(!locked&&!touchUsed)hintEl.style.opacity=.8;},1200);}
startEl.querySelectorAll('[data-d]').forEach(el=>el.addEventListener('click',e=>{e.stopPropagation();FREE=true;const s=saveRead();KS.ghost=s?s.got.map(Boolean):KEYS.map(()=>false);KS.got.fill(false);KS.n=KS.ghost.filter(Boolean).length;KS.clock=!!(s&&s.clock);KS.bg=!!(s&&s.bg);begin(+el.dataset.d);}));
cv.addEventListener('mousedown',()=>{if(!started||typing||paused)return;if(canUse()&&locked){use();return;}if(!locked)grab();drag=true;});
addEventListener('mouseup',()=>{drag=false;});
addEventListener('mousemove',e=>{if(!started||typing||paused)return;if(locked)look(e.movementX,e.movementY,.0023);else if(drag)look(e.movementX,e.movementY,.005);});
let touchUsed=false,tMove=null,tLook=null,stick=[0,0];
cv.addEventListener('touchstart',e=>{touchUsed=true;hintEl.style.opacity=0;for(const t of e.changedTouches){if(t.clientX<innerWidth*.45&&!tMove)tMove={id:t.identifier,x:t.clientX,y:t.clientY};else if(!tLook)tLook={id:t.identifier,x:t.clientX,y:t.clientY};}e.preventDefault();},{passive:false});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches){if(tMove&&t.identifier===tMove.id){stick=[Math.max(-1,Math.min(1,(t.clientX-tMove.x)/50)),Math.max(-1,Math.min(1,(t.clientY-tMove.y)/50))];}
  else if(tLook&&t.identifier===tLook.id){look(t.clientX-tLook.x,t.clientY-tLook.y,.006);tLook.x=t.clientX;tLook.y=t.clientY;}}e.preventDefault();},{passive:false});
const tEnd=e=>{for(const t of e.changedTouches){if(tMove&&t.identifier===tMove.id){tMove=null;stick=[0,0];}if(tLook&&t.identifier===tLook.id)tLook=null;}};
cv.addEventListener('touchend',tEnd);cv.addEventListener('touchcancel',tEnd);
useEl.addEventListener('click',()=>{if(canUse())use();});
let capTm=0;function caption(s){if(!s)return;capEl.textContent=s;capEl.style.opacity=1;clearTimeout(capTm);capTm=setTimeout(()=>capEl.style.opacity=0,6500);}
// the computer
const nearTV=()=>P.world==='lake'&&P.y<-9&&P.x<3&&Math.hypot(P.x+6.1,P.z-1.2)<2.4;
function target(){if(!started||typing||seq||paused||ALN.st)return null;if(INT.st===1)return INT.t>8.5?'intro':null;if(WD.st===3)return'wish';if(WD.lock)return null;if(P.world==='mall'&&!wdOpen()&&Math.abs(P.y-10)<.6&&Math.abs(P.x-50.7)<1.3&&P.z>21.6&&P.z<24)return'bkdoor';if(P.world==='lake'&&AG.jam&&P.y>-.5&&Math.hypot(P.x-6.4,P.z)<1.3)return'jam';if(P.world==='night'&&Math.abs(P.y-MCP[1]+.76)<1&&Math.hypot(P.x-MCP[0]+.6,P.z-MCP[2]-.35)<1.5)return'tbook';
  if(P.world==='vault'&&!PYR.on&&Math.hypot(P.x,P.z)<1.9)return'pyr';
  if(P.world==='taxi'){if(TX.st==='open'&&TX.door>.85&&Math.hypot(P.x-TX.dw[0],P.z-TX.dw[1])<2.6)return'txin';if(TX.st==='there'&&TX.door>.85)return'txout';}
  if(P.world==='sub'&&zone==='goth'&&Math.hypot(P.x+6.4,P.z-16.85)<1.2)return'journal';if(P.world==='sub'&&zone==='goth'&&Math.hypot(P.x+6.05,P.z-14.2)<1.4)return'gcomp';if(P.world==='ufo'&&Math.abs(P.x)<1.1&&P.z>-4.4&&P.z<-3.3&&P.y<.5)return'hand';
  if(P.world==='bunker'&&P.x>150){if(!dispensed&&Math.hypot(P.x-(MX-2.2),P.z-MZ)<3.4)return'gum';if(dispensed&&capT>=1.2&&Math.hypot(P.x-(MX-3.5),P.z-(MZ+.4))<2.6)return'capsule';}
  if((P.world==='lake'||P.world==='bunker')&&!PL.dir&&inPlat())return'computer';
  if(P.world==='lake'){if(nearTV())return'tv';if(P.y>-.5&&Math.hypot(P.x+1.55,P.z+3.5)<1.5)return'note';}
  if(P.world==='mall'&&P.y>14){if(!bankOpen&&Math.hypot(P.x-38.3,P.z-32)<1.7)return'bdoor';if(!solved&&Math.hypot(P.x-13.4,P.z-27)<1.7)return'gclock';}
  if(P.world==='cabin'&&ST.wolf&&!ST.open&&Math.hypot(P.x-3.1,P.z)<1.5)return'cdoor';
  if(nearKey()>=0)return'key';if(P.world==='mall'&&P.y>14&&Math.hypot(P.x-21.1,P.z-39.4)<2.2)return'vault';
  if(P.world==='night'&&zone==='library'){if(LT.on)for(let i=0;i<4;i++)if(!CND[i]&&Math.hypot(P.x-CPOS[i][0],P.z-CPOS[i][2])<1.9&&Math.abs(P.y-LF)<1)return'candle';if(!LP.open&&Math.abs(P.y-LF)<1&&Math.hypot(P.x-(LX1-1),P.z-DZ)<2)return'ldoor';}
  if(P.world==='inlet'&&!HIDE.wdoor&&Math.hypot(P.x,P.z+.6)<1.6)return'wdoor';
  return null;}
function openCabin(){ST.open=true;ST.flash=0;ST.shake=0;HIDE.cdoor=HIDE.wolf=HIDE.cstorm=true;HIDE.subview=false;cdoorCols.forEach(q=>{q.c[1]=q.c[4]=-999;});burst(300,.8,.5,.35,'lowpass');burst(1800,2,.25,.08);setTimeout(()=>caption('the rain has stopped.'),1200);}
function openCellar(){HIDE.wdoor=true;HIDE.wdoorOpen=false;wdoorCol[1]=wdoorCol[4]=-999;burst(300,.8,.5,.35,'lowpass');burst(1500,2,.3,.08);}
function lightCandle(){let b=-1,bd=9;for(let i=0;i<4;i++){const d=Math.hypot(P.x-CPOS[i][0],P.z-CPOS[i][2]);if(!CND[i]&&d<bd){bd=d;b=i;}}if(b<0)return;CND[b]=true;HIDE['cf'+b]=false;burst(1400,2,.15,.1);}
function libDoor(){const n=CND.filter(Boolean).length;if(KS.got[[6,7,8,9,4][n]]){caption('the door no longer answers to '+['no candles','one candle','two candles','three candles','four candles'][n]+'.');burst(140,.8,.3,.3,'lowpass');return;}lpOpen([10,11,12,13,8][n]);burst(180,.8,.7,.4,'lowpass');burst(900,2,.3,.08);}
const LABEL={jam:'E — try the back door',wish:'E — "to dream again."',bkdoor:'E — try the door',tbook:'E — read the journal',intro:'F — strike your lighter',pyr:'E — touch the pyramid',txin:'E — get in',txout:'E — get out',journal:'E — read the journal',gcomp:'E — use the computer',hand:'E — place your hand on the print',key:'E — take the key',vault:'E — the vault',candle:'E — light the candle',ldoor:'E — open the front door',wdoor:'E — open the door',cdoor:'E — open the door',computer:'E — use the computer',note:'E — read the note',bdoor:'E — open the door',gclock:'E — set the clock',gum:'E — turn the crank',capsule:'E — open the capsule'};
const canUse=()=>!!target();
function openModal(m,el){typing=true;modal=m;for(const k in keys)keys[k]=false;stick=[0,0];try{document.exitPointerLock&&document.exitPointerLock();}catch(e){}el.style.display='block';hintEl.style.opacity=0;}
function closeModal(){if(modal==='term'){termClose();return;}$('note').style.display='none';$('clk').style.display='none';typing=false;modal=null;if(!touchUsed)hintEl.style.opacity=.8;}
function openBank(){bankOpen=true;if(!KS.bg){KS.bg=true;BG.armed=1;}HIDE.bdoor=true;HIDE.bdoorOpen=false;bdoorCol[1]=bdoorCol[4]=-999;burst(300,.8,.25,.3,'lowpass');burst(1400,2,.06,.12);}
function solve(q){solved=true;KS.clock=true;if(q){CK.h=11;CK.m=11;HIDE.gcA=true;HIDE.gcB=false;HIDE.gcDoor=true;HIDE.gcOpen=false;gcCol[1]=gcCol[4]=-999;return;}HIDE.gcA=true;HIDE.gcB=false;HIDE.gcDoor=true;HIDE.gcOpen=false;gcCol[1]=gcCol[4]=-999;
  if(AC&&AC.state==='running'){const t0=AC.currentTime+.1;[523.3,659.3,784,1046.5].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t0+i*.45);g.gain.linearRampToValueAtTime(.09,t0+i*.45+.02);g.gain.exponentialRampToValueAtTime(.0005,t0+i*.45+2.4);o.connect(g);g.connect(master);o.start(t0+i*.45);o.stop(t0+i*.45+2.5);});}}
const fadeEl=$('fade');
function dispense(kind){const av=[];if(!KS.got[0]||!KS.got[1])av.push('fall');if(!KS.got[3])av.push('sleep');if(!KS.got[5])av.push('taxi');if(!KS.got[2])av.push('flash');if(!kind&&!av.length){caption('the machine is empty.');burst(950,4,.05,.22);return;}dispensed=true;capT=0;capKind=kind||av[Math.random()*av.length|0];HIDE.capsule=capKind!=='fall';HIDE.capsuleR=capKind!=='sleep';HIDE.capsuleW=capKind!=='flash';HIDE.capsuleG=capKind!=='taxi';for(let i=0;i<5;i++)setTimeout(()=>burst(950,4,.05,.22),i*120);setTimeout(()=>{burst(2600,2,.08,.18);burst(180,.8,.2,.3,'lowpass');},750);setTimeout(()=>burst(1500,3,.05,.2),1150);}
function startFall(){HIDE.capsule=HIDE.capsuleR=HIDE.capsuleW=HIDE.capsuleG=true;burst(1200,1,.1,.2);if(capKind==='taxi'){seq={t:0,s:40};fadeEl.style.background='#000';burst(600,.4,3,.35);burst(300,.5,3.5,.3);return;}if(capKind==='sleep'){seq={t:0,s:10};return;}if(capKind==='flash'){seq={t:0,s:20};fadeEl.style.background='#fff';burst(3000,.5,.9,.3,'highpass');burst(200,.6,.7,.4,'lowpass');return;}seq={t:0,s:0};tfloorCol[1]=tfloorCol[4]=-999;burst(90,.7,1.6,.6,'lowpass');}
function seqStep(dt){const s=seq;s.t+=dt;
  if(s.s===0){dynOff.tfloor[1]-=(3+s.t*34)*dt;P.pitch+=(1.25-P.pitch)*Math.min(1,dt*2.2);
    if(P.y<MY-14||s.t>3){s.s=1;s.t=0;P.world='deep';cols=worlds.deep.cols;P.x=0;P.z=0;P.y=-3;P.eye=-3;P.vy=0;zone='deep';snapFog();burst(320,.4,1.4,.55,'lowpass');burst(1700,.5,.6,.22);}}
  else if(s.s===1){P.y-=2.3*dt;P.eye=P.y;P.pitch+=(1.32-P.pitch)*Math.min(1,dt*2);P.yaw+=.1*dt;fadeEl.style.opacity=Math.max(0,Math.min(1,(s.t-4.5)/6.5));
    if(s.t>12.5){s.s=2;s.t=0;spawn(5);P.eh=.28;P.pitch=.55;}}
  else if(s.s===30){fadeEl.style.opacity=Math.min(1,s.t/.8);if(s.t>1.4){s.s=31;s.t=0;if(s.d==='vault')enterVault();else spawn(s.d);}}
  else if(s.s===32){fadeEl.style.opacity=Math.max(0,Math.min(1,(s.t-1)/1.6));if(s.t>3.2){const sn=Object.assign({},seen);resetRun();seen.mall=1;if(!FREE)saveWrite({v:1,fresh:true,got:KS.got,clock:KS.clock,bg:KS.bg});s.s=31;s.t=0;seq=s;setTimeout(()=>caption(KS.ghostTaken?'the mall again.':KS.n>=KEYS.length?'ten keys. the vault.':'the mall again. older.'),1200);KS.ghostTaken=false;}}
  else if(s.s===40){fadeEl.style.opacity=Math.min(1,s.t/2.2);if(s.t>3.2){s.s=31;s.t=0;spawn(14);setTimeout(()=>caption('the snow will not stop.'),1500);}}
  else if(s.s===34){fadeEl.style.opacity=1;if(s.t>2.6){enterUfo();s.s=15;s.t=0;}}
  else if(s.s===15){fadeEl.style.opacity=Math.max(0,1-s.t/3.5);if(s.t>2.2)P.pitch+=(.05-P.pitch)*Math.min(1,dt*.9);if(s.t>5.5){fadeEl.style.opacity=0;seq=null;}}
  else if(s.s===33)crashStep(s,dt);
  else if(s.s===31){fadeEl.style.opacity=Math.max(0,1-s.t/2.2);if(s.t>2.2){fadeEl.style.opacity=0;seq=null;}}
  else if(s.s===20){fadeEl.style.opacity=Math.min(1,s.t/.22);if(s.t>1.6){s.s=21;s.t=0;spawn(7);}}
  else if(s.s===21){fadeEl.style.opacity=Math.max(0,1-Math.max(0,s.t-.8)/6.5);if(s.t>7.4){fadeEl.style.opacity=0;fadeEl.style.background='#000';seq=null;}}
  else if(s.s===10){fadeEl.style.opacity=Math.min(1,s.t/2.4);P.pitch+=(-.9-P.pitch)*Math.min(1,dt*.9);P.eh+=(.35-P.eh)*Math.min(1,dt*1.3);if(s.t>4){s.s=2;s.t=0;spawn(6);P.eh=.3;P.eye=P.y;P.pitch=1.05;}}
  else{fadeEl.style.opacity=Math.max(0,1-Math.max(0,s.t-1.5)/5);P.pitch+=(0-P.pitch)*Math.min(1,dt*.45);if(s.t>6.6){fadeEl.style.opacity=0;seq=null;}}}
const CK={h:3,m:33,drag:null},ckc=$('clkc'),ckx=ckc.getContext('2d');
function clockDraw(){const x=ckx,c=130;x.clearRect(0,0,260,260);x.fillStyle='#3d2513';x.beginPath();x.arc(c,c,128,0,7);x.fill();x.fillStyle='#a8873a';x.beginPath();x.arc(c,c,118,0,7);x.fill();x.fillStyle='#d9d0b4';x.beginPath();x.arc(c,c,108,0,7);x.fill();
  x.fillStyle='#2a2118';x.font='bold 17px Georgia,serif';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i*Math.PI/6;x.fillText(i,c+Math.sin(a)*90,c-Math.cos(a)*90);}
  for(let i=0;i<60;i++){const a=i*Math.PI/30;x.fillRect(c+Math.sin(a)*104-1,c-Math.cos(a)*104-1,2,2);}
  const ha=(CK.h%12+CK.m/60)*Math.PI/6,ma=CK.m*Math.PI/30;x.strokeStyle='#1b1510';x.lineCap='round';x.lineWidth=7;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(ha)*56,c-Math.cos(ha)*56);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(ma)*92,c-Math.cos(ma)*92);x.stroke();x.fillStyle='#a8873a';x.beginPath();x.arc(c,c,6,0,7);x.fill();}
function clockCheck(){if(CK.h===11&&CK.m===11&&!solved){solve();setTimeout(()=>{if(modal==='clock')closeModal();},900);}}
function clockPt(e){const r=ckc.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*260-130,py=(e.clientY-r.top)/r.height*260-130,d=Math.hypot(px,py);let a=Math.atan2(px,-py);if(a<0)a+=6.28318;
  if(!CK.drag)CK.drag=d<62?'h':'m';if(CK.drag==='m')CK.m=Math.round(a/(Math.PI/30))%60;else{let h=Math.round((a/(Math.PI/6))-CK.m/60);h=((h%12)+12)%12;CK.h=h===0?12:h;}clockDraw();}
ckc.addEventListener('pointerdown',e=>{e.preventDefault();CK.drag=null;try{ckc.setPointerCapture(e.pointerId);}catch(_){}clockPt(e);});
ckc.addEventListener('pointermove',e=>{if(CK.drag)clockPt(e);});
const ckUp=()=>{if(CK.drag){CK.drag=null;clockCheck();}};ckc.addEventListener('pointerup',ckUp);ckc.addEventListener('pointercancel',ckUp);
$('note').addEventListener('click',closeModal);
function use(){const g=target();if(!g)return;if(g==='wish'){WD.st=4;WD.t=0;caption('"to dream again."');return;}if(g==='bkdoor'){burst(160,2,.12,.2,'lowpass');burst(1200,6,.05,.05);caption('it\'s locked.');return;}if(g==='tv'){tvOn=!tvOn;HIDE.tv=!tvOn;burst(2200,1,.05,.2);burst(120,.8,.12,.25,'lowpass');}else if(g==='note'){$('note').querySelector('.paper').innerHTML=capsSpent()?"You can't hide.":'Hey, I\'ve got the <i>elevator</i> set up.<br>Hide if you hear footsteps.'+((VISITS[2]||0)>=2?'<br><br><span style="font-size:.8em;opacity:.75">the old pumps still answer to his name, RAMOS</span>':'');openModal('note',$('note'));}else if(g==='bdoor')openBank();else if(g==='cdoor')openCabin();else if(g==='wdoor')openCellar();else if(g==='key')takeKey();else if(g==='vault')tryVault();else if(g==='candle')lightCandle();else if(g==='ldoor')libDoor();else if(g==='gclock'){clockDraw();openModal('clock',$('clk'));}else if(g==='gum')dispense();else if(g==='hand')crashStart();else if(g==='txin')txBoard();else if(g==='jam'){burst(180,.8,.25,.35,'lowpass');burst(900,3,.08,.1);caption('it won\'t open. it always used to.');}else if(g==='tbook'){$('note').querySelector('.paper').innerHTML='NOV 7th -<br>I FOUND IF YOU LIGHT A DIFFERENT AMOUNT OF CANDLES AND OPEN THE MAIN DOOR, IT LEADS TO A DIFFERENT PLACE ENTIRELY.<br>I HOPE I CAN FIND MY WAY BACK<br>- T'+((VISITS[3]||0)>=2?'<br><br>NOV 9th - NONE FOR THE CITY. ONE FOR THE MALL AT CLOSING. TWO FOR THE WATER. THREE FOR WHAT LIES BEHIND THE MALL. ALL FOUR FOR THE HOUSE IN THE GRASS.':'');openModal('note',$('note'));}else if(g==='intro'){if(!LT.on)strike();}else if(g==='pyr')pyTouch();else if(g==='txout')txExit();else if(g==='journal'){$('note').querySelector('.paper').innerHTML='oct 8th,<br>watched too much x-files.<br>worried <i>ALIENS</i> will get me.<br>sigh.';openModal('note',$('note'));}else if(g==='capsule')startFall();else termOpen();}
let TM='house';
const capsSpent=()=>[0,1,2,3,5].every(i=>KS.got[i]),candSpent=()=>[4,6,7,8,9].every(i=>KS.got[i]);let termDead=0;
function termOff(){termDead=1;tout.style.visibility='hidden';tin.parentNode.style.visibility='hidden';tin.blur();burst(2200,1,.05,.25);burst(90,.8,.5,.35,'lowpass');setTimeout(()=>{termDead=0;tout.textContent='';tout.style.visibility=tin.parentNode.style.visibility='';burst(1800,2,.08,.15);if(modal==='term'){say('HOUSE SYSTEM\nREADY. type HELP.');tin.value='';tin.focus();}},3000);}
const say=s=>{tout.textContent+=s+'\n';tout.scrollTop=tout.scrollHeight;};
function termOpen(){if(termDead)return;modal='term';typing=true;for(const k in keys)keys[k]=false;stick=[0,0];try{document.exitPointerLock&&document.exitPointerLock();}catch(e){}
  termEl.style.display='block';hintEl.style.opacity=0;const tm=P.world==='sub'?'goth':'house';if(tm!==TM){TM=tm;tout.textContent='';}if(!tout.textContent)say(TM==='goth'?'C:\\>  nobody else uses this.':'HOUSE SYSTEM\nREADY. type HELP.');tin.value='';setTimeout(()=>tin.focus(),30);}
function termClose(){modal=null;typing=false;termEl.style.display='none';tin.blur();if(!touchUsed)hintEl.style.opacity=.8;}
function command(raw){if(termDead)return;const c=raw.trim().toLowerCase();say('> '+raw.trim());
  if(!c)return;
  if(TM==='goth'){if(c==='help'||c==='?')say('DIR   TYPE <file>   RUN <program>   EXIT');else if(c==='dir'||c==='ls')say('ALIENS.EXE    DIARY.TXT    MIXTAPE.WAV');
    else if(/^type\s+diary/.test(c)||c==='diary.txt')say('they took the door off my room.\nnobody comes down here anymore.\nsometimes i see the light at the end of the hall.');
    else if(/mixtape/.test(c))say('the file is empty.');else if(c==='exit'||c==='quit'||c==='bye')termClose();
    else if(c==='aliens'||c==='aliens.exe'||c==='run aliens'||c==='run aliens.exe'){say('ALIENS.EXE\nconnecting.');setTimeout(()=>say('.'),500);setTimeout(()=>say('they can see you.'),1100);setTimeout(()=>{termClose();alnStart();},2000);}
    else say('bad command or file name.');return;}
  if(c==='help'||c==='?')say('DIR   TIME   WHO   TYPE <file>   EXIT');
  else if(c==='dir'||c==='ls')say('README.TXT    HOUSE.LOG    ELEVATOR.COM');
  else if(c==='time'||c==='date')say('the clock has not been set.');
  else if(c==='who')say('0 users. nobody is home.');
  else if(/^type\s+readme/.test(c)||c==='readme'||c==='readme.txt')say('the house is kept ready.\nnobody lives in it.\neverything you need is downstairs.');
  else if(/^type\s+house/.test(c)||c==='house.log')say('front door ........ open\nroad .............. clear\nbasement .......... occupied (1)\npump house ........ RAMOS');
  else if(c==='elevator'||c==='elevator.com'||c==='run elevator'||c==='ramos'){const up=PL.off<-1;if(!up&&(c==='ramos'?capsSpent():candSpent())){termOff();return;}if(!up)PL.dest=c==='ramos'?'bunker':'lake';if(c==='ramos'&&!up)say('RAMOS.\naccess granted.');say(up?'going up.':'going down.');setTimeout(()=>{termClose();elevator();},up||c!=='ramos'?700:1500);}
  else if(c==='exit'||c==='quit'||c==='bye')termClose();
  else say('bad command.');}
tin.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){command(tin.value);tin.value='';}else if(e.key==='Escape')termClose();});
tin.addEventListener('keyup',e=>e.stopPropagation());

// pause menu, and the way back to the title screen
const pauseEl=$('pause'),COL0={gc:[gcCol[1],gcCol[4]],bd:[bdoorCol[1],bdoorCol[4]],tf:[tfloorCol[1],tfloorCol[4]]},HIDE0=Object.assign({},HIDE);
function pauseOpen(){if(!started||paused)return;if(typing)closeModal();paused=true;pauseAt=performance.now();for(const k in keys)keys[k]=false;stick=[0,0];drag=false;try{document.exitPointerLock&&document.exitPointerLock();}catch(e){}
  $('pmute').textContent=muted?'sound: off':'sound: on';pauseEl.style.display='flex';hintEl.style.opacity=0;}
function resume(){if(!paused)return;paused=false;pauseEl.style.display='none';if(!touchUsed){grab();setTimeout(()=>{if(!locked&&started&&!paused&&!typing)hintEl.style.opacity=.8;},600);}}
function toTitle(){if(typing)closeModal();paused=false;started=false;seq=null;pauseEl.style.display='none';termEl.style.display='none';$('pbtn').style.display='none';fadeEl.style.opacity=0;capEl.style.opacity=0;hintEl.style.opacity=0;useEl.style.opacity=0;useEl.style.pointerEvents='none';
  resetRun();menuShow(false);startEl.style.display='flex';}
function resetRun(){PL.off=0;PL.dir=0;PL.hx=HATCH;PL.dest='lake';dynOff.plat[1]=0;dynOff.hatch[0]=HATCH;dynOff.tfloor[1]=0;dynOff.capsule[0]=dynOff.capsule[1]=0;platCols.forEach(c=>{c.c[1]=c.b0;c.c[4]=c.b1;});
  solved=false;bankOpen=false;tvOn=true;dispensed=false;capT=0;capKind='fall';sealed=false;crawlCol[1]=crawlCol[4]=-999;fadeEl.style.background='#000';GH.a=0;GH.st='wait';GH.t=4;LT.on=false;LP.open=false;alnReset();txReset();PYR.on=false;APP.on=0;APP.ck=0;APP.cd=25;CKD.st=0;MC.st=0;HIDE.mcf=false;HIDE.msmk=true;HIDE.camoff=false;visMusic(false);for(const k in dynFade)delete dynFade[k];BG.st=0;BG.armed=0;INT.st=0;INT.b=1;INT.a=1;pyEl.style.display='none';CND.fill(false);VIS.st=0;VIS.t=0;dynOff.bcar[2]=150;wdoorCol[1]=wdoorY[0];wdoorCol[4]=wdoorY[1];ST.t=0;ST.wolf=false;ST.open=false;cdoorCols.forEach(q=>{q.c[1]=q.a;q.c[4]=q.b;});ST.flash=0;ST.shake=0;ST.jolt=9;dynOff.cdoor[0]=0;Object.assign(HIDE,HIDE0);gcCol[1]=COL0.gc[0];gcCol[4]=COL0.gc[1];bdoorCol[1]=COL0.bd[0];bdoorCol[4]=COL0.bd[1];tfloorCol[1]=COL0.tf[0];tfloorCol[4]=COL0.tf[1];
  HIDE.ltree=null;CK.h=3;CK.m=33;for(const k in seen)delete seen[k];WD.st=0;WD.lock=false;WD.pose=-1;WD.talk=0;WD.lt=-1;IL.armed=false;if(WG.st===1){WG.st=0;}tout.textContent='';motor(false);if(KS.clock)solve(1);spawn(1);}
$('pres').addEventListener('click',resume);{const fb=document.createElement('button');fb.textContent='forget the keys';fb.style.opacity=.6;$('pexit').after(fb);fb.addEventListener('click',()=>{if(fb.dataset.sure){KS.got.fill(false);KS.n=0;KS.clock=false;keySave();delete fb.dataset.sure;fb.textContent='forget the keys';toTitle();}else{fb.dataset.sure=1;fb.textContent='sure? press again';setTimeout(()=>{delete fb.dataset.sure;fb.textContent='forget the keys';},3000);}});}$('pexit').addEventListener('click',toTitle);$('pbtn').addEventListener('click',e=>{e.stopPropagation();pauseOpen();});
$('pmute').addEventListener('click',()=>{muted=!muted;if(master)master.gain.value=muted?0:.85;$('pmute').textContent=muted?'sound: off':'sound: on';});
/* ---------------------------------------------------------------- sound */
let AC=null,master=null,white=null,motorG=null,hissG=null;const G={};
const ZNAMES=['mall','corr','bank','out','house','b1','b2','store','crawl','dome','bunker','sewer','theatre','deep','forest','tomb','cabin','library','terminal','dart','field','junk','sub','subhouse','goth','jungle','town','market','lmall','gamestore','lastshop','flats','cellar','inlet','dawnlot','clubhouse','school','vault','ufo','taxi','txtown'];let riverG=null,chatG=null,chatLv=0,filmT=0;const KS={n:0,got:KEYS.map(()=>false)};try{const s=JSON.parse(localStorage.getItem('dw-keys')||'null');if(s&&s.length===KEYS.length){KS.got=s.map(Boolean);KS.n=KS.got.filter(Boolean).length;}}catch(e){}
const keyEl=document.createElement('div');keyEl.style.cssText='position:fixed;left:14px;top:12px;z-index:3;font:inherit;font-size:12px;letter-spacing:.2em;color:#e8c890;opacity:.85;pointer-events:none;display:none';document.body.appendChild(keyEl);
function keySave(){}
function keyStep(t){keyEl.style.display=started&&KS.n>0?'block':'none';keyEl.textContent='keys  '+KS.n+' / '+KEYS.length;KEYS.forEach((k,i)=>{const gh=FREE&&KS.ghost&&KS.ghost[i];HIDE['key'+i]=KS.got[i]||gh;if(!dynOff['gkey'+i])dynOff['gkey'+i]=dynOff['key'+i];HIDE['gkey'+i]=!gh||KS.got[i];dynOff['key'+i][1]=.06*Math.sin(t*1.7+i)+(gh?.04*Math.sin(t*3.1+i):0);});dynOff.pyr[1]=.05*Math.sin(t*.8);const cs=candSpent();if(HIDE.ltree!==cs){HIDE.ltree=HIDE.lhillA=cs;HIDE.lhillB=!cs;LTC.forEach(c=>{c[1]=cs?-999:0;c[4]=cs?-998:3;});}}
function nearKey(){for(let i=0;i<KEYS.length;i++){const k=KEYS[i];if(!KS.got[i]&&k[0]===P.world&&Math.hypot(P.x-k[1],P.z-k[3])<k[4]&&Math.abs(P.y+1.2-k[2])<2.6)return i;}return-1;}
function takeKey(){const i=nearKey();if(i<0)return;
  if(FREE&&KS.ghost&&KS.ghost[i]){KS.got[i]=true;KS.ghostTaken=true;burst(1600,8,.7,.1);burst(2400,10,.9,.06);if(P.world==='ufo'){caption('a ghost of a key you already hold.');return;}caption('a ghost of a key you already hold.');seq={t:0,s:32};fadeEl.style.background='#000';return;}
  KS.ghostTaken=false;KS.got[i]=true;KS.n++;keySave();if(FREE){KS.ghost=KS.ghost||KEYS.map(()=>false);KS.ghost[i]=true;const s=saveRead()||{v:1,fresh:true,got:KEYS.map(()=>false)};s.got[i]=true;saveWrite(s);}burst(2200,8,.5,.2);burst(3300,10,.7,.14);if(P.world==='ufo'){caption('a key. '+KS.n+' of '+KEYS.length+'.');return;}caption(KS.n>=KEYS.length?'the last key.':'a key. '+KS.n+' of '+KEYS.length+'.');seq={t:0,s:32};fadeEl.style.background='#000';}
function tryVault(){if(KS.n<KEYS.length){caption('ten locks. you hold '+(KS.n||'no')+(KS.n===1?' key.':' keys.'));burst(140,.8,.3,.3,'lowpass');return;}seq={t:0,s:30,d:'vault'};fadeEl.style.background='#000';for(let i=0;i<10;i++)setTimeout(()=>burst(1800,6,.05,.14),i*110);setTimeout(()=>burst(70,.7,1.6,.6,'lowpass'),1100);}
function enterVault(){P.world='vault';cols=worlds.vault.cols;P.x=0;P.y=0;P.z=34;P.eye=0;P.vy=0;P.yaw=0;P.pitch=0;zone='vault';snapFog();}
const LT={on:false,f:1,sp:9},CND=[false,false,false,false],DLA=new Float32Array(20);
const ltEl=document.createElement('canvas');ltEl.width=24;ltEl.height=44;ltEl.style.cssText='position:fixed;right:16%;bottom:0;width:13vh;height:24vh;image-rendering:pixelated;z-index:2;pointer-events:none;display:none';document.body.appendChild(ltEl);const ltX=ltEl.getContext('2d');
const ltBtn=document.createElement('button');ltBtn.textContent='lighter';ltBtn.style.cssText='position:fixed;right:12px;bottom:12px;z-index:4;font:inherit;font-size:12px;letter-spacing:.15em;color:#e8c890;background:rgba(20,12,4,.6);border:1px solid #6b4a1f;padding:.6em .9em;display:none';document.body.appendChild(ltBtn);ltBtn.addEventListener('click',e=>{e.stopPropagation();strike();});
function strike(){if(!started||paused||typing||seq)return;LT.on=!LT.on;if(LT.on){LT.sp=0;const ag=1-KS.n*.03;burst(3200*ag,6,.03,.2);setTimeout(()=>burst(3600*ag,6,.03,.16),55);setTimeout(()=>burst(900*ag,1,.12+KS.n*.01,.12),115);if(KS.n>=6&&Math.random()<.3)setTimeout(()=>burst(2800*ag,6,.03,.12),260);}else burst(600,1,.06,.08);}
function snuff(why){LT.on=false;burst(500,.7,.35,.25,'lowpass');if(!seen['snuff'+why]){seen['snuff'+why]=1;caption(why==='g'?'something put it out.':'the wind takes the flame.');}}
function lighterStep(dt,t){if(LT.w!==P.world){LT.w=P.world;LT.on=false;}{const mv=P.ph-(LT.pph||0);LT.pph=P.ph;let dy=P.yaw-(LT.py===undefined?P.yaw:LT.py);LT.py=P.yaw;if(dy>3)dy-=6.283;if(dy<-3)dy+=6.283;LT.sw=(LT.sw||0)+(Math.max(-18,Math.min(18,dy*260))-(LT.sw||0))*Math.min(1,dt*6);LT.bob=(LT.bob||0)+((mv>0?1:0)-(LT.bob||0))*Math.min(1,dt*4);
    ltEl.style.transform=`translate(${(LT.sw+Math.sin(P.ph)*7*LT.bob).toFixed(1)}px,${(Math.abs(Math.cos(P.ph))*9*LT.bob+(1-LT.bob)*Math.sin(t*1.3)*2).toFixed(1)}px) rotate(${(LT.sw*.25+Math.sin(P.ph)*1.6*LT.bob).toFixed(2)}deg)`;}ltBtn.style.display=started&&touchUsed&&!paused?'block':'none';ltEl.style.display=LT.on&&started?'block':'none';DLA.fill(0);if(!started)return;
  const LZ=ltZone();
  if(LT.on&&!paused){let p=0;if((zone==='library'||P.world==='junk')&&GH.a>.3&&Math.hypot(GH.p[0]-P.x,GH.p[2]-P.z)<15)p=.45*(1+KS.n*.15);else if((zone==='dart'&&P.x>185)||(zone==='town'&&P.x>60)||(zone==='inlet'&&P.z>8)||zone==='field')p=.1;p=Math.max(p,LZ.p);if(APP.on&&APP.a>.6&&KS.n>=5&&Math.hypot(APP.p[0]-P.x,APP.p[2]-P.z)<9)p=Math.max(p,.25);if(p&&LT.sp>.6&&Math.random()<p*dt){snuff(p>.3||LZ.g?'g':'w');}}
  LT.f+=((LZ.f0+Math.random()*LZ.fr)-LT.f)*Math.min(1,dt*LZ.fs);if(LZ.gut&&Math.random()<dt*.5)LT.f*=.35;LT.lean=LZ.lean;
  if(LT.on){DLA[0]=P.x-Math.sin(P.yaw)*.35;DLA[1]=P.eye+P.eh-.25;DLA[2]=P.z-Math.cos(P.yaw)*.35;LT.sp+=dt*2;const lit=LT.sp>.28;DLA[3]=lit?.74*LT.f*Math.min(1,(LT.sp-.28)/.25):(Math.random()<.35?.3:0);
    const x=ltX;x.clearRect(0,0,24,44);
    // the body is lit by its own flame: warm and bright near the top, falling off into the dark toward the hand
    const I=lit?LT.f*Math.min(1,(LT.sp-.28)/.25):(LT.sp<.28&&Math.random()<.4?.5:0),col=(b,lt,y)=>{const f=I*Math.pow(Math.max(0,1-(y-20)/25),1.7);return`rgb(${Math.min(255,b[0]+lt*255*f)|0},${Math.min(255,b[1]+lt*150*f)|0},${Math.min(255,b[2]+lt*60*f)|0})`;};
    for(let y=26;y<44;y++){x.fillStyle=col([30,31,35],.55,y);x.fillRect(10,y,7,1);x.fillStyle=col([40,42,47],.9,y);x.fillRect(8,y,2,1);x.fillStyle=col([20,21,24],.3,y);x.fillRect(16,y,1,1);}
    for(let y=22;y<26;y++){x.fillStyle=col([24,25,29],.75,y);x.fillRect(8,y,9,1);x.fillStyle=col([45,46,50],1.1,y);x.fillRect(8,y,1,1);}
    x.fillStyle=col([70,70,72],1.2,20);x.fillRect(14,20,3,3);x.fillStyle=col([40,40,42],.6,22);x.fillRect(14,22,3,1);
    if(LT.sp<.4){const n=LT.sp<.28?7:3;for(let i=0;i<n;i++){const a=-1.57+(Math.random()-.5)*2.4,r=2+Math.random()*(5+LT.sp*14);x.fillStyle=Math.random()<.5?'#fff6d0':'#ffb030';x.fillRect(Math.round(13+Math.cos(a)*r),Math.round(21+Math.sin(a)*r),1,1);}}
    const h=lit?Math.round((9+LT.f*6)*Math.min(1,(LT.sp-.28)/.2)):0,lean=Math.round((Math.sin(t*9)*1.2+Math.sin(t*23)*.8)*(LT.lean||1));for(let y=0;y<h;y++){const k=y/h,w=Math.max(1,Math.round((1-k)*(1-k)*5+ (k<.3?1:0))),cx=12+Math.round(lean*k);x.fillStyle=k<.25?'#fff2c0':k<.6?'#ffc040':'#ff7a18';x.fillRect(cx-(w>>1),21-y,w,1);}if(lit){x.fillStyle='#5a8cff';x.fillRect(11,21,3,1);}if(I>0){x.globalCompositeOperation='lighter';const g=x.createRadialGradient(12,15,0,12,15,12);g.addColorStop(0,`rgba(255,170,70,${.32*I})`);g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(0,2,24,28);x.globalCompositeOperation='source-over';}}
  if(P.world==='night')for(let i=0;i<4;i++)if(CND[i]){const c=CPOS[i],o=4+i*4;DLA[o]=c[0];DLA[o+1]=c[1]+.3;DLA[o+2]=c[2];DLA[o+3]=.85*(.85+.15*Math.sin(t*(9+i*2.3))*Math.sin(t*3.1+i));}}
function audioInit(){
  if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return;}
  try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){AC=null;return;}
  if(AC.state==='suspended')AC.resume().catch(()=>{});
  master=AC.createGain();master.gain.value=muted?0:.85;master.connect(AC.destination);
  ZNAMES.forEach(n=>{const g=AC.createGain();g.gain.value=0;g.connect(master);G[n]=g;});
  const sr=AC.sampleRate,nb=AC.createBuffer(1,sr*3,sr),d=nb.getChannelData(0);let last=0;for(let i=0;i<d.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3.5;}
  white=AC.createBuffer(1,sr*.5|0,sr);const wd=white.getChannelData(0);for(let i=0;i<wd.length;i++)wd[i]=Math.random()*2-1;
  const noise=(dest,type,freq,q,gain,buf)=>{const s=AC.createBufferSource();s.buffer=buf||nb;s.loop=true;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=AC.createGain();g.gain.value=gain;s.connect(f);f.connect(g);g.connect(dest);s.start();return g;};
  const osc=(dest,type,freq,gain)=>{const o=AC.createOscillator();o.type=type;o.frequency.value=freq;const g=AC.createGain();g.gain.value=gain;o.connect(g);g.connect(dest);o.start();return o;};
  const lfo=(param,freq,depth)=>{const o=AC.createOscillator();o.frequency.value=freq;const g=AC.createGain();g.gain.value=depth;o.connect(g);g.connect(param);o.start();};
  // --- dream 01
  noise(G.mall,'lowpass',170,.5,.55);
  const mz=AC.createGain();mz.gain.value=.55;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=950;const dl=AC.createDelay(1);dl.delayTime.value=.43;const fb=AC.createGain();fb.gain.value=.64;
  mz.connect(lp);lp.connect(G.mall);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(G.mall);
  const note=(m,t,dur,vol,type)=>{const o=AC.createOscillator();o.type=type||'triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);o.detune.value=Math.sin(t*.8)*(22+KS.n*4)-KS.n*16+(Math.random()-.5)*KS.n*9;const g=AC.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.07);g.gain.exponentialRampToValueAtTime(.0006,t+dur);o.connect(g);g.connect(mz);o.start(t);o.stop(t+dur+.05);};
  const chords=[[57,61,64,68],[54,57,61,64],[50,54,57,61],[52,56,59,62]],pat=[0,2,1,3,2,1,3,2];let step=0;
  const mstep=()=>{setTimeout(mstep,540*(1+KS.n*.065));if(AC.state!=='running'||P.world!=='mall')return;lp.frequency.value=950-KS.n*55;const t=AC.currentTime+.05,ch=chords[(step>>3)&3],k=step&7;if(k===0)note(ch[0]-12,t,3.4,.15,'sine');if((k!==5||Math.random()<.5)&&Math.random()>KS.n*.025)note(ch[pat[k]]+12,t,1.3*(1+KS.n*.05),.06);step++;};mstep();
  const hf=AC.createBiquadFilter();hf.type='bandpass';hf.frequency.value=480;hf.Q.value=1.4;hf.connect(G.corr);osc(hf,'sawtooth',120,.06);osc(G.corr,'sine',60,.025);
  const pad=AC.createGain();pad.gain.value=.5;pad.connect(G.bank);lfo(pad.gain,.06,.35);
  [74,81,86].forEach((m,i)=>{const o=osc(pad,'sine',440*Math.pow(2,(m-69)/12),.007);o.detune.value=(i-1)*4;});
  noise(G.bank,'bandpass',520,.6,.11);
  const horn=()=>{setTimeout(horn,70000+Math.random()*70000);if(AC.state!=='running'||zone!=='bank')return;const t=AC.currentTime+.1,f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.04,t+.5);g.gain.setValueAtTime(.04,t+1.8);g.gain.linearRampToValueAtTime(0,t+3);
    f.connect(g);g.connect(G.bank);[98,73.4].forEach(fr=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=fr;o.connect(f);o.start(t);o.stop(t+3.2);});};
  setTimeout(horn,45000);
  // --- dream 02
  const wg=noise(G.out,'bandpass',480,.5,.16);lfo(wg.gain,.11,.07);const lap=noise(G.out,'lowpass',320,.6,.2);lfo(lap.gain,.23,.14);
  const chirp=()=>{setTimeout(chirp,6000+Math.random()*16000);if(AC.state!=='running'||zone!=='out')return;const t=AC.currentTime+.05;[0,.17,.34].slice(0,1+(Math.random()*3|0)).forEach(dt=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(2500+Math.random()*500,t+dt);o.frequency.exponentialRampToValueAtTime(1900,t+dt+.1);
    g.gain.setValueAtTime(0,t+dt);g.gain.linearRampToValueAtTime(.02,t+dt+.02);g.gain.linearRampToValueAtTime(0,t+dt+.11);o.connect(g);g.connect(G.out);o.start(t+dt);o.stop(t+dt+.13);});};setTimeout(chirp,5000);
  noise(G.house,'lowpass',190,.5,.16);osc(G.house,'sine',120,.004);
  noise(G.b1,'lowpass',85,.6,.6);const cf=AC.createBiquadFilter();cf.type='bandpass';cf.frequency.value=900;cf.Q.value=3;cf.connect(G.b1);osc(cf,'sawtooth',180,.012);
  const mh=AC.createBiquadFilter();mh.type='lowpass';mh.frequency.value=380;mh.connect(G.b2);osc(mh,'sawtooth',60,.035);
  hissG=noise(G.b2,'highpass',1800,.5,0,white);
  noise(G.store,'lowpass',58,.7,1.0);
  const drip=()=>{setTimeout(drip,4000+Math.random()*9000);if(AC.state!=='running'||zone!=='store')return;const t=AC.currentTime+.05;[0,.31,.62].forEach((dt,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(1500,t+dt);o.frequency.exponentialRampToValueAtTime(700,t+dt+.07);
    g.gain.setValueAtTime(.03/(1+i*2),t+dt);g.gain.exponentialRampToValueAtTime(.0005,t+dt+.12);o.connect(g);g.connect(G.store);o.start(t+dt);o.stop(t+dt+.14);});};setTimeout(drip,3000);
  // --- dream 07: an empty terminal, then wind off the water
  {const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;f.connect(G.terminal);osc(f,'sawtooth',120,.02);noise(G.terminal,'lowpass',200,.5,.2);}
  {const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=1.6;const g=AC.createGain();g.gain.value=.3;lfo(f.frequency,.16,230);lfo(g.gain,.11,.2);s.connect(f);f.connect(g);g.connect(G.dart);s.start();noise(G.dart,'lowpass',160,.5,.3);}
  // --- dream 08: wind in long grass, and the chimes
  {const g=noise(G.field,'bandpass',900,.5,.12);lfo(g.gain,.13,.07);noise(G.junk,'lowpass',150,.6,.3);const g2=noise(G.junk,'bandpass',700,.6,.04);lfo(g2.gain,.2,.03);}
  const chime=()=>{setTimeout(chime,zone==='junk'?500+Math.random()*2400:2200+Math.random()*5000);if(AC.state!=='running'||P.world!=='junk'||paused)return;const t0=AC.currentTime+.03,v=zone==='junk'?.06:.018/(1+Math.max(0,Math.hypot(P.x,P.z)-20)/25),f=[233,277,311,370,415,466,554,622][Math.random()*8|0]*(1+(Math.random()-.5)*.06);
    [[1,1],[2.76,.5],[5.4,.22]].forEach(p=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*p[0];g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v*p[1],t0+.008);g.gain.exponentialRampToValueAtTime(.0003,t0+2.4/p[0]+.6);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+3.2);});if(Math.random()<.15)burst(1200,2,.3,v*1.5);};setTimeout(chime,2500);
  // --- the library: a low beating drone, air moving, something knocking far off
  osc(G.library,'sine',55,.1);osc(G.library,'sine',58.3,.08);osc(G.library,'sine',110.7,.02);noise(G.library,'bandpass',240,.8,.06);
  const knock=()=>{setTimeout(knock,9000+Math.random()*16000);if(AC.state==='running'&&zone==='library'&&!paused){burst(170,.8,.3,.22,'lowpass');if(Math.random()<.5)setTimeout(()=>burst(150,.8,.3,.16,'lowpass'),420);}};setTimeout(knock,8000);
  // --- dream 06: rain on stone, wind in the chimney, a fire nearly out
  noise(G.cabin,'highpass',1700,.5,.1,white);noise(G.cabin,'bandpass',420,.5,.16);{const wg=noise(G.cabin,'bandpass',520,3.5,.1);lfo(wg.gain,.17,.08);const f=wg;}
  {const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=560;f.Q.value=6;const g=AC.createGain();g.gain.value=.14;lfo(f.frequency,.13,240);lfo(g.gain,.21,.1);s.connect(f);f.connect(g);g.connect(G.cabin);s.start();}
  noise(G.jungle,'lowpass',190,.5,.16);{const ig=noise(G.jungle,'bandpass',5200,9,.014);lfo(ig.gain,.31,.01);}const jdrip=()=>{setTimeout(jdrip,600+Math.random()*2600);if(AC.state==="running"&&zone==="jungle"&&!paused)burst(1400+Math.random()*1800,9,.05,.05);};setTimeout(jdrip,3000);
  {const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=60;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=240;const g=AC.createGain();g.gain.value=.012;o.connect(f);f.connect(g);g.connect(G.cellar);o.start();noise(G.cellar,'lowpass',90,.6,.08);}
  {const wl=noise(G.inlet,'lowpass',420,.4,.07);lfo(wl.gain,.21,.05);noise(G.inlet,'lowpass',110,.5,.09);const mv=noise(G.inlet,'bandpass',520,1.2,.012);lfo(mv.gain,.6,.009);
   const crk2=()=>{setTimeout(crk2,700+Math.random()*1500);if(AC.state!=='running'||zone!=='inlet'||paused)return;const f0=3900+Math.random()*900;for(let i=0;i<3;i++)setTimeout(()=>burst(f0,14,.035,.03),i*70);};setTimeout(crk2,3000);
   const drp=()=>{setTimeout(drp,2500+Math.random()*5000);if(AC.state==='running'&&zone==='cellar'&&!paused)burst(1700+Math.random()*900,10,.05,.05);};setTimeout(drp,3000);}
  {const w=noise(G.taxi,'bandpass',420,.6,.12);lfo(w.gain,.13,.08);noise(G.taxi,'lowpass',160,.6,.16);const w2=noise(G.txtown,'bandpass',380,.5,.06);lfo(w2.gain,.1,.04);noise(G.txtown,'lowpass',120,.6,.08);}
  noise(G.ufo,'lowpass',90,.7,.22);[[58,.03],[116.5,.012],[1750,.0025]].forEach((q,i)=>{const o=AC.createOscillator();o.type='sine';o.frequency.value=q[0];const g=AC.createGain();g.gain.value=q[1];lfo(g.gain,.11+i*.07,q[1]*.6);o.connect(g);g.connect(G.ufo);o.start();});
  noise(G.vault,'lowpass',70,.7,.3);[[110,.02],[164.8,.014],[220.5,.01],[329.6,.006]].forEach((q,i)=>{const o=AC.createOscillator();o.type='sine';o.frequency.value=q[0];const g=AC.createGain();g.gain.value=q[1];lfo(g.gain,.05+i*.027,q[1]*.8);o.connect(g);g.connect(G.vault);o.start();});
  noise(G.dawnlot,'lowpass',180,.5,.09);{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=120;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=480;f.Q.value=4;const g=AC.createGain();g.gain.value=.006;o.connect(f);f.connect(g);g.connect(G.dawnlot);o.start();}noise(G.clubhouse,'lowpass',160,.5,.07);
  noise(G.school,'lowpass',120,.6,.16);{const hg=noise(G.school,'bandpass',300,3,.03);lfo(hg.gain,.05,.025);}
  {const bird=()=>{setTimeout(bird,1800+Math.random()*5000);if(AC.state!=='running'||(zone!=='dawnlot'&&zone!=='clubhouse')||paused)return;const t0=AC.currentTime+.02,n=2+(Math.random()*3|0),f0=2400+Math.random()*1600;for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t0+i*.13);o.frequency.exponentialRampToValueAtTime(f0*(1.2+Math.random()*.3),t0+i*.13+.08);g.gain.setValueAtTime(0,t0+i*.13);g.gain.linearRampToValueAtTime(.012,t0+i*.13+.02);g.gain.linearRampToValueAtTime(0,t0+i*.13+.1);o.connect(g);g.connect(master);o.start(t0+i*.13);o.stop(t0+i*.13+.12);}};setTimeout(bird,4000);
   const hall=()=>{setTimeout(hall,260+Math.random()*500);if(AC.state!=='running'||zone!=='school'||paused)return;const t0=AC.currentTime+.02,d=.12+Math.random()*.25,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),p=(Math.random()<.5?110:200)*(1+Math.random()*.5);o.type='sawtooth';o.frequency.setValueAtTime(p,t0);o.frequency.linearRampToValueAtTime(p*(.86+Math.random()*.3),t0+d);f.type='bandpass';f.frequency.value=[400,520,640][Math.random()*3|0];f.Q.value=2.5;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.006+Math.random()*.006,t0+d*.4);g.gain.linearRampToValueAtTime(0,t0+d);o.connect(f);f.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.02);};setTimeout(hall,5000);
   const tick=()=>{setTimeout(tick,1000);if(AC.state==='running'&&zone==='school'&&!paused)burst(2600,8,.02,.02);};setTimeout(tick,3000);
   const scrape=()=>{setTimeout(scrape,9000+Math.random()*16000);if(AC.state==='running'&&zone==='school'&&!paused){burst(300+Math.random()*200,3,.35,.05);}};setTimeout(scrape,12000);}
  noise(G.lmall,'lowpass',120,.5,.12);[[196,.006],[247,.005],[294,.005],[370,.004]].forEach((q,i)=>{const o=AC.createOscillator();o.type='sine';o.frequency.value=q[0];const g=AC.createGain();g.gain.value=q[1];lfo(g.gain,.07+i*.03,q[1]*.9);o.connect(g);g.connect(G.lmall);o.start();});noise(G.gamestore,'lowpass',200,.5,.05);
  {const SEQ=[523,659,784,1047,784,659,587,740,880,1175,880,740,494,622,740,988,740,622,523,659,784,659,523,392];let si=0;const tune=()=>{setTimeout(tune,170);if(AC.state!=='running'||paused||P.world!=='lmall')return;const d=Math.hypot(P.x-55,P.z-63),v=zone==='gamestore'?.03:Math.max(0,.012*(1-d/22));if(v<=0)return;const t0=AC.currentTime+.02,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=SEQ[si++%SEQ.length];g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0008,t0+.15);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+.17);
     if(si%4===0){const b=AC.createOscillator(),bg=AC.createGain();b.type='triangle';b.frequency.value=SEQ[(si-4+SEQ.length)%SEQ.length]/4;bg.gain.setValueAtTime(v*1.6,t0);bg.gain.exponentialRampToValueAtTime(.001,t0+.3);b.connect(bg);bg.connect(master);b.start(t0);b.stop(t0+.32);}};setTimeout(tune,3000);}
  noise(G.town,'lowpass',160,.5,.11);{const wg=noise(G.town,'bandpass',420,.4,.03);lfo(wg.gain,.11,.02);}noise(G.market,'lowpass',130,.5,.08);noise(G.lastshop,'lowpass',110,.5,.05);noise(G.flats,'lowpass',120,.5,.05);
  {const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=950;chatG=AC.createGain();chatG.gain.value=0;lp.connect(chatG);chatG.connect(master);noise(lp,'bandpass',320,.6,.1);
   // a room full of voices heard through a wall: many short vowel-ish notes at speaking pitch, a soft kick from the music, now and then a glass
   const babble=()=>{setTimeout(babble,55);if(AC.state!=='running'||P.world!=='town'||paused||chatLv<.02)return;const n=1+(Math.random()*2|0);for(let i=0;i<n;i++){const t0=AC.currentTime+.01+Math.random()*.05,d=.09+Math.random()*.2,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),p=(Math.random()<.5?95:175)*(1+Math.random()*.5);
       o.type='sawtooth';o.frequency.setValueAtTime(p,t0);o.frequency.linearRampToValueAtTime(p*(.86+Math.random()*.3),t0+d);f.type='bandpass';f.frequency.value=[420,560,700,880,1100][Math.random()*5|0];f.Q.value=3;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.2+Math.random()*.25,t0+d*.3);g.gain.linearRampToValueAtTime(0,t0+d);o.connect(f);f.connect(g);g.connect(lp);o.start(t0);o.stop(t0+d+.02);}};setTimeout(babble,3000);
   const kick=()=>{setTimeout(kick,545);if(AC.state!=='running'||P.world!=='town'||paused||chatLv<.1)return;const t0=AC.currentTime+.01,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(90,t0);o.frequency.exponentialRampToValueAtTime(48,t0+.12);g.gain.setValueAtTime(.5,t0);g.gain.exponentialRampToValueAtTime(.001,t0+.2);o.connect(g);g.connect(lp);o.start(t0);o.stop(t0+.22);};setTimeout(kick,3200);
   const clink=()=>{setTimeout(clink,2500+Math.random()*6000);if(AC.state!=='running'||P.world!=='town'||paused||chatLv<.12)return;const t0=AC.currentTime+.01,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=2400+Math.random()*1400;g.gain.setValueAtTime(chatLv*.035,t0);g.gain.exponentialRampToValueAtTime(.0005,t0+.25);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+.27);};setTimeout(clink,5000);}
  noise(G.sub,'bandpass',480,.4,.05);noise(G.sub,'lowpass',110,.5,.1);noise(G.subhouse,'lowpass',90,.6,.09);{const o=AC.createOscillator();o.type='square';o.frequency.value=58;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=150;const g=AC.createGain();g.gain.value=.012;o.connect(f);f.connect(g);g.connect(G.goth);o.start();noise(G.goth,'lowpass',140,.5,.06);}
  const crk=()=>{setTimeout(crk,500+Math.random()*2600);if(AC.state==='running'&&zone==='cabin'&&!paused)burst(2500+Math.random()*2500,3,.03,.05*Math.random());};setTimeout(crk,2000);
  // --- the deep, dream 05
  noise(G.deep,'lowpass',140,.8,.9);{const o=osc(G.deep,'sine',70,.12);lfo(o.frequency,.12,9);}
  const fw=noise(G.forest,'bandpass',520,.5,.1);lfo(fw.gain,.09,.05);riverG=noise(master,'bandpass',760,.35,0);noise(G.tomb,'lowpass',60,.7,.6);
  const fch=()=>{setTimeout(fch,2500+Math.random()*7000);if(AC.state!=='running'||zone!=='forest')return;const t=AC.currentTime+.05,n=1+(Math.random()*4|0),b=1900+Math.random()*1500;for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain(),d=i*.14;o.frequency.setValueAtTime(b,t+d);o.frequency.exponentialRampToValueAtTime(b*(Math.random()<.5?.8:1.25),t+d+.09);
    g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.018,t+d+.02);g.gain.linearRampToValueAtTime(0,t+d+.1);o.connect(g);g.connect(G.forest);o.start(t+d);o.stop(t+d+.12);}};setTimeout(fch,3000);
  // --- dream 04
  noise(G.bunker,'lowpass',62,.7,.7);const thud=()=>{setTimeout(thud,1400);if(AC.state!=='running'||zone!=='bunker')return;const d=Math.hypot(P.x-46,P.z-20.5),v=Math.min(.5,3/Math.max(4,d));const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(58,t);o.frequency.exponentialRampToValueAtTime(34,t+.25);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(G.bunker);o.start(t);o.stop(t+.45);};setTimeout(thud,1000);
  noise(G.sewer,'bandpass',650,.4,.3);noise(G.sewer,'lowpass',180,.6,.45);
  noise(G.theatre,'lowpass',110,.6,.16);
  // --- dream 03
  noise(G.crawl,'bandpass',1100,2,.03);noise(G.crawl,'lowpass',70,.7,.35);
  const ck=osc(G.dome,'sine',4300,0);const ckg=AC.createGain();ckg.gain.value=.5;lfo(ckg.gain,13,.5);const ck2=AC.createGain();ck2.gain.value=0;{const chirp=()=>{setTimeout(chirp,14000+Math.random()*22000);if(AC.state!=='running'||zone!=='dome')return;const a=AC.currentTime+.05,d=.5+Math.random()*.6;ck2.gain.setValueAtTime(0,a);ck2.gain.linearRampToValueAtTime(.009,a+.08);ck2.gain.setValueAtTime(.009,a+d);ck2.gain.linearRampToValueAtTime(0,a+d+.15);};setTimeout(chirp,9000);}{const o=AC.createOscillator();o.frequency.value=4300;o.connect(ckg);ckg.connect(ck2);ck2.connect(G.dome);o.start();}
  noise(G.dome,'bandpass',300,.6,.09);
  const ping=()=>{setTimeout(ping,2600+Math.random()*5200);if(AC.state!=='running'||zone!=='dome')return;const t=AC.currentTime+.05,o=AC.createOscillator(),g=AC.createGain();o.frequency.value=[1046.5,1174.7,1318.5,1568,1760,2093][Math.random()*6|0]*(Math.random()<.2?.5:1);o.detune.value=Math.random()*16-8;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.03,t+.01);g.gain.exponentialRampToValueAtTime(.0004,t+2.8);o.connect(g);g.connect(G.dome);o.start(t);o.stop(t+3);};setTimeout(ping,4000);
  const mf=AC.createBiquadFilter();mf.type='lowpass';mf.frequency.value=210;motorG=AC.createGain();motorG.gain.value=0;mf.connect(motorG);motorG.connect(master);osc(mf,'sawtooth',47,.5);osc(mf,'sawtooth',94.6,.25);
}
// the tree in the centre court: asleep until you come near, then its eyes open, wander side to side and blink,
// and its bottom lip moves in phrases with a low murmur
const TFC={w:0,mo:0,mt:0,ph:0,pt:0,bl:0};
// first visit: the back door to the bank is shut until you stand before the tree and tell it what you want
const WD={st:0,t:0,lock:false,pose:-1,mo:0,mt:0,talk:0,lt:-1},IL={armed:false,t:0,last:-1},WG={st:0,pts:null,s:0,L:0};
const wdOpen=()=>KS.wd||FREE,onRug=()=>P.world==='mall'&&P.y<6.5&&Math.hypot(P.x-80,P.z-13.8)<1.1;
let TV=null,TVon=false;function tvInit(){if(TV||!AC||!master)return TV;const o1=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),lp=AC.createBiquadFilter(),g=AC.createGain();
  o1.type='sawtooth';o2.type='sawtooth';o1.frequency.value=50;o2.frequency.value=51;f.type='bandpass';f.frequency.value=300;f.Q.value=1.4;lp.type='lowpass';lp.frequency.value=700;g.gain.value=0;
  o1.connect(f);o2.connect(f);f.connect(lp);lp.connect(g);g.connect(master);o1.start();o2.start();TV={o1,o2,f,g};return TV;}
// one syllable of the tree's low grumbly murmur (on=true when the lip drops), loudness by distance
function tvSyl(on,d){const v=tvInit();TVon=!!on;if(!v||AC.state!=='running')return;const t=AC.currentTime,L=.42*Math.max(0,1-d/22);
  v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(on?L:0,t,on?.025:.04);
  if(on){const p=44+Math.random()*14;v.o1.frequency.setTargetAtTime(p,t,.04);v.o2.frequency.setTargetAtTime(p*1.02,t,.04);v.f.frequency.setTargetAtTime(220+Math.random()*220,t,.05);}}
function tvLaugh(d,big){const v=tvInit();if(!v||AC.state!=='running')return;const t=AC.currentTime,L=(big?.6:.5)*Math.max(.3,1-d/22);v.g.gain.cancelScheduledValues(t);
  v.g.gain.setTargetAtTime(L,t,.02);v.g.gain.setTargetAtTime(0,t+.22,.06);v.o1.frequency.setValueAtTime(72,t);v.o1.frequency.exponentialRampToValueAtTime(46,t+.28);v.o2.frequency.setValueAtTime(73.5,t);v.o2.frequency.exponentialRampToValueAtTime(47,t+.28);v.f.frequency.setValueAtTime(420,t);v.f.frequency.exponentialRampToValueAtTime(230,t+.28);}
// the back door: a heavy steel door unlatching and swinging open, loud enough to carry across the mall
function doorClunk(){burst(1500,8,.06,.35);burst(2600,10,.04,.2);setTimeout(()=>{burst(70,.6,.6,1.0,'lowpass');burst(140,.9,.35,.6,'lowpass');burst(420,3,.18,.25);},140);setTimeout(()=>{burst(300,6,.9,.06);burst(55,.6,.9,.5,'lowpass');},420);}
function wdTalk(dt,d){if(WD.talk>0){WD.talk-=dt;WD.mt-=dt;if(WD.mt<0){WD.mo=!WD.mo;WD.mt=WD.mo?.16+Math.random()*.16:.12+Math.random()*.14;tvSyl(WD.mo,Math.hypot(P.x-80,P.z-6.3));}return WD.mo?1:0;}if(WD.mo)tvSyl(false,0);WD.mo=0;return 0;}
const ILINES=['"glad they got rid of all the ash trays around here, yuck."','"have you been to san francisco?"','"... ohhh, how the year was 1988, i wish i was in the foodcourt now."'];
function lightsOn(){[0,90,260,420,700].forEach((d,i)=>setTimeout(()=>{burst(2600+i*300,12,.03,.12);burst(120,4,.25,.05,'bandpass');},d));}
function wdStep(dt,t){const open=wdOpen();
  if(WD.lt>=0&&WD.lt<1.4){WD.lt+=dt;dynFade.l2=Math.random()<.45?.2:1.75;}else dynFade.l2=open&&!(WD.st>=1&&WD.st<8)?1.75:.2;dynFade.l3=.5;
  // later visits: step onto the middle of the rug and he wakes and says one thing
  if(open&&(WD.st===0||WD.st===9)&&!paused){if(!onRug()){IL.armed=true;IL.t=0;}else if(IL.armed){IL.t+=dt;if(IL.t>1.8){IL.armed=false;let k;do{k=Math.random()*ILINES.length|0;}while(k===IL.last&&ILINES.length>1);IL.last=k;caption(ILINES[k]);WD.talk=Math.min(3.6,Math.max(1.4,ILINES[k].length*.045));}}
    if(WD.talk>0)WD.pose=2+wdTalk(dt);}if(!(WD.st>=7&&WD.st<9)){HIDE.bkdr=open;WDC[1]=open?-999:10;WDC[4]=open?-998:12.2;}
  if(WD.st===0){if(open&&WD.talk>0)return;if(!open&&!paused&&onRug()){WD.st=1;WD.t=0;WD.lock=true;for(const k in keys)keys[k]=false;burst(90,.7,1.2,.12,'lowpass');}else{WD.pose=-1;return;}}
  if(WD.st>=9){if(WD.talk<=0)WD.pose=-1;return;}
  WD.t+=dt;const T=WD.t;
  if(WD.st===1){WD.pose=T<1.1?12+2:T<2.1?6+2:2;if(T>2.6){WD.st=2;WD.t=0;caption('"i\'ve been waiting for you to come back. you\'re older now, huh? what do you want for christmas?"');WD.talk=3.6;}return;}
  if(WD.st===2){WD.pose=2+wdTalk(dt);if(WD.talk<=0){WD.st=3;WD.t=0;}return;}
  if(WD.st===3){WD.pose=(T%4.2)<.13?12+2:2;return;}
  if(WD.st===4){WD.pose=2;if(T>1){WD.st=5;WD.t=0;caption('"ho ho ho!"');}return;}
  if(WD.st===5){const h=Math.floor(T/.36);WD.pose=T<2.2?(h%2?18:19):2;if(T<2.2&&Math.floor((T-dt)/.36)!==h&&h%2===0)tvLaugh(Math.hypot(P.x-80,P.z-6.3),h===4);
    if(T>2.6){WD.st=7;WD.t=0;}return;}
  if(WD.st===7){WD.pose=T<.25?2:0;if(T>1.3){WD.st=8;WD.t=0;WD.lt=0;KS.wd=true;HIDE.bkdr=true;WDC[1]=-999;WDC[4]=-998;lightsOn();setTimeout(doorClunk,500);}return;}
  if(WD.st===8){WD.pose=0;if(T>1.6){WD.st=6;WD.t=0;caption('"there you go! find a place where no one goes!"');WD.talk=2.4;}return;}
  if(WD.st===6){WD.pose=2+wdTalk(dt);if(WD.talk<=0&&T>2.8){WD.st=9;WD.lock=false;TFC.w=1;IL.armed=false;if(!FREE)saveWrite(Object.assign(saveRead()||{v:1,fresh:true,got:KS.got},{wd:true,clock:KS.clock,bg:KS.bg}));}return;}}
// after the door is open: back up on the second floor, someone is just ahead of you, walking to that door, and then isn't
function wgStep(dt){if(WG.st===0){if(!KS.wd||KS.wg||FREE||WD.lock||paused||P.y<9.6||P.y>10.6||APP.on)return;KS.wg=true;WG.st=1;WG.s=0;
    WG.pts=P.x<80?[[59.5,12.5],[59.5,20.8],[50.7,21.8]]:[[100.5,13.5],[100.5,20.8],[50.7,21.8]];WG.L=0;for(let i=1;i<WG.pts.length;i++)WG.L+=Math.hypot(WG.pts[i][0]-WG.pts[i-1][0],WG.pts[i][1]-WG.pts[i-1][1]);
    APP.on=1;APP.ck=1;APP.w='mall';APP.t=0;APP.a=0;APP.dk=false;APP.life=99;APP.cd=40;APP.p=[WG.pts[0][0],10,WG.pts[0][1]];return;}
  if(WG.st!==1)return;if(P.world!=='mall'){WG.st=2;APP.ck=0;APP.on=0;return;}if(paused)return;WG.s+=dt*1.25;let r=WG.s,i=1;
  for(;i<WG.pts.length;i++){const sl=Math.hypot(WG.pts[i][0]-WG.pts[i-1][0],WG.pts[i][1]-WG.pts[i-1][1]);if(r<=sl){const k=r/sl;APP.p=[WG.pts[i-1][0]+(WG.pts[i][0]-WG.pts[i-1][0])*k,10,WG.pts[i-1][1]+(WG.pts[i][1]-WG.pts[i-1][1])*k];break;}r-=sl;}
  const f=WG.s/WG.L;APP.a=Math.min(1,WG.s/.9)*Math.max(0,Math.min(1,(.6-f)/.15));if(f>=.6){WG.st=2;APP.ck=0;APP.on=0;}}
function tfStep(dt,t){wdStep(dt,t);wgStep(dt);if(TVon&&(WD.talk<=0||paused)&&!TFC.mo){tvSyl(false,0);WD.mo=0;}const d=Math.hypot(P.x-80,P.z-6.3),near=onRug()&&wdOpen();
  TFC.w=Math.max(0,Math.min(1,TFC.w+(near?dt/1.2:-dt/2.5)));
  let lid=TFC.w>.85?0:TFC.w>.35?1:2;
  if(TFC.w>.85){TFC.bl-=dt;if(TFC.bl<0){if(TFC.bl<-.14)TFC.bl=2.5+Math.random()*3.5;else lid=2;}}
  const g=Math.sin(t*.55)+.35*Math.sin(t*1.7),look=g>.45?1:g<-.45?-1:0;
  let mo=0;if(TFC.w>.85&&!paused&&TFC.chat){TFC.pt-=dt;if(TFC.pt<0){TFC.ph=!TFC.ph;TFC.pt=TFC.ph?.7+Math.random()*.9:5+Math.random()*6;}
    if(TFC.ph){TFC.mt-=dt;if(TFC.mt<0){TFC.mo=!TFC.mo;TFC.mt=TFC.mo?.16+Math.random()*.16:.12+Math.random()*.14;tvSyl(!!TFC.mo,d);}mo=TFC.mo?1:0;}else if(TFC.mo){TFC.mo=0;tvSyl(false,d);}}
  let k=lid*6+(look+1)*2+mo;if(WD.pose>=0){k=WD.pose;TFC.w=1;}for(let i=0;i<20;i++)HIDE['tf'+i]=i!==k;}
function burst(freq,q,dur,vol,type){if(!AC||AC.state!=='running')return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=white;const f=AC.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=freq;f.Q.value=q;const g=AC.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);}
const STEP={taxi:[1100,1.4,.1,.07],txtown:[1100,1.4,.1,.07],ufo:[900,2.4,.08,.1],vault:[600,2.5,.2,.12],dawnlot:[1700,1.2,.1,.08],clubhouse:[420,1.4,.12,.11],school:[1300,2,.09,.11],flats:[420,1.4,.12,.11],cellar:[750,1.6,.16,.11],inlet:[2400,.8,.12,.06],lastshop:[420,1.4,.12,.11],lmall:[1500,2.2,.08,.1],gamestore:[320,1,.1,.1],town:[1500,1.6,.08,.09],market:[800,1.4,.1,.1],jungle:[700,.8,.14,.07],sub:[1500,1.6,.08,.09],subhouse:[320,1,.1,.1],goth:[300,1,.1,.09],mall:[1500,2.2,.08,.1],corr:[900,2.2,.08,.1],bank:[520,1.2,.16,.16],out:[2600,.8,.11,.06],house:[300,1,.1,.1],b1:[800,2,.08,.1],b2:[300,1,.1,.09],store:[700,1.5,.2,.12],crawl:[420,.8,.14,.07],dome:[420,1.4,.12,.11],bunker:[750,1.6,.16,.11],sewer:[1900,3,.07,.1],theatre:[280,1,.1,.08],cabin:[380,1.4,.13,.1],terminal:[1500,2.2,.08,.1],dart:[1100,1.5,.08,.09],field:[2400,.7,.13,.06],junk:[420,1.3,.15,.11],library:[330,1.2,.15,.11],deep:[200,1,.1,0],forest:[2300,.8,.12,.06],tomb:[650,1.6,.22,.13]};
function thunder(){if(!AC||AC.state!=='running')return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=white;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(70,t+2.6);const g=AC.createGain();
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.8,t+.04);g.gain.exponentialRampToValueAtTime(.25,t+.5);g.gain.exponentialRampToValueAtTime(.001,t+3.6);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+3.7);}
function snarl(){if(!AC||AC.state!=='running')return;const t=AC.currentTime,dur=1.25,o=AC.createOscillator(),am=AC.createOscillator(),ag=AC.createGain(),g=AC.createGain(),f=AC.createBiquadFilter(),f2=AC.createBiquadFilter();
  o.type='sawtooth';o.frequency.setValueAtTime(92,t);o.frequency.linearRampToValueAtTime(118,t+.35);o.frequency.linearRampToValueAtTime(74,t+dur);am.type='sawtooth';am.frequency.setValueAtTime(27,t);am.frequency.linearRampToValueAtTime(38,t+dur);ag.gain.value=.5;
  f.type='bandpass';f.frequency.value=520;f.Q.value=1.1;f2.type='peaking';f2.frequency.value=1500;f2.gain.value=9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.12);g.gain.setValueAtTime(.5,t+dur-.3);g.gain.linearRampToValueAtTime(0,t+dur);
  const vg=AC.createGain();vg.gain.value=.5;am.connect(ag);ag.connect(vg.gain);o.connect(vg);vg.connect(f);f.connect(f2);f2.connect(g);g.connect(master);o.start(t);am.start(t);o.stop(t+dur+.05);am.stop(t+dur+.05);burst(1900,1.2,dur*.8,.1);}
function bang(){ST.jolt=0;ST.shake=1;burst(105,.7,.4,1.1,'lowpass');burst(640,1.2,.07,.45);burst(60,.8,.5,.8,'lowpass');}
function stormStep(dt,t){ST.flash*=Math.exp(-dt*5.5);ST.jolt+=dt;ST.shake*=Math.exp(-dt*7);dynOff.cdoor[0]=-.07*Math.sin(ST.jolt*42)*Math.exp(-ST.jolt*7);
  ST.nextL-=dt;if(ST.nextL<0){ST.nextL=5+Math.random()*10;ST.flash=1;setTimeout(()=>{ST.flash=Math.max(ST.flash,.85);},140);setTimeout(thunder,350+Math.random()*1200);}
  if(seq)return;ST.t+=dt;
  if(!ST.wolf){const dx=3.5-P.x,dz=-P.z,d=Math.hypot(dx,dz)||1,facing=(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/d>.8;
    if((ST.t>3.5&&facing)||ST.t>30){ST.wolf=true;HIDE.wolf=false;bang();setTimeout(snarl,380);setTimeout(()=>{ST.flash=1;thunder();},900);ST.nextL=6;ST.nextB=5+Math.random()*4;setTimeout(()=>caption('terror grips you.'),2200);}}
  else{ST.nextB-=dt;if(ST.nextB<0){ST.nextB=4+Math.random()*7;bang();if(Math.random()<.75)setTimeout(snarl,300+Math.random()*400);}
    ST.beat-=dt;if(ST.beat<0){ST.beat=.72;burst(55,.9,.16,.5,'lowpass');setTimeout(()=>burst(48,.9,.2,.35,'lowpass'),190);}}}
function whisper(){for(let i=0;i<6;i++)setTimeout(()=>burst(2200+Math.random()*1800,5,.09+Math.random()*.12,.05+Math.random()*.04),i*150+Math.random()*90);burst(260,1,.9,.12,'lowpass');}
function ghostStep(dt){if(GH.w!==P.world){GH.w=P.world;GH.a=0;GH.st='wait';GH.t=3.5;}GH.ph+=dt;const d=Math.hypot(GH.p[0]-P.x,GH.p[2]-P.z);
  if(GH.st==='wait'){GH.t-=dt;if(GH.t<0){const jk=P.world==='junk',c=(jk?JSPOT:GSPOT).filter(s=>{const q=Math.hypot(s[0]-P.x,s[2]-P.z);return q>(jk?8:Math.max(6,11-KS.n*.6))&&q<(jk?70:36);});if(c.length){GH.p=c[Math.random()*c.length|0].slice();GH.st='in';GH.a=0;
      if(AC&&AC.state==='running'){const t0=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(170,t0);o.frequency.linearRampToValueAtTime(236,t0+1.3);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.035,t0+.7);g.gain.linearRampToValueAtTime(0,t0+1.4);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+1.5);}}else GH.t=2;}}
  else if(GH.st==='in'){GH.a=Math.min(1,GH.a+dt/1.6);if(GH.a>=1){GH.st='on';GH.t=6+Math.random()*5;}if(d<(P.world==='junk'?5.5:Math.max(4,8-KS.n*.4))){GH.st='out';whisper();}}
  else if(GH.st==='on'){GH.t-=dt;if(d<(P.world==='junk'?6.5:9.5)||GH.t<0){GH.st='out';whisper();}}
  else{GH.a-=dt/.45;if(GH.a<=0){GH.a=0;GH.st='wait';GH.t=5+Math.random()*9;}}}
const motesS=[];for(let i=0;i<MOTES;i++)motesS.push({x:131+rnd()*82,y:.3+rnd()*3,z:97+rnd()*18,ph:rnd()*6.28,s:.014+rnd()*.022});
const motesJ=[];for(let i=0;i<MOTES;i++){const a=rnd()*6.28318,r=Math.sqrt(rnd())*11.5;motesJ.push({x:Math.cos(a)*r,y:.3+rnd()*11,z:Math.sin(a)*r,ph:rnd()*6.28,s:.016+rnd()*.024});}
function drawMotes(C,t,L,yb,ys,cf){
    const R=C.R,Up=C.Up;let o=0;const put=(x,y,z,u,v,c)=>{moteArr[o++]=x;moteArr[o++]=y;moteArr[o++]=z;moteArr[o++]=u;moteArr[o++]=v;moteArr[o++]=c;moteArr[o++]=c*.85;moteArr[o++]=c*.6;moteArr[o++]=.5;};
    for(const q of L){const x=q.x+Math.sin(t*.13+q.ph)*.5,y=yb+((q.y-yb+Math.sin(t*.09+q.ph*2)*.4-t*.012)%ys+ys)%ys,zz=q.z+Math.cos(t*.11+q.ph)*.5;
      const c=cf(x,.6+.4*Math.sin(t*.7+q.ph*3)),s=q.s;
      const a=[x-R[0]*s-Up[0]*s,y-R[1]*s-Up[1]*s,zz-R[2]*s-Up[2]*s],b=[x+R[0]*s-Up[0]*s,y+R[1]*s-Up[1]*s,zz+R[2]*s-Up[2]*s],cc=[x+R[0]*s+Up[0]*s,y+R[1]*s+Up[1]*s,zz+R[2]*s+Up[2]*s],dd=[x-R[0]*s+Up[0]*s,y-R[1]*s+Up[1]*s,zz-R[2]*s+Up[2]*s];
      put(a[0],a[1],a[2],0,1,c);put(b[0],b[1],b[2],1,1,c);put(cc[0],cc[1],cc[2],1,0,c);put(a[0],a[1],a[2],0,1,c);put(cc[0],cc[1],cc[2],1,0,c);put(dd[0],dd[1],dd[2],0,0,c);}
    gl.uniform3f(U.uOff,0,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,moteBuf);gl.bufferData(gl.ARRAY_BUFFER,moteArr,gl.DYNAMIC_DRAW);bind();gl.bindTexture(gl.TEXTURE_2D,TEX.dot.t);gl.drawArrays(gl.TRIANGLES,0,MOTES*6);}
const wkArr=new Float32Array(54),wkBuf=gl.createBuffer();
function walkPos(w,PA){const pa=(PA||WPATH)[w.pa],s=((w.s%pa.L)+pa.L)%pa.L;let i=1;while(i<pa.c.length-1&&pa.c[i]<s)i++;const a=pa.p[i-1],b=pa.p[i],k=(s-pa.c[i-1])/(pa.c[i]-pa.c[i-1]),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,x=a[0]+dx*k-dz/l*w.off,z=a[1]+dz*k+dx/l*w.off;return[x,pa.y!==undefined?pa.y:TOWNG(x),z,Math.min(1,Math.min(s,pa.L-s)/5)];}
function walkDraw(C,t,LS,PA){const R=C.R;gl.uniform3f(U.uOff,0,0,0);gl.bindTexture(gl.TEXTURE_2D,TEX.passer.t);
  for(const w of LS||WALK){const p=walkPos(w,PA);if(Math.hypot(p[0]-P.x,p[2]-P.z)>70)continue;const c=.24*p[3],y=p[1]+.03+Math.abs(Math.sin(t*5.2*w.v+w.ph))*.035,u0=w.vr*.5,hw=.44,h=1.85;let o=0;
    [[-1,0,0,1],[1,0,1,1],[1,1,1,0],[-1,0,0,1],[1,1,1,0],[-1,1,0,0]].forEach(v=>{wkArr[o++]=p[0]+R[0]*hw*v[0];wkArr[o++]=y+h*v[1];wkArr[o++]=p[2]+R[2]*hw*v[0];wkArr[o++]=u0+v[2]*.5;wkArr[o++]=v[3];wkArr[o++]=c*.85;wkArr[o++]=c*.92;wkArr[o++]=c*1.15;wkArr[o++]=.35;});
    gl.bindBuffer(gl.ARRAY_BUFFER,wkBuf);gl.bufferData(gl.ARRAY_BUFFER,wkArr,gl.DYNAMIC_DRAW);bind();gl.drawArrays(gl.TRIANGLES,0,6);}}
function ghostDraw(C){const dk=P.world==='junk',R=C.R,w=dk?.8:.95,h=(dk?2.7:3.3)*(dk?GH.a:1),x=GH.p[0],y=GH.p[1]+.15+Math.sin(GH.ph*.9)*.07,z=GH.p[2],c=dk?.03:.3*GH.a*(.82+.18*Math.sin(GH.ph*7.3)*Math.sin(GH.ph*3.1));let o=0;if(dk){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U.uMode,1);}
  [[-1,0,0,1],[1,0,1,1],[1,1,1,0],[-1,0,0,1],[1,1,1,0],[-1,1,0,0]].forEach(v=>{ghArr[o++]=x+R[0]*w*v[0];ghArr[o++]=y+h*v[1];ghArr[o++]=z+R[2]*w*v[0];ghArr[o++]=v[2];ghArr[o++]=v[3];ghArr[o++]=c*.85;ghArr[o++]=c*.92;ghArr[o++]=c*1.15;ghArr[o++]=dk?0:.35;});
  gl.uniform3f(U.uOff,0,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,ghBuf);gl.bufferData(gl.ARRAY_BUFFER,ghArr,gl.DYNAMIC_DRAW);bind();gl.bindTexture(gl.TEXTURE_2D,TEX.spirit.t);gl.drawArrays(gl.TRIANGLES,0,6);if(dk){gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(U.uMode,2);}}
function footstep(){const s=STEP[zone],ag=1-KS.n*.025,f=s[0]*(.85+Math.random()*.3)*ag;burst(f,s[1],s[2],s[3]);if(KS.n>=5)setTimeout(()=>burst(f*.8,s[1],s[2]*1.4,s[3]*.22),110+KS.n*6);}
function motor(on){if(motorG&&AC)motorG.gain.setTargetAtTime(on?.13:0,AC.currentTime,.15);if(!on)burst(140,.8,.3,.5,'lowpass');}
function scrape(){burst(900,.7,.45,.12);}

/* ---------------------------------------------------------------- frame */
const FOG={mall:{c:[.075,.09,.095],r:[3,44]},corr:{c:[.035,.05,.04],r:[3,26]},bank:{c:[.43,.32,.185],r:[5,50]},
  out:{c:[.62,.68,.7],r:[25,340]},house:{c:[.62,.68,.7],r:[25,340]},b1:{c:[.03,.025,.02],r:[4,30]},b2:{c:[.02,.022,.028],r:[4,26]},store:{c:[.008,.01,.012],r:[2,46]},crawl:{c:[.01,.012,.018],r:[.5,10]},dome:{c:[.016,.022,.052],r:[30,320]},bunker:{c:[.012,.012,.014],r:[2,27]},sewer:{c:[.014,.024,.02],r:[5,70]},theatre:{c:[.006,.005,.008],r:[10,170]},cabin:{c:[.012,.009,.008],r:[3,17]},library:{c:[.012,.012,.022],r:[4,54]},terminal:{c:[.42,.32,.34],r:[40,380]},dart:{c:[.42,.32,.34],r:[40,380]},field:{c:[.78,.8,.72],r:[25,270]},junk:{c:[.36,.27,.15],r:[5,70]},sub:{c:[.018,.026,.06],r:[18,170]},subhouse:{c:[.018,.026,.06],r:[18,170]},goth:{c:[.04,.045,.075],r:[5,45]},deep:{c:[0,.02,.05],r:[3,36]},forest:{c:[.58,.64,.58],r:[12,170]},jungle:{c:[.07,.115,.085],r:[6,78]},lmall:{c:[.05,.045,.04],r:[10,95]},gamestore:{c:[.05,.045,.04],r:[10,95]},lastshop:{c:[.03,.036,.065],r:[14,130]},flats:{c:[.03,.036,.065],r:[14,130]},cellar:{c:[.03,.008,.008],r:[3,34]},vault:{c:[0,0,0],r:[6,44]},ufo:{c:[0,0,0],r:[40,200]},taxi:{c:[.035,.04,.055],r:[5,66]},txtown:{c:[.05,.05,.065],r:[8,85]},dawnlot:{c:[.3,.29,.4],r:[40,400]},clubhouse:{c:[.3,.29,.4],r:[40,400]},school:{c:[.4,.3,.18],r:[6,60]},inlet:{c:[.02,.03,.06],r:[30,420]},town:{c:[.03,.036,.065],r:[14,150]},market:{c:[.03,.036,.065],r:[14,130]},tomb:{c:[.004,.004,.004],r:[2,13]}};
let fogC=FOG.mall.c.slice(),fogR=FOG.mall.r.slice(),zone='mall',RW=320,RH=240,flick=1,tPrev=0,camI=0,camInit=false;
const seen={};
const snapFog=()=>{fogC=FOG[zone].c.slice();const fm=fogMul();fogR=FOG[zone].r.map(v=>v*fm);};
function resize(){const asp=innerWidth/Math.max(1,innerHeight);RH=240;RW=Math.max(160,Math.min(560,Math.round(RH*asp/2)*2));cv.width=RW;cv.height=RH;
  if(portT){gl.deleteTexture(portT.t);gl.deleteFramebuffer(portT.fb);gl.deleteRenderbuffer(portT.rb);}portT=mkTarget(RW,RH);}
addEventListener('resize',resize);resize();
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;}
function camera(E,yaw,pitch,fov,asp){const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),R=[cy,0,-sy],Fw=[-sy*cp,sp,-cy*cp],Up=[sy*sp,cp,cy*sp];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const V=new Float32Array([R[0],Up[0],-Fw[0],0,R[1],Up[1],-Fw[1],0,R[2],Up[2],-Fw[2],0,-dot(R,E),-dot(Up,E),dot(Fw,E),1]);
  const fl=1/Math.tan(fov*Math.PI/360),N=.08,Fa=760,PR=new Float32Array([fl/asp,0,0,0,0,fl,0,0,0,0,(Fa+N)/(N-Fa),-1,0,0,2*Fa*N/(N-Fa),0]);
  return{VP:mul(PR,V),R,Up};}
function renderWorld(wn,VP,rw,rh,fc,fr,o){
  const D=worlds[wn].draws;gl.viewport(0,0,rw,rh);gl.clearColor(fc[0],fc[1],fc[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform2f(U.uRes,rw,rh);gl.uniform2f(U.uFog,fr[0],fr[1]);gl.uniform3f(U.uFogC,fc[0],fc[1],fc[2]);gl.uniform1i(U.uT,0);
  gl.uniform1f(U.uBright,o.bright||1);gl.uniform1f(U.uMono,o.mono?1:0);const cl=o.clip||[0,0,0,1];gl.uniform4f(U.uClip,cl[0],cl[1],cl[2],cl[3]);
  const run=L=>{for(const d of L){if((o.noCam&&d.cam)||(d.dyn&&HIDE[d.dyn]))continue;const of=(d.dyn&&dynOff[d.dyn])||Z0;gl.uniform3f(U.uOff,of[0],of[1],of[2]);gl.uniform1f(U.uYaw,(d.dyn&&dynYaw[d.dyn])||0);gl.uniform1f(U.uAff,NOAFF.has(d.tex)?0:AFF);gl.uniform1f(U.uBright,(o.bright||1)*(d.dyn&&dynFade[d.dyn]!==undefined?dynFade[d.dyn]:1));gl.bindBuffer(gl.ARRAY_BUFFER,d.buf);bind();gl.bindTexture(gl.TEXTURE_2D,d.tex);gl.drawArrays(gl.TRIANGLES,0,d.n);}gl.uniform1f(U.uYaw,0);gl.uniform1f(U.uAff,AFF);};
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1f(U.uMode,0);
  gl.uniform1f(U.uSnap,0);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,4);run(D.o);gl.disable(gl.POLYGON_OFFSET_FILL);gl.uniform1f(U.uSnap,1);run(D.o);
  if(o.portal){gl.uniform3f(U.uOff,0,0,0);gl.uniform1f(U.uMode,3);gl.bindBuffer(gl.ARRAY_BUFFER,o.portal===true?portBuf:o.portal);bind();gl.bindTexture(gl.TEXTURE_2D,portT.t);gl.drawArrays(gl.TRIANGLES,0,6);gl.uniform1f(U.uMode,0);}
  gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-6);run(D.d);
  gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U.uMode,1);run(D.a);
  gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(U.uMode,2);run(D.add);gl.disable(gl.POLYGON_OFFSET_FILL);
  if(o.after)o.after();
  gl.depthMask(true);gl.disable(gl.BLEND);
}
function feed(i){const c=cams[i],F=FOG[c.fog];gl.bindFramebuffer(gl.FRAMEBUFFER,c.T.fb);renderWorld('lake',camera(c.p,c.yaw,c.pitch,74,CAMW/CAMH).VP,CAMW,CAMH,F.c,F.r,{mono:1,noCam:1});gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
function frame(tms){
  const t=tms/1000,dt=Math.min(.05,Math.max(.001,t-tPrev));tPrev=t;
  if(P.world==='cabin'&&ST.open&&P.x>4.15){P.world='sub';}
  if(VIS.st>0&&VIS.st!==3&&!paused&&started)visitStep(dt);
  if(P.world==='vault'&&!seen.pyr&&Math.hypot(P.x,P.z)<4){seen.pyr=1;caption('a small pyramid. it looks like it is filled with galaxies.');}
  if(P.world==='inlet'&&!paused){filmT-=dt;if(filmT<0){filmT=.3+Math.random()*2.2;const k=Math.random()*4|0;for(let i=0;i<4;i++)HIDE['dscr'+i]=i!==k;}}
  if(P.world==='town'&&started&&!paused)for(const w of WALK)w.s+=w.v*dt;for(const w of MWALK)w.s+=w.v*dt;
  if(P.world==='forest'&&started&&!seen.huts&&Math.hypot(P.x-JSX,P.z-JSZ)<24){seen.huts=1;caption('you know who lives here. you do not know how you know.');}
  cols=worlds[P.world].cols;
  if(!paused&&(P.world==='lake'||P.world==='bunker'||PL.dir))platStep(dt);
  let moving=0,sp=3.1;
  if(seq&&!paused)seqStep(dt);
  if(dispensed&&capT<1.4&&!paused){capT+=dt;const e=Math.min(1,capT/1.2);dynOff.capsule[0]=(1-e)*1.9;dynOff.capsule[1]=(1-e)*.55+Math.abs(Math.sin(e*9.4))*.3*(1-e);}
  if(started&&!typing&&!seq&&!paused&&!TX.lock&&!WD.lock){
    if(keys.ArrowLeft||keys.KeyQ)P.yaw+=1.9*dt;if(keys.ArrowRight)P.yaw-=1.9*dt;
    let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-stick[1],s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+stick[0];
    const m=Math.hypot(f,s);if(m>1){f/=m;s/=m;}moving=Math.min(1,m);
    sp=(keys.ShiftLeft||keys.ShiftRight)?5.6:3.1;if(P.h<1)sp=1.5;if(ALN.st)sp=.8;const sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);
    const Ld=(P.world==='bunker'||P.world==='town')&&(P.world==='town'?LADT:LAD).find(L=>P.x>L[0]&&P.x<L[2]&&P.z>L[1]&&P.z<L[3]&&P.y>=L[4]&&P.y<=L[5]);
    if(Ld&&f>0&&P.pitch>.2&&P.y<Ld[5]-.06){P.x=Math.max(Ld[0]+.33,Math.min(Ld[2]-.33,P.x));P.z=Math.max(Ld[1]+.33,Math.min(Ld[3]-.33,P.z));}
    else slide((-sy*f+cy*s)*sp*dt,(-cy*f-sy*s)*sp*dt);
  }
  climbing=started&&!typing&&moving>.1&&P.pitch>.2;
  if(started&&!paused&&!(seq&&seq.s===1)){fall(dt);if(moving>.1&&P.ground){const before=Math.sin(P.ph);P.ph+=sp*moving*dt*2.1;if(before>=0&&Math.sin(P.ph)<0)footstep();}}
  // through the bank's door into the other dream
  if(LP.open&&P.world==='night'&&P.x>LX1-.62&&Math.abs(P.z-DZ)<1.25&&Math.abs(P.y-LF)<1)lpCross();
  if(solved&&P.world==='mall'&&P.z<PORT.z&&P.z>25.4&&Math.abs(P.x-PORT.x)<.5&&P.y>14&&P.y<16){P.world='lake';P.x+=PORT.d[0];P.y+=PORT.d[1];P.z+=PORT.d[2];P.eye+=PORT.d[1];cols=worlds.lake.cols;zone='house';snapFog();
    if(!seen.house){seen.house=1;setTimeout(()=>caption('nobody lives here.'),2500);}}
  // halfway along the crawlspace, one dream becomes the other
  if(P.y<-11&&P.x>78.5&&P.x<80.5){if(P.world==='lake'&&P.z<-4.5){P.world='night';cols=worlds.night.cols;}else if(P.world==='night'&&P.z>-4.5){P.world='lake';cols=worlds.lake.cols;}}
  P.eye+=(P.y-P.eye)*Math.min(1,dt*13);if(!(seq&&seq.s===10))P.eh+=((P.h-.15)-P.eh)*Math.min(1,dt*(seq&&seq.s<20?.45:9));
  const z=zoneOf();
  if(z!==zone){zone=z;if(started&&!seen[z]){seen[z]=1;const c={bank:'left out of time.',house:'nobody lives here.',store:'enough for a long time.',dome:'no one has been up here in a long time.',theatre:'one light left on.',library:'you are not alone in here.',junk:'something dark lives in all this.',goth:'you feel a sense of loss in this place.',town:'you are on the outside, looking in.',market:'closed for the night.',lastshop:'they used to sell games here. there is almost nothing left.',flats:'small rooms, one on top of another. somebody lives in each.',cellar:'a red light over the door.',vault:'a vast dark. one light.',dawnlot:'very early. the lot lights are still on.',clubhouse:'every window put in. glass in the grass.',school:'left as it was. it still feels like someone is here.',inlet:'night on the inlet. a film is playing across the water.',lmall:'closing time. everyone has just gone.',gamestore:'it used to be like this. you cannot quite say when.',jungle:'the air is sweet, dark, and damp.',tomb:'too dark to see where it leads.'}[z];if(c)setTimeout(()=>caption(c),2500);}}
  const F=FOG[zone],k=Math.min(1,dt*1.6),fm=fogMul();for(let i=0;i<3;i++)fogC[i]+=(F.c[i]-fogC[i])*k;for(let i=0;i<2;i++)fogR[i]+=(F.r[i]*fm-fogR[i])*k;
  if(AC){const now=AC.currentTime,lv={};ZNAMES.forEach(n=>lv[n]=started&&n===zone?(paused?.35:1):0);
    if(zone==='corr'){lv.mall=.14;if(P.x<42)lv.bank=.12;}if(zone==='house')lv.out=.12;if(zone==='b1')lv.house=.3;if(zone==='store')lv.b2=.1;if(zone==='theatre')lv.sewer=.04;if(zone==='tomb')lv.forest=.2;if(zone==='bunker'&&P.x>41)lv.sewer=.12;if(zone==='crawl'){if(P.world==='lake')lv.store=.3;else lv.dome=.35*Math.max(0,(P.x-80)/12.5);}
    for(const n in G)G[n].gain.setTargetAtTime(lv[n]*INT.a,now,INT.a<1?.25:.7);
    if(chatG){let d=1e9;if(P.world==='town'&&started)for(const q of BARS)d=Math.min(d,Math.hypot(P.x-q[0],P.z-q[1]));chatLv=P.world==='town'&&started&&!paused?Math.min(.42,.06+.5/(1+d*d/14)):0;chatG.gain.setTargetAtTime(chatLv*.7,now,.35);}
    if(riverG)riverG.gain.setTargetAtTime(P.world==='forest'&&started?Math.min(.34,.5/(1+Math.max(0,Math.abs(P.z-zr(P.x))-6)/7))*(zone==='tomb'?.25:1):0,now,.4);
    if(hissG)hissG.gain.setTargetAtTime(zone==='b2'&&tvOn?Math.min(.05,.07/Math.max(1,Math.hypot(P.x+6.1,P.z-1.2))):0,now,.2);}
  if(zone==='corr'){if(Math.random()<.03)flick=.72+Math.random()*.2;else flick+=(1-flick)*.3;}else if(zone==='cabin'){if(!paused)stormStep(dt,t);flick=(.9+.12*Math.sin(t*11)*Math.sin(t*4.3))*(1+1.8*ST.flash);}else flick=1;
  {const g=target();if(g){const lb=g==='tv'?(tvOn?'E — turn the television off':'E — turn the television on'):LABEL[g];if(useEl.textContent!==lb)useEl.textContent=lb;}}if((zone==='library'||P.world==='junk')&&started&&!paused)ghostStep(dt);else if(zone!=='library'&&P.world!=='junk')GH.a=0;
  if(!sealed&&P.world==='night'&&zone==='dome'&&P.x>94.6){sealed=true;HIDE.crawlSeal=false;HIDE.crawlDoor=true;crawlCol[1]=CF;crawlCol[4]=CF+1.4;}
  useEl.style.opacity=canUse()?1:0;useEl.style.pointerEvents=canUse()?'auto':'none';

  gl.useProgram(prog);
  // screens in the second basement
  if(!camInit){camInit=true;for(let i=0;i<cams.length;i++)feed(i);}
  if(zone==='b2'||(P.world==='lake'&&PL.dir)){camI=(camI+1)%cams.length;feed(camI);
    for(let i=0;i<staticPix.length;i+=4){const v=tvOn?Math.random()*255|0:9;staticPix[i]=staticPix[i+1]=staticPix[i+2]=v;staticPix[i+3]=255;}
    gl.bindTexture(gl.TEXTURE_2D,TEX.static.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,32,32,gl.RGBA,gl.UNSIGNED_BYTE,staticPix);}
  HIDE.camon=!HIDE.camoff;if(P.world==='mall')tfStep(dt,t);else if(TVon)tvSyl(false,0);if(P.world==='mall'){for(let i=0;i<4;i++)dynFade['wl'+i]=.3+.7*Math.max(0,Math.sin(t*.55+i*1.57));HIDE.mflk=Math.sin(t*9.3)*Math.sin(t*2.17+1)>.45||Math.sin(t*.31)>.8;}lighterStep(dt,t);alnStep(dt,t);txStep(dt,t);pyStep(dt);explStep();introStep(dt);bgStep(dt);mcStep(dt);ageStep(dt,t);appStep(dt,t);ckDemo(dt);gl.uniform4fv(U.uDL,DLA);gl.uniform3fv(U.uDC,DCA);gl.uniform1f(U.uAge,P.world==="vault"?0:KS.n/10);gl.uniform1f(U.uAff,AFF);keyStep(t);
  const E=[P.x+(Math.random()-.5)*.05*ST.shake,P.eye+P.eh+Math.sin(P.ph*2)*(P.h<1?.015:.03)+(Math.random()-.5)*.05*ST.shake,P.z],C=camera(E,P.yaw,P.pitch,62,RW/RH),inBank=zone==='bank'&&solved;
  if(inBank){const E2=[E[0]+PORT.d[0],E[1]+PORT.d[1],E[2]+PORT.d[2]],H=FOG.house;gl.bindFramebuffer(gl.FRAMEBUFFER,portT.fb);
    renderWorld('lake',camera(E2,P.yaw,P.pitch,62,RW/RH).VP,RW,RH,H.c,H.r,{clip:[0,0,-1,PORT.z+PORT.d[2]],noCam:1});gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
  const inLib=LP.open&&P.world==='night'&&zone==='library';
  if(inLib){const D=LDST[LP.d],m=lpMap(E[0],E[1],E[2]),fx=-Math.sin(D[4]),fz=-Math.cos(D[4]);gl.bindFramebuffer(gl.FRAMEBUFFER,portT.fb);
    renderWorld(D[0],camera([m[0],m[1],m[2]],P.yaw+m[3],P.pitch,62,RW/RH).VP,RW,RH,LP.fog.c,LP.fog.r,{clip:[fx,0,fz,-(fx*D[1]+fz*D[3])+.02],noCam:1});gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
  renderWorld(P.world,C.VP,RW,RH,INT.b<1&&P.world==='mall'?fogC.map(v=>v*INT.b):fogC,fogR,{bright:flick*(ALN.st&&P.world==='sub'?ALN.b:1)*(P.world==='mall'?INT.b:1),portal:inBank||(inLib&&portBuf2),after:AW(P.world==='taxi'?()=>snowDraw(C,t):P.world==='lmall'?()=>walkDraw(C,t,MWALK,MWPATH):P.world==='town'?()=>walkDraw(C,t):(P.world==='dawn'&&zone==='school')?()=>drawMotes(C,t,motesS,.3,3.4,(x,f)=>.25+.6*f):(P.world==='junk'&&zone==='junk')?()=>{drawMotes(C,t,motesJ,.3,11.5,(x,f)=>.3+.6*f);if(GH.a>.01)ghostDraw(C);}:((P.world==='night'||P.world==='junk')&&GH.a>.01)?()=>ghostDraw(C):P.world==='mall'?()=>{if(zone!=='mall')drawMotes(C,t,motes,15.2,6.4,(x,f)=>.22+.9*Math.max(0,1-(x-7)/17)*f);else drawMotes(C,t,motesM,5.5,14,(x,f)=>.22+.5*f);if(BG.st)bgDraw(C,t);}:null,C)});
  requestAnimationFrame(frame);
}
// ---- the dreams wear down: fog closes in, a door jams, the stairs in the old mall fall in, rumbles, wind, breath
function fogMul(){return P.world==='vault'||P.world==='ufo'?1:Math.max(.55,1-Math.max(0,KS.n-2)*.065);}
function ltZone(){const L={p:0,f0:.75,fr:.5,fs:14,gut:false,lean:1,g:false};
  if(P.world==='cabin'&&!ST.open){L.p=.07;L.f0=.4;L.fr=.75;L.fs=22;L.gut=true;L.lean=2.6;}
  else if(zone==='dome'){L.f0=.93;L.fr=.1;L.fs=6;L.lean=.4;}
  else if(zone==='library'){L.p=.05+KS.n*.01;L.g=true;if(P.x>LX0+33){L.p=.3+KS.n*.02;L.lean=1.8;}}
  else if(zone==='jungle'||zone==='forest'){L.f0=.7;L.lean=1.3;}
  else if(P.world==='taxi'&&!TX.lock){L.p=.12;L.lean=2.4;L.f0=.55;L.fr=.6;L.fs=20;}
  return L;}
const AG={rum:30,br:6,wind:null,jam:false,col:false};
function ageStep(dt,t){const n=KS.n;
  const jam=n>=4;if(jam!==AG.jam){AG.jam=jam;HIDE.jamdoor=!jam;JDC[1]=jam?0:-999;JDC[4]=jam?2.1:-998;}
  const col=n>=5;if(col!==AG.col){AG.col=col;HIDE.lmcollapse=!col;LMC[1]=col?0:-999;LMC[4]=col?6:-998;}
  if(!started||paused||!AC||AC.state!=='running')return;
  if(n>=3){AG.rum-=dt;if(AG.rum<0){AG.rum=Math.max(12,40-n*3)+Math.random()*20;burst(28+Math.random()*24,.7,3.5+Math.random()*2,.12+.035*n,'lowpass');if(n>=6)setTimeout(()=>burst(60,.5,1.6,.08,'lowpass'),1600);}}
  if(n>=4){AG.br-=dt;if(AG.br<0){const run=keys.ShiftLeft||keys.ShiftRight;AG.br=(run?2.3:3.9)+Math.random()*.6;const v=.01+.003*(n-4);burst(700,.6,1.1,v);setTimeout(()=>burst(420,.6,1.4,v*1.2),run?900:1350);}}
  const out=['out','dart','field','inlet','dawnlot','town','forest','jungle','taxi','txtown','sub','cabin'].includes(zone);
  if(!AG.wind&&n>=4){const s=AC.createBufferSource();s.buffer=white;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1700;f.Q.value=5;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();AG.wind={f,g};}
  if(AG.wind){const w=out&&n>=4?.0045*(n-3)*(.55+.45*Math.sin(t*.37)*Math.sin(t*.13)):0;AG.wind.g.gain.setTargetAtTime(w,AC.currentTime,.6);AG.wind.f.frequency.setTargetAtTime(1500+500*Math.sin(t*.21),AC.currentTime,.8);}}
function AW(f,C){return(f||APP.on)?()=>{if(f)f();if(APP.on)appDraw(C);}:null;}
// ---- figures at the edge of sight: far and rare early on, nearer and bolder as the keys add up
const APP={on:0,cd:25,t:0,a:0,p:[0,0,0],dk:false,life:4},apArr=new Float32Array(54),apBuf=gl.createBuffer();
function appStep(dt,t){const n=KS.n;if(!started||paused)return;
  if(!APP.on){if(n<2||seq||INT.st||TX.lock||ALN.st||P.world==='vault'||P.world==='ufo')return;APP.cd-=dt;if(APP.cd>0)return;APP.cd=Math.max(14,46-n*3.5)+Math.random()*20;
    const dmin=Math.max(7,18-n*1.2),dmax=dmin+10;for(let k=0;k<14;k++){const d=dmin+Math.random()*(dmax-dmin),a=P.yaw+(Math.random()-.5)*1.3,x=P.x-Math.sin(a)*d,z=P.z-Math.cos(a)*d,y=P.y;
      if(!hit(x,y+.05,z,1.7)&&hit(x,y-.25,z,.2)){APP.on=1;APP.w=P.world;APP.t=0;APP.a=0;APP.p=[x,y,z];APP.dk=n>=5&&Math.random()<.5;APP.life=3+Math.random()*3+n*.3;if(n>=4)whisper();break;}}return;}
  if(APP.w&&APP.w!==P.world){APP.on=0;APP.ck=0;return;}if(APP.ck)return;APP.t+=dt;const d=Math.hypot(APP.p[0]-P.x,APP.p[2]-P.z);if(n>=6&&APP.t>1&&d>3){const k=.5*dt/d;APP.p[0]+=(P.x-APP.p[0])*k;APP.p[2]+=(P.z-APP.p[2])*k;}
  if(d<Math.max(3.5,6-n*.25)&&APP.t<APP.life)APP.life=APP.t+.3;
  APP.a=APP.t<1?APP.t:APP.t>APP.life?Math.max(0,1-(APP.t-APP.life)/.8):1;if(APP.t>APP.life+.8)APP.on=0;}
function appDraw(C){const R=C.R,hw=.46,h=1.9,c=(APP.dk?.04:.26)*APP.a,x=APP.p[0],y=APP.p[1]+.02,z=APP.p[2];let o=0;
  if(APP.dk){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U.uMode,1);}
  [[-1,0,0,1],[1,0,1,1],[1,1,1,0],[-1,0,0,1],[1,1,1,0],[-1,1,0,0]].forEach(v=>{apArr[o++]=x+R[0]*hw*v[0];apArr[o++]=y+h*v[1];apArr[o++]=z+R[2]*hw*v[0];apArr[o++]=(APP.dk?0:.5)+v[2]*.5;apArr[o++]=v[3];apArr[o++]=c*.85;apArr[o++]=c*.92;apArr[o++]=c*1.15;apArr[o++]=APP.dk?APP.a*.9:.35;});
  gl.uniform3f(U.uOff,0,0,0);gl.uniform1f(U.uYaw,0);gl.bindBuffer(gl.ARRAY_BUFFER,apBuf);gl.bufferData(gl.ARRAY_BUFFER,apArr,gl.DYNAMIC_DRAW);bind();gl.bindTexture(gl.TEXTURE_2D,TEX.passer.t);gl.drawArrays(gl.TRIANGLES,0,6);
  if(APP.dk){gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(U.uMode,2);}}
// ---- the first time near the stopped clock: someone stands at it, and for a moment it reads 11:11
const CKD={st:0,t:0};
function ckDemo(dt){if(CKD.st&&CKD.st<9&&(solved||KS.clock||P.world!=='mall')){if(APP.ck){APP.ck=0;APP.on=0;}if(!solved&&!KS.clock){HIDE.gcDoor=false;HIDE.gcOpen=true;HIDE.gcA=false;HIDE.gcB=true;}CKD.st=9;}
  if(paused||P.world!=='mall'||solved||KS.clock)return;if(CKD.st===0){if(P.y>14&&Math.hypot(P.x-13.4,P.z-27)<8&&!seen.ckdemo){seen.ckdemo=1;CKD.st=1;CKD.t=0;APP.on=1;APP.ck=1;APP.w='mall';APP.t=0;APP.a=0;APP.p=[13.4,15,26.75];APP.dk=false;APP.life=99;APP.cd=40;}return;}
  if(CKD.st>=9)return;CKD.t+=dt;const T=CKD.t;
  // fade in, the hands jump to 11:11, the case door swings open, it walks in and is gone, the door shuts, the hands fall back
  if(APP.ck){if(T<1)APP.a=T;else if(T<2.8)APP.a=1;else{const k=Math.min(1,(T-2.8)/1.5);APP.p[2]=26.75-1.45*(.5*k+.5*k*k*(3-2*k));APP.a=Math.max(0,Math.min(1,(APP.p[2]-25.45)/.55));if(k>=1){APP.ck=0;APP.on=0;}}}
  if(CKD.st===1&&T>1.2){CKD.st=2;HIDE.gcA=true;HIDE.gcB=false;[0,.5,1].forEach(q=>setTimeout(()=>burst(1300,14,.6,.05),q*1000));}
  if(CKD.st===2&&T>2.5){CKD.st=3;HIDE.gcDoor=true;HIDE.gcOpen=false;burst(520,9,.7,.035);burst(140,.8,.3,.12,'lowpass');}
  if(CKD.st===3&&T>4.6){CKD.st=5;HIDE.gcDoor=false;HIDE.gcOpen=true;burst(110,.8,.35,.3,'lowpass');burst(900,3,.06,.06);}
  if(CKD.st===5&&T>5.1){CKD.st=9;HIDE.gcA=false;HIDE.gcB=true;}}
// ---- the candle on the mezzanine: someone blows it out as you come near
const MC={st:0,t:0};
function mcStep(dt){if(paused||P.world!=='night')return;if(MC.st===0){if(Math.abs(P.y-MCP[1]+.76)<1&&Math.hypot(P.x-MCP[0],P.z-MCP[2])<3.4){MC.st=1;MC.t=0;}return;}MC.t+=dt;
  if(MC.st===1&&MC.t>1.1){MC.st=2;MC.t=0;HIDE.mcf=true;HIDE.msmk=false;burst(520,.4,.8,.28);burst(260,.6,1.2,.1,'lowpass');}
  if(MC.st===2){const k=Math.min(1,MC.t/3.2);dynOff.msmk[1]=k*.55;dynOff.msmk[0]=Math.sin(MC.t*2.3)*.05*k;dynFade.msmk=1-k;if(k>=1){MC.st=3;HIDE.msmk=true;delete dynFade.msmk;}}}
// ---- the first time the bank door opens: someone in the middle of the hall walks through the counter into the vault
const BG={st:0,t:0,p:[27,15,32],a:0},bgArr=new Float32Array(54),bgBuf=gl.createBuffer();
function bgStep(dt){if(BG.armed&&!BG.st&&P.world==='mall'&&(zone==='bank'||P.x<36.5)&&P.y>14){BG.armed=0;BG.st=1;BG.t=0;}if(!BG.st||paused)return;BG.t+=dt;const T=BG.t;
  if(T<.05&&!BG.s){BG.s=1;burst(700,.5,2.2,.07);burst(110,.7,3,.18,'lowpass');}
  const k=Math.max(0,Math.min(1,(T-2)/7)),e=k*k*(3-2*k),A=[27,32],B=[21.1,34.8],Cc=[21.1,41.8],l1=Math.hypot(B[0]-A[0],B[1]-A[1]),l2=Cc[1]-B[1],d=e*(l1+l2);if(d<l1){BG.p[0]=A[0]+(B[0]-A[0])*d/l1;BG.p[2]=A[1]+(B[1]-A[1])*d/l1;}else{BG.p[0]=B[0];BG.p[2]=B[1]+(d-l1);}
  BG.a=T<1.4?T/1.4:T>9?Math.max(0,1-(T-9)/.8):1;
  if(T>9.8){BG.st=0;BG.s=0;}}
function bgDraw(C,t){const R=C.R,hw=.5,h=2,c=.6*BG.a,x=BG.p[0],y=BG.p[1]+.02,z=BG.p[2];let o=0;
  [[-1,0,0,1],[1,0,1,1],[1,1,1,0],[-1,0,0,1],[1,1,1,0],[-1,1,0,0]].forEach(v=>{bgArr[o++]=x+R[0]*hw*v[0];bgArr[o++]=y+h*v[1];bgArr[o++]=z+R[2]*hw*v[0];bgArr[o++]=.5+v[2]*.5;bgArr[o++]=v[3];bgArr[o++]=c*.85;bgArr[o++]=c*.92;bgArr[o++]=c*1.15;bgArr[o++]=.35;});
  gl.uniform3f(U.uOff,0,0,0);gl.uniform1f(U.uYaw,0);gl.bindBuffer(gl.ARRAY_BUFFER,bgBuf);gl.bufferData(gl.ARRAY_BUFFER,bgArr,gl.DYNAMIC_DRAW);bind();gl.bindTexture(gl.TEXTURE_2D,TEX.passer.t);gl.drawArrays(gl.TRIANGLES,0,6);}
// ---- the very first time: the mall dark and silent until you strike the lighter
const INT={st:0,b:1,a:1,t:0};
function introStep(dt){if(!INT.st||paused)return;INT.t+=dt;if(INT.st===1){if(LT.on&&LT.f>.5){INT.st=2;INT.t=0;}return;}
  const k=Math.min(1,INT.t/2.2);INT.b=.02+.98*k*k;INT.a=k;if(k>=1){INT.st=0;INT.b=1;INT.a=1;setTimeout(()=>caption('the mall is closed for the day.'),600);}}
// ---- which dreams have been walked in: only those show in level select
const DKEYS={5:[0,1],7:[2],9:[3],8:[4],14:[5],10:[6],11:[7],12:[8],13:[9]},VISITS=(()=>{try{return JSON.parse(localStorage.getItem('dw-visits')||'{}')||{};}catch(e){return{};}})(),DREAMOF={mall:1,lake:2,night:3,bunker:4,deep:4,forest:5,cabin:6,dart:7,junk:8,sub:9,town:10,lmall:11,inlet:12,dawn:13,taxi:14},EXPL=new Set([1]);
try{(JSON.parse(localStorage.getItem('dw-explored')||'[]')||[]).forEach(d=>EXPL.add(+d));const s=JSON.parse(localStorage.getItem('dw-save')||'null');if(s&&s.got)s.got.forEach((g,i)=>{if(g&&KEYS[i]&&DREAMOF[KEYS[i][0]])EXPL.add(DREAMOF[KEYS[i][0]]);});}catch(e){}
function explStep(){if(!started||seq)return;const d=DREAMOF[P.world];if(d&&d!==VISITS.cur){VISITS.cur=d;VISITS[d]=(VISITS[d]||0)+1;try{const o={};for(const k in VISITS)if(k!=='cur')o[k]=VISITS[k];localStorage.setItem('dw-visits',JSON.stringify(o));}catch(e){}}if(d&&!EXPL.has(d)){EXPL.add(d);try{localStorage.setItem('dw-explored',JSON.stringify([...EXPL]));}catch(e){}}}
// ---- main menu, save and load
let FREE=false;
const SCOLS=()=>[gcCol,bdoorCol,tfloorCol,crawlCol,wdoorCol].concat(cdoorCols.map(q=>q.c),platCols.map(q=>q.c));
function saveRead(){try{const s=JSON.parse(localStorage.getItem('dw-save')||'null');return s&&s.v===1&&s.got&&s.got.length===KEYS.length?s:null;}catch(e){return null;}}
function saveWrite(s){try{s.when=Date.now();s.wd=KS.wd||!!s.wd;s.wg=KS.wg||!!s.wg;localStorage.setItem('dw-save',JSON.stringify(s));return true;}catch(e){return false;}}
function saveGame(){if(!started||seq||PL.dir||typing||ALN.st||TX.lock||WD.lock||WG.st===1||(CKD.st>0&&CKD.st<9)||MC.st===1||MC.st===2||INT.st)return false;
  return saveWrite({v:1,clock:KS.clock,bg:KS.bg,got:KS.got,P:{world:P.world,x:P.x,y:P.y,z:P.z,yaw:P.yaw,pitch:P.pitch},PL:{off:PL.off,hx:PL.hx,dest:PL.dest},f:{solved,bankOpen,tvOn,dispensed,capT,capKind,sealed,stOpen:ST.open,lp:LP.open?LP.d:0,vis:VIS.st>=3?3:0},CND:CND.slice(),HIDE:Object.assign({},HIDE),dyn:JSON.parse(JSON.stringify(dynOff)),col:SCOLS().map(c=>[c[1],c[4]]),CK:{h:CK.h,m:CK.m},seen:Object.assign({},seen)});}
function loadGame(){const s=saveRead();if(!s)return false;KS.clock=!!s.clock;KS.bg=!!s.bg;KS.wd=!!s.wd;KS.wg=!!s.wg;resetRun();KS.got=s.got.map(Boolean);KS.n=KS.got.filter(Boolean).length;FREE=false;fadeEl.style.opacity=0;
  if(!s.fresh){const f=s.f;solved=f.solved;bankOpen=f.bankOpen;tvOn=f.tvOn;dispensed=f.dispensed;capT=f.capT;capKind=f.capKind;sealed=f.sealed;ST.open=f.stOpen;if(f.lp)lpOpen(f.lp);VIS.st=f.vis;HIDE.camoff=VIS.st===3;PL.off=s.PL.off;PL.hx=s.PL.hx;PL.dest=s.PL.dest;
    s.CND.forEach((v,i)=>CND[i]=v);for(const k in s.HIDE)if(k in HIDE)HIDE[k]=s.HIDE[k];for(const k in s.dyn)if(dynOff[k])s.dyn[k].forEach((v,i)=>dynOff[k][i]=v);
    const C=SCOLS();if(s.col.length===C.length)s.col.forEach((v,i)=>{C[i][1]=v[0];C[i][4]=v[1];});
    HIDE.bcar=HIDE.sp1=HIDE.sp2=true;dynOff.bcar[2]=150;if(!ST.open)HIDE.wolf=true;CK.h=s.CK.h;CK.m=s.CK.m;Object.assign(seen,s.seen);if(HIDE.mcf){MC.st=3;HIDE.msmk=true;}
    const p=s.P;P.h=HT;P.world=p.world;cols=worlds[p.world].cols;P.x=p.x;P.y=p.y;P.z=p.z;P.eye=p.y;P.vy=0;P.yaw=p.yaw;P.pitch=p.pitch;zone=zoneOf();snapFog();}
  HIDE.ltree=null;return true;}
const mkB=(txt,fn)=>{const b=document.createElement('button');b.textContent=txt;b.addEventListener('click',e=>{e.stopPropagation();fn(b);});return b;};
const LVB=[...startEl.querySelectorAll('[data-d]')];
const enter=()=>{started=true;startEl.style.display='none';$('pbtn').style.display='block';audioInit();grab();setTimeout(()=>{if(!locked&&!touchUsed)hintEl.style.opacity=.8;},1200);};
const bStart=mkB('start game',()=>{FREE=false;KS.got.fill(false);KS.n=0;KS.clock=false;KS.bg=false;KS.wd=false;KS.wg=false;resetRun();INT.st=1;INT.b=.02;INT.a=0;INT.t=0;begin(1);setTimeout(()=>{if(INT.st===1)caption('i think i still have my lighter?');},6200);}),
 bLoad=mkB('load game',()=>{if(!saveRead())return;enter();loadGame();setTimeout(()=>caption('where you left off.'),1200);}),
 bLevels=mkB('level select',()=>menuShow(true)),bBack=mkB('back',()=>menuShow(false));
LVB[0].before(bStart,bLoad,bLevels);LVB[LVB.length-1].after(bBack);
function menuShow(lv){const s=saveRead(),n=s?s.got.filter(Boolean).length:0;bLoad.textContent=s?'load game  ·  '+n+(n===1?' key':' keys'):'load game  ·  nothing saved';bLoad.style.opacity=s?1:.4;
  [bStart,bLoad,bLevels].forEach(b=>b.style.display=lv?'none':'');LVB.forEach(b=>{const d=+b.dataset.d;b.style.display=lv&&EXPL.has(d)?'':'none';let q=b.querySelector('.q');if(!q){q=document.createElement('i');q.className='q';q.style.cssText='opacity:.28;margin-left:.9em;font-style:normal;letter-spacing:.2em';q.textContent='???';b.appendChild(q);}const ks=DKEYS[d],got=s?s.got:KS.got;q.style.display=ks&&ks.some(i=>!got[i])?'':'none';});bBack.style.display=lv?'':'none';}
{const bs=mkB('save game',b=>{const ok=saveGame();b.textContent=ok?'saved.':"can't save right now";setTimeout(()=>b.textContent='save game',1600);}),
  bl=mkB('load game',()=>{if(!saveRead()){bl.textContent='nothing saved';setTimeout(()=>bl.textContent='load game',1600);return;}paused=false;pauseEl.style.display='none';seq=null;loadGame();resume();if(!touchUsed)grab();});
 $('pmute').after(bs,bl);}
// keys kept by the older version become a save
try{const o=JSON.parse(localStorage.getItem('dw-keys')||'null');if(o&&o.length===KEYS.length&&o.some(Boolean)&&!saveRead())saveWrite({v:1,fresh:true,got:o.map(Boolean)});localStorage.removeItem('dw-keys');}catch(e){}
KS.got.fill(false);KS.n=0;menuShow(false);
// ---- the pyramid
const PYQ='bjRyrDVipXo9c3tz5DBsvHYwNz5x6TB66X42cnto6mJ3oXQrcnt14y1uuj9SYzNirC9ipX10Ny9v6WJvqHo9O3tz5Ccjun83YHcn+Cpm6XU5ZTAn5Swjq3QsYD5i4mwJp342cnto6mJqvTEvdign6S9zvWh2NyJo+WJ0rGM9NzJprCt35xsvfzpz6TRmuzEheC4n7TBm6XI5ZSl+5Sxk6WYwcjUn9S126WY5fD4rhjtsvDE8eHtp4zYjoXAucntz42JgqGMqbntm4C4jpnd4fi8n7S5sp3R2HTlirCVmp2U0cntw5TZr6WUwcnt36S1zpXR4bjRyrDJiumJ2HTZo/zYjpnd4YzNi4WJiu3R4YDpr5yttrjEsfylo+SVr6WM3eDZ0rC1l6WUwcjJ1rC10pz9SYzNm4ikjsH4tNz1o/mJvrGUsfjVgrC9m6WI9cnt+4zdx6XUqcjpq/2w=',PYK=[23,91,7,140,66,3,201,17,88],pyEl=document.createElement('div');pyEl.style.cssText='position:fixed;inset:0;z-index:3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.1em;pointer-events:none;text-align:center;padding:2em;color:#efe2c0;letter-spacing:.18em;font-size:clamp(12px,2vw,17px);text-shadow:0 0 14px rgba(160,130,255,.6)';document.body.appendChild(pyEl);
const PYR={on:false,t:0,L:null};
function pyTouch(){if(PYR.on)return;if(!PYR.L){const b=atob(PYQ);let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b.charCodeAt(i)^PYK[i%PYK.length]);PYR.L=s.split('\n');}
  PYR.on=true;PYR.t=0;pyEl.innerHTML='';PYR.L.forEach(l=>{const d=document.createElement('div');d.textContent=l;d.style.opacity=0;d.style.transition='opacity 2.4s';pyEl.appendChild(d);});pyEl.style.display='flex';
  [[220,.02],[277.2,.015],[329.6,.012],[440,.008]].forEach(q=>{const h=tone('sine',q[0],0);if(h){h.g.gain.linearRampToValueAtTime(q[1],AC.currentTime+6);h.g.gain.setValueAtTime(q[1],AC.currentTime+40);h.g.gain.linearRampToValueAtTime(0,AC.currentTime+48);setTimeout(()=>{try{h.o.stop();}catch(e){}},49000);}});}
function pyStep(dt){if(!PYR.on||paused)return;PYR.t+=dt;const T=PYR.t,n=PYR.L.length;fadeEl.style.background='#000';fadeEl.style.opacity=Math.min(.82,T/3)*(T>n*3.4+12?Math.max(0,1-(T-n*3.4-12)/4):1);
  [...pyEl.children].forEach((d,i)=>{if(T>2.5+i*3.4)d.style.opacity=1;});if(T>n*3.4+12){pyEl.style.opacity=Math.max(0,1-(T-n*3.4-12)/4);}if(T>n*3.4+16.5){PYR.on=false;pyEl.style.display='none';pyEl.style.opacity=1;fadeEl.style.opacity=0;}}
// ---- dream 14: the taxi down the mountain
const TX={drift:0,lat:0,vs:0,st:'wait',t:0,s:60,v:0,h:0,door:0,lock:false,town:false,said:{},pt:0,pdir:0,blink:0,dw:[0,0],eng:null,c:[0,0,0,0]},TXSTOP=TX0+.3,
 TXLINES=[[400,'"hang on."',null],[650,'"weigh scale. been closed since the slide."',.7],[1040,'"viewpoint\'s up there. clear night, you can see three valleys."',-.9],[1330,'"kid went over right there. every winter, somebody does."',-1.1],
  [1560,'"hold your breath through the shed. it\'s good luck."',0],[1990,'"that bridge is older than i am. don\'t look down."',0],[2250,'"oops! almost passed out!"',null],[2370,'"don\'t ever stay at that motel."',.8],[2700,'"almost there."',null]];
function txOK(x,z){return TX.town?(x>TXE[0]+3.6&&x<TXE[0]+34&&z>TXE[2]-45&&z<TXE[2]+45):(x>-5.5&&x<5.6&&z>-TX0-25&&z<-TX0+25);}
function txEngStop(){if(TX.eng){try{TX.eng.o.stop();TX.eng.o2.stop();}catch(e){}TX.eng=null;}}
function txReset(){txEngStop();TK.forEach(k=>{k.on=false;HIDE['trk'+k.n]=true;});TKcd=24;TK[0].on=true;TK[0].s=TX0+150;TK[0].v=27;TK[0].hn=1;TK[0].w=TK[0].r=0;Object.assign(TX,{drift:0,lat:0,vs:0,st:'wait',t:0,s:60,v:0,door:0,lock:false,town:false,said:{},pt:0,blink:0});HIDE.txcar=HIDE.txdoor=HIDE.txarm=HIDE.txglare=true;HIDE.txbag0=false;dynOff.txbag0[0]=5.4;dynOff.txbag0[1]=TXY0;dynOff.txbag0[2]=-TX0+1.1;dynYaw.txbag0=.3;}
function txCar(s){const a=txAt(s),c1=Math.cos(a[3]),s1=Math.sin(a[3]),lat=1.9+TX.drift*1.6,yw=a[3]+TX.drift,c=Math.cos(yw),sn=Math.sin(yw),x=a[0]+c1*lat,z=a[2]-s1*lat,W=(lx,lz)=>[x+c*lx+sn*lz,z-sn*lx+c*lz];a[3]=yw;
  dynOff.txcar[0]=x;dynOff.txcar[1]=a[1];dynOff.txcar[2]=z;dynYaw.txcar=dynYaw.txglare=a[3];const d=W(.9,.15);dynOff.txdoor[0]=d[0];dynOff.txdoor[1]=a[1];dynOff.txdoor[2]=d[1];dynYaw.txdoor=a[3]+TX.door*1.15;
  const sh=W(-.3,-.12);dynOff.txarm[0]=sh[0];dynOff.txarm[1]=a[1]+1.02;dynOff.txarm[2]=sh[1];dynYaw.txarm=a[3]+TX.pdir;TX.dw=W(1.1,.7);TX.c=[x,a[1],z,a[3]];return W;}
function txBoard(){TKcd=Math.min(TKcd,7);TX.st='board';TX.t=0;TX.lock=true;P.h=1;TX.blink=1;HIDE.txbag0=true;LT.on=false;burst(260,.8,.35,.35,'lowpass');burst(1800,3,.05,.15);TX.h=TX.c[3];}
function txExit(){TX.blink=1;const p=txP(TX.s-.7,4.4,0);P.x=p[0];P.z=p[2];P.y=TXE[1];P.eye=P.y;P.vy=0;P.h=HT;P.yaw=TX.c[3]-Math.PI/2;P.pitch=0;TX.lock=false;TX.town=true;TX.st='done';
  HIDE.txcar=HIDE.txdoor=HIDE.txarm=HIDE.txglare=true;const b=txP(TX.s-.2,5.2,0);dynOff.txbag0[0]=b[0];dynOff.txbag0[1]=TXE[1];dynOff.txbag0[2]=b[2];HIDE.txbag0=false;txEngStop();zone=zoneOf();snapFog();burst(260,.8,.35,.3,'lowpass');}
function txStep(dt,t){if(P.world!=='taxi'||!started){if(TX.eng)txEngStop();return;}if(paused)return;TX.t+=dt;trkStep(dt);TX.bump=(TX.bump||0)*Math.exp(-dt*4);if(!TX.lock)ST.shake=TX.bump;
  if(TX.blink>0){TX.blink=Math.max(0,TX.blink-dt*2.2);fadeEl.style.background='#000';fadeEl.style.opacity=Math.min(1,TX.blink*1.6).toFixed(3);}
  const st=TX.st;if(st==='wait'){if(Math.hypot(P.x-TXS[0],P.z-TXS[2])>45){TX.st='done';TX.town=Math.hypot(P.x-TXE[0],P.z-TXE[2])<70;zone=zoneOf();return;}if(TX.t>9){TX.st='arrive';TX.t=0;}return;}
  if(st==='done')return;
  if(st==='arrive'){const u=Math.min(1,TX.t/20),s0=TX.s;TX.s=60+(TXSTOP-60)*(1-(1-u)*(1-u));TX.v=(TX.s-s0)/Math.max(dt,1e-4);if(u>=1){TX.st='open';TX.t=0;TX.v=0;[0,.32].forEach(d=>setTimeout(()=>{const h=tone('square',415,.04);if(h)setTimeout(()=>{try{h.o.stop();}catch(e){}},220);},d*1000));setTimeout(()=>caption('"get it!"'),900);setTimeout(()=>{burst(260,.8,.35,.35,'lowpass');burst(1800,3,.05,.15);},600);}}
  else if(st==='open'){TX.door=Math.min(1,Math.max(0,(TX.t-.6)/.8));}
  else if(st==='board'){if(TX.t>.7)TX.door=Math.max(0,1-(TX.t-.7)/.7);if(TX.t>.8&&!TX.said.b){TX.said.b=1;caption('someone small is sitting up front. she does not turn around.');}if(TX.t>2.4){TX.st='ride';TX.t=0;burst(90,.7,1,.4,'lowpass');}}
  else if(st==='ride'){let vt=26;for(let la=0;la<60;la+=4){const k=Math.abs(txK(TX.s+la));if(k>0)vt=Math.min(vt,Math.sqrt(8.5/k)+la*.12);}const rem=TXEND-TX.s;vt=Math.min(vt,Math.sqrt(10*Math.max(0,rem)));TX.vs+=(vt-TX.vs)*Math.min(1,dt*1.8);if(rem<20)TX.vs=Math.min(TX.vs,vt);
    TX.v=TX.v<TX.vs?Math.min(TX.vs,TX.v+3.2*dt):Math.max(TX.vs,TX.v-6*dt);TX.s+=Math.max(TX.v,rem>.3?.4:0)*dt;
    for(const L of TXLINES)if(TX.s>L[0]&&!TX.said[L[0]]){TX.said[L[0]]=1;caption(L[1]);if(L[2]!==null){TX.pt=3.4;TX.pdir=L[2];}}
    const k=txK(TX.s),la=TX.v*TX.v*k,dt2=Math.max(-.24,Math.min(.24,la*.03));TX.dv=(TX.dv||0)+((dt2-TX.drift)*11-TX.dv*3)*dt;if(Math.abs(la)>7&&Math.random()<dt*.6)TX.dv+=(Math.random()<.5?-1:1)*.35*Math.min(1,Math.abs(la)/12);TX.drift+=TX.dv*dt;TX.drift=Math.max(-.3,Math.min(.3,TX.drift));const sk=Math.abs(TX.drift)+Math.abs(TX.dv)*.15;if(sk>.08&&Math.random()<dt*(sk*14))burst(2200+Math.random()*900,6,.4,Math.min(.11,.03+sk*.25));TX.bump=Math.max(TX.bump||0,Math.min(.12,Math.abs(TX.dv)*.12));
    if(rem<.35){TX.st='there';TX.t=0;TX.v=0;setTimeout(()=>caption('"hey, we\'re at where you need to go!"'),400);setTimeout(()=>{burst(260,.8,.35,.35,'lowpass');burst(1800,3,.05,.15);},1400);}}
  else if(st==='there'){TX.door=Math.min(1,Math.max(0,(TX.t-1.4)/.8));}
  TX.pt=Math.max(0,TX.pt-dt);HIDE.txarm=TX.pt<=0;HIDE.txcar=false;HIDE.txdoor=false;HIDE.txglare=TX.lock;const W=txCar(TX.s),Y=TX.c[1],h=TX.c[3];
  if(st!=='ride'){TX.drift*=Math.max(0,1-dt*3);TX.dv=0;}
  if(TX.lock){const k=txK(TX.s);TX.lat+=(Math.max(-.09,Math.min(.09,TX.v*TX.v*k*.01))-TX.lat)*Math.min(1,dt*2.5);const p=W(.35+TX.lat,.75);P.x=p[0];P.z=p[1];P.y=Y+.45+.012*Math.sin(t*13)*TX.v/26;P.eye=P.y;P.vy=0;P.yaw+=h-TX.h;TX.h=h;ST.shake=(st==='ride'?.035+.03*TX.v/26:0)+(TX.bump||0);}
  const lit=(slot,p,y,w,col)=>{DLA[slot*4]=p[0];DLA[slot*4+1]=y;DLA[slot*4+2]=p[1];DLA[slot*4+3]=w;DCA[slot*3]=col[0];DCA[slot*3+1]=col[1];DCA[slot*3+2]=col[2];};
  lit(1,W(0,-7),Y+.4,2.4,[1,.93,.78]);lit(2,W(0,-15),Y+.4,1.5,[1,.93,.78]);lit(3,W(-.15,-1.02),Y+.8,.34,[1,.5,.18]);lit(4,W(0,3),Y+.5,.5,[1,.1,.08]);
  if(AC&&AC.state==='running'){if(!TX.eng){const o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=520;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(master);o.start();o2.start();TX.eng={o,o2,f,g};}
    const d=Math.hypot(P.x-TX.c[0],P.z-TX.c[2]),fq=34+TX.v*2.3+(st==='open'||st==='there'||st==='board'?0:4*Math.sin(t*3)),gv=TX.lock?.05:.08*Math.max(0,1-d/110);
    TX.eng.o.frequency.value=fq;TX.eng.o2.frequency.value=fq*.5;TX.eng.g.gain.value=gv;}}
const TK=[0,1,2].map(n=>({n,on:false,s:0,v:27,w:0,r:0,hn:0}));let TKcd=0;
function trkStep(dt){const ride=TX.st==='ride'||TX.st==='board',at=ride?TX.s:TX0,vx=P.x,vz=P.z;
  if(!TX.town&&TX.st!=='done'&&TX.st!=='there'){TKcd-=dt;if(TKcd<0&&at<2450){const k=TK.find(k=>!k.on);if(k){k.on=true;k.s=Math.min(2560,at+(ride?240+Math.random()*120:150));k.v=25+Math.random()*6;k.w=k.r=0;k.hn=!ride&&Math.random()<.6?1:0;TKcd=ride?11+Math.random()*13:22+Math.random()*10;}}}
  for(const k of TK){if(!k.on){HIDE['trk'+k.n]=true;continue;}k.s-=k.v*dt;if(k.s<Math.max(0,at-120)||TX.town){k.on=false;HIDE['trk'+k.n]=true;continue;}
    const a=txAt(k.s),c=Math.cos(a[3]),sn=Math.sin(a[3]),o=dynOff['trk'+k.n];o[0]=a[0]-c*1.95;o[1]=a[1];o[2]=a[2]+sn*1.95;dynYaw['trk'+k.n]=a[3]+Math.PI;HIDE['trk'+k.n]=false;
    const d=Math.hypot(vx-o[0],vz-o[2]),ahead=k.s>at;
    if(!k.r&&ahead&&d<45){k.r=1;burst(70,.6,1.6,.35,'lowpass');if(k.hn){[0,.12].forEach(q=>setTimeout(()=>{const h1=tone('square',233,.05),h2=tone('square',294,.04);setTimeout(()=>{[h1,h2].forEach(h=>{if(h)try{h.o.stop();}catch(e){}});},1100);},q*1000));}}
    if(!k.w&&d<14){k.w=1;burst(140,.5,1.8,.6,'lowpass');burst(650,.5,1.2,.22);burst(2400,.4,.8,.07);TX.bump=.3;}}}
const SNN=1350,snArr=new Float32Array(SNN*54),snBuf=gl.createBuffer(),SNS=[];for(let i=0;i<SNN;i++)SNS.push([Math.random(),Math.random(),Math.random(),(.025+Math.random()*.03)*1.1]);
function snowDraw(C,t){const R=C.R,Up=C.Up,B=[26,14,26],cx=P.x,cy=P.eye+P.eh,cz=P.z,car=!HIDE.txcar,c0=Math.cos(TX.c[3]),s0=Math.sin(TX.c[3]),vx=-Math.sin(TX.c[3])*TX.v,vz=-Math.cos(TX.c[3])*TX.v;let o=0;
  const put=(x,y,z,u,v,c)=>{snArr[o++]=x;snArr[o++]=y;snArr[o++]=z;snArr[o++]=u;snArr[o++]=v;snArr[o++]=c*.9;snArr[o++]=c*.95;snArr[o++]=c;snArr[o++]=.5;};
  const W=(v,c,b)=>c-b/2+(((v-c+b/2)%b)+b)%b;
  for(const q of SNS){const x=W(q[0]*B[0]+1.4*t+Math.sin(t*.7+q[2]*9)*.3,cx,B[0]),y=W(q[1]*B[1]-2.3*t,cy,B[1]),z=W(q[2]*B[2]+.7*t,cz,B[2]);let c=.2,s=q[3];
    if(car){const dx=x-TX.c[0],dz=z-TX.c[2],lx=c0*dx-s0*dz,lz=s0*dx+c0*dz,ly=y-TX.c[1];if(Math.abs(lx)<.98&&lz>-2.55&&lz<2.55&&ly<1.55){for(let k=0;k<6;k++)put(0,0,0,0,0,0);continue;}
      if(lz<-2.5&&lz>-30&&Math.abs(lx)<1.2+(-lz)*.14&&ly<3)c+=1.1*(1+lz/30);}
    let ex=Up[0]*s,ey=Up[1]*s,ez=Up[2]*s;if(TX.lock&&TX.v>2){ex=-vx*.03;ey=-.02;ez=-vz*.03;}
    const a=[x-R[0]*s,y-R[1]*s,z-R[2]*s],b=[x+R[0]*s,y+R[1]*s,z+R[2]*s];
    put(a[0]-ex,a[1]-ey,a[2]-ez,0,1,c);put(b[0]-ex,b[1]-ey,b[2]-ez,1,1,c);put(b[0]+ex,b[1]+ey,b[2]+ez,1,0,c);put(a[0]-ex,a[1]-ey,a[2]-ez,0,1,c);put(b[0]+ex,b[1]+ey,b[2]+ez,1,0,c);put(a[0]+ex,a[1]+ey,a[2]+ez,0,0,c);}
  gl.uniform3f(U.uOff,0,0,0);gl.uniform1f(U.uYaw,0);gl.bindBuffer(gl.ARRAY_BUFFER,snBuf);gl.bufferData(gl.ARRAY_BUFFER,snArr,gl.DYNAMIC_DRAW);bind();gl.bindTexture(gl.TEXTURE_2D,TEX.dot.t);gl.drawArrays(gl.TRIANGLES,0,SNN*6);}
// ---- ALIENS.EXE: the lights go, the house shakes, something comes down the hall
const DCA=new Float32Array(15),ALN={st:0,t:0,b:1,p:[-9,0,11.4],leg:0,step:0,rum:0,nodes:[]},ovEl=document.createElement('div');ovEl.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;background:#f00';document.body.appendChild(ovEl);
function alnStop(){ALN.nodes.forEach(n=>{try{n.stop();}catch(e){}});ALN.nodes=[];}
function alnReset(){alnStop();ALN.st=0;ALN.t=0;ALN.b=1;HIDE.alien=HIDE.abeam=HIDE.ufire=true;dynOff.uearth[2]=0;ST.shake=0;ovEl.style.opacity=0;}
function tone(type,f,g0,dest){if(!AC||AC.state!=='running')return null;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.value=g0;o.connect(g);g.connect(dest||master);o.start();ALN.nodes.push(o);return{o,g};}
function alnStart(){ALN.st=1;ALN.t=0;ALN.b=.05;ALN.p=[-9.4,SBH.FB,11.4];ALN.leg=0;ALN.step=0;ALN.rum=0;LT.on=false;burst(80,.7,1.4,.6,'lowpass');burst(2200,3,.06,.25);}
function alnStep(dt,t){for(let i=0;i<5;i++){DCA[i*3]=1;DCA[i*3+1]=.62;DCA[i*3+2]=.3;}
  if(seq&&seq.s===33)crashLights(seq.t,t);
  if(ALN.st!==1||paused)return;ALN.t+=dt;const T=ALN.t,F=SBH.FB;
  ST.shake=Math.min(1,Math.max(0,(T-.8)/3))*.55;ALN.rum-=dt;if(T>.8&&ALN.rum<0){ALN.rum=.25+Math.random()*.2;burst(35+Math.random()*45,.8,.8,.25+.35*Math.min(1,T/4),'lowpass');}
  if(T>2.6){if(HIDE.abeam){HIDE.abeam=false;burst(300,.5,2.5,.4);const h=tone('sine',140,.0,master);if(h){h.o.frequency.linearRampToValueAtTime(820,AC.currentTime+5);h.g.gain.linearRampToValueAtTime(.05,AC.currentTime+2);}}
    const k=Math.min(1,(T-2.6)/1.2);DLA[4]=-8.6;DLA[5]=F+1.3;DLA[6]=11.4;DLA[7]=2.4*k;DLA[8]=-5.15;DLA[9]=F+1.7;DLA[10]=12.3;DLA[11]=.75*k;for(const j of[1,2]){DCA[j*3]=.7;DCA[j*3+1]=.85;DCA[j*3+2]=1.2;}}
  if(T>4.2){HIDE.alien=false;const p=ALN.p,tg=ALN.leg===0?[-5.15,11.4]:ALN.leg===1?[-5.15,13.3]:[P.x,P.z],dx=tg[0]-p[0],dz=tg[2-1]-p[2],d=Math.hypot(dx,dz),v=ALN.leg<2?.85:1.15;
    if(d<.05&&ALN.leg<2)ALN.leg++;else if(d>0){const s=Math.min(d,v*dt);p[0]+=dx/d*s;p[2]+=dz/d*s;}dynOff.alien[0]=p[0];dynOff.alien[1]=F+.02*Math.sin(T*6);dynOff.alien[2]=p[2];
    ALN.step-=dt;if(ALN.step<0){ALN.step=.95;const pr=Math.max(.15,1-Math.hypot(P.x-p[0],P.z-p[2])/7);burst(70,.9,.35,.55*pr,'lowpass');burst(900,4,.05,.08*pr);}
    if(ALN.leg===2&&Math.hypot(P.x-p[0],P.z-p[2])<.75){ALN.st=2;alnStop();ST.shake=0;fadeEl.style.background='#000';fadeEl.style.opacity=1;HIDE.alien=HIDE.abeam=true;seq={t:0,s:34};}}}
function enterUfo(){ALN.st=0;ALN.b=1;P.world='ufo';cols=worlds.ufo.cols;P.x=0;P.y=.9;P.z=.35;P.eye=P.y;P.vy=0;P.yaw=0;P.pitch=1.35;P.eh=.25;zone='ufo';seen.ufo=1;snapFog();setTimeout(()=>caption('lights over you. this is not the house.'),1800);}
function crashStart(){seq={t:0,s:33};burst(1400,3,.1,.2);burst(90,.7,.8,.5,'lowpass');
  const a=tone('square',640,.05);if(a){for(let i=0;i<20;i++)a.o.frequency.setValueAtTime(i%2?820:600,AC.currentTime+i*.4);}
  if(AC&&AC.state==='running'){const s=AC.createBufferSource();s.buffer=white;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=150;f.frequency.exponentialRampToValueAtTime(3000,AC.currentTime+7);const g=AC.createGain();g.gain.value=.02;g.gain.exponentialRampToValueAtTime(.7,AC.currentTime+7);s.connect(f);f.connect(g);g.connect(master);s.start();ALN.nodes.push(s);}}
function crashLights(T,t){const al=Math.sin(T*Math.PI/.4)>0?1:0;DLA[4]=0;DLA[5]=3.5;DLA[6]=0;DLA[7]=1.6*al;DCA[3]=1;DCA[4]=.06;DCA[5]=.04;
  if(T>3){const k=Math.min(1,(T-3)/4);DLA[8]=0;DLA[9]=2.2;DLA[10]=-5;DLA[11]=3.5*k*(.8+Math.random()*.4);}}
function crashStep(s,dt){const T=s.t;if(T<7){const e=Math.min(1,T/7);dynOff.uearth[2]=26*e*e;ST.shake=.15+e*.85;
    if(T>3){HIDE.ufire=false;const k=(T-3)/4;dynOff.ufire[1]=(Math.random()-.5)*.3;ovEl.style.background='#ff7a1a';ovEl.style.opacity=(k*.55*(.8+Math.random()*.4)).toFixed(3);}
    else{ovEl.style.background='#f00';ovEl.style.opacity=Math.sin(T*Math.PI/.4)>0?.12:0;}}
  else if(!s.snap){s.snap=1;alnStop();ST.shake=0;ovEl.style.opacity=0;HIDE.ufire=true;fadeEl.style.background='#000';fadeEl.style.opacity=1;}
  else if(T>8.8){resetRun();seen.mall=1;if(!FREE)saveWrite({v:1,fresh:true,got:KS.got,clock:KS.clock,bg:KS.bg});s.s=31;s.t=0;seq=s;setTimeout(()=>caption(KS.n>=KEYS.length?'ten keys. the vault.':'the mall again.'+(KS.n&&!KS.ghostTaken?' older.':'')),1200);}}
window.__dw={WD,WG,WDC,use,tvOn:()=>TVon,dynFade,APP,AG,CKD,VISITS,ltZone,INT,BG,MC,VIS,visitStep,txinfo:()=>{let md=0,mk=0;for(let i=1;i<TXN;i++){md=Math.max(md,Math.abs(TXPK[i]-TXPK[i-1]));mk=Math.max(mk,Math.abs(TXPK[i]));}return[TXPH[TXN].toFixed(4),TXE.map(v=>+v.toFixed(1)),md.toExponential(2),mk.toFixed(4)];},txBoardAt:()=>{TX.st='open';TX.t=5;TX.s=TXSTOP;TX.door=1;txBoard();},TX,txBoard,txExit,txReset,ALN,alnStart,crashStart,enterUfo,goDoor:(b,dz)=>{window.__dw.go('night',LPS[0]-b,LF,DZ+dz,-Math.PI/2,0);},LP,lpOpen,saveGame,loadGame,saveRead,menuShow,capsSpent,candSpent,HIDE,P,PL,worlds,keys,command,elevator,ghost:()=>[GH.st,+GH.a.toFixed(2),GH.p.map(v=>+v.toFixed(1))],sealed:()=>sealed,storm:()=>[+ST.t.toFixed(1),ST.wolf,+ST.flash.toFixed(2)],TH,VIS,WALK,walkPos,KS,KEYS,takeKey,tryVault,enterVault,resetRun,LT,CND,strike,lightCandle,libDoor,openCellar,openCabin,pauseOpen,resume,toTitle,state:()=>[started,paused,solved,bankOpen,dispensed],solve,openBank,target,dispense,startFall,seq:()=>seq&&[seq.s,+seq.t.toFixed(1)],go(w,x,y,z,yaw,pitch){P.h=HT;P.world=w;cols=worlds[w].cols;P.x=x;P.y=y;P.z=z;P.eye=y;P.vy=0;if(yaw!=null)P.yaw=yaw;if(pitch!=null)P.pitch=pitch;zone=zoneOf();snapFog();},start(d){started=true;startEl.style.display='none';spawn(d||1);}};
requestAnimationFrame(frame);
})();
</script>
</body>
</html>
