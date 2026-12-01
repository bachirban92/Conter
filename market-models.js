// V90.2 — locally hosted professional assets with per-slot fallback.
import {GLTFLoader} from './vendor/GLTFLoader.js';
const root=new URL('./assets/market/models/',import.meta.url);
const valid=/^[a-z0-9-]+\.(gltf|glb)$/;
export function fitMarketModel(T,group,fit){
 if(!fit)return;
 const bounds=new T.Box3().setFromObject(group),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
 if(![size.x,size.y,size.z].every(n=>Number.isFinite(n)&&n>0))throw Error('Invalid model bounds');
 const s=Math.min(fit[0]/size.x,fit[1]/size.y,fit[2]/size.z);
 group.scale.multiplyScalar(s);group.position.set(-center.x*s,-bounds.min.y*s,-center.z*s);
}
export async function loadMarketModels(T,scene,onStatus=()=>{}){
 const slots=scene.userData.marketModelSlots||[],loader=new GLTFLoader(),cache=new Map(),report={total:slots.length,ready:0,professional:0,professionalSlots:slots.filter(s=>s.external).length,errors:[],assets:{},bundle:'checking'};
 let manifest=null;
 try{const r=await fetch(new URL('external/manifest.json',root),{cache:'no-cache',signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('HTTP '+r.status);const m=await r.json();if(m.version!==1||!m.complete)throw Error('Incomplete bundle');manifest=m;report.bundle='verified manifest';}catch(e){report.bundle='pending / unavailable';}
 function get(file){if(!cache.has(file))cache.set(file,loader.loadAsync(new URL(file,root).href));return cache.get(file);}
 await Promise.all(slots.map(async slot=>{
  let model=null,professional=false,file=slot.file;
  if(slot.external){
   const selected=manifest?.assets?.[slot.external]?slot.external:slot.alternateExternal||slot.external;
   const entry=manifest?.assets?.[selected],expected='external/'+selected+'/model.gltf';
   if(entry?.path===expected&&entry.license==='CC0'){
    try{model=(await get(expected)).scene.clone(true);fitMarketModel(T,model,selected===slot.external?slot.fit:[.26,.25,.26]);professional=true;file=expected;}catch(e){model=null;report.errors.push(slot.external+': '+String(e.message||e));}
   }
  }
  try{
   if(!model&&slot.file){if(!valid.test(slot.file))throw Error('Invalid model filename');model=(await get(slot.file)).scene.clone(true);if(slot.scale)model.scale.set(...slot.scale);}
   if(!model)return; // native procedural fallback remains visible
   const anchor=new T.Group();anchor.position.set(...slot.position);anchor.rotation.y=slot.rotation||0;anchor.add(model);
   model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
   scene.add(anchor);for(const o of slot.fallback||[])o.visible=false;report.ready++;if(professional)report.professional++;report.assets[file]=(report.assets[file]||0)+1;
  }catch(e){report.errors.push(String(slot.file)+': '+String(e.message||e));}
 }));
 scene.userData.marketModelReport=report;onStatus(report);return report;
}
