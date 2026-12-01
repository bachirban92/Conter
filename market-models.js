// V90.1 — same-origin glTF/GLB assets, cached per file; collision stays authored by the map.
import {GLTFLoader} from './vendor/GLTFLoader.js';
const root=new URL('./assets/market/models/',import.meta.url);
const valid=/^[a-z0-9-]+\.(gltf|glb)$/;
export async function loadMarketModels(T,scene,onStatus=()=>{}){
 const slots=scene.userData.marketModelSlots||[],loader=new GLTFLoader(),cache=new Map(),report={total:slots.length,ready:0,errors:[],assets:{}};
 function get(file){if(!valid.test(file))throw Error('Invalid model filename');if(!cache.has(file))cache.set(file,loader.loadAsync(new URL(file,root).href));return cache.get(file);}
 await Promise.all(slots.map(async slot=>{
  try{
   const loaded=await get(slot.file),group=loaded.scene.clone(true);
   group.position.set(...slot.position);group.rotation.y=slot.rotation||0;if(slot.scale)group.scale.set(...slot.scale);
   group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
   scene.add(group);for(const o of slot.fallback||[])o.visible=false;report.ready++;report.assets[slot.file]=(report.assets[slot.file]||0)+1;
  }catch(e){report.errors.push(slot.file+': '+String(e.message||e));}
 }));
 scene.userData.marketModelReport=report;onStatus(report);return report;
}
