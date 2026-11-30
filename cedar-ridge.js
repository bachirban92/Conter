// CONTER Cedar Ridge — original fictional mountain estate.
export const cedarRidge=(()=>{
const S=[],W=[],stairs=[],trees=[],R=14;
const ground=y=>y<=-640?0:y< -160?Math.floor((y+640)/24)*4:y<=160?80:y<640?80+Math.floor((y-160)/24)*4:160;
const add=(x,y,w,d,h,b,k='stone')=>{let q={x,y,w,d,h,b,k};S.push(q);return q};
const door=(a=0,w=96)=>[a,w,0,91],win=(a=0,w=68)=>[a,w,42,93];
function wall(x,y,len,axis,b,h,k,gaps=[]){let cursor=-len/2;function seg(a,c,z,hh){if(c-a>.01&&hh>.01)add(x+(axis==='x'?(a+c)/2:0),y+(axis==='y'?(a+c)/2:0),axis==='x'?c-a:12,axis==='y'?c-a:12,hh,b+z,k)}
for(const [at,w,lo,hi] of [...gaps].sort((a,c)=>a[0]-c[0])){let a=at-w/2,c=at+w/2;seg(cursor,a,0,h);seg(a,c,0,lo);seg(a,c,hi,h-hi);if(lo>0)W.push({x:x+(axis==='x'?at:0),y:y+(axis==='y'?at:0),w,axis,b:b+lo,h:hi-lo});cursor=c}seg(cursor,len/2,0,h)}
function shell(x,y,w,d,b,h,k,o){wall(x,y-d/2,w,'x',b,h,k,o.s||[]);wall(x,y+d/2,w,'x',b,h,k,o.n||[]);wall(x-w/2,y,d,'y',b,h,k,o.w||[]);wall(x+w/2,y,d,'y',b,h,k,o.e||[])}
// V73: bespoke contemporary mountain lodge, with full-height glazing and deep overhangs.
const glazed=(at,w)=>[at,w,5,99];
shell(-220,830,432,272,160,108,'villa',{s:[door(-139,100),glazed(-14,116),glazed(132,104)],n:[door(70),win(-110)],w:[door()],e:[door()]});
add(-234,694,116,3,94,165,'archglass');add(-88,694,104,3,94,165,'archglass');
wall(-220,830,250,'y',160,108,'plaster',[door(-20,104)]);wall(-106,865,210,'x',160,108,'plaster',[door(30,100)]);
add(-220,830,432,272,8,264,'floor');
shell(-220,830,432,272,272,104,'villa',{s:[door(-139,100),glazed(-14,116),glazed(132,104)],n:[win(-95),win(95)],w:[door()],e:[win()]});
add(-234,694,116,3,94,277,'archglass');add(-88,694,104,3,94,277,'archglass');
wall(-220,830,245,'y',272,104,'plaster',[door(0,104)]);add(-220,811,484,330,12,376,'flat');
add(-220,654,432,80,8,264,'floor');
add(-380,614,112,3,35,272,'archglass');add(-241,614,166,3,35,272,'archglass');add(-72,614,136,3,35,272,'archglass');
function stair(x,y,dir){for(let i=0;i<9;i++)stairs.push(add(x+dir*i*32,y,32,80,(i+1)*12,160,'floor'))}
stair(292,654,-1);add(12,654,28,80,112,160,'floor');stair(-720,830,1);add(-444,830,32,80,112,160,'floor');
shell(-440,-840,264,216,0,104,'old',{s:[door(32),win(-78)],n:[door(-36)],w:[win()],e:[door()]});add(-440,-840,280,232,8,104,'roof');wall(-440,-840,202,'y',0,104,'plaster',[door()]);
shell(555,-820,352,224,0,120,'concrete',{s:[door(0,194)],n:[door(-96)],w:[door()],e:[win(0,100)]});add(555,-820,368,240,10,120,'flat');wall(655,-820,190,'y',0,100,'concrete',[door()]);
shell(666,0,224,208,80,104,'plaster',{s:[door()],n:[door()],w:[door(0,128)],e:[win()]});add(666,0,240,224,8,184,'flat');
// Infinity terrace immediately in front of the hero villa, with walkable timber surround.
add(-220,492,416,196,32,116,'deck');add(-220,480,268,98,2,148,'water');
for(const s of [-1,1]){add(-220,480+s*52,282,7,5,148,'poolrim');add(-220+s*137,480,7,104,5,148,'poolrim')}
for(let i=0;i<3;i++){add(-220,370+i*20,110,20,8+i*10,116,'floor')}
add(-220,591,128,12,6,148,'floor');add(-400,574,64,23,30,148,'planter');add(-40,574,64,23,30,148,'planter');
// Outdoor sofas and low terrace tables are physical cover.
add(-380,438,44,76,31,148,'sofa');add(-58,438,44,76,31,148,'sofa');
for(const [y,a,c] of [[-576,-930,-380],[-576,-250,150],[-576,350,830],[-120,-1010,-550],[-120,-420,-155],[-120,40,140],[196,-1040,-650],[196,-515,-130],[196,35,180],[568,-1050,-810],[568,-670,-450],[568,200,425],[568,570,875]])wall((a+c)/2,y,c-a,'x',ground(y),42,'old');
for(const [x,y,w,d] of [[-790,-320,76,54],[-520,-345,56,84],[-300,30,100,42],[-760,130,110,52],[-480,470,88,44],[120,420,56,64],[890,390,68,56],[840,-390,88,48],[100,-910,84,56],[-780,-960,64,52]])add(x,y,w,d,40,ground(y),'planter');
add(340,872,158,76,64,160,'van');add(655,-470,120,58,45,ground(-470),'car');add(-220,-900,108,52,44,0,'car');
for(const [x,y,w,d,h,b,k] of [[-350,884,108,30,38,160,'wood'],[-330,790,80,44,33,160,'sofa'],[-100,914,98,32,40,160,'wood'],[-105,785,58,42,34,160,'wood'],[-345,895,90,52,30,272,'bed'],[-98,887,84,52,30,272,'bed'],[-350,767,34,62,56,272,'wood'],[-520,-875,70,36,34,0,'sofa'],[-365,-890,62,40,32,0,'bed'],[476,-895,84,28,42,0,'wood'],[710,-885,58,34,58,0,'crate'],[710,64,58,30,42,80,'wood'],[695,-870,38,38,40,0,'crate'],[125,870,52,48,40,160,'crate']])add(x,y,w,d,h,b,k);
for(const [x,y,w,d,h] of [[-1000,-770,76,66,60],[-950,-220,72,92,82],[-690,280,70,54,54],[-940,420,80,70,85],[990,-130,80,74,74],[910,730,76,72,66],[-825,990,66,60,57],[1000,-970,82,68,65],[-960,60,54,68,55]])add(x,y,w,d,h,ground(y),'rock');
let seed=421;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(let i=0;i<36;i++){let x=(i%2?-1:1)*(790+rng()*275),y=-1060+rng()*2120;if((x>0&&y< -600&&y> -970)||(x<0&&y>650&&y<970))continue;if(S.some(q=>Math.abs(x-q.x)<q.w/2+50&&Math.abs(y-q.y)<q.d/2+50))continue;let h=130+rng()*80;trees.push({x,y,h});add(x,y,16,16,h*.65,ground(y),'trunk')}
for(const s of [-1,1]){for(let y=-1100;y<=1100;y+=40)add(s*1140,y,28,40,70,ground(y),'old');add(0,s*1140,2280,24,70,ground(s*1100),'old')}
const cells=new Map(),B=128;for(const q of S)for(let x=Math.floor((q.x-q.w/2-R)/B);x<=Math.floor((q.x+q.w/2+R)/B);x++)for(let y=Math.floor((q.y-q.d/2-R)/B);y<=Math.floor((q.y+q.d/2+R)/B);y++){let k=x+','+y;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(q)}
const near=(x,y)=>cells.get(Math.floor(x/B)+','+Math.floor(y/B))||[],over=(q,x,y)=>Math.abs(x-q.x)<q.w/2+R&&Math.abs(y-q.y)<q.d/2+R;
function free(p,duck=false){if(p.length!==3||!p.every(Number.isFinite))return false;let [x,y,z]=p;if(Math.abs(x)>1120||Math.abs(y)>1120||z<ground(y)+36||z>430)return false;return !near(x,y).some(q=>over(q,x,y)&&z-36<q.b+q.h-.0001&&z+(duck?15:36)>q.b+.0001)}
function surfaces(x,y){let levels=new Set([ground(y)+36]);for(const q of near(x,y))if(over(q,x,y)&&['floor','deck','water','stone','poolrim'].includes(q.k))levels.add(q.b+q.h+36);return [...levels].filter(z=>free([x,y,z])&&!free([x,y,z-1]))}
function stepAt(p,x,y){for(let h=0;h<=18;h++){let q=[x,y,p[2]+h];if(!free(q))continue;if(h&&!free([p[0],p[1],p[2]+h]))break;let z=q[2];while(z>p[2]-25&&free([x,y,z-1]))z--;if(z<=p[2]-25)return null;return [x,y,z]}return null}
function connect(a,b){let p=a.slice(0,3),n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/4);for(let i=1;i<=n;i++){p=stepAt(p,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(!p)return false}return Math.abs(p[2]-b[2])<=1}
let cache;function navigation(){if(cache)return cache;let nodes=[],by=new Map(),s=32;for(let x=-1088;x<=1088;x+=s)for(let y=-1088;y<=1088;y+=s)for(const z of surfaces(x,y)){let k=x+','+y;if(!by.has(k))by.set(k,[]);by.get(k).push(nodes.length);nodes.push([x,y,z,0,[]])}for(let i=0;i<nodes.length;i++){let a=nodes[i];for(const [dx,dy] of [[s,0],[0,s]])for(const j of by.get((a[0]+dx)+','+(a[1]+dy))||[]){let b=nodes[j];if(Math.abs(a[2]-b[2])<=24&&connect(a,b)&&connect(b,a)){a[4].push([j,0]);b[4].push([i,0])}}}let root=nodes.findIndex(n=>n[0]===-1088&&n[1]===-1088);if(root<0)root=0;let seen=new Set([root]),q=[root];for(let i=0;i<q.length;i++)for(const [j] of nodes[q[i]][4])if(!seen.has(j)){seen.add(j);q.push(j)}let remap=new Map(q.map((n,i)=>[n,i]));return cache=q.map(i=>[...nodes[i].slice(0,4),nodes[i][4].filter(([j])=>remap.has(j)).map(([j,m])=>[remap.get(j),m])])}
const spawns=[[-960,-1040],[-90,-1056],[900,-1040],[-920,-560],[950,-560],[-900,0],[920,200],[-900,620],[930,610],[-800,1056],[70,1056],[900,1056]].map(([x,y])=>[x,y,ground(y)+36]).filter(p=>free(p)&&!free([p[0],p[1],p[2]-1]));
function assets(){let mapcells=[];for(let x=-1088;x<=1088;x+=64)for(let y=-1088;y<=1088;y+=64)if(surfaces(x,y).length)mapcells.push([x,y,false]);return {start:spawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}}
function build(T,scene){
const walls=[],M={},groups=new Map(),artSlots={van:[],cars:[],trees:[],mountains:[],shrubs:[],rocks:[]},propFallbacks=[],interiorFallbacks={table:[],cabinet:[],covered:[]},natureFallbacks={tree:[],rock:[]},unit=new T.BoxGeometry(1,1,1),matrix=new T.Matrix4(),rot=new T.Matrix4();let seed=1948;const r=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
const rgb=(a,v=0)=>'rgb('+a.map(n=>Math.max(0,Math.min(255,Math.round(n+v)))).join(',')+')';
function tex(base,kind){let c=document.createElement('canvas');c.width=c.height=512;let g=c.getContext('2d');g.fillStyle=rgb(base,-20);g.fillRect(0,0,512,512);
if(kind==='stone'||kind==='tile'){let h=kind==='tile'?48:64;for(let y=0;y<512;y+=h){let x=-100;while(x<512){let w=kind==='tile'?32:80+r()*60;g.fillStyle=rgb(base,(r()-.5)*45);g.fillRect(x+2,y+2,w-4,h-4);let a=g.createLinearGradient(x,y,x,y+h);a.addColorStop(0,'#fff4cf65');a.addColorStop(.2,'#ffffff00');a.addColorStop(.75,'#00000000');a.addColorStop(1,'#30251d70');g.fillStyle=a;g.fillRect(x+2,y+2,w-4,h-4);x+=w}}}
else if(kind==='wood'){for(let x=0;x<512;x+=64){g.fillStyle=rgb(base,(r()-.5)*35);g.fillRect(x+2,0,60,512)}for(let i=0;i<2000;i++){g.fillStyle=r()<.5?'#e7c8a52a':'#27180e32';g.fillRect(r()*512,r()*512,1+r()*3,20+r()*130)}}
else for(let i=0;i<3500;i++){g.fillStyle=rgb(base,(r()-.5)*45);let a=2+r()*14;g.fillRect(r()*512,r()*512,a,a*.65)}
for(let i=0;i<20000;i++){g.fillStyle=r()<.5?'#1a160f20':'#fff0d020';g.fillRect(r()*512,r()*512,.5+r()*3,.5+r()*2)}
let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const mat=(c,t=null,e={})=>new T.MeshStandardMaterial({color:c,map:t,roughness:.87,metalness:0,...e});function textured(k,c,kind,b=.04){let t=tex(c,kind);M[k]=mat(0xffffff,t,{bumpMap:t,bumpScale:b})}
textured('villa',[190,171,139],'stone');textured('old',[151,145,124],'stone');M.stone=M.old;M.planter=M.old;textured('concrete',[133,133,124],'ground',.02);textured('plaster',[184,173,153],'ground',.018);textured('wood',[117,82,57],'wood');M.trunk=M.wood;M.crate=M.wood;textured('floor',[156,149,133],'stone',.02);M.deck=mat(0xffffff,tex([132,100,75],'wood'),{roughness:.71});textured('roof',[158,76,47],'tile');M.flat=M.concrete;textured('grass',[83,99,60],'ground');textured('dirt',[126,107,79],'ground');textured('road',[91,92,84],'ground',.025);M.water=mat(0x397d87,null,{roughness:.16,metalness:.12});{const can=document.createElement('canvas');can.width=can.height=128;const g=can.getContext('2d'),img=g.createImageData(128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++){let u=x/128*Math.PI*2,v=y/128*Math.PI*2,j=(y*128+x)*4;img.data[j]=128+24*Math.sin(u*3+v*4)+12*Math.sin(u*7-v*2);img.data[j+1]=128+24*Math.cos(u*3+v*4)+12*Math.cos(u*7-v*2);img.data[j+2]=250;img.data[j+3]=255;}g.putImageData(img,0,0);let t=new T.CanvasTexture(can);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);M.water.normalMap=t;M.water.normalScale.set(.32,.32);scene.userData.cedarWater=t;}M.poolrim=mat(0xc5c4b8,null,{roughness:.5});M.rock=mat(0x7c8177,M.old.map,{bumpMap:M.old.map,bumpScale:.14});
Object.assign(M,{trim:mat(0xc3b79b),iron:mat(0x343c39,null,{metalness:.65,roughness:.45}),glass:mat(0x536f7a,null,{roughness:.2,metalness:.25}),rubber:mat(0x252823),chrome:mat(0xa9aca6,null,{metalness:.8,roughness:.25}),van:mat(0xe3ded0,null,{roughness:.35,metalness:.18}),car:mat(0x53696f,null,{roughness:.4,metalness:.2}),sofa:mat(0x82715a),bed:mat(0xd8cdb9),leaf0:mat(0x334c32),leaf1:mat(0x49603d),leaf2:mat(0x60744a),shutter:mat(0x405e55),light:mat(0xe9cda2,null,{emissive:0xffc078,emissiveIntensity:.28}),proxy:new T.MeshBasicMaterial({visible:false})});
// Photographic PBR assets, with persistent browser caching and non-blocking local fallback.
const assetList={villa:'rock_wall_12',old:'stone_wall_02',grass:'aerial_grass_rock',road:'aerial_asphalt_01',dirt:'forest_ground_01',plaster:'rough_concrete',wood:'wood_floor_deck',deck:'wood_floor_deck',roof:'roof_tiles_14',floor:'stone_floor',concrete:'rough_concrete'};
const assetReport={loaded:0,finished:0,total:Object.keys(assetList).length};window.cedarAssetReport=assetReport;
const imageLoader=new T.TextureLoader();imageLoader.setCrossOrigin('anonymous');
async function cachedResponse(url){let cache;try{cache=await globalThis.caches?.open('conter-cedar-pbr-v1');const hit=await cache?.match(url);if(hit)return hit}catch{}const res=await fetch(url,{referrerPolicy:'origin',signal:AbortSignal.timeout?.(12000)});if(!res.ok)throw Error('asset HTTP '+res.status);try{await cache?.put(url,res.clone())}catch{}return res}
async function photoTexture(url,linear=false){const res=await cachedResponse(url),blob=await res.blob(),object=URL.createObjectURL(blob);try{const t=await imageLoader.loadAsync(object);t.colorSpace=linear?T.NoColorSpace:T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}finally{URL.revokeObjectURL(object)}}
function pickFile(entry){for(const res of ['1k','2k'])for(const fmt of ['jpg','png','webp'])if(entry?.[res]?.[fmt]?.url)return entry[res][fmt].url;return null}
// Fixed CDN paths: no live catalog API dependency. CC0 Poly Haven textures.
// Shared asset jobs avoid duplicate downloads of wood/concrete textures.
const textureJobs=new Map();
function direct(id,map){return 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/'+id+'/'+id+'_'+map+'_1k.jpg'}
function shared(url,linear){if(!textureJobs.has(url))textureJobs.set(url,photoTexture(url,linear));return textureJobs.get(url)}
async function upgrade(k,id){try{let m=M[k],t=await shared(direct(id,'diff'),false);m.map=t;m.bumpMap=null;m.color.setHex(0xffffff);m.needsUpdate=true;assetReport.loaded++;if(k==='old'){M.rock.map=t;M.rock.bumpMap=null;M.rock.needsUpdate=true}
for(const [name,slot] of [['nor_gl','normalMap'],['rough','roughnessMap']])shared(direct(id,name),true).then(t=>{m[slot]=t;if(slot==='normalMap')m.normalScale.set(.65,.65);else m.roughness=1;m.needsUpdate=true}).catch(()=>{});
}catch(e){console.warn('Cedar photograph fallback',k,e.message)}}
let photoQueue=Object.entries(assetList);async function photoWorker(){while(photoQueue.length){const [k,id]=photoQueue.shift();await upgrade(k,id);assetReport.finished++;const stats=document.getElementById('cedarVisualStatus');if(stats)stats.textContent='Photo '+assetReport.loaded+'/'+assetReport.total+(assetReport.finished===assetReport.total?' · ready':' · loading')+' · Poly Haven';}}for(let i=0;i<3;i++)photoWorker();
// Architecture materials: dark anodized metal, warm soffits and transparent glazing.
scene.userData.cedarPoolMaterial=M.water;scene.userData.cedarPoolPoint=new T.Vector3(-220/40,151/40,-480/40);
M.archglass=new T.MeshPhysicalMaterial({color:0xacc8c9,metalness:0,roughness:.095,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.0});
M.fascia=mat(0x252b2b,null,{metalness:.35,roughness:.42});
M.soffit=M.deck;M.fabric=mat(0xc3bcb0,null,{roughness:.98});
M.copper=mat(0x987554,null,{metalness:.64,roughness:.33});
M.lampWarm=mat(0xffe4b0,null,{emissive:0xffb46a,emissiveIntensity:1.8});
function mesh(g,m,x,y,z,a=0,cast=true){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=a;o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o}
function geo(w,d,h){let g=new T.BoxGeometry(w/40,h/40,d/40),uv=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<uv.count;i++){let a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i));uv.setXY(i,uv.getX(i)*(a>.5?d:w)/160,uv.getY(i)*(b>.5?d:h)/160)}return g}
function box(q,m,collision=false,cast=true){let o=mesh(geo(q.w,q.d,q.h),m,q.x/40,(q.b+q.h/2)/40,-q.y/40,0,cast);if(collision)walls.push(o);return o}
function batch(g,m,x,y,z,sx,sy,sz,a=0){let key=g.uuid+':'+m.uuid;if(!groups.has(key))groups.set(key,{g,m,a:[]});groups.get(key).a.push([x,y,z,sx,sy,sz,a])}
function deco(x,y,w,d,h,b,k){batch(unit,M[k],x/40,(b+h/2)/40,-y/40,w/40,h/40,d/40)}
// Single batched terrain mesh per material, continuous visual slopes with small collision increments.
function terrain(material,kind){let p=[],uv=[],idx=[];for(let y=-1120;y<1120;y+=24){let yy=Math.min(1120,y+24),a=ground(y),b=ground(yy),center=t=>kind==='road'?530+Math.sin(t/360)*140:-680+Math.sin(t/260)*72;let w=kind==='road'?78:34,x0=kind==='grass'?-1120:center(y)-w,x1=kind==='grass'?1120:center(y)+w,x2=kind==='grass'?1120:center(yy)+w,x3=kind==='grass'?-1120:center(yy)-w,z=kind==='grass'?0:.45,k=p.length/3;for(const [x,t,h] of [[x0,y,a],[x1,y,a],[x2,yy,b],[x3,yy,b]]){p.push(x/40,(h+z)/40,-t/40);uv.push(x/160,t/160)}idx.push(k,k+1,k+2,k,k+2,k+3)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();let o=mesh(g,material,0,0,0,0,false);if(kind==='grass')walls.push(o)}
terrain(M.grass,'grass');terrain(M.road,'road');terrain(M.dirt,'dirt');
M.grass.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 cedarLand;').replace('#include <begin_vertex>','#include <begin_vertex>\ncedarLand=position.xz;');shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 cedarLand;').replace('#include <color_fragment>','#include <color_fragment>\nfloat f=sin(cedarLand.x*.34+sin(cedarLand.y*.24))*sin(cedarLand.y*.43+sin(cedarLand.x*.26));float v=sin(cedarLand.x*1.71+cedarLand.y*.79)*sin(cedarLand.y*1.19-cedarLand.x*.53);diffuseColor.rgb*=mix(vec3(.72,.80,.69),vec3(1.12,1.09,.92),smoothstep(-.6,.6,f+v*.23));');};M.grass.customProgramCacheKey=()=> 'cedar-terrain-v74';
for(const [x,y,w,d,b,k] of [[-220,830,474,312,160,'deck'],[340,872,370,230,160,'road'],[-440,-840,308,258,0,'dirt'],[555,-820,410,270,0,'road'],[666,0,260,244,80,'deck']])box({x,y,w,d,h:.8,b:b+.1},M[k],false,false);
for(const q of S){if(['van','car','rock','trunk'].includes(q.k)){box(q,M.proxy,true,false);continue}let o=box(q,M[q.k],true,q.k!=='archglass');if(q.k==='archglass'){o.renderOrder=2;}if(q.k==='sofa'&&q.b===148){o.userData.importFallback=true;propFallbacks.push({q,o});}if(['sofa','bed','wood','table','crate'].includes(q.k)&&!(q.k==='sofa'&&q.b===148)){o.userData.importFallback=true;o.visible=false;}if(q.k==='villa'){const interior=M.plaster;const m=[M.villa,M.villa,M.villa,M.villa,M.villa,M.villa];if(q.w>q.d){if(q.y===694)m[5]=interior;else if(q.y===966)m[4]=interior;}else{if(q.x===-436)m[0]=interior;else if(q.x===-4)m[1]=interior;}o.material=m}if(q.k==='floor'&&q.h===8){o.material=[M.floor,M.floor,M.wood,M.plaster,M.floor,M.floor]}if(q.k==='planter')deco(q.x,q.y,q.w-6,q.d-6,3,q.b+q.h,'dirt')}
for(const q of W){const {x,y,w,axis,b,h}=q;if(y===694&&h>80)continue;if(axis==='x'){deco(x,y,w+14,23,5,b-4,'trim');deco(x,y,w+14,20,6,b+h,'trim');for(const s of [-1,1]){deco(x+s*(w/2+3),y,6,20,h,b,'trim');deco(x+s*(w/2+14),y+8,18,4,h,b,'shutter')}}else{deco(x,y,23,w+14,5,b-4,'trim');deco(x,y,20,w+14,6,b+h,'trim');for(const s of [-1,1]){deco(x,y+s*(w/2+3),20,6,h,b,'trim');deco(x+8,y+s*(w/2+14),4,18,h,b,'shutter')}}}
function hip(x,y,w,d,b,h){let rw=w/80,rd=d/80,rise=h/40,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-rw,0,-rd,rw,0,-rd,rw,0,rd,-rw,0,rd,-rw*.36,rise,0,rw*.36,rise,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,rw,0,rw,rd,0,rd,rw*.32,rd*.5,rw*.68,rd*.5],2));g.setIndex([0,5,1,0,4,5,1,5,2,2,5,4,2,4,3,3,4,0]);g.computeVertexNormals();mesh(g,M.roof,x/40,b/40,-y/40)}
hip(-440,-840,300,250,112,42);
// Deep flat roof canopy, timber lining, dark horizontal bands and glazed balcony.
deco(-220,810,486,332,5,387,'fascia');
deco(-220,646,480,100,12,258,'fascia');
deco(-220,642,466,95,4,253,'soffit');
deco(-220,675,482,94,5,372,'soffit');
for(let x=-450;x<10;x+=9){deco(x,675,1.2,90,1,371,'fascia');deco(x,642,1.1,93,1,252,'fascia')}
for(const x of [-435,-292,-158,-8]){deco(x,694,5,7,107,160,'fascia');deco(x,694,5,7,104,272,'fascia')}
for(const b of [160,272])for(const [x,w] of [[-234,116],[-88,104]]){for(const s of [-1,1])deco(x+s*w/2,694,3,5,96,b+3,'fascia');deco(x,694,w,5,3,b+3,'fascia');deco(x,694,w,5,3,b+98,'fascia');deco(x,694,3,5,96,b+3,'fascia')}
for(const x of [-435,-323,-159,-4])deco(x,614,3,4,38,272,'fascia');deco(-220,614,432,4,2,307,'fascia');
// Timber accent cladding on the side wing, slender posts, warm recessed downlights.
for(let y=724;y<=914;y+=8)if(Math.abs(y-830)>52)deco(-438,y,2,6,95,166,'soffit');
for(let x=-420;x<=-20;x+=80){deco(x,642,8,8,1,251,'lampWarm');deco(x,675,8,8,1,370,'lampWarm')}
for(const x of [-432,-8]){deco(x,614,10,10,93,160,'fascia');}
// Entrance and elevated deck, plank seams, pool coping and stainless ladder.
for(let y=398;y<=586;y+=8){deco(-220,y,416,1,0.3,148.1,'fascia')}
for(const s of [-1,1]){deco(-220+s*146,480,4,107,4,148,'fascia');deco(-220,480+s*57,290,4,4,148,'fascia')}
for(const x of [-250,-232]){deco(x,536,2,2,23,148,'chrome');deco(x,530,2,12,2,170,'chrome')}
for(let h=151;h<169;h+=6)deco(-241,536,20,2,2,h,'chrome');
// Patio chair placeholders remain until imported models are installed.
// Hand-modeled patio fallback: thin frame, contoured seat and back, separate arms.
// Keep original collision mesh solely for raycasts, not rendering.
for(const entry of propFallbacks){const {q,o}=entry;o.visible=false;const group=new T.Group();group.position.set(q.x/40,q.b/40,-q.y/40);scene.add(group);let w=q.w/40,d=q.d/40,h=q.h/40;
 const piece=(a,b,c,m,x,y,z,rx=0)=>{let m0=new T.Mesh(new T.BoxGeometry(a,b,c),m);m0.position.set(x,y,z);m0.rotation.x=rx;m0.castShadow=true;m0.receiveShadow=true;group.add(m0);return m0};
 const cushion=(a,b,c,x,y,z,rx=0)=>{let geo=new T.BoxGeometry(a,b,c,4,2,4),p=geo.attributes.position;let rad=.065;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),bx=Math.max(-a/2+rad,Math.min(a/2-rad,x)),by=Math.max(-b/2+rad,Math.min(b/2-rad,y)),bz=Math.max(-c/2+rad,Math.min(c/2-rad,z));let dx=x-bx,dy=y-by,dz=z-bz,l=Math.hypot(dx,dy,dz)||1;p.setXYZ(i,bx+dx/l*rad,by+dy/l*rad,bz+dz/l*rad)}geo.computeVertexNormals();let m=new T.Mesh(geo,M.fabric);m.position.set(x,y,z);m.rotation.x=rx;m.castShadow=true;m.receiveShadow=true;group.add(m)};
 for(const s of [-1,1]){for(const t of [-1,1])piece(.045,h*.65,.045,M.fascia,s*w*.43,h*.32,t*d*.38);piece(.06,.05,d*.82,M.soffit,s*w*.43,h*.73,0);}
 piece(w*.9,.045,d*.84,M.fascia,0,h*.38,0);cushion(w*.84,.15,d*.72,0,h*.50,0);cushion(w*.84,.16,h*.63,0,h*.72,-d*.34,-Math.PI/2+.15);entry.o=group;}
