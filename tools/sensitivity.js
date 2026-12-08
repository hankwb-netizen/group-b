// How much does each car stat change the bot's benchmark time? Temporarily scales one stat of a car.
// Usage: node tools/sensitivity.js [carIndex]
const {T,best}=require('./bot');
const ci=+(process.argv[2]||2),c=T.CARS[ci];console.log(c.n,'base',best(ci,'bench',0,0).t.toFixed(2));
for(const [k,f] of[['acc',1.1],['turn',1.1],['grip',1.1],['top',1.05]]){const o=c[k];c[k]=o*f;console.log(' +'+((f-1)*100)+'% '+k,best(ci,'bench',0,0).t.toFixed(2));c[k]=o}
