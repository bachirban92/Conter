// Native orientation when permitted; responsive gameplay otherwise.
export const modes=['auto','portrait','landscape'];
export function validOrientation(mode){return modes.includes(mode)?mode:'auto';}
export function screenLayout(width,height){return width>height?'landscape':'portrait';}
export function rotationMessage(mode,layout,mobile){return mobile&&mode!=='auto'&&mode!==layout?'Rotate your device to '+mode+'. If needed, turn off your phone’s rotation lock.':'';}
export function initOrientation({releaseInput=()=>{}}={}){
 const stage=document.getElementById('stage'),group=document.getElementById('orientationOptions'),hint=document.getElementById('orientationHint');
 if(!stage||!group||!hint)return;
 const buttons=[...group.querySelectorAll('[data-orientation]')],mobile=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
 let preferred='auto',previous='',request=0;
 try{preferred=validOrientation(localStorage.getItem('conter.orientation.v1'));}catch{}
 const native=screen.orientation;
 function render(){
  const layout=screenLayout(stage.clientWidth||innerWidth,stage.clientHeight||innerHeight);
  if(previous&&previous!==layout)releaseInput();
  previous=layout;stage.dataset.orientation=layout;stage.dataset.orientationPreference=preferred;
  for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn.dataset.orientation===preferred));
  const message=rotationMessage(preferred,layout,mobile);hint.textContent=message;hint.hidden=!message;
 }
 async function choose(mode){
  preferred=validOrientation(mode);const ticket=++request;releaseInput();
  try{localStorage.setItem('conter.orientation.v1',preferred);}catch{}render();
  if(preferred==='auto'){try{native?.unlock?.();}catch{}return;}
  if(!mobile||typeof native?.lock!=='function')return;
  const wanted=preferred;
  try{
   if(previous!==wanted&&!document.fullscreenElement&&document.fullscreenEnabled&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   if(ticket!==request)return;
   await native.lock(wanted);
   if(ticket!==request&&preferred==='auto')native.unlock?.();
  }catch{}finally{render();}
 }
 for(const btn of buttons)btn.addEventListener('click',()=>{void choose(btn.dataset.orientation);});
 window.addEventListener('resize',render,{passive:true});window.addEventListener('orientationchange',render,{passive:true});
 native?.addEventListener?.('change',render);document.addEventListener('fullscreenchange',render);
 window.visualViewport?.addEventListener('resize',render,{passive:true});
 if(typeof ResizeObserver==='function')new ResizeObserver(render).observe(stage);
 render();
}