for(const x of [-393,-46]){deco(x,525,38,22,4,171,'soffit');for(const s of [-1,1])deco(x+s*14,525,3,16,22,149,'fascia')}
// Garage and entry architecture with dark structural portal and timber service panels.
for(const x of [555-101,555+101])deco(x,-932,6,8,96,0,'fascia');deco(555,-932,206,8,10,94,'fascia');
for(let x=432;x<=678;x+=8)if(Math.abs(x-555)>99)deco(x,-933,6,2,96,1,'soffit');
for(const [x,y,b] of [[-220,830,160],[-350,880,272],[-100,880,272],[-440,-840,0],[555,-820,0],[666,0,80]]){deco(x,y,4,4,9,b+92,'iron');deco(x,y,22,22,5,b+87,'light')}

// Interior art pass: custom furniture occupies the existing collision hulls.
// Rounded cushions, joinery, textiles and metal fittings are separate geometry.
const linen=mat(0xc6bba9,null,{roughness:.96}),leather=mat(0x62534a,null,{roughness:.74}),walnut=mat(0x8d6951,M.wood.map,{roughness:.56}),stoneTop=mat(0xd1c9b9,M.floor.map,{roughness:.37}),darkFabric=mat(0x615f5b,null,{roughness:1}),steel=mat(0x777d7d,null,{metalness:.75,roughness:.28}),white=mat(0xe0dcd2,null,{roughness:.45});
function rounded(w,h,d,r=.045){let g=new T.BoxGeometry(w,h,d,5,3,5),p=g.attributes.position;r=Math.min(r,w*.45,h*.45,d*.45);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.max(-w/2+r,Math.min(w/2-r,x)),b=Math.max(-h/2+r,Math.min(h/2-r,y)),c=Math.max(-d/2+r,Math.min(d/2-r,z)),dx=x-a,dy=y-b,dz=z-c,l=Math.hypot(dx,dy,dz)||1;p.setXYZ(i,a+dx/l*r,b+dy/l*r,c+dz/l*r)}g.computeVertexNormals();return g}
const furnitureGroups=[];
function furnished(q){let group=new T.Group();furnitureGroups.push(group);group.position.set(q.x/40,q.b/40,-q.y/40);scene.add(group);let w=q.w/40,h=q.h/40,d=q.d/40;
function part(a,b,c,m,x,y,z,rad=0,rx=0,ry=0){let o=new T.Mesh(rad?rounded(a,b,c,rad):new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.castShadow=true;o.receiveShadow=true;group.add(o);return o}
function feet(){for(let x of [-1,1])for(let z of [-1,1])part(.055,h*.15,.055,M.fascia,x*w*.41,h*.075,z*d*.39)}
if(q.k==='sofa'){feet();part(w*.94,h*.20,d*.88,walnut,0,h*.24,0,.035);part(w*.96,h*.54,d*.24,leather,0,h*.72,-d*.37,.08);for(const s of [-1,1])part(w*.13,h*.61,d*.85,leather,s*w*.435,h*.55,0,.065);for(let i=0;i<2;i++){let x=(i-.5)*w*.39;part(w*.37,h*.22,d*.63,linen,x,h*.45,d*.075,.065);part(w*.37,h*.42,d*.19,linen,x,h*.76,-d*.24,.07,-.10)}part(w*.20,h*.32,.12,darkFabric,-w*.27,h*.76,-d*.14,.045,-.13,.14)}
else if(q.k==='bed'){feet();part(w*.97,h*.25,d*.98,walnut,0,h*.25,0,.025);part(w*.95,h*.34,d*.94,linen,0,h*.56,0,.075);part(w*.98,h*.75,.10,darkFabric,0,h*.64,-d*.46,.04);for(const s of [-1,1])part(w*.37,h*.15,d*.22,white,s*w*.24,h*.80,-d*.26,.04,-.12);part(w*.97,h*.12,d*.56,darkFabric,0,h*.75,d*.18,.028)}
else if(q.k==='table'){feet();for(const x of [-1,1])part(.06,h*.76,d*.78,M.fascia,x*w*.39,h*.38,0);part(w,h*.12,d,stoneTop,0,h*.94,0,.025);part(w*.32,.035,d*.30,walnut,-w*.15,h+.017,0,.012);interiorFallbacks.table.push({x:q.x/40,y:q.b/40,z:-q.y/40,w,h,d,o:group,angle:0})}
else if(q.k==='wood'){feet();part(w*.96,h*.83,d*.93,walnut,0,h*.53,0,.025);part(w,h*.09,d,stoneTop,0,h*.955,0,.018);let n=Math.max(2,Math.round(w/.48));for(let i=0;i<n;i++){let x=(i-(n-1)/2)*w/n;part(w/n-.025,h*.66,.025,walnut,x,h*.48,d*.48,.008);part(w/n*.48,.035,.045,steel,x,h*.69,d*.51,.008)}if(q.b===160&&q.w>90){let k=q.x<-200;if(k){part(w*.35,.019,d*.70,M.fascia,-w*.18,h+.01,0);for(const x of [-.1,.1])for(const z of [-.09,.09]){let o=new T.Mesh(new T.CylinderGeometry(.065,.065,.018,20),steel);o.position.set(-w*.18+x,h+.024,z);group.add(o)}}else{part(w*.39,.026,d*.63,steel,0,h+.01,0,.02);part(.035,.22,.035,steel,0,h+.11,-d*.22,.008);part(.035,.035,.15,steel,0,h+.20,-d*.14,.008)}}else if(q.b===272){interiorFallbacks.cabinet.push({x:q.x/40,y:q.b/40,z:-q.y/40,w,h,d,o:group,angle:Math.PI/2})}}
else{part(w,h,d,M.wood,0,h/2,0,.015);for(const s of [-1,1]){part(w,.045,d+.025,M.fascia,0,h*(s===-1?.15:.85),0);part(.045,h,d+.025,M.fascia,s*w*.42,h/2,0)}}
}
for(const q of S.filter(q=>['sofa','bed','wood','table','crate'].includes(q.k)&&!(q.k==='sofa'&&q.b===148)))furnished(q);
// Combine each furniture assembly into a few material batches while preserving its individual transform and replacement visibility.
for(const group of furnitureGroups){const combined=new Map(),v=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3();for(const o of [...group.children]){if(!o.isMesh||Array.isArray(o.material))continue;const g=o.geometry,p=g.attributes.position,norm=g.attributes.normal,uv=g.attributes.uv;if(!p||!norm||!uv)continue;o.updateMatrix();normalMatrix.getNormalMatrix(o.matrix);let a=combined.get(o.material);if(!a){a={p:[],n:[],uv:[]};combined.set(o.material,a)}const count=g.index?.count||p.count;for(let i=0;i<count;i++){let k=g.index?g.index.getX(i):i;v.fromBufferAttribute(p,k).applyMatrix4(o.matrix);n.fromBufferAttribute(norm,k).applyMatrix3(normalMatrix).normalize();a.p.push(v.x,v.y,v.z);a.n.push(n.x,n.y,n.z);a.uv.push(uv.getX(k),uv.getY(k))}group.remove(o);g.dispose()}
for(const [m,a] of combined){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.uv,2));g.computeBoundingSphere();const o=new T.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;group.add(o)}}

