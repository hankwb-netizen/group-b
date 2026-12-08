// Car balance table: best-of-18 bot time per car on several stages, as % off the quickest car.
// Usage: node tools/balance.js          (takes a minute)   -- remember: human feel is the real test.
const {T,best}=require('./bot');
const sets=[['bench',0,0,'BENCH'],['rally',3,1,'GREECE'],['rally',2,1,'MONTE'],['rally',1,1,'UK']];
const res={};for(const [m,ral,ss,nm] of sets){res[nm]=[];for(let ci=0;ci<T.CARS.length;ci++){const b=best(ci,m,ral,ss);res[nm].push(b?b.t:Infinity)}}
console.log('car'.padEnd(10)+Object.keys(res).map(k=>k.padEnd(14)).join(''));
T.CARS.forEach((c,ci)=>console.log(c.n.split(' ')[0].padEnd(10)+Object.keys(res).map(k=>{const mn=Math.min(...res[k]);return(res[k][ci].toFixed(1)+' (+'+((res[k][ci]/mn-1)*100).toFixed(1)+'%)').padEnd(14)}).join('')));
