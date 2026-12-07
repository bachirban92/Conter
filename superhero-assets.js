// CONTER superhero roster. Original lightweight fan-style geometry, animated using the existing humanoid clips.
// Uploaded character models are loaded on demand; the hidden rig supplies shared animation.
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {IMPORTED_HEROES,loadImportedHero,spawnImportedHero,poseImportedHero} from './imported-heroes.js?v=96.7.55';
export const HEROES=[
 {name:'Spider-Man',primary:0xb91f2b,secondary:0x183b78,accent:0x17202b,kind:'spider',bulk:1},
 , // Retired hero ID; preserve Hulk's imported asset and network ID.
 {name:'Hulk',primary:0x65983e,secondary:0x493461,accent:0x263322,kind:'hulk',bulk:1.42},,,,
{"name":"Bugs Bunny","primary":10067365,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Daffy Duck","primary":3158073,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Marvin the Martian","primary":5411141,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Sylvester","primary":2434348,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Wile E. Coyote","primary":11038780,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Captain America","primary":2379144,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"The Flash","primary":14889266,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Venom","primary":3289666,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Wolverine","primary":14199337,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{"name":"Deadpool","primary":10295336,"secondary":3290172,"accent":12239296,"kind":"generic","bulk":1},
{name:"Super Sonic",primary:0xf6cb28,secondary:0xc82924,accent:0xffffff,kind:"generic",bulk:1},
{name:"Sonic",primary:0x1755bd,secondary:0xc82924,accent:0xffffff,kind:"generic",bulk:1}
];
const key=n=>n.replace(/^mixamorig[:_]?/i,'').replace(/_\d+$/,'');
function rigBones(root){const m=new Map();root.traverse(o=>{if(o.isBone&&!m.has(key(o.name)))m.set(key(o.name),o);});return m;}
const required=['Hips','Neck','Head','HeadTop_End','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];
export async function createHeroAssets(T,onReady=()=>{},selected=0){
 const imported=new Map(),pending=new Map(),failedAt=new Map();let lanes=[Promise.resolve(),Promise.resolve()],nextLane=0;
 function loadOne(id){if(imported.has(id))return Promise.resolve(imported.get(id));if(pending.has(id))return pending.get(id);if(!IMPORTED_HEROES[id]||(failedAt.has(id)&&Date.now()-failedAt.get(id)<15000))return Promise.resolve(null);const lane=nextLane++%lanes.length;const job=lanes[lane].then(()=>loadImportedHero(T,id)).then(model=>{if(model){imported.set(id,model);failedAt.delete(id);}else failedAt.set(id,Date.now());return model;}).catch(e=>{console.warn('Uploaded character unavailable: '+IMPORTED_HEROES[id].name,e);failedAt.set(id,Date.now());return null;}).finally(()=>pending.delete(id));lanes[lane]=job.then(()=>{});pending.set(id,job);return job;}
 // Start the selected model while the rig loads; never wait for optional model downloads.
 if(IMPORTED_HEROES[selected])loadOne(selected);
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.73,metalness:.08,side:T.DoubleSide});
 material.userData.conterSharedCharacter=true;
 const templates=new Map(),sphere=new T.SphereGeometry(1,20,14),axisY=new T.Vector3(0,1,0),one=new T.Vector3(1,1,1);
 const gunEuler=new T.Euler(),gunTarget=new T.Quaternion();const q=new T.Quaternion(),matrix=new T.Matrix4(),v0=new T.Vector3(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3();
 let rig=null,scale=1,minY=0,clipMap=new Map(),source='custom superhero geometry + procedural motion';
 try{
  let timer;const asset=await Promise.race([new GLTFLoader().loadAsync(new URL('assets/characters/soldier.glb',import.meta.url).href),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Hero rig download timed out')),12000);})]).finally(()=>clearTimeout(timer));
  const nodes=rigBones(asset.scene);if(required.some(n=>!nodes.has(n)))throw Error('Incomplete animation rig');
  asset.scene.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(asset.scene),top=nodes.get('HeadTop_End').getWorldPosition(new T.Vector3()).y;
  scale=1.8/(top-bounds.min.y);minY=bounds.min.y;if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid rig scale');
  clipMap=new Map(asset.animations.map(c=>[c.name,c]));if(!clipMap.has('aim_idle'))throw Error('Missing hero animations');
  rig=asset.scene;rig.traverse(o=>{if(o.isMesh)o.visible=false;});source='custom superhero geometry + existing skeletal animations';
 }catch(e){console.warn('Hero animation rig unavailable; using procedural motion',e);}
 function builder(){
  const positions=[],normals=[],colors=[];
  function add(geometry,color,position=[0,0,0],size=[1,1,1],rotation=[0,0,0]){
   const geo=geometry.index?geometry.toNonIndexed():geometry.clone();matrix.compose(new T.Vector3(...position),q.setFromEuler(new T.Euler(...rotation)),new T.Vector3(...size));geo.applyMatrix4(matrix);const p=geo.attributes.position,n=geo.attributes.normal,c=new T.Color(color);
   for(let i=0;i<p.count;i++){positions.push(p.getX(i),p.getY(i),p.getZ(i));normals.push(n.getX(i),n.getY(i),n.getZ(i));colors.push(c.r,c.g,c.b);}geo.dispose();
  }
  function ball(c,p,s,r){add(sphere,c,p,s,r);}
  function line(a,b,r,c){const d=new T.Vector3(...b).sub(new T.Vector3(...a));const len=d.length();if(len<.0001)return;const mid=new T.Vector3(...a).addScaledVector(d,.5);const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(axisY,d.normalize()));const geo=new T.CylinderGeometry(r,r,len,5);add(geo,c,mid.toArray(),[1,1,1],rot.toArray().slice(0,3));geo.dispose();}
  function polygon(points,c,p,s){const shape=new T.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();const geo=new T.ShapeGeometry(shape);add(geo,c,p,s);geo.dispose();}
  function finish(){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeBoundingSphere();return geo;}
  return {add,ball,line,polygon,finish};
 }
 function webbing(b,radii,center,rows=5){
  const [rx,ry,rz]=radii,[cx,cy,cz]=center,point=(a,t)=>[cx+Math.sin(a)*Math.sin(t)*rx,cy+Math.cos(t)*ry,cz-Math.cos(a)*Math.sin(t)*rz];
  for(let i=0;i<8;i++){const a=i*Math.PI/4;for(let j=1;j<9;j++)b.line(point(a,j*Math.PI/10),point(a,(j+1)*Math.PI/10),.0019,0x20232b);}
  for(let j=1;j<=rows;j++){const t=j*Math.PI/(rows+1);for(let i=0;i<24;i++)b.line(point(i*Math.PI/12,t),point((i+1)*Math.PI/12,t),.0017,0x20232b);}
 }
 function star(n=5){return Array.from({length:n*2},(_,i)=>{const a=Math.PI/2+i*Math.PI/n,r=i%2?.42:1;return [Math.cos(a)*r,Math.sin(a)*r];});}
 function makeTemplate(i){
  if(templates.has(i))return templates.get(i);const h=HEROES[i],k=h.kind,p=h.primary,s=h.secondary,a=h.accent,bulk=h.bulk,head=builder(),torso=builder(),hips=builder(),neck=builder(),arm=builder(),fore=builder(),hand=builder(),thigh=builder(),shin=builder(),foot=builder();
  // Each axial part uses normalized length; the animated skeleton determines its actual length.
  const w=.183*bulk,d=.102*bulk;torso.ball(p,[0,.51,0],[w,.61,d]);
  torso.ball(p,[-w*.51,.72,-.023],[w*.64,.31,d*.95]);torso.ball(p,[w*.51,.72,-.023],[w*.64,.31,d*.95]);
  torso.ball(k==='spider'?s:p,[0,.22,0],[w*.77,.29,d*.83]);
  hips.ball(k==='hulk'?s:k==='spider'?s:p,[0,-.035,0],[.135*bulk,.109,.103*bulk]);
  if(k!=='hulk'){hips.ball(k==='bat'?a:s,[0,.035,0],[.14*bulk,.032,.105*bulk]);}
  if(k==='spider'){
   webbing(torso,[w*1.01,.61,d*1.03],[0,.51,0],5);
   torso.ball(0x151d28,[0,.74,-d-.024],[.022,.095,.012]);for(let j=0;j<4;j++){const y=.59+j*.105;torso.line([0,y,-d-.035],[-.052,y+.06,-d-.025],.005,0x151d28);torso.line([0,y,-d-.035],[.052,y+.06,-d-.025],.005,0x151d28);}
  }
  if(k==='bat'){
   torso.ball(0x151a22,[0,.75,-d-.015],[.094,.16,.014]);
   torso.polygon([[-1,.4],[-.65,.25],[-.3,.65],[-.15,.2],[0,.44],[.15,.2],[.3,.65],[.65,.25],[1,.4],[.64,-.34],[.35,-.14],[0,-.62],[-.35,-.14],[-.64,-.34]],0xe3ba49,[0,.75,-d-.035],[.088,.19,1]);
  }
  if(k==='iron'){
   torso.ball(s,[0,.73,-d*.72],[w*.84,.27,.062]);torso.ball(p,[0,.38,-d*.65],[w*.7,.18,.058]);
   torso.ball(0x2b414d,[0,.72,-d-.058],[.046,.09,.012]);torso.ball(a,[0,.72,-d-.07],[.032,.065,.009]);
   for(const x of [-1,1])torso.line([x*.035,.42,-d-.025],[x*.13,.56,-d-.012],.006,s);
  }
  if(k==='captain')torso.polygon(star(),a,[0,.73,-d-.039],[.074,.17,1]);
  if(k==='super'){torso.polygon([[0,-1],[-1,.38],[-.72,1],[.72,1],[1,.38]],a,[0,.72,-d-.035],[.093,.18,1]);torso.polygon([[-.6,.5],[.6,.5],[.6,.16],[-.13,.16],[.4,-.15],[.3,-.49],[-.6,-.49],[-.6,-.2],[.03,-.2],[-.6,.12]],s,[0,.72,-d-.045],[.084,.16,1]);}
  if(k==='bat'||k==='super'){
   const cape=new T.BufferGeometry(),pts=[],ind=[];for(let y=0;y<=8;y++)for(let x=0;x<=12;x++){const t=y/8,u=x/12*2-1;pts.push(u*(.17+t*.09),.91-t*1.87,d+.018+t*.075+Math.cos(u*9)*.014*t);if(y&&x){const j=y*13+x;ind.push(j-14,j-1,j,j-14,j,j-13);}}cape.setAttribute('position',new T.Float32BufferAttribute(pts,3));cape.setIndex(ind);cape.computeVertexNormals();torso.add(cape,k==='bat'?0x161b25:s);cape.dispose();
  }
  if(k==='captain'){const shield=new T.CylinderGeometry(.205,.205,.023,32);for(const [r,c,z] of [[1,s,d+.042],[.80,a,d+.055],[.61,s,d+.068],[.38,p,d+.081]])torso.add(shield,c,[0,.47,z],[r,1,r],[Math.PI/2,0,0]);shield.dispose();torso.polygon(star(),a,[0,.47,d+.1],[.065,.065,1]);}
  const mask=k==='spider'||k==='bat'||k==='iron'||k==='captain',skin=k==='hulk'?p:0xb88a6c,hr=k==='hulk'?.102:.087,hy=k==='hulk'?.116:.108,hz=.091;
  head.ball(mask?(k==='bat'?s:p):skin,[0,0,0],[hr,hy,hz]);
  if(k==='spider'){
   webbing(head,[hr*1.018,hy*1.015,hz*1.02],[0,0,0],5);
   for(const side of [-1,1]){head.ball(0x101722,[side*.044,.024,-.075],[.042,.049,.02],[0,side*.20,side*-.28]);head.ball(0xf3f6f9,[side*.044,.024,-.088],[.032,.037,.013],[0,side*.20,side*-.28]);}
  }else if(k==='iron'){
   head.ball(s,[0,-.01,-.057],[.076,.091,.048]);
   for(const side of [-1,1]){head.ball(0x272d32,[side*.037,.027,-.097],[.028,.011,.012]);head.ball(a,[side*.037,.027,-.106],[.022,.005,.006]);}
   head.line([-.037,-.054,-.101],[.037,-.054,-.101],.004,0x28252a);
  }else{
   if(k==='bat'||k==='captain')head.ball(skin,[0,-.057,-.054],[.064,.046,.047]);
   if(k==='bat'){for(const side of [-1,1]){const ear=new T.ConeGeometry(.024,.092,8);head.add(ear,s,[side*.063,.119,.009],[1,1,.65],[0,0,-side*.13]);ear.dispose();}}
   if(k==='hulk'||k==='super'){head.ball(k==='hulk'?0x24311c:0x171a22,[0,.082,.014],[hr*1.03,.043,.083]);for(let j=0;j<5;j++)head.ball(k==='hulk'?0x24311c:0x171a22,[-.057+j*.027,.075,-.042],[.025,.032,.046]);}
   for(const side of [-1,1]){head.ball(k==='bat'?0x111722:0x4d3a32,[side*.034,.023,-.080],[.026,.013,.013],[0,0,side*-.16]);head.ball(0xe5e8df,[side*.034,.021,-.090],[.019,.007,.006]);if(k!=='bat')head.ball(k==='hulk'?0x435632:0x273d50,[side*.034,.021,-.096],[.006,.006,.003]);}
   if(k==='captain')head.polygon([[-1,-1],[0,1],[1,-1],[.55,-1],[0,.22],[-.55,-1]],a,[0,.076,-.081],[.024,.031,1]);
   if(!mask||k==='captain'||k==='bat'){head.ball(skin,[0,-.004,-.089],[.017,.022,.021]);head.line([-.031,-.056,-.092],[.031,-.056,-.092],.0035,k==='hulk'?0x36452d:0x5c3d30);}
  }
  neck.ball(mask?(k==='spider'?p:k==='iron'?s:k==='bat'?s:p):skin,[0,.5,0],[.058*bulk,.64,.054*bulk]);
  const armColor=k==='spider'?s:p,foreColor=k==='spider'||k==='iron'||k==='bat'||k==='captain'? (k==='spider'?p:k==='captain'?s:k==='bat'?s:p):p;
  arm.ball(armColor,[0,.48,0],[.075*bulk,.64,.069*bulk]);arm.ball(armColor,[0,.10,0],[.083*bulk,.27,.078*bulk]);
  fore.ball(foreColor,[0,.46,0],[.060*bulk,.64,.056*bulk]);if(k==='iron'||k==='bat')fore.ball(k==='iron'?s:0x222934,[0,.46,-.022],[.056*bulk,.45,.049*bulk]);
  hand.ball(k==='hulk'?p:foreColor,[0,.038,0],[.052*bulk,.074*bulk,.038*bulk]);hand.ball(k==='hulk'?p:foreColor,[-.032*bulk,.005,-.025],[.024*bulk,.044*bulk,.026*bulk]);
  thigh.ball(k==='hulk'?s:k==='spider'?s:p,[0,.46,0],[.089*bulk,.65,.082*bulk]);
  shin.ball(k==='hulk'?p:k==='super'||k==='captain'?s:k==='bat'?s:k==='spider'?p:p,[0,.47,0],[.062*bulk,.64,.065*bulk]);
  foot.ball(k==='hulk'?p:k==='spider'?p:k==='iron'?s:s,[0,-.015,-.060],[.061*bulk,.052*bulk,.115*bulk]);
  const result={head:head.finish(),torso:torso.finish(),hips:hips.finish(),neck:neck.finish(),arm:arm.finish(),fore:fore.finish(),hand:hand.finish(),thigh:thigh.finish(),shin:shin.finish(),foot:foot.finish()};templates.set(i,result);return result;
 }
 function createMesh(g){const m=new T.Mesh(g,material);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;return m;}
 // The arena can start even if a model or texture is slow. Spawn upgrades in place.
 if(imported.size)source+=' + '+imported.size+' uploaded textured heroes';
 function spawn(team,index=0){
  index=Number.isInteger(index)&&HEROES[index]?index:0;const actor=new T.Group(),visual=new T.Group(),parts={},importedModel=imported.has(index)?spawnImportedHero(T,imported.get(index)):null,template=importedModel?null:makeTemplate(index);actor.add(visual);if(importedModel)visual.add(importedModel.root);
  if(!importedModel){for(const name of ['head','torso','hips','neck']){parts[name]=createMesh(template[name]);visual.add(parts[name]);}
  for(const side of ['Left','Right'])for(const name of ['arm','fore','hand','thigh','shin','foot']){parts[side+name]=createMesh(template[name]);visual.add(parts[side+name]);}}
  let model=null,mixer=null,joints=null,rest=null,headRest=null;
  if(rig){model=rig.clone(true);model.scale.multiplyScalar(scale);model.position.y-=minY*scale;model.rotation.y+=Math.PI;actor.add(model);actor.updateMatrixWorld(true);joints=rigBones(model);const hips=joints.get('Hips').getWorldPosition(new T.Vector3());model.position.x-=hips.x;const f=joints.get('LeftFoot').getWorldPosition(new T.Vector3()).add(joints.get('RightFoot').getWorldPosition(new T.Vector3())).multiplyScalar(.5);model.position.z-=f.z;actor.updateMatrixWorld(true);headRest=joints.get('Head').getWorldQuaternion(new T.Quaternion()).invert();rest=[...joints.values()].map(b=>[b,b.position.clone(),b.quaternion.clone(),b.scale.clone()]);mixer=new T.AnimationMixer(model);}
  actor.userData.character={model,mixer,joints,rest,headRest,visual,parts,importedModel,index,team,name:'',action:null,clock:0,points:Object.fromEntries(required.map(n=>[n,new T.Vector3()])),inv:new T.Matrix4(),headQ:new T.Quaternion(),actorQ:new T.Quaternion()};actor.userData.heroIndex=index;pose(actor,0,0,'portrait',0);const v=actor.userData.character;if(!importedModel&&IMPORTED_HEROES[index]){v.loading=true;loadOne(index).then(asset=>{if(v.disposed)return;v.loading=false;if(asset){v.importedModel=spawnImportedHero(T,asset);v.visual.clear();v.visual.add(v.importedModel.root);v.parts={};pose(actor,0,v.lastSpeed||0,v.lastState||'auto',v.lastNow||0);}else v.loadFailed=true;onReady(index,!!asset);}).catch(e=>{v.loading=false;v.loadFailed=true;console.warn('Character visual upgrade failed',e);});}return actor;
 }
 function setTeam(actor,team){actor.userData.character.team=team;} // Team markers are independent of the selected character.
 function fallback(v,speed,state,dead){const p=v.points,phase=v.clock*(speed>2.8?10:6),walk=Math.min(1,speed/2),duck=state==='duck'?.28:0,bob=Math.abs(Math.sin(phase))*.035*walk;
  p.Hips.set(0,.91-duck+bob,0);p.Neck.set(0,1.50-duck+bob,0);p.Head.set(0,1.57-duck+bob,0);p.HeadTop_End.set(0,1.80-duck+bob,0);
  for(const [side,sign] of [['Left',1],['Right',-1]]){const stride=Math.sin(phase)*walk*sign;p[side+'Arm'].set(sign*.19,1.43-duck+bob,0);p[side+'ForeArm'].set(sign*.22,1.19-duck+bob,state==='portrait'?0:-.12);p[side+'Hand'].set(sign*.18,.98-duck+bob,state==='portrait'?0:-.35);p[side+'UpLeg'].set(sign*.095,.87-duck+bob,0);p[side+'Leg'].set(sign*.10,.48-duck*.5,-stride*.15);p[side+'Foot'].set(sign*.11,.095, stride*.24);}
  v.visual.rotation.z=dead?Math.PI*.49:0;v.visual.position.y=dead?.13:0;
 }
 function place(v){const p=v.points,o=v.parts;
  function segment(mesh,a,b){v0.copy(b).sub(a);const len=Math.max(.015,v0.length());mesh.position.copy(a);mesh.quaternion.setFromUnitVectors(axisY,v0.multiplyScalar(1/len));mesh.scale.set(1,len,1);}
  segment(o.torso,p.Hips,p.Neck);o.hips.position.copy(p.Hips);o.hips.quaternion.copy(o.torso.quaternion);segment(o.neck,p.Neck,p.Head);v1.copy(p.HeadTop_End).sub(p.Head);o.head.position.copy(p.Head).addScaledVector(v1,.46);o.head.quaternion.copy(v.headQ);o.head.scale.copy(one);
  for(const side of ['Left','Right']){segment(o[side+'arm'],p[side+'Arm'],p[side+'ForeArm']);segment(o[side+'fore'],p[side+'ForeArm'],p[side+'Hand']);o[side+'hand'].position.copy(p[side+'Hand']);o[side+'hand'].quaternion.copy(o[side+'fore'].quaternion);segment(o[side+'thigh'],p[side+'UpLeg'],p[side+'Leg']);segment(o[side+'shin'],p[side+'Leg'],p[side+'Foot']);o[side+'foot'].position.copy(p[side+'Foot']);o[side+'foot'].quaternion.copy(o.hips.quaternion);}
 }
 function pose(actor,dt,speed,state,now){
  const u=actor.userData,v=u.character,dead=u.fallAt!=null;v.lastSpeed=speed;v.lastState=state;v.lastNow=now;v.clock+=Math.max(0,dt);
  if(v.mixer){
   if(state==='portrait'){v.mixer.stopAllAction();v.name='portrait';v.action=null;for(const [b,p,q,s] of v.rest){b.position.copy(p);b.quaternion.copy(q);b.scale.copy(s);}}
   else{const reload=!dead&&u.reloadAt!=null&&now-u.reloadAt>=0&&now-u.reloadAt<(u.reloadDuration||1),fire=!dead&&u.kickAt!=null&&now-u.kickAt>=0&&now-u.kickAt<.12;const moving=speed>(v.moving?.10:.20),running=speed>(v.running?2.55:2.95);v.moving=moving;v.running=running;const name=dead?'death':reload?'reload':state==='jump'?'jump_loop':state==='duck'?(moving?'aim_crouch_walk':'aim_crouch_idle'):moving?(running?'aim_run':'aim_walk'):fire?'shoot':u.gun?'aim_idle':'idle';const clip=clipMap.get(name)||clipMap.get('aim_idle');if(v.name!==clip.name){const next=v.mixer.clipAction(clip);next.reset();next.enabled=true;next.setEffectiveWeight(1);const once=['death','reload','shoot'].includes(name);next.setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);next.clampWhenFinished=once;next.play();if(v.action&&v.action!==next)v.action.crossFadeTo(next,.12,false);v.action=next;v.name=clip.name;}v.action.setEffectiveTimeScale(reload?clip.duration/Math.max(.15,u.reloadDuration||1):name==='aim_walk'?Math.max(.65,Math.min(1.6,speed/1.6)):name==='aim_run'?Math.max(.7,Math.min(1.5,speed/3.5)):1);v.mixer.update(Math.max(0,dt));}
   actor.updateWorldMatrix(true,false);v.model.updateMatrixWorld(true);v.inv.copy(actor.matrixWorld).invert();for(const n of required)v.points[n].setFromMatrixPosition(v.joints.get(n).matrixWorld).applyMatrix4(v.inv);
   v.actorQ.setFromRotationMatrix(matrix.extractRotation(actor.matrixWorld)).invert();v.headQ.setFromRotationMatrix(matrix.extractRotation(v.joints.get('Head').matrixWorld));v.headQ.premultiply(v.actorQ).multiply(v.headRest).normalize();
   if(state==='portrait'){v.headQ.identity();const p=v.points;for(const [side,sign] of [['Left',1],['Right',-1]]){const a=p[side+'Arm'];p[side+'ForeArm'].copy(a).add(new T.Vector3(sign*.065,-.24,0));p[side+'Hand'].copy(p[side+'ForeArm']).add(new T.Vector3(sign*.02,-.24,-.015));}}
  }else{fallback(v,speed,state,dead);v.headQ.identity();}
  const importedHand=v.importedModel?poseImportedHero(T,v.importedModel,v.points,v.headQ):null;if(!v.importedModel)place(v);if(u.gun){u.gun.visible=!dead;if(!dead){v3.copy(importedHand||v.points.RightHand);const age=now-(u.kickAt??-100),kick=age>=0&&age<.18?Math.sin(Math.PI*age/.18)*.055:0;v3.z-=.07-kick;const blend=dt?1-Math.exp(-dt*30):1;u.gun.position.lerp(v3,blend);const reloadAge=now-(u.reloadAt??-100),reloadTilt=reloadAge>=0&&reloadAge<(u.reloadDuration||1)?Math.sin(Math.PI*reloadAge/(u.reloadDuration||1))*.22:0;gunEuler.set(-kick*2+reloadTilt,0,u.gun.userData.heldGrenade?.15:0);gunTarget.setFromEuler(gunEuler);u.gun.quaternion.slerp(gunTarget,blend);}}
 }
 function reset(actor){const v=actor.userData.character;v.mixer?.stopAllAction();v.name='';v.action=null;v.moving=false;v.running=false;v.visual.rotation.set(0,0,0);v.visual.position.set(0,0,0);}
 function dispose(actor){const v=actor.userData.character;v.disposed=true;v.mixer?.stopAllAction();if(v.mixer&&v.model)v.mixer.uncacheRoot(v.model);v.model?.removeFromParent();v.importedModel?.skeleton.dispose();v.visual.removeFromParent();}
 return {spawn,pose,setTeam,reset,dispose,source,imported:[...imported.keys()]};
}