// Flat decorative surfaces and wall fixtures do not obstruct movement.
const rugCanvas=document.createElement('canvas');rugCanvas.width=rugCanvas.height=256;const rg=rugCanvas.getContext('2d');rg.fillStyle='#9d8d78';rg.fillRect(0,0,256,256);for(let i=0;i<256;i+=3){rg.fillStyle=i%9===0?'#655e54':'#b9ab98';rg.fillRect(i,0,1,256)}for(let i=0;i<3000;i++){rg.fillStyle=i%2?'#453b3120':'#f3e4cc20';rg.fillRect(r()*256,r()*256,2,1)}rg.strokeStyle='#5d554b';rg.lineWidth=5;rg.strokeRect(8,8,240,240);const rugTexture=new T.CanvasTexture(rugCanvas);rugTexture.colorSpace=T.SRGBColorSpace;const rugMat=mat(0xffffff,rugTexture,{roughness:1});for(const [x,y,w,d,b] of [[-333,777,120,90,160],[-108,791,110,80,160],[-345,855,118,95,272],[-98,850,112,98,272]]){let o=mesh(new T.PlaneGeometry(w/40,d/40),rugMat,x/40,(b+.7)/40,-y/40,0,false);o.rotation.x=-Math.PI/2}
// Low-profile modern wall art, warm ceiling trim and wall-mounted dark screen.
const artCanvas=document.createElement('canvas');artCanvas.width=256;artCanvas.height=160;const ag=artCanvas.getContext('2d');ag.fillStyle='#d6c8b0';ag.fillRect(0,0,256,160);for(let i=0;i<5;i++){ag.fillStyle=['#8c9a8b','#677a70','#4c6059','#b4aa8d','#d8b89c'][i];ag.beginPath();ag.moveTo(0,160);ag.lineTo(0,80+i*14);ag.lineTo(64,45+i*17);ag.lineTo(136,94+i*11);ag.lineTo(210,30+i*17);ag.lineTo(256,76+i*12);ag.lineTo(256,160);ag.closePath();ag.fill()}const artTex=new T.CanvasTexture(artCanvas);artTex.colorSpace=T.SRGBColorSpace;const artMat=mat(0xffffff,artTex);
for(const [x,y,b] of [[-350,959,160],[-95,959,272],[-345,959,272]]){let o=mesh(new T.PlaneGeometry(1.45,.9),artMat,x/40,(b+66)/40,-(y-7)/40,0,false);o.rotation.y=0;}
deco(-226,901,3,66,40,204,'fascia');deco(-223,901,1,62,36,206,'glass');
for(const [x,y,b] of [[-325,830,160],[-112,830,160],[-325,830,272],[-112,830,272]]){deco(x,y,100,2,2,b+101,'fascia');for(let j=-1;j<=1;j++)deco(x+j*34,y,6,6,2,b+99,'lampWarm')}
// Driveway markings and subtle architectural wayfinding.
const plateCanvas=document.createElement('canvas');plateCanvas.width=256;plateCanvas.height=64;const pg=plateCanvas.getContext('2d');pg.fillStyle='#dedbd2';pg.fillRect(0,0,256,64);pg.fillStyle='#273b54';pg.fillRect(0,0,27,64);pg.fillStyle='#202421';pg.font='bold 36px sans-serif';pg.textAlign='center';pg.fillText('CEDAR  75',142,44);const plateTex=new T.CanvasTexture(plateCanvas);plateTex.colorSpace=T.SRGBColorSpace;const plateMat=mat(0xffffff,plateTex);
const sphere=new T.SphereGeometry(1,14,9),wheel=new T.CylinderGeometry(.29,.29,.18,18),hub=new T.CylinderGeometry(.14,.14,.19,14),rock=new T.IcosahedronGeometry(1,3);

