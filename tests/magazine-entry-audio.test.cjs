const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function setup(on=false,blocked=false,reader=false,defer=false){const events={},pageEvents={},clips=[],retry={hidden:true,addEventListener:(name,fn)=>events['retry:'+name]=fn},state={enabled:on};const doc={getElementById:()=>retry,body:{appendChild(){}},currentScript:{hasAttribute:()=>reader},readyState:'complete',hidden:false,addEventListener:(n,f)=>{const earlier=events[n];events[n]=earlier?e=>{earlier(e);f(e);}:f;}};class Clip{constructor(src){this.src=src;this.calls=0;this.pauses=0;clips.push(this)}play(){this.calls++;if(defer)return new Promise(resolve=>{this.finish=resolve});return blocked?Promise.reject(Object.assign(new Error(),{name:'NotAllowedError'})):Promise.resolve()}pause(){this.pauses++}}
vm.runInNewContext(fs.readFileSync('assets/magazine-entry-audio.js','utf8'),{Audio:Clip,document:doc,setTimeout:defer?fn=>{fn();return 1;}:setTimeout,clearTimeout,window:{CartoAudio:state,addEventListener:(n,f)=>pageEvents[n]=f}});return {state,doc,events,pageEvents,clips,retry};}
const event=(toggle=false)=>({target:{closest:()=>null},composedPath:()=>toggle?[{matches:()=>true}]:[]}),tick=()=>new Promise(r=>setImmediate(r));
test('magazine clip stays unloaded when muted, plays once after explicit enabling, and mute/hide/pagehide stop it',async()=>{const x=setup();assert.equal(x.clips.length,0);x.events.pointerdown?.(event());assert.equal(x.clips.length,0);x.state.enabled=true;x.events.click(event(true));await tick();assert.equal(x.clips.length,1);assert.equal(x.clips[0].calls,1);assert.equal(x.clips[0].loop,false);x.events.pointerdown?.(event());assert.equal(x.clips[0].calls,1);x.state.enabled=false;x.events.click(event(true));assert.equal(x.clips[0].pauses,1);assert.equal(x.clips[0].currentTime,0);x.doc.hidden=true;x.events.visibilitychange();x.pageEvents.pagehide();assert.equal(x.clips[0].pauses,3);});
test('enabled audio retries denied autoplay on a gesture and respects mute',async()=>{const x=setup(true,true);await tick();assert.equal(x.clips[0].calls,1);x.events.pointerdown?.(event(true));assert.equal(x.clips[0].calls,1);x.events['carto:audio-gesture']();await tick();assert.equal(x.clips[0].calls,2);x.state.enabled=false;x.events.click(event(true));x.events['carto:audio-gesture']();assert.equal(x.clips[0].calls,2);});
test('the audio-only asset and loader are scoped to the magazine library, with no user-data writes',()=>{const bytes=fs.readFileSync('assets/sounds/quick/magazine-entry.m4a');assert(bytes.length<60000);assert(bytes.includes(Buffer.from('mp4a')));assert(!bytes.includes(Buffer.from('avc1')));const html=fs.readFileSync('magazines.html','utf8');assert(html.includes('assets/magazine-entry-audio.js?v=return-audio-1'));assert(html.indexOf('assets/audio.js')<html.indexOf('assets/magazine-entry-audio.js'));for(const p of ['index.html','sakhr.html'])assert(!fs.readFileSync(p,'utf8').includes('magazine-entry-audio.js'));assert(!fs.readFileSync('assets/magazine-entry-audio.js','utf8').includes('localStorage'));});

test('reader cue waits for a valid issue, uses a separate audio asset, and plays once',async()=>{
 const x=setup(true,false,true);
 x.events.pointerdown?.(event());
 assert.equal(x.clips.length,0);
 x.events['carto:magazine-open']();
 await tick();
 assert.equal(x.clips[0].src,'assets/sounds/magazine-open.m4a');
 x.events.pointerdown?.(event());
 assert.equal(x.clips[0].calls,1);
 assert.match(fs.readFileSync('assets/magazine-folio-scene.mjs','utf8'),/new Audio\('assets\/sounds\/magazine-open\.m4a'\)/);assert.doesNotMatch(fs.readFileSync('reader.html','utf8'),/data-reader-cue/);
});

test('blocked reader autoplay offers a manual button and retries via its own button',async()=>{
 const x=setup(true,true,true);
 x.events['carto:magazine-open']();
 await tick();
 assert.equal(x.retry.hidden,false);
 x.events['retry:click']();
 await tick();
 assert.equal(x.clips[0].calls,2);
 x.state.enabled=false;
 x.events.click(event(true));
 assert.equal(x.retry.hidden,true);
});

test('slow media startup remains pending until playback can begin',async()=>{
 const x=setup(true,false,false,true);
 assert.equal(x.clips[0].calls,1);
 assert.equal(x.clips[0].pauses,0);
 x.clips[0].finish();
 await tick();
 x.events['carto:audio-gesture']();
 assert.equal(x.clips[0].calls,1);
});

test('returning from the inline reader replays the library cue once, and never overrides mute',async()=>{
 const x=setup(true);await tick();assert.equal(x.clips[0].calls,1);
 x.events['carto:magazine-reader-enter']();assert.equal(x.clips[0].pauses,1);
 x.events['carto:audio-gesture']();await tick();assert.equal(x.clips[0].calls,1);
 x.events['carto:magazine-library-return']();await tick();assert.equal(x.clips[0].calls,2);
 x.events['carto:magazine-library-return']();await tick();assert.equal(x.clips[0].calls,2);
 x.events['carto:magazine-reader-enter']();x.state.enabled=false;x.events['carto:magazine-library-return']();await tick();assert.equal(x.clips[0].calls,2);
 const scene=fs.readFileSync('assets/magazine-folio-scene.mjs','utf8');
 assert(!scene.includes('reader-cue-toggle'));
 assert(scene.includes("new Event('carto:magazine-library-return')"));
});
