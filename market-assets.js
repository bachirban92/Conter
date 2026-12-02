// Same-origin only: a published manifest is not a success until bytes and image decode pass.
const root=new URL('./',import.meta.url),cacheName='conter-market-v1';
const required=['stone','road','pavers','roof','wood'],maps=['diff','nor_gl','rough'];
export async function verifyBytes(entry,read,hash){
 if(!entry||!/^assets\/market\/bundle\/[a-z_]+-(diff|nor_gl|rough)\.jpg$/.test(entry.path)||!Number.isInteger(entry.bytes)||entry.bytes<1||entry.bytes>4194304||! /^[a-f0-9]{64}$/.test(entry.sha256))throw Error('Invalid manifest entry');
 const bytes=await read(entry);if(bytes.byteLength!==entry.bytes)throw Error('Size mismatch: '+entry.path);if(await hash(bytes)!==entry.sha256)throw Error('Checksum mismatch: '+entry.path);return bytes;
}
const sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),n=>n.toString(16).padStart(2,'0')).join('');
async function localBytes(entry){let cache;try{cache=await caches.open(cacheName)}catch{}const url=new URL(entry.path,root);url.searchParams.set('sha',entry.sha256);
 const check=read=>verifyBytes(entry,read,sha);let cached=await cache?.match(url.href);
 if(cached){try{return {bytes:await check(()=>cached.arrayBuffer()),cached:true}}catch{await cache.delete(url.href)}}
 const bytes=await check(async()=>{const r=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);return r.arrayBuffer()});
 try{await cache?.put(url.href,new Response(bytes,{headers:{'Content-Type':'image/jpeg'}}))}catch{}return {bytes,cached:false};
}
export async function loadMarketAssets(T,onStatus=()=>{}){
 const report={state:'checking',ready:0,total:required.length,materials:{},errors:[]};onStatus(report);
 let manifest;try{const r=await fetch(new URL('assets/market/manifest.json',root),{cache:'no-cache'});if(!r.ok)throw Error('Manifest HTTP '+r.status);manifest=await r.json();if(manifest.version!==1||!manifest.complete)throw Error('Verified photographic bundle not published');}catch(e){report.state='pending';report.errors.push(String(e.message||e));onStatus(report);return report}
 for(const key of required){const textures={};let cached=0;try{
  const entry=manifest.materials[key];if(!entry)throw Error('Missing material '+key);
  for(const map of maps){const e=entry.maps[map],data=await localBytes(e),url=URL.createObjectURL(new Blob([data.bytes],{type:'image/jpeg'}));let tex;
   try{tex=await new T.TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
   if(tex.image.width!==e.width||tex.image.height!==e.height){tex.dispose();throw Error('Image dimensions mismatch')}
   tex.colorSpace=map==='diff'?T.SRGBColorSpace:T.NoColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;textures[map]=tex;cached+=Number(data.cached);
  }
  report.materials[key]={textures,meters:entry.meters,cached};report.ready++;
 }catch(e){for(const t of Object.values(textures))t.dispose();report.errors.push(key+': '+String(e.message||e));}onStatus(report);}
 report.state=report.ready===report.total?'verified':'incomplete';onStatus(report);return report;
}

// V82.2 — apply verified photographs to actual map surfaces. UVs are in metres.
// Texture objects are shared across the related materials; no extra per-building downloads.
const tuning={stone:{meters:2,normal:.54,tint:0xffffff},road:{meters:8,normal:.40,tint:0xe0e0e0},pavers:{meters:1.8,normal:.72,tint:0xffffff},roof:{meters:2,normal:.85,tint:0xffffff},wood:{meters:2,normal:.60,tint:0xffffff}};
// Normalize dark stone albedo towards warm local limestone, retaining the photographic grain.
function calibratedStone(T,source,scene){
 try{
  const canvas=document.createElement('canvas');canvas.width=source.image.width;canvas.height=source.image.height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(source.image,0,0);
  const image=ctx.getImageData(0,0,canvas.width,canvas.height),data=image.data;
  let total=0,count=0;
  for(let i=0;i<data.length;i+=64){total+=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];count++;}
  const mean=total/count,gain=Math.max(.92,Math.min(1.85,178/Math.max(1,mean)));
  for(let i=0;i<data.length;i+=4){
   const lum=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
   const target=Math.max(55,Math.min(237,178+(lum*gain-178)*.77));
   data[i]=Math.min(255,target*1.055+(data[i]-lum)*.18);data[i+1]=Math.min(255,target*.995+(data[i+1]-lum)*.18);data[i+2]=Math.min(255,target*.90+(data[i+2]-lum)*.18);
  }
  ctx.putImageData(image,0,0);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;
  scene.userData.marketStoneCalibration={sourceMean:Math.round(mean),gain:+gain.toFixed(2),derived:true};return tex;
 }catch(e){scene.userData.marketStoneCalibration={derived:false,error:String(e.message||e)};return source;}
}
function stoneGrain(T,source){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d',{willReadFrequently:true});
 const iw=source.image.width,ih=source.image.height,span=Math.min(iw,ih)*.13;
 ctx.drawImage(source.image,iw*.39,ih*.39,span,span,0,0,128,128);
 const raw=ctx.getImageData(0,0,128,128).data,n=256,bytes=new Uint8Array(n*n*4);
 const read=(x,y)=>{x=Math.max(0,Math.min(127,x));y=Math.max(0,Math.min(127,y));const i=(y*128+x)*4;return raw[i]*.2126+raw[i+1]*.7152+raw[i+2]*.0722;};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x<128?x:255-x,v=y<128?y:255-y,base=read(u,v),avg=(read(u-4,v)+read(u+4,v)+read(u,v-4)+read(u,v+4)+read(u-3,v-3)+read(u+3,v+3))/6;
  const k=(y*n+x)*4,l=Math.max(177,Math.min(255,233+(base-avg)*1.05));bytes[k]=l;bytes[k+1]=l;bytes[k+2]=Math.max(0,l-3);bytes[k+3]=255;
 }
 const tex=new T.DataTexture(bytes,n,n,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,3);tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex;
}
export function applyMarketMaterials(T,scene,report,renderer){
 scene.userData.marketAssetReport=report;const targets=scene.userData.marketMaterialTargets;if(!targets)return {applied:0,total:required.length,errors:['No market material targets']};
 const result={applied:0,total:required.length,errors:[]};
 for(const key of required){const item=report.materials[key],materials=targets[key];if(!item||!materials?.length){result.errors.push('Missing '+key);continue;}
  const settings=tuning[key],t={...item.textures};if(key==='stone'&&t.diff?.isTexture)t.diff=calibratedStone(T,t.diff,scene);if(!t.diff?.isTexture||!t.nor_gl?.isTexture||!t.rough?.isTexture){result.errors.push('Invalid '+key);continue;}
  for(const tex of Object.values(t)){tex.repeat.set(1/settings.meters,1/settings.meters);tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.anisotropy=Math.min(8,renderer?.capabilities?.getMaxAnisotropy?.()||1);tex.needsUpdate=true;}
  for(const mat of materials){if(!mat.userData.marketOriginal)mat.userData.marketOriginal={color:mat.color.getHex(),roughness:mat.roughness,metalness:mat.metalness};
   mat.userData.marketPhoto={maps:t,tint:settings.tint,normal:settings.normal};
   mat.color.setHex(settings.tint);mat.map=t.diff;mat.normalMap=t.nor_gl;mat.roughnessMap=t.rough;mat.normalScale.set(settings.normal,settings.normal);mat.roughness=1;mat.metalness=0;mat.needsUpdate=true;}
  result.applied++;
 }
 // The individual modeled ashlar courses keep their vertex color, and receive only fine photographic grain.
 const grainTargets=scene.userData.marketGrainTargets||[];
 if(report.materials.stone?.textures.diff&&grainTargets.length)try{
  const grain=stoneGrain(T,report.materials.stone.textures.diff);
  for(const mat of grainTargets){mat.userData.marketGrain=grain;mat.map=grain;mat.needsUpdate=true;}
  result.stoneGrain={applied:grainTargets.length,resolution:256,source:'verified stone diffuse'};
 }catch(e){result.grainError=String(e.message||e);}
 scene.userData.marketMaterialResult=result;
 scene.userData.setMarketTextureQuality=(quality)=>{
  const cap=renderer?.capabilities?.getMaxAnisotropy?.()||1,desired=Math.min(cap,[2,8,16][Math.max(0,Math.min(2,quality|0))]);
  const textures=new Set(Object.values(report.materials).flatMap(item=>Object.values(item.textures)));for(const group of Object.values(targets))for(const mat of group)for(const tex of Object.values(mat.userData.marketPhoto?.maps||{}))textures.add(tex);for(const tex of textures)if(tex.anisotropy!==desired){tex.anisotropy=desired;tex.needsUpdate=true;}
  for(const mat of grainTargets){const tex=mat.userData.marketGrain;if(tex&&tex.anisotropy!==desired){tex.anisotropy=desired;tex.needsUpdate=true;}}
  const micro=scene.userData.marketMicroNormal;if(micro&&micro.anisotropy!==desired){micro.anisotropy=desired;micro.needsUpdate=true;}
 };
 return result;
}
export function showMarketPhotos(scene,enabled){
 for(const mat of scene.userData.marketGrainTargets||[])if(mat.userData.marketGrain){mat.map=enabled?mat.userData.marketGrain:null;mat.needsUpdate=true;}
 for(const group of Object.values(scene.userData.marketMaterialTargets||{}))for(const mat of group){
  const p=mat.userData.marketPhoto,o=mat.userData.marketOriginal;if(!p||!o)continue;
  mat.map=enabled?p.maps.diff:null;mat.normalMap=enabled?p.maps.nor_gl:null;mat.roughnessMap=enabled?p.maps.rough:null;mat.color.setHex(enabled?p.tint:o.color);mat.roughness=enabled?1:o.roughness;mat.metalness=enabled?0:o.metalness;mat.needsUpdate=true;
 }
}