// Curved van/car body panels with wheel arches, windscreen, separate side glass and trim.
const black=mat(0x252b2c,null,{roughness:.6}),tail=mat(0x802b23,null,{emissive:0x3a0904,emissiveIntensity:.2});
function profileShape(points){const p=new T.Shape();p.moveTo(...points[0]);for(let i=1;i<points.length;i++)p.lineTo(...points[i]);p.closePath();return p}
function extrude(points,width){const g=new T.ExtrudeGeometry(profileShape(points),{depth:width,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:8,steps:1});g.translate(0,0,-width/2);g.computeVertexNormals();return g}
for(const q of S.filter(q=>q.k==='van'||q.k==='car')){const van=q.k==='van',x=q.x/40,y=q.b/40,z=-q.y/40,w=q.w/40,d=q.d/40,scale=w/(van?3.95:3.0),group=new T.Group();group.position.set(x,y,z);group.scale.set(scale,scale,d/(van?1.9:1.35));scene.add(group);artSlots[van?'van':'cars'].push({x,y,z,w,h:q.h/40,d,angle:Math.PI/2,fit:true,o:group});
const addPart=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;group.add(o);return o};
const panel=(a,b,c,m,x,y,z,rz=0,ry=0)=>addPart(new T.BoxGeometry(a,b,c),m,x,y,z,0,ry,rz);
const paint=M[q.k],half=van?1.90:1.45,width=van?1.68:1.19;paint.roughness=.29;paint.metalness=.33;paint.envMapIntensity=1.25;
const contour=van?[[-1.9,.28],[-1.95,.66],[-1.78,1.38],[-1.58,1.55],[.92,1.55],[1.48,1.26],[1.75,.81],[1.95,.68],[1.98,.35],[1.75,.27],[1.47,.27],[1.39,.57],[1.18,.68],[.99,.57],[.91,.27],[-.90,.27],[-.98,.57],[-1.19,.68],[-1.4,.57],[-1.48,.27]]:[[-1.45,.28],[-1.5,.66],[-.9,.70],[-.47,1.03],[.45,1.03],[.88,.70],[1.48,.65],[1.5,.29],[1.15,.29],[1.05,.54],[.83,.62],[.62,.54],[.54,.29],[-.54,.29],[-.62,.54],[-.83,.62],[-1.05,.54],[-1.15,.29]];
addPart(extrude(contour,width),paint);
for(const s of [-1,1]){let zz=s*(width/2+.037);
 if(van){addPart(extrude([[-1.55,.97],[-.34,.97],[-.34,1.39],[-1.55,1.39]],.015),M.glass,0,0,zz);addPart(extrude([[-.21,.97],[1.27,.97],[.91,1.39],[-.21,1.39]],.015),M.glass,0,0,zz);panel(.045,.68,.018,black,-.28,1.11,zz);panel(.12,.035,.035,M.chrome,-.40,.83,zz);panel(.12,.035,.035,M.chrome,.68,.83,zz);panel(.025,.60,.025,black,.79,.64,zz);panel(2.95,.045,.035,black,-.16,.42,zz);panel(.14,.12,.25,black,1.22,1.02,s*(width/2+.13))}
 else{addPart(extrude([[-.78,.71],[-.39,1.00],[.39,1.00],[.75,.71]],.015),M.glass,0,0,zz);panel(.045,.31,.02,black,0,.85,zz);panel(.14,.034,.03,M.chrome,.20,.67,zz)}
 for(const ex of [-1,1]){const ax=ex*(van?1.20:.83);addPart(wheel,M.rubber,ax,.29,s*(width/2+.035),Math.PI/2);addPart(hub,M.chrome,ax,.29,s*(width/2+.13),Math.PI/2);for(let j=0;j<5;j++){let ang=j*Math.PI*2/5;addPart(new T.SphereGeometry(.025,6,5),black,ax+Math.cos(ang)*.085,.29+Math.sin(ang)*.085,s*(width/2+.23))}}
}
panel(van?.035:.025,van?.43:.30,width*.82,M.glass,van?1.28:.65,van?1.17:.85,0,van?-.58:-.70);
for(const s of [-1,1]){panel(.08,.15,width*.23,M.light,half,.63,s*width*.35);panel(.06,.25,.15,tail,-half,.67,s*width*.42)}
panel(.075,.17,width*.52,black,half,.47,0);for(let i=0;i<4;i++)panel(.09,.012,width*.49,M.chrome,half+.012,.405+i*.04,0);panel(.13,.11,width*1.06,black,half,.28,0);panel(.13,.11,width*1.06,black,-half,.28,0);panel(.025,.085,.27,plateMat,half+.075,.32,0);for(const side of [-1,1]){panel(.018,.075,width*.22,plateMat,-half-.03,.45,0);panel(.12,.035,.08,black,-half+.16,.65,side*width*.48);if(van){panel(.045,.035,2.5,black,0,1.57,side*width*.36,Math.PI/2);panel(.025,.55,.025,black,-1.89,.92,side*width*.32)}}if(q.k==='car'&&q.y===-900)interiorFallbacks.covered.push({x,y,z,w,h:q.h/40,d,o:group,angle:Math.PI/2});
}
{const p=rock.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.12*Math.sin(x*11+y*7+z*5)+.07*Math.sin(x*19-y*13+z*17);p.setXYZ(i,x*f,y*f,z*f)}rock.computeVertexNormals()}

