// CONTER character asset pipeline. Geometry and PBR materials are shared; skeletons are independent.
import {GLTFLoader} from './vendor/GLTFLoader.js';
export const CHARACTER_ASSETS={rig:'assets/characters/soldier.glb',bodyParts:[0,1,2,3].map(i=>'assets/characters/tactical-'+i+'.b64'),height:1.8};
export function characterClip(state,speed,armed,dead,reload,fire){
 if(dead)return 'death';if(reload)return 'reload';if(fire)return 'shoot';if(state==='jump')return 'jump_loop';if(state==='duck')return speed>.12?'aim_crouch_walk':'aim_crouch_idle';if(speed>2.8)return 'aim_run';if(speed>.12)return 'aim_walk';return armed||state==='portrait'?'aim_idle':'idle';
}
const boneKey=n=>n.replace(/^mixamorig[:_]?/i,'').replace(/_\d+$/,'');
function bones(root){const out=new Map();root.traverse(o=>{if(o.isBone&&!out.has(boneKey(o.name)))out.set(boneKey(o.name),o);});return out;}
function cloneRig(root){
 const result=root.clone(true),a=[],b=[];root.traverse(o=>a.push(o));result.traverse(o=>b.push(o));const lookup=new Map(a.map((o,i)=>[o,b[i]]));
 for(let i=0;i<a.length;i++)if(a[i].isSkinnedMesh){const src=a[i],dst=b[i];dst.skeleton=src.skeleton.clone();dst.skeleton.bones=src.skeleton.bones.map(bone=>lookup.get(bone));dst.bind(dst.skeleton,src.bindMatrix);}
 return result;
}
function transferClips(T,src,dst,clips){
 src.updateMatrixWorld(true);dst.updateMatrixWorld(true);const s=bones(src),d=bones(dst),sh=s.get('Hips'),dh=d.get('Hips'),sf=s.get('LeftFoot'),df=d.get('LeftFoot');if(!sh||!dh||!sf||!df)throw Error('Incompatible humanoid rig');
 const pos=o=>o.getWorldPosition(new T.Vector3());const ratio=(pos(dh).y-pos(df).y)/(pos(sh).y-pos(sf).y);if(!Number.isFinite(ratio)||ratio<=0)throw Error('Invalid rig proportions');
 const convert=dh.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(sh.parent.getWorldQuaternion(new T.Quaternion())),srcMatrix=sh.parent.matrixWorld.clone(),dstInv=dh.parent.matrixWorld.clone().invert();
 return clips.map(c=>{const tracks=[];for(const t of c.tracks){const split=t.name.lastIndexOf('.'),key=boneKey(t.name.slice(0,split)),prop=t.name.slice(split+1),target=d.get(key);if(!target)continue;
 if(prop==='quaternion'){const v=t.values.slice(),q=new T.Quaternion();if(key==='Hips')for(let i=0;i<v.length;i+=4)q.fromArray(v,i).premultiply(convert).normalize().toArray(v,i);tracks.push(new T.QuaternionKeyframeTrack(target.name+'.quaternion',t.times.slice(),v));}
 else if(prop==='position'&&key==='Hips'){const v=t.values.slice(),p=new T.Vector3();for(let i=0;i<v.length;i+=3)p.fromArray(v,i).applyMatrix4(srcMatrix).multiplyScalar(ratio).applyMatrix4(dstInv).toArray(v,i);tracks.push(new T.VectorKeyframeTrack(target.name+'.position',t.times.slice(),v));}}
 return new T.AnimationClip(c.name,c.duration,tracks);});
}
async function loadBody(loader){const parts=await Promise.all(CHARACTER_ASSETS.bodyParts.map(async p=>{const r=await fetch(new URL(p,import.meta.url));if(!r.ok)throw Error('Character asset '+r.status);return r.text();}));const raw=atob(parts.join('').replace(/\s/g,'')),data=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);return loader.parseAsync(data.buffer,'');}
export async function createCharacterAssets(T){
 const loader=new GLTFLoader(),rig=await loader.loadAsync(new URL(CHARACTER_ASSETS.rig,import.meta.url).href);let body=rig,clips=rig.animations,source='rigged reserve';
 try{const tactical=await loadBody(loader),retargeted=transferClips(T,rig.scene,tactical.scene,rig.animations);if(!retargeted.find(c=>c.name==='aim_idle'&&c.tracks.length>10))throw Error('Animation transfer incomplete');body=tactical;clips=retargeted;source='textured tactical';}catch(e){console.warn('Tactical body fallback',e);}
 const template=body.scene,remove=[];template.traverse(o=>{if(o.isMesh&&/Headphone/i.test(o.material?.name||''))remove.push(o);});for(const o of remove)o.removeFromParent();
 template.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(template),top=bones(template).get('HeadTop_End'),height=(top?top.getWorldPosition(new T.Vector3()).y:bounds.max.y)-bounds.min.y;const scale=CHARACTER_ASSETS.height/height;if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid model bounds');
 const shared=new Map(),clipMap=new Map(clips.map(c=>[c.name,c]));for(const name of ['idle','aim_idle','aim_walk','aim_run','death'])if(!clipMap.get(name)?.tracks.length)throw Error('Missing '+name);
 function material(m,team){const key=m.uuid+team;if(shared.has(key))return shared.get(key);const c=m.clone();c.userData.conterSharedCharacter=true;c.envMapIntensity=.55;if(c.roughness!==undefined&&!c.roughnessMap)c.roughness=Math.max(.55,c.roughness);const n=m.name||'';
 if(team==='T'&&/Clothes|Fabric|Mil_Suit_R5$|GreenCap/i.test(n)){c.color.setHex(0xd0a45b);if(!m.map)c.color.multiplyScalar(.55);}else if(team==='T'&&!/Head$|Skin|Flesh|Glass/i.test(n)){c.color.multiply(new T.Color(0xc5b397));}else if(team==='CT'&&!m.map&&/Clothes|Fabric/i.test(n))c.color.setHex(0x4b6040);
 shared.set(key,c);return c;}
 function setTeam(actor,team){const v=actor.userData.character;v.team=team;for(const [mesh,original] of v.meshes)mesh.material=Array.isArray(original)?original.map(m=>material(m,team)):material(original,team);}
 function spawn(team){const actor=new T.Group(),model=cloneRig(template);model.scale.multiplyScalar(scale);model.position.y-=bounds.min.y*scale;model.rotation.y+=Math.PI;actor.add(model);const meshes=[];model.traverse(o=>{if(o.isMesh){meshes.push([o,o.material]);o.castShadow=true;o.receiveShadow=true;if(o.isSkinnedMesh){o.frustumCulled=false;}}});const mixer=new T.AnimationMixer(model);actor.userData.character={model,mixer,meshes,hand:bones(model).get('RightHand'),action:null,name:'',source,team,clipMap};setTeam(actor,team);return actor;}
 function pose(actor,dt,speed,state,now){const u=actor.userData,v=u.character,dead=u.fallAt!=null,reload=!dead&&u.reloadAt!=null&&now-u.reloadAt>=0&&now-u.reloadAt<(u.reloadDuration||1),fire=!dead&&u.kickAt!=null&&now-u.kickAt>=0&&now-u.kickAt<.12;const name=characterClip(state,speed,!!u.gun,dead,reload,fire),clip=clipMap.get(name)||clipMap.get('aim_idle');
 if(v.name!==clip.name){const next=v.mixer.clipAction(clip);next.reset();next.enabled=true;next.setEffectiveWeight(1);next.setEffectiveTimeScale(1);const once=['death','reload','shoot'].includes(clip.name);next.setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);next.clampWhenFinished=once;next.play();if(v.action&&v.action!==next)v.action.crossFadeTo(next,dead?.08:.13,false);v.action=next;v.name=clip.name;}
 v.action.setEffectiveTimeScale(reload?clip.duration/Math.max(.15,u.reloadDuration||1):name==='aim_walk'?Math.max(.65,Math.min(1.6,speed/1.6)):name==='aim_run'?Math.max(.7,Math.min(1.5,speed/3.5)):1);v.mixer.update(Math.max(0,dt));if(u.gun){u.gun.visible=!dead;if(!dead&&v.hand){actor.updateMatrixWorld(true);const p=actor.worldToLocal(v.hand.getWorldPosition(new T.Vector3()));p.z-=.09;u.gun.position.lerp(p,dt?Math.min(1,dt*24):1);}}}
 function reset(actor){const v=actor.userData.character;v.mixer.stopAllAction();v.name='';v.action=null;}
 function dispose(actor){const v=actor.userData.character;v.mixer.stopAllAction();v.mixer.uncacheRoot(v.model);v.model.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose();});v.model.removeFromParent();}
 return {spawn,pose,setTeam,reset,dispose,source};
}
