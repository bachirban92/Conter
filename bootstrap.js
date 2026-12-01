import {selectMap,validateMap} from './map-registry.js?v=77';
const selectedMap=selectMap(location.href);
// Conter hosted startup: sequential asset downloads with byte progress and retry.
const files = [
 ["navAssets",332329,"7af177cfceb43d5ccb2b0592613c28b716812962"],
 ["soundAssets",412905,"a0485c66ce3f380f0b3d6686ae77f6a0e9106741"],
 ["weaponAssets",1580246,"940940483b72b4dca343adfdf0b7ee90f4b4ad16"],
 ["assets",9473976,"15971b7e51256f84f9ff249c85947b97a570161f"],
 ["mdlAssets",9069058,"c50d26f761aadbd14b200dc6a014e9f73e339657"],
 ["viewAssets",6914392,"383ade9b117ae3d98666069d788e527b7a148caf"]
].filter(([id])=>selectedMap.type==='bsp'||!['assets','navAssets'].includes(id));
const loading=document.getElementById("loading"), label=loading?.querySelector("p");
const total=files.reduce((s,f)=>s+f[1],0);
let failed=false, completed=0, done=0, cacheHits=0, cacheSaved=0;
const cacheName='conter-assets-v1';
async function assetCache(){try{return await globalThis.caches?.open(cacheName);}catch(e){console.warn('Asset cache unavailable',e);return null;}}
const mb=n=>(n/1000000).toFixed(1);
window.conterLoadStage=message=>{if(!failed&&label)label.textContent=message;};
window.conterStartupFailed=error=>{
 if(failed)return;failed=true;console.error("Conter startup failed:",error);
 if(!loading)return;
 loading.hidden=false;loading.style.pointerEvents="auto";loading.style.zIndex="99999";
 loading.querySelector("strong").textContent="Could not enter the arena";
 label.textContent=String(error?.message||error||"Unknown startup error").slice(0,240);
 const button=document.createElement("button");button.textContent="Retry loading";button.className="action";button.style.marginTop="18px";
 button.onclick=()=>{const u=new URL(location.href);u.searchParams.set("retry",Date.now());location.replace(u);};label.after(button);
};
function report(id,received,size,attempt){
 window.conterLoadStage("Downloading "+id+".json ("+(done+1)+"/"+files.length+") · "+mb(received)+"/"+mb(size)+" MB · Total "+mb(completed+received)+"/"+mb(total)+" MB"+(attempt?" · retry "+attempt:""));
}
async function readResponse(url,opts,onProgress){
 const controller=new AbortController();let timer;
 const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>controller.abort(),30000);};arm();
 try{
  const res=await fetch(url,{...opts,signal:controller.signal});
  if(!res.ok)throw new Error("HTTP "+res.status);
  const range=res.headers.get("content-range");
  const pieces=[];let length=0;
  if(res.body&&res.body.getReader){
   const reader=res.body.getReader();
   while(true){arm();const next=await reader.read();if(next.done)break;pieces.push(next.value);length+=next.value.byteLength;onProgress(length);}
  }else{arm();const data=new Uint8Array(await res.arrayBuffer());pieces.push(data);length=data.byteLength;onProgress(length);}
  return {status:res.status,range,pieces,length};
 }finally{clearTimeout(timer);}
}
async function download(id,size,url,attempt){
 const bytes=new Uint8Array(size);let offset=0;
 const chunk=1024*1024;
 const ranged=size>chunk;
 while(offset<size){
  const start=offset,end=Math.min(size-1,start+chunk-1);
  const options=ranged?{headers:{Range:"bytes="+start+"-"+end},cache:"no-store"}:{};
  const r=await readResponse(url,options,n=>report(id,Math.min(size,start+n),size,attempt));
  if(r.status===200){if(r.length!==size)throw new Error("Unexpected file size "+r.length+" (expected "+size+")");offset=0;}
  else if(r.status===206){const expected="bytes "+start+"-"+end+"/"+size;if(r.range!==expected||r.length!==end-start+1)throw new Error("Unexpected partial response");}
  else throw new Error("Unexpected HTTP "+r.status);
  for(const part of r.pieces){bytes.set(part,offset);offset+=part.byteLength;}
  if(r.status===200)break;
 }
 if(offset!==size)throw new Error("Incomplete asset");
 return bytes;
}
async function verified(bytes,size,sha){
 if(bytes.byteLength!==size)throw Error("Incorrect asset size");
 if(globalThis.crypto?.subtle){
  const prefix=new TextEncoder().encode("blob "+size+"\0");
  const input=new Uint8Array(prefix.length+size);input.set(prefix);input.set(bytes,prefix.length);
  const digest=new Uint8Array(await crypto.subtle.digest("SHA-1",input));
  const actual=Array.from(digest,x=>x.toString(16).padStart(2,"0")).join("");
  if(actual!==sha)throw Error("Asset checksum mismatch");
 }
 const value=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
 if(!value.trimStart().startsWith("{")&&!value.trimStart().startsWith("["))throw Error("Asset is not JSON");
 return value;
}
try{
 validateMap(selectedMap);
 if(selectedMap.type==='procedural'){for(const [id,value] of [['assets',selectedMap.assets()],['navAssets',selectedMap.navigation()]]){const block=document.createElement('script');block.id=id;block.type='application/json';block.textContent=JSON.stringify(value);document.body.appendChild(block);}}
 const cache=await assetCache();
 for(const [id,size,sha] of files){
  const local=new URL("./"+id+".json",import.meta.url);
  const raw=new URL("https://raw.githubusercontent.com/bachirban92/Conter/main/"+id+".json");
  const fresh=new URL(local);fresh.searchParams.set("retry",Date.now());
  const cacheKey=new URL(local);cacheKey.searchParams.set("asset",sha);
  let value,lastError;
  if(cache){
   try{
    const saved=await cache.match(cacheKey.href);
    if(saved){window.conterLoadStage("Reading saved assets · "+(done+1)+"/"+files.length+" · "+id);value=await verified(new Uint8Array(await saved.arrayBuffer()),size,sha);cacheHits++;}
   }catch(e){console.warn("Cached asset invalid",id,e);try{await cache.delete(cacheKey.href);}catch{}}
  }
  if(value===undefined){
   for(const [attempt,url] of [local,raw,fresh].entries()){
    try{
     report(id,0,size,attempt);
     const bytes=await download(id,size,url,attempt);
     value=await verified(bytes,size,sha);
     if(cache)try{window.conterLoadStage("Saving "+id+" on this device…");await cache.put(cacheKey.href,new Response(bytes,{headers:{"Content-Type":"application/json"}}));cacheSaved++;}catch(e){console.warn("Could not save asset",id,e);}
     break;
    }catch(e){lastError=e;console.warn("Asset download retry",id,e);}
   }
  }
  if(value===undefined)throw new Error(id+".json: "+(lastError?.message||"download failed"));
  const block=document.createElement("script");block.id=id;block.type="application/json";block.textContent=value;document.body.appendChild(block);
  completed+=size;done++;
 }
 window.conterLoadStage(cacheHits===files.length?"All assets loaded from this device · preparing arena…":"Preparing arena · "+cacheHits+" cached, "+cacheSaved+" newly saved…");
 console.info("Conter asset cache",{cacheHits,cacheSaved,total:files.length});
 const watch=setTimeout(()=>{if(!loading?.hidden)window.conterStartupFailed(new Error("3D initialization timed out. Retry loading."));},120000);
 try{await import("./game.js?v=79-preview");}finally{clearTimeout(watch);}
}catch(e){window.conterStartupFailed(e);}