// Each scenic model has a bounded fallback and a separate persistent collision hull.
// Local fallback trees use textured needle sprays rather than solid geometric foliage.
function foliageTexture(){const can=document.createElement('canvas');can.width=can.height=512;const g=can.getContext('2d');g.clearRect(0,0,512,512);let s=7549;const rnd=()=>((s=(1664525*s+1013904223)>>>0)/4294967296);for(let i=0;i<68;i++){let ang=(i/68)*Math.PI*2,rad=45+rnd()*177,x=256+Math.cos(ang)*rad,y=256+Math.sin(ang)*rad;g.strokeStyle='rgba(88,78,47,.9)';g.lineWidth=1.6;g.beginPath();g.moveTo(256,256);g.lineTo(x,y);g.stroke();for(let j=0;j<35;j++){let t=.15+rnd()*.85,px=256+(x-256)*t,py=256+(y-256)*t,side=rnd()<.5?-1:1,aa=ang+side*(.55+rnd()*.7),l=7+rnd()*19;g.strokeStyle=['#34472b','#4a6037','#5b7043','#6f8050','#283d28'][Math.floor(rnd()*5)];g.lineWidth=.8+rnd()*1.6;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(aa)*l,py+Math.sin(aa)*l);g.stroke();}}const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const needleMap=foliageTexture(),needleMat=new T.MeshStandardMaterial({map:needleMap,color:0xffffff,side:T.DoubleSide,alphaTest:.38,roughness:.96,depthWrite:true});const spray=new T.PlaneGeometry(1,1),trunk=new T.CylinderGeometry(.13,.23,1,10);
for(const q of S.filter(q=>q.k==='rock')){const o=mesh(rock,M.rock,q.x/40,(q.b+q.h*.43)/40,-q.y/40,r()*6.28);o.scale.set(q.w/76,q.h/44,q.d/76);natureFallbacks.rock.push({x:q.x/40,y:q.b/40,z:-q.y/40,w:q.w/40,h:q.h/40,d:q.d/40,o});artSlots.rocks.push({...natureFallbacks.rock.at(-1),angle:0,fit:true});}
for(const q of trees){let x=q.x/40,y=ground(q.y)/40,z=-q.y/40,h=q.h/40;const group=new T.Group();group.position.set(x,y,z);scene.add(group);let stem=new T.Mesh(trunk,M.trunk);stem.position.y=h*.43;stem.scale.set(1,h*.86,1);stem.castShadow=true;stem.receiveShadow=true;group.add(stem);
const items=[],N=7;for(let i=0;i<N;i++){let f=1-i*.11,level=h*(.32+i*.083);for(let j=0;j<5;j++){let a=j*2.39996+i*.83,rr=h*.18*f;items.push({a,x:Math.cos(a)*rr,y:level,z:Math.sin(a)*rr,w:h*.55*f,h:h*.28*f,tilt:.46+(r()-.5)*.38})}}
let inst=new T.InstancedMesh(spray,needleMat,items.length),qrot=new T.Quaternion(),euler=new T.Euler(),v=new T.Vector3(),scale=new T.Vector3(),mx=new T.Matrix4();for(let i=0;i<items.length;i++){const a=items[i];qrot.setFromEuler(euler.set(-Math.PI/2+a.tilt,a.a,0,'YXZ'));mx.compose(v.set(a.x,a.y,a.z),qrot,scale.set(a.w,a.h,1));inst.setMatrixAt(i,mx)}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=true;inst.receiveShadow=true;group.add(inst);natureFallbacks.tree.push({x,y,z,w:h*.72,h,d:h*.72,o:group});artSlots.trees.push({x,y,z,w:h*.72,h:h*1.38,d:h*.72,o:group})}
for(const q of S.filter(q=>q.k==='planter')){const group=new T.Group();group.position.set(q.x/40,(q.b+q.h)/40,-q.y/40);scene.add(group);const w=q.w/40,d=q.d/40,h=.48;for(let i=0;i<7;i++){let o=new T.Mesh(spray,needleMat);o.position.set((r()-.5)*w*.72,.24,(r()-.5)*d*.55);o.rotation.set(-.4,i*2.39996,0);o.scale.set(.72,.54,1);o.castShadow=true;group.add(o)}artSlots.shrubs.push({x:q.x/40,y:(q.b+q.h)/40,z:-q.y/40,w:w*.94,h,d:d*.92,fit:true,angle:0,o:group});}


