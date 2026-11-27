// Conter hosted startup: sequential asset downloads with byte progress and retry.
const files = [
 ["navAssets",332329],["soundAssets",412905],["weaponAssets",1580246],
 ["assets",9473976],["mdlAssets",9069058],["viewAssets",6914392]
];
const loading=document.getElementById("loading"), label=loading?.querySelector("p");
const total=files.reduce((s,f)=>s+f[1],0);
let failed=false, completed=0, done=0;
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
 const value=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
 if(!value.trimStart().startsWith("{")&&!value.trimStart().startsWith("["))throw new Error("Asset is not JSON");
 return value;
}
try{
 for(const [id,size] of files){
  const local=new URL("./"+id+".json",import.meta.url);
  const raw=new URL("https://raw.githubusercontent.com/bachirban92/Conter/main/"+id+".json");
  const fresh=new URL(local);fresh.searchParams.set("retry",Date.now());
  let value,lastError;
  for(const [attempt,url] of [local,raw,fresh].entries()){
   try{report(id,0,size,attempt);value=await download(id,size,url,attempt);break;}
   catch(e){lastError=e;console.warn("Asset download retry",id,e);}
  }
  if(value===undefined)throw new Error(id+".json: "+(lastError?.message||"download failed"));
  const block=document.createElement("script");block.id=id;block.type="application/json";block.textContent=value;document.body.appendChild(block);
  completed+=size;done++;
 }
 window.conterLoadStage("Preparing game data…");
 const watch=setTimeout(()=>{if(!loading?.hidden)window.conterStartupFailed(new Error("3D initialization timed out. Retry loading."));},120000);
 try{await import("./game.js?v=audiofix1");}finally{clearTimeout(watch);}
}catch(e){window.conterStartupFailed(e);}
