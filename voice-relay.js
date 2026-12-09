// Companded 8kHz speech, transmitted only during push-to-talk.
export const RELAY_RATE=8000,RELAY_PACKET=1600;
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
export function encodeSpeech(samples){const bytes=Array.from(samples,x=>{const y=Math.max(-1,Math.min(1,x));return Math.round(127.5+127.5*Math.sign(y)*Math.log1p(255*Math.abs(y))/Math.log(256));});let s='';for(let i=0;i<bytes.length;i+=3){const a=bytes[i],b=bytes[i+1]||0,c=bytes[i+2]||0;s+=alphabet[a>>2]+alphabet[((a&3)<<4)|(b>>4)]+(i+1<bytes.length?alphabet[((b&15)<<2)|(c>>6)]:'=')+(i+2<bytes.length?alphabet[c&63]:'=');}return s;}
export function decodeSpeech(encoded){if(typeof encoded!=='string'||encoded.length>3200||encoded.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded))return null;const bytes=[];for(let i=0;i<encoded.length;i+=4){const a=alphabet.indexOf(encoded[i]),b=alphabet.indexOf(encoded[i+1]),c=alphabet.indexOf(encoded[i+2]),d=alphabet.indexOf(encoded[i+3]);bytes.push((a<<2)|(b>>4));if(c>=0)bytes.push(((b&15)<<4)|(c>>2));if(d>=0)bytes.push(((c&3)<<6)|d);}return Float32Array.from(bytes,b=>{const x=(b-127.5)/127.5;return Math.sign(x)*Math.expm1(Math.abs(x)*Math.log(256))/255;});}
export function relayTargets(ids,connected,force){return ids.filter(id=>force||!connected(id));}
export function makeSpeechCapture(ctx,stream,onPacket,isTalking){
 const source=ctx.createMediaStreamSource(stream),proc=ctx.createScriptProcessor(1024,1,1),silent=ctx.createGain();silent.gain.value=0;
 let samples=[],phase=0,sum=0,count=0;
 function flush(){if(samples.length){onPacket(encodeSpeech(samples));samples=[];}phase=sum=count=0;}
 proc.onaudioprocess=e=>{if(!isTalking()){samples=[];phase=sum=count=0;return;}const input=e.inputBuffer.getChannelData(0),rate=e.inputBuffer.sampleRate||ctx.sampleRate;
  for(let i=0;i<input.length;i++){sum+=input[i];count++;phase+=RELAY_RATE;if(phase>=rate){phase-=rate;samples.push(sum/count);sum=count=0;if(samples.length>=RELAY_PACKET){onPacket(encodeSpeech(samples));samples=[];}}}
 };
 source.connect(proc);proc.connect(silent);silent.connect(ctx.destination);
 return {flush,close(){proc.onaudioprocess=null;source.disconnect();proc.disconnect();silent.disconnect();samples=[];}};
}
export function playSpeech(ctx,encoded,previous=0){
 const samples=decodeSpeech(encoded);if(!samples?.length||ctx.state!=='running')return previous;
 const buffer=ctx.createBuffer(1,samples.length,RELAY_RATE);buffer.getChannelData(0).set(samples);
 const source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
 const now=ctx.currentTime,start=previous>now+.95?now+.03:Math.max(now+.025,previous||0);
 source.start(start);source.onended=()=>source.disconnect();return start+buffer.duration;
}
