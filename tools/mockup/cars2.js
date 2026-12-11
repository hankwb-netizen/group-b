// Clean-sheet redesign of the seven cars in the game's own flat vector style. The game now uses these looks
// (`LOOK` in index.html); this file renders them for tuning. Its top row
// calls the game's drawCar, so it now matches the NEW row unless the two copies drift apart.
// Shapes are inspired by the real Group B cars; liveries copy colour and stripe layout only, no marks or lettering.
// Render: node tools/shot.js out.png "$(cat tools/mockup/cars2.js)" 1500 1250
// Units are game units, nose towards -y. drawCar2(ctx,x,y,a,car,steer) uses the game's heading convention.
const DK='#17171c',GL='#1f2c3c',GH='#41607e',LMP='#fff3c4',TL='#d8282a';
function poly(c,p,col){if(col)c.fillStyle=col;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(const q of p)c.lineTo(q[0],q[1]);c.closePath();c.fill()}
function box(c,x0,y0,x1,y1,col){c.fillStyle=col;c.fillRect(x0,y0,x1-x0,y1-y0)}
function mir(c,x0,y0,x1,y1,col){box(c,x0,y0,x1,y1,col);box(c,-x1,y0,-x0,y1,col)}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function outline(pr){return pr.map(([y,w])=>[w,y]).concat(pr.slice().reverse().map(([y,w])=>[-w,y]))}
function hw(pr,y){if(y<=pr[0][0])return pr[0][1];for(let i=1;i<pr.length;i++)if(y<=pr[i][0]){const a=pr[i-1],b=pr[i],u=(y-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*u}return pr[pr.length-1][1]}
// a band that follows the body side between insets i0 (outer) and i1 (inner), both sides
function side(c,pr,y0,y1,i0,i1,col){for(const s of[-1,1]){const o=[],n=[];for(let k=0;k<=16;k++){const y=y0+(y1-y0)*k/16,w=hw(pr,y);o.push([s*(w-i0),y]);n.unshift([s*Math.max(0,w-i1),y])}poly(c,o.concat(n),col)}}
// windscreen / rear window: trapezoid y0..y1 with half widths w0 (at y0) and w1, plus a flat highlight
function glass(c,y0,y1,w0,w1){poly(c,[[-w0,y0],[w0,y0],[w1,y1],[-w1,y1]],GL);const m=(y0+y1)/2;poly(c,[[-w0*.7,y0+.25],[-w0*.25,y0+.25],[-w1*.45,m],[-w1*.75,m]],GH)}
function slats(c,x0,x1,y0,y1,n,col){const st=(y1-y0)/n;for(let k=0;k<n;k++)mir(c,x0,y0+k*st,x1,y0+k*st+st*.5,col)}
function wing(c,y0,y1,w,col,ep,h){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-w+h,y0+h*1.3,2*w,y1-y0);box(c,-w,y0,w,y1,col);box(c,-w,y0+(y1-y0)*.62,w,y1,'rgba(0,0,0,.18)');if(ep){mir(c,w-.5,y0-.5,w,y1+.4,ep)}}
const CARS2=[
{n:'AUDACE',c:'#f4f3ee',L:13.2,yf:-9.6,yr:7.4,xt:5.1,
 pr:[[-13.2,4.8],[-12.9,5.9],[-12.2,6.2],[-7.2,6.2],[-6.4,5.6],[2.6,5.6],[3.4,6.2],[10.6,6.2],[11.6,6],[12.4,5.4],[12.8,4.6]],
 liv(c,p){side(c,p,-12.4,12.6,.5,2.3,'#c9a227');side(c,p,-12.4,12.6,2.3,2.7,'#1c1c22');box(c,-6.4,-13.2,6.4,-12.3,'#1c1c22')},
 top(c,p){mir(c,1,-11.9,4.4,-10.4,DK);slats(c,1.3,4.1,-11.7,-10.6,3,'#3a3a44');
  glass(c,-3.8,-1.4,4.9,4.2);mir(c,4.5,-1.2,5.05,3.6,GL);box(c,-1.1,.2,1.1,2.4,'#d02030');glass(c,4.2,5.8,4.1,4.5);
  slats(c,.8,3.6,6.6,9.6,5,'rgba(0,0,0,.28)');mir(c,5.6,-3.4,6.7,-2.7,DK);
  [[-5.5,-4.2],[-3.8,-2.5],[2.5,3.8],[4.2,5.5]].forEach(([a,b])=>box(c,a,-12.95,b,-12.35,LMP));
  poly(c,[[-6.7,-13.95],[6.7,-13.95],[6.3,-13.1],[-6.3,-13.1]],DK);mir(c,3.8,12.4,5.4,12.9,TL);
  wing(c,10.9,12.7,6.7,'#f4f3ee','#c9a227',.9)}},
{n:'DELTA',c:'#f4f4f2',L:11.6,yf:-7.8,yr:6.2,xt:4.8,
 pr:[[-11.6,4.4],[-11.3,5.4],[-10.6,5.8],[-7.2,5.8],[-6.4,5.2],[1.8,5.2],[2.6,5.9],[9.6,5.9],[10.8,5.7],[11.6,5]],
 liv(c,p){mir(c,.9,-11.6,1.7,11.6,'#14306e');mir(c,1.7,-11.6,2.3,11.6,'#4aa0dc');mir(c,2.3,-11.6,2.9,11.6,'#d02030');side(c,p,-11,11,.3,1,'#14306e')},
 top(c,p){box(c,-1.6,-11.6,1.6,-10.7,DK);glass(c,-4.2,-1.8,4.8,4.2);mir(c,4.3,-1.6,4.85,3.2,GL);
  box(c,-1.4,1.2,1.4,3.6,DK);box(c,-1,1.3,1,1.9,'#3a4a5a');glass(c,3.6,4.6,4.2,4.4);
  slats(c,1.2,4.2,5.6,9.4,6,'rgba(0,0,0,.35)');mir(c,5.2,-3.9,6.3,-3.2,DK);
  [[-5,-3.6],[-3.3,-2]].forEach(([a,b])=>mir(c,-b,-11.45,-a,-10.75,LMP));mir(c,3.6,10.9,5.2,11.5,TL);
  wing(c,10.4,11.3,5.5,DK,0,.4)}},
{n:'PELIAS',c:'#f4f4f2',L:10,yf:-6.6,yr:5.6,xt:4.3,
 pr:[[-10,4],[-9.7,4.9],[-9,5.2],[-6.2,5.2],[-5.6,4.9],[.8,4.9],[1.6,5.4],[8.4,5.4],[9.4,5.1],[10,4.4]],
 liv(c,p){const cols=['#14306e','#1f78a8','#6ab8e0','#f0c020','#d02030'],wd=[.9,.9,.9,.35,.35];let o=0;cols.forEach((col,k)=>{for(const s of[-1,1])poly(c,[[s*(1.4+o),-10],[s*(1.4+o+wd[k]),-10],[s*(5.6+o+wd[k]),-3.4],[s*(5.6+o),-3.4]],col);o+=wd[k]});
  box(c,-5.4,7.2,5.4,8.1,'#14306e');box(c,-5.4,8.1,5.4,8.5,'#1f78a8')},
 top(c,p){box(c,-2.6,-10,2.6,-9.2,DK);glass(c,-3.9,-1.6,4.4,3.9);mir(c,4,-1.4,4.5,1.4,GL);glass(c,1.6,2.9,3.9,4.1);box(c,-4.2,1.3,4.2,1.85,DK);
  for(const s of[-1,1])poly(c,[[s*4.2,1.4],[s*5.3,1.9],[s*5.3,4.2],[s*4.4,3.6]],DK);slats(c,.6,3,4,6.4,4,'rgba(0,0,0,.3)');mir(c,4.7,-3.6,5.7,-3,DK);
  mir(c,2.6,-9.85,4.4,-9.2,LMP);mir(c,3,9.5,4.6,10,TL);wing(c,8.6,9.3,4.9,DK,0,.3)}},
{n:'LAURO',c:'#f4f4f2',L:12.6,yf:-8.4,yr:7.4,xt:5,
 pr:[[-12.6,3.8],[-12.2,5],[-11.2,5.8],[-6.8,5.8],[-6,5.3],[.4,5.3],[1.4,6],[11,6],[12,5.95],[12.6,5.7]],
 liv(c,p){side(c,p,-12,12.4,.3,1.2,'#14306e');side(c,p,-12,12.4,1.2,1.7,'#4aa0dc');side(c,p,-12,12.4,1.7,2.2,'#d02030');
  for(const s of[-1,1]){poly(c,[[s*3.6,-12.4],[s*4.4,-12.4],[s*.8,-4.4],[0,-4.4]],'#14306e');poly(c,[[s*2.6,-12.4],[s*3.4,-12.4],[s*.4,-5.6],[s*0,-6.2]],'#d02030')}},
 top(c,p){glass(c,-3.2,-.8,4.6,3.6);mir(c,3.7,-.7,4.3,2.4,GL);box(c,-3.6,3,3.6,10.4,'rgba(0,0,0,.12)');slats(c,.5,3.3,3.4,10,10,DK);
  mir(c,5.1,-2.9,6.2,-2.2,DK);[2,3.7].forEach(x=>{dot(c,x,-11.7,.65,LMP);dot(c,-x,-11.7,.65,LMP)});
  box(c,-5.8,12.2,5.8,12.9,DK);mir(c,3.6,11.4,5.4,12,TL)}},
{n:'MARLOW',c:'#f2c418',L:10.8,yf:-7.2,yr:6.2,xt:5.1,
 pr:[[-10.8,4.6],[-10.5,5.4],[-9.6,6.2],[-5,6.2],[-4.4,5.4],[3.2,5.4],[3.8,6.2],[8.8,6.2],[9.8,5.6],[10.8,4.8]],
 liv(c,p){side(c,p,-10.6,10.6,0,1.1,'#d82020');box(c,-3.8,-4.2,3.8,2.6,'#f4f4f2');box(c,-5.6,-9.4,5.6,-8.6,'#d82020')},
 top(c,p){glass(c,-6.4,-4.1,4.7,4.2);mir(c,4.3,-3.9,4.9,2.2,GL);glass(c,2.4,3.5,4.2,4.4);slats(c,1,4,6.6,9.4,5,'rgba(0,0,0,.3)');
  mir(c,5.4,-6.1,6.5,-5.4,DK);[1.4,3].forEach(x=>{dot(c,x,-10.1,.6,LMP);dot(c,-x,-10.1,.6,LMP)});mir(c,3,10.2,4.6,10.7,TL);
  poly(c,[[-6.5,-11.6],[6.5,-11.6],[6.1,-10.7],[-6.1,-10.7]],DK);mir(c,3.6,2.8,4.1,4.4,DK);wing(c,3.6,5.8,7,'#f2c418','#d82020',1.2)}},
{n:'ORION',c:'#f4f4f2',L:13.4,yf:-8.6,yr:8.2,xt:4.6,
 pr:[[-13.4,4.2],[-13.1,5],[-12.4,5.5],[-6.8,5.6],[-6,5.1],[3.6,5.1],[4.4,5.7],[11.6,5.7],[12.6,5.4],[13.4,4.8]],
 liv(c,p){side(c,p,-12.8,13,.3,1.7,'#e8d020');side(c,p,-12.8,13,1.7,2.1,'#a9c8dc');box(c,-1.9,-12,1.9,-.6,'#a9c8dc')},
 top(c,p){box(c,-1.4,-11.6,1.4,-1,'rgba(255,255,255,.35)');slats(c,.3,1.1,-6,-3,4,'rgba(0,0,0,.3)');glass(c,-.6,1.8,4.4,3.8);mir(c,3.9,2,4.5,5.6,GL);glass(c,5.8,8.2,3.8,4.3);
  mir(c,4.8,-.4,5.8,.3,DK);[1.6,3.3].forEach(x=>{dot(c,x,-12.6,.7,LMP);dot(c,-x,-12.6,.7,LMP)});box(c,-.9,-13.4,.9,-12.6,DK);
  box(c,-5.4,12.6,5.4,13.3,DK);mir(c,3.4,12,5,12.5,TL)}},
{n:'FERRO',c:'#f4f4f2',L:12.8,yf:-8.2,yr:7,xt:4.7,
 pr:[[-12.8,3.4],[-12.4,4.4],[-11.4,5.2],[-7.4,5.6],[-6.2,5.2],[0,5.3],[1.6,5.9],[10,5.9],[11.4,5.6],[12.2,4.8]],
 liv(c,p){box(c,-1.5,-12.8,1.5,12.8,'#d8202c');mir(c,1.5,-12.8,1.85,12.8,'#1c1c22');side(c,p,1.6,11.6,.3,1.3,'#d8202c')},
 top(c,p){box(c,-.6,-10.6,.6,-8.6,DK);glass(c,-5.8,-3.2,4.4,3.8);mir(c,3.9,-3,4.5,.6,GL);box(c,-1.1,-.4,1.1,1.4,DK);box(c,-.8,-.3,.8,.3,'#3a4a5a');glass(c,.6,1.6,3.6,3.8);
  for(const s of[-1,1])poly(c,[[s*4.6,.8],[s*5.8,1.6],[s*5.8,3.6],[s*4.8,3]],DK);slats(c,2,4.2,3.4,8.4,6,'rgba(0,0,0,.3)');mir(c,4.9,-5.5,5.9,-4.8,DK);
  mir(c,1.8,-12.4,3.4,-11.8,LMP);mir(c,3.4,11.9,4.8,12.4,TL);mir(c,3,9.8,3.6,12.4,DK);wing(c,11.6,13.4,6.2,'#d8202c','#1c1c22',1.4)}}];
