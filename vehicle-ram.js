// Map units: 40 units/m. One second ballistic launch covers five metres on clear level ground.
export const RAM_DISTANCE=200,RAM_TIME=1,RAM_GRAVITY=520;
export function startRam(dx,dy){const n=Math.hypot(dx,dy);return n>.01?{x:dx/n,y:dy/n,left:RAM_TIME,vz:RAM_GRAVITY*RAM_TIME/2,travel:0}:null;}
export function advanceRam(p,k,dt,canMove){
 if(!k||k.left<=0)return {p,k:null,speed:0,landed:false};
 let q=p.slice(),remaining=Math.min(Math.max(0,dt),k.left),landed=false;
 while(remaining>1e-6){
  const h=Math.min(.0125,remaining);remaining-=h;const distance=Math.min(RAM_DISTANCE-k.travel,RAM_DISTANCE/RAM_TIME*h);
  const dz=k.vz*h-.5*RAM_GRAVITY*h*h;k.vz-=RAM_GRAVITY*h;
  if(dz>0){const up=[q[0],q[1],q[2]+dz];if(canMove(q,up))q=up;else k.vz=Math.min(0,k.vz);}
  if(distance>0){const next=[q[0]+k.x*distance,q[1]+k.y*distance,q[2]];if(canMove(q,next))q=next;k.travel+=distance;}
  if(dz<0){const down=[q[0],q[1],q[2]+dz];if(canMove(q,down))q=down;else{let lo=0,hi=1;for(let j=0;j<7;j++){const t=(lo+hi)/2;if(canMove(q,[q[0],q[1],q[2]+dz*t]))lo=t;else hi=t;}q=[q[0],q[1],q[2]+dz*lo];landed=true;}}
  k.left=Math.max(0,k.left-h);if(landed)break;
 }
 // After the intended flight, keep descending if the victim is above a lower surface.
 if(!landed&&k.left<=1e-6){if(!canMove(q,[q[0],q[1],q[2]-1.25]))landed=true;else if(k.vz<0){k.left=.10;k.travel=RAM_DISTANCE;}}
 return {p:q,k:landed?null:k,speed:Math.hypot(q[0]-p[0],q[1]-p[1])/40/Math.max(dt,.001),landed};
}
