// Scenery object counts per rally (performance watch: dense rallies have ~12,000 objects).
// Usage: node tools/scenery-count.js
const H=require('./harness');const T=H.load();
T.RALLIES.forEach((R,ri)=>{T.G.mode='rally';T.G.ral=ri;T.startStage(2);const by={};T.trk.sc.forEach(o=>by[o.t]=(by[o.t]||0)+1);console.log(R.n.padEnd(18),'objects',String(T.trk.sc.length).padStart(6),'by type',JSON.stringify(by))});
