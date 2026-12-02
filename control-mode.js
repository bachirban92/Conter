// CONTER — local arcade objective mode, independent of renderer.
export function createControlRound(sites){
 return {sites:sites.map(s=>({id:s.id,owner:null,progress:0,contested:false})),score:{CT:0,T:0},winner:null};
}
export function stepControlRound(state,occupancy,dt,remaining,limit=60){
 if(state.winner||!Number.isFinite(dt)||dt<0)return state;
 dt=Math.min(dt,.25);
 for(let i=0;i<state.sites.length;i++){
  const s=state.sites[i],o=occupancy[i]||{CT:0,T:0};
  s.contested=o.CT>0&&o.T>0;
  if(!s.contested&&(o.CT>0||o.T>0)){
   const sign=o.CT>0?1:-1;
   s.progress=Math.max(-1,Math.min(1,s.progress+sign*dt/4));
   if(s.owner==='CT'&&s.progress<=0||s.owner==='T'&&s.progress>=0)s.owner=null;
   if(s.progress>=1-1e-9){s.progress=1;s.owner='CT';}
   else if(s.progress<=-1+1e-9){s.progress=-1;s.owner='T';}
  }
  if(s.owner&&!s.contested)state.score[s.owner]+=dt;
 }
 if(state.score.CT>=limit||state.score.T>=limit||remaining<=0){
  const a=state.score.CT,b=state.score.T;
  state.winner=Math.abs(a-b)<1e-6?'DRAW':a>b?'CT':'T';
 }
 return state;
}
export function insideControlSite(p,site){return Math.abs(p[2]-site.p[2])<=40&&Math.hypot(p[0]-site.p[0],p[1]-site.p[1])<=site.radius;}
