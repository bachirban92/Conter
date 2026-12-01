// V79 photo scenery preview. Poly Haven CC0 panoramas; fictional estate, not a geographic reproduction.
const assets={
 day:{id:'pizzo_pernice',author:'Andreas Mischok',source:'https://polyhaven.com/a/pizzo_pernice'},
 morning:{id:'alps_field',author:'Andreas Mischok',source:'https://polyhaven.com/a/alps_field'},
 sunset:{id:'fouriesburg_mountain_lookout_2',author:'Dimitrios Savva / Jarod Guest',source:'https://polyhaven.com/a/fouriesburg_mountain_lookout_2'}
};
const loaderURL='https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/RGBELoader.js';
const cacheName='conter-v79-panorama';
const entries=new Map();
const maxBytes=12*1024*1024;
function status(message){const el=document.getElementById('cedarPhotoStatus');if(el)el.textContent=message;}
function hdrValid(buf){if(buf.byteLength<100||buf.byteLength>maxBytes)return false;const h=new TextDecoder().decode(buf.slice(0,100));return /^#\?(RADIANCE|RGBE)/.test(h);}
async function fetchHDR(url){
 let cache;try{cache=await globalThis.caches?.open(cacheName);const r=await cache?.match(url);if(r){const b=await r.arrayBuffer();if(hdrValid(b))return {b,cache:true};await cache.delete(url);}}catch{}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try{const r=await fetch(url,{mode:'cors',signal:controller.signal});if(!r.ok)throw Error('HTTP '+r.status);if(Number(r.headers.get('content-length')||0)>maxBytes)throw Error('Panorama over byte limit');
 const b=await r.arrayBuffer();if(!hdrValid(b))throw Error('Invalid or oversized HDR panorama');return {b,cache:false,save:async()=>{try{await cache?.put(url,new Response(b))}catch{}}};}finally{clearTimeout(timer)}
}
async function loadPhoto(T,asset){
 if(entries.has(asset.id))return entries.get(asset.id);
 const promise=(async()=>{const {RGBELoader}=await import(loaderURL);let last;
 for(const size of ['2k','1k']){const url='https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/'+size+'/'+asset.id+'_'+size+'.hdr';
 try{const result=await fetchHDR(url),object=URL.createObjectURL(new Blob([result.b],{type:'application/octet-stream'}));let tex;try{tex=await new RGBELoader().setDataType(T.HalfFloatType).loadAsync(object)}finally{URL.revokeObjectURL(object)}
 const w=tex.image.width,h=tex.image.height;if(w!==2*h||w<512||w>4096){tex.dispose();throw Error('Invalid equirectangular dimensions '+w+'×'+h)}
 tex.mapping=T.EquirectangularReflectionMapping;tex.name='V79 '+asset.id;await result.save?.();return {tex,w,h,bytes:result.b.byteLength,cached:result.cache,url,source:asset.source};}catch(e){last=e}}
 throw last||Error('No panorama available');})();
 entries.set(asset.id,promise);try{return await promise}catch(e){entries.delete(asset.id);throw e}
}
// Prevent stale asynchronous mode changes from replacing the latest sky.
export function createPhotoScenery(T,scene,applyEnvironment){
 let serial=0;const fallback=scene.userData.cedarPhotoFallback||scene.userData.cedarArtSlots?.mountains?.[0]?.o;
 const report={state:'idle',mode:null,detail:null};window.cedarPhotoReport=report;
 function restore(){if(fallback)fallback.visible=true;scene.backgroundRotation.set(0,0,0);scene.environmentRotation.set(0,0,0);}
 return {async apply(mode){
  const token=++serial;report.mode=mode;report.state='loading';report.detail=null;restore();
  const asset=assets[mode];if(!asset){report.state='procedural-night';status('Night · local sky (photo unavailable)');return false;}
  status('Photo scenery loading · '+mode);
  try{const data=await loadPhoto(T,asset);if(token!==serial)return false;
   scene.background=data.tex;scene.backgroundIntensity=1.0;scene.backgroundBlurriness=0;
   applyEnvironment(data.tex);if(fallback)fallback.visible=false;
   report.state='photo';report.detail={source:data.source,dimensions:[data.w,data.h],bytes:data.bytes,cached:data.cached};status('PHOTO '+data.w+'×'+data.h+' · '+(data.cached?'cached':'loaded'));return true;
  }catch(e){if(token!==serial)return false;report.state='fallback';report.detail=String(e.message||e);status('PHOTO FAILED · '+report.detail.slice(0,70));console.warn('V79 panorama fallback',e);return false;}
 }};
}
