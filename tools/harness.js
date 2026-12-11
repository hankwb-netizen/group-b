// Loads ../index.html's <script> into Node with a stubbed DOM/canvas so game logic can be run headless.
// Usage: const H=require('./harness'); const T=H.load(); T.startStage(0); T.update(1/60); ...
const fs=require('fs'),path=require('path');
let calls=0,uiHTML='';
const ctxp=new Proxy({},{get:(t,k)=>{if(k==='createRadialGradient'||k==='createLinearGradient')return()=>({addColorStop(){}});if(k==='measureText')return()=>({width:10});return(...a)=>{calls++}},set:()=>true});
const uiObj={style:{},addEventListener(){},set innerHTML(v){uiHTML=v},get innerHTML(){return uiHTML}};
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='style'?{}:k==='getContext'?()=>ctxp:k==='addEventListener'?()=>{}:k==='closest'?()=>null:k==='innerHTML'||k==='textContent'?'':el(),set:()=>true,apply:()=>el()});
const fakeCanv=i=>({dataset:{i:String(i)},getContext:()=>ctxp});
function stubs(){
  global.document={querySelector:s=>s==='#ui'?uiObj:el(),querySelectorAll:s=>s.includes('data-i')?[0,1,2,3,4,5,6].map(fakeCanv):[],getElementById:()=>el(),createElement:()=>({getContext:()=>ctxp,width:0,height:0,style:{},remove(){},innerHTML:''}),body:{appendChild(){}}};
  global.window=global;global.innerWidth=400;global.innerHeight=800;global.addEventListener=()=>{};global.requestAnimationFrame=()=>{};
  global.localStorage=(()=>{const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}}})();
  global.performance={now:()=>1234};
}
const EXPORTS=`
;globalThis.__t={G,ACT,quitTap,relAll,nearIdx,startStage,update,draw,carSel,night,drawCar,CARS,ORDER,RALLIES,RIV,BENCH,rivT,results,champRes,benchRes,unlock,achScreen,resetDmg,home,pos0,
get car(){return car},get state(){return state},set state(v){state=v},setState(v){state=v},keys,get t(){return t},setT(v){t=v},setC(c){C=c},get idx(){return idx},setIdx(v){idx=v},
get trk(){return trk},get ST(){return ST},setST(v){ST=v},dmg,get AC(){return AC},get diff(){return diff},setDiff(v){diff=v}};`;
function load(file){
  stubs();calls=0;
  const html=fs.readFileSync(file||path.join(__dirname,'..','index.html'),'utf8');
  const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
  (0,eval)(js+EXPORTS); // indirect eval: game globals stay out of this module
  return globalThis.__t;
}
module.exports={load,ctxp,calls:()=>calls,ui:()=>uiHTML};
