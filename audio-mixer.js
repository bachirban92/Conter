// One continuous mixer with bounded voices; no media-element restarts.
class ConterMixer extends AudioWorkletProcessor {
 constructor(){
  super();this.samples=new Map();this.voices=Array.from({length:12},()=>({data:null,p:0,step:1,l:0,r:0,priority:0}));this.enabled=true;
  this.port.onmessage=({data:m})=>{
   if(m.type==='samples'){for(const s of m.samples)this.samples.set(s.key,s);this.port.postMessage({type:'ready'});return;}
   if(m.type==='enable'){this.enabled=!!m.value;if(!this.enabled)for(const v of this.voices)v.data=null;return;}
   if(m.type!=='play'||!this.enabled)return;
   const s=this.samples.get(m.key);if(!s)return;
   let v=this.voices.find(v=>!v.data);
   const priority=m.priority||0;
   if(!v){v=this.voices.reduce((a,b)=>a.priority<=b.priority?a:b);if(v.priority>priority)return;}
   const pan=Math.max(-1,Math.min(1,m.pan||0)),vol=Math.max(0,Math.min(1,m.volume||0))*.78;
   v.data=s.data;v.p=0;v.step=s.rate/sampleRate*Math.max(.5,Math.min(2,m.rate||1));v.l=vol*Math.sqrt((1-pan)*.5);v.r=vol*Math.sqrt((1+pan)*.5);v.priority=priority;
  };
 }
 process(inputs,outputs){
  const out=outputs[0],l=out[0],r=out[1]||l;if(!l)return true;
  if(!this.enabled)return true;
  for(const v of this.voices){
   if(!v.data)continue;
   let p=v.p;const data=v.data,n=data.length;
   for(let i=0;i<l.length;i++){
    if(p>=n-1){v.data=null;break;}
    const j=p|0,f=p-j,x=data[j]+(data[j+1]-data[j])*f;
    l[i]+=x*v.l;if(r!==l)r[i]+=x*v.r;p+=v.step;
   }
   v.p=p;
  }
  for(let i=0;i<l.length;i++){l[i]=Math.max(-1,Math.min(1,l[i]));if(r!==l)r[i]=Math.max(-1,Math.min(1,r[i]));}
  return true;
 }
}
registerProcessor('conter-mixer',ConterMixer);