function drawCar2(c,x,y,a,m,st){const p=m.pr,o=outline(p);c.save();c.translate(x,y);c.rotate(a+Math.PI/2);
 c.save();c.translate(1.3,1.7);poly(c,o,'rgba(0,0,0,.28)');c.restore();
 for(const sx of[-1,1])for(const sy of[m.yf,m.yr]){c.save();c.translate(sx*(hw(p,sy)+.15),sy);if(sy===m.yf)c.rotate(st||0);box(c,-1.6,-3.5,1.6,3.5,'#141418');box(c,-1.6,-3.5,1.6,-2.8,'#2a2a30');box(c,-1.6,2.8,1.6,3.5,'#2a2a30');c.restore()}
 poly(c,o,m.c);c.save();c.beginPath();c.moveTo(o[0][0],o[0][1]);for(const q of o)c.lineTo(q[0],q[1]);c.closePath();c.clip();m.liv(c,p);
 side(c,p,-m.L,m.L,0,.35,'rgba(0,0,0,.18)');c.restore();m.top(c,p);c.restore()}
// ---- page ----
document.body.innerHTML='';document.body.style.cssText='margin:0;background:#1a1626';
const cv=document.createElement('canvas');cv.width=1500;cv.height=1250;document.body.appendChild(cv);const x=cv.getContext('2d');
x.fillStyle='#1a1626';x.fillRect(0,0,1500,1250);const F='"Press Start 2P",monospace';function txt(s,px,py,sz,col){x.font=sz+'px '+F;x.fillStyle=col||'#f4ecd8';x.fillText(s,px,py)}
const ORD=[0,1,2,4,5,6,3],CW=200,X0=60;
txt('GROUP B RALLY - CAR REDESIGN, SAME VECTOR STYLE (TEST RENDER)',X0,44,16,'#ffb000');
txt('IN GAME (drawCar)',X0,90,12,'#9a90b8');
ORD.forEach((ci,k)=>{const cx=X0+k*CW+70;x.fillStyle='#3a3450';x.fillRect(cx-70,104,140,250);x.save();x.translate(cx,229);x.scale(7.5,7.5);drawCar(x,0,0,-Math.PI/2,CARS[ci],0,1,0,1);x.restore();txt(CARS[ci].n.split(' ')[0],cx-62,374,10)});
txt('NEW',X0,420,12,'#9a90b8');
CARS2.forEach((m,k)=>{const cx=X0+k*CW+70;x.fillStyle='#3a3450';x.fillRect(cx-70,434,140,250);x.save();x.translate(cx,559);x.scale(7.5,7.5);drawCar2(x,0,0,-Math.PI/2,m,0);x.restore();txt(m.n,cx-62,704,10)});
txt('PHONE SIZE ON GRAVEL: IN GAME ABOVE, MOCK-UP BELOW',X0,750,12,'#9a90b8');
x.fillStyle='#4c7d2c';x.fillRect(X0,764,1380,250);x.fillStyle='#b5905a';x.fillRect(X0,784,1380,210);
ORD.forEach((ci,k)=>{const cx=X0+100+k*190;x.save();x.translate(cx,836);x.scale(4,4);drawCar(x,0,0,-Math.PI/2,CARS[ci],0,1,0,1);x.restore();x.save();x.translate(cx,944);x.scale(4,4);drawCar2(x,0,0,-Math.PI/2,CARS2[k],0);x.restore()});
txt('NEW, SLIDING ON TARMAC (FRONT WHEELS STEERED)',X0,1060,12,'#9a90b8');
x.fillStyle='#5a5a60';x.fillRect(X0,1074,1380,160);
CARS2.forEach((m,k)=>{x.save();x.translate(X0+100+k*190,1154);x.scale(4.4,4.4);drawCar2(x,0,0,-Math.PI/2+(k%2?.5:-.5),m,k%2?-.35:.35);x.restore()});
