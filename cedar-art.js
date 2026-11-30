// Cedar Ridge V77 — compressed, authored 3D assets. CC0 tevy.dev, pinned versions.
// No new collision volumes: visual meshes replace existing silhouettes only.
const base='https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/';
const model=(slug,lod)=>'https://tevy.dev/models/'+slug+'/v1/lod'+lod+'.glb';
const plans=[
 {key:'van',slug:'delivery-van',lod:1,budget:18000},
 {key:'trees',slug:'norway-spruce',lod:2,budget:160000},
 {key:'mountains',slug:'mountain-backdrop',lod:0,budget:6000},
 {key:'cars',slug:'classic-coupe',lod:1,budget:35000},
 {key:'shrubs',slug:'juniper-shrub',lod:2,budget:65000},
 {key:'rocks',slug:'mossy-rocks',lod:1,budget:30000}
];
async function get(url){
 let cache;try{cache=await globalThis.caches?.open('conter-v77-models');let r=await cache?.match(url);if(r)return r.arrayBuffer()}catch{}
 let r=await fetch(url,{signal:AbortSignal.timeout?.(25000)});if(!r.ok)throw Error('HTTP '+r.status);
 let b=await r.arrayBuffer();if(b.byteLength>12*1024*1024)throw Error('Asset exceeds download budget');
 try{await cache?.put(url,new Response(b,{headers:{'Content-Type':'model/gltf-binary'}}))}catch{}return b
}
function place(T,scene,root,slots,plan){
 root.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(root),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
 if(![size.x,size.y,size.z].every(n=>Number.isFinite(n)&&n>.001))throw Error('Invalid asset bounds');
 let meshes=[],tris=0;root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh){meshes.push(o);tris+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3}});
 if(!tris||!meshes.length)throw Error('No geometry');
 let selected=slots.slice(0,Math.floor(plan.budget/tris));if(!selected.length)throw Error('Triangle budget exceeded');
 const adj=new T.Matrix4().makeTranslation(-center.x,-box.min.y,-center.z),trans=new T.Matrix4(),rot=new T.Matrix4(),scale=new T.Matrix4(),matrix=new T.Matrix4(),out=[];
 for(const src of meshes){
  const inst=new T.InstancedMesh(src.geometry,src.material,selected.length);
  for(let i=0;i<selected.length;i++){
   const q=selected[i],a=q.angle??i*2.399963;
   const turn=Math.abs(Math.sin(a))>.9&&q.fit;
   let sx=(turn?q.d:q.w)/size.x,sy=q.h/size.y,sz=(turn?q.w:q.d)/size.z;
   if(!q.fit){sx=sz=sy;}
   matrix.copy(trans.makeTranslation(q.x,q.y,q.z)).multiply(rot.makeRotationY(a)).multiply(scale.makeScale(sx,sy,sz)).multiply(adj).multiply(src.matrixWorld);
   inst.setMatrixAt(i,matrix);
  }
  inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=plan.key!=='mountains';inst.receiveShadow=plan.key!=='mountains';out.push(inst);
 }
 for(const o of out)scene.add(o);
 for(const q of selected)if(q.o)q.o.visible=false;
 return {placed:selected.length,triangles:Math.round(tris*selected.length)}
}
export async function loadCedarArt(T,renderer,scene){
 const slots=scene.userData.cedarArtSlots;if(!slots)return;
 const report={loaded:0,total:plans.length,finished:0,details:{}};window.cedarArtReport=report;
 const status=()=>{const el=document.getElementById('cedarArtStatus');if(el)el.textContent='HD models '+report.loaded+'/'+report.total+(report.finished===report.total?(report.loaded===report.total?' · ready':' · fallback active'):' · loading')};
 status();let ktx,loader;
 try{
  const [{GLTFLoader},{KTX2Loader},{MeshoptDecoder}]=await Promise.all([import(base+'loaders/GLTFLoader.js'),import(base+'loaders/KTX2Loader.js'),import(base+'libs/meshopt_decoder.module.js')]);
  ktx=new KTX2Loader().setTranscoderPath(base+'libs/basis/').detectSupport(renderer).setWorkerLimit(2);
  loader=new GLTFLoader().setKTX2Loader(ktx).setMeshoptDecoder(MeshoptDecoder);
 }catch(e){report.finished=plans.length;report.details.loader=String(e);status();return;}
 for(const plan of plans){
  try{const list=slots[plan.key]||[];if(!list.length)throw Error('No placement slots');const url=model(plan.slug,plan.lod),buf=await get(url);const gltf=await loader.parseAsync(buf,url.slice(0,url.lastIndexOf('/')+1));const result=place(T,scene,gltf.scene,list,plan);report.loaded++;report.details[plan.key]=result;renderer.shadowMap.needsUpdate=true;}
  catch(e){report.details[plan.key]={fallback:String(e.message||e)};console.warn('Cedar HD fallback',plan.key,e)}
  finally{report.finished++;status();}
 }
 ktx.dispose();
}
