// Render the game in headless Chrome with a snippet of JS injected after the game script, then screenshot.
// Usage: node tools/shot.js out.png "<js>" [width height]
// Example (Audace close-up): node tools/shot.js car.png "document.body.innerHTML='';const c=document.createElement('canvas');c.width=900;c.height=600;document.body.appendChild(c);const x=c.getContext('2d');x.fillStyle='#888';x.fillRect(0,0,900,600);x.translate(450,300);x.scale(16,16);drawCar(x,0,0,-Math.PI/2,CARS[0],0,1,0,1)" 900 640
// The snippet runs synchronously at load, so call startStage()/update()/draw() yourself. Globals of the game
// (G, CARS, trk, car, startStage, update, draw, ...) are in scope. performance.now() is real here.
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');
const [out,snippet,w='400',h='712']=process.argv.slice(2);
if(!out||!snippet){console.error('usage: node tools/shot.js out.png "<js>" [width height]');process.exit(2)}
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),k=html.lastIndexOf('</script>');
const tmp=path.join(os.tmpdir(),'gbr_shot_'+process.pid+'.html');fs.writeFileSync(tmp,html.slice(0,k)+'\n(function(){'+snippet+'})();\n'+html.slice(k));
const bin=process.env.CHROME||'google-chrome';
cp.execFileSync(bin,['--headless','--no-sandbox','--disable-gpu','--screenshot='+path.resolve(out),'--window-size='+w+','+h,'file://'+tmp],{stdio:'ignore',timeout:120000});
fs.unlinkSync(tmp);console.log('wrote',out);
