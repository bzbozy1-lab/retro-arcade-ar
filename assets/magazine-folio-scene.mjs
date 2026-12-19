import {readState,updateState,openingPage} from './magazine-state.mjs?v=bookmarks-1';
import {libraryReaderHref} from './magazine-reader-link.mjs?v=tools-1';
import {openImageDocument} from './reader-images.mjs?v=folio-1';
const markup="<div class=\"folio-scene\"><main><header><span class=\"press-stamp\">مكتبة المجلات العربية</span>\n<nav><button id=\"shelfMode\" aria-pressed=\"true\">الرف</button><button id=\"galleryMode\" aria-pressed=\"false\">المعرض</button></nav>\n<div class=\"counter\" dir=\"ltr\"><b id=\"number\"></b> / <span id=\"issue-total\">28</span> <i></i></div></header>\n<div id=\"empty-rack\" hidden><b>لم نجد إصدارًا مطابقًا</b><span>غيّر البحث أو اختر تصنيفًا آخر.</span></div><section id=\"stage\" aria-label=\"استعراض الإصدارات\">\n<div id=\"single\"><div class=\"title\" aria-live=\"polite\"><small id=\"category\"></small><h1 id=\"nameText\"></h1><div id=\"edition\"></div></div>\n<button id=\"book\" aria-label=\"معاينة الغلاف\"><img id=\"cover\" alt=\"\"></button>\n<button id=\"keepIssue\" type=\"button\" aria-pressed=\"false\" aria-label=\"احفظ العدد للقراءة\">\n <svg viewBox=\"0 0 16 18\" width=\"13\" height=\"15\" aria-hidden=\"true\"><path d=\"M4 2.5h8c.7 0 1.25.55 1.25 1.25V16L8 12.5 2.75 16V3.75C2.75 3.05 3.3 2.5 4 2.5Z\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg><span>احفظ العدد</span>\n</button>\n<div class=\"info\"><div id=\"count\"></div><button class=\"primary\" id=\"preview\">معاينة العدد <span>↖</span></button></div></div>\n<div id=\"gallery\" hidden aria-describedby=\"dragHelp\"><div id=\"row\"></div><button id=\"caption\"></button><div id=\"dragHelp\">اسحب يمينًا أو يسارًا لتصفّح الأغلفة</div></div>\n</section>\n\n<div id=\"rack\" aria-label=\"رف الإصدارات، اسحب يمينًا أو يسارًا\"><div id=\"books\"></div></div><div class=\"ledge\" aria-hidden=\"true\"><svg class=\"folio-deck\" viewBox=\"0 0 1080 54\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n <linearGradient id=\"folioTop\" x2=\"0\" y2=\"1\"><stop stop-color=\"#677582\"/><stop offset=\"1\" stop-color=\"#293e4d\"/></linearGradient>\n <linearGradient id=\"folioBase\" x2=\"0\" y2=\"1\"><stop stop-color=\"#354857\"/><stop offset=\".11\" stop-color=\"#142433\"/><stop offset=\".68\" stop-color=\"#182939\"/><stop offset=\"1\" stop-color=\"#091321\"/></linearGradient>\n <pattern id=\"folioTicks\" width=\"14\" height=\"9\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 1v5M7 1v2\" stroke=\"#8ba7ad\" stroke-width=\"1\" opacity=\".45\"/></pattern>\n </defs><path d=\"M35 1H1045L1079 17H1Z\" fill=\"url(#folioTop)\" stroke=\"#a2aeb044\"/>\n <path d=\"M55 5H1025L1040 13H40Z\" fill=\"#0c1724\" opacity=\".86\"/><path d=\"M53 8H1027\" stroke=\"#223a44\" stroke-width=\"2\"/>\n <path d=\"M1 17H1079V41L1065 52H15L1 42Z\" fill=\"url(#folioBase)\" stroke=\"#233d4d\"/>\n <path d=\"M24 19H1056\" stroke=\"#c6d9d158\"/><path d=\"M16 48H1064\" stroke=\"#09121c\" stroke-width=\"2\"/>\n <path d=\"M45 30H106L114 41H35Z M974 30H1035L1045 41H966Z\" fill=\"#0b1422\" stroke=\"#40535f\"/>\n <path d=\"M144 29H442V38H144Z M638 29H936V38H638Z\" fill=\"url(#folioTicks)\"/>\n <path d=\"M54 35h34m905 0h34\" stroke=\"#b1ce7f\" stroke-width=\"2\" opacity=\".8\"/>\n <circle cx=\"24\" cy=\"35\" r=\"2\" fill=\"#7d929b\"/><circle cx=\"1056\" cy=\"35\" r=\"2\" fill=\"#7d929b\"/>\n </svg><div class=\"folio-index-plate\">فهرس المجلات <b id=\"index-total\" dir=\"ltr\">01—28</b></div></div>\n</main>\n<dialog class=\"reader-desk\" aria-labelledby=\"read-title\" dir=\"rtl\">\n<div class=\"reader-light\" aria-hidden=\"true\"></div>\n<div class=\"reader-layout\">\n  <header class=\"reader-head\">\n    <div class=\"reader-head-text\"><small id=\"reader-kicker\">مكتبة المجلات العربية</small><h2 id=\"read-title\"></h2></div>\n    <div class=\"reader-head-actions\">\n <button id=\"folio-download\" class=\"reader-download\" type=\"button\">تنزيل <b dir=\"ltr\">PDF</b></button>\n <button id=\"reader-tools-toggle\" class=\"reader-tool-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"reader-extra\">أدوات القراءة</button>\n <button type=\"button\" id=\"read-close\" class=\"reader-exit\"><span aria-hidden=\"true\">×</span> العودة للأرشيف</button></div>\n  </header>\n  <div class=\"reader-viewport\" id=\"reader-viewport\">\n    <div class=\"reader-centre\">\n      <div class=\"reader-book\" id=\"reader-book\" hidden role=\"group\" aria-label=\"صفحات المجلة\">\n        <div class=\"reader-leaf reader-leaf--right\" style=\"grid-column:-2;grid-row:1\"><img id=\"read-right\" alt=\"\" draggable=\"false\"></div>\n        <div class=\"reader-leaf reader-leaf--left\" style=\"grid-column:1;grid-row:1\"><img id=\"read-left\" alt=\"\" draggable=\"false\"></div>\n      </div>\n      <div class=\"folio-catalog\" id=\"reader-catalog\" hidden>\n        <img id=\"front\" alt=\"\" draggable=\"false\">\n        <div class=\"catalog-copy\"><h3 class=\"catalog-title\" id=\"full\"></h3><p id=\"meta\"></p></div>\n      </div>\n    </div><p id=\"reader-message\" role=\"status\"></p>\n  </div>\n  <footer class=\"reader-footer\" id=\"reader-controls\" hidden aria-label=\"أدوات القراءة\">\n    <div class=\"reader-tools\">\n      <button class=\"reader-tool\" id=\"read-prev\" aria-label=\"الصفحة السابقة\">السابق <span aria-hidden=\"true\">→</span></button>\n      <select class=\"reader-picker\" id=\"read-jump\" aria-label=\"الانتقال إلى صفحة\"></select>\n      <button class=\"reader-tool read-advance\" id=\"read-next\" aria-label=\"الصفحة التالية\"><span aria-hidden=\"true\">←</span> التالي</button>\n    </div>\n    \n    \n    <span id=\"read-status\" class=\"reader-sr\" role=\"status\" aria-live=\"polite\"></span>\n  </footer>\n</div><section id=\"reader-extra\" class=\"reader-extra\" aria-labelledby=\"reader-extra-title\" hidden>\n <h3 id=\"reader-extra-title\">أدوات القراءة</h3>\n <div class=\"reader-extra-row\"><span>تكبير الصفحات</span><div class=\"reader-tools\">\n  <button class=\"reader-tool\" id=\"read-zoom-in\" type=\"button\" aria-label=\"تكبير الصفحة\">+</button><span class=\"reader-zoom-value\" id=\"read-zoom\" dir=\"ltr\">100%</span><button class=\"reader-tool\" id=\"read-zoom-out\" type=\"button\" aria-label=\"تصغير الصفحة\">−</button>\n </div></div>\n <button id=\"folio-bookmark\" class=\"reader-tool\" type=\"button\" aria-pressed=\"false\">علامة الصفحة</button>\n <button id=\"reader-share\" class=\"reader-tool\" type=\"button\">مشاركة رابط الصفحة</button>\n <label id=\"reader-share-fallback\" hidden>رابط الصفحة<input id=\"reader-share-url\" readonly dir=\"ltr\" inputmode=\"url\"></label>\n <button id=\"reader-cue-toggle\" class=\"reader-tool\" type=\"button\" aria-pressed=\"false\">تشغيل موسيقى القارئ</button>\n <p id=\"reader-tool-status\" role=\"status\" aria-live=\"polite\"></p>\n </section>\n <p id=\"reader-download-status\" role=\"status\" aria-live=\"polite\" hidden></p>\n</dialog></div>";
const slots=new Map([["sakhr-ax170", 0], ["sakhr-windows", 1], ["resident-evil-3", 2], ["dino-crisis-1", 3], ["dino-crisis-2", 4], ["resident-evil-2", 5], ["resident-evil-4-ps2", 6], ["silent-hill-3", 7], ["silent-hill-1", 8], ["final-fantasy-7-part2", 9], ["final-fantasy-8", 10], ["final-fantasy-9", 11], ["mortal-kombat-film", 12], ["tekken-final-fantasy-7", 13], ["san-andreas", 14], ["collection-3", 15], ["collection-5", 16], ["yakuza", 17], ["resident-evil-issue5", 18], ["computer-games-10", 19], ["computer-games-13", 20], ["computer-games-23", 21], ["computer-games-27", 22], ["computer-games-30", 23], ["computer-games-45", 24], ["computer-games-part-1", 25], ["computer-games-2", 26], ["computer-games-16-dreamcast", 27]]);
export async function mountFolio(host){
 const shadow=host.attachShadow({mode:'open'}), link=document.createElement('link');link.rel='stylesheet';link.href='assets/magazine-folio-scene.css?v=tools-1';
 const loaded=new Promise((resolve,reject)=>{link.onload=resolve;link.onerror=reject;});
 shadow.append(link);const template=document.createElement('template');template.innerHTML=markup;shadow.append(template.content);await loaded;
 let current=0;const issues=[];
'use strict';
const $=id=>shadow.getElementById(id);
const book=$('book'), rack=$('rack'), reel=$('row'), gallery=$('gallery'), shelf=$('single'), stage=$('stage'), dialog=shadow.querySelector('dialog');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const colors=['#285088','#168884','#b51d35','#cf7214','#523f89','#333746','#cf4430','#416175','#855037','#254eae','#388c94','#e09e1b','#a92540','#26263a','#247454','#714ca9','#c84d85','#137393','#973124'];
const types={manuals:'أدلة الاستخدام',general:'المجلات العامة',specials:'أعداد خاصة'};
const ease='cubic-bezier(.23,.66,.27,1)';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
let wall=false, opener=null, scene=null, galleryMotion=null, textFX=[], ghosts=[], rowGesture=null, ignoreClickUntil=0, wheelTimer=0;
const cards=[],spines=[],memo=[];
const show=(a,on)=>{a.hidden=!on;a.inert=!on};
const pressed=(a,on)=>a.setAttribute('aria-pressed',String(on));
function labelFor(i){return issues[i][0]}
function buildShelf(){issues.forEach(([title,pages,type,url],i)=>{
 const spine=document.createElement('button'), card=document.createElement('button'), text=document.createElement('span'), art=document.createElement('img');
 spine.type=card.type='button';spine.className='spine';card.className='card';
 spine.style.setProperty('--color',colors[i]);spine.style.setProperty('--h',92+(i*5%9)+'%');
 text.textContent=title.split(/ — | - /)[0];spine.append(text);
 art.alt='';art.draggable=false;art.loading='lazy';art.decoding='async';art.src=url;card.append(art);
 for(const el of [spine,card]){
  el.setAttribute('aria-label',title);
  el.addEventListener('click',()=>i===current?openPreview(el):choose(i));
 }
 $('books').append(spine);reel.append(card);spines.push(spine);cards.push(card);
 memo.push({title,pages,type,url});
});}
function paintIssue(i,scroll=false){
 const prev=current; current=i;
 if(prev!==i){for(const item of [spines[prev],cards[prev]])pressed(item,false);cards[prev].tabIndex=-1}
 for(const item of [spines[i],cards[i]])pressed(item,true);cards[i].tabIndex=0;
 if(!spines[0].hasAttribute('aria-pressed'))spines.forEach((s,k)=>{pressed(s,k===i);pressed(cards[k],k===i);cards[k].tabIndex=k===i?0:-1});
 const {title,pages,type,url}=memo[i], [short,detail]=title.split(/ — | - /);
 $('cover').src=url;host.dispatchEvent(new Event('shawq-selection'));$('front').src=url;$('front').alt='غلاف '+title;
 $('nameText').textContent=short;$('edition').textContent=detail||'';
 $('number').textContent=String(i+1).padStart(2,'0');
 $('category').textContent=types[type]||'الأرشيف';$('count').textContent=pages+' صفحة';
 $('full').textContent=title;$('meta').textContent=(types[type]||'الأرشيف')+' · '+pages+' صفحة';
 const small=document.createElement('small');small.textContent=pages+' صفحة · معاينة العدد';
 $('caption').replaceChildren(document.createTextNode(title),small);
 if(scroll)centerRack(i,reduced.matches?'instant':'smooth');
}
function clearText(){
 textFX.forEach(a=>a.cancel());textFX=[];
 ghosts.forEach(el=>el.remove());ghosts=[];
}
const lines=() => [$('category'),$('nameText'),$('edition'),$('count'),$('preview')];
function leaveText(){
 for(const el of lines()){
  const cs=getComputedStyle(el), r=el.getBoundingClientRect();
  if(!r.width||!r.height||!el.textContent.trim()||Number(cs.opacity)<.1)continue;
  const clone=el.cloneNode(true);clone.removeAttribute('id');
  const box=document.createElement('div');box.className='text-echo';box.inert=true;box.setAttribute('aria-hidden','true');
  Object.assign(box.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',font:cs.font,color:cs.color,textAlign:cs.textAlign});
  Object.assign(clone.style,{margin:'0',font:cs.font,color:cs.color,width:'100%',height:'100%',textWrap:cs.textWrap});
  shadow.append(box);box.append(clone);ghosts.push(box);
  box.animate([{opacity:Number(cs.opacity)},{opacity:0,translate:'0 -7px'}],{duration:165,easing:'ease-out',fill:'forwards'}).onfinish=()=>{box.remove();ghosts=ghosts.filter(el=>el!==box)};
 }
}
function revealText(base){
 if(reduced.matches)return;
 const order=[0,58,110,95,153];
 lines().forEach((el,k)=>textFX.push(el.animate([
  {opacity:0,translate:(k<3?16:-16)+'px 8px',clipPath:'inset(0 0 100% 0)'},
  {opacity:1,translate:'0 0',clipPath:'inset(0)'}
 ],{delay:base+order[k],duration:430,easing:ease,fill:'backwards'})));
}
function clearScene(){
 if(!scene)return;
 const s=scene;scene=null;
 s.anims.forEach(a=>a.cancel());
 s.props.forEach(([el,key,prior])=>{el.style[key]=prior});
 s.nodes.forEach(el=>el.remove());
 show(shelf,!wall);show(gallery,wall);
}
function newScene(){clearScene();scene={anims:[],props:[],nodes:[]};return scene}
function hideFace(s,el){s.props.push([el,'visibility',el.style.visibility]);el.style.visibility='hidden'}
function animate(s,el,frames,opts){const a=el.animate(frames,opts);s.anims.push(a);return a}
function rect(x){return x.getBoundingClientRect()}
function center(r){return [r.left+r.width*.5,r.top+r.height*.5]}
function posStyle(p){return {left:p.left+'px',top:p.top+'px',width:p.width+'px',height:p.height+'px'}}
function standIn(s,i,target){
 const plane=document.createElement('div');plane.className='cover-relay';plane.setAttribute('aria-hidden','true');
 const picture=cards[i].firstElementChild.cloneNode();picture.loading='eager';
 Object.assign(plane.style,posStyle(target),{backgroundColor:'transparent'});
 plane.append(picture); s.nodes.push(plane);shadow.append(plane);return [plane,picture];
}
const posterShadow='0 24px 32px -13px #080e1cec,0 0 0 1px #c0ccdf64,0 0 36px #83a8cd26';
const galleryShadow='0 10px 20px #080e1cbf,0 0 0 1px #c8f31d';
const pose=(x=0,y=0,sx=1,sy=sx,a=0)=>'translate('+x+'px,'+y+'px) scale('+sx+','+sy+') rotateY('+a+'deg)';
function fromSpine(s,i,a,b,returning){
 const [plane,pic]=standIn(s,i,b), [x,y]=center(a), [X,Y]=center(b), dy=y-Y,dx=x-X;
 const sx=clamp(a.width/b.width,.12,1.3),sy=clamp(a.height/b.height,.10,1);
 const frames=[
  {transform:pose(dx,dy,sx,sy,0),boxShadow:'0 0 0 transparent',offset:0},
  {transform:pose(dx*.88,dy*.74,sx*.55+.45,sy*.70+.30,25),offset:.31},
  {transform:pose(dx*.38,dy*.12,.88,.88,12),offset:.69},
  {transform:pose(),boxShadow:posterShadow,offset:1}
 ];
 const opts={duration:returning?590:890,direction:returning?'reverse':'normal',easing:'cubic-bezier(.28,.09,.2,1)',fill:'both'};
 // Keep the original cover visible even when the relay is seen edge-on.
 const crop=spines[i].style.getPropertyValue('--folio-crop')||'36%';
 pic.style.objectPosition='50% 50%';pic.style.transform='scale(1.04)';
 animate(s,pic,[{objectPosition:'50% '+crop,transform:'scale(1.12)'},{objectPosition:'50% 50%',transform:'scale(1.04)'}],opts);
 const flight=animate(s,plane,frames,opts);if(returning)flight.onfinish=()=>plane.remove();return flight;
}
function focusBy(p){
 const hi=issues.length-1;
 reel.style.setProperty('--index',p);
 cards.forEach((c,i)=>c.style.setProperty('--near',Math.max(0,1-Math.abs(i-clamp(p,0,hi)))));
}
function reelSize(){const size=parseFloat(getComputedStyle(cards[0]).width);const gap=parseFloat(getComputedStyle(reel).columnGap);return {size,pitch:size+gap}}
function reelPosition(){
 const {size,pitch}=reelSize(), value=getComputedStyle(reel).transform;
 return pitch>0&&value!=='none'?(new DOMMatrixReadOnly(value).m41-size*.5)/pitch:current;
}
function stopReel(){
 if(galleryMotion){cancelAnimationFrame(galleryMotion);galleryMotion=null}
}
function follow(x){
 focusBy(x);
 const nearest=clamp(Math.round(x),0,issues.length-1);
 if(nearest!==current)paintIssue(nearest);
}
function glide(x,to,ms=370){
 stopReel();
 if(reduced.matches||Math.abs(to-x)<.009){focusBy(to);return}
 const st=performance.now();
 const tick=now=>{
  const t=clamp((now-st)/ms,0,1);
  focusBy(x+(to-x)*(1-Math.pow(1-t,3)));
  if(t<1)galleryMotion=requestAnimationFrame(tick);else galleryMotion=null;
 };
 galleryMotion=requestAnimationFrame(tick);
}
function choose(i){
 i=(i+issues.length)%issues.length;
 if(i===current)return;
 clearScene();clearText();
 if(wall){
  const at=reelPosition();paintIssue(i,true);glide(at,i);return;
 }
 if(reduced.matches){paintIssue(i,true);focusBy(i);return}
 const before=current, a=rect(spines[i].querySelector('.folio-cut')||spines[i]), old=rect(spines[before].querySelector('.folio-cut')||spines[before]), b=rect(book);
 leaveText();
 const s=newScene();hideFace(s,book);
 // The cover that goes back and the cover that comes forward are distinct; a single
 // surface represents the incoming issue from the spine until it reaches the slot.
 fromSpine(s,before,old,b,true);
 const incoming=fromSpine(s,i,a,b,false);
 paintIssue(i);centerRack(i,'smooth');focusBy(i);revealText(370);
 incoming.onfinish=()=>{if(scene===s)clearScene()};
}
function changeMode(on){
 if(on===wall)return;
 finishGesture(false);stopReel();clearScene();clearText();
 const fromBoard=wall?gallery:shelf, toBoard=on?gallery:shelf;
 const fromFace=wall?cards[current]:book;
 const from=rect(fromFace);
 wall=on;pressed($('shelfMode'),!on);pressed($('galleryMode'),on);
 focusBy(current);
 if(reduced.matches){show(shelf,!on);show(gallery,on);return}
 // Keep both views measurable. Only the shared cover is rendered by the relay;
 // the old and new native faces are hidden until the relay reaches the final rect.
 toBoard.hidden=false;toBoard.inert=false;fromBoard.inert=true;
 const s={anims:[],props:[],nodes:[]};scene=s;
 const toFace=on?cards[current]:book, to=rect(toFace);
 if(!from.width||!to.width){clearScene();return}
 const [plane,pic]=standIn(s,current,to);
 const [x,y]=center(from),[X,Y]=center(to);
 const ms=560;
 hideFace(s,fromFace);hideFace(s,toFace);
 if(on){plane.classList.add('relay-to-gallery')}
 const opts={duration:ms,easing:ease,fill:'both'};
 animate(s,pic,[
  {objectPosition:on?'50% 50%':'50% 25%',transform:on?'scale(1.04)':'scale(1)'},
  {objectPosition:on?'50% 25%':'50% 50%',transform:on?'scale(1)':'scale(1.04)'}
 ],opts);
 const handoff=animate(s,plane,[
  {transform:pose(x-X,y-Y,from.width/to.width,from.height/to.height),boxShadow:on?posterShadow:galleryShadow,borderRadius:'3px'},
  {transform:pose(),boxShadow:on?galleryShadow:posterShadow,borderRadius:on?'4px':'3px'}
 ],opts);
 animate(s,fromBoard,[{opacity:1,translate:'0 0'},{opacity:0,translate:on?'0 12px':'-22px 3px'}],{duration:270,easing:'ease-out',fill:'both'});
 if(on){
  const startDelay=110;
  cards.forEach((c,k)=>{
   if(k===current||Math.abs(k-current)>7)return;
   animate(s,c,[{opacity:0,translate:'28px 2px'},{opacity:1,translate:'0 0'}],{delay:startDelay+Math.abs(k-current)*22,duration:360,easing:ease,fill:'backwards'});
  });
  for(const item of [$('caption'),$('dragHelp')])animate(s,item,[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{delay:220,duration:325,easing:ease,fill:'backwards'});
 }else revealText(145);
 handoff.onfinish=()=>{if(scene===s)clearScene()};
}
function openPreview(el){readerOpen(el,current)}
for(const id of ['preview','book','caption'])$(id).onclick=()=>openPreview($(id));
$('shelfMode').onclick=()=>changeMode(false);
$('galleryMode').onclick=()=>changeMode(true);
shadow.addEventListener('keydown',e=>{
 if(dialog.open||!issues.length||e.target.closest('input,select,textarea'))return;
 if(e.key==='Escape'&&wall){changeMode(false);$('shelfMode').focus();return}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.closest('#keepIssue'))return;
 e.preventDefault();
 const list=[cards,spines].find(l=>l.includes(shadow.activeElement));
 choose((list?list.indexOf(shadow.activeElement):current)+(e.key==='ArrowLeft'?1:-1));
 if(list)list[current].focus({preventScroll:true});
});
function swipe(el,fn){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true});
 el.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0], dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)&&fn(dx)!==false&&e.cancelable)e.preventDefault();
 },{passive:false});
}
swipe(stage,dx=>{if(wall)return false;choose(current+(dx>0?1:-1))});
function resistance(x){const hi=issues.length-1;return x<0?x*.23:x>hi?hi+(x-hi)*.23:x}
function sync(x){follow(resistance(x))}
gallery.addEventListener('dragstart',e=>e.preventDefault());
gallery.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('#caption'))return;
 if(rowGesture?.kind==='wheel')finishGesture(true);
 stopReel();
 const {pitch}=reelSize();if(!pitch)return;
 rowGesture={kind:'pointer',id:e.pointerId,sx:e.clientX,sy:e.clientY,base:reelPosition(),pitch,x:e.clientX,last:e.timeStamp,v:0,moved:false};
});
gallery.addEventListener('pointermove',e=>{
 const g=rowGesture;
 if(g?.kind!=='pointer'||g.id!==e.pointerId)return;
 const dx=e.clientX-g.sx,dy=e.clientY-g.sy;
 if(!g.moved){
  if(Math.abs(dy)>11&&Math.abs(dy)>Math.abs(dx)){rowGesture=null;return}
  if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(dy))return;
  g.moved=true;clearScene();gallery.setPointerCapture(e.pointerId);gallery.classList.add('is-grabbing');clearText();
 }
 const dt=Math.max(8,e.timeStamp-g.last);
 g.v=.51*g.v+.49*(e.clientX-g.x)/dt;g.x=e.clientX;g.last=e.timeStamp;
 g.at=g.base+dx/g.pitch;
 sync(g.at);
});
function finishGesture(commit,atTime=0){
 clearTimeout(wheelTimer);
 const g=rowGesture;rowGesture=null;if(!g)return;
 gallery.classList.remove('is-grabbing');
 if(g.kind==='pointer'&&g.moved){
  ignoreClickUntil=performance.now()+310;
  if(gallery.hasPointerCapture(g.id))gallery.releasePointerCapture(g.id);
 }
 if(!g.moved)return;
 const at=resistance(g.at??g.base);
 const drift=commit&&g.kind==='pointer'&&atTime-g.last<100?clamp(g.v*65/g.pitch,-.34,.34):0;
 const to=clamp(Math.round(at+drift),0,issues.length-1);
 if(to!==current)paintIssue(to);
 glide(at,to,300);
}
gallery.addEventListener('pointerup',e=>{if(rowGesture?.id===e.pointerId)finishGesture(true,e.timeStamp)});
gallery.addEventListener('pointercancel',e=>{if(rowGesture?.id===e.pointerId)finishGesture(false)});
gallery.addEventListener('lostpointercapture',e=>{if(e.target===gallery&&rowGesture?.id===e.pointerId)finishGesture(false)});
gallery.addEventListener('pointerleave',()=>{if(rowGesture?.kind==='pointer'&&!rowGesture.moved)rowGesture=null});
gallery.addEventListener('click',e=>{if(e.detail>0&&performance.now()<ignoreClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
gallery.addEventListener('wheel',e=>{
 if(rowGesture?.kind==='pointer'||e.ctrlKey)return;
 const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)*.75?e.deltaX:(e.shiftKey?e.deltaY:0);
 if(!d)return;e.preventDefault();
 if(!rowGesture){
  stopReel();clearScene();const {pitch}=reelSize();if(!pitch)return;
  rowGesture={kind:'wheel',at:reelPosition(),pitch,moved:true};
 }
 const g=rowGesture;
 const step=(e.deltaMode===1?d*16:e.deltaMode===2?d*g.pitch:d)/g.pitch;
 g.at=clamp(g.at-step,-1.2,issues.length+.2);sync(g.at);
 clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>finishGesture(true),115);
},{passive:false});
reduced.addEventListener('change',()=>{finishGesture(false);stopReel();clearScene();clearText();focusBy(current)});




function decorateShelf(){const labels={"sakhr-ax170":["صخر","AX-170"],"sakhr-windows":["صخر","ويندوز"],"resident-evil-3":["ريزدنت","إيفل ٣"],"dino-crisis-1":["داينو","كرايسيس"],"dino-crisis-2":["داينو ٢","كرايسيس"],"resident-evil-2":["ريزدنت","إيفل ٢"],"resident-evil-4-ps2":["ريزدنت","إيفل ٤"],"silent-hill-3":["سايلنت","هيل ٣"],"silent-hill-1":["سايلنت","هيل"],"final-fantasy-7-part2":["فاينل","فانتسي ٧"],"final-fantasy-8":["فاينل","فانتسي ٨"],"final-fantasy-9":["فاينل","فانتسي ٩"],"mortal-kombat-film":["مورتال","كومبات"],"tekken-final-fantasy-7":["تيكن","وفانتسي ٧"],"san-andreas":["سان","أندرياس"],"collection-3":["المنوّعة","عدد ٣"],"collection-5":["المنوّعة","عدد ٥"],"yakuza":["ياكوزا"],"resident-evil-issue5":["ريزدنت","عدد ٥"],"computer-games-10":["العالم","المفقود"],"computer-games-13":["نينجا","الظلال"],"computer-games-23":["داينو","مجلة ٢٣"],"computer-games-27":["جران","توريزمو ٢"],"computer-games-30":["بيرفكت","دارك"],"computer-games-45":["روبوكوب"],"computer-games-part-1":["جوراسيك","بارك"],"computer-games-2":["حركات","الساموراي"],"computer-games-16-dreamcast":["دريم","كاست"]};
const crops=[40,10,45,23,38,29,30,28,48,25,35,30,39,24,22,39,21,49,54];
const heights=[96,87,96,89,92,90,95,88,92,91,91,91,97,93,95,86,86,94,88];
const inks=['#354753','#253b48','#474035','#383845','#303946','#493640','#374139','#4a3c36','#2d414a','#393844','#343c49','#394651','#4c3936','#463b46','#354637','#493c30','#493c30','#343e4a','#483837'];
shadow.querySelectorAll('#books .spine').forEach((button,i)=>{
  const [title,,type,url,key,,,slot]=issues[i];
  button.dataset.folioType=type;
  button.style.setProperty('--folio-crop',(crops[slot]??38)+'%');button.style.setProperty('--folio-ink',(inks[slot]??'#354653'));button.style.setProperty('--folio-h',(heights[slot]??92)+'%');
  const face=document.createElement('span');face.className='folio-face';face.setAttribute('aria-hidden','true');
  const cut=document.createElement('span');cut.className='folio-cut';const img=document.createElement('img');img.alt='';img.decoding='async';img.loading='lazy';img.draggable=false;img.src=url;cut.append(img);
  const panel=document.createElement('span');panel.className='folio-panel';const label=document.createElement('b');label.className='folio-label';label.dir='rtl';for(const line of (labels[key]??[title.split(/ — | – /)[0]])){const l=document.createElement('em');l.className='folio-title-line';l.dir='auto';l.textContent=line;label.append(l)}panel.append(label);
  const foot=document.createElement('span');foot.className='folio-foot';foot.textContent=String(i+1).padStart(2,'0');
  face.append(cut,panel,foot);button.replaceChildren(face);
});
}
let rackGesture=null, blockRackClick=0, coverTick=0;
const keeper=$('keepIssue');
function positionKeep(){
 const box=book.getBoundingClientRect(), scope=shelf.getBoundingClientRect();
 if(box.height>0)keeper.style.setProperty('--keep-y',(box.bottom-scope.top+14)+'px');
}
new ResizeObserver(positionKeep).observe(book);
new ResizeObserver(positionKeep).observe(stage);
window.addEventListener('resize',positionKeep);
$('shelfMode').addEventListener('click',()=>requestAnimationFrame(positionKeep));
keeper.onclick=()=>host.dispatchEvent(new Event('shawq-save'));
const paintFavorite=on=>{
 keeper.setAttribute('aria-pressed',String(on));
 keeper.setAttribute('aria-label',on?'أزل العدد من المحفوظة':'احفظ العدد للقراءة');
 keeper.querySelector('span').textContent=on?'عدد محفوظ':'احفظ العدد';
};
function centerRack(i,behavior='instant'){
 const el=spines[i];if(!el||!rack.clientWidth)return;
 const a=rack.getBoundingClientRect(),b=el.getBoundingClientRect();
 rack.scrollTo({left:rack.scrollLeft+(b.left+b.width/2-a.left-a.width/2),behavior});
}
function nearestRack(){
 if(!spines.length)return current;
 const a=rack.getBoundingClientRect(),mid=a.left+a.width/2;
 let best=current,distance=Infinity;
 for(let i=0;i<spines.length;i++){const b=spines[i].getBoundingClientRect(),d=Math.abs(b.left+b.width/2-mid);if(d<distance){best=i;distance=d}}
 return best;
}
function trackRack(preferred){
 const i=preferred??nearestRack();if(i===current)return;
 paintIssue(i);focusBy(i);
 if(!reduced.matches&&!wall){
  if(coverTick)coverTick.cancel();
  coverTick=$('cover').animate([{opacity:.66},{opacity:1}],{duration:150,easing:'ease-out'});
 }
}
rack.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!issues.length)return;
 rackGesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:rack.scrollLeft,base:current,pitch:(spines[0]?.offsetWidth||40)+(parseFloat(getComputedStyle($('books')).columnGap)||6),moved:false};
});
rack.addEventListener('pointermove',e=>{
 const g=rackGesture;if(!g||g.id!==e.pointerId)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.moved){
  if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){rackGesture=null;return}
  if(Math.abs(dx)<7||Math.abs(dx)<=Math.abs(dy))return;
  g.moved=true;finishGesture(false);stopReel();clearScene();clearText();rack.classList.add('is-dragging');rack.setPointerCapture(e.pointerId);
 }
 if(e.cancelable)e.preventDefault();
 rack.scrollTo({left:g.start-dx,behavior:'instant'});
 trackRack(clamp(g.base+Math.round((g.start-rack.scrollLeft)/g.pitch),0,issues.length-1));
});
function rackEnd(e){
 const g=rackGesture;if(!g||g.id!==e.pointerId)return;
 rackGesture=null;if(!g.moved)return;
 rack.classList.remove('is-dragging');
 if(rack.hasPointerCapture(e.pointerId))rack.releasePointerCapture(e.pointerId);
 blockRackClick=performance.now()+340;
 if(!reduced.matches){const target=spines[current]?.getBoundingClientRect(),bounds=rack.getBoundingClientRect();if(target&&(target.right>bounds.right||target.left<bounds.left))centerRack(current,'smooth');}
}
rack.addEventListener('dragstart',e=>e.preventDefault());
for(const type of ['pointerup','pointercancel'])rack.addEventListener(type,rackEnd);
rack.addEventListener('lostpointercapture',e=>{if(e.target===rack)rackEnd(e)});
rack.addEventListener('pointerleave',()=>{if(rackGesture&&!rackGesture.moved)rackGesture=null});
rack.addEventListener('click',e=>{if(e.detail>0&&performance.now()<blockRackClick){e.preventDefault();e.stopImmediatePropagation()}},true);
rack.addEventListener('wheel',e=>{
 const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)*.75?e.deltaX:(e.shiftKey?e.deltaY:0);
 if(!d||e.ctrlKey||rackGesture?.moved)return;
 e.preventDefault();finishGesture(false);stopReel();clearScene();clearText();rack.scrollTo({left:rack.scrollLeft+d*(e.deltaMode===1?15:1),behavior:'instant'});trackRack();
},{passive:false});


