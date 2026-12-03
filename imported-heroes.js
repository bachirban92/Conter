import {readZip} from './hero-zip.js?v=1';
export const IMPORTED_HEROES={
 0:{name:'Spider-Man',file:'PC _ Computer - Marvel_ Ultimate Alliance - Playable Characters - Spider-Man (Classic).zip'},
 2:{name:'Hulk',file:'PC _ Computer - The Incredible Hulk - Characters - Classic Hulk.zip'}
};
const keys=['hips','torso','head','Leftarm','Leftfore','Lefthand','Leftthigh','Leftshin','Leftfoot','Rightarm','Rightfore','Righthand','Rightthigh','Rightshin','Rightfoot'];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
const decode=b=>new TextDecoder().decode(b);
function restProfile(T,index){
 const h=index===2,centerZ=h?.035:0;
 const raw={Hips:[0,h?.79:.91,0],Neck:[0,h?1.47:1.52,h?.16:.01],Head:[0,h?1.53:1.57,h?.25:.035],HeadTop_End:[0,h?1.77:1.78,h?.25:.035]};
 for(const [side,sign] of [['Left',1],['Right',-1]]){
  raw[side+'Arm']=[sign*(h?.32:.195),h?1.43:1.48,h?.025:-.01];
  raw[side+'ForeArm']=[sign*(h?.58:.44),h?1.33:1.48,h?.19:-.015];
  raw[side+'Hand']=[sign*(h?.84:.67),h?1.33:1.46,h?.50:-.01];
  raw[side+'HandEnd']=[sign*(h?1.045:.81),h?1.30:1.46,h?.64:-.015];
  raw[side+'UpLeg']=[sign*(h?.15:.095),h?.77:.88,0];
  raw[side+'Leg']=[sign*(h?.25:.165),h?.40:.46,h?-.045:-.03];
  raw[side+'Foot']=[sign*(h?.30:.235),h?.085:.08,h?-.07:0];
  raw[side+'Toe']=[sign*(h?.32:.255),.035,h?.22:.15];
 }
 const scale=1.8/(h?1.777244:1.783026),bottom=h?-.003239:-.004309;
 const transform=(x,y,z)=>new T.Vector3(-x*scale,(y-bottom)*scale,-(z-centerZ)*scale);
 // OBJ faces +Z, whereas the CONTER actor faces -Z. Rotate 180 degrees.
 // Left in the source data is the character's left (negative actor X after conversion).
 const points=Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,transform(...v)]));
 const segments={hips:['Hips','Neck'],torso:['Hips','Neck'],head:['Head','HeadTop_End']};
 for(const side of ['Left','Right'])for(const [part,a,b] of [['arm','Arm','ForeArm'],['fore','ForeArm','Hand'],['hand','Hand','HandEnd'],['thigh','UpLeg','Leg'],['shin','Leg','Foot'],['foot','Foot','Toe']])segments[side+part]=[side+a,side+b];
 return {points,segments,transform,scale,h};
}
function weightsFor(x,y,z,h,material){
 const out=new Map(),put=(k,w)=>{if(w>1e-6)out.set(k,(out.get(k)||0)+w);},side=x>=0?'Left':'Right',a=Math.abs(x);
 if(/Hair|Eye/i.test(material)){put('head',1);return out;}
 const head=(1-smooth(h?.17:.10,h?.27:.15,a))*smooth(h?1.44:1.49,h?1.57:1.61,y);
 put('head',head);let remain=1-head;
 const arm=smooth(h?.24:.145,h?.42:.25,a)*smooth(h?1.03:1.23,h?1.23:1.37,y);
 const armW=remain*arm;remain-=armW;
 const elbow=smooth(h?.49:.39,h?.65:.49,a),wrist=smooth(h?.75:.61,h?.92:.73,a);
 put(side+'arm',armW*(1-elbow));put(side+'fore',armW*elbow*(1-wrist));put(side+'hand',armW*elbow*wrist);
 const leg=1-smooth(h?.64:.74,h?.83:.94,y),legW=remain*leg;remain-=legW;
 const knee=1-smooth(h?.32:.38,h?.48:.54,y),ankle=1-smooth(.065,.17,y);
 put(side+'thigh',legW*(1-knee));put(side+'shin',legW*knee*(1-ankle));put(side+'foot',legW*knee*ankle);
 const torso=smooth(h?.73:.85,h?.99:1.08,y);put('torso',remain*torso);put('hips',remain*(1-torso));return out;
}
export function parseHeroOBJ(T,obj,index,materials){
 const profile=restProfile(T,index),vs=[],uvs=[],ns=[],groups=new Map();let name='default';
 const posIndex=(value,length)=>{const n=Number(value);return n<0?length+n:n-1;};
 function group(){if(!groups.has(name))groups.set(name,{p:[],n:[],uv:[],si:[],sw:[],ids:[],normal:true});return groups.get(name);}
 for(const raw of obj.split(/\r?\n/)){const line=raw.trim();if(!line||line[0]==='#')continue;const p=line.split(/\s+/),type=p.shift();if(type==='v')vs.push(p.slice(0,3).map(Number));else if(type==='vt')uvs.push(p.slice(0,2).map(Number));else if(type==='vn')ns.push(p.slice(0,3).map(Number));else if(type==='usemtl')name=p.join(' ');else if(type==='f'&&p.length>=3){const g=group();for(let j=1;j<p.length-1;j++)for(const token of [p[0],p[j],p[j+1]]){const [vi,ti,ni]=token.split('/'),v=vs[posIndex(vi,vs.length)],uv=uvs[posIndex(ti,uvs.length)],n=ns[posIndex(ni,ns.length)];if(!v||!v.every(Number.isFinite))throw Error('Invalid hero vertex');const q=profile.transform(...v);g.p.push(q.x,q.y,q.z);g.ids.push(posIndex(vi,vs.length));g.uv.push(uv?.[0]||0,uv?.[1]||0);if(n)g.n.push(-n[0],n[1],-n[2]);else{g.n.push(0,0,0);g.normal=false;}const weights=[...weightsFor(...v,profile.h,name)].sort((a,b)=>b[1]-a[1]).slice(0,4),total=weights.reduce((n,w)=>n+w[1],0)||1;for(let k=0;k<4;k++){g.si.push(weights[k]?keys.indexOf(weights[k][0]):0);g.sw.push(weights[k]?weights[k][1]/total:0);}}}}
 const averaged=new Map();for(const g of groups.values()){if(g.normal)continue;for(let i=0;i<g.ids.length;i+=3){const a=new T.Vector3().fromArray(g.p,i*3),b=new T.Vector3().fromArray(g.p,(i+1)*3),c=new T.Vector3().fromArray(g.p,(i+2)*3),n=b.sub(a).cross(c.sub(a));for(let k=0;k<3;k++){const id=g.ids[i+k];if(!averaged.has(id))averaged.set(id,new T.Vector3());averaged.get(id).add(n);}}}for(const n of averaged.values())n.normalize();const meshes=[];for(const [mat,g] of groups){if(!g.p.length)continue;const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(g.p,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));if(g.normal)geometry.setAttribute('normal',new T.Float32BufferAttribute(g.n,3));else{const normals=[];for(const id of g.ids){const n=averaged.get(id);normals.push(n.x,n.y,n.z);}geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));}geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(g.si,4));geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(g.sw,4));geometry.computeBoundingBox();geometry.computeBoundingSphere();meshes.push({geometry,material:materials.get(mat)||materials.get('default')});}
 if(!meshes.length)throw Error('No hero geometry');return {profile,meshes};
}
function materialFiles(text){const out=new Map();let m=null;for(const line of text.split(/\r?\n/)){const t=line.trim();if(t.startsWith('newmtl ')){m={};out.set(t.slice(7).trim(),m);}else if(m&&t.startsWith('map_Kd '))m.map=t.slice(7).trim();else if(m&&t.startsWith('map_Bump '))m.normal=t.split(/\s+/).pop();}return out;}
async function loadTexture(T,zip,name,srgb){const entry=[...zip].find(([path])=>path.split('/').pop()===name)?.[1];if(!entry)return null;const url=URL.createObjectURL(new Blob([entry.read()],{type:'image/png'}));try{const tex=await new T.TextureLoader().loadAsync(url);tex.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;tex.anisotropy=4;return tex;}finally{URL.revokeObjectURL(url);}}
export async function loadImportedHero(T,index){
 const spec=IMPORTED_HEROES[index];if(!spec)return null;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{const url=new URL('assets/characters/'+encodeURIComponent(spec.file),import.meta.url),res=await fetch(url,{signal:controller.signal});if(!res.ok)throw Error('Hero archive HTTP '+res.status);const bytes=new Uint8Array(await res.arrayBuffer());if(bytes.length>20*1024*1024)throw Error('Hero archive too large');const zip=readZip(bytes),obj=[...zip].find(([p])=>/\.obj$/i.test(p)),mtl=[...zip].find(([p])=>/\.mtl$/i.test(p));if(!obj||!mtl)throw Error('Missing OBJ or MTL');const materials=new Map(),defs=materialFiles(decode(mtl[1].read()));for(const [name,def] of defs){const map=def.map?await loadTexture(T,zip,def.map,true):null;const normalMap=def.normal?await loadTexture(T,zip,def.normal,false):null;const material=new T.MeshStandardMaterial({map,normalMap,color:0xffffff,roughness:.72,metalness:.02,side:T.DoubleSide});material.userData.conterSharedCharacter=true;materials.set(name,material);}materials.set('default',new T.MeshStandardMaterial({color:index===2?0x719e41:0xc22438,roughness:.8}));return parseHeroOBJ(T,decode(obj[1].read()),index,materials);
 }finally{clearTimeout(timer);}
}
export function spawnImportedHero(T,asset){
 const root=new T.Group(),bones=keys.map(k=>{const b=new T.Bone();b.name=k;b.position.copy(asset.profile.points[asset.profile.segments[k][0]]);root.add(b);return b;});root.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones);
 for(const part of asset.meshes){const m=new T.SkinnedMesh(part.geometry,part.material);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;root.add(m);m.bind(skeleton,new T.Matrix4());}
 return {root,bones,skeleton,asset};
}
export function poseImportedHero(T,instance,points,headQ){
 const {asset,bones}=instance,{profile}=asset,rest=profile.points;
 const current={},rot=new T.Quaternion(),torsoQ=new T.Quaternion().setFromUnitVectors(rest.Neck.clone().sub(rest.Hips).normalize(),points.Neck.clone().sub(points.Hips).normalize());
 // Preserve the original mesh proportions while using the same motion directions as the animation rig.
 current.Hips=points.Hips.clone();current.Hips.y+=rest.Hips.y-.91;current.Neck=rest.Neck.clone().sub(rest.Hips).applyQuaternion(torsoQ).add(current.Hips);
 current.Head=rest.Head.clone().sub(rest.Neck).applyQuaternion(torsoQ).add(current.Neck);
 current.HeadTop_End=rest.HeadTop_End.clone().sub(rest.Head).applyQuaternion(headQ).add(current.Head);
 const direction=(a,b,fallback)=>{const v=points[b].clone().sub(points[a]);return v.lengthSq()>.000001?v.normalize():fallback.clone().normalize();};
 for(const side of ['Left','Right']){
  for(const [a,b,c,d] of [['Arm','ForeArm','Hand','HandEnd'],['UpLeg','Leg','Foot','Toe']]){
   const ka=side+a,kb=side+b,kc=side+c,kd=side+d,anchor=a==='Arm'?'Neck':'Hips';
   // Source and target left/right convention may differ; choose based on the actual rig shoulder sign.
   const other=side==='Left'?'Right':'Left',leftSign=Math.sign(points.LeftArm.x-points.RightArm.x),restSign=Math.sign(rest.LeftArm.x-rest.RightArm.x),targetSide=leftSign===restSign?side:other;
   const ta=targetSide+a,tb=targetSide+b,tc=targetSide+c;
   current[ka]=rest[ka].clone().sub(rest[anchor]).applyQuaternion(torsoQ).add(current[anchor]);
   current[kb]=current[ka].clone().addScaledVector(direction(ta,tb,rest[kb].clone().sub(rest[ka])),rest[ka].distanceTo(rest[kb]));
   current[kc]=current[kb].clone().addScaledVector(direction(tb,tc,rest[kc].clone().sub(rest[kb])),rest[kb].distanceTo(rest[kc]));
   const endDirection=a==='Arm'?direction(tb,tc,rest[kd].clone().sub(rest[kc])):rest[kd].clone().sub(rest[kc]).applyQuaternion(torsoQ).normalize();
   current[kd]=current[kc].clone().addScaledVector(endDirection,rest[kc].distanceTo(rest[kd]));
  }
 }
 for(let i=0;i<keys.length;i++){const k=keys[i], [a,b]=profile.segments[k],bone=bones[i];bone.position.copy(current[a]);if(k==='head')bone.quaternion.copy(headQ);else if(k==='hips'||k==='torso'||k.endsWith('foot'))bone.quaternion.copy(torsoQ);else{const from=rest[b].clone().sub(rest[a]).normalize(),to=current[b].clone().sub(current[a]).normalize();rot.setFromUnitVectors(from,to);bone.quaternion.copy(rot);}}
 instance.root.updateMatrixWorld(true);const right= Math.sign(points.RightArm.x-points.LeftArm.x)===Math.sign(rest.RightArm.x-rest.LeftArm.x)?'Right':'Left';return current[right+'Hand'];
}
