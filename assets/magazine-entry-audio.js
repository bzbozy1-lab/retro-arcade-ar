/* Optional opening cues for the magazine library and reader. */
(function(){
 'use strict';
 const readerCue=document.currentScript?.hasAttribute('data-reader-cue');
 const retry=readerCue?document.getElementById?.('readerSoundRetry'):null;
 let ready=!readerCue,insideReader=false;
 let clip=null,played=false,pending=false,attempt=0;
 const enabled=()=>window.CartoAudio?.enabled===true;
 const isToggle=event=>event.target.closest?.('.arcade-sound')||event.composedPath?.().some(node=>node.matches?.('.arcade-sound'));
 function stop(){if(retry)retry.hidden=true;attempt++;pending=false;if(clip){clip.pause();clip.currentTime=0;}}
 async function play(){
  if(!ready||insideReader||played||pending||!enabled()||document.hidden)return;
  if(!clip){clip=new Audio(readerCue?'assets/sounds/magazine-open.m4a':'assets/sounds/quick/magazine-entry.m4a');clip.preload='auto';clip.volume=.65;clip.loop=false;clip.id=readerCue?'magazineOpenAudio':'magazineEntryAudio';clip.hidden=true;document.body.appendChild(clip);}
  const ticket=++attempt;pending=true;
  try{await clip.play();if(ticket!==attempt)return;if(insideReader||!enabled()||document.hidden){clip.pause();return;}played=true;if(retry)retry.hidden=true;}
  catch(error){if(ticket===attempt&&retry&&enabled()&&!document.hidden&&error.name==='NotAllowedError')retry.hidden=false;}
  finally{if(ticket===attempt)pending=false;}
 }
 retry?.addEventListener('click',play);
 document.addEventListener('click',event=>{if(isToggle(event)){if(enabled())play();else stop();}});
 document.addEventListener('carto:audio-gesture',play);
 if(!readerCue){
  document.addEventListener('carto:magazine-reader-enter',()=>{insideReader=true;stop();});
  document.addEventListener('carto:magazine-library-return',()=>{
   if(!insideReader)return;
   insideReader=false;stop();played=false;play();
  });
 }

 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 window.addEventListener('pagehide',stop);
 // The shared audio controller loads before this deferred, page-scoped script.
 if(readerCue)document.addEventListener('carto:magazine-open',()=>{ready=true;play();},{once:true});
 else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',play,{once:true});else play();
})();
