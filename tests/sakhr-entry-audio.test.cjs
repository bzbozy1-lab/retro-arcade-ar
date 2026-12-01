const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function setup(on=false,blocked=false,defer=false){const events={},pageEvents={},clips=[],state={enabled:on};const doc={body:{appendChild(){}},readyState:'complete',hidden:false,addEventListener:(n,f)=>events[n]=f};class Clip{constructor(src){this.src=src;this.calls=0;this.pauses=0;clips.push(this)}play(){this.calls++;if(defer)return new Promise(resolve=>{this.finish=resolve});return blocked?Promise.reject(new Error('NotAllowedError')):Promise.resolve()}pause(){this.pauses++}}
vm.runInNewContext(fs.readFileSync('assets/sakhr-entry-audio.js','utf8'),{Audio:Clip,document:doc,setTimeout:defer?fn=>{fn();return 1;}:setTimeout,clearTimeout,window:{CartoAudio:state,addEventListener:(n,f)=>pageEvents[n]=f}});return {state,doc,events,pageEvents,clips};}
const event=(toggle=false)=>({target:{closest:()=>null},composedPath:()=>toggle?[{matches:()=>true}]:[]}),tick=()=>new Promise(r=>setImmediate(r));
test('Sakhr clip stays unloaded when muted, plays once after explicit enabling, and mute/hide/pagehide stop it',async()=>{const x=setup();assert.equal(x.clips.length,0);x.events.pointerdown?.(event());assert.equal(x.clips.length,0);x.state.enabled=true;x.events.click(event(true));await tick();assert.equal(x.clips.length,1);assert.equal(x.clips[0].calls,1);assert.equal(x.clips[0].loop,false);x.events.pointerdown?.(event());assert.equal(x.clips[0].calls,1);x.state.enabled=false;x.events.click(event(true));assert.equal(x.clips[0].pauses,1);assert.equal(x.clips[0].currentTime,0);x.doc.hidden=true;x.events.visibilitychange();x.pageEvents.pagehide();assert.equal(x.clips[0].pauses,3);});
test('enabled audio retries denied autoplay on a gesture and respects mute',async()=>{const x=setup(true,true);await tick();assert.equal(x.clips[0].calls,1);x.events.pointerdown?.(event(true));assert.equal(x.clips[0].calls,1);x.events['carto:audio-gesture']();await tick();assert.equal(x.clips[0].calls,2);x.state.enabled=false;x.events.click(event(true));x.events['carto:audio-gesture']();assert.equal(x.clips[0].calls,2);});
test('the audio-only asset and loader are scoped to the Sakhr portal, with no user-data writes',()=>{const bytes=fs.readFileSync('assets/sounds/sakhr-entry.m4a');assert(bytes.length<130000);assert(bytes.includes(Buffer.from('mp4a')));assert(!bytes.includes(Buffer.from('avc1')));const html=fs.readFileSync('sakhr.html','utf8');assert(html.includes('assets/sakhr-entry-audio.js?v=quick-audio-1'));assert(html.indexOf('assets/audio.js')<html.indexOf('assets/sakhr-entry-audio.js'));for(const p of ['reader.html','index.html','magazines.html'])assert(!fs.readFileSync(p,'utf8').includes('sakhr-entry-audio.js'));assert(!fs.readFileSync('assets/sakhr-entry-audio.js','utf8').includes('localStorage'));});

test('slow media startup remains pending until playback can begin',async()=>{
 const x=setup(true,false,true);
 assert.equal(x.clips[0].calls,1);
 assert.equal(x.clips[0].pauses,0);
 x.clips[0].finish();
 await tick();
 x.events['carto:audio-gesture']();
 assert.equal(x.clips[0].calls,1);
});
