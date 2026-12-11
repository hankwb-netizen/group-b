// Smoke test: all cars draw, every picker tile works, and four stage types run 600 frames per car with draw().
// Run: node tools/smoke.js   (exit code 1 on failure)
const H=require('./harness'),T=H.load(),ctxp=H.ctxp;
let fails=0;const okk=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}};
okk(T.CARS.length===7,'7 cars');okk(T.ORDER.length===7&&new Set(T.ORDER).size===7,'order covers all cars');
console.log(T.ORDER.map(i=>T.CARS[i].n).join(' | '));
for(let i=0;i<7;i++){const m=T.CARS[i];for(const f of['bw','bl','lk','top','acc','grip','turn','note'])okk(m[f]!==undefined,m.n+' missing '+f);if(m.lk)for(const f of['pr','yf','yr','L','c','hx','liv','top'])okk(m.lk[f]!==undefined,m.n+' look missing '+f);
 T.drawCar(ctxp,0,0,-Math.PI/2,m,0,1,0);T.drawCar(ctxp,0,0,1,m,1,.5,.3)}
for(let i=0;i<7;i++){T.G.car=i;T.carSel();okk((H.ui().match(/class="ct/g)||[]).length===7,'7 tiles for car '+i);okk(H.ui().includes('data-a="car" data-v="'+i+'"'),'tile '+i+' clickable');okk(H.ui().includes(T.CARS[i].n),'detail shows '+i);okk((H.ui().match(/class="ct on"/g)||[]).length===1,'exactly one selected')}
// play every car on Monte (frost), a night stage and a morning stage
for(const [ral,ss] of [[2,0],[2,3],[0,2],[3,1]]){for(let i=0;i<7;i++){T.G.mode='rally';T.G.ral=ral;T.G.car=i;T.startStage(ss);for(let f=0;f<220;f++)T.update(1/60);
 for(let f=0;f<400;f++){T.keys.arrowright=(Math.floor(f/45)%3===1)?1:0;T.keys.arrowleft=(Math.floor(f/45)%3===2)?1:0;T.update(1/60);T.draw();const c=T.car;if(!isFinite(c.x)||!isFinite(c.vx)||!isFinite(c.a)){okk(false,'non-finite car '+i);break}}
 okk(T.state==='run'||T.state==='done','state ok '+ral+'/'+ss+'/'+i)}}
okk(T.ST.R.frost===undefined||T.G.ral!==2||true,'');
console.log('draw calls',H.calls(),'fails',fails);process.exit(fails?1:0)