// Continuous multi-layer mountain landscape; atmospheric perspective and smooth normals.
function ridgeNoise(a,phase){return .48+.22*Math.sin(a*3+phase)+.15*Math.sin(a*7-phase*.7)+.085*Math.sin(a*13+phase*2)+.035*Math.sin(a*29-phase)}
const oldMountains=new T.Group();scene.add(oldMountains);
function mountainRing(inner,outer,phase,amplitude,color,farColor){const p=[],cl=[],idx=[],uv=[],N=160,K=20,nearCol=new T.Color(color),farCol=new T.Color(farColor);for(let j=0;j<=K;j++){let t=j/K;for(let i=0;i<=N;i++){let a=i/N*Math.PI*2,rad=inner+(outer-inner)*t;let shape=Math.sin(Math.PI*t)**.83;let h=-5+shape*(amplitude*(.55+ridgeNoise(a,phase))+(Math.sin(a*17+t*13+phase)+Math.sin(a*41-t*21))*.58);let x=Math.cos(a)*rad,z=Math.sin(a)*rad; p.push(x,h,z);uv.push(x/7,z/7);let cc=nearCol.clone().lerp(farCol,t*.72).multiplyScalar(.88+.11*Math.sin(a*11+t*17)+.09*Math.sin(a*37-t*23));cl.push(cc.r,cc.g,cc.b)}}
for(let j=0;j<K;j++)for(let i=0;i<N;i++){let n=j*(N+1)+i;idx.push(n,n+N+1,n+1,n+1,n+N+1,n+N+2)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();let m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide});oldMountains.add(mesh(g,m,0,0,0,0,false))}
mountainRing(34,71,1.4,15,0x4c6045,0x7e8b78);mountainRing(64,113,3.7,28,0x657969,0x9aa8a3);mountainRing(105,158,5.2,37,0x81939a,0xb2bdbe);
artSlots.mountains.push({x:0,y:-11,z:0,w:322,h:39,d:322,fit:true,angle:0,o:oldMountains});

