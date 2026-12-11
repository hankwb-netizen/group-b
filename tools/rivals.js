// AI behaviour from the real rivT(): stage-win share, rally-win share and championship share per rally/difficulty.
// The last line averages every stage over random seasons (the target spread in CLAUDE.md).
// Note: per-rally rows use one fixed "rally form" seed (G.fs=1), i.e. one possible season; the championship line averages over random seeds.
// Usage: node tools/rivals.js
const H=require('./harness');const T=H.load();
const names=T.RIV.map(r=>r.n.split(' ')[1]);
const fmt=a=>a.map((x,i)=>names[i]+' '+(x*100).toFixed(0)+'%').join('  ');
for(const diff of['normal','hard']){T.setDiff(diff);console.log('\n== '+diff);
 const champ=new Array(5).fill(0),M=400;
 T.RALLIES.forEach((R,ral)=>{T.G.mode='rally';T.G.ral=ral;T.G.fs=1;T.startStage(1);const sw=new Array(5).fill(0),N=3000;
  for(let i=0;i<N;i++){const r=T.rivT();sw[r.indexOf(Math.min(...r))]++}console.log(R.n.padEnd(18),'stage wins',fmt(sw.map(x=>x/N)))});
 for(let n=0;n<M;n++){const pts=new Array(5).fill(0);T.G.fs=Math.random()*1e9|0;for(let ral=0;ral<T.RALLIES.length;ral++){T.G.ral=ral;T.startStage(1);const tot=new Array(5).fill(0);for(let s=0;s<5;s++)T.rivT().forEach((x,i)=>tot[i]+=x);[...tot.keys()].sort((a,b)=>tot[a]-tot[b]).forEach((i,rk)=>pts[i]+=[25,18,15,12,10][rk])}champ[pts.indexOf(Math.max(...pts))]++}
 console.log('championship (AI only)',fmt(champ.map(x=>x/M)));
 // all 30 stages over random seasons (form seeds and weather), the overall stage-win share
 const sts=[];for(let ral=0;ral<T.RALLIES.length;ral++)for(let ss=0;ss<5;ss++){T.G.ral=ral;T.startStage(ss);sts.push([ral,T.ST])}
 const aw=new Array(5).fill(0);let an=0;T.G.mode='rally';for(let n=0;n<200;n++){T.G.fs=Math.random()*1e9|0;for(const [ral,st] of sts){T.G.ral=ral;st.wx=Math.random()<(st.R.wx==null?.2:st.R.wx)?1:0;T.setST(st);const r=T.rivT();aw[r.indexOf(Math.min(...r))]++;an++}}
 console.log('all stages, random seasons',fmt(aw.map(x=>x/an)))}
