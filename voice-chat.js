import {encodeMotion,decodeMotion,encodeBotMotion,decodeBotMotion,sendMotion,MOTION_HZ,MOTION_LABEL,MOTION_TIMEOUT} from './fast-motion.js?v=97.0.4';
import {makeSpeechCapture,playSpeech,relayTargets} from './voice-relay.js?v=97.1.2';
// Request the default microphone directly inside a user gesture, with minimal Safari-compatible constraints.
export function requestRoomMicrophone(){
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error('Microphone API unavailable'),{name:'NotSupportedError'});
  // iOS game playback and capture must share a duplex audio session.
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record';}catch{}
  return new Promise(resolve=>{
   let done=false;
   const finish=result=>{if(done){result?.getTracks?.().forEach(t=>t.stop());return;}done=true;clearTimeout(timeout);resolve(result);};
   const timeout=setTimeout(()=>finish({error:Object.assign(new Error('No browser response to microphone request'),{name:'TimeoutError'})}),20000);
   try{navigator.mediaDevices.getUserMedia({audio:true,video:false}).then(s=>{for(const t of s.getAudioTracks())t.enabled=false;finish(s);},error=>finish({error}));}catch(error){finish({error});}
  });
 }catch(error){return Promise.resolve({error});}
}
// Room-wide WebRTC voice with temporary authenticated backend audio relay when direct connectivity fails.
export function createRoomVoice(session,rpc,initialMic=null,movement=null){
 const button=document.getElementById('voiceTalk'),status=document.getElementById('voiceStatus');
 if(!button||!status||!window.RTCPeerConnection){if(initialMic)Promise.resolve(initialMic).then(s=>s?.getTracks?.().forEach(t=>t.stop()));if(status){status.hidden=false;status.textContent='Voice unavailable in this browser · use HTTPS and allow microphone access';}return null;}
 const peers=new Map(),roster=new Map(),fastRoster=new Set(),out=[],retry=new Map(),earlySignals=[];
 const cfg={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]};
 let directTrack=null,capture=null,forceRelay=false,relayReceived=0,relaySent=0;const relayPlayback=new Map();try{forceRelay=localStorage.getItem('conter.voice.relay')==='1';}catch{}
 let active=true,timer=null,motionTimer=null,track=null,stream=null,request=null,held=null,micError='',networkError='',audioBlocked=false,attachFailures=0,lastEnable=-Infinity,listenContext=null,listenEnabled=false,setupDismissed=false,permissionState='',permissionHandle=null;
 const creds={p_room:session.room,p_id:session.id,p_secret:session.secret};
 const backup=document.createElement('button');backup.id='micPermissionRetry';backup.type='button';backup.textContent='Enable microphone';backup.className='icon';backup.hidden=true;document.getElementById('netPanel')?.append(backup);
 button.hidden=false;status.hidden=false;document.body.classList.add('voice-room');
 const setupButton=document.createElement('button');setupButton.id='voiceSetupOpen';setupButton.type='button';setupButton.textContent='VOICE SETUP';setupButton.className='icon';document.getElementById('voiceHud')?.append(setupButton);
 const setup=document.createElement('dialog');setup.id='voiceSetupDialog';setup.setAttribute('aria-labelledby','voiceSetupTitle');setup.innerHTML='<h2 id="voiceSetupTitle">Multiplayer voice chat</h2><p>Enable your speaker to hear everyone in the room. Allow microphone access if you want to speak. Your microphone transmits only while you hold TALK.</p><p id="voiceSetupMicState" role="status"></p><button type="button" id="voiceSetupMic">Allow microphone</button><p id="voiceSetupSpeakerState" role="status"></p><button type="button" id="voiceSetupSpeaker">Enable incoming audio / test speaker</button><p id="voiceSetupPeers" role="status"></p><button type="button" id="voiceSetupReconnect">Reconnect voice</button><button type="button" id="voiceSetupRelay">Voice route: Auto</button><p id="voiceRelayState" role="status"></p><p class="voiceHelp">Auto uses direct voice if possible; Relay mode sends short speech packets through the room server while TALK is held. Packets are removed on delivery or expire during server polling.</p><p class="voiceHelp">If the browser has blocked your microphone, open its site settings and change Microphone to Allow, then retry. Open the game in Safari or Chrome, not an in-app browser. If direct connection fails, try Wi-Fi or a different network.</p><button type="button" id="voiceSetupContinue">Continue to game</button>';document.body.append(setup);
 const relayBtn=setup.querySelector('#voiceSetupRelay'),relayState=setup.querySelector('#voiceRelayState');
 const micBtn=setup.querySelector('#voiceSetupMic'),speakerBtn=setup.querySelector('#voiceSetupSpeaker'),continueBtn=setup.querySelector('#voiceSetupContinue'),reconnectBtn=setup.querySelector('#voiceSetupReconnect'),micState=setup.querySelector('#voiceSetupMicState'),speakerState=setup.querySelector('#voiceSetupSpeakerState'),peerState=setup.querySelector('#voiceSetupPeers');
 function openSetup(){if(!active||setup.open)return;try{document.exitPointerLock?.();setup.showModal();}catch{setup.setAttribute('open','');}render();}
 function dismissSetup(){setupDismissed=true;if(setup.open){try{setup.close();}catch{setup.removeAttribute('open');}}}
 function setText(el,msg){if(el.textContent!==msg)el.textContent=msg;}
 function refreshPermission(){try{navigator.permissions?.query({name:'microphone'}).then(p=>{if(!active)return;permissionHandle=p;permissionState=p.state;p.onchange=()=>{permissionState=p.state;render();};render();}).catch(()=>{});}catch{}}
 function listenAction(){unlock(true,true);render();}
 relayBtn.addEventListener('click',()=>{stop();forceRelay=!forceRelay;try{localStorage.setItem('conter.voice.relay',forceRelay?'1':'0');}catch{}unlock(true,false);render();});
 function micAction(){unlock(true,false);enable();}
 function reconnectAction(){unlock(true,false);for(const [id,p] of peers)if(!isConnected(p)||p.playBlocked||p.sender?.track!==directTrack&&directTrack?.readyState==='live')fail(id,p);render();}
 setupButton.addEventListener('click',openSetup);micBtn.addEventListener('click',micAction);speakerBtn.addEventListener('click',listenAction);continueBtn.addEventListener('click',()=>{unlock(true,false);dismissSetup();});reconnectBtn.addEventListener('click',reconnectAction);setup.addEventListener('cancel',()=>{setupDismissed=true;});
 function isConnected(p){return p.pc.connectionState==='connected'||['connected','completed'].includes(p.pc.iceConnectionState);}
 function render(){
  if(!active)return;
  const connected=[...peers.values()].filter(isConnected).length;
  audioBlocked=[...peers.values()].some(p=>p.playBlocked);
  const pending=[...roster.keys()].filter(id=>!peers.has(id)||!isConnected(peers.get(id))).map(id=>roster.get(id));
  const speakers=[...peers.values()].filter(p=>p.talking).map(p=>roster.get(p.id)||'Player');
  const ready=track?.readyState==='live';button.dataset.micMode=ready?'talk':'enable';backup.hidden=ready;backup.textContent=request?'Requesting microphone…':'Enable microphone';const label=held!==null?(track?.enabled?'TALKING…':'MIC CONNECTING…'):ready?'HOLD TO TALK':request?'ALLOW MIC…':'ENABLE MIC';if(button.textContent!==label)button.textContent=label;
  button.classList.toggle('talking',!!track?.enabled);button.setAttribute('aria-pressed',String(!!track?.enabled));
  setText(relayBtn,forceRelay?'Voice route: RELAY (tap for Auto)':'Voice route: AUTO (tap for Relay)');setText(relayState,'Relay: '+(forceRelay?'forced':roster.size>connected?'fallback available':'standby')+' · sent '+relaySent+' / received '+relayReceived+' packets');
  const msg=audioBlocked?'Tap VOICE SETUP to enable incoming audio':micError||(!track&&request?'Approve the browser microphone prompt.':'')||(!track?'Listening only · enable mic to speak':track.muted?'Microphone interrupted · check other apps':'')||(attachFailures?'Voice connection incomplete · reconnecting…':'')||networkError||(speakers.length?speakers.join(', ')+' speaking':connected?'VOICE · '+connected+'/'+roster.size+' connected':roster.size?'VOICE · connecting…':'VOICE · waiting for players');
  micBtn.disabled=!!request||ready;setText(micBtn,ready?'Microphone enabled':request?'Waiting for permission…':'Allow / retry microphone');setText(micState,ready?'Microphone: ready (push to talk)':request?'Microphone: approve the browser prompt':micError||('Microphone: '+(permissionState==='denied'?'blocked in browser settings':'not enabled')));
  setText(speakerState,audioBlocked?'Speaker: playback blocked — tap enable again':listenEnabled?'Speaker: enabled (test sound available)':'Speaker: tap enable to hear others');setText(peerState,'Voice connections: '+connected+'/'+roster.size+(pending.length?' · Connecting: '+pending.join(', '):''));
  if(status.textContent!==msg)status.textContent=msg;
 }
 function sendSpeech(audio){if(!active||held===null||document.hidden||!track?.enabled)return;const ids=relayTargets([...roster.keys()],id=>{const p=peers.get(id);return !!p&&isConnected(p);},forceRelay);for(const id of ids){if(out.length>=45)break;out.push({to:id,data:{type:'pcm',audio},queuedAt:performance.now()});relaySent++;}}
 function ensureCapture(){if(capture||!listenContext||!stream)return;try{capture=makeSpeechCapture(listenContext,stream,sendSpeech,()=>active&&held!==null&&!!track?.enabled&&!document.hidden);}catch(e){console.warn('Relay capture unavailable',e);}}
 function receiveSpeech(id,d){if(!listenContext||listenContext.state!=='running'){listenEnabled=false;return;}const last=relayPlayback.get(id)||0,next=playSpeech(listenContext,d.audio,last);if(next!==last){relayPlayback.set(id,next);relayReceived++;}}
 function signal(id,data){if(active&&roster.has(id)&&out.length<200)out.push({to:id,data});}
 function sendState(p){if(p.channel?.readyState==='open')try{p.channel.send(track?.enabled?'1':'0');}catch{}}
 function sendAll(){for(const p of peers.values())sendState(p);render();}
 function bindChannel(p,ch){p.channel=ch;ch.onopen=()=>sendState(p);ch.onmessage=e=>{p.talking=e.data==='1';render();};ch.onclose=()=>{p.talking=false;render();};}
 function bindMotion(p,ch){
  if(p.motion&&p.motion!==ch){ch.close();return;}
  p.motion=ch;ch.binaryType='arraybuffer';ch.onmessage=e=>{if(!active||peers.get(p.id)!==p||!roster.has(p.id))return;try{if(e.data instanceof ArrayBuffer&&e.data.byteLength===4){const u=new Uint8Array(e.data),now=performance.now();if(u[0]===3&&u[1]===1&&u[2]===0&&u[3]===0&&now-(p.lastWake??-Infinity)>=250){p.lastWake=now;movement?.refresh?.();}return;}const s=decodeMotion(e.data);if(s){if(movement?.receive?.(p.id,s)!==false)p.motionAt=performance.now();return;}const rows=decodeBotMotion(e.data);if(rows)for(const row of rows)movement?.receiveBot?.(p.id,row.id,row.state);}catch(err){console.warn('Movement receive',err);}};ch.onclose=()=>{if(p.motion===ch)p.motionAt=0;};
 }
 function broadcastMotion(){
  if(!active)return;if(movement&&!document.hidden){const open=[...peers.values()].filter(p=>p.motion?.readyState==='open');if(open.length){let packet,botPacket;try{packet=encodeMotion(movement.state());botPacket=encodeBotMotion(movement.bots?.());}catch{}for(const p of open){sendMotion(p.motion,packet);if(botPacket)sendMotion(p.motion,botPacket);}}}
  }
 function motionTick(){if(!active)return;broadcastMotion();motionTimer=setTimeout(motionTick,1000/MOTION_HZ);
 }
 function notifyRefresh(id){const p=peers.get(id),now=performance.now();if(!p||now-(p.lastWakeSent??-Infinity)<250)return false;p.lastWakeSent=now;return sendMotion(p.motion,new Uint8Array([3,1,0,0]).buffer);}
 function motionStats(){const now=performance.now();return {open:[...peers.values()].filter(p=>p.motion?.readyState==='open').length,live:[...peers.values()].filter(p=>p.motionAt&&now-p.motionAt<MOTION_TIMEOUT).length,total:roster.size};}
 function connectAudioGraph(p){if(!listenContext||listenContext.state!=='running'||!p.audio.srcObject)return false;try{if(!p.source){p.source=listenContext.createMediaStreamSource(p.audio.srcObject);p.source.connect(listenContext.destination);}p.audio.muted=true;p.playBlocked=false;return true;}catch{return false;}}
 function playAudio(p){if(!p.audio.srcObject||peers.get(p.id)!==p)return;if(p.source){if(listenContext?.state==='running'){p.playBlocked=false;return;}try{p.source.disconnect();}catch{}p.source=null;p.audio.muted=false;}p.audio.volume=1;let play;try{play=p.audio.play();}catch{p.playBlocked=!connectAudioGraph(p);render();return;}if(play?.then)play.then(()=>{if(peers.get(p.id)!==p)return;p.playBlocked=false;render();}).catch(()=>{if(peers.get(p.id)!==p)return;p.playBlocked=!connectAudioGraph(p);render();});}
 function activateSpeaker(test=false){listenEnabled=true;const C=window.AudioContext||window.webkitAudioContext;try{if(C&&!listenContext)listenContext=new C();if(listenContext&&listenContext.state!=='running')listenContext.resume().then(()=>{if(active)for(const p of peers.values())playAudio(p);}).catch(()=>{});ensureCapture();if(test&&listenContext){const osc=listenContext.createOscillator(),gain=listenContext.createGain(),t=listenContext.currentTime;osc.frequency.value=660;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.065,t+.02);gain.gain.exponentialRampToValueAtTime(.0001,t+.22);osc.connect(gain);gain.connect(listenContext.destination);osc.start(t);osc.stop(t+.24);osc.onended=()=>{osc.disconnect();gain.disconnect();};}}catch{}for(const p of peers.values())playAudio(p);}
 function remove(id){const p=peers.get(id);if(!p)return;peers.delete(id);clearTimeout(p.reconnectTimer);p.pc.onconnectionstatechange=null;p.pc.oniceconnectionstatechange=null;p.pc.onicecandidate=null;p.pc.ontrack=null;p.channel?.close();p.motion?.close();p.pc.close();try{p.source?.disconnect();}catch{}p.audio.pause();p.audio.srcObject=null;p.audio.remove();render();}
 function fail(id,p){if(peers.get(id)!==p)return;remove(id);retry.set(id,performance.now()+2200);}
 function make(id,offerer){
  const pc=new RTCPeerConnection(cfg),audio=document.createElement('audio');audio.autoplay=true;audio.playsInline=true;audio.setAttribute('playsinline','');audio.setAttribute('aria-hidden','true');audio.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';audio.volume=1;document.body.append(audio);
  const p={id,pc,audio,sender:null,pending:[],talking:false,channel:null,created:performance.now(),chain:Promise.resolve()};peers.set(id,p);
  const trans=pc.addTransceiver(directTrack?.readyState==='live'?directTrack:'audio',{direction:'sendrecv',...(directTrack?.readyState==='live'?{streams:[new MediaStream([directTrack])]}:{})});p.sender=trans.sender;
  if(directTrack&&p.sender.track!==directTrack)p.sender.replaceTrack(directTrack).then(()=>{attachFailures=0;render();}).catch(()=>fail(id,p));
  pc.onicecandidate=e=>{if(e.candidate)signal(id,{type:'candidate',candidate:e.candidate.toJSON()});};
  pc.ontrack=e=>{try{p.source?.disconnect();}catch{}p.source=null;audio.muted=false;audio.srcObject=e.streams[0]||new MediaStream([e.track]);e.track.onunmute=()=>playAudio(p);playAudio(p);};
  pc.ondatachannel=e=>{if(e.channel.label===MOTION_LABEL&&movement)bindMotion(p,e.channel);else if(e.channel.label==='ptt')bindChannel(p,e.channel);else e.channel.close();};
  const connectionChanged=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed'||pc.iceConnectionState==='failed')fail(id,p);else if(pc.connectionState==='disconnected'||pc.iceConnectionState==='disconnected'){clearTimeout(p.reconnectTimer);p.reconnectTimer=setTimeout(()=>{if(!isConnected(p))fail(id,p);},6000);}else if(isConnected(p)){clearTimeout(p.reconnectTimer);playAudio(p);}render();};pc.onconnectionstatechange=connectionChanged;pc.oniceconnectionstatechange=connectionChanged;
  if(offerer){bindChannel(p,pc.createDataChannel('ptt',{ordered:true}));if(movement&&fastRoster.has(id)){try{bindMotion(p,pc.createDataChannel(MOTION_LABEL,{ordered:false,maxRetransmits:0}));}catch(e){console.warn('Direct movement unavailable',e);}}p.chain=p.chain.then(async()=>{await pc.setLocalDescription(await pc.createOffer());signal(id,{type:'offer',sdp:pc.localDescription.sdp});}).catch(()=>fail(id,p));}
  return p;
 }
 function update(rows){if(!active)return;const ids=new Set();for(const row of rows||[]){if(row.id===session.id||row.state?.bot===true||(row.state?.voice!==1&&row.state?.fast!==1))continue;ids.add(row.id);roster.set(row.id,String(row.state?.name||'Player').slice(0,20));if(row.state?.fast===1)fastRoster.add(row.id);else fastRoster.delete(row.id);}
  for(const id of [...roster.keys()])if(!ids.has(id)){roster.delete(id);fastRoster.delete(id);remove(id);retry.delete(id);}
  for(const id of ids){const p=peers.get(id);if(p&&!isConnected(p)&&performance.now()-p.created>18000)fail(id,p);if(!peers.has(id)&&session.id<id&&performance.now()>=(retry.get(id)||0))make(id,true);}render();
 }
 async function receive(msg){
  const id=msg.from,d=msg.data;if(!active||!d)return;
  if(!roster.has(id)){if(earlySignals.length<100)earlySignals.push({msg,at:performance.now()});return;}
  if(d.type==='pcm'){receiveSpeech(id,d);return;}
  let p=peers.get(id);
  if(d.type==='offer'&&session.id>id){if(p&&p.pc.remoteDescription){remove(id);p=null;}if(!p)p=make(id,false);}
  if(!p&&d.type==='candidate'&&session.id>id)p=make(id,false);
  if(!p)return;
  p.chain=p.chain.then(async()=>{
   if(!active||peers.get(id)!==p)return;
   if(d.type==='candidate'){if(!p.pc.remoteDescription){if(p.pending.length<80)p.pending.push(d.candidate);}else try{await p.pc.addIceCandidate(d.candidate);}catch(e){console.debug('Ignored obsolete ICE candidate',e?.name);}return;}
   if(d.type==='offer'&&session.id>id){await p.pc.setRemoteDescription({type:'offer',sdp:d.sdp});for(const candidate of p.pending.splice(0))try{await p.pc.addIceCandidate(candidate);}catch{}await p.pc.setLocalDescription(await p.pc.createAnswer());signal(id,{type:'answer',sdp:p.pc.localDescription.sdp});}
   else if(d.type==='answer'&&p.pc.signalingState==='have-local-offer'){await p.pc.setRemoteDescription({type:'answer',sdp:d.sdp});for(const candidate of p.pending.splice(0))try{await p.pc.addIceCandidate(candidate);}catch{}}
  }).catch(()=>fail(id,p));
  await p.chain;
 }
 async function poll(){if(!active)return;const now=performance.now();for(let j=out.length-1;j>=0;j--)if(out[j].queuedAt!=null&&now-out[j].queuedAt>1400)out.splice(j,1);const batch=out.splice(0,20).map(({queuedAt,...e})=>e);try{const messages=await rpc('conter_voice_v1',{...creds,p_out:batch},AbortSignal.timeout?.(5000));if(!active)return;networkError='';const deferred=earlySignals.splice(0);for(const item of deferred){if(performance.now()-item.at<12000){if(roster.has(item.msg.from))await receive(item.msg);else earlySignals.push(item);}}for(const msg of Array.isArray(messages)?messages:[])await receive(msg);}catch(e){if(!active)return;networkError='VOICE · reconnecting';if(out.length<160)out.unshift(...batch.filter(e=>e.data.type!=='pcm'));}finally{if(active){render();timer=setTimeout(poll,roster.size?300:1000);}}}
 function unlock(explicit=false,test=false){if(explicit===true)activateSpeaker(test);else for(const p of peers.values())if(p.playBlocked||p.audio.paused)playAudio(p);}
 function micFailure(e){
  const name=e?.name||'Error',detail=String(e?.message||'').slice(0,110);
  console.warn('CONTER microphone request failed',name,detail);
  const help=name==='NotAllowedError'||name==='SecurityError'?'Allow microphone in browser site settings and Android Settings > Apps > browser > Permissions; check system Microphone access, then retry.':name==='NotFoundError'?'No microphone found.':name==='NotReadableError'||name==='AbortError'?'Microphone unavailable. Close other audio apps, then retry.':name==='NotSupportedError'?'Open the HTTPS game in Safari or Chrome.':name==='TimeoutError'?'No response from browser. Check website microphone permission, then tap VOICE SETUP again.':'Tap ENABLE MIC to retry.';
  return help+' ('+name+(detail?': '+detail:'')+')';
 }
 async function prepare(source=null){
  if(!active)return false;
  if(track?.readyState==='live')return true;
  if(!request){
   micError='';
   const acquire=source||requestRoomMicrophone();
   request=Promise.resolve(acquire).then(async s=>{
    if(s?.error)throw s.error;
    const t=s.getAudioTracks()[0];
    if(!t){s.getTracks().forEach(x=>x.stop());throw Error('No microphone');}
    t.enabled=false;if(!active){s.getTracks().forEach(x=>x.stop());return false;}
    stream?.getTracks().forEach(old=>{if(old!==t)old.stop();});capture?.close();capture=null;directTrack?.stop();stream=s;track=t;directTrack=t.clone();directTrack.enabled=false;ensureCapture();attachFailures=0;t.onmute=()=>{stop();render();};t.onunmute=render;t.onended=()=>{if(track===t){held=null;directTrack?.stop();capture?.close();capture=null;track=null;micError='Microphone disconnected · tap ENABLE MIC';sendAll();}};
    const results=await Promise.allSettled([...peers.values()].map(async p=>{try{await p.sender.replaceTrack(directTrack);}catch(e){if(active&&peers.get(p.id)===p)fail(p.id,p);throw e;}}));attachFailures=results.filter(r=>r.status==='rejected').length;return true;
   }).catch(e=>{if(active){held=null;micError=micFailure(e);}return false;}).finally(()=>{request=null;render();});
   render();
  }
  return request;
 }
 async function start(id){
  if(!active||held!==null||document.hidden)return;
  held=id;micError='';unlock(true,false);render();
  if(!await prepare())return;
  if(!active)return;if(track)track.enabled=held!==null&&!document.hidden;if(directTrack)directTrack.enabled=!!track?.enabled&&!forceRelay;ensureCapture();sendAll();
 }
 function stop(id=null){if(id!==null&&held!==id)return;if(held!==null&&track?.enabled&&!document.hidden)capture?.flush();held=null;if(track)track.enabled=false;if(directTrack)directTrack.enabled=false;sendAll();}
 function down(e){if(e.button>0||track?.readyState!=='live')return;if(e.pointerType==='touch')return;e.preventDefault();try{button.setPointerCapture?.(e.pointerId);}catch{}start(e.pointerId);}
 function enable(e){
  if(!active||track?.readyState==='live')return;
  const now=performance.now();if(now-lastEnable<350)return;lastEnable=now;
  // Immediate, visible response before calling the browser API in this gesture.
  micError='';status.textContent='Requesting microphone permission…';unlock(true,false);prepare();
 }
 function touchDown(e){
  if(track?.readyState!=='live')return;
  const t=e.changedTouches[0];if(!t)return;e.preventDefault();start('touch-'+t.identifier);
 }
 function touchUp(e){
  if(track?.readyState!=='live'){if(e.type==='touchend'){e.preventDefault();enable(e);}return;}
  for(const t of e.changedTouches)stop('touch-'+t.identifier);
 }
 function pointerEnable(e){if(e.pointerType!=='touch'&&e.button===0)enable(e);}
 function up(e){stop(e.pointerId);}
 function keydown(e){if(e.key.toLowerCase()!=='t'||e.repeat||/INPUT|SELECT|TEXTAREA/.test(e.target?.tagName||'')||document.querySelector('dialog[open]')||document.getElementById('netPanel')?.hidden===false)return;e.preventDefault();if(track?.readyState==='live')start('keyboard');else{unlock();prepare();}}
 function keyup(e){if(e.key.toLowerCase()==='t')stop('keyboard');}
 function blur(){stop();}
 function visibility(){if(document.hidden)stop();else{for(const p of peers.values())playAudio(p);render();}}
 button.addEventListener('click',enable);button.addEventListener('pointerup',pointerEnable);button.addEventListener('touchstart',touchDown,{passive:false});button.addEventListener('touchend',touchUp,{passive:false});button.addEventListener('touchcancel',touchUp,{passive:false});backup.addEventListener('click',enable);button.addEventListener('pointerdown',down);for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,up);
 window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);window.addEventListener('blur',blur);document.addEventListener('visibilitychange',visibility);document.addEventListener('pointerdown',unlock);
 function close(){if(!active)return;stop();active=false;clearTimeout(timer);clearTimeout(motionTimer);capture?.close();directTrack?.stop();relayPlayback.clear();stream?.getTracks().forEach(t=>t.stop());for(const id of [...peers.keys()])remove(id);out.length=0;earlySignals.length=0;try{listenContext?.close().catch(()=>{});}catch{}if(permissionHandle)permissionHandle.onchange=null;setupButton.remove();setup.remove();button.removeEventListener('click',enable);button.removeEventListener('pointerup',pointerEnable);button.removeEventListener('touchstart',touchDown);button.removeEventListener('touchend',touchUp);button.removeEventListener('touchcancel',touchUp);backup.remove();button.removeEventListener('pointerdown',down);for(const event of ['pointerup','pointercancel','lostpointercapture'])button.removeEventListener(event,up);window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',visibility);document.removeEventListener('pointerdown',unlock);button.hidden=true;status.hidden=true;delete button.dataset.micMode;try{if(navigator.audioSession)navigator.audioSession.type='auto';}catch{}button.classList.remove('talking');document.body.classList.remove('voice-room');}
 render();refreshPermission();if(initialMic)prepare(initialMic);openSetup();timer=setTimeout(poll,100);if(movement)motionTimer=setTimeout(motionTick,1000/MOTION_HZ);return {update,close,stop,motionStats,motionNow:broadcastMotion,notifyRefresh};
}