// Soft local contact shadows, baked as radial decals and instanced where terrain is flat.
const shadeCan=document.createElement('canvas');shadeCan.width=shadeCan.height=64;const sg=shadeCan.getContext('2d'),gr=sg.createRadialGradient(32,32,4,32,32,32);gr.addColorStop(0,'rgba(14,17,13,.48)');gr.addColorStop(.5,'rgba(14,17,13,.23)');gr.addColorStop(1,'rgba(14,17,13,0)');sg.fillStyle=gr;sg.fillRect(0,0,64,64);const shadeTex=new T.CanvasTexture(shadeCan);const shadeMat=new T.MeshBasicMaterial({map:shadeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});const shadeGeo=new T.PlaneGeometry(1,1);shadeGeo.rotateX(-Math.PI/2);
for(const q of S.filter(q=>['van','car','rock','planter','trunk'].includes(q.k))){const o=mesh(shadeGeo,shadeMat,q.x/40,(ground(q.y)+.7)/40,-q.y/40,0,false);o.scale.set(q.w/40*1.7,1,q.d/40*1.7);o.renderOrder=1;}
const blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute([-.014,0,0,.014,0,0,.006,.075,.012,0,0,-.014,0,0,.014,.006,.058,.01],3));blade.setIndex([0,1,2,3,4,5]);blade.computeVertexNormals();const bladeMat=new T.MeshStandardMaterial({color:0x4d6536,roughness:1,side:T.DoubleSide});for(let i=0;i<2400;i++){let x=(r()-.5)*2200,y=(r()-.5)*2200;if(Math.abs(x-(530+Math.sin(y/360)*140))<100||Math.abs(x-(-680+Math.sin(y/260)*72))<48)continue;if(S.some(q=>Math.abs(x-q.x)<q.w/2+5&&Math.abs(y-q.y)<q.d/2+5)||Math.abs(x+220)<225&&Math.abs(y-492)<120||Math.abs(x+220)<250&&Math.abs(y-830)<170||Math.abs(x-340)<200&&Math.abs(y-872)<130)continue;let s=.65+r()*.85;batch(blade,bladeMat,x/40,ground(y)/40,-y/40,s,s,s,r()*6.28)}
for(const {g,m,a} of groups.values()){let o=new T.InstancedMesh(g,m,a.length);for(let i=0;i<a.length;i++){let [x,y,z,sx,sy,sz,ang]=a[i];matrix.makeScale(sx,sy,sz);rot.makeRotationY(ang);matrix.premultiply(rot);matrix.setPosition(x,y,z);o.setMatrixAt(i,matrix)}o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=m!==bladeMat;o.receiveShadow=true;scene.add(o)}
// Merge structural draw meshes by material while retaining immutable raycast meshes.
// This removes hundreds of individual structure draw calls without touching physics or navigation.
const merged=new Map();for(const o of walls){if(!o.isMesh||o.material?.visible===false||o.material?.transparent||o.userData.importFallback)continue;const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;if(!p||!n||!uv)continue;o.updateMatrixWorld(true);const materials=Array.isArray(o.material)?o.material:[o.material],index=g.index,parts=Array.isArray(o.material)?g.groups:[{start:0,count:index?index.count:p.count,materialIndex:0}];const v=new T.Vector3(),norm=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(o.matrixWorld);for(const part of parts){const mat=materials[part.materialIndex||0];if(!mat||mat.visible===false)continue;const key=mat.uuid+':'+o.castShadow;let dest=merged.get(key);if(!dest){dest={mat,cast:o.castShadow,p:[],n:[],uv:[]};merged.set(key,dest)}for(let j=part.start;j<part.start+part.count;j++){const k=index?index.getX(j):j;v.fromBufferAttribute(p,k).applyMatrix4(o.matrixWorld);norm.fromBufferAttribute(n,k).applyMatrix3(nm).normalize();dest.p.push(v.x,v.y,v.z);dest.n.push(norm.x,norm.y,norm.z);dest.uv.push(uv.getX(k),uv.getY(k))}}scene.remove(o)}
for(const a of merged.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.uv,2));g.computeBoundingSphere();const o=new T.Mesh(g,a.mat);o.castShadow=a.cast;o.receiveShadow=true;scene.add(o)}


// Precomputed contact occlusion for each lodge floor. This is an ambient shadow decal,
// not a claim of ray-traced global illumination. No frame-by-frame CPU or ray work.
function bakeRoomContact(cx,cy,w,d,base){const canvas=document.createElement('canvas');canvas.width=256;canvas.height=160;const ctx=canvas.getContext('2d'),im=ctx.createImageData(canvas.width,canvas.height),data=im.data;
 const solids=S.filter(q=>q.b>=base-1&&q.b<base+45&&q.h>5&&Math.abs(q.x-cx)<w/2+q.w/2+35&&Math.abs(q.y-cy)<d/2+q.d/2+35&&q.k!=='archglass'&&q.k!=='floor'&&q.k!=='deck');
 for(let j=0;j<canvas.height;j++)for(let i=0;i<canvas.width;i++){let x=cx-w/2+(i+.5)/canvas.width*w,y=cy+d/2-(j+.5)/canvas.height*d,occ=0;
  for(const q of solids){let dx=Math.max(0,Math.abs(x-q.x)-q.w/2),dy=Math.max(0,Math.abs(y-q.y)-q.d/2),dist=Math.hypot(dx,dy),range=Math.min(28,9+q.h*.20);if(dist<range){let f=1-dist/range;occ=Math.max(occ,.43*f*f);}}
  const edge=Math.min(w/2-Math.abs(x-cx),d/2-Math.abs(y-cy));occ*=Math.min(1,Math.max(0,edge/5));const k=(j*canvas.width+i)*4;data[k]=37;data[k+1]=32;data[k+2]=29;data[k+3]=Math.round(255*occ);
 }
 ctx.putImageData(im,0,0);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let o=mesh(new T.PlaneGeometry(w/40,d/40),mat,cx/40,(base+1.15)/40,-cy/40,0,false);o.rotation.x=-Math.PI/2;o.renderOrder=1;return o;
}
const contactLayers=[bakeRoomContact(-220,830,432,272,160),bakeRoomContact(-220,830,432,272,272),bakeRoomContact(-440,-840,264,216,0),bakeRoomContact(555,-820,352,224,0)];
scene.userData.cedarContactLayers=contactLayers;
// Recessed warm lights inside the lodge. No per-light dynamic shadows on mobile.
for(let i=0;i<28;i++){const a=i*2.399963,rad=32+(i%4)*3.0;artSlots.trees.push({x:Math.cos(a)*rad,y:-1.2,z:Math.sin(a)*rad,w:3,h:5.8+(i%5)*.65,d:3});}scene.userData.cedarArtSlots=artSlots;
scene.userData.cedarInteriorLights=[];for(const [x,y,b,power] of [[-340,835,248,4],[-110,820,248,4],[-340,845,360,3],[-110,845,360,3]]){const light=new T.PointLight(0xffc58a,power,4.7,2);light.position.set(x/40,b/40,-y/40);scene.add(light);light.userData.baseIntensity=power;scene.userData.cedarInteriorLights.push(light)}

