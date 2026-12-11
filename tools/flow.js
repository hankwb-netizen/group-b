// Menu and championship flow: MENU needs a second tap, leaving a championship stage counts as a
// retirement (also after a reload), a season continues with its own car, rally progress is not saved.
// Usage: node tools/flow.js   (exit code 1 on failure)
const H=require('./harness');const T=H.load(),G=T.G,A=T.ACT;let fails=0;
const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const save=()=>JSON.parse(localStorage.getItem('gbrch')||'null');
const run=n=>{for(let f=0;f<n;f++)T.update(1/60)};
// championship: mode -> season menu first; NEW SEASON -> car picker -> NEXT starts it
A.mode('champ');ok(H.ui().includes('NEW SEASON')&&!H.ui().includes('CHOOSE CAR'),'championship opens the season menu');
A.cnew();ok(H.ui().includes('CHOOSE CAR'),'new season opens the car picker');
A.car(3);A.next();ok(T.state==='count'&&G.ch&&G.ch.ev===0&&G.ch.ss===0,'NEXT starts the season');
ok(save().phase==='run','stage in progress is saved');
run(300);ok(T.state==='run','stage running');
T.quitTap();ok(T.state==='run','one tap on MENU does not quit');
run(200);T.quitTap();ok(T.state==='run','tap after the confirm window expired only re-arms');
T.quitTap();ok(H.ui().includes('RETIRED'),'second tap retires from the championship stage');
ok(save().phase==='svc'&&G.ch.et[0]>Math.max(...G.ch.et.slice(1)),'retirement saved, slowest on the stage');
// reload mid-stage: CONTINUE counts the stage as retired
A.cnext();ok(T.state==='count'&&G.ch.ss===1,'next stage starts');run(400);
T.home();A.mode('champ');ok(H.ui().includes('counts as retired')&&H.ui().includes(T.CARS[3].n),'continue shows retirement and the season car');
G.car=5;A.cont();ok(H.ui().includes('RETIRED')&&G.car===3&&G.ch.ss===1,'continue retires the abandoned stage and keeps the season car');
ok(save().phase==='svc','after the retirement the season is in service');
// finished stage: MENU during FINISH shows the result instead of discarding it
A.cnext();run(300);T.setState('done');T.quitTap();ok(H.ui().includes('STAGE RESULT')&&!H.ui().includes('RETIRED'),'MENU after the finish shows the result');
// rally mode: quitting goes home and nothing is saved
localStorage.removeItem('gbrch');A.mode('rally');ok(H.ui().includes('CHOOSE CAR'),'rally opens the car picker');
A.next();A.rally(1);run(300);T.quitTap();T.quitTap();ok(T.state==='menu'&&H.ui().includes('GROUP B'),'rally quit returns home after two taps');
ok(save()===null,'rally progress is not saved');
// time trial: one tap arms, two quit
A.mode('tt');A.next();A.rally(0);A.stage(0);run(300);T.quitTap();ok(T.state==='run','time trial: one tap does not quit');T.quitTap();ok(T.state==='menu','time trial: two taps quit');
run(100);T.keys.arrowleft=1;T.relAll();ok(!T.keys.arrowleft,'losing focus releases held keys');
process.exit(fails?1:0);
