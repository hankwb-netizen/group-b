// Clean-sheet pixel sprite mock-up. Rendered with:
//   node tools/shot.js out.png "$(cat tools/mockup/sprites.js)" 1500 1580
// Each sprite is a grid, nose up, one character per logical pixel. Palette keys per car:
// h glass highlight  k trim/black  b body  s livery 1  t livery 2  g glass  l headlamp  r tail light  x tyre  w wing  e endplate  c badge
const S=[
{i:0,n:'AUDACE',p:{b:'#f6f6f2',s:'#c9a227',t:'#1c1c22',w:'#f6f6f2',e:'#c9a227',c:'#d02030'},m:[
'kkkkkkkkkkkkkk',
'.kllbbbbbbllk.',
'..lbbbbbbbbl..',
'xxbbbbbbbbbbxx',
'xxbbbbkkbbbbxx',
'xxbbbbkkbbbbxx',
'xxbbbbbbbbbbxx',
'..bsbbbbbbsb..',
'..bsbbbbbbsb..',
'..bstbbbbtsb..',
'..bsggggggsb..',
'..bgghgggggb..',
'..bggggggggb..',
'..bsbbbbbbsb..',
'..bsbbccbbsb..',
'..bsbbccbbsb..',
'..bsbbbbbbsb..',
'..bsggggggsb..',
'..bsbbbbbbsb..',
'xxbsbkbbkbsbxx',
'xxbsbkbbkbsbxx',
'xxbbbkbbkbbbxx',
'xxbbbbbbbbbbxx',
'..rbbbbbbbbr..',
'.ewwwwwwwwwwe.',
'.e.kkkkkkkk.e.',
'.ewwwwwwwwwwe.']},
{i:1,n:'DELTA',p:{b:'#f4f4f2',s:'#1e4fa8',t:'#d02030',w:'#1c1c22',e:'#1c1c22'},m:[
'..kkkkkkkkkk..',
'.kllbbbbbbllk.',
'.bbbbbbbbbbbb.',
'xbbbbbbbbbbbbx',
'xbbstbbbbtsbbx',
'xbbstbbbbtsbbx',
'xbbstbbbbtsbbx',
'.bbstbbbbtsbb.',
'..bsgggggggb..',
'..gghggggggg..',
'..bstbbbbtsb..',
'..bstkkkktsb..',
'..bstkkkktsb..',
'..bstbbbbtsb..',
'..bsggggggsb..',
'.bbbbbbbbbbbb.',
'xbbbkbkkbkbbbx',
'xbbbkbkkbkbbbx',
'xbbbbbbbbbbbbx',
'xbbbbbbbbbbbbx',
'.rrbbbbbbbbrr.',
'..kkkkkkkkkk..']},
{i:2,n:'PELIAS',p:{b:'#f4f4f2',s:'#1f78a8',t:'#14306e',w:'#1c1c22',e:'#1c1c22'},m:[
'..kkkkkkkk..',
'..lbbbbbbl..',
'xxbbbbbbbbxx',
'xxbbbbbbbbxx',
'xxssssssssxx',
'..tggggggt..',
'..gghggggg..',
'..tbbbbbbt..',
'..tbbbbbbt..',
'..tggggggt..',
'.kkkkkkkkkk.',
'xxbbkbbkbbxx',
'xxbbbbbbbbxx',
'xxbbkbbkbbxx',
'xxbbbbbbbbxx',
'..ssssssss..',
'..rkkkkkkr..']},
{i:3,n:'FERRO',p:{b:'#f4f4f2',s:'#d8202c',t:'#1c1c22',w:'#d8202c',e:'#1c1c22'},m:[
'....kkkkk....',
'...lbbbbbl...',
'...bbsssbb...',
'.xxbbsssbbxx.',
'.xxbbsssbbxx.',
'.xxbbsssbbxx.',
'..bbbsssbbb..',
'..bbgggggbb..',
'..bghgggggb..',
'..bbbbsbbbb..',
'..bbbbsbbbb..',
'..bbgggggbb..',
'.bbbbbbbbbbb.',
'xxbkbbbbbkbxx',
'xxbbkbbbkbbxx',
'xxbbbkbkbbbxx',
'xxbbbbbbbbbxx',
'..rbbbbbbbr..',
'...k.....k...',
'...k.....k...',
'ewwwwwwwwwwwe',
'ewwwwwwwwwwwe']},
{i:4,n:'LAURO',p:{b:'#f4f4f2',s:'#1c3a8a',t:'#d02030',w:'#f4f4f2',e:'#1c3a8a'},m:[
'...kkkkkkk...',
'..lbbbbbbbl..',
'xxbbbbbbbbbxx',
'xxbbbbbbbbsxx',
'xxbbbbbbbstxx',
'..bbbbbbstb..',
'..bbbbbstbb..',
'..bbggstggb..',
'..bghstgggb..',
'..bbstbbbbb..',
'..bstbbbbbb..',
'..stbbbbbbb..',
'..tgggggggb..',
'..bkbkbkbkb..',
'xxbbbbbbbbbxx',
'xxbkbkbkbkbxx',
'xxbbbbbbbbbxx',
'xxbkbkbkbkbxx',
'..bbbbbbbbb..',
'.bbbbbbbbbbb.',
'bbrbbbbbbbrbb',
'kkkkkkkkkkkkk']},
{i:5,n:'MARLOW',p:{b:'#f4c820',s:'#d82020',t:'#f4f4f2',w:'#f4c820',e:'#d82020'},m:[
'...kkkkkkkkkk...',
'...lsbbbbbbsl...',
'.xxbsbbbbbbsbxx.',
'.xxbsbbbbbbsbxx.',
'.xxbtggggggtbxx.',
'...tgghgggggt...',
'...tbbbbbbbbt...',
'...tbbbbbbbbt...',
'...tbbbbbbbbt...',
'...tggggggggt...',
'.xxbsbbbbbbsbxx.',
'.xxbsbkkkkbsbxx.',
'eewwwwwwwwwwwwee',
'eessssssssssssee',
'.xxbbbbbbbbbbxx.',
'...rkkkkkkkkr...']},
{i:6,n:'ORION',p:{b:'#f4f4f2',s:'#e8d020',t:'#a9c8dc',w:'#1c1c22',e:'#1c1c22'},m:[
'..kkkkkkkkk..',
'..llbbbbbll..',
'xxbbbbbbbbbxx',
'xxbbbbbbbbbxx',
'xxbbbtttbbbxx',
'xxbbbtttbbbxx',
'..bsbtttbsb..',
'..bsbtttbsb..',
'..bsbtttbsb..',
'..bsbtttbsb..',
'..bsbbbbbsb..',
'..bsbbbbbsb..',
'..bsbbbbbsb..',
'..bsgggggsb..',
'..bghggggggb.'.slice(0,13),
'..bsbbbbbsb..',
'..bsbbbbbsb..',
'..bsbbbbbsb..',
'..bsgggggsb..',
'xxbbbbbbbbbxx',
'xxbbbbbbbbbxx',
'xxbbbbbbbbbxx',
'..rbbbbbbbr..',
'..wwwwwwwww..']}];
const BASE={h:'#a9c8dc',k:'#1c1c22',g:'#3d6a8c',l:'#fff2a8',r:'#e0302a',x:'#2a2a2a',c:'#d02030'};
function col(sp,ch){return sp.p[ch]||BASE[ch]}
function stamp(x,sp,ox,oy,z,mode){const m=sp.m;for(let r=0;r<m.length;r++)for(let q=0;q<m[r].length;q++){const ch=m[r][q];if(ch==='.')continue;
 x.fillStyle=mode==='sil'?'#111':col(sp,ch);x.fillRect(ox+q*z,oy+r*z,z,z)}}