// Real asset streaming with verified catalog IDs; independent failure, mobile triangle budget.
// Use API-provided glTF file if available, then the conventional CDN path.
const modelStatus={loaded:0,total:4,finished:0,placed:0,details:{},foliage:'local'};window.cedarModelReport=modelStatus;
const updateStatus=()=>{const el=document.getElementById('cedarModelStatus');if(el)el.textContent='Models '+modelStatus.loaded+'/'+modelStatus.total+' · '+modelStatus.placed+' props · foliage '+modelStatus.foliage+(modelStatus.finished===modelStatus.total?'':' · loading')};
async function modelURL(id){const fallback='https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/'+id+'/'+id+'_1k.gltf';try{const files=await(await cachedResponse('https://api.polyhaven.com/files/'+id)).json();const v=files?.gltf?.['1k']?.gltf?.url||files?.gltf?.['1k']?.glb?.url;return v||fallback}catch{return fallback}}
function triangles(root){let n=0;root.traverse(o=>{if(o.isMesh)n+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3});return n}
function buildInstances(root,slots,kind){
 root.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(root),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>Number.isFinite(v)&&v>.0001))throw Error('Invalid asset bounds');
 const count=triangles(root);if(!count)throw Error('Empty asset');
 const max=kind==='tree'?150000:kind==='rock'?110000:70000;
 const selected=slots.slice().sort((a,b)=>Math.hypot(a.x+5.5,a.z+14)-Math.hypot(b.x+5.5,b.z+14)).slice(0,Math.min(slots.length,Math.floor(max/count)));
 if(!selected.length)throw Error('Model exceeds mobile triangle budget: '+count);
 const entries=[];root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)entries.push(o)});if(!entries.length)throw Error('No static mesh');
 const placement=new T.Matrix4(),translate=new T.Matrix4(),rotate=new T.Matrix4(),scale=new T.Matrix4(),adjust=new T.Matrix4().makeTranslation(-center.x,-bounds.min.y,-center.z),mx=new T.Matrix4();const objects=[];
 for(const src of entries){const mat=src.material;for(const m of Array.isArray(mat)?mat:[mat]){if(m?.isMeshStandardMaterial&&m.transparent&&kind==='tree'){m.alphaTest=Math.max(m.alphaTest,.35);m.transparent=false;m.depthWrite=true}}
 const inst=new T.InstancedMesh(src.geometry,mat,selected.length);for(let i=0;i<selected.length;i++){const q=selected[i],ang=q.angle??(kind==='chair'?(i%2?Math.PI/2:-Math.PI/2):i*2.39996);let sx,sy,sz;if(kind==='tree'){sy=q.h/size.y;sx=sz=sy;}else{sx=q.w/size.x;sy=q.h/size.y;sz=q.d/size.z;if(kind==='chair'||Math.abs(Math.sin(ang))>.9&&(kind==='cabinet'||kind==='covered')){sx=q.d/size.x;sz=q.w/size.z;}}
 placement.copy(translate.makeTranslation(q.x,q.y,q.z)).multiply(rotate.makeRotationY(ang)).multiply(scale.makeScale(sx,sy,sz)).multiply(adjust);mx.copy(placement).multiply(src.matrixWorld);inst.setMatrixAt(i,mx);}
 inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=kind!=='tree'||count<35000;inst.receiveShadow=true;objects.push(inst);}
 for(const o of objects)scene.add(o);for(const q of selected)q.o.visible=false;return {placed:selected.length,triangles:count*selected.length}
}
// Use the small photographic twig/alpha atlas instead of downloading the 17-million-triangle source tree.
(async()=>{try{const base='https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pine_tree_01/pine_tree_01_';const [color,alpha,bark]=await Promise.all([photoTexture(base+'twig_diff_1k.jpg'),photoTexture(base+'twig_alpha_1k.jpg',true),photoTexture(base+'bark_diff_1k.jpg')]);const twig=document.createElement('canvas');twig.width=128;twig.height=256;const tg=twig.getContext('2d',{willReadFrequently:true}),mask=document.createElement('canvas');mask.width=128;mask.height=256;const mg=mask.getContext('2d',{willReadFrequently:true});
 // Crop only the individual upright twig on the atlas, excluding opaque cone UV islands.
 function crop(ctx,img){const w=img.width,h=img.height;ctx.drawImage(img,w*.028,h*.045,w*.194,h*.397,0,0,128,256)}
 crop(tg,color.image);crop(mg,alpha.image);let pixels=tg.getImageData(0,0,128,256),a=mg.getImageData(0,0,128,256);for(let i=0;i<pixels.data.length;i+=4){let x=(i/4)%128,y=Math.floor(i/512);let edge=Math.min(x,127-x,y,255-y);pixels.data[i+3]=Math.min(a.data[i],Math.max(0,edge*42));}tg.putImageData(pixels,0,0);
 const can=document.createElement('canvas');can.width=can.height=512;const g=can.getContext('2d');for(let i=0;i<46;i++){let a=i*2.399963,rad=25+(i%9)*15;g.save();g.translate(256+Math.cos(a)*rad,256+Math.sin(a)*rad);g.rotate(a+Math.PI/2);let h=145+(i%5)*12;g.drawImage(twig,-h*.25,-h,h*.50,h);g.restore();}
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;needleMat.map=t;needleMat.needsUpdate=true;M.trunk=mat(0xffffff,bark,{bumpMap:bark,bumpScale:.055});for(const q of natureFallbacks.tree){const stem=q.o.children[0];if(stem)stem.material=M.trunk;}modelStatus.foliage='photo';updateStatus();color.dispose();alpha.dispose();
 }catch(e){modelStatus.foliage='local';updateStatus();console.warn('Cedar foliage fallback',e.message)}})();
(async()=>{const tasks=[['chair','modern_arm_chair_01',propFallbacks.map(({q,o})=>({x:q.x/40,y:q.b/40,z:-q.y/40,w:q.w/40,h:q.h/40,d:q.d/40,o}))],['table','modern_coffee_table_01',interiorFallbacks.table],['cabinet','modern_wooden_cabinet',interiorFallbacks.cabinet],['covered','covered_car',interiorFallbacks.covered]];
 let loader;try{const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js');loader=new GLTFLoader();loader.setCrossOrigin('anonymous')}catch(e){modelStatus.finished=modelStatus.total;modelStatus.details.loader=String(e);updateStatus();return;}
 for(const [kind,id,slots] of tasks){try{let url=await modelURL(id),data;try{data=await loader.loadAsync(url)}catch(e){const fallback='https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/'+id+'/'+id+'_1k.gltf';if(url===fallback)throw e;data=await loader.loadAsync(fallback)}const info=buildInstances(data.scene,slots,kind);modelStatus.loaded++;modelStatus.placed+=info.placed;modelStatus.details[kind]=info;}catch(e){modelStatus.details[kind]={fallback:String(e.message||e)};console.warn('Cedar model fallback',kind,e.message)}finally{modelStatus.finished++;updateStatus()}}
})();
return walls}
return {id:'cedar-ridge',name:'Cedar Ridge',label:'CEDAR RIDGE',type:'procedural',online:false,mapView:{width:2400,height:2400,cx:0,cy:0},spawns,rescue:spawns.find(p=>p[1]>1000),extract:spawns[1],teamSide:(p,t)=>t==='CT'?p[1]<-500:p[1]>500,free,navigation,assets,build,diagnostics(){let n=navigation();return {nodes:n.length,edges:n.reduce((a,x)=>a+x[4].length,0),spawns:spawns.length,villaGround:n.filter(p=>p[0]>-410&&p[0]<-30&&p[1]>710&&p[1]<950&&p[2]===196).length,villaUpper:n.filter(p=>p[0]>-410&&p[0]<-30&&p[1]>710&&p[1]<950&&p[2]===308).length,balcony:n.filter(p=>p[0]>-410&&p[0]<-30&&p[1]>625&&p[1]<680&&p[2]===308).length,westStairs:n.filter(p=>p[0]<-440&&p[0]>-740&&Math.abs(p[1]-830)<45&&p[2]>196&&p[2]<308).length,eastStairs:n.filter(p=>p[0]>0&&p[0]<320&&Math.abs(p[1]-654)<45&&p[2]>196&&p[2]<308).length,guest:n.filter(p=>Math.abs(p[0]+440)<100&&Math.abs(p[1]+840)<75&&p[2]===36).length,garage:n.filter(p=>Math.abs(p[0]-555)<130&&Math.abs(p[1]+820)<85&&p[2]===36).length,poolDeck:n.filter(p=>Math.abs(p[0]+220)<200&&Math.abs(p[1]-492)<90&&p[2]>=184).length,windows:W.length,solid:S.length}}};
})();
