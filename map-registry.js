// CONTER map adapters. Existing engine units, no real-world geography.
export const assault={id:'assault',name:'Assault',label:'ASSAULT',type:'bsp',online:true,mapView:{width:4500,height:4800,cx:-720,cy:1000},spawns:[[640,160,48],[-576,352,48],[-576,128,48],[-320,352,48],[-832,352,48],[320,192,64],[-320,128,48],[-832,128,48],[640,320,48],[480,160,48],[-528,2544,380],[-528,2384,380],[96,2816,384],[-96,2816,384],[-656,1888,352],[-656,2080,352],[-288,1728,176],[-128,1648,176],[-496,2512,176],[-496,2352,176]],rescue:[-496,2512,176],extract:[640,160,48],teamSide:(p,team)=>team==='CT'?p[1]<800:p[1]>1500};
const blocks=[[-430,-310,160,420,160],[340,340,450,160,160],[-350,400,360,120,115],[390,-420,130,320,140],[0,0,220,220,96],[-720,0,105,170,84],[720,0,105,170,84]];
function clear(p,duck=false){const [x,y,z]=p;if(z<36||z>480||Math.abs(x)>1008||Math.abs(y)>1008)return false;const bottom=z-36,top=z+(duck?0:36);return !blocks.some(([cx,cy,w,d,h])=>Math.abs(x-cx)<w/2+16&&Math.abs(y-cy)<d/2+16&&bottom<h&&top>0);}
function makeNavigation(){const nodes=[],byCell=new Map(),step=48;for(let x=-960;x<=960;x+=step)for(let y=-960;y<=960;y+=step){if(!clear([x,y,36]))continue;byCell.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){let j=byCell.get((n[0]+dx)+':'+(n[1]+dy));if(j===undefined)continue;let good=true;for(let k=1;k<=12;k++)if(!clear([n[0]+dx*k/12,n[1]+dy*k/12,36])){good=false;break}if(good)n[4].push([j,0])}return nodes}
const spawns=[[-864,-864,36],[-528,-864,36],[0,-864,36],[528,-864,36],[864,-864,36],[-864,864,36],[-528,864,36],[0,864,36],[528,864,36],[864,864,36],[-864,-432,36],[864,432,36]];
const prism={id:'prism',name:'Prism',label:'PRISM',type:'procedural',online:true,mapView:{width:2240,height:2240,cx:0,cy:0},spawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:clear,
 assets(){const mapcells=[];for(let x=-960;x<=960;x+=64)for(let y=-960;y<=960;y+=64)if(clear([x,y,36]))mapcells.push([x,y,false]);return {start:spawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
 navigation:makeNavigation,
 build(T,scene){const walls=[];let seed=8931;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function texture(paint,rx,ry){const c=document.createElement('canvas');c.width=c.height=256;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
 const pavement=texture(g=>{g.fillStyle='#91928f';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){let v=137+Math.floor(rnd()*24);g.fillStyle='rgb('+v+','+(v+2)+','+(v+3)+')';g.fillRect(x+1,y+1,62,62)}for(let i=0;i<7000;i++){g.fillStyle=rnd()>.5?'#ffffff15':'#242d3018';g.fillRect(rnd()*256,rnd()*256,1,1)}},8,8);
 const panels=texture(g=>{g.fillStyle='#45525d';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){let gr=g.createLinearGradient(x,y,x+64,y+64);gr.addColorStop(0,'#8e9ca5');gr.addColorStop(.5,'#6c7d89');gr.addColorStop(1,'#5f6c76');g.fillStyle=gr;g.fillRect(x+2,y+2,60,60);g.fillStyle='#b6bcbf';g.fillRect(x+5,y+5,1,1);g.fillRect(x+58,y+5,1,1)}},3,2);
 const copper=texture(g=>{g.fillStyle='#bfa16a';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=16){g.fillStyle=x%32?'#93794f':'#d1b786';g.fillRect(x,0,1,256)}for(let i=0;i<4000;i++){g.fillStyle='#342b2210';g.fillRect(rnd()*256,rnd()*256,1,2)}},4,1);
 const glass=texture(g=>{let gr=g.createLinearGradient(0,0,256,256);gr.addColorStop(0,'#9cbcc5');gr.addColorStop(.5,'#527b8b');gr.addColorStop(1,'#394f61');g.fillStyle=gr;g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){g.strokeStyle='#233840';g.lineWidth=2;g.strokeRect(x,y,64,64);g.fillStyle=rnd()>.7?'#b6d5d518':'#1c2e4316';g.fillRect(x+2,y+2,60,60)}},3,2);
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.82,metalness:.08,...extra});const floorMat=mat(0xffffff,pavement),wallMat=mat(0xffffff,panels),accent=mat(0xffffff,copper,{metalness:.38,roughness:.46}),trim=mat(0x7d9797),roof=mat(0x697177),glassMat=mat(0xffffff,glass,{metalness:.28,roughness:.25});
 function cube(x,y,w,d,h,m,solid=true,base=0){const o=new T.Mesh(new T.BoxGeometry(w/40,h/40,d/40),m);o.position.set(x/40,(base+h/2)/40,-y/40);o.receiveShadow=true;o.castShadow=solid;scene.add(o);if(solid)walls.push(o);return o}
 cube(0,0,2112,2112,8,floorMat,true,-8);for(let i=0;i<blocks.length;i++){const [x,y,w,d,h]=blocks[i],facade=i%3===1?glassMat:wallMat;cube(x,y,w,d,h,[facade,facade,roof,roof,facade,facade]);cube(x,y,w+.5,d+.5,8,accent,false,h-8)}
 cube(-1040,0,32,2112,230,wallMat);cube(1040,0,32,2112,230,wallMat);cube(0,-1040,2112,32,230,wallMat);cube(0,1040,2112,32,230,wallMat);
 for(let i=-896;i<=896;i+=128){cube(i,0,2,2016,.7,trim,false,.05);cube(0,i,2016,2,.7,trim,false,.05)}return walls;}
};
// A wholly original science-fiction exhibition arena. Not a real district or office site.
// Shared engine coordinates are 40 units per metre; collision and visible geometry share the same definitions.
const auroraBlocks=[
 [-528,-352,224,224,152], [464,400,288,160,152],
 [-464,432,288,160,112], [528,-400,160,288,128],
 [0,0,176,176,72], [-176,-576,160,112,76], [176,576,160,112,76],
 [-784,128,112,208,104], [784,-128,112,208,104]
];
function auroraFree(p,duck=false){const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>480||Math.abs(x)>1008||Math.abs(y)>1008)return false;return !auroraBlocks.some(([cx,cy,w,d,h])=>Math.abs(x-cx)<w/2+16&&Math.abs(y-cy)<d/2+16&&z-36<h);}
function auroraNav(){const nodes=[],by=new Map(),step=48;for(let x=-960;x<=960;x+=step)for(let y=-960;y<=960;y+=step){if(!auroraFree([x,y,36]))continue;by.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const j=by.get((n[0]+dx)+':'+(n[1]+dy));if(j==null)continue;let ok=true;for(let k=1;k<=12;k++){if(!auroraFree([n[0]+dx*k/12,n[1]+dy*k/12,36])){ok=false;break}}if(ok)n[4].push([j,0]);}return nodes}
const auroraSpawns=[[-864,-864,36],[-432,-864,36],[0,-864,36],[432,-864,36],[864,-864,36],[-864,864,36],[-432,864,36],[0,864,36],[432,864,36],[864,864,36],[-864,-480,36],[864,480,36]];
const aurora={id:'aurora',name:'Aurora',label:'AURORA',type:'procedural',online:true,mapView:{width:2240,height:2240,cx:0,cy:0},spawns:auroraSpawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:auroraFree,navigation:auroraNav,
 assets(){const mapcells=[];for(let x=-960;x<=960;x+=64)for(let y=-960;y<=960;y+=64)if(auroraFree([x,y,36]))mapcells.push([x,y,false]);return {start:auroraSpawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
 build(T,scene){
 const walls=[],decorations=new Map();let seed=9174;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function tex(paint,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=512;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
 const pavement=tex(g=>{g.fillStyle='#b4ae9e';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=128){let v=155+Math.floor(rnd()*28);g.fillStyle='rgb('+(v+11)+','+(v+7)+','+v+')';g.fillRect(x+1,y+1,126,62)}for(let i=0;i<14000;i++){g.fillStyle=rnd()>.5?'#ffffff16':'#423a3016';g.fillRect(rnd()*512,rnd()*512,1,1)}},10,10);
 const cladding=tex(g=>{g.fillStyle='#987c48';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=48)for(let x=0;x<512;x+=48){let a=x+(y%96?24:0);g.beginPath();g.moveTo(a-24,y+48);g.lineTo(a,y);g.lineTo(a+24,y+48);g.closePath();g.fillStyle=['#c1a56b','#b39860','#9f834f','#d8ba79'][Math.floor(rnd()*4)];g.fill();g.strokeStyle='#74603e';g.lineWidth=1.5;g.stroke()}},3,4);
 const glass=tex(g=>{let gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#91b9cb');gr.addColorStop(.45,'#4e7794');gr.addColorStop(1,'#30475d');g.fillStyle=gr;g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){g.strokeStyle='#314752';g.lineWidth=3;g.strokeRect(x,y,64,64);g.fillStyle=rnd()>.82?'#d8e6da44':'#203a5418';g.fillRect(x+3,y+3,58,58)}},3,3);
 const relief=tex(g=>{g.fillStyle='#8d8d8d';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=48)for(let x=0;x<512;x+=48){let p=x+(y%96?24:0);g.beginPath();g.moveTo(p-24,y+48);g.lineTo(p,y);g.lineTo(p+24,y+48);g.closePath();g.fillStyle='#b3b3b3';g.fill();g.strokeStyle='#555555';g.lineWidth=2;g.stroke()}},3,4);relief.colorSpace=T.NoColorSpace;
 const concrete=tex(g=>{g.fillStyle='#c0b6a5';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=256){g.fillStyle=y%256?'#b8ae9e':'#c4bbad';g.fillRect(x+1,y+1,254,126)}for(let i=0;i<10000;i++){g.fillStyle=rnd()>.5?'#ffffff16':'#423a3014';g.fillRect(rnd()*512,rnd()*512,1,1)}},2,2);
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.8,metalness:.08,...extra});
 const floor=mat(0xffffff,pavement),gold=mat(0xffffff,cladding,{roughness:.43,metalness:.32,bumpMap:relief,bumpScale:.045}),blue=mat(0xffffff,glass,{roughness:.24,metalness:.35,envMapIntensity:.65}),stone=mat(0xffffff,concrete),dark=mat(0x384451),roof=mat(0x879297),teal=mat(0x327b85),line=mat(0xd2c1a1),light=mat(0xd9f1eb,null,{emissive:0x91d0cf,emissiveIntensity:.55});
 function box(x,y,w,d,h,m,solid=false,base=0){
 // Batch repeated decorative boxes by material. Solid meshes remain independent for raycasts.
 if(!solid){let group=decorations.get(m);if(!group){group=[];decorations.set(m,group)}group.push([x/40,(base+h/2)/40,-y/40,w/40,h/40,d/40]);return null}
 const o=new T.Mesh(new T.BoxGeometry(w/40,h/40,d/40),m);o.position.set(x/40,(base+h/2)/40,-y/40);o.receiveShadow=true;o.castShadow=true;scene.add(o);walls.push(o);return o
 }
 function flushDecorations(){
 const unit=new T.BoxGeometry(1,1,1),matrix=new T.Matrix4();
 // Use a stable key for multi-material arrays too; preserve UVs and face material assignments.
 const batches=new Map();for(const [material,items] of decorations){const key=Array.isArray(material)?material.map(m=>m.uuid).join(':'):material.uuid;let batch=batches.get(key);if(!batch){batch={material,items:[]};batches.set(key,batch)}batch.items.push(...items)}
 for(const {material,items} of batches.values()){const mesh=new T.InstancedMesh(unit,material,items.length);for(let i=0;i<items.length;i++){const [x,y,z,w,h,d]=items[i];matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);mesh.setMatrixAt(i,matrix)}mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;mesh.castShadow=false;scene.add(mesh)}
 scene.userData.auroraBatches=batches.size;
 }
 box(0,0,2112,2112,8,floor,true,-8);
 // Low-profile inlaid pavement strips; decorative only.
 for(const side of [-1,1]){box(side*970,0,8,1940,.4,teal,false,.04);box(0,side*970,1940,8,.4,teal,false,.04);}
 for(let i=0;i<auroraBlocks.length;i++){let [x,y,w,d,h]=auroraBlocks[i],facade=i%3===0?gold:i%3===1?blue:stone;const core=box(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],true);/* Surface-only decorative detail avoids overlapping coplanar solid geometry. */ for(let sign of [-1,1]){box(x,y+sign*d/2,w,.6,5,dark,false,h-5);box(x+sign*w/2,y,.6,d,5,dark,false,h-5);box(x,y+sign*d/2,w,.6,4,line,false,0);box(x+sign*w/2,y,.6,d,4,line,false,0);}}
 for(const side of [-1,1]){box(side*1040,0,32,2112,230,dark,true);box(0,side*1040,2112,32,230,dark,true);box(side*1040,0,32.7,2112,9,gold,false,221);box(0,side*1040,2112,32.7,9,gold,false,221);}
 // Original abstract skyline outside the playable boundary; purely decorative.
 for(let i=0;i<7;i++){let x=-1230+i*410;let h=440+(i%3)*140;box(x,1530,260,210,h,[gold,gold,roof,roof,blue,blue],false);box(x,1530,260.7,210.7,12,dark,false,h-12);
 // Abstract terraced skyline: alternating setbacks and glass crowns.
 const crown=70+(i%3)*28;box(x+(i%2?22:-22),1530,176,144,crown,[blue,blue,roof,roof,blue,blue],false,h);
 box(x+(i%2?22:-22),1530,177,145,7,gold,false,h+crown-7);
 for(let side of [-1,1]){box(x+side*110,1424,8,1.6,h-20,gold,false,8);}
 }
 for(let side of [-1,1])for(let i=0;i<3;i++){let y=-720+i*720;let h=400+(i%2)*130;box(side*1450,y,220,300,h,[blue,blue,roof,roof,gold,gold],false);box(side*1450,y,152,216,64,[gold,gold,roof,roof,blue,blue],false,h);}
 for(let x=-896;x<=896;x+=128){box(x,0,1.3,2016,.5,line,false,.02);box(0,x,2016,1.3,.5,line,false,.02);}
 // Edge lights are visual-only, outside the player collision boundary.
 for(let side of [-1,1])for(let j=-768;j<=768;j+=256){box(side*1038,j,20,9,5,light,false,205);box(j,side*1038,9,20,5,light,false,205);}
 // Sculptural light columns along the exterior silhouette, never in the playable space.
 for(let i=0;i<5;i++){let x=-800+i*400;box(x,1190,30,30,270,stone,false);box(x,1190,34,34,14,light,false,270);}
 flushDecorations();return walls;}
};

export function selectMap(url){const p=new URL(url).searchParams;return p.get('map')==='prism'?prism:p.get('map')==='aurora'?aurora:assault}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const nav=map.navigation();if(!nav.length||!map.spawns.every(p=>map.free(p)))throw Error('Invalid procedural map');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(let [j] of nav[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j)}if(seen.size!==nav.length)throw Error('Disconnected procedural navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective positions');return {nodes:nav.length,edges:nav.reduce((a,n)=>a+n[4].length,0),reachable:seen.size};}return {spawns:map.spawns.length};}
