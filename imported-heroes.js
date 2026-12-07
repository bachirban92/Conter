import {readZip} from './hero-zip.js?v=1';
export const IMPORTED_HEROES={
 0:{name:'Spider-Man',file:'PC _ Computer - Marvel_ Ultimate Alliance - Playable Characters - Spider-Man (Classic).zip'},
 2:{name:'Hulk',file:'PC _ Computer - The Incredible Hulk - Characters - Classic Hulk.zip'},
6:{"name":"Bugs Bunny","file":"Mobile - Looney Tunes_ World of Mayhem - Bugs Bunny - Bugs Bunny.zip","profile":[0.001,1.336,0.33,0.735,0.691,0.69,0.684,0.58,0.12,0.17],"color":10067365},
7:{"name":"Daffy Duck","file":"Mobile - Looney Tunes_ World of Mayhem - Daffy Duck - Daffy Duck.zip","profile":[0,1.118,0.33,0.701,0.661,0.659,0.655,0.66,0.1,0.14],"color":3158073},
8:{"name":"Marvin the Martian","file":"Mobile - Looney Tunes_ World of Mayhem - Marvin the Martian - Marvin the Martian.zip","profile":[0,0.932,0.19,0.45,0.373,0.382,0.384,0.43,0.08,0.1],"color":5411141},
9:{"name":"Sylvester","file":"Mobile - Looney Tunes_ World of Mayhem - Sylvester - Sylvester.zip","profile":[0,1.103,0.32,0.777,0.678,0.699,0.676,0.5,0.1,0.14],"color":2434348},
10:{"name":"Wile E. Coyote","file":"Mobile - Looney Tunes_ World of Mayhem - Wile E. Coyote - Wile E. Coyote.zip","profile":[0,1.399,0.4,0.817,0.772,0.771,0.763,0.76,0.12,0.2],"color":11038780},
11:{"name":"Captain America","file":"Mobile - Captain America_ The Winter Soldier - Playable Characters - Captain America (Classic Suit).zip","profile":[-0.003,2.094,1.02,1.76,1.7,1.424,1.2,0.69,0.14,0.54],"color":2379144,"gltf":true},
12:{"name":"The Flash","file":"Mobile - Injustice_ Gods Among Us - Heroes - Flash (Injustice).zip","profile":[-0.001,1.889,0.94,1.62,1.509,1.348,1.235,0.77,0.11,0.49],"color":14889266},
13:{"name":"Venom","file":"Mobile - Marvel Future Fight - Villains - Venom (Classic).zip","profile":[0.043,2.362,1.17,1.98,1.85,1.688,1.36,0.856,0.18,0.6],"color":3289666},
14:{"name":"Wolverine","file":"PC _ Computer - X-Men_ The Official Game - Playable Characters - Wolverine (Comic).zip","profile":[-1.121,0.801,-0.11,0.503,0.337,0.199,0.127,1.176,0.14,-0.63],"color":14199337},
15:{"name":"Deadpool","file":"Xbox 360 - Marvel vs. Capcom 3 - Characters (Marvel) - Deadpool.zip","profile":[0.009,12.849,6,10.97,10.77,10.505,10.366,7.16,0.75,3.2],"color":10295336,"normal":"deadpool_tex01_nm.png"},
 16:{name:"Super Sonic",file:"PC _ Computer - Sonic Generations - Playable Characters - Super Sonic (Modern).zip",profile:[0.000224,1.272849,0.501910,0.683,0.65,0.65,0.65,0.563865,0.09,0.31],color:0xf6cb28,hedgehog:true},
 17:{name:"Sonic",file:"Wii - Sonic Unleashed - Characters - Sonic.zip",profile:[0,1.1035,0.435,0.69,0.65,0.65,0.65,0.5586,0.10,0.23],color:0x1755bd,hedgehog:true,sonicZUp:true}
};
const keys=['hips','torso','head','Leftarm','Leftfore','Lefthand','Leftthigh','Leftshin','Leftfoot','Rightarm','Rightfore','Righthand','Rightthigh','Rightshin','Rightfoot'];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
const decode=b=>new TextDecoder().decode(b);
function newProfile(T,index){
 const [bottom,top,hip,neck,shoulderY,elbowY,wristY,span,legX,kneeY]=IMPORTED_HEROES[index].profile,scale=1.8/(top-bottom),height=top-bottom,torso=neck-hip,hedgehog=!!IMPORTED_HEROES[index].hedgehog,cartoon=index>=6&&index<=10,armX=span*(hedgehog?.246:cartoon?.30:.27),elbowX=span*(hedgehog?.422:.58),handX=span*(hedgehog?.67:.80),headY=neck+Math.min((top-neck)*.22,height*.07);
 const raw={Hips:[0,hip,0],Neck:[0,neck,0],Head:[0,headY,0],HeadTop_End:[0,top,0]};
 for(const [side,sign] of [['Left',1],['Right',-1]]){raw[side+'Arm']=[sign*armX,shoulderY,0];raw[side+'ForeArm']=[sign*elbowX,elbowY,0];raw[side+'Hand']=[sign*handX,wristY,0];raw[side+'HandEnd']=[sign*span,wristY,0];raw[side+'UpLeg']=[sign*legX,hip-height*.025,0];raw[side+'Leg']=[sign*legX*1.08,kneeY,0];raw[side+'Foot']=[sign*legX*1.25,bottom+height*.05,0];raw[side+'Toe']=[sign*legX*1.25,bottom+height*.02,height*.075];}
 const transform=(x,y,z)=>new T.Vector3(-x*scale,(y-bottom)*scale,-z*scale),points=Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,transform(...v)])),segments={hips:['Hips','Neck'],torso:['Hips','Neck'],head:['Head','HeadTop_End']};
 for(const side of ['Left','Right'])for(const [part,a,b] of [['arm','Arm','ForeArm'],['fore','ForeArm','Hand'],['hand','Hand','HandEnd'],['thigh','UpLeg','Leg'],['shin','Leg','Foot'],['foot','Foot','Toe']])segments[side+part]=[side+a,side+b];
 return {points,segments,transform,scale,h:false,custom:{bottom,top,hip,neck,shoulderY,elbowY,wristY,span,legX,kneeY,height,torso,armX,elbowX,handX,cartoon,hedgehog}};
}
function newWeights(x,y,z,p,material,object){
 const c=p.custom,out=new Map(),side=x>=0?'Left':'Right',a=Math.abs(x),put=(k,w)=>{if(w>1e-6)out.set(k,(out.get(k)||0)+w);};
 if(c.hedgehog){
  if(material==='03___Default'){put('head',1);return out;}
  if(/_(head|mouth|nose|eye[LR])$/i.test(material)){put('head',1);return out;}
  if(/_shoes_/i.test(material)||(/_cloth$/i.test(material)&&y<c.bottom+c.height*.135)){put(side+'foot',1);return out;}
  if(/_cloth$/i.test(material)&&a>c.span*.65&&y>c.hip){put(side+'hand',1);return out;}
 }
 if(/head|helmet|ears/i.test(object)||/hair|eye/i.test(material)){put('head',1);return out;}
 if(c.cartoon&&z< -c.height*.28){put('hips',1);return out;}
 const head=smooth(c.neck-c.height*.035,c.neck+c.height*.055,y)*(1-smooth(c.armX*.95,c.armX*1.45,a));put('head',head);let remain=1-head;
 const arm=smooth(c.armX*.7,c.armX*1.38,a)*Math.max(smooth(c.hip+c.height*.01,c.hip+c.height*.13,y),smooth(c.span*.42,c.span*.57,a)*smooth(c.hip-c.height*.12,c.hip+c.height*.015,y));const aw=remain*arm;remain-=aw;
 const elbow=smooth(c.elbowX-c.span*.075,c.elbowX+c.span*.075,a),wrist=smooth(c.handX-c.span*.075,c.handX+c.span*.065,a);put(side+'arm',aw*(1-elbow));put(side+'fore',aw*elbow*(1-wrist));put(side+'hand',aw*elbow*wrist);
 const leg=1-smooth(c.hip-c.height*.055,c.hip+c.height*.055,y),lw=remain*leg;remain-=lw;const knee=1-smooth(c.kneeY-c.height*.045,c.kneeY+c.height*.055,y),ankle=1-smooth(c.bottom+c.height*.045,c.bottom+c.height*.11,y);put(side+'thigh',lw*(1-knee));put(side+'shin',lw*knee*(1-ankle));put(side+'foot',lw*knee*ankle);
 const torso=smooth(c.hip-c.height*.01,c.hip+c.height*.14,y);put('torso',remain*torso);put('hips',remain*(1-torso));return out;
}
export function includeHeroObject(index,name){return index<6||index>10||!/(angry|burned|busted|scared|carrot|_lod|helmet_flip)/i.test(name);}
function restProfile(T,index){
 if(IMPORTED_HEROES[index]?.profile)return newProfile(T,index);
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
 const profile=restProfile(T,index),axis=IMPORTED_HEROES[index]?.sonicZUp?([x,y,z])=>[x,-z,y]:v=>v,vs=[],uvs=[],ns=[],groups=new Map(),materialKeys=new Map();let name='default',object='';for(const [k,m] of materials)if(!materialKeys.has(m))materialKeys.set(m,k);
 const posIndex=(value,length)=>{const n=Number(value);return n<0?length+n:n-1;};
 function group(){const key=materialKeys.get(materials.get(name))||name;if(!groups.has(key))groups.set(key,{p:[],n:[],uv:[],si:[],sw:[],ids:[],normal:true});return groups.get(key);}
 for(const raw of obj.split(/\r?\n/)){const line=raw.trim();if(!line||line[0]==='#')continue;const p=line.split(/\s+/),type=p.shift();if(type==='v')vs.push(axis(p.slice(0,3).map(Number)));else if(type==='vt')uvs.push(p.slice(0,2).map(Number));else if(type==='vn')ns.push(axis(p.slice(0,3).map(Number)));else if(type==='o'||type==='g')object=p.join(' ');else if(type==='usemtl')name=p.join(' ');else if(type==='f'&&p.length>=3&&includeHeroObject(index,object)){const g=group();for(let j=1;j<p.length-1;j++)for(const token of [p[0],p[j],p[j+1]]){const [vi,ti,ni]=token.split('/'),v=vs[posIndex(vi,vs.length)],uv=uvs[posIndex(ti,uvs.length)],n=ns[posIndex(ni,ns.length)];if(!v||!v.every(Number.isFinite))throw Error('Invalid hero vertex');const q=profile.transform(...v);g.p.push(q.x,q.y,q.z);g.ids.push(posIndex(vi,vs.length));g.uv.push(uv?.[0]||0,uv?.[1]||0);if(n)g.n.push(-n[0],n[1],-n[2]);else{g.n.push(0,0,0);g.normal=false;}const weights=[...(profile.custom?newWeights(...v,profile,name,object):weightsFor(...v,profile.h,name))].sort((a,b)=>b[1]-a[1]).slice(0,4),total=weights.reduce((n,w)=>n+w[1],0)||1;for(let k=0;k<4;k++){g.si.push(weights[k]?keys.indexOf(weights[k][0]):0);g.sw.push(weights[k]?weights[k][1]/total:0);}}}}
 const averaged=new Map();for(const g of groups.values()){if(g.normal)continue;for(let i=0;i<g.ids.length;i+=3){const a=new T.Vector3().fromArray(g.p,i*3),b=new T.Vector3().fromArray(g.p,(i+1)*3),c=new T.Vector3().fromArray(g.p,(i+2)*3),n=b.sub(a).cross(c.sub(a));for(let k=0;k<3;k++){const id=g.ids[i+k];if(!averaged.has(id))averaged.set(id,new T.Vector3());averaged.get(id).add(n);}}}for(const n of averaged.values())n.normalize();const meshes=[];for(const [mat,g] of groups){if(!g.p.length)continue;const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(g.p,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));if(g.normal)geometry.setAttribute('normal',new T.Float32BufferAttribute(g.n,3));else{const normals=[];for(const id of g.ids){const n=averaged.get(id);normals.push(n.x,n.y,n.z);}geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));}geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(g.si,4));geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(g.sw,4));geometry.computeBoundingBox();geometry.computeBoundingSphere();meshes.push({geometry,material:materials.get(mat)||materials.get('default')});}
 if(!meshes.length)throw Error('No hero geometry');return {profile,meshes};
}
function materialFiles(text){const out=new Map();let m=null;for(const line of text.split(/\r?\n/)){const t=line.trim();if(t.startsWith('newmtl ')){m={};out.set(t.slice(7).trim(),m);}else if(m&&t.startsWith('map_Kd '))m.map=t.slice(7).trim();else if(m&&/^(?:map_Bump|map_bump|bump)\s/i.test(t))m.normal=t.split(/\s+/).pop();}return out;}
async function loadTexture(T,zip,name,srgb,signal){const base=name.replace(/\\/g,'/').split('/').pop().toLowerCase();const entry=[...zip].filter(([path])=>path.split('/').pop().toLowerCase()===base).sort((a,b)=>a[0].length-b[0].length)[0]?.[1];if(!entry)return null;const url=URL.createObjectURL(new Blob([entry.read()],{type:'image/png'}));let timer,onAbort,finished=false;try{const tex=await new Promise((resolve,reject)=>{const fail=()=>{finished=true;reject(Error('Character texture decode timed out: '+base));};onAbort=fail;if(signal?.aborted){fail();return;}signal?.addEventListener('abort',onAbort,{once:true});timer=setTimeout(fail,8000);new T.TextureLoader().load(url,t=>{if(finished){t.dispose();return;}finished=true;resolve(t);},undefined,e=>{if(!finished){finished=true;reject(e);}});});tex.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;tex.anisotropy=4;return tex;}finally{clearTimeout(timer);signal?.removeEventListener('abort',onAbort);URL.revokeObjectURL(url);}}
// Captain America ships as glTF (Z-up); use its original geometry with the shared combat rig.
export function gltfToHeroOBJ(json,bin){
 const mesh=json.meshes?.[0]?.primitives?.[0];if(!mesh)throw Error('Missing glTF mesh');
 const dv=new DataView(bin.buffer,bin.byteOffset,bin.byteLength),sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},types={5121:[1,'getUint8'],5123:[2,'getUint16'],5125:[4,'getUint32'],5126:[4,'getFloat32']};
 function read(id){const a=json.accessors[id],v=json.bufferViews[a.bufferView],n=sizes[a.type],type=types[a.componentType];if(!n||!type||a.sparse)throw Error('Unsupported glTF accessor');const [size,method]=type,stride=v.byteStride||n*size,offset=(v.byteOffset||0)+(a.byteOffset||0);return Array.from({length:a.count},(_,i)=>Array.from({length:n},(_,j)=>dv[method](offset+i*stride+j*size,true)));}
 const p=read(mesh.attributes.POSITION),norm=read(mesh.attributes.NORMAL),uv=read(mesh.attributes.TEXCOORD_0),indices=mesh.indices==null?p.map((_,i)=>[i]):read(mesh.indices),lines=['o captain_america','usemtl Classic'];
 for(const [x,y,z] of p)lines.push('v '+x+' '+z+' '+(-y));for(const [x,y,z] of norm)lines.push('vn '+x+' '+z+' '+(-y));for(const [u,v] of uv)lines.push('vt '+u+' '+(1-v));for(let i=0;i<indices.length;i+=3)lines.push('f '+indices.slice(i,i+3).map(([j])=>{const k=j+1;return k+'/'+k+'/'+k}).join(' '));return lines.join('\n');
}
export async function loadImportedHero(T,index){
 const spec=IMPORTED_HEROES[index];if(!spec)return null;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{const url=new URL('assets/characters/'+encodeURIComponent(spec.file),import.meta.url),res=await fetch(url,{signal:controller.signal});if(!res.ok)throw Error('Character archive HTTP '+res.status);const bytes=new Uint8Array(await res.arrayBuffer());if(bytes.length>20*1024*1024)throw Error('Character archive too large');const zip=readZip(bytes),materials=new Map(),cache=new Map(),textureCache=new Map();let objText,defs;
 if(spec.gltf){const entry=[...zip].find(([p])=>/\.gltf$/i.test(p)),bin=[...zip].find(([p])=>/\.bin$/i.test(p));if(!entry||!bin)throw Error('Missing glTF or binary');objText=gltfToHeroOBJ(JSON.parse(decode(entry[1].read())),bin[1].read());defs=new Map([['Classic',{map:'CaptainAmerica_Classic_Diff.png',normal:'CaptainAmerica_Classic_NM.png'}]]);}
 else{const obj=[...zip].find(([p])=>/\.obj$/i.test(p)),mtl=[...zip].find(([p])=>/\.mtl$/i.test(p));if(!obj||!mtl)throw Error('Missing OBJ or MTL');objText=decode(obj[1].read());defs=materialFiles(decode(mtl[1].read()));}
 const texture=(n,srgb)=>{if(!n)return Promise.resolve(null);const key=n+'|'+srgb;if(!textureCache.has(key))textureCache.set(key,loadTexture(T,zip,n,srgb,controller.signal));return textureCache.get(key);};
 for(const [name,def] of defs){const normal=def.normal||spec.normal,key=(def.map||'')+'|'+(normal||'');if(!cache.has(key)){const map=await texture(def.map,true),normalMap=await texture(normal,false),material=new T.MeshStandardMaterial({map,normalMap,color:0xffffff,roughness:.72,metalness:.02,side:T.DoubleSide});material.userData.conterSharedCharacter=true;cache.set(key,material);}materials.set(name,cache.get(key));}
 if(controller.signal.aborted)throw Error('Character download timed out');materials.set('default',new T.MeshStandardMaterial({color:spec.color||(index===2?0x719e41:0xc22438),roughness:.8}));return parseHeroOBJ(T,objText,index,materials);
 }finally{clearTimeout(timer);}
}
export function spawnImportedHero(T,asset){
 const root=new T.Group(),bones=keys.map(k=>{const b=new T.Bone();b.name=k;b.position.copy(asset.profile.points[asset.profile.segments[k][0]]);root.add(b);return b;});root.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones);
 for(const part of asset.meshes){const m=new T.SkinnedMesh(part.geometry,part.material);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;root.add(m);m.bind(skeleton,new T.Matrix4());}
 return {root,bones,skeleton,asset};
}
export function poseImportedHero(T,instance,points,headQ){
 const {asset,bones}=instance,{profile}=asset,rest=profile.points;
 // Reuse all retargeting vectors across frames; the geometry and rig remain unchanged.
 const scratch=instance.poseScratch||=( {current:Object.fromEntries(Object.keys(rest).map(k=>[k,new T.Vector3()])),rot:new T.Quaternion(),torsoQ:new T.Quaternion(),a:new T.Vector3(),b:new T.Vector3(),dir:new T.Vector3()} );
 const {current,rot,torsoQ,a,b,dir}=scratch;
 torsoQ.setFromUnitVectors(a.copy(rest.Neck).sub(rest.Hips).normalize(),b.copy(points.Neck).sub(points.Hips).normalize());
 current.Hips.copy(points.Hips);current.Hips.y+=rest.Hips.y-.91;
 current.Neck.copy(rest.Neck).sub(rest.Hips).applyQuaternion(torsoQ).add(current.Hips);
 current.Head.copy(rest.Head).sub(rest.Neck).applyQuaternion(torsoQ).add(current.Neck);
 current.HeadTop_End.copy(rest.HeadTop_End).sub(rest.Head).applyQuaternion(headQ).add(current.Head);
 const direction=(x,y,f,g)=>{dir.copy(points[y]).sub(points[x]);if(dir.lengthSq()<=.000001)dir.copy(rest[g]).sub(rest[f]);return dir.normalize();};
 const sameSide=Math.sign(points.LeftArm.x-points.RightArm.x)===Math.sign(rest.LeftArm.x-rest.RightArm.x);
 for(const side of ['Left','Right']){
  for(const [j,k,l,m] of [['Arm','ForeArm','Hand','HandEnd'],['UpLeg','Leg','Foot','Toe']]){
   const ka=side+j,kb=side+k,kc=side+l,kd=side+m,anchor=j==='Arm'?'Neck':'Hips',targetSide=sameSide?side:side==='Left'?'Right':'Left',ta=targetSide+j,tb=targetSide+k,tc=targetSide+l;
   current[ka].copy(rest[ka]).sub(rest[anchor]).applyQuaternion(torsoQ).add(current[anchor]);
   current[kb].copy(current[ka]).addScaledVector(direction(ta,tb,ka,kb),rest[ka].distanceTo(rest[kb]));
   current[kc].copy(current[kb]).addScaledVector(direction(tb,tc,kb,kc),rest[kb].distanceTo(rest[kc]));
   const end=j==='Arm'?direction(tb,tc,kc,kd):dir.copy(rest[kd]).sub(rest[kc]).applyQuaternion(torsoQ).normalize();
   current[kd].copy(current[kc]).addScaledVector(end,rest[kc].distanceTo(rest[kd]));
  }
 }
 for(let i=0;i<keys.length;i++){const k=keys[i],[x,y]=profile.segments[k],bone=bones[i];bone.position.copy(current[x]);if(k==='head')bone.quaternion.copy(headQ);else if(k==='hips'||k==='torso'||k.endsWith('foot'))bone.quaternion.copy(torsoQ);else{rot.setFromUnitVectors(a.copy(rest[y]).sub(rest[x]).normalize(),b.copy(current[y]).sub(current[x]).normalize());bone.quaternion.copy(rot);}}
 // The renderer updates the skeleton world matrices before drawing.
 return current[(sameSide?'Right':'Left')+'Hand'];
}