function dims(sp){return[sp.m[0].length,sp.m.length]}
// effect layers, all in sprite pixels
function pod(x,sp,ox,oy,z){const[w]=dims(sp),c0=Math.floor(w/2)-2;x.fillStyle='#1c1c22';x.fillRect(ox+(c0-.5)*z,oy+3*z,5*z,z*1.2);
 x.fillStyle='#fff6c8';for(let i=0;i<4;i++)x.fillRect(ox+(c0+i+.15)*z,oy+3.1*z,z*.7,z*.9)}
function beams(x,sp,ox,oy,z){const[w]=dims(sp);x.fillStyle='rgba(255,240,170,.22)';x.beginPath();x.moveTo(ox+2*z,oy+3*z);x.lineTo(ox-3*z,oy-16*z);x.lineTo(ox+(w+3)*z,oy-16*z);x.lineTo(ox+(w-2)*z,oy+3*z);x.fill()}
function hash(a,b){let h=(a*374761393+b*668265263)|0;h=(h^(h>>13))*1274126177|0;return((h^(h>>16))>>>0)/4294967296}
function mud(x,sp,ox,oy,z,amt){const m=sp.m;for(let r=0;r<m.length;r++)for(let q=0;q<m[r].length;q++){const ch=m[r][q];if(ch==='.'||ch==='g'||ch==='h'||ch==='x')continue;
 const edge=Math.min(q,m[r].length-1-q),low=r/m.length,p=amt*(edge<3?.6:.08)*(.3+low);if(hash(q+sp.i*31,r)<p){x.fillStyle=hash(r,q)<.5?'#6b4a2a':'#8a6238';x.fillRect(ox+q*z,oy+r*z,z,z)}}}
