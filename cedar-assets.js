// V78 strict self-hosted asset runtime. It never silently loads a remote substitute.
const CACHE='conter-cedar-verified-v78';
const root=new URL('./',import.meta.url);
let manifestPromise;
export function assetManifest(){return manifestPromise??=(async()=>{const r=await fetch(new URL('assets/cedar/manifest.json',root),{cache:'no-cache'});if(!r.ok)throw Error('Manifest HTTP '+r.status);const m=await r.json();if(m.version!==78||!m.complete)throw Error('Asset bundle is not verified');return m})()}
export async function verifiedBytes(entry){if(!entry?.path||!/^assets\/cedar\/bundle\/[a-zA-Z0-9_./-]+$/.test(entry.path)||entry.path.includes('..')||!/^[a-f0-9]{64}$/.test(entry.sha256))throw Error('Invalid asset entry');const url=new URL(entry.path,root);let cache;try{cache=await globalThis.caches?.open(CACHE)}catch{}const key=new URL(url);key.searchParams.set('sha',entry.sha256);
 async function valid(b){if(b.byteLength!==entry.bytes)return false;const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');return h===entry.sha256}
 let response=await cache?.match(key.href);if(response){const b=await response.arrayBuffer();if(await valid(b))return {bytes:b,cache:true};await cache.delete(key.href);}
 response=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error('HTTP '+response.status+' '+entry.path);const b=await response.arrayBuffer();if(!await valid(b))throw Error('Asset checksum or size mismatch: '+entry.path);try{await cache?.put(key.href,new Response(b))}catch{}return {bytes:b,cache:false};
}
export async function verifiedModel(key){const m=await assetManifest();return verifiedBytes(m.models[key])}
export async function verifiedTexture(id,map){const m=await assetManifest();return verifiedBytes(m.textures[id]?.[map])}
