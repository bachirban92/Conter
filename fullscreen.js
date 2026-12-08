// Fullscreen API where available, standalone web app guidance elsewhere.
export function fullscreenAction(active,standalone,enabled){return standalone?'standalone':active?'exit':enabled?'enter':'help';}
export function initFullscreen({releaseInput=()=>{}}={}){
 const button=document.getElementById('fullscreenToggle'),dialog=document.getElementById('fullscreenHelp');
 if(!button||!dialog)return;
 const root=document.documentElement;
 const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches&&!active();
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 const enter=root.requestFullscreen||root.webkitRequestFullscreen;
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 const enabled=()=>typeof enter==='function'&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??true);
 const applePhone=()=>/iPhone|iPod/.test(navigator.userAgent);
 function render(){const installed=standalone(),on=active();button.textContent=installed?'APP MODE':on?'EXIT FULL':'⛶ FULL SCREEN';button.setAttribute('aria-pressed',String(on||installed));button.title=installed?'Playing without Safari tabs':on?'Exit fullscreen':'Enter fullscreen';}
 function help(){releaseInput();if(dialog.showModal&&!dialog.open)dialog.showModal();else dialog.setAttribute('open','');}
 button.addEventListener('click',async()=>{
  releaseInput();
  const action=fullscreenAction(active(),standalone(),enabled());
  if(action==='standalone'){render();return;}
  if(action==='help'){help();return;}
  try{if(action==='exit'){if(exit)await exit.call(document);}else await enter.call(root);}
  catch(e){help();}finally{render();}
 });
 document.getElementById('fullscreenHelpClose')?.addEventListener('click',()=>{if(dialog.close)dialog.close();else dialog.removeAttribute('open');});
 document.addEventListener('fullscreenchange',()=>{releaseInput();render();});
 document.addEventListener('webkitfullscreenchange',()=>{releaseInput();render();});
 matchMedia('(display-mode: standalone)').addEventListener?.('change',render);
 render();
}