const readerOpen=(()=>{'use strict';
const by=id=>shadow.getElementById(id), modal=shadow.querySelector('.reader-desk'), layout=modal.querySelector('.reader-layout'), view=by('reader-viewport'), spread=by('reader-book'), right=by('read-right'),left=by('read-left'), menu=by('reader-controls'), catalog=by('reader-catalog'), quit=by('read-close'), select=by('read-jump'), next=by('read-next'), prev=by('read-prev');
const say=value=>by('reader-message').textContent=value;
function setBookmark(){const keep=by('folio-bookmark'),on=(readState().bookmarks[issue.id]??[]).includes(page);keep.setAttribute('aria-pressed',String(on));keep.textContent=on?'الصفحة معلّمة':'علامة الصفحة'}
by('folio-bookmark').onclick=()=>{if(!inside)return;const id=issue.id, target=page;if(updateState(state=>{const prev=state.bookmarks[id]??[];state.bookmarks[id]=prev.includes(target)?prev.filter(p=>p!==target):[...prev,target]})){setBookmark();host.dispatchEvent(new Event('shawq-bookmark'));}else say('تعذر حفظ علامة الصفحة.');};
async function prep(list){
 const doc=imageDoc;if(!doc)return;
 await Promise.all([...new Set(list)].filter(n=>n>0&&n<=count&&!pageLinks.has(n)).map(async n=>{
  const bytes=await doc.pageBytes(n);
  if(doc!==imageDoc||pageLinks.has(n))return;
  const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
  pageLinks.set(n,url);
 }));
}
function trim(){for(const [n,url] of pageLinks)if(Math.abs(n-page)>4){URL.revokeObjectURL(url);pageLinks.delete(n)}}
const compact=matchMedia('(max-width:740px),(max-aspect-ratio:1/1)'), quiet=matchMedia('(prefers-reduced-motion:reduce)'), artBox=()=>spread.querySelector('.reader-leaf--right');
let count=0, imageDoc=null, issue=null, inside=false, pageLinks=new Map(); const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const easing='cubic-bezier(.22,.72,.22,1)';
let index=2,page=2, zoom=1, busy=false, closing=false, source=null, focusReturn=null, cardAnim=null, foldAnim=null, lastFocus=null, serial=0, gesture=null, abortFold=null;
const extra=by('reader-extra'), toolsButton=by('reader-tools-toggle'), pdfButton=by('folio-download'), cueButton=by('reader-cue-toggle');
const downloads=new Set();
let cue=null,openedCue=false,allowCue=false,cueTicket=0;
function toolStatus(value){by('reader-tool-status').textContent=value}
function downloadStatus(value){const status=by('reader-download-status');status.hidden=!value;status.textContent=value}
function tools(on,restore=false){
 extra.hidden=!on;toolsButton.setAttribute('aria-expanded',String(on));
 if(restore)toolsButton.focus({preventScroll:true});
 else if(on)extra.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
toolsButton.onclick=()=>tools(extra.hidden,!extra.hidden);
modal.addEventListener('click',event=>{if(!extra.hidden&&!extra.contains(event.target)&&event.target!==toolsButton&&!toolsButton.contains(event.target))tools(false)});
function showCue(playing){cueButton.setAttribute('aria-pressed',String(playing));cueButton.textContent=playing?'إيقاف موسيقى القارئ':openedCue?'إعادة موسيقى القارئ':'تشغيل موسيقى القارئ'}
function stopCue(){
 cueTicket++;if(cue){cue.pause();cue.currentTime=0}
 showCue(false);
}
async function playCue(manual=false){
 if(!allowCue||!modal.open||document.hidden||window.CartoAudio?.enabled===false||(!manual&&openedCue)||cue&&!cue.paused)return;
 if(!cue){
  cue=new Audio('assets/sounds/magazine-open.m4a');cue.preload='none';cue.volume=.65;cue.loop=false;
  cue.addEventListener('ended',()=>showCue(false));
 }
 const token=++cueTicket;
 try{
  await cue.play();
  if(token!==cueTicket)return;
  if(!allowCue||!modal.open||document.hidden||window.CartoAudio?.enabled===false){stopCue();return}
  document.getElementById('magazineEntryAudio')?.pause();
  openedCue=true;showCue(true);
 }catch(e){if(token===cueTicket){showCue(false);if(manual)toolStatus('تعذر تشغيل الموسيقى. جرّب مرة أخرى.');}}
}
cueButton.onclick=()=>{
 if(window.CartoAudio?.enabled===false){toolStatus('صوت الموقع مغلق. فعّله من قائمة الموقع أولًا.');return}
 if(cue&&!cue.paused)stopCue();else{toolStatus('');playCue(true)}
};
document.addEventListener('carto:audio-gesture',()=>{if(modal.open)playCue()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCue()});
window.addEventListener('pagehide',stopCue);
document.addEventListener('click',ev=>{if(ev.composedPath().some(x=>x.matches?.('.arcade-sound'))&&window.CartoAudio?.enabled===false)stopCue()});
pdfButton.onclick=async()=>{
 if(!issue||downloads.has(issue.id))return;
 const full=issue;
 const status=value=>{if(modal.open&&issue?.id===full.id)downloadStatus(value)};
 downloads.add(full.id);pdfButton.disabled=true;status('جارٍ تجهيز نسخة PDF…');
 try{
  const {downloadIssue}=await import('./magazine-range.mjs?v=reader-fast-1');
  const blob=await downloadIssue(full,(loaded,total)=>status('جارٍ تنزيل PDF… '+Math.round(loaded/total*100)+'٪'));
  const address=URL.createObjectURL(blob), anchor=document.createElement('a');
  anchor.href=address;anchor.download=full.id+'.pdf';document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(address),90000);
  status('بدأ تنزيل نسخة PDF.');
 }catch{status('تعذر تنزيل الملف. تحقق من الاتصال وجرّب مرة أخرى.');}
 finally{downloads.delete(full.id);if(issue?.id===full.id)pdfButton.disabled=false}
};
by('reader-share').onclick=async()=>{
 if(!issue)return;
 const url=new URL(libraryReaderHref({id:issue.id,page}),location.href).href,title=issue.title;
 try{
  if(navigator.share){await navigator.share({title,url});return}
  await navigator.clipboard.writeText(url);toolStatus('نُسخ رابط الصفحة.');return;
 }catch(e){if(e.name==='AbortError')return;}
 const field=by('reader-share-url');by('reader-share-fallback').hidden=false;field.value=url;field.focus();field.select();toolStatus('انسخ رابط الصفحة من الحقل الظاهر.');
};

const arab=new Intl.NumberFormat('ar-SA');
const n=x=>arab.format(x);
function imageAt(node,p){
 if(p>0&&p<=count){const src=pageLinks.get(p);if(src){if(node.src!==src)node.src=src}else node.removeAttribute('src');node.alt=p===1?'غلاف المجلة':'صفحة '+n(p)+' من المجلة';}
 else{node.removeAttribute('src');node.alt='';}
}
const posPair=p=>compact.matches?p:p>1?p-(p%2):1;
function readSize(){
 if(!inside||!modal.open)return;
 const single=compact.matches;
 const ratio=.7067;
 const w=Math.max(126,Math.floor(Math.min((view.clientWidth-(single?22:92))/(single?1:2),(view.clientHeight-52)*ratio,520)));
 spread.classList.toggle('is-single',single);
 spread.style.setProperty('--bw',Math.round(w*zoom)+'px');
 spread.style.setProperty('--bh',Math.round(w*zoom/ratio)+'px');
 view.classList.toggle('is-zoomed',zoom>1);
}
function selectOptions(){
 const wide=!compact.matches;
 select.replaceChildren();
 for(let p=1;p<=count;p++){
  if(wide&&p>1&&p%2)continue;
  const item=document.createElement('option');
  item.value=String(p);
  item.textContent=p===1?'الغلاف':wide&&p<count?n(p)+'–'+n(p+1)+' / '+n(count):n(p)+' / '+n(count);
  select.append(item);
 }
}
function mark(){
 select.value=String(page);
 prev.disabled=(page===1);next.disabled=page>=count;
 spread.classList.toggle('is-first',page===1);
 spread.classList.toggle('is-last',page>=count);
 by('read-status').textContent=page===1?'غلاف المجلة':'صفحة '+n(page)+' من '+n(count);
 setBookmark();
}
function setImages(){
 imageAt(right,page);imageAt(left,page>1?page+1:0);mark();
}
function setZoom(value){
 if(!inside)return;
 zoom=clamp(value,1,2.25);
 by('read-zoom').textContent=Math.round(zoom*100)+'%';
 by('read-zoom-in').disabled=zoom>=2.25;by('read-zoom-out').disabled=zoom<=1;
 readSize();
 if(zoom===1) view.scrollTo({top:0,left:0});
}
function r(el){return el?.getBoundingClientRect()}
function wait(anim){return anim.finished.catch(()=>{})}
function cancelFold(){
 if(abortFold){abortFold();abortFold=null}
 if(foldAnim){foldAnim.cancel();foldAnim=null}
 spread.querySelectorAll('.reader-fold').forEach(n=>n.remove());
 busy=false;
}
function leafFace(url){
 const fig=document.createElement('figure'),img=document.createElement('img');
 img.alt='';img.draggable=false;if(url)img.src=url;
 fig.append(img,document.createElement('figcaption'));return fig;
}
async function turn(target){
 if(!inside||busy||closing)return;
 target=posPair(clamp(target,1,count));if(target===page)return;
 const old=page, forward=target>old,single=compact.matches;
 busy=true;
 const run=serial;
 say('جارٍ تحميل الصفحة…');
 try{await prep([old,old+1,target,target+1]);}catch{if(run===serial){busy=false;say('تعذر تحميل الصفحة. أعد المحاولة أو نزّل نسخة PDF.')}return;}
 if(run!==serial||!modal.open||closing)return;
 say('');
 if(quiet.matches){page=target;setImages();busy=false;trim();return}
 let renewed=false;
 abortFold=()=>{renewed=true};
 const sheet=document.createElement('div');sheet.className='reader-fold'+(forward?'':' reader-fold--back');sheet.setAttribute('aria-hidden','true');
 const from=single?old:forward?(old===1?old:Math.min(old+1,count)):old;
 const to=single||target===1?target:forward?target:Math.min(target+1,count);
 sheet.append(leafFace(pageLinks.get(from)),leafFace(pageLinks.get(to)));
 if(!single&&old===1&&forward){sheet.style.left='0';sheet.style.transformOrigin='right center'}
 if(!single&&target===1&&!forward)sheet.style.transformOrigin='left center';
 await Promise.all(Array.from(sheet.querySelectorAll('img'),i=>i.decode().catch(()=>{})));
 if(renewed||run!==serial||!modal.open||closing){if(!renewed)busy=false;return;}
 spread.append(sheet);
 if(single)imageAt(right,target);
 else if(forward){if(old===1)imageAt(right,target); imageAt(left,target+1);spread.classList.remove('is-first','is-last')}
 else{imageAt(right,target);spread.classList.remove('is-first','is-last')}
 const sign=forward?1:-1;
 foldAnim=sheet.animate([{transform:'rotateY(0deg) translateZ(1px)'},{offset:.5,transform:'rotateY('+sign*86+'deg) translateZ(4px)'},{transform:'rotateY('+sign*179+'deg) translateZ(1px)'}],{duration:510,easing,fill:'forwards'});
 await wait(foldAnim);
 if(renewed||run!==serial||!modal.open||closing)return;
 sheet.remove();foldAnim=null;abortFold=null;page=target;setImages();busy=false;trim();
}
function step(dir){
 if(compact.matches)return turn(page+dir);
 const to=page===1&&dir>0?2:page===2&&dir<0?1:page+2*dir;
 return turn(to);
}
function sourceFor(el,i){
 if(el?.classList.contains('spine'))return el.querySelector('.folio-cut')||el;
 if(el?.classList.contains('card'))return el;
 if(wall)return cards[i];
 return by('book');
}
function fly(from,to,url,duration,dismiss=false){
 if(!from?.width||!to?.width)return null;
 const leaf=document.createElement('img');leaf.className='reader-flight';leaf.alt='';leaf.src=url;
 Object.assign(leaf.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});
 modal.append(leaf);const dx=from.left-to.left,dy=from.top-to.top,sx=from.width/to.width,sy=from.height/to.height;
 const a=leaf.animate([
  {transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')',opacity:1},
  {offset:.83,transform:'translate(0,0) scale(1,1)',opacity:1},
  {transform:'translate(0,0) scale(1,1)',opacity:dismiss?.9:1}
 ],{duration,easing,fill:'both'});
 return {a,leaf};
}
async function open(el,i,explicitPage=null){
 if(modal.open)return;
 const run=++serial;index=i;closing=false;focusReturn=el;lastFocus=el;
 source=sourceFor(el,i);
 const from=r(source);
 issue=issues[i][8];count=issue.pages;inside=false;
 const {title,cover:url}=issue;
 const openPage=openingPage(readState(),issue.id,count,explicitPage);
 page=openPage;tools(false);toolStatus('');downloadStatus('');
 by('reader-share-fallback').hidden=true;
 by('folio-download').disabled=downloads.has(issue.id);
 by('read-zoom-in').disabled=by('read-zoom-out').disabled=by('folio-bookmark').disabled=true;
 by('reader-kicker').textContent='مكتبة المجلات العربية';
 by('read-title').textContent=title;
 by('full').textContent=title;by('meta').textContent=n(count)+' صفحة';by('front').src=url;by('front').alt='غلاف '+title;
 spread.hidden=true;catalog.hidden=false;menu.hidden=true;say('');
 modal.classList.remove('is-lit','is-ready');
 modal.showModal();openedCue=false;allowCue=true;playCue();
 const coverCard=by('front');
 if(!quiet.matches){
  cardAnim=fly(from,r(coverCard),url,420);
  if(cardAnim){requestAnimationFrame(()=>{if(run===serial)modal.classList.add('is-lit')});await wait(cardAnim.a);}
 }
 if(run!==serial||!modal.open||closing)return;
 modal.classList.add('is-lit','is-ready');quit.focus({preventScroll:true});
 if(cardAnim){cardAnim.leaf.remove();cardAnim=null}
 say('جارٍ فتح العدد…');
 let loaded;
 try{loaded=await openImageDocument(issue);}catch{if(serial===run){say('تعذر فتح الصفحات. أعد المحاولة أو نزّل نسخة PDF من الزر بالأعلى.')}return;}
 if(serial!==run||closing||!modal.open){await loaded.destroy();return}
 imageDoc=loaded;page=posPair(openPage);inside=true;
 try{await prep([page,page+1,2]);}catch{if(serial===run){inside=false;say('تعذر تحميل الصفحات. يمكنك تنزيل نسخة PDF.')}return;}
 if(serial!==run||closing||!modal.open)return;
 say('');spread.hidden=false;catalog.hidden=true;menu.hidden=false;
 by('folio-bookmark').disabled=false;selectOptions();setImages();setZoom(1);trim();
 const isReader=true;
 const anchor=compact.matches?artBox():left.parentElement;
 const to=r(anchor);
 if(!quiet.matches&&explicitPage===null&&openPage===1&&count>1){
  page=2;setImages();
  const hinge=document.createElement('div');hinge.className='reader-cover-hinge';hinge.setAttribute('aria-hidden','true');
  Object.assign(hinge.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});
  hinge.append(leafFace(url),leafFace(pageLinks.get(2)));modal.append(hinge);
  if(compact.matches)hinge.classList.add('is-single-hinge');
  const deg=compact.matches?108:179.85;
  const a=hinge.animate([{transform:'perspective(1750px) rotateY(0deg)'},{transform:'perspective(1750px) rotateY('+deg+'deg)'}],{duration:455,easing,fill:'both'});
  cardAnim={a,leaf:hinge};await wait(a);hinge.remove();if(serial===run)cardAnim=null;
 }
}
async function close(){
 if(!modal.open||closing)return;
 closing=true;++serial;cancelFold();allowCue=false;stopCue();tools(false);
 if(cardAnim){cardAnim.a.cancel();cardAnim.leaf.remove();cardAnim=null}
 const from=r(inside?(compact.matches?artBox():left.parentElement):by('front'));
 const to=r(source);
 const flyBack=!quiet.matches&&modal.classList.contains('is-ready')&&zoom===1&&from?.height&&to?.height;
 modal.classList.remove('is-ready','is-lit');
 if(flyBack){
  cardAnim=fly(from,to,issues[index][3],410,true);
  if(cardAnim)await wait(cardAnim.a);
 }
 if(cardAnim){cardAnim.leaf.remove();cardAnim=null}
 modal.close();closing=false;inside=false;const doc=imageDoc;imageDoc=null;doc?.destroy();for(const url of pageLinks.values())URL.revokeObjectURL(url);pageLinks.clear();host.dispatchEvent(new Event('shawq-reader-close'));
}
modal.addEventListener('cancel',e=>{e.preventDefault();if(!extra.hidden){tools(false,true);return}close()});
modal.addEventListener('close',()=>{if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})});
quit.onclick=close;
prev.onclick=()=>step(-1);next.onclick=()=>step(1);
select.onchange=()=>{if(busy)select.value=String(page);else turn(Number(select.value))};
by('read-zoom-in').onclick=()=>setZoom(zoom+.25);
by('read-zoom-out').onclick=()=>setZoom(zoom-.25);
modal.addEventListener('keydown',e=>{
 if(!inside||!extra.hidden||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target===select||e.target.matches('input,textarea'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?1:-1)}
});
view.addEventListener('pointerdown',e=>{
 if(inside&&zoom===1&&e.pointerType==='touch'&&e.isPrimary)gesture={x:e.clientX,y:e.clientY,id:e.pointerId};
});
view.addEventListener('pointercancel',()=>gesture=null);
view.addEventListener('pointerup',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx>0?1:-1);
});
compact.addEventListener('change',async()=>{if(!modal.open||!inside)return;cancelFold();page=posPair(page);try{await prep([page,page+1]);if(!modal.open||!inside)return;selectOptions();setImages();setZoom(1)}catch{say('تعذر تحميل الصفحة. أعد المحاولة أو نزّل نسخة PDF.')}});
new ResizeObserver(()=>readSize()).observe(view);
return open;
})();