function damage(x,sp,ox,oy,z){const[w,h]=dims(sp);x.fillStyle='#3a3450';x.fillRect(ox,oy,z*2,z);x.fillRect(ox,oy+z,z,z); // front-left corner gone
 x.fillStyle='#9a9a9a';x.fillRect(ox+z,oy+z,z,z);x.fillRect(ox+2*z,oy,z,z);
 x.fillStyle='#c8d8e8';const gr=sp.m.findIndex(r=>r.includes('g'));x.fillRect(ox+(w/2-1)*z,oy+gr*z,z,z);x.fillRect(ox+(w/2)*z,oy+(gr+1)*z,z,z); // cracked screen
 x.fillStyle='#555';x.fillRect(ox+(w-2)*z,oy+(h-6)*z,z,z*2)}
function flame(x,sp,ox,oy,z){const[w,h]=dims(sp);const c=Math.floor(w/2)-1;
 x.fillStyle='#ff7a1a';x.fillRect(ox+(c)*z,oy+h*z,z*2,z*2);x.fillStyle='#ffd23a';x.fillRect(ox+(c+.5)*z,oy+h*z,z,z*1.2);x.fillStyle='#ff3a1a';x.fillRect(ox+c*z,oy+(h+2)*z,z,z)}
function brake(x,sp,ox,oy,z){const m=sp.m;x.fillStyle='rgba(255,40,30,.35)';for(let r=0;r<m.length;r++)for(let q=0;q<m[r].length;q++)if(m[r][q]==='r')x.fillRect(ox+(q-1)*z,oy+(r-.5)*z,3*z,3*z)}
// page
document.body.innerHTML='';document.body.style.cssText='margin:0;background:#1a1626';
const cv=document.createElement('canvas');cv.width=1500;cv.height=1580;document.body.appendChild(cv);const x=cv.getContext('2d');
x.imageSmoothingEnabled=false;x.fillStyle='#1a1626';x.fillRect(0,0,1500,1580);
const F='"Press Start 2P",monospace';function txt(s,px,py,sz,c){x.font=sz+'px '+F;x.fillStyle=c||'#f4ecd8';x.fillText(s,px,py)}
const ORD=[0,1,2,4,5,6,3],CW=200,X0=60;
txt('GROUP B RALLY - CLEAN-SHEET CAR SPRITES (MOCK-UP)',X0,44,18,'#ffb000');
// row 1: current procedural cars
txt('NOW: PROCEDURAL drawCar',X0,90,12,'#9a90b8');
ORD.forEach((ci,k)=>{const cx=X0+k*CW+70;x.fillStyle='#3a3450';x.fillRect(cx-70,104,140,250);x.save();x.translate(cx,229);x.scale(7.5,7.5);drawCar(x,0,0,-Math.PI/2,CARS[ci],0,1,0,1);x.restore();
 txt(CARS[ci].n.split(' ')[0],cx-62,374,10)});
