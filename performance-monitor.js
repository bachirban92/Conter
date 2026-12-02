// CONTER V96.5 — bounded, allocation-free per-frame recording (while a test is active).
// Measures foreground requestAnimationFrame intervals, not GPU timing or network latency.
export function createPerformanceMonitor(duration=30000){
 const bins=new Uint32Array(251);let active=false,first=null,prev=null,frames=0,sum=0,worst=0,slow=0,stutters=0,minScale=Infinity,maxScale=0,result=null;
 function start(){bins.fill(0);active=true;first=prev=null;frames=sum=worst=slow=stutters=0;minScale=Infinity;maxScale=0;result=null;}
 function cancel(){active=false;first=prev=null;result=null;}
 function quantile(q){let count=0,target=Math.ceil(frames*q);for(let i=0;i<bins.length;i++){count+=bins[i];if(count>=target)return i===250?Math.max(250,worst):i;}return 0;}
 function sample(now,scale){
  if(!active||!Number.isFinite(now)||!Number.isFinite(scale)||scale<=0)return null;
  if(first===null){first=prev=now;minScale=maxScale=scale;return null;}
  const dt=now-prev;if(dt<=0)return null;prev=now;
  frames++;sum+=dt;worst=Math.max(worst,dt);if(dt>1000/30)slow++;if(dt>50)stutters++;
  bins[Math.min(250,Math.ceil(dt))]++;minScale=Math.min(minScale,scale);maxScale=Math.max(maxScale,scale);
  if(sum<duration)return null;
  active=false;result={seconds:sum/1000,frames,fps:frames*1000/sum,p95Ms:quantile(.95),p99Ms:quantile(.99),worstMs:worst,over33Pct:100*slow/frames,over50:stutters,minScale,maxScale};return result;
 }
 return {start,cancel,sample,get active(){return active},get seconds(){return sum/1000},get result(){return result}};
}
