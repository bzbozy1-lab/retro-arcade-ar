const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/horror.js','utf8');
const report = JSON.parse(fs.readFileSync('assets/horror/optimized/report.json','utf8'));
test('all original animations and sound sources have complete optimized media', () => {
 for (const [kind, files] of Object.entries(report)) {
  assert.equal(Object.keys(files).length,26);
  for (const [key,info] of Object.entries(files)) {
   assert(Math.abs(info.seconds-info.originalSeconds)<0.35,key);
   const asset='assets/horror/optimized/'+key+(kind==='scenes'?'.mp4':'.mp3');
   assert.equal(fs.statSync(asset).size,info.bytes,key);
   if (kind==='scenes') assert(fs.statSync('assets/horror/optimized/'+key+'.webp').size>0,key);
  }
 }
 const total=Object.values(report.scenes).reduce((a,x)=>a+x.bytes,0);
 const before=Object.values(report.scenes).reduce((a,x)=>a+x.originalBytes,0);
 assert(total<before*0.3);
});
function player() {
 const instances=[];
 class Audio {
  constructor(){this.dataset={};this.paused=true;this.currentTime=0;this.readyState=4;instances.push(this)}
  pause(){this.paused=true}
  play(){this.paused=false;this.onplaying?.();return Promise.resolve()}
  removeAttribute(){this.src=''}
  load(){this.loaded=true}
 }
 const window={CartoAudio:{enabled:true}};
 const dialog={open:true};
 const tuneStatus={};const tuneRetry={};const tunePanel={};
 const ctx={Audio,Image:class{},window,dialog,document:{hidden:false},navigator:{},tuneStatus,tuneRetry,tunePanel,quickTunes:new Set(['bloodborne']),replacedTunes:new Set(),cardTunes:new Set(['bloodborne','dying-light'])};
 const block=source.slice(source.indexOf('// Only the intended game'),source.indexOf('const translationLink'));
 vm.runInNewContext(block+'\nthis.api={prepareTune,startTune,stopTune,warmGame};',ctx);
 return {instances,ctx,api:ctx.api,tuneStatus,tuneRetry};
}
test('intent preloads only one audio, starts immediately and loops; stale callbacks do not interrupt next game',()=>{
 const p=player();
 p.api.warmGame({scene:'bloodborne'});
 p.api.warmGame({scene:'dying-light'});
 assert.equal(p.instances.length,2);
 assert.equal(p.instances[0].src,'');
 assert(p.instances[0].loaded);
 p.api.startTune('dying-light');
 assert.equal(p.instances.length,2);
 let a=p.instances[1];
 assert(!a.paused); assert(a.loop); assert(a.src.endsWith('dying-light.mp3'));
 p.api.startTune('bloodborne'); assert(a.paused);
 const b=p.instances[2]; assert(!b.paused);
 a.onerror(); assert.equal(b.src,'assets/horror/optimized/bloodborne.mp3');
 b.onerror(); assert.equal(b.src,'assets/horror/sounds/quick/bloodborne.mp3');
 p.api.stopTune(); assert(b.paused);
 p.ctx.window.CartoAudio.enabled=false;
 p.api.startTune('dying-light');assert.equal(p.instances.length,3);
});
test('video remains inline, muted and looping; layout and reduced-motion fallback remain present',()=>{
 const h=fs.readFileSync('horror.html','utf8');
 assert.match(h,/<video id="gameVideo"[^>]*muted loop playsinline/);
 assert.match(source,/sceneMotion.matches \? 'poster' : 'video'/);
 assert.match(source,/video\.poster = optimized/);
 assert.match(source,/video\.pause\(\)/);
 assert(!source.includes('tuneObserver'));
});
