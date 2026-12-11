// Checks achievement unlock logic with fake results. Exit code 1 on failure.
// Usage: node tools/achievements.js
const H=require('./harness');const T=H.load(),G=T.G;let fails=0;
const NR=T.RALLIES.length,ids=()=>Object.keys(T.AC.u).sort().join(',');
const expect=(name,got,want)=>{const ok=got===want;if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+name+': '+got+(ok?'':'  (wanted '+want+')'))};
function finalStage(car,rw,sw,tm){G.mode='champ';G.car=car;G.ral=NR-1;G.ch={ev:NR-1,ss:4,pts:[100,0,0,0,0,0],et:[0,0,0,0,0,0],rw,sw};T.resetDmg();T.startStage(4);T.setT(tm);T.results()}
T.AC.u={};T.AC.cc=[];finalStage(0,NR-1,NR*5-1,1);expect('perfect season',ids(),'champ,clean,rw,slam,sweep');
T.AC.u={};T.AC.cc=[];finalStage(1,3,10,1);expect('champion only',ids(),'champ,clean,rw');
T.AC.u={};T.AC.cc=[0,1,2,3,4,5];finalStage(6,0,0,1);expect('7th car',ids(),'allcars,champ,clean,rw');
T.AC.u={};G.mode='rally';G.ral=0;G.car=0;G.stage=4;T.resetDmg();T.startStage(4);G.times=[];G.rt=[0,9e9,9e9,9e9,9e9,9e9];T.setT(1);T.results();expect('rally win',ids(),'clean,rw');
T.AC.u={};T.resetDmg();T.startStage(0);T.dmg.c=5;T.setT(1);T.results();expect('damaged stage',ids(),'');
T.AC.u={};G.mode='bench';T.resetDmg();T.startStage(0);T.setT(30);T.results();expect('clean benchmark run (no Untouched)',ids(),'');
process.exit(fails?1:0);
