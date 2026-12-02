import os
HERE=os.path.dirname(os.path.abspath(__file__))
SRC=lambda f:open(os.path.join(HERE,'src',f)).read()
s=SRC('base.html')
# the starting mall is rebuilt from mallx.js (three levels, the centre court and its tree, December)
_ma=s.index("/* ---------------------------------------------------------------- the mall */");_mb=s.index("/* ---------------------------------------------------------------- the back hallway */")
s=s[:_ma]+SRC('mallx.js')+"\n"+s[_mb:]
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
head='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>dream walker</title>
<style>
html,body{margin:0;height:100%;background:#000;overflow:hidden;color:#cfc8b8;font-family:"Courier New",ui-monospace,monospace;-webkit-user-select:none;user-select:none}
#c{position:fixed;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated;image-rendering:crisp-edges;touch-action:none}
#start{position:fixed;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:.55em;overflow-y:auto;background:rgba(2,3,9,.86);text-align:center;padding:1em}
#start h1{margin:0 0 .6em;font-size:clamp(22px,5vw,44px);font-weight:400;letter-spacing:.35em;text-indent:.35em;color:#e8dfc8}
#start button{font:inherit;background:none;border:1px solid #3a3f52;color:#e8c98a;padding:.6em 1.4em;min-width:min(22em,84vw);letter-spacing:.22em;font-size:clamp(12px,2.1vw,15px);cursor:pointer;text-align:left}
#start button:hover,#start button:focus-visible{border-color:#e8c98a;background:rgba(232,201,138,.08);outline:none}
#start button span{color:#7d849a;margin-right:1em}
#start .keys{margin-top:1.4em;font-size:clamp(10px,1.7vw,13px);color:#6f7488;line-height:1.9}
#cap{position:fixed;left:0;right:0;bottom:13%;z-index:2;text-align:center;font-size:clamp(12px,2.2vw,18px);letter-spacing:.28em;opacity:0;transition:opacity 2.8s;pointer-events:none;text-shadow:0 0 10px #000,0 0 3px #000;color:#eadfc4}
#hint{position:fixed;top:10px;left:0;right:0;z-index:2;text-align:center;font-size:11px;letter-spacing:.15em;color:#8a8fa3;opacity:0;transition:opacity .6s;pointer-events:none;text-shadow:0 0 6px #000}
#use{position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:3;font:inherit;font-size:clamp(11px,2vw,14px);letter-spacing:.2em;color:#7dffa6;background:rgba(2,14,6,.7);border:1px solid #1f6b3a;padding:.6em 1em;opacity:0;transition:opacity .4s;pointer-events:none;cursor:pointer}
#term{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;width:min(34em,90vw);background:#020d05;border:2px solid #1b5a31;box-shadow:0 0 40px rgba(40,255,120,.15);padding:1em 1.1em;color:#52ff8c;text-shadow:0 0 6px rgba(60,255,130,.6);font-size:clamp(13px,2.2vw,16px);-webkit-user-select:text;user-select:text}
#tout{margin:0;height:11.5em;overflow-y:auto;white-space:pre-wrap;font:inherit;line-height:1.45}
#term .row{display:flex;gap:.6em;margin-top:.4em}
#tin{flex:1;min-width:0;background:none;border:none;outline:none;color:inherit;font:inherit;text-shadow:inherit;text-transform:uppercase;caret-color:#52ff8c}
#note,#clk{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;text-align:center}
#note .paper{background:#e9e4cf;color:#2a2a33;font-family:"Comic Sans MS","Segoe Print","Bradley Hand",cursive;font-size:clamp(16px,3vw,22px);line-height:1.6;padding:1.4em 1.6em;width:min(20em,78vw);transform:rotate(-2deg);box-shadow:0 8px 30px rgba(0,0,0,.6);text-align:left}
#note .esc,#clk .esc{margin-top:1.2em;font-size:11px;letter-spacing:.12em;color:#9aa0b4;text-shadow:0 0 6px #000;max-width:26em}
#clkc{width:min(260px,70vw);height:auto;touch-action:none;cursor:grab;filter:drop-shadow(0 8px 30px rgba(0,0,0,.7))}
#pbtn{display:none;position:fixed;top:8px;right:10px;z-index:3;font:inherit;font-size:13px;letter-spacing:.1em;background:rgba(2,3,9,.5);color:#8a8fa3;border:1px solid #3a3f52;padding:.35em .6em;cursor:pointer}
#pause{display:none;position:fixed;inset:0;z-index:6;flex-direction:column;align-items:center;justify-content:center;gap:.9em;background:rgba(2,3,9,.8);text-align:center;padding:1em}
#pause h2{margin:0 0 .5em;font-weight:400;font-size:clamp(18px,4vw,30px);letter-spacing:.35em;text-indent:.35em;color:#e8dfc8}
#pause button{font:inherit;background:none;border:1px solid #3a3f52;color:#e8c98a;padding:.8em 1.4em;min-width:min(18em,80vw);letter-spacing:.22em;font-size:clamp(12px,2.1vw,15px);cursor:pointer}
#pause button:hover,#pause button:focus-visible{border-color:#e8c98a;background:rgba(232,201,138,.08);outline:none}
#pause .keys{margin-top:1.2em;font-size:clamp(10px,1.7vw,13px);color:#6f7488;line-height:1.9}
#fade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:1}
#term .esc{margin-top:.7em;font-size:.72em;color:#2c8a4e;text-shadow:none;letter-spacing:.1em}
</style>
</head>
<body>
<canvas id="c"></canvas>
<div id="cap"></div>
<div id="hint">click to look around</div>
<button id="use">E — use the computer</button>
<div id="term"><pre id="tout"></pre><div class="row"><span>&gt;</span><input id="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="command"></div><div class="esc">ENTER to send · ESC to step back</div></div>
<div id="note"><div class="paper">Hey, I've got the <i>elevator</i> set up.<br>Hide if you hear footsteps.</div><div class="esc">E or ESC to put it back</div></div>
<div id="clk"><canvas id="clkc" width="260" height="260"></canvas><div class="esc">drag the hands · inner ring moves the hour, outer ring the minutes · ESC to step back</div></div>
<div id="fade"></div>
<button id="pbtn" aria-label="pause">II</button>
<div id="pause"><h2>paused</h2><button id="pres">resume</button><button id="pmute">sound: on</button><button id="pexit">exit to main menu</button>
  <div class="keys">W A S D — walk &nbsp;·&nbsp; mouse — look &nbsp;·&nbsp; shift — hurry &nbsp;·&nbsp; E — use &nbsp;·&nbsp; F — lighter<br>ESC — this menu &nbsp;·&nbsp; the game saves itself each time you take a key</div></div>
<div id="start">
  <h1>dream walker</h1>
  <button data-d="1" style="display:none"><span>01</span>after closing</button>
  <button data-d="2" style="display:none"><span>02</span>the house on the lake</button>
  <button data-d="3" style="display:none"><span>03</span>the room under glass</button>
  <button data-d="4" style="display:none"><span>04</span>ramos</button>
  <button data-d="5" style="display:none"><span>05</span>the river</button>
  <button data-d="6" style="display:none"><span>06</span>the cabin</button>
  <button data-d="7" style="display:none"><span>07</span>the terminal</button>
  <button data-d="8" style="display:none"><span>08</span>the house in the field</button>
  <button data-d="9" style="display:none"><span>09</span>the subdivision</button>
  <button data-d="10" style="display:none"><span>10</span>looking in</button>
  <button data-d="11" style="display:none"><span>11</span>closing time</button>
  <button data-d="12" style="display:none"><span>12</span>the inlet</button>
  <button data-d="13" style="display:none"><span>13</span>behind the mall</button>
  <button data-d="14" style="display:none"><span>14</span>the taxi</button>
  <div class="keys">W A S D — walk &nbsp;·&nbsp; mouse — look &nbsp;·&nbsp; shift — hurry &nbsp;·&nbsp; M — mute<br>arrow keys also turn &nbsp;·&nbsp; on a phone: left thumb walks, right thumb looks</div>
</div>
'''
s=head+s[s.index('<script>'):]
rep("if(!gl){document.querySelector('#start .go').textContent='this browser cannot open the dream (no WebGL)';return;}","if(!gl){document.querySelector('#start .keys').textContent='this browser cannot open the dream (no WebGL)';return;}")
rep("""const batches={},cols=[],lights=[];
let AMB=[.1,.1,.1],ZONE='mall';
const batch=(tex,layer)=>{const k=tex+'|'+(layer||'o');return batches[k]||(batches[k]={tex,layer:layer||'o',d:[]});};""",
"""const worlds={mall:{cols:[],batches:{}},lake:{cols:[],batches:{}},night:{cols:[],batches:{}},bunker:{cols:[],batches:{}},deep:{cols:[],batches:{}},forest:{cols:[],batches:{}},cabin:{cols:[],batches:{}},dart:{cols:[],batches:{}},junk:{cols:[],batches:{}},sub:{cols:[],batches:{}},town:{cols:[],batches:{}},lmall:{cols:[],batches:{}},inlet:{cols:[],batches:{}},dawn:{cols:[],batches:{}},vault:{cols:[],batches:{}},ufo:{cols:[],batches:{}},taxi:{cols:[],batches:{}}},lights=[];
let cols=worlds.mall.cols,batches=worlds.mall.batches,AMB=[.1,.1,.1],ZONE='mall',SUN=null,DYN='';
const useWorld=w=>{cols=worlds[w].cols;batches=worlds[w].batches;};
const batch=(tex,layer)=>{const k=tex+'|'+(layer||'o')+'|'+DYN;return batches[k]||(batches[k]={tex,layer:layer||'o',dyn:DYN,d:[]});};""")
rep("let r=AMB[0],g=AMB[1],b=AMB[2];","let r=AMB[0],g=AMB[1],b=AMB[2];if(SUN){const k=Math.max(0,nx*.35+ny*.8+nz*.48);r+=SUN[0]*k;g+=SUN[1]*k;b+=SUN[2]*k;}")
rep("""face(1,1,y1,x0,x1,z0,z1,t.t||t.s,o);face(1,-1,y0,x0,x1,z0,z1,t.b||t.s,o);
  if(!o.nc)cols.push([x0,y0,z0,x1,y1,z1]);""",
"""face(1,1,y1,x0,x1,z0,z1,t.t||t.s,o);
  if(o.zb){const z=ZONE;setZ(o.zb);face(1,-1,y0,x0,x1,z0,z1,t.b||t.s,o);setZ(z);}else face(1,-1,y0,x0,x1,z0,z1,t.b||t.s,o);
  if(!o.nc){const c=[x0,y0,z0,x1,y1,z1];cols.push(c);if(DYN==='plat')platCols.push({c,b0:y0,b1:y1});}""")
rep("function rail(ax,c,a0,a1,y,gaps=[]){","""function poly(pts,tex,o={}){const B=batch(tex,o.layer).d,s=o.s||TEX[tex].s,tint=o.tint||W3;let n=o.n;
  if(!n){const a=pts[0],b=pts[1],c=pts[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const l=Math.hypot(n[0],n[1],n[2])||1;n=n.map(v=>v/l);if(n[1]<0)n=n.map(v=>-v);}
  const V=i=>{const p=pts[i],uv=o.uvs?o.uvs[i]:[p[0]/s,p[2]/s],l=o.e!=null?[o.e,o.e,o.e]:lit(p[0],p[1],p[2],n[0],n[1],n[2]);B.push(p[0],p[1],p[2],uv[0],uv[1],tint[0]*l[0],tint[1]*l[1],tint[2]*l[2],o.nofog?0:1);};
  for(let i=1;i<pts.length-1;i++){V(0);V(i);V(i+1);}}
function rail(ax,c,a0,a1,y,gaps=[]){""")
# the bank's front doors become the way into the second dream
rep("box(6.5,15,25,37.5,22,25.5,'woodpanel',WT);box(6.5,15,40.5,37.5,22,41,'woodpanel',WT);",
    "box(6.5,15,25,37.5,22,25.5,'woodpanel',WT);box(6.5,15,40.5,37.5,22,41,'woodpanel',WT);")
rep("box(7,16.3,25.5,37,16.42,25.57,'wooddark',{nc:1});","box(7,16.3,25.5,20.3,16.42,25.57,'wooddark',{nc:1});box(21.7,16.3,25.5,37,16.42,25.57,'wooddark',{nc:1});")
rep("""box(19.75,15,25.5,22.25,18.1,25.66,'bankdoor',{fit:true,nc:1});
box(19.45,15,25.5,19.75,18.4,25.76,'mahog',{nc:1});box(22.25,15,25.5,22.55,18.4,25.76,'mahog',{nc:1});box(19.3,18.4,25.5,22.7,18.78,25.84,'mahog',{nc:1});""",
"""box(20.3,15,25.5,20.55,17.3,25.76,'mahog',{nc:1});box(21.45,15,25.5,21.7,17.3,25.76,'mahog',{nc:1});box(20.15,17.05,25.5,21.85,17.45,25.84,'mahog',{nc:1});box(20.05,17.45,25.5,21.95,17.55,25.9,'wooddark',{nc:1});
box(20.55,15,25.5,21.45,17.05,25.6,'mahog',{nc:1,s:.9});box(21.3,15.95,25.6,21.36,16.05,25.66,'brass',{nc:1});""")
rep("SUN=null,DYN='';","SUN=null,DYN='',YO=0;")
rep("const light=(x,y,z,c,r,zone)=>lights.push({p:[x,y,z],c,r,z:zone||ZONE});","const light=(x,y,z,c,r,zone)=>lights.push({p:[x,y+YO,z],c,r,z:zone||ZONE});")
rep("const V=(a,b)=>{const p=ax===0?[c,b,a]:ax===2?[a,b,c]:[a,c,b];let u,v;","const V=(a,b)=>{const p=ax===0?[c,b+YO,a]:ax===2?[a,b+YO,c]:[a,c+YO,b];let u,v;")
rep("if(!o.nc){const c=[x0,y0,z0,x1,y1,z1];cols.push(c);if(DYN==='plat')platCols.push({c,b0:y0,b1:y1});}","if(!o.nc){const c=[x0,y0+YO,z0,x1,y1+YO,z1];cols.push(c);if(DYN==='plat')platCols.push({c,b0:y0,b1:y1});}")
# thin things applied to a surface are always drawn as decals, never as a second surface a few mm away
for x,y in [("{fit:SG(15),tint:[1.6,1.6,1.6]}","{layer:'d',fit:SG(15),tint:[1.6,1.6,1.6]}"),("{fit:SG(16),e:1.5}","{layer:'d',fit:SG(16),e:1.5}"),("{fit:SG(2),tint:[1.4,1.4,1.4]}","{layer:'d',fit:SG(2),tint:[1.4,1.4,1.4]}"),
  ("'white',{e:1.7,tint:[.88,.94,1]}","'white',{layer:'d',e:1.7,tint:[.88,.94,1]}"),("'skylight',{e:1,cell:4}","'skylight',{layer:'d',e:1,cell:4}"),("{e:1.8,tint:[.85,1,.85]}","{layer:'d',e:1.8,tint:[.85,1,.85]}"),("{e:1.1,tint:[.85,1,.85]}","{layer:'d',e:1.1,tint:[.85,1,.85]}"),
  ("{fit:SG(19),tint:[1.2,1.15,1]}","{layer:'d',fit:SG(19),tint:[1.2,1.15,1]}"),("SG(18)[0]+.2,SG(18)[3]],tint:[1.1,1.05,.95]}","SG(18)[0]+.2,SG(18)[3]],layer:'d',tint:[1.1,1.05,.95]}"),("16.85,17.5,'clock',{fit:true}","16.85,17.5,'clock',{layer:'d',fit:true}")]:
  if x in s: s=s.replace(x,y)
# every flat face carries a small size-based priority in its fog slot (2 + fog + level/10): smaller surfaces win coplanar ties, so nothing flickers
rep("const B=batch(tex,o.layer).d,tint=o.tint||W3,fog=o.nofog?0:1,","const B=batch(tex,o.layer).d,tint=o.tint||W3,fog=2+(o.nofog?0:1)+.1*Math.max(0,Math.min(4,Math.round(4-1.3*Math.log10(Math.max(1e-4,(a1-a0)*(b1-b0)))))),")
rep("lights=[];\nlet cols=","lights=[];let gcCol=null,bdoorCol=null,tfloorCol=null;\nlet cols=")
rep("mk('harbour',256,128,","""const mkClock=(name,hh,mm)=>mk(name,64,64,(x,w,h)=>{fill(x,w,h,'#3d2513');x.fillStyle='#a8873a';x.beginPath();x.arc(32,32,29,0,7);x.fill();x.fillStyle='#d9d0b4';x.beginPath();x.arc(32,32,26,0,7);x.fill();
  x.fillStyle='#2a2118';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.fillRect(31+Math.sin(a)*22,31-Math.cos(a)*22,2,2);}
  const ha=(hh%12+mm/60)*Math.PI/6,ma=mm*Math.PI/30;x.strokeStyle='#1b1510';x.lineWidth=3;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.sin(ha)*12,32-Math.cos(ha)*12);x.stroke();x.lineWidth=2;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.sin(ma)*20,32-Math.cos(ma)*20);x.stroke();grain(x,w,h,200,.12);},{clamp:1});
mkClock('clock1111',11,11);mkClock('clock333',3,33);
mk('harbour',256,128,""")
rep("sign(19,'NEXT WICKET PLEASE',","sign(19,'IMPERIAL BANK',")
rep("face(2,-1,TZ+.4,7,34,16.18,17.9,'grille');","mk('tellerglass',128,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(215,205,170,.2)';x.fillRect(0,0,w,h);for(let i=0;i<520;i++){x.fillStyle=`rgba(240,228,190,${rnd()*.16})`;x.fillRect(rnd()*w|0,rnd()*h|0,1+(rnd()*3|0),1+(rnd()*2|0));}x.fillStyle='rgba(255,246,214,.16)';x.beginPath();x.moveTo(26,0);x.lineTo(46,0);x.lineTo(20,64);x.lineTo(4,64);x.fill();x.fillStyle='#8a6f30';x.fillRect(0,0,w,3);x.fillRect(0,61,w,3);x.fillStyle='#c9a650';x.fillRect(0,1,w,1);const c=64;x.clearRect(c-11,50,22,8);x.fillStyle='#8a6f30';x.fillRect(c-12,49,24,1);x.fillRect(c-12,49,1,10);x.fillRect(c+11,49,1,10);x.beginPath();x.ellipse(c,26,4.4,5,0,0,7);x.fill();x.fillStyle='#3a2c12';for(let a=0;a<6;a++)x.fillRect(c-1+Math.round(Math.cos(a)*2.6),25+Math.round(Math.sin(a)*3),1,1);x.fillRect(c-1,25,1,1);},{clamp:1});{const TG={fit:true,layer:'a',e:.9,cell:99};face(2,-1,TZ+.4,7,9.4,16.18,17.9,'tellerglass',Object.assign({},TG,{fit:[0,0,.3,1]}));for(let i=0;i<6;i++){const xa=9.5+i*4.083+.1,xb=xa+3.883;[[7,19.3],[22.9,34]].forEach(r=>{const a=Math.max(xa,r[0]),b=Math.min(xb,r[1]);if(b-a>.05)face(2,-1,TZ+.4,a,b,16.18,17.9,'tellerglass',Object.assign({},TG,{fit:[(a-xa)/3.883,0,(b-xa)/3.883,1]}));});}}")
# the teller counter in two, with a gap as wide as the vault door, straight in line with it
rep("box(7,15,TZ,34,16.1,TZ+.8,'woodpanel',{s:2.2,tint:[.78,.72,.68]});box(7,15,TZ-.05,34.05,15.14,TZ+.85,'wooddark',{nc:1});","[[7,19.5],[22.7,34]].forEach(q=>{box(q[0],15,TZ,q[1],16.1,TZ+.8,'woodpanel',{s:2.2,tint:[.78,.72,.68]});box(q[0]-(q[0]>7?.05:0),15,TZ-.05,q[1]+.05,15.14,TZ+.85,'wooddark',{nc:1});});")
rep("box(7,16.1,TZ-.15,34.1,16.18,TZ+.9,'marble',{nc:1,tint:[1.1,1.1,1.1]});","[[7,19.55],[22.65,34.1]].forEach(q=>box(q[0],16.1,TZ-.15,q[1],16.18,TZ+.9,'marble',{nc:1,tint:[1.1,1.1,1.1]}));")
rep("for(let i=0;i<7;i++){const x=9.5+i*4.083;box(x-.1,16.18,TZ+.22,x+.1,17.9,TZ+.58,'mahog',{nc:1});}","for(let i=0;i<7;i++){const x=9.5+i*4.083;if(x>19.2&&x<22.9)continue;box(x-.1,16.18,TZ+.22,x+.1,17.9,TZ+.58,'mahog',{nc:1});}[19.4,22.8].forEach(x=>box(x-.1,15,TZ+.22,x+.1,17.9,TZ+.58,'mahog',{nc:1}));")
rep("face(2,-1,TZ-.02,19.5,21.6,15.55,15.94,'signs',","face(2,-1,TZ-.02,15.2,17.3,15.55,15.94,'signs',")
rep("[11.5,15.6,19.7,23.8,27.9,32].forEach(x=>{box(x,15,37.5","[11.5,15.6,25.2,27.9,32].forEach(x=>{box(x,15,37.5")
rep("[15,21,27].forEach(x=>{box(x-.05,15,35.25","[15,27].forEach(x=>{box(x-.05,15,35.25")
rep("box(20.5,19.1,25.5,21.5,20.1,25.6,'clock',{fit:true,nc:1});","box(20.5,19.1,25.5,21.5,20.1,25.6,'wooddark',{nc:1});face(2,1,25.6,20.5,21.5,19.1,20.1,'clock1111',{layer:'d',fit:true});")
rep("box(14.55,15,25.5,15.35,17.6,26,'mahog');box(14.5,17.6,25.5,15.4,17.75,26.05,'wooddark',{nc:1});face(2,1,26.01,14.62,15.28,16.85,17.5,'clock',{layer:'d',fit:true});",
"""box(12.75,15,25.5,12.95,18.3,26.1,'wooddark');box(13.85,15,25.5,14.05,18.3,26.1,'wooddark');box(12.95,17.05,25.5,13.85,18.3,26.1,'wooddark');box(12.67,18.3,25.5,14.13,18.48,26.18,'wooddark',{nc:1});box(12.95,15,25.5,13.85,17.05,25.56,'wooddark',{nc:1});
DYN='gcA';face(2,1,26.1,13.0,13.8,17.3,18.1,'clock333',{layer:'d',fit:true});DYN='gcB';face(2,1,26.1,13.0,13.8,17.3,18.1,'clock1111',{layer:'d',fit:true});
DYN='gcDoor';box(12.95,15,26.02,13.85,17.05,26.1,'wooddark',{nc:0});face(2,1,26.1,12.95,13.85,15,17.05,'mahog',{layer:'d',fit:[0,0,1,2]});gcCol=cols[cols.length-1];box(13.67,15.95,26.1,13.73,16.05,26.16,'brass',{nc:1});
DYN='gcOpen';box(13.85,15,26.1,13.91,17.05,26.98,'wooddark',{nc:1});DYN='';""")
rep("chair(15.6,26.38,-1);","")
rep("wall(0,37,37.5,25,41,15,22,'woodpanel',[{a0:31.2,a1:32.8,y0:15,y1:17.4}],WT);","""wall(0,37,37.5,25,41,15,22,'woodpanel',[{a0:31.2,a1:32.8,y0:15,y1:17.4}],WT);
{const z=ZONE,a=AMB;ZONE='corr';AMB=[.085,.1,.085];DYN='bdoor';box(37.15,15,31.2,37.3,17.4,32.8,'door',{fit:true});bdoorCol=cols[cols.length-1];DYN='bdoorOpen';box(37.5,15,31.02,39.1,17.4,31.08,'door',{fit:true,nc:1});DYN='';ZONE=z;AMB=a;}""")
rep("light(39,16.5,32,[1.05,.7,.34],7.5);","light(39.5,17.2,32,[.3,.36,.28],5.5);")
a=s.index("/* ---------------------------------------------------------------- GL program */")
s=s[:a]+SRC('lake.js')+"\n"+SRC('night.js')+"\n"+SRC('library.js')+"\n"+SRC('bunker.js')+"\n"+SRC('forest.js')+"\n"+SRC('cabin.js')+"\n"+SRC('dart.js')+"\n"+SRC('junk.js')+"\n"+SRC('sub.js')+"\n"+SRC('town.js')+"\n"+SRC('lmall.js')+"\n"+SRC('extras.js')+"\n"+SRC('inlet.js')+"\n"+SRC('dawn.js')+"\n"+SRC('ufo.js')+"\n"+SRC('taxi.js')+"\n"+SRC('keys.js')+"\n"+SRC('tail.js')
open(os.path.join(HERE,'index.html'),'w').write(s)
print(len(s))