// row 2: new sprites at 8x
txt('NEW: PIXEL SPRITES, 1 SQUARE = 1 GAME PIXEL',X0,420,12,'#9a90b8');
ORD.forEach((ci,k)=>{const sp=S.find(s=>s.i===ci),[w,h]=dims(sp),z=8,cx=X0+k*CW+70;x.fillStyle='#3a3450';x.fillRect(cx-70,434,140,250);
 stamp(x,sp,Math.round(cx-w*z/2),Math.round(559-h*z/2),z);txt(sp.n+' '+w+'x'+h,cx-62,704,10)});
// row 3: silhouette test
txt('SILHOUETTE TEST: EACH SHOULD READ IN SOLID BLACK',X0,750,12,'#9a90b8');
ORD.forEach((ci,k)=>{const sp=S.find(s=>s.i===ci),[w,h]=dims(sp),z=5,cx=X0+k*CW+70;x.fillStyle='#cfc6a8';x.fillRect(cx-70,764,140,170);stamp(x,sp,Math.round(cx-w*z/2),Math.round(849-h*z/2),z,'sil')});
// row 4: real game size on gravel, old vs new (K=4 -> 4 device px per game px)
txt('ACTUAL PHONE SIZE (4 PX PER GAME PIXEL) ON GRAVEL: OLD ABOVE, NEW BELOW',X0,980,12,'#9a90b8');
x.fillStyle='#b8a77c';x.fillRect(X0,994,1380,250);x.fillStyle='#dcc9a0';x.fillRect(X0,1014,1380,210);
ORD.forEach((ci,k)=>{const cx=X0+100+k*190;x.save();x.translate(cx,1064);x.scale(4,4);drawCar(x,0,0,-Math.PI/2,CARS[ci],0,1,0,1);x.restore();
 const sp=S.find(s=>s.i===ci),[w,h]=dims(sp);stamp(x,sp,Math.round(cx-w*2),Math.round(1170-h*2),4)});
// row 5: layers on the Audace
txt('LAYERS (AUDACE): BASE / NIGHT POD / MUD / HEAVY MUD / DAMAGE / BRAKE+FLAME / ALT LIVERY',X0,1290,12,'#9a90b8');
const A=S[0],[aw,ah]=dims(A),z=6;
const alt=JSON.parse(JSON.stringify(A));alt.p={b:'#1c1c22',s:'#d02030',t:'#f6f6f2',w:'#1c1c22',e:'#d02030',c:'#f6f6f2'};
const L=[[A,()=>{}],[A,(ox,oy)=>{beams(x,A,ox,oy,z);pod(x,A,ox,oy,z)}],[A,(ox,oy)=>mud(x,A,ox,oy,z,.35)],[A,(ox,oy)=>mud(x,A,ox,oy,z,.9)],[A,(ox,oy)=>damage(x,A,ox,oy,z)],[A,(ox,oy)=>{brake(x,A,ox,oy,z);flame(x,A,ox,oy,z)}],[alt,()=>{}]];
L.forEach(([sp,f],k)=>{const cx=X0+k*CW+70,top=1304;x.fillStyle=k===1?'#141220':'#3a3450';x.fillRect(cx-70,top,140,250);
 const ox=Math.round(cx-aw*z/2),oy=top+40;stamp(x,sp,ox,oy,z);f(ox,oy)});
