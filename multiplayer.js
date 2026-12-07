import {createRoomVoice} from './voice-chat.js?v=96.7.59';
// Conter private multiplayer combat beta. No account or service-role credentials.
const endpoint="https://yrsdolcrovwdmqqxlldz.supabase.co/rest/v1/rpc/";
const key="sb_publishable_allhfEBIGUStgz6-oTkjTg_ufF7eHxn";
export async function rpc(name,body,signal){
 const res=await fetch(endpoint+name,{method:"POST",headers:{"apikey":key,"Content-Type":"application/json"},body:JSON.stringify(body),signal});
 const raw=await res.text();let value;try{value=JSON.parse(raw)}catch{value=raw}
 if(!res.ok)throw Error(value?.message||"Network error "+res.status);
 return value;
}
export function roomCode(value){const s=String(value||"").trim();try{const u=new URL(s);return roomCode(u.searchParams.get("room"))}catch{}return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)?s.toLowerCase():null;}
export function inviteLink(code,map="assault"){const url=new URL(location.href);url.search="";url.hash="";url.searchParams.set("room",code);url.searchParams.set("map","assault");return url.href;}
export function createSession(onState,onStatus,onBots=()=>{},getBotSteps=()=>[]){
 let session=null,timer=null,abort=null,epoch=0,errors=0,voice=null,botTimer=null,botBusy=false,botConfig=null,botWait=null;
 function credentials(s){return {p_room:s.room,p_id:s.id,p_secret:s.secret};}
 async function leave(){
  ++epoch;clearTimeout(timer);clearTimeout(botTimer);botBusy=false;botConfig=null;if(botWait){botWait.reject(Error('Room left'));botWait=null;}abort?.abort();const old=session;session=null;voice?.close();voice=null;onState([]);onStatus("Offline");
  if(old)try{await rpc("conter_leave_v2",credentials(old),AbortSignal.timeout?.(5000));}catch{}
 }
 async function join(code,getState,mode='ffa',map='assault',initialMic=null){
  if(map!=='assault')throw Error('Only Assault is available.');
  await leave();const e=++epoch;onStatus("Connecting…");
  const joined=await rpc("conter_join_bots_v1",{p_room:code,p_mode:mode,p_map:map},AbortSignal.timeout?.(10000));
  if(e!==epoch){rpc("conter_leave_v2",credentials(joined)).catch(()=>{});return null;}
  session=joined;errors=0;try{voice=createRoomVoice(joined,rpc,initialMic);}catch(e){console.warn('Voice unavailable',e);initialMic?.then(s=>s?.getTracks?.().forEach(t=>t.stop()));}onStatus("Room joined");
  async function tick(){
   if(e!==epoch||!session)return;
   const started=performance.now();abort=new AbortController();const t=setTimeout(()=>abort.abort(),5000);
   try{const peers=await rpc("conter_sync_van_v1",{...credentials(joined),p_state:{...getState(),voice:voice?1:0}},abort.signal);
    if(e!==epoch)return;errors=0;try{voice?.update(Array.isArray(peers)?peers:peers?.peers);}catch(e){console.warn('Voice peer update',e);}onState(peers);onStatus("Connected");
   }catch(err){if(e!==epoch)return;if(/Update too frequent/i.test(err.message)){timer=setTimeout(tick,150);return;}errors++;onStatus("Reconnecting · "+err.message);if(errors>=5||/expired/i.test(err.message)){await leave();onStatus("Disconnected · rejoin the room");return;}}
   finally{clearTimeout(t);}
   // Single RPC in flight; account for response time and back off on errors.
   if(e===epoch)timer=setTimeout(tick,errors?Math.min(2000,250*2**errors):Math.max(35,165-(performance.now()-started)));
  }
  async function botTick(){
   if(e!==epoch||!session)return;
   const config=botConfig,wait=botWait;botConfig=null;botWait=null;botBusy=true;
   try{const info=await rpc("conter_bots_v1",{...credentials(joined),p_config:config,p_steps:getBotSteps()},AbortSignal.timeout?.(5000));if(e!==epoch){wait?.reject(Error('Room left'));return;}onBots(info);if(wait){if(info?.host)wait.resolve(info);else wait.reject(Error('Only the host can configure bots'));}}
   catch(err){wait?.reject(err);if(e===epoch)console.warn('Online bots',err);}
   finally{if(e===epoch){botBusy=false;botTimer=setTimeout(botTick,config?150:250);}}
  }
  botTimer=setTimeout(botTick,300);timer=setTimeout(tick,200);return joined;
 }
 function setBots(config){if(!session)return Promise.reject(Error('Join a room first'));if(botWait)return Promise.reject(Error('Bot update pending'));botConfig=config;return new Promise((resolve,reject)=>{botWait={resolve,reject};});}
 return {join,leave,setBots,stopVoice:()=>voice?.stop(),get room(){return session?.room||null;}};
}
