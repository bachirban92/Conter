// CONTER map adapters. Existing engine units, no real-world geography.
export const assault={id:'assault',name:'Assault',label:'ASSAULT',type:'bsp',online:true,mapView:{width:4500,height:4800,cx:-720,cy:1000},spawns:[[640,160,48],[-576,352,48],[-576,128,48],[-320,352,48],[-832,352,48],[320,192,64],[-320,128,48],[-832,128,48],[640,320,48],[480,160,48],[-528,2544,380],[-528,2384,380],[96,2816,384],[-96,2816,384],[-656,1888,352],[-656,2080,352],[-288,1728,176],[-128,1648,176],[-496,2512,176],[-496,2352,176]],rescue:[-496,2512,176],extract:[640,160,48],teamSide:(p,team)=>team==='CT'?p[1]<800:p[1]>1500};
// A wholly original science-fiction exhibition arena. Not a real district or office site.
// Shared engine coordinates are 40 units per metre; collision and visible geometry share the same definitions.
// Original invented district composition; not a surveyed or real-world facility layout.
// Original fictional tournament district: staggered towers, two plazas, independent access geometry.
const auroraBlocks=[[-1424,-560,416,416,408],[-704,704,352,352,344],[560,-864,416,416,448],[1520,464,384,384,384],[0,0,176,176,44],[-1872,832,416,256,124],[1920,-896,400,272,132],[-2080,-560,256,352,156],[960,1072,416,240,116],[-320,-1168,352,224,104],[2080,976,336,208,104],[-400,128,144,96,64],[960,-160,128,160,72]];
const auroraParts=[],auroraLadders=[];
function cityPart(x,y,w,d,h,base=0,kind='solid'){auroraParts.push({x,y,w,d,h,base,kind});}
for(let i=0;i<auroraBlocks.length;i++){
 const [x,y,w,d,h]=auroraBlocks[i];
 if(i<4){
 const t=12,door=112,side=(w-door)/2,lh=128;
 cityPart(x,y,w,d,h-lh,lh,'upper');
 cityPart(x,y-d/2+t/2,w,t,lh,0,'wall');
 for(const s of [-1,1]){
 cityPart(x+s*(w/2-t/2),y,t,d-2*t,lh,0,'wall');
 cityPart(x+s*(door/2+side/2),y+d/2-t/2,side,t,lh,0,'wall');
 }
 cityPart(x,y+d/2-t/2,door,t,lh-100,100,'header');
 cityPart(x,y-d/2+56,96,28,36,0,'desk');
 }else cityPart(x,y,w,d,h,0,'solid');
 if(i<4||(i>=5&&i<=10)){
 const lx=x+w/2+24;
 auroraLadders.push([lx-3,y-22,0,lx+3,y+22,h+6,x+w/2-24,y,h+36]);
 }
}
function auroraFree(p,duck=false){
 const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>600||Math.abs(x)>2512||Math.abs(y)>1488)return false;
 return !auroraParts.some(q=>Math.abs(x-q.x)<q.w/2+16&&Math.abs(y-q.y)<q.d/2+16&&z-36<q.base+q.h&&z+(duck?0:36)>q.base);
}
function auroraNav(){const nodes=[],by=new Map(),step=48;for(let x=-2496;x<=2496;x+=step)for(let y=-1440;y<=1440;y+=step){if(!auroraFree([x,y,36]))continue;by.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const j=by.get((n[0]+dx)+':'+(n[1]+dy));if(j==null)continue;let ok=true;for(let k=1;k<=12;k++){if(!auroraFree([n[0]+dx*k/12,n[1]+dy*k/12,36])){ok=false;break}}if(ok)n[4].push([j,0]);}return nodes}
const auroraSpawns=[[-2304,-1152,36],[-1776,-1184,36],[-1008,-1184,36],[144,-1376,36],[1248,-1296,36],[2224,-1312,36],[-2304,1200,36],[-1184,1232,36],[-144,1248,36],[400,1248,36],[1456,1248,36],[2368,1264,36]];
export function getDistrictMassing(){return {width:5120,depth:3072,blocks:auroraBlocks.map((b,i)=>({x:b[0],y:b[1],width:b[2],depth:b[3],height:b[4],type:i<4?'tower':i===4?'fountain':i<11?'office':'low-rise'}))};}
const aurora={id:'aurora',name:'Digital City (fictional)',label:'DIGITAL CITY',slug:'digital-city',type:'procedural',online:true,mapView:{width:5248,height:3200,cx:0,cy:0},spawns:auroraSpawns,rescue:[0,1120,36],extract:[0,-1328,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:auroraFree,navigation:auroraNav,
 assets(){const mapcells=[];for(let x=-2496;x<=2496;x+=64)for(let y=-1440;y<=1440;y+=64)if(auroraFree([x,y,36]))mapcells.push([x,y,false]);return {start:auroraSpawns[0],textures:[],groups:[],atlases:[],ladders:auroraLadders,brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
 build(T,scene){
 const walls=[],decorations=new Map();let seed=9174;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function tex(paint,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=512;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
 const pavement=tex(g=>{g.fillStyle='#a7a093';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)for(let x=0;x<512;x+=64){let v=175+Math.floor(rnd()*13);g.fillStyle='rgb('+(v+7)+','+(v+4)+','+v+')';g.fillRect(x+1,y+1,62,30);}for(let i=0;i<10000;i++){g.fillStyle=rnd()>.5?'#ffffff14':'#665a4518';g.fillRect(rnd()*512,rnd()*512,1,1)}},18,12);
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
 // Shared lightweight procedural reflection environment; no live reflection capture or external asset.
 const reflectionCanvas=document.createElement('canvas');reflectionCanvas.width=1024;reflectionCanvas.height=512;
 const rg=reflectionCanvas.getContext('2d'),skyGrad=rg.createLinearGradient(0,0,0,512);
 skyGrad.addColorStop(0,'#527da5');skyGrad.addColorStop(.30,'#93b5cb');skyGrad.addColorStop(.48,'#d9e0dc');skyGrad.addColorStop(.53,'#a6a298');skyGrad.addColorStop(.73,'#6e7068');skyGrad.addColorStop(1,'#80796c');
 rg.fillStyle=skyGrad;rg.fillRect(0,0,1024,512);
 for(const [x,y,w,h] of [[90,100,150,30],[430,162,230,23],[770,82,150,37]]){const glow=rg.createRadialGradient(x+w/2,y+h/2,2,x+w/2,y+h/2,w*.62);glow.addColorStop(0,'#fff9e4aa');glow.addColorStop(1,'#fff9e400');rg.fillStyle=glow;rg.fillRect(x-w,y-w,w*3,w*2);}
 const reflection=new T.CanvasTexture(reflectionCanvas);reflection.mapping=T.EquirectangularReflectionMapping;reflection.colorSpace=T.SRGBColorSpace;
 // Fine surface relief maps share their corresponding color texture UV repeat.
 const stoneRelief=tex(g=>{g.fillStyle='#888888';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=256){g.fillStyle='#aaaaaa';g.fillRect(x+2,y+2,252,124);}let s=71;for(let i=0;i<14000;i++){s=(1664525*s+1013904223)>>>0;const x=s%512;s=(1664525*s+1013904223)>>>0;const y=(s>>>12)%512;g.fillStyle=i%2?'#69696955':'#d0d0d055';g.fillRect(x,y,1,2);}},2,2);
 stoneRelief.colorSpace=T.NoColorSpace;
 const paverRelief=tex(g=>{g.fillStyle='#646464';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)for(let x=0;x<512;x+=64){g.fillStyle='#b1b1b1';g.fillRect(x+1,y+1,62,30);}},18,12);paverRelief.colorSpace=T.NoColorSpace;
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.8,metalness:.08,...extra});
 const facadeTower=mat(0xffffff,towerFace,{roughness:.43,metalness:.22}),curtainGlass=mat(0xffffff,glass,{roughness:.19,metalness:.32,envMap:reflection,envMapIntensity:.75,side:T.DoubleSide,emissive:0x315c80,emissiveIntensity:.10}),leaf=mat(0x3e633e),leafLight=mat(0x708c4b),bark=mat(0x967b58),soil=mat(0x536642),water=mat(0x4396ae,null,{roughness:.2,metalness:.25}),floor=mat(0xffffff,pavement,{roughness:.83,bumpMap:paverRelief,bumpScale:.012}),gold=mat(0xffffff,cladding,{roughness:.34,metalness:.62,envMap:reflection,envMapIntensity:.85,bumpMap:panelRelief,bumpScale:.022,emissive:0x8c632b,emissiveIntensity:.06}),blue=mat(0xffffff,glass,{roughness:.22,metalness:.36,envMap:reflection,envMapIntensity:.65}),stone=mat(0xffffff,concrete,{roughness:.87,bumpMap:stoneRelief,bumpScale:.018}),dark=mat(0x384451),roof=mat(0x879297),teal=mat(0x327b85),line=mat(0xd2c1a1),light=mat(0xd9f1eb,null,{emissive:0x91d0cf,emissiveIntensity:.55});
 const litGold=[],litGlass=[],litShells=[],litBands=[];
 const bronze=mat(0x9f854d,null,{metalness:.5,roughness:.38}),roofMat=roof,cream=mat(0xd8c9ad),metal=mat(0xf4bb62,null,{metalness:.5,roughness:.37}),marble=mat(0xd9d5cd,concrete),lobbyWall=mat(0xd0c9b9,concrete),desk=mat(0x857259),poolMat=mat(0x58b4c7,null,{roughness:.24,metalness:.3});
 function box(x,y,w,d,h,m,solid=false,base=0){const o=new T.Mesh(new T.BoxGeometry(w/40,h/40,d/40),m);o.position.set(x/40,(base+h/2)/40,-y/40);o.receiveShadow=true;o.castShadow=solid;scene.add(o);if(solid)walls.push(o);return o;}
 box(0,0,5120,3072,8,floor,true,-8);
 for(let s of [-1,1]){
 box(s*2552,0,48,3072,240,stone,true);box(0,s*1512,5120,48,240,stone,true);
 box(s*2400,0,100,2800,1,dark,false,0);
 box(0,s*1390,4800,64,1,dark,false,0);
 }
 function tower(x,z,w,d,h,angle){
 const group=new T.Group();group.position.set(x,3.2,z);group.rotation.y=angle;scene.add(group);
 function part(g,material){const mesh=new T.Mesh(g,material);mesh.receiveShadow=true;group.add(mesh);return mesh;}
 const goldFace=gold.clone(),glassFace=curtainGlass.clone(),shellMat=gold.clone();
 goldFace.side=glassFace.side=shellMat.side=T.DoubleSide;litGold.push(goldFace);litGlass.push(glassFace);litShells.push(shellMat);
 const mullionMat=mat(0x51636d,null,{metalness:.55,roughness:.36}),edgeMat=mat(0xd2b579,null,{metalness:.55,roughness:.32}),bandMat=mat(0xc7a467,null,{metalness:.55,roughness:.35,envMap:reflection,envMapIntensity:.65,emissive:0xe8ac52,emissiveIntensity:.035});litBands.push(bandMat);
 const rows=40,cols=24;
 const radius=t=>.07+.43*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),.78);
 const corner=(t,u)=>{const r=radius(t),rx=w*r,rz=d*r,a=u*Math.PI/2;return new T.Vector3(w/2-rx+rx*Math.sin(a),t*h,d/2-rz+rz*Math.cos(a));};
 function surface(n,m,point,material){
 const v=[],uv=[],idx=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const p=point(i/n,j/m);v.push(p.x,p.y,p.z);uv.push(j/m,i/n);if(i<n&&j<m){const a=i*(m+1)+j;idx.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return part(g,material);}
 surface(rows,cols,corner,glassFace);
 surface(rows,1,(t,u)=>new T.Vector3(-w/2+u*(w-w*radius(t)),t*h,d/2),goldFace);
 surface(rows,1,(t,u)=>new T.Vector3(w/2,t*h,-d/2+u*(d-d*radius(t))),goldFace);
 surface(1,1,(t,u)=>new T.Vector3(-w/2,t*h,-d/2+u*d),shellMat);
 surface(1,1,(t,u)=>new T.Vector3(-w/2+u*w,t*h,-d/2),shellMat);
 function tube(points,material,r){return part(new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(8,points.length-1),r,5,false),material);}
 for(let j=0;j<=12;j++){const u=j/12,p=[];for(let k=0;k<=32;k++){const q=corner(k/32,u);q.x+=.015;q.z+=.015;p.push(q);}tube(p,j===0||j===12?edgeMat:mullionMat,j===0||j===12?.075:.025);}
 for(let j=1;j<=22;j++){const t=j/23,p=[];for(let k=0;k<=24;k++){const q=corner(t,k/24);q.x+=.018;q.z+=.018;p.push(q);}tube(p,mullionMat,.024);}
 const roofPanelMat=mat(0x537484,null,{metalness:.35,roughness:.38});
 const outline=[new T.Vector2(-w/2,-d/2),new T.Vector2(w/2,-d/2)];
 for(let j=24;j>=0;j--){const p=corner(1,j/24);outline.push(new T.Vector2(p.x,p.z));}
 outline.push(new T.Vector2(-w/2,d/2));
 const shape=new T.Shape(outline),rg=new T.ShapeGeometry(shape);rg.rotateX(Math.PI/2);
 const roof=part(rg,roofPanelMat.clone());roof.material.side=T.DoubleSide;roof.position.y=h+.03;
 const trim=[];for(const p of outline)trim.push(new T.Vector3(p.x,h+.04,p.y));trim.push(trim[0].clone());tube(trim,edgeMat,.075);
 const strips=new T.InstancedMesh(new T.BoxGeometry(1,1,1),bandMat,22*4),matrix=new T.Matrix4();let n=0;
 function strip(x,y,z,sx,sy,sz){matrix.makeScale(sx,sy,sz);matrix.setPosition(x,y,z);strips.setMatrixAt(n++,matrix);}
 for(let j=1;j<=22;j++){const t=j/23,yy=t*h,r=radius(t);strip(0,yy,-d/2-.02,w,.045,.06);strip(-w/2-.02,yy,0,.06,.045,d);strip(-w*r/2,yy,d/2+.02,w*(1-r),.045,.06);strip(w/2+.02,yy,-d*r/2,.06,.045,d*(1-r));}
 strips.instanceMatrix.needsUpdate=true;strips.computeBoundingSphere();group.add(strips);
 }

 for(let i=0;i<auroraBlocks.length;i++){
 const [x,y,w,d,h]=auroraBlocks[i];
 if(i<4){
 const dx=Math.sign(-x),dz=Math.sign(y),ang=dx>0?(dz>0?0:Math.PI/2):(dz>0?-Math.PI/2:Math.PI);
 tower(x/40,-y/40,w/40,d/40,(h-128)/40,ang);
 box(x,y,w,d,4,roof,false,h-4);
 box(x,y,w-24,d-24,.2,marble,false,.03);
 for(let xx=-w/2+32;xx<w/2;xx+=48)box(x+xx,y,1,d-28,.2,dark,false,.24);
 box(x,y,w-18,d-18,4,cream,false,124);
 for(const s of [-1,1]){
 box(x+s*63,y+d/2-6,5,8,100,bronze,false);
 box(x+s*(w/2-40),y,36,64,18,desk,false);
 }
 box(x,y+d/2+18,144,64,6,bronze,false,102);
 box(x,y+d/2+18,120,4,3,light,false,98);
 }else if(i===4){
 box(x,y,w,d,h,cream,true);
 box(x,y,w-12,d-12,1,poolMat,false,h);
 for(let j=0;j<5;j++)box(x+(j-2)*22,y,3,3,17,light,false,h);
 }else{
 const facade=i%2?curtainGlass:stone;
 box(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],true);
 box(x,y,w+4,d+4,4,bronze,false,h-4);
 for(let j=1;j<5;j++)box(x-w/2+w*j/5,y+d/2+.4,3,2,h-5,cream,false);
 }
 }
 for(const p of auroraParts){
 if(p.kind==='solid')continue;
 if(p.kind==='upper'){const mesh=box(p.x,p.y,p.w,p.d,p.h,new T.MeshBasicMaterial({visible:false}),true,p.base);mesh.castShadow=false;mesh.receiveShadow=false;}
 else box(p.x,p.y,p.w,p.d,p.h,p.kind==='desk'?desk:lobbyWall,true,p.base);
 }
 for(const b of auroraLadders){
 const x=(b[0]+b[3])/2,y=(b[1]+b[4])/2,h=b[5]-6;
 for(const s of [-1,1])box(x,y+s*22,4,4,h+24,metal,false);
 for(let k=8;k<h+18;k+=12)box(x,y,4,44,3,metal,false,k);
 for(let k=24;k<h;k+=80)for(const s of [-1,1])box(x-12,y+s*22,24,4,4,bronze,false,k);
 }
 // Generic landscape patches: no surveyed positions or copied site plan.
 const green=mat(0x718b57),trim=mat(0xc7baa1);
 for(let x=-2160;x<=2160;x+=240)for(let y=-1080;y<=1080;y+=240){
 if(auroraBlocks.some(([a,b,w,d])=>Math.abs(x-a)<w/2+86&&Math.abs(y-b)<d/2+86))continue;
 if((Math.round((x+y)/240)%3)!==0)continue;
 box(x,y,104,58,.2,trim,false,.1);box(x,y,96,50,.3,green,false,.3);
 }
 const uniform=[mat(0xf0ebe0),mat(0xe1dfd7),mat(0xf7f2e9)],skin=[mat(0x9e704f),mat(0xc28d69),mat(0x795641)],scarf=[mat(0xf4eee2),mat(0xa84b49),mat(0xf3f1ee)],shoe=mat(0x393a38);
 // Ambient characters have no combat identity, hitbox, score, or damage state.
 const walkers=[],nav=auroraNav(),choices=nav.filter(n=>Math.abs(n[0])<2200&&Math.abs(n[1])<1200&&n[4].length>=3);
 for(let i=0;i<12;i++){
 const p=choices[(i*157+37)%choices.length],g=new T.Group(),cloth=uniform[i%3],face=skin[i%3],head=scarf[i%3];scene.add(g);
 function piece(geo,m,x,y,z,parent=g){const o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o;}
 piece(new T.CylinderGeometry(.19,.28,.98,10),cloth,0,.77,0);piece(new T.SphereGeometry(.115,10,8),face,0,1.46,0);piece(new T.SphereGeometry(.126,10,8,0,Math.PI*2,0,Math.PI*.55),head,0,1.5,0);
 const band=piece(new T.TorusGeometry(.105,.014,5,12),shoe,0,1.55,0);band.rotation.x=Math.PI/2;
 const limbs=[];for(const s of [-1,1]){piece(new T.BoxGeometry(.075,.23,.15),head,s*.1,1.37,-.02);const arm=new T.Group(),leg=new T.Group();arm.position.set(s*.23,1.15,0);leg.position.set(s*.1,.30,0);g.add(arm,leg);piece(new T.BoxGeometry(.105,.42,.11),cloth,0,-.22,0,arm);piece(new T.BoxGeometry(.08,.09,.09),face,0,-.45,0,arm);piece(new T.BoxGeometry(.1,.27,.1),cloth,0,-.13,0,leg);piece(new T.BoxGeometry(.11,.08,.18),shoe,0,-.25,.03,leg);limbs.push([arm,leg]);}
 g.position.set(p[0]/40,0,-p[1]/40);walkers.push({g,p:[p[0],p[1]],axis:[i%2?1:-1,0],limbs,phase:i*.7});}
 let last=0;
 scene.userData.cityWaterTick=t=>{const dt=last?Math.min(.06,Math.max(0,t-last)):0;last=t;for(const w of walkers){const nx=w.p[0]+w.axis[0]*30*dt,ny=w.p[1]+w.axis[1]*30*dt;if(!auroraFree([nx,ny,36])||Math.abs(nx)>2350||Math.abs(ny)>1330){w.axis=[-w.axis[1],w.axis[0]];continue;}w.p=[nx,ny];w.g.position.set(nx/40,.015*Math.abs(Math.sin(t*6+w.phase)),-ny/40);w.g.rotation.y=Math.atan2(w.axis[0],-w.axis[1]);for(let i=0;i<2;i++){const f=Math.sin(t*6+w.phase+i*Math.PI);w.limbs[i][0].rotation.x=f*.28;w.limbs[i][1].rotation.x=-f*.40;}}};
 scene.userData.cityNightMode=i=>{const n=i===3;for(const g of litGlass)g.emissiveIntensity=n?.55:.10;for(const g of litGold)g.emissiveIntensity=n?.12:.06;};
 scene.userData.districtGardenPanels=0;scene.userData.cityNightMode(0);
 return walls;}
};

export function selectMap(url){const p=new URL(url).searchParams;return ['aurora','digital-city','prism'].includes(p.get('map'))?aurora:assault}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const nav=map.navigation();if(!nav.length||!map.spawns.every(p=>map.free(p)))throw Error('Invalid procedural map');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(let [j] of nav[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j)}if(seen.size!==nav.length)throw Error('Disconnected procedural navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective positions');return {nodes:nav.length,edges:nav.reduce((a,n)=>a+n[4].length,0),reachable:seen.size};}return {spawns:map.spawns.length};}
