// node tools/build-market-assets.mjs — run on a network-enabled machine.
import {readFile,writeFile,mkdir,rm,rename} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root='assets/market',spec=JSON.parse(await readFile(root+'/spec.json','utf8')),stage=root+'/.stage';
const report={version:spec.version,complete:false,bytes:0,materials:{},errors:[]};
await rm(stage,{recursive:true,force:true});await mkdir(stage,{recursive:true});
const digest=(b,alg)=>createHash(alg).update(b).digest('hex');
async function get(url){const u=new URL(url);if(u.protocol!=='https:'||!['api.polyhaven.com','dl.polyhaven.org'].includes(u.hostname))throw Error('Unexpected asset host');const r=await fetch(u,{signal:AbortSignal.timeout(45000),headers:{'User-Agent':'CONTER-market-asset-builder/1'}});if(!r.ok)throw Error('HTTP '+r.status+' '+u.pathname);return r;}
function dimensions(b){if(b[0]!==255||b[1]!==216)throw Error('Not JPEG');for(let p=2;p+8<b.length;){if(b[p++]!==255)throw Error('Invalid JPEG marker');while(b[p]===255)p++;let m=b[p++];if(m===217||m===218)break;let n=b.readUInt16BE(p);if(n<2||p+n>b.length)throw Error('Invalid JPEG segment');if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m))return [b.readUInt16BE(p+5),b.readUInt16BE(p+3)];p+=n}throw Error('JPEG dimensions absent');}
for(const [key,q] of Object.entries(spec.materials)){try{
 const meta=await (await get('https://api.polyhaven.com/files/'+q.asset)).json(),maps={};
 for(const map of spec.maps){const alias={diff:'Diffuse',nor_gl:'nor_gl',rough:'Rough'}[map];const group=Object.entries(meta).find(([k])=>k.toLowerCase()===alias.toLowerCase()||k.toLowerCase()===map)?.[1];const source=group?.['1k']?.jpg;if(!source?.url)throw Error('Missing 1k JPEG: '+map);
 const r=await get(source.url),b=Buffer.from(await r.arrayBuffer());if(b.length>4*1024*1024||report.bytes+b.length>spec.maxBytes)throw Error('Size budget exceeded');
 if(source.size&&source.size!==b.length)throw Error('Catalog size mismatch');if(source.md5&&digest(b,'md5')!==source.md5.toLowerCase())throw Error('Catalog checksum mismatch');
 const [w,h]=dimensions(b);if(Math.max(w,h)!==1024||Math.min(w,h)<256)throw Error('Unexpected dimensions '+w+'x'+h);
 const filename=key+'-'+map+'.jpg';await writeFile(stage+'/'+filename,b);report.bytes+=b.length;maps[map]={path:'assets/market/bundle/'+filename,bytes:b.length,sha256:digest(b,'sha256'),width:w,height:h,source:source.url};
 }
 report.materials[key]={asset:q.asset,meters:q.meters,license:spec.license,maps};
 }catch(e){report.errors.push({key,error:String(e.message||e)});console.error(key,e.message);}}
report.complete=Object.keys(report.materials).length===Object.keys(spec.materials).length&&report.errors.length===0;
await writeFile(root+'/audit.json',JSON.stringify(report,null,2)+'\n');
if(!report.complete){console.error('Bundle rejected; previous published manifest untouched');process.exitCode=1;}else{await rm(root+'/bundle',{recursive:true,force:true});await rename(stage,root+'/bundle');await writeFile(root+'/manifest.json',JSON.stringify(report,null,2)+'\n');console.log('Verified material bundle:',report.bytes,'bytes');}
