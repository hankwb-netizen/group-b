// Bang-bang steering bot: aims at a lookahead point on the track. Good for regressions and sensitivity,
// NOT for judging how a car feels (it handles slides badly, so it under-rates low-grip cars).
// Usage: node tools/bot.js [carIndex] [mode] [rally] [stage]      e.g. node tools/bot.js 2 bench 0 0
const H=require('./harness');
const T=H.load();
const nrm=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
function run(ci,mode,ral,ss,P){P=P||{};T.G.mode=mode;T.G.ral=ral;T.G.car=ci;T.resetDmg();T.startStage(ss);T.ST.wx=P.wx||0;
 let f=0;const dt=1/60;
 while(f<60*140){const c=T.car,tr=T.trk;if(T.state==='run'||T.state==='count'){const sp=Math.hypot(c.vx,c.vy),L=Math.min(tr.p.length-1,T.idx+(P.l0||6)+Math.round(sp/(P.l1||20))),q=tr.p[L];const err=nrm(Math.atan2(q.y-c.y,q.x-c.x)-c.a),d=P.d||.04;T.keys.arrowright=err>d?1:0;T.keys.arrowleft=err<-d?1:0}
  T.update(dt);f++;if(T.state==='done'||T.state==='menu')break}
 return{t:T.t,state:T.state,damage:Math.round(T.dmg.e+T.dmg.s+T.dmg.c)}}
// Best of a small grid of bot settings (approximates "a good run")
function best(ci,mode,ral,ss){let b=null;for(const l0 of[4,6,8])for(const l1 of[15,20,30])for(const d of[.02,.05]){const r=run(ci,mode,ral,ss,{l0,l1,d});if(r.state==='done'&&(!b||r.t<b.t))b=r}return b}
module.exports={T,run,best};
if(require.main===module){const [ci=0,mode='bench',ral=0,ss=0]=process.argv.slice(2);console.log(T.CARS[+ci].n,JSON.stringify(run(+ci,mode,+ral,+ss)))}
