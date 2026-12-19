import {parseReaderLink} from './magazine-reader-link.mjs?v=tools-1';
import {KEY,loadCatalog,latestBookmark,normalize,readState,updateState} from './magazine-state.mjs?v=bookmarks-1';

async function enhance(){
 const get=id=>document.getElementById(id);
 const host=get('folio-host'),grid=get('magazineShelf'),count=get('magazineCount'),search=get('magazineSearch'),sort=get('magazineSort'),saved=get('magazineSavedFilter'),summary=get('librarySummary'),status=get('libraryStatus');
 const categories=[...document.querySelectorAll('[data-mag-category]')];
 search.value=new URLSearchParams(location.search).get('q')?.trim()||'';
 const [catalog,{mountFolio}]=await Promise.all([loadCatalog(),import('./magazine-folio-scene.mjs?v=return-audio-1')]);
 if(!catalog.length)throw Error('No magazine editions');
 const stage=await mountFolio(host);
 const items=catalog.map(x=>({...x,searchText:normalize(x.title+' '+x.id+' '+x.sourceFilename)}));
 let cat='all',onlySaved=false,drawn='';
 function report(text){status.textContent=text;window.CartoToast?.(text,2000)}
 function syncFavorite(){stage.paintFavorite(readState().saved.includes(stage.current()))}
 function render(){
  const q=normalize(search.value), state=readState();
  const result=items.filter(x=>(cat==='all'||x.category===cat)&&(!onlySaved||state.saved.includes(x.id))&&(!q||x.searchText.includes(q)));
  if(sort.value==='title')result.sort((a,b)=>a.title.localeCompare(b.title,'ar'));
  if(sort.value==='pages')result.sort((a,b)=>b.pages-a.pages);
  if(sort.value==='marked')result.sort((a,b)=>Number(latestBookmark(state,b.id,b.pages)!==null)-Number(latestBookmark(state,a.id,a.pages)!==null));
  count.textContent=result.length+' إصدارًا'+(q?' مطابقًا لبحثك':' على الرف');
  const list=result.map(x=>x.id).join(' ');
  if(list!==drawn){drawn=list;stage.setIssues(result);}
  syncFavorite();
 }
 host.hidden=false;grid.hidden=true;
 summary.textContent=items.length+' إصدارًا';
 host.addEventListener('shawq-selection',syncFavorite);
 host.addEventListener('shawq-save',()=>{
  const id=stage.current();if(!id)return;
  const was=readState().saved.includes(id);
  if(updateState(state=>{state.saved=was?state.saved.filter(v=>v!==id):[...state.saved,id]})){
   window.CartoAudio?.play('save');render();
   if(!stage.current())saved.focus({preventScroll:true});
   report(was?'أُزيل العدد من الرفّ المحفوظ.':'حُفظ العدد للقراءة لاحقًا.');
  }else report('تعذر حفظ الاختيار في المتصفح.');
 });
 host.addEventListener('shawq-reader-close',()=>{if(sort.value==='marked')render()});
 search.addEventListener('input',render);sort.addEventListener('change',render);
 saved.addEventListener('click',()=>{onlySaved=!onlySaved;saved.setAttribute('aria-pressed',String(onlySaved));render()});
 for(const button of categories)button.addEventListener('click',()=>{
  cat=button.dataset.magCategory;for(const other of categories)other.setAttribute('aria-pressed',String(other===button));render();
 });
 window.addEventListener('storage',e=>{if(e.key===KEY)render()});
 drawn='initial';render();
 const deep=parseReaderLink(location.search);
 if(deep){
  if(!stage.openIssue(deep.id,deep.page)){
   if(search.value){search.value='';render()}
   if(!stage.openIssue(deep.id,deep.page))report('لم نجد هذا العدد في المكتبة.');
  }
  host.addEventListener('shawq-reader-close',()=>{const clean=new URL(location.href);clean.searchParams.delete('id');clean.searchParams.delete('page');history.replaceState(history.state,'',clean)},{once:true});
 }
 const scene=document.querySelector('.press-main');
 const motion=matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
 let x=0,y=0,tx=0,ty=0,raf=0,last=0;
 function draw(now){
  const mix=last?1-Math.exp(-Math.min(now-last,40)/115):.13;last=now;
  x+=(tx-x)*mix;y+=(ty-y)*mix;
  const stop=Math.abs(tx-x)+Math.abs(ty-y)<.045;
  if(stop){x=tx;y=ty}
  scene.style.setProperty('--scene-x',x.toFixed(2)+'px');scene.style.setProperty('--scene-y',y.toFixed(2)+'px');
  scene.style.setProperty('--light-x',(-x*.62).toFixed(2)+'px');scene.style.setProperty('--light-y',(-y*.5).toFixed(2)+'px');
  if(stop){raf=0;last=0}else raf=requestAnimationFrame(draw);
 }
 function aim(event){
  if(!motion.matches||event.pointerType!=='mouse'||event.buttons||host.shadowRoot.querySelector('dialog').open)return;
  const box=scene.getBoundingClientRect(),dx=event.clientX-box.left,dy=event.clientY-box.top;
  const on=dx>=0&&dx<=box.width&&dy>=0&&dy<=box.height;
  tx=on?(dx/box.width-.5)*34:0;ty=on?(dy/box.height-.5)*24:0;
  if(!raf)raf=requestAnimationFrame(draw);
 }
 document.addEventListener('pointermove',aim,{passive:true});
 motion.addEventListener('change',()=>{
  if(raf)cancelAnimationFrame(raf);raf=last=tx=ty=x=y=0;
  for(const k of ['--scene-x','--scene-y','--light-x','--light-y'])scene.style.removeProperty(k);
 });
}

enhance().catch(()=>{
 document.getElementById('folio-host').hidden=true;
 document.getElementById('magazineShelf').hidden=false;
 import('./magazines.mjs?v=game-search-1').catch(()=>{
  document.getElementById('magazineShelf').textContent='تعذر فتح فهرس المكتبة. أعد تحميل الصفحة.';
 });
});
