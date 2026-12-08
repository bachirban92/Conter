// Map units: 40 units per metre. A vehicle position is the standing player origin (36 units above its supporting surface).
export const vehicleSpecs=[
 {id:'van',kind:'car',truck:true,name:'ARMY TRUCK',file:'military-cargo-truck.glb',origin:[372,328,36],yaw:-Math.PI/2,modelYaw:Math.PI,length:5.6,width:2.35,height:2.75,wheelbase:3.6,track:1.9,maxSpeed:7.5,reverse:3.2,accel:3.6,steer:1.30},
 {id:'bike',kind:'bike',name:'MOTORCYCLE',file:'blue-sport-bike-motorcycle.glb',origin:[-288,1968,36],yaw:-Math.PI/2,modelYaw:Math.PI,length:2.15,width:.93,height:1.47,wheelbase:1.48,track:0,maxSpeed:10,reverse:1.25,accel:4.2,steer:2.15}
];
export function vehiclePoint(p,yaw,side,forward){return [p[0]+40*(Math.cos(yaw)*side+Math.sin(yaw)*forward),p[1]+40*(-Math.sin(yaw)*side+Math.cos(yaw)*forward),p[2]];}
export function vehicleContains(v,p,padding=.27){const dx=(p[0]-v.p[0])/40,dy=(p[1]-v.p[1])/40,c=Math.cos(v.yaw),s=Math.sin(v.yaw);return p[2]>=v.p[2]-35&&p[2]<=v.p[2]+v.spec.height*40+20&&Math.abs(dx*c-dy*s)<v.spec.width/2+padding&&Math.abs(dx*s+dy*c)<v.spec.length/2+padding;}
export function vehicleOverlap(a,b){if(Math.abs(a.p[2]-b.p[2])>Math.max(a.spec.height,b.spec.height)*40+15)return false;const axes=v=>[[Math.cos(v.yaw),-Math.sin(v.yaw)],[Math.sin(v.yaw),Math.cos(v.yaw)]],aa=axes(a),bb=axes(b),dx=(a.p[0]-b.p[0])/40,dy=(a.p[1]-b.p[1])/40,r=(v,x,ax)=>Math.abs(x[0]*ax[0][0]+x[1]*ax[0][1])*v.spec.width/2+Math.abs(x[0]*ax[1][0]+x[1]*ax[1][1])*v.spec.length/2;return [...aa,...bb].every(x=>Math.abs(dx*x[0]+dy*x[1])<r(a,x,aa)+r(b,x,bb)+.04);}
export function findVehicleGround(p,canStand,up=20,down=28){let z=p[2],q=[p[0],p[1],z];while(z<=p[2]+up&&!canStand(q)){z+=2;q[2]=z;}if(z>p[2]+up)return null;while(z>=p[2]-down){q[2]=z-3;if(!canStand(q)){q[2]=z;for(let i=0;i<3;i++){q[2]--;if(!canStand(q)){q[2]++;return q;}}return q;}z-=3;}return null;}
export function vehicleSurface(v,next,yaw,canStand,compact=false){const center=findVehicleGround(next,canStand,20,26);if(!center)return null;const inset=v.spec.truck?(compact?.24:.14):0,half=v.spec.wheelbase/2-inset,track=Math.max(0,v.spec.track/2-(v.spec.truck?(compact?.36:.28):0)),front=[],back=[],left=[],right=[];const offsets=track?[-track,track]:[0];for(const side of offsets)for(const forward of [-half,half]){const p=vehiclePoint(center,yaw,side,forward);p[2]+=Math.tan(v.pitch||0)*forward*40;const q=findVehicleGround(p,canStand,60,60)||(v.spec.truck?findVehicleGround([p[0],p[1],center[2]],canStand,60,60):null);if(!q)return null;(forward>0?front:back).push(q[2]);if(side<0)left.push(q[2]);if(side>0)right.push(q[2]);}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;const pitch=Math.atan2(avg(front)-avg(back),half*80),roll=track?Math.atan2(avg(right)-avg(left),track*80):0;if(Math.abs(pitch)>.64||Math.abs(roll)>.48)return null;
 // Allow axle articulation at ramp toes and crests; bound support by local grade to retain wall rejection.
 const sideEdge=v.spec.truck?Math.max(.2,v.spec.width/2-(compact?.53:.36)):v.spec.width*.42, endEdge=v.spec.truck?Math.max(.3,v.spec.length/2-(compact?.54:.38)):v.spec.length*.43;
 for(const side of [-sideEdge,sideEdge])for(const forward of [-endEdge,endEdge]){const p=vehiclePoint(center,yaw,side,forward);p[2]+=Math.tan(pitch)*forward*40+Math.tan(roll)*side*40;const q=findVehicleGround(p,canStand,32,32);if(!q||Math.abs(q[2]-p[2])>30||Math.abs(q[2]-center[2])>Math.hypot(side,forward)*40*.70+6)return null;}
 // Additional edge-midpoint checks prevent narrow posts and wall edges entering between the four corners.
 for(const [side,forward] of [[0,-(v.spec.truck?endEdge:v.spec.length*.45)],[0,v.spec.truck?endEdge:v.spec.length*.45],[-(v.spec.truck?sideEdge:v.spec.width*.45),0],[v.spec.truck?sideEdge:v.spec.width*.45,0]]){
  const p=vehiclePoint(center,yaw,side,forward);p[2]+=Math.tan(pitch)*forward*40+Math.tan(roll)*side*40;
  const probe=[p[0],p[1],p[2]+4];if(!canStand(probe)){const q=findVehicleGround(p,canStand,32,32);if(!q||Math.abs(q[2]-p[2])>30||Math.abs(q[2]-center[2])>Math.hypot(side,forward)*40*.70+6)return null;}
 }
 return {p:center,pitch,roll};
}

