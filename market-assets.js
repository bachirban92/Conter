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