function setIssues(items){
 const last=issues[current]?.[4]??'resident-evil-3';
 finishGesture(false);stopReel();clearScene();clearText();
 issues.splice(0,issues.length,...items.map((x,i)=>[x.title,x.pages,x.category,x.cover,x.id,x.sourceFilename,true,slots.get(x.id)??i,x]));
 cards.length=spines.length=memo.length=0;$('books').replaceChildren();reel.replaceChildren();
 $('issue-total').textContent=issues.length;$('index-total').textContent=issues.length?'01—'+String(issues.length).padStart(2,'0'):'00';
 $('empty-rack').hidden=!!issues.length;$('stage').hidden=!issues.length;rack.hidden=!issues.length;
 $('galleryMode').disabled=$('shelfMode').disabled=!issues.length;
 if(!issues.length){host.dispatchEvent(new Event('shawq-selection'));return}
 buildShelf();decorateShelf();current=Math.max(0,issues.findIndex(x=>x[4]===last));paintIssue(current);focusBy(current);requestAnimationFrame(()=>{centerRack(current);positionKeep()});
}
return {setIssues,paintFavorite,current:()=>issues[current]?.[4]??null,openIssue:(id,page)=>{const i=issues.findIndex(x=>x[4]===id);if(i<0)return false;if(i!==current){paintIssue(i,true);focusBy(i)}readerOpen($('preview'),i,page);return true;}};
}