// Recover only from an already-invalid outer footprint, toward a clear leading end.
export function truckEscapeSurface(v,next,yaw,canStand){
 if(!v.spec.truck||vehicleSurface(v,v.p,v.yaw,canStand))return null;
 const dx=next[0]-v.p[0],dy=next[1]-v.p[1],along=dx*Math.sin(v.yaw)+dy*Math.cos(v.yaw);
 if(Math.abs(along)<.001||Math.abs(Math.atan2(Math.sin(yaw-v.yaw),Math.cos(yaw-v.yaw)))>.025)return null;
 const support=vehicleSurface(v,next,yaw,canStand,true);if(!support)return null;
 const side=v.spec.width/2-.36,end=v.spec.length/2-.38,direction=Math.sign(along);
 const check=(p,angle,s,f,pitch,roll)=>{const q=vehiclePoint(p,angle,s,f);q[2]+=Math.tan(pitch)*f*40+Math.tan(roll)*s*40;const ground=findVehicleGround(q,canStand,32,32);return !!ground&&Math.abs(ground[2]-q[2])<=30;};
 for(const s of [-side,0,side])if(!check(support.p,yaw,s,end*direction,support.pitch,support.roll))return null;
 for(const [s,f] of [[-side,-end],[side,-end],[-side,end],[side,end],[-side,0],[side,0],[0,-end],[0,end]]){
  if(check(v.p,v.yaw,s,f,v.pitch||0,v.roll||0)&&!check(support.p,yaw,s,f,support.pitch,support.roll))return null;
 }
 return support;
}

// Sweep the oriented footprint along short arcs; never teleport through an obstacle or rotate through a wall.
export function sweepVehicle(v,dt,steer,canFit){
 const speed=v.speed,turn=steer*v.spec.steer*Math.min(1,Math.abs(speed)/(v.spec.truck?.65:1.4))*Math.sign(speed);
 const radius=Math.hypot(v.spec.length,v.spec.width)/2;
 const count=Math.max(1,Math.ceil((Math.abs(speed)+Math.abs(turn)*radius)*dt/.20));
 let p=v.p,yaw=v.yaw,pitch=v.pitch||0,roll=v.roll||0,blocked=false;
 if(Math.abs(speed)<.015)return {p,yaw,pitch,roll,speed:0,blocked};
 const h=dt/count;
 for(let i=0;i<count;i++){
  const attempt=(fraction,step=1)=>{const angle=yaw+turn*h*fraction*step,mid=(yaw+angle)/2;
   const next=[p[0]+Math.sin(mid)*speed*h*40*step,p[1]+Math.cos(mid)*speed*h*40*step,p[2]];
   const surface=canFit({...v,p,yaw,pitch,roll},next,angle);return surface?{...surface,yaw:angle}:null;};
  let result=attempt(1);
  // Reduce steering before stopping when the nose or tail sweeps into a nearby wall.
  if(!result&&Math.abs(turn)>1e-5)result=attempt(.45)||attempt(0);
  if(!result&&v.spec.truck)result=attempt(0,.5)||attempt(0,.25);
  if(!result){blocked=true;break;}
  ({p,yaw,pitch,roll}=result);
 }
 return {p,yaw,pitch,roll,speed:blocked?0:speed,blocked};
}

// Swept game collision footprint for occupants on foot; does not alter terrain physics.
export function vehicleContact(v,previous,p){const d=Math.hypot(v.p[0]-previous[0],v.p[1]-previous[1]);if(d<.2||Math.abs(p[2]-v.p[2])>55)return false;const n=Math.min(16,Math.max(1,Math.ceil(d/8)));for(let i=0;i<=n;i++){const t=i/n,q=previous.map((x,j)=>x+(v.p[j]-x)*t);if(vehicleContains({...v,p:q},p,.16))return true;}return false;}
export function vehiclePushDirection(v,p){const dx=p[0]-v.p[0],dy=p[1]-v.p[1],n=Math.hypot(dx,dy);return n>1?[dx/n,dy/n]:[Math.sin(v.yaw),Math.cos(v.yaw)];}
