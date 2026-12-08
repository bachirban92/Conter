import {createRoomVoice} from './voice-chat.js?v=97.0.5';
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
export function createSession(onState,onStatus,onBots=()=>{},getBotSteps=()=>[],movement=null){
 let session=null,timer=null,abort=null,epoch=0,errors=0,voice=null,botTimer=null,botBusy=false,botConfig=null,botWait=null,syncBusy=false,urgent=false,lastStart=-Infinity,kick=null,hostBots=false,botCount=0,rtt=0,lastReport=0,botKick=null,botUrgent=false,lastBotStart=-Infinity,botSent=new Map();
 function credentials(s){return {p_room:s.room,p_id:s.id,p_secret:s.secret};}
 async function leave(){
  ++epoch;clearTimeout(timer);clearTimeout(botTimer);syncBusy=false;urgent=false;kick=null;hostBots=false;botCount=0;rtt=0;lastReport=0;lastStart=-Infinity;botBusy=false;botConfig=null;botKick=null;botUrgent=false;lastBotStart=-Infinity;botSent.clear();if(botWait){botWait.reject(Error('Room left'));botWait=null;}abort?.abort();const old=session;session=null;voice?.close();voice=null;onState([]);onStatus("Offline");
  if(old)try{await rpc("conter_leave_v2",credentials(old),AbortSignal.timeout?.(5000));}catch{}
 }
 async function join(code,getState,mode='ffa',map='assault',initialMic=null){
  if(map!=='assault')throw Error('Only Assault is available.');
  await leave();const e=++epoch;onStatus("Connecting…");
  const joined=await rpc("conter_join_bots_v1",{p_room:code,p_mode:mode,p_map:map},AbortSignal.timeout?.(10000));
  if(e!==epoch){rpc("conter_leave_v2",credentials(joined)).catch(()=>{});return null;}
  session=joined;errors=0;try{voice=createRoomVoice(joined,rpc,initialMic,movement?{...movement,refresh:()=>kick?.()}:null);}catch(e){console.warn('Voice unavailable',e);initialMic?.then(s=>s?.getTracks?.().forEach(t=>t.stop()));}onStatus("Room joined");
  async function tick(){
   if(e!==epoch||!session||syncBusy)return;
   syncBusy=true;urgent=false;const started=performance.now();lastStart=started;abort=new AbortController();const t=setTimeout(()=>abort.abort(),5000);
   try{const peers=await rpc("conter_vehicle_sync_v2",{...credentials(joined),p_state:{...getState(),voice:voice?1:0,fast:voice&&movement?1:0}},abort.signal);
    if(e!==epoch)return;errors=0;const duration=performance.now()-started;rtt=rtt?rtt*.82+duration*.18:duration;try{voice?.update(Array.isArray(peers)?peers:peers?.peers);}catch(e){console.warn('Voice peer update',e);}onState(peers);if(performance.now()-lastReport>=1000){lastReport=performance.now();const f=voice?.motionStats?.();onStatus("Connected · "+Math.round(rtt)+" ms RPC"+(f&&f.total?" · DIRECT "+f.live+"/"+f.total+" · "+(f.live===f.total?"30 Hz target":"HTTP fallback for others"):""));}
   }catch(err){if(e!==epoch)return;if(/Update too frequent/i.test(err.message)){timer=setTimeout(tick,150);return;}errors++;onStatus("Reconnecting · "+err.message);if(errors>=5||/expired/i.test(err.message)){await leave();onStatus("Disconnected · rejoin the room");return;}}
   finally{clearTimeout(t);if(e===epoch)syncBusy=false;}
   // One authoritative RPC in flight; respect the server's 120ms minimum.
   if(e===epoch)timer=setTimeout(tick,errors?Math.min(2000,250*2**errors):Math.max(20,(urgent?145:155)-(performance.now()-started)));
  }
  async function botTick(){
   if(e!==epoch||!session)return;
   const config=botConfig,wait=botWait;botConfig=null;botWait=null;botBusy=true;botUrgent=false;lastBotStart=performance.now();
   const steps=getBotSteps();
   try{const info=await rpc("conter_bots_v1",{...credentials(joined),p_config:config,p_steps:steps},AbortSignal.timeout?.(5000));if(e!==epoch){wait?.reject(Error('Room left'));return;}hostBots=!!info?.host;botCount=(Number(info?.ct)||0)+(Number(info?.t)||0);onBots(info);if(hostBots){for(const row of steps){let seen=botSent.get(row.id)||0;for(const event of row.state?.events||[]){if(event.seq>seen){if(event.target&&event.target!==joined.id)voice?.notifyRefresh?.(event.target);seen=Math.max(seen,event.seq);}}botSent.set(row.id,seen);}for(const id of botSent.keys())if(!steps.some(x=>x.id===id))botSent.delete(id);}
    if(wait){if(info?.host)wait.resolve(info);else wait.reject(Error('Only the host can configure bots'));}}
   catch(err){wait?.reject(err);if(e===epoch)console.warn('Online bots',err);}
   finally{if(e===epoch){botBusy=false;const delay=config||botUrgent?160:hostBots&&botCount>0?220:850;botTimer=setTimeout(botTick,Math.max(25,delay-(performance.now()-lastBotStart)));}}
  }
  kick=()=>{if(e!==epoch||!session||errors)return;urgent=true;if(!syncBusy){clearTimeout(timer);timer=setTimeout(tick,Math.max(0,145-(performance.now()-lastStart)));}};
  botKick=()=>{if(e!==epoch||!session||!hostBots)return;botUrgent=true;if(!botBusy){clearTimeout(botTimer);botTimer=setTimeout(botTick,Math.max(0,160-(performance.now()-lastBotStart)));}};
  botTimer=setTimeout(botTick,300);timer=setTimeout(tick,150);return joined;
 }
 function setBots(config){if(!session)return Promise.reject(Error('Join a room first'));if(botWait)return Promise.reject(Error('Bot update pending'));botConfig=config;return new Promise((resolve,reject)=>{botWait={resolve,reject};});}
 return {join,leave,setBots,flush:()=>{voice?.motionNow?.();kick?.();},visualNow:()=>voice?.motionNow?.(),botFire:()=>{voice?.motionNow?.();botKick?.();},notifyRefresh:id=>voice?.notifyRefresh?.(id),stopVoice:()=>voice?.stop(),get room(){return session?.room||null;}};
}
