// CONTER V97: compact, newest-wins movement transport. No credentials or combat results in packets.
export const MOTION_HZ=30, MOTION_TIMEOUT=350, MOTION_LABEL='conter-motion-v1';
const angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const valid=s=>s&&Array.isArray(s.p)&&s.p.length===3&&s.p.every(x=>Number.isFinite(x)&&Math.abs(x)<20000)&&Number.isFinite(s.yaw)&&Math.abs(s.yaw)<100000&&Number.isFinite(s.speed)&&s.speed>=0&&s.speed<=8&&Number.isFinite(s.moveAt)&&s.moveAt>=0&&Number.isSafeInteger(s.round)&&s.round>=0&&s.round<=0xffffffff&&Number.isSafeInteger(s.life)&&s.life>=0&&s.life<=0xffffffff;
export function encodeMotion(s){
 if(!valid(s))return null;
 const action=Number.isSafeInteger(s.shot)&&s.shot>=0&&s.shot<=0xffffffff&&Number.isInteger(s.weapon)&&s.weapon>=0&&s.weapon<=5;
 const buf=new ArrayBuffer(action?44:40),d=new DataView(buf);d.setUint8(0,1);d.setUint8(1,(s.duck?1:0)|(s.jump?2:0));if(action){d.setUint8(2,s.weapon);d.setUint8(3,s.reloading?1:0);d.setUint32(40,s.shot,true);}
 d.setFloat64(4,s.moveAt,true);for(let i=0;i<3;i++)d.setFloat32(12+i*4,s.p[i],true);d.setFloat32(24,s.yaw,true);d.setFloat32(28,s.speed,true);d.setUint32(32,s.round,true);d.setUint32(36,s.life,true);return buf;
}
export function decodeMotion(buf){
 if(!(buf instanceof ArrayBuffer)||![40,44].includes(buf.byteLength))return null;
 const d=new DataView(buf);if(d.getUint8(0)!==1||d.getUint8(1)>3)return null;
 const s={moveAt:d.getFloat64(4,true),p:[d.getFloat32(12,true),d.getFloat32(16,true),d.getFloat32(20,true)],yaw:d.getFloat32(24,true),speed:d.getFloat32(28,true),round:d.getUint32(32,true),life:d.getUint32(36,true),duck:!!(d.getUint8(1)&1),jump:!!(d.getUint8(1)&2)};if(buf.byteLength===44){if(d.getUint8(2)>5||d.getUint8(3)>1)return null;s.weapon=d.getUint8(2);s.reloading=!!d.getUint8(3);s.shot=d.getUint32(40,true);}return valid(s)?s:null;
}
export function sendMotion(channel,packet){
 if(!packet||channel?.readyState!=='open'||channel.bufferedAmount>1600)return false;
 try{channel.send(packet);return true;}catch{return false;}
}
export function pushMotion(buffer,s,now){
 if(!valid(s)||!Number.isFinite(now))return false;
 const last=buffer.samples?.at(-1);
 if(last&&s.moveAt<=last.moveAt)return false;
 // Prevent arbitrary discontinuities inside a single life, with room for vehicles and jumps.
 if(last&&now-buffer.at<800&&Math.hypot(...s.p.map((x,i)=>x-last.p[i]))>120+Math.min(800,s.moveAt-last.moveAt)*.9)return false;
 if(!last||now-buffer.at>800){buffer.samples=[];buffer.offset=now-s.moveAt;buffer.jitter=0;}
 else{
  const variation=Math.abs((now-buffer.at)-(s.moveAt-last.moveAt));
  buffer.jitter=(buffer.jitter||0)*.90+Math.min(180,variation)*.10;
  const observed=now-s.moveAt;
  buffer.offset=Math.min(observed,buffer.offset+Math.max(0,now-buffer.at)*.012);
 }
 buffer.at=now;buffer.samples.push({...s,p:s.p.slice()});if(buffer.samples.length>24)buffer.samples.shift();return true;
}
export function sampleMotion(buffer,now){
 const samples=buffer?.samples;if(!samples?.length||now-buffer.at>MOTION_TIMEOUT)return null;
 const delay=Math.max(50,Math.min(120,50+(buffer.jitter||0)*2.5)),time=now-buffer.offset-delay;
 while(samples.length>2&&samples[1].moveAt<=time)samples.shift();
 const a=samples[0],b=samples[1];if(!b||time<=a.moveAt)return a;
 const t=Math.max(0,Math.min(1,(time-a.moveAt)/Math.max(1,b.moveAt-a.moveAt)));
 const meta=t<.5?a:b;return {...meta,p:a.p.map((x,i)=>x+(b.p[i]-x)*t),yaw:a.yaw+angle(a.yaw,b.yaw)*t,speed:a.speed+(b.speed-a.speed)*t};
}

// Each bot record contains the authenticated room roster ID and the same 40-byte movement payload.
export function encodeBotMotion(rows){
 const records=[];for(const row of (rows||[]).slice(0,6)){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.id))continue;const packet=encodeMotion(row.state);if(packet)records.push({id:row.id,packet});}
 if(!records.length)return null;const width=records.every(r=>r.packet.byteLength===44)?60:56;const buf=new ArrayBuffer(4+records.length*width),u=new Uint8Array(buf);u[0]=2;u[1]=records.length;u[2]=width===60?1:0;
 records.forEach((r,i)=>{const off=4+i*width,hex=r.id.replace(/-/g,'');for(let j=0;j<16;j++)u[off+j]=parseInt(hex.slice(j*2,j*2+2),16);u.set(new Uint8Array(r.packet).subarray(0,width-16),off+16);});return buf;
}
export function decodeBotMotion(buf){
 if(!(buf instanceof ArrayBuffer)||buf.byteLength<60)return null;const u=new Uint8Array(buf),n=u[1],width=u[2]===1?60:56;if(u[0]!==2||u[2]>1||n<1||n>6||buf.byteLength!==4+width*n)return null;const rows=[];
 for(let i=0;i<n;i++){const off=4+i*width,hex=Array.from(u.slice(off,off+16),x=>x.toString(16).padStart(2,'0')).join(''),id=hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20),state=decodeMotion(buf.slice(off+16,off+width));if(!state)return null;rows.push({id,state});}return rows;
}
