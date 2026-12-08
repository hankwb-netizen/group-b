// AI behaviour from the real rivT(): stage-win share, rally-win share and championship share per rally/difficulty.
// Note: per-rally rows use one fixed "rally form" seed (G.fs=1), i.e. one possible season; the championship line averages over random seeds.
// Usage: node tools/rivals.js
const H=require('./harness');const T=H.load();
const names=T.RIV.map(r=>r.n.split(' ')[1]);
const fmt=a=>a.map((x,i)=>names[i]+' '+(x*100).toFixed(0)+'%').join('  ');
for(const diff of['normal','hard']){T.setDiff(diff);console.log('\n== '+diff);
 const champ=new Array(5).fill(0),M=400;
 T.RALLIES.forEach((R,ral)=>{T.G.mode='rally';T.G.ral=ral;T.G.fs=1;T.startStage(1);const sw=new Array(5).fill(0),N=3000;
  for(let i=0;i<N;i++){const r=T.rivT();sw[r.indexOf(Math.min(...r))]++}console.log(R.n.padEnd(18),'stage wins',fmt(sw.map(x=>x/N)))});
 for(let n=0;n<M;n++){const pts=new Array(5).fill(0);T.G.fs=Math.random()*1e9|0;for(let ral=0;ral<6;ral++){T.G.ral=ral;T.startStage(1);const tot=new Array(5).fill(0);for(let s=0;s<5;s++)T.rivT().forEach((x,i)=>tot[i]+=x);[...tot.keys()].sort((a,b)=>tot[a]-tot[b]).forEach((i,rk)=>pts[i]+=[25,18,15,12,10][rk])}champ[pts.indexOf(Math.max(...pts))]++}
 console.log('championship (AI only)',fmt(champ.map(x=>x/M)))}
