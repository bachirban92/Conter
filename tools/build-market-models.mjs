// Publish same-origin, verified Poly Haven model packages. No runtime third-party requests.
import {readFile,mkdir,writeFile,rm,rename} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root='assets/market/models',stage=root+'/external-staging',dest=root+'/external';
const spec=JSON.parse(await readFile(root+'/external-spec.json','utf8'));
const hash=(b,algo='sha256')=>createHash(algo).update(b).digest('hex');
const headers={'User-Agent':'CONTER/90.2 (https://github.com/bachirban92/Conter)'};
const allowed=u=>{const x=new URL(u);if(x.protocol!=='https:'||!['api.polyhaven.com','dl.polyhaven.org'].includes(x.hostname))throw Error('Unapproved source '+u);return u;};
async function request(url){const r=await fetch(allowed(url),{headers,signal:AbortSignal.timeout(90000),redirect:'error'});if(!r.ok)throw Error('HTTP '+r.status+' '+url);return r;}
async function verified(info,limit){if(!Number.isInteger(info.size)||info.size<=0||info.size>limit||!/^[a-f0-9]{32}$/i.test(info.md5))throw Error('Invalid source metadata');const b=Buffer.from(await (await request(info.url)).arrayBuffer());if(b.length!==info.size||hash(b,'md5')!==info.md5.toLowerCase())throw Error('Source integrity failure '+info.url);return b;}
function safeUri(uri){if(typeof uri!=='string'||uri.includes(':')||uri.includes('\\')||uri.startsWith('/')||uri.split('/').some(x=>x==='..'||x==='.')||!/^[a-zA-Z0-9_./-]+$/.test(uri))throw Error('Unsafe dependency '+uri);return uri;}
await rm(stage,{recursive:true,force:true});await mkdir(stage,{recursive:true});
const manifest={version:1,complete:true,assets:{},errors:[]};
for(const asset of spec.assets){
 try{
  const meta=await (await request('https://api.polyhaven.com/files/'+asset.id)).json(),entry=meta.gltf?.[asset.resolution]?.gltf;
  if(!entry)throw Error('Requested glTF resolution unavailable');
  const jsonBytes=await verified(entry,asset.maxBytes),g=JSON.parse(jsonBytes);
  if(g.asset?.version!=='2.0'||!g.meshes?.length)throw Error('Invalid glTF');
  if((g.extensionsRequired||[]).some(x=>['KHR_draco_mesh_compression','EXT_meshopt_compression','KHR_texture_basisu'].includes(x)))throw Error('Decoder not bundled');
  const base=stage+'/'+asset.id;await mkdir(base,{recursive:true});
  let total=jsonBytes.length;const records=[];
  for(const uri of new Set([...g.buffers||[],...g.images||[]].map(x=>x.uri).filter(x=>x&&!x.startsWith('data:')))){
   const rel=safeUri(uri),info=entry.include?.[rel];if(!info)throw Error('Missing dependency metadata '+rel);
   const b=await verified(info,asset.maxBytes-total);total+=b.length;
   const target=path.join(base,rel);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,b);records.push({path:rel,bytes:b.length,sha256:hash(b)});
  }
  await writeFile(base+'/model.gltf',jsonBytes);records.push({path:'model.gltf',bytes:jsonBytes.length,sha256:hash(jsonBytes)});
  manifest.assets[asset.id]={path:'external/'+asset.id+'/model.gltf',source:'https://polyhaven.com/a/'+asset.id,author:asset.author,license:asset.license,resolution:asset.resolution,bytes:total,files:records};
 }catch(e){manifest.complete=false;manifest.errors.push(asset.id+': '+e.message);console.error(manifest.errors.at(-1));}
}
await writeFile(stage+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');
if(!manifest.complete){await writeFile(root+'/external-audit.json',JSON.stringify(manifest,null,2));throw Error('Incomplete bundle; existing published assets left unchanged');}
await rm(dest,{recursive:true,force:true});await rename(stage,dest);await writeFile(root+'/external-audit.json',JSON.stringify(manifest,null,2));
console.log(JSON.stringify(manifest,null,2));
