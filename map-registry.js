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
 [-528,-352,320,320,650], [464,400,320,320,650],
 [-464,432,320,320,650], [528,-400,320,320,650],
 [0,0,176,176,72], [-176,-576,160,112,76], [176,576,160,112,76],
 [-784,128,112,208,104], [784,-128,112,208,104],
 // Original, asymmetrical exhibition halls, unrelated to the referenced site's arrangement.
 [-1180,-570,360,440,245], [1100,600,420,320,210], [-300,1190,560,300,185]
];
function auroraFree(p,duck=false){const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>480||Math.abs(x)>1488||Math.abs(y)>1488)return false;return !auroraBlocks.some(([cx,cy,w,d,h])=>Math.abs(x-cx)<w/2+16&&Math.abs(y-cy)<d/2+16&&z-36<h);}
function auroraNav(){const nodes=[],by=new Map(),step=48;for(let x=-1440;x<=1440;x+=step)for(let y=-1440;y<=1440;y+=step){if(!auroraFree([x,y,36]))continue;by.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const j=by.get((n[0]+dx)+':'+(n[1]+dy));if(j==null)continue;let ok=true;for(let k=1;k<=12;k++){if(!auroraFree([n[0]+dx*k/12,n[1]+dy*k/12,36])){ok=false;break}}if(ok)n[4].push([j,0]);}return nodes}
const auroraSpawns=[[-864,-864,36],[-432,-864,36],[0,-864,36],[432,-864,36],[864,-864,36],[-864,864,36],[-432,864,36],[0,864,36],[432,864,36],[864,864,36],[-864,-480,36],[864,480,36]];
const aurora={id:'aurora',name:'Digital City (fictional)',label:'DIGITAL CITY',slug:'digital-city',type:'procedural',online:true,mapView:{width:3200,height:3200,cx:0,cy:0},spawns:auroraSpawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:auroraFree,navigation:auroraNav,
 assets(){const mapcells=[];for(let x=-1440;x<=1440;x+=64)for(let y=-1440;y<=1440;y+=64)if(auroraFree([x,y,36]))mapcells.push([x,y,false]);return {start:auroraSpawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
 build(T,scene){
 const walls=[],decorations=new Map();let seed=9174;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function tex(paint,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=512;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
 const pavement=tex(g=>{g.fillStyle='#a49e91';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){let v=165+Math.floor(rnd()*15);g.fillStyle='rgb('+(v+8)+','+(v+5)+','+v+')';g.fillRect(x+1,y+1,62,62);}for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=128){g.fillStyle='#92938c';g.beginPath();g.moveTo(x+16,y+16);g.lineTo(x+112,y+64);g.lineTo(x+16,y+112);g.lineTo(x+42,y+64);g.closePath();g.fill();}for(let i=0;i<18000;i++){g.fillStyle=rnd()>.5?'#ffffff14':'#665a4518';g.fillRect(rnd()*512,rnd()*512,1,1)}},6,6);
 const asphaltTex=tex(g=>{g.fillStyle='#55595a';g.fillRect(0,0,512,512);for(let i=0;i<42000;i++){let v=65+Math.floor(rnd()*55);g.fillStyle='rgb('+v+','+v+','+v+')';g.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd())}},12,2);
 // Revision 25: matched metallic panel color and relief textures.
 const paintPanels=(g,bump=false)=>{g.fillStyle=bump?'#303030':'#53452f';g.fillRect(0,0,512,512);for(let y=-32;y<=544;y+=32)for(let x=-64;x<=576;x+=64){const cx=x+((y/32)%2?32:0),cy=y;g.beginPath();g.moveTo(cx,cy-29);g.lineTo(cx+29,cy);g.lineTo(cx,cy+29);g.lineTo(cx-29,cy);g.closePath();if(bump)g.fillStyle='#bcbcbc';else{const grad=g.createLinearGradient(cx-29,cy-29,cx+29,cy+29);grad.addColorStop(0,'#e1c17d');grad.addColorStop(.5,'#b89a60');grad.addColorStop(1,'#98763e');g.fillStyle=grad;}g.fill();g.strokeStyle=bump?'#ededed':'#f0d39a';g.lineWidth=1.4;g.stroke();g.save();g.clip();g.fillStyle=bump?'#555555':'#635035';for(let j=-28;j<=28;j+=4)for(let k=-28;k<=28;k+=4){g.beginPath();g.arc(cx+k,cy+j,0.85,0,Math.PI*2);g.fill();}g.restore();}};
 const cladding=tex(g=>paintPanels(g),2,3);
 const panelRelief=tex(g=>paintPanels(g,true),2,3);panelRelief.colorSpace=T.NoColorSpace;
 const glass=tex(g=>{let gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#60849c');gr.addColorStop(.45,'#36556d');gr.addColorStop(1,'#243a4b');g.fillStyle=gr;g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){g.strokeStyle='#314752';g.lineWidth=3;g.strokeRect(x,y,64,64);g.fillStyle=rnd()>.82?'#d8e6da44':'#203a5418';g.fillRect(x+3,y+3,58,58)}},3,3);
 const relief=tex(g=>{g.fillStyle='#8d8d8d';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=48)for(let x=0;x<512;x+=48){let p=x+(y%96?24:0);g.beginPath();g.moveTo(p-24,y+48);g.lineTo(p,y);g.lineTo(p+24,y+48);g.closePath();g.fillStyle='#b3b3b3';g.fill();g.strokeStyle='#555555';g.lineWidth=2;g.stroke()}},3,4);relief.colorSpace=T.NoColorSpace;
 const concrete=tex(g=>{g.fillStyle='#c0b6a5';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=256){g.fillStyle=y%256?'#b8ae9e':'#c4bbad';g.fillRect(x+1,y+1,254,126)}for(let i=0;i<10000;i++){g.fillStyle=rnd()>.5?'#ffffff16':'#423a3014';g.fillRect(rnd()*512,rnd()*512,1,1)}},2,2);
 // Architectural curtain wall, distinct from any real building: broad blue glazing, angled bronze wings and repeated floor plates.
 const towerFace=tex(g=>{g.fillStyle='#bca16a';g.fillRect(0,0,512,512);let gr=g.createLinearGradient(0,0,512,0);gr.addColorStop(0,'#31576c');gr.addColorStop(.42,'#80adc1');gr.addColorStop(.62,'#527c91');gr.addColorStop(1,'#244658');g.fillStyle=gr;g.beginPath();g.moveTo(84,0);g.lineTo(405,0);g.lineTo(454,512);g.lineTo(52,512);g.closePath();g.fill();for(let y=0;y<512;y+=32){g.fillStyle='#344b56';g.fillRect(72,y,367,3);g.fillStyle='#b8d3df55';g.fillRect(76,y+4,359,2)}for(let x=90;x<440;x+=41){g.fillStyle='#364b56';g.fillRect(x,0,2,512)}for(let y=0;y<512;y+=16)for(let x=0;x<512;x+=16){if(x>64&&x<448)continue;g.fillStyle=rnd()>.5?'#e6cb8b55':'#785d3a55';g.fillRect(x,y,14,14)}},1,1);
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.8,metalness:.08,...extra});
 const facadeTower=mat(0xffffff,towerFace,{roughness:.43,metalness:.22}),curtainGlass=mat(0xffffff,glass,{roughness:.24,metalness:.12,side:T.DoubleSide,emissive:0x315c80,emissiveIntensity:.32}),leaf=mat(0x3e633e),leafLight=mat(0x708c4b),bark=mat(0x967b58),soil=mat(0x536642),water=mat(0x4396ae,null,{roughness:.2,metalness:.25}),floor=mat(0xe6e0d5,pavement,{roughness:.65}),gold=mat(0xffffff,cladding,{roughness:.42,metalness:.38,bumpMap:panelRelief,bumpScale:.018,emissive:0x8c632b,emissiveIntensity:.09}),blue=mat(0xffffff,glass,{roughness:.24,metalness:.35,envMapIntensity:.65}),stone=mat(0xffffff,concrete),dark=mat(0x384451),roof=mat(0x879297),teal=mat(0x327b85),line=mat(0xd2c1a1),light=mat(0xd9f1eb,null,{emissive:0x91d0cf,emissiveIntensity:.55});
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
 box(0,0,3072,3072,8,floor,true,-8);
 const asphaltMat=mat(0xffffff,asphaltTex,{roughness:.97}),kerbMat=mat(0xd8cfbd),jointMat=mat(0x9b9384);
 // Flush perimeter paving bands; no changes to collision or navigation.
 for(const side of [-1,1]){
 box(side*1480,0,96,3072,.12,asphaltMat,false,.02);
 box(0,side*1480,2880,96,.12,asphaltMat,false,.02);
 box(side*1430,0,5,2860,.15,kerbMat,false,.15);
 box(0,side*1430,2860,5,.15,kerbMat,false,.15);
 for(let p=-900;p<=900;p+=80){box(side*1430,p,5,.8,.17,jointMat,false,.16);box(p,side*1430,.8,5,.17,jointMat,false,.16);}
 }
 // Low-profile inlaid pavement strips; decorative only.
 for(const side of [-1,1]){box(side*1450,0,8,2900,.4,teal,false,.04);box(0,side*1450,2900,8,.4,teal,false,.04);}
 // Original architectural language: shallow convex ribbon glazing, bronze surrounds and vertical fins.
 // The thin skin stays within the existing player clearance; no changes to navigable footprints.
 const litGold=[],litGlass=[],bronze=gold,roofMat=roof,cream=stone;
 function tower(x,z,w,d,h,angle){
 const group=new T.Group();group.position.set(x,0,z);group.rotation.y=angle;scene.add(group);
 function part(g,mat){let m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;group.add(m);return m}
 function panel(v,uv,idx,mat){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return part(g,mat)}
 const goldFace=gold.clone();goldFace.side=T.DoubleSide;const glassFace=curtainGlass.clone();glassFace.side=T.DoubleSide;litGlass.push(glassFace);litGold.push(goldFace);
 // Continuous recessed, tapered glass arch surrounded by the golden shell.
 const rows=40,edge=t=>w*.46*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),.48),recess=(u,t)=>d/2-.08-Math.min(d*.23,2.1)*Math.sin(Math.PI*(u+1)/2)*Math.pow(1-t,.65);
 const vv=[],uv=[],ii=[],cols=16;
 for(let i=0;i<=rows;i++){let t=i/rows,span=edge(t);for(let j=0;j<=cols;j++){let u=j/cols*2-1;vv.push(span*u,t*h,recess(u,t));uv.push(j/cols,t);if(i<rows&&j<cols){let k=i*(cols+1)+j;ii.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)}}}
 panel(vv,uv,ii,glassFace);
 for(let side of [-1,1]){let v=[],u=[],idx=[];for(let i=0;i<=rows;i++){let t=i/rows,e=edge(t)*side;v.push(side*w/2,t*h,d/2,e,t*h,d/2);u.push(side<0?0:1,t,(e+w/2)/w,t);if(i<rows){let k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}panel(v,u,idx,goldFace)}
 let back=part(new T.BoxGeometry(w,h,.35),gold);back.castShadow=true;back.position.set(0,h/2,-d/2);for(let side of [-1,1]){let m=part(new T.BoxGeometry(.35,h,d),gold);m.castShadow=true;m.position.set(side*w/2,h/2,0)}
 let top=part(new T.BoxGeometry(w+.28,.7,d+.28),bronze);top.position.y=h+.15;let roof=part(new T.BoxGeometry(w-1.2,.25,d-1.2),roofMat);roof.position.y=h+.57;
 for(let j=0;j<4;j++){let m=part(new T.BoxGeometry(w*.12,.8,d*.15),dark);m.position.set(-w*.3+j*w*.2,h+1,-d*.19)}
 let plinth=part(new T.BoxGeometry(w+.12,.35,d+.12),cream);plinth.position.y=.175;
 
 // Add depth at the glass edge, slim mullions and articulated roof trim.
 const mullionMat=new T.MeshStandardMaterial({color:0x52606a,roughness:.42,metalness:.42});
 for(let side of [-1,1]){const points=[];for(let i=0;i<=rows;i++){const t=i/rows;points.push(new T.Vector3(side*edge(t),t*h,d/2+.045))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),40,.085,5,false),bronze)}
 for(let f=1;f<13;f++){const t=f/14,span=edge(t);const points=[];for(let j=0;j<=12;j++){const u=j/6-1;points.push(new T.Vector3(span*u,t*h,recess(u,t)+.025))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),12,.033,4,false),mullionMat)}
 // Articulated curtain-wall vertical divisions and layered side elevations.
 for(let j=1;j<8;j++){const u=j/4-1,points=[];for(let k=0;k<=32;k++){const t=k/32;points.push(new T.Vector3(edge(t)*u,t*h,recess(u,t)+.035))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.022,4,false),mullionMat)}
 for(const side of [-1,1]){
 for(let j=1;j<5;j++){const z=(j/5-.5)*d;const fin=part(new T.BoxGeometry(.065,h-.45,.095),bronze);fin.position.set(side*(w/2+.035),h/2,z)}
 for(let j=1;j<5;j++){const xx=(j/5-.5)*w;const fin=part(new T.BoxGeometry(.095,h-.45,.065),bronze);fin.position.set(xx,h/2,-d/2-.035)}
 const trim=part(new T.BoxGeometry(.09,.28,d+.08),cream);trim.position.set(side*w/2,.35,0);
 }
 const crown=part(new T.BoxGeometry(w*.78,.22,d*.72),roofMat);crown.position.y=h+.78;
 // Revision 31C: layered horizontal facade bands and blue-grey roof panels.
 const bandMat=new T.MeshStandardMaterial({color:0xc7a467,metalness:.48,roughness:.4});
 const roofPanelMat=new T.MeshStandardMaterial({color:0x537484,metalness:.35,roughness:.38});
 const bandCount=15,bandMesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),bandMat,bandCount*5);
 const bm=new T.Matrix4();let bi=0;
 function band(x,y,z,sx,sy,sz){bm.makeScale(sx,sy,sz);bm.setPosition(x,y,z);bandMesh.setMatrixAt(bi++,bm);}
 for(let k=1;k<=bandCount;k++){const t=k/(bandCount+1),y=t*h,e=edge(t),wing=(w/2-e);
 band(0,y,-d/2-.045,w,.045,.08);
 for(const sign of [-1,1]){band(sign*(w/2+.045),y,0,.08,.045,d);band(sign*(e+wing/2),y,d/2+.045,wing,.045,.08);}
 }
 bandMesh.instanceMatrix.needsUpdate=true;group.add(bandMesh);
 const roofPanels=new T.InstancedMesh(new T.BoxGeometry(1,1,1),roofPanelMat,36);
 for(let i=0;i<36;i++){const xx=i%6,zz=Math.floor(i/6),pw=w*.72/6,pd=d*.66/6;bm.makeScale(pw*.96,.07,pd*.96);bm.setPosition((xx-2.5)*pw,h+.94,(zz-2.5)*pd);roofPanels.setMatrixAt(i,bm);}
 roofPanels.instanceMatrix.needsUpdate=true;group.add(roofPanels);

 // Layered architectural trim, recessed decorative panels and roof parapets.
 const trimMat=new T.MeshStandardMaterial({color:0xc6a66a,metalness:.42,roughness:.34});
 const baseMat=new T.MeshStandardMaterial({color:0xd2c7b1,roughness:.72});
 for(const sign of [-1,1]){
 const column=part(new T.BoxGeometry(.16,h*.88,.16),trimMat);column.position.set(sign*(w/2-.08),h*.46,d/2-.08);
 const sill=part(new T.BoxGeometry(w,.12,.09),baseMat);sill.position.set(0,.38,sign*(d/2-.045));
 const parapet=part(new T.BoxGeometry(w,.22,.12),trimMat);parapet.position.set(0,h+.55,sign*(d/2-.06));
 const sideParapet=part(new T.BoxGeometry(.12,.22,d),trimMat);sideParapet.position.set(sign*(w/2-.06),h+.55,0);
 for(let k=1;k<5;k++){const band=part(new T.BoxGeometry(.055,.045,d),trimMat);band.position.set(sign*w/2,h*k/5,0);}
 }
 const header=part(new T.BoxGeometry(w*.62,.15,.16),trimMat);header.position.set(0,h*.91,d/2-.08);
 const roofBorder=part(new T.BoxGeometry(w+.5,.11,d+.5),bronze);roofBorder.position.y=h-.4;
 // Revision 24: deepen the original tower's sculptural envelope with layered edge returns.
 for(const sign of [-1,1]){
 const v=[],uvs=[],indices=[];
 for(let i=0;i<=rows;i++){const t=i/rows,e=sign*edge(t),inner=e-sign*Math.min(.16,edge(t)*.12);
 v.push(e,t*h,d/2,inner,t*h,d/2-.24);uvs.push(0,t,1,t);
 if(i<rows){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}
 panel(v,uvs,indices,goldFace);
 }
 const screenMat=new T.MeshStandardMaterial({color:0x927b50,metalness:.55,roughness:.38});
 for(const sign of [-1,1]){
 const rail=part(new T.BoxGeometry(w,.055,.055),screenMat);rail.position.set(0,h+1.05,sign*(d/2-.12));
 const sideRail=part(new T.BoxGeometry(.055,.055,d),screenMat);sideRail.position.set(sign*(w/2-.12),h+1.05,0);
 }
 const a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle)),hw=(w*a+d*b)/2,hd=(w*b+d*a)/2;
}

 // Mosaic finish for the existing decorative water feature.
 const mosaic=tex(g=>{g.fillStyle='#496675';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)for(let x=0;x<512;x+=32){g.fillStyle=['#376a87','#477f99','#598ca0','#29546b'][Math.floor(rnd()*4)];g.fillRect(x+1,y+1,30,30);g.fillStyle='#b5d4df38';g.fillRect(x+2,y+2,28,2);}},2,2);
 const tileMat=mat(0xffffff,mosaic,{roughness:.31,metalness:.12});
 const basinGlow=mat(0xa5d7e9,null,{emissive:0x83c7ff,emissiveIntensity:.1,roughness:.25});
 // Distinct invented layout, with four identical towers at the existing fictional arena centers.
 for(let i=0;i<auroraBlocks.length;i++){const [x,y,w,d,h]=auroraBlocks[i];const isTower=i<4;const facade=isTower?gold:i>=9?curtainGlass:stone;
 const collider=box(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],true);
 if(isTower){collider.material=new T.MeshBasicMaterial({visible:false});collider.castShadow=false;tower(x/40,-y/40,w/40,d/40,h/40,y<0?Math.PI:0);}
 else if(i===4){box(x,y,w-.4,d-.4,1.2,stone,false,h);const basin=new T.Mesh(new T.CylinderGeometry(1.88,1.88,.035,48),water);basin.position.set(x/40,h/40+.035,-y/40);basin.receiveShadow=true;scene.add(basin);const rim=new T.Mesh(new T.TorusGeometry(1.9,.075,8,64),tileMat);rim.rotation.x=-Math.PI/2;rim.position.set(x/40,h/40+.065,-y/40);scene.add(rim);const lightRing=new T.Mesh(new T.TorusGeometry(1.80,.017,5,64),basinGlow);lightRing.rotation.x=-Math.PI/2;lightRing.position.set(x/40,h/40+.058,-y/40);scene.add(lightRing);for(let sign of [-1,1]){box(x,y+sign*(d/2-5),w,10,3,stone,false,h);box(x+sign*(w/2-5),y,10,d,3,stone,false,h)}}
 else if(i>=9){box(x,y,w+4,d+4,9,gold,false,h);box(x,y,w*.68,d*.70,24,roof,false,h+9);for(let sign of [-1,1])for(let k=-2;k<=2;k++){box(x+k*w/6,y+sign*d/2,3,3,h,stone,false);box(x+sign*w/2,y+k*d/6,3,3,h,stone,false);}} else {box(x,y,w-.5,d-.5,1.4,i>=5?soil:roof,false,h);for(let sign of [-1,1]){box(x,y+sign*d/2,w,.6,5,gold,false,h-5);box(x+sign*w/2,y,.6,d,5,gold,false,h-5);}}
 }
 // Landscaped perimeter and generic plaza planting. Trees sit on the existing solid planters or beyond the playable boundary.
 const trunkGeo=new T.CylinderGeometry(.65,1,1,8),palms=[],fronds=[],fans=[],bands=[],crowns=[],shrubs=[],grasses=[];
 // A bent, tapered leaf blade with small leaflets, rather than the previous oval foliage.
 const frondPositions=[],frondIndices=[];
 function leafTriangle(a,b,c){frondPositions.push(...a,...b,...c)}
 for(let k=0;k<15;k++){let t=k/15,n=(k+1)/15;const height=v=>.36*Math.sin(v*Math.PI)-.40*v*v;let wa=.12*Math.sin(Math.PI*t)+.015,wb=.12*Math.sin(Math.PI*n)+.002;leafTriangle([t,height(t),-wa],[n,height(n),-wb],[t,height(t),wa]);leafTriangle([t,height(t),wa],[n,height(n),-wb],[n,height(n),wb]);for(let sign of [-1,1]){let width=.24*Math.sin(Math.PI*(t+.03));leafTriangle([t,height(t),0],[Math.min(1,t+.13),height(n)-.035,sign*width],[n,height(n),0]);}}
 const leafGeo=new T.BufferGeometry();leafGeo.setAttribute('position',new T.Float32BufferAttribute(frondPositions,3));leafGeo.computeVertexNormals();leaf.side=T.DoubleSide;leafLight.side=T.DoubleSide;
 // Pleated fan-palm blades: a lightweight folded leaf with individually tapered segments.
 const fanVertices=[];for(let i=0;i<17;i++){const t=-1.02+i*2.04/16,dx=Math.cos(t),dz=Math.sin(t),len=.83+.16*Math.cos(t);const tip=[.25+dx*len,.12-.22*Math.abs(dz),dz*len],left=[.25+dx*.55,.25,dz*.55-.035],right=[.25+dx*.55,.18,dz*.55+.035];fanVertices.push(0,0,0,...left,...right,...left,...tip,...right);}
 const fanGeo=new T.BufferGeometry();fanGeo.setAttribute('position',new T.Float32BufferAttribute(fanVertices,3));fanGeo.computeVertexNormals();
 function fanPalm(x,y,h,base){palms.push([x/40,(base+h/2)/40,-y/40,.19,h/40,.19]);for(let k=6;k<h;k+=7)bands.push([x/40,(base+k)/40,-y/40,.18,.04,.18]);crowns.push([x/40,(base+h)/40,-y/40,.24,.27,.24]);for(let i=0;i<12;i++){const scale=.66+rnd()*.35;fans.push([x/40,(base+h)/40+.03+(i%2)*.12,-y/40,scale,scale*(.8+rnd()*.5),scale,-i*Math.PI/6]);}}
 function palm(x,y,h,base=0){palms.push([x/40,(base+h/2)/40,-y/40,5/40,h/40,5/40]);for(let k=9;k<h;k+=10)bands.push([x/40,(base+k)/40,-y/40,.14,.028,.14]);crowns.push([x/40,(base+h)/40,-y/40,.24,.32,.24]);for(let i=0;i<22;i++){let ang=i*Math.PI*2/11+(i>=11?.25:0),scale=1.05+rnd()*.45;fronds.push([x/40,(base+h)/40+.03+(i>=11?.12:0),-y/40,scale,scale*(i>=11?1.5:.7),scale,-ang]);}}
 for(let i=5;i<9;i++){const [x,y,w,d,h]=auroraBlocks[i];fanPalm(x,y,83,h);fanPalm(x-w*.23,y+d*.14,56,h);fanPalm(x+w*.23,y-d*.14,65,h);for(let k=0;k<14;k++){let a=k*Math.PI/7;shrubs.push([(x+Math.cos(a)*w*.30)/40,h/40+.19,-(y+Math.sin(a)*d*.30)/40,.29,.24,.29]);}for(let k=0;k<34;k++){let xx=x+(rnd()-.5)*w*.75,yy=y+(rnd()-.5)*d*.75;grasses.push([xx/40,h/40+.08,-yy/40,.13,.18+rnd()*.15,.13,rnd()*6.28]);}}
 for(let i=0;i<8;i++){let t=-900+i*255;palm(t,1580,150);palm(-1580,t,155);}
 function plantBatch(geo,mat,items){const mesh=new T.InstancedMesh(geo,mat,items.length),matrix=new T.Matrix4(),quaternion=new T.Quaternion(),axis=new T.Vector3(0,1,0),p=new T.Vector3(),scale=new T.Vector3();for(let i=0;i<items.length;i++){const [x,y,z,w,h,d,ang=0]=items[i];quaternion.setFromAxisAngle(axis,ang);matrix.compose(p.set(x,y,z),quaternion,scale.set(w,h,d));mesh.setMatrixAt(i,matrix)}mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;mesh.castShadow=false;scene.add(mesh)}
 plantBatch(fanGeo,leaf,fans.filter((_,i)=>i%3!==0));plantBatch(fanGeo,leafLight,fans.filter((_,i)=>i%3===0));plantBatch(trunkGeo,bark,palms);plantBatch(trunkGeo,dark,bands);plantBatch(leafGeo,leaf,fronds.filter((_,i)=>i%3!==0));plantBatch(leafGeo,leafLight,fronds.filter((_,i)=>i%3===0));
 const shrubGeo=new T.IcosahedronGeometry(1,1),grassGeo=new T.ConeGeometry(1,1,5);
 plantBatch(shrubGeo,leaf,shrubs);plantBatch(shrubGeo,leafLight,shrubs.filter((_,i)=>i%2===0).map(([x,y,z,w,h,d])=>[x+.12,y+.1,z,w*.7,h*.8,d*.7]));
 plantBatch(grassGeo,leafLight,grasses);plantBatch(shrubGeo,bark,crowns);
 // Low ornamental flowering foliage on existing planter surfaces only.
 const flowerMat=mat(0xd9c6a0,null,{roughness:.85});const flowers=shrubs.filter((_,i)=>i%3===0).map(([x,y,z,w,h,d])=>[x,y+h*.65,z,.075,.055,.075]);plantBatch(shrubGeo,flowerMat,flowers);
 // Road and garden context remain outside the world boundary; lower edge band is the existing solid boundary.
 for(const side of [-1,1]){box(side*1520,0,32,3072,230,stone,true);box(0,side*1520,3072,32,230,stone,true);box(side*1520,0,32.7,3072,8,gold,false,222);box(0,side*1520,3072,32.7,8,gold,false,222);}
 // A compact sculptural fountain on the pre-existing central solid; fine streams remain cosmetic.
 const jetMat=mat(0xc5edff,null,{transparent:true,opacity:.64,roughness:.18,emissive:0x325c71,emissiveIntensity:.25}),jetGeo=new T.CylinderGeometry(.012,.023,1,8),jets=[];
 water.roughness=.075;water.metalness=.48;water.envMapIntensity=1.45;
 for(let i=0;i<20;i++){let ang=i*Math.PI*2/20,height=.78+(i%4)*.26;jets.push([Math.cos(ang)*1.25,72/40+height/2,Math.sin(ang)*1.25,1,height,1]);}jets.push([0,72/40+1,0,1.5,2,1.5]);
 const fountain=new T.InstancedMesh(jetGeo,jetMat,jets.length),fm=new T.Matrix4();
 const rippleMat=new T.MeshBasicMaterial({color:0xc0e7ee,transparent:true,opacity:.24,depthWrite:false});
 const ripples=[];for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(1,.012,5,48),rippleMat.clone());ring.rotation.x=-Math.PI/2;ring.position.y=72/40+.075;scene.add(ring);ripples.push(ring);}
 fountain.frustumCulled=false;scene.add(fountain);let lastWater=-1;
 scene.userData.cityWaterTick=(t)=>{if(t>=lastWater&&t-lastWater<1/24)return;lastWater=t;for(let i=0;i<jets.length;i++){const [x,y,z,w,h,d]=jets[i],height=h*(1+.18*Math.sin(t*2.5+i*.7));fm.makeScale(w,height,d);fm.setPosition(x,72/40+height/2,z);fountain.setMatrixAt(i,fm)}fountain.instanceMatrix.needsUpdate=true;for(let i=0;i<ripples.length;i++){const p=(t*.35+i/3)%1; ripples[i].scale.setScalar(.18+p*1.58);ripples[i].material.opacity=.24*(1-p);}};
 // Revision 28: layered water highlights and decorative fountain nozzles.
 const rippleTexture=tex(g=>{g.fillStyle='#6e6e6e';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=16){g.beginPath();for(let x=0;x<=512;x+=4){const yy=y+3*Math.sin(x*Math.PI/64+y*.08);if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy);}g.strokeStyle='#a0a0a0';g.lineWidth=2;g.stroke();}},3,3);
 rippleTexture.colorSpace=T.NoColorSpace;water.bumpMap=rippleTexture;water.bumpScale=.025;water.needsUpdate=true;
 const nozzleMat=mat(0x9c8967,null,{metalness:.65,roughness:.32});
 const nozzles=new T.InstancedMesh(new T.CylinderGeometry(.055,.075,.045,12),nozzleMat,jets.length);
 const nozzleMatrix=new T.Matrix4();jets.forEach(([x,y,z],i)=>{nozzleMatrix.makeTranslation(x,72/40+.045,z);nozzles.setMatrixAt(i,nozzleMatrix);});nozzles.instanceMatrix.needsUpdate=true;scene.add(nozzles);
 const waterTickPrevious=scene.userData.cityWaterTick;
 scene.userData.cityWaterTick=t=>{waterTickPrevious(t);rippleTexture.offset.set((t*.018)%1,(t*.012)%1);};
 scene.userData.cityWaterTick(0);
 // Revision 29: varied procedural ground cover, shared by decorative perimeter lawns.
 const lawnTexture=tex(g=>{g.fillStyle='#71834d';g.fillRect(0,0,512,512);let state=271;const random=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);for(let i=0;i<14000;i++){const x=random()*512,y=random()*512;g.strokeStyle=['#52663d','#84965a','#a2a66b','#657a45'][i%4];g.lineWidth=.7+random();g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*3-1.5,y-2-random()*5);g.stroke();}},8,8);
 const road=mat(0x515c62),grass=mat(0xffffff,lawnTexture,{roughness:.95});
 for(let side of [-1,1]){box(side*1700,0,340,3700,2,road,false,-2);box(0,side*1700,3700,340,2,road,false,-2);box(side*1580,0,72,3100,2,grass,false,0);box(0,side*1580,3100,72,2,grass,false,0);}
 // Original rooftop exhibition sculptures, on existing fictional buildings.
 const sculptureGlass=mat(0x789ba9,null,{metalness:.43,roughness:.21,side:T.DoubleSide}),sculptureFrame=mat(0x85959c,null,{metalness:.55,roughness:.36});
 const hall=auroraBlocks[9],hx=hall[0]/40,hz=-hall[1]/40,hy=(hall[4]+9)/40;
 const cap=new T.Mesh(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),sculptureGlass);cap.scale.set(2.6,1.25,2.9);cap.position.set(hx,hy,hz);scene.add(cap);
 const ribs=new T.Mesh(new T.SphereGeometry(1.008,12,6,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:0xb3c3c9,wireframe:true,transparent:true,opacity:.65}));ribs.scale.copy(cap.scale);ribs.position.copy(cap.position);scene.add(ribs);
 const pavilion=auroraBlocks[11],px=pavilion[0]/40,pz=-pavilion[1]/40,py=(pavilion[4]+9)/40;
 const canopy=new T.Mesh(new T.CylinderGeometry(1,1,1,32,1,true,0,Math.PI*.85),sculptureFrame);canopy.rotation.z=Math.PI/2;canopy.rotation.x=Math.PI/2;canopy.scale.set(2.3,1,1.8);canopy.position.set(px,py+1.25,pz);scene.add(canopy);
 // Revision 21: original exhibition district visual massing outside playable bounds.
 const annexGlass=mat(0x94b5c5,glass,{roughness:.29,metalness:.32}),annexBronze=mat(0xb79a65,null,{roughness:.42,metalness:.48});
 for(const [x,y,w,d,h] of [[-1910,-900,360,520,210],[1910,180,420,380,280],[-700,1940,540,300,185],[650,-1940,480,320,240]]){
 box(x,y,w,d,h,annexGlass,false);
 box(x,y,w+24,d+24,12,dark,false,h);
 box(x,y,w*.72,d*.7,24,roof,false,h+12);
 for(let z=36;z<h;z+=38){box(x,y,w+3,d+3,3,annexBronze,false,z);}
 for(const side of [-1,1])for(let j=-2;j<=2;j++){box(x+j*w/6,y+side*d/2,4,4,h,annexBronze,false);box(x+side*w/2,y+j*d/6,4,4,h,annexBronze,false);}
 }
 // Revision 22: decorative diagrid and projecting roof details for fictional annexes.
 const diagridSegments=[];
 for(const [x,y,w,d,h] of [[-1910,-900,360,520,210],[1910,180,420,380,280],[-700,1940,540,300,185],[650,-1940,480,320,240]]){
 for(const side of [-1,1])for(const axis of [0,1]){
 const span=axis?d:w, count=Math.ceil(span/85), step=span/count;
 const point=(u,v)=>new T.Vector3((x+(axis?side*(w/2+4):u))/40,v/40,-(y+(axis?u:side*(d/2+4)))/40);
 for(let j=0;j<count;j++)for(let k=0;k<3;k++){
 const u=-span/2+j*step,v=12+k*(h-24)/3,top=12+(k+1)*(h-24)/3;
 diagridSegments.push([point(u,v),point(u+step,top)],[point(u+step,v),point(u,top)]);
 }
 }
 for(let j=-3;j<=3;j++)box(x+j*w/8,y,4,d+42,4,dark,false,h+12);
 }
 const diagrid=new T.InstancedMesh(new T.BoxGeometry(1,1,1),annexBronze,diagridSegments.length);
 const dgMatrix=new T.Matrix4(),dgQuat=new T.Quaternion(),dgUp=new T.Vector3(0,1,0);
 diagridSegments.forEach(([a,b],i)=>{const delta=b.clone().sub(a),length=delta.length();dgQuat.setFromUnitVectors(dgUp,delta.normalize());dgMatrix.compose(a.clone().add(b).multiplyScalar(.5),dgQuat,new T.Vector3(.065,length,.065));diagrid.setMatrixAt(i,dgMatrix);});
 diagrid.instanceMatrix.needsUpdate=true;diagrid.computeBoundingSphere();scene.add(diagrid);
 // Revision 23: sculptural exhibition pavilions in the fictional background district.
 const pavilionGlass=mat(0x779cac,glass,{metalness:.45,roughness:.24}),pavilionFrame=mat(0xb4b9ba,null,{metalness:.6,roughness:.35});
 for(const [px,py,rx,rz,hh] of [[-1930,850,155,110,105],[1930,-850,125,165,90]]){
 const domeGeometry=new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2);
 const dome=new T.Mesh(domeGeometry,pavilionGlass);dome.position.set(px/40,8/40,-py/40);dome.scale.set(rx/40,hh/40,rz/40);scene.add(dome);
 // Revision 26: solid curved ribs and horizontal glazing bands.
 const origin=dome.position;
 function canopyRib(points,radius){const curve=new T.CatmullRomCurve3(points);const rib=new T.Mesh(new T.TubeGeometry(curve,24,radius,5,false),pavilionFrame);rib.position.copy(origin);scene.add(rib);}
 for(let j=0;j<8;j++){const angle=j*Math.PI/8,points=[];for(let k=0;k<=24;k++){const t=k*Math.PI/24;points.push(new T.Vector3(rx/40*Math.cos(t)*Math.cos(angle),hh/40*Math.sin(t),rz/40*Math.cos(t)*Math.sin(angle)));}canopyRib(points,.035);}
 for(const elevation of [.22,.52,.76]){const points=[],scale=Math.sqrt(1-elevation*elevation);for(let k=0;k<=32;k++){const t=k*Math.PI*2/32;points.push(new T.Vector3(rx/40*scale*Math.cos(t),hh/40*elevation,rz/40*scale*Math.sin(t)));}canopyRib(points,.022);}
 const plinth=new T.Mesh(new T.CylinderGeometry(1,1,1,32),annexBronze);plinth.position.set(px/40,4/40,-py/40);plinth.scale.set((rx+8)/40,8/40,(rz+8)/40);scene.add(plinth);
 }
 // Revision 27: original decorative outdoor exhibition amphitheatre beyond arena bounds.
 const terraceStone=mat(0xd4c8b2,concrete,{roughness:.78}),terraceEdge=mat(0x938775,null,{roughness:.68});
 const plazaX=0,plazaY=1850;
 for(let tier=0;tier<5;tier++){
 const radius=95+tier*23;
 const stepMesh=new T.Mesh(new T.CylinderGeometry(radius/40,radius/40,8/40,48,1,false,Math.PI*.12,Math.PI*1.35),terraceStone);
 stepMesh.position.set(plazaX/40,(5-tier)*8/40,-plazaY/40);scene.add(stepMesh);
 const rim=new T.Mesh(new T.TorusGeometry(radius/40,.035,5,48,Math.PI*1.35),terraceEdge);
 rim.rotation.x=-Math.PI/2;rim.rotation.z=Math.PI*.38;rim.position.set(plazaX/40,((5-tier)*8+4)/40,-plazaY/40);scene.add(rim);
 }
 box(plazaX,plazaY,420,360,2,stone,false);
 // Revision 31D: unified decorative exhibition grounds outside the arena.
 const districtPaving=mat(0xe0d5c0,pavement,{roughness:.8}),districtTrim=mat(0x9b8d76,null,{roughness:.7});
 for(const [x,y,w,d] of [[-1910,-900,360,520],[1910,180,420,380],[-700,1940,540,300],[650,-1940,480,320]]){
 box(x,y,w+110,d+110,2,districtPaving,false,-1);
 for(const sign of [-1,1]){
 box(x,y+sign*(d/2+43),w+96,5,2,districtTrim,false,1);
 box(x+sign*(w/2+43),y,5,d+96,2,districtTrim,false,1);
 }
 }
 // Revision 34: additional fictional exhibition architecture, decorative skyline only.
 const exhibitionWall=mat(0x9caaa9,glass,{roughness:.42,metalness:.22});
 const exhibitionStone=mat(0xc3b69e,concrete,{roughness:.75});
 const exhibitionRoof=mat(0x465b68,null,{roughness:.6});
 const exhibitionMasterplan=[{"id":"exhibition-1","type":"mid-rise","mass":[-2700,-1050,510,320,235]},{"id":"exhibition-2","type":"mid-rise","mass":[2700,1050,470,360,260]},{"id":"exhibition-3","type":"mid-rise","mass":[-2600,1250,520,330,220]},{"id":"exhibition-4","type":"mid-rise","mass":[2600,-1250,430,340,245]},{"id":"exhibition-5","type":"low-rise","mass":[-1200,-2800,540,320,115]},{"id":"exhibition-6","type":"low-rise","mass":[1200,2800,480,360,105]},{"id":"exhibition-7","type":"low-rise","mass":[-2800,0,380,460,120]},{"id":"exhibition-8","type":"low-rise","mass":[2800,0,420,460,130]},{"id":"exhibition-9","type":"low-rise","mass":[-850,2800,450,320,95]}];
 for(const {mass:[x,y,w,d,h]} of exhibitionMasterplan){
 box(x,y,w,d,h,h>150?exhibitionWall:exhibitionStone,false);
 box(x,y,w+12,d+12,8,exhibitionRoof,false,h);
 for(let level=32;level<h;level+=36)box(x,y,w+3,d+3,3,annexBronze,false,level);
 }
 // Revision 35: varied silhouettes for fictional background exhibition buildings.
 for(const {mass:[x,y,w,d,h]} of exhibitionMasterplan.filter(b=>b.type==='mid-rise')){
 box(x,y,w*.72,d*.78,36,exhibitionWall,false,h+8);
 box(x,y,w*.75,d*.81,7,exhibitionRoof,false,h+44);
 box(x,y,w*.40,d*.48,22,exhibitionStone,false,h+51);
 }
 for(const {mass:[x,y,w,d,h]} of exhibitionMasterplan.slice(4,6)){
 const curvedRoof=new T.Mesh(new T.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2),exhibitionRoof);
 curvedRoof.position.set(x/40,(h+8)/40,-y/40);curvedRoof.scale.set(w*.48/40,38/40,d*.48/40);scene.add(curvedRoof);
 }
 // Revision 36: freestanding sculptural canopies in the fictional decorative district.
 const canopyMetal36=mat(0x9ba9af,null,{metalness:.48,roughness:.36});
 const canopyGlass36=mat(0x7194a6,null,{metalness:.35,roughness:.26,side:T.DoubleSide});
 for(const [cx,cy,w,d,h] of [[-2400,-1950,240,150,65],[2400,1950,280,160,72],[-2200,2300,210,180,58],[2200,-2300,260,145,68]]){
 const verts=[],indices=[],n=16;
 for(let i=0;i<=n;i++){const t=i/n;const xx=(t-.5)*w/40,yy=(h+32*Math.sin(t*Math.PI))/40;verts.push(xx,yy,-d/80,xx,yy,d/80);if(i<n){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3));geometry.setIndex(indices);geometry.computeVertexNormals();
 const shell=new T.Mesh(geometry,canopyGlass36);shell.position.set(cx/40,0,-cy/40);scene.add(shell);
 for(const side of [-1,1])for(const end of [-1,1])box(cx+side*w/2,cy+end*d*.42,5,5,h,canopyMetal36,false);
 for(let i=0;i<=8;i++){const t=i/8;box(cx+(t-.5)*w,cy,3,d+4,3,canopyMetal36,false,h+32*Math.sin(t*Math.PI));}
 }
 // Approved concept phase 1: coordinated architectural finishes for fictional exhibition volumes.
 exhibitionWall.color.setHex(0xb4c5ce);
 exhibitionWall.roughness=.32;
 exhibitionRoof.color.setHex(0x354f65);
 exhibitionRoof.metalness=.35;
 annexBronze.color.setHex(0xc5a15c);
 annexGlass.color.setHex(0x9db8c8);
 // Invented distant skyline, outside the playable environment.
 const distantStone=mat(0xb9b8ad),distantGlass=mat(0x8299a7,glass,{roughness:.6}),distantRoof=mat(0x92999c);
 for(let side of [-1,1])for(let i=0;i<8;i++){const p=-2400+i*690,h=350+Math.floor(rnd()*650),w=200+rnd()*170,d=190+rnd()*120;
 const x=side*2200,y=p;box(x,y,w,d,h,[distantGlass,distantGlass,distantRoof,distantRoof,distantStone,distantStone],false);
 box(x,y,w*.68,d*.72,60,distantStone,false,h);
 box(p,side*2600,d,w,h*.76,[distantStone,distantStone,distantRoof,distantRoof,distantGlass,distantGlass],false);
 }
 // Decorative street furniture on existing planter surfaces and outside playable bounds.
 const furnitureMetal=mat(0x535b60,null,{metalness:.4,roughness:.42}),seatWood=mat(0x98734c,null,{roughness:.65}),lampLens=mat(0xfff3d8,null,{emissive:0xffe3ad,emissiveIntensity:.35});
 for(let i=5;i<9;i++){const [x,y,w,d,h]=auroraBlocks[i];
 for(const sign of [-1,1]){const yy=y+sign*(d/2-10);box(x,yy,w*.62,12,4,stone,false,h);for(let k=-2;k<=2;k++)box(x,yy+k*2,w*.62,1.6,1.1,seatWood,false,h+4);}
 }
 for(const side of [-1,1])for(let p=-850;p<=850;p+=340){
 const x=side*1580,y=p;box(x,y,5,5,150,furnitureMetal,false);box(x,y,26,7,4,furnitureMetal,false,146);box(x,y,22,5,1.5,lampLens,false,145);
 box(x+side*12,y+42,12,12,28,furnitureMetal,false);box(x+side*12,y+42,13,13,2,stone,false,28);
 }
 // Revision 30: refined decorative street furniture beyond playable bounds.
 for(const side of [-1,1])for(let p=-850;p<=850;p+=340){
 const x=side*1580,y=p;
 box(x,y,12,12,3,stone,false);
 box(x,y,30,9,2,furnitureMetal,false,150);
 box(x,y,18,4,2,lampLens,false,144);
 for(const offset of [-32,32]){
 const bx=x+side*18,by=y+offset;
 box(bx,by,8,8,24,furnitureMetal,false);
 box(bx,by,9,9,2,lampLens,false,22);
 }
 const sx=side*1615,sy=p+95;
 for(const end of [-1,1])box(sx,sy+end*24,12,5,15,furnitureMetal,false);
 for(let k=-2;k<=2;k++)box(sx+k*3,sy,2.6,56,2,seatWood,false,15);
 for(let k=0;k<3;k++)box(sx+side*7,sy,2,56,2,seatWood,false,20+k*4);
 }
 // Keep the skyline open to the sky; no inherited photographic city background.
 // Night lighting is material-driven to avoid dozens of dynamic lights.
 const nightGold=new T.Color(0xc18b39),nightGlass=new T.Color(0x7cb8e8),nightPalette=[0xab77f1,0x6f9bff,0xe795cb,0xa7c8ff];
 scene.userData.cityNightMode=(index)=>{const level=[0,.05,.42,1][index]??0;
 for(let i=0;i<litGold.length;i++){const m=litGold[i];m.emissive.copy(nightGold);if(index===3)m.emissive.setHex(nightPalette[i%nightPalette.length]);m.emissiveMap=cladding;m.emissiveIntensity=.035+level*.65;}
 for(const m of litGlass){m.emissive.copy(nightGlass);m.emissiveIntensity=.06+level*.65;}sculptureGlass.emissive.setHex(0x6084bf);sculptureGlass.emissiveIntensity=level*.35;
 basinGlow.emissiveIntensity=.10+level*1.8;lampLens.emissiveIntensity=.35+level*2.1;water.emissive.setHex(0x23657c);water.emissiveIntensity=.04+level*.48;jetMat.emissiveIntensity=.25+level*.55;
 };
 scene.userData.cityNightMode(0);
 flushDecorations();return walls;}
};

export function selectMap(url){const p=new URL(url).searchParams;return p.get('map')==='prism'?prism:['aurora','digital-city'].includes(p.get('map'))?aurora:assault}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const nav=map.navigation();if(!nav.length||!map.spawns.every(p=>map.free(p)))throw Error('Invalid procedural map');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(let [j] of nav[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j)}if(seen.size!==nav.length)throw Error('Disconnected procedural navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective positions');return {nodes:nav.length,edges:nav.reduce((a,n)=>a+n[4].length,0),reachable:seen.size};}return {spawns:map.spawns.length};}
