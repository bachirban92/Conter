// CONTER map adapters. Existing engine units, no real-world geography.
export const assault={id:'assault',name:'Assault',label:'ASSAULT',type:'bsp',online:true,mapView:{width:4500,height:4800,cx:-720,cy:1000},spawns:[[640,160,48],[-576,352,48],[-576,128,48],[-320,352,48],[-832,352,48],[320,192,64],[-320,128,48],[-832,128,48],[640,320,48],[480,160,48],[-528,2544,380],[-528,2384,380],[96,2816,384],[-96,2816,384],[-656,1888,352],[-656,2080,352],[-288,1728,176],[-128,1648,176],[-496,2512,176],[-496,2352,176]],rescue:[-496,2512,176],extract:[640,160,48],teamSide:(p,team)=>team==='CT'?p[1]<800:p[1]>1500};
// Independent fictional Prism arena: four staggered towers, open ground-floor rooms and roof ladders.
const blocks=[[-430,-310,224,336,340],[340,340,336,224,380],[-350,400,288,192,300],[390,-420,192,288,352],[0,0,192,192,96],[-720,0,128,176,84],[720,0,128,176,84]];
const prismParts=[],prismLadders=[];
function prismPart(x,y,w,d,h,base,kind){prismParts.push([x,y,w,d,h,base,kind]);}
for(let i=0;i<blocks.length;i++){
 const [x,y,w,d,h]=blocks[i],t=12;
 if(i<4){
 const doorway=112,side=(w-doorway)/2;
 prismPart(x,y,w,d,h-104,104,'upper');
 prismPart(x,y-d/2+t/2,w,t,104,0,'wall');
 for(const s of [-1,1]){
 prismPart(x+s*(w/2-t/2),y,t,d-2*t,104,0,'wall');
 prismPart(x+s*(doorway/2+side/2),y+d/2-t/2,side,t,92,0,'wall');
 }
 prismPart(x,y+d/2-t/2,doorway,t,12,92,'header');
 // Original simple lobby furnishings, not copied from any location.
 const deskW=Math.min(w-80,104);prismPart(x,y-d/2+36,deskW,20,32,0,'desk');
 }else prismPart(x,y,w,d,h,0,'upper');
 const lx=x+w/2+21,ly=y;
 prismLadders.push([lx-2,ly-17,0,lx+2,ly+17,h+4]);
}
function clear(p,duck=false){const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>650||Math.abs(x)>1008||Math.abs(y)>1008)return false;const bottom=z-36,top=z+(duck?0:36);return !prismParts.some(([cx,cy,w,d,h,base])=>Math.abs(x-cx)<w/2+16&&Math.abs(y-cy)<d/2+16&&bottom<base+h&&top>base);}
function makeNavigation(){const nodes=[],byCell=new Map(),step=48;for(let x=-960;x<=960;x+=step)for(let y=-960;y<=960;y+=step){if(!clear([x,y,36]))continue;byCell.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){let j=byCell.get((n[0]+dx)+':'+(n[1]+dy));if(j===undefined)continue;let good=true;for(let k=1;k<=12;k++)if(!clear([n[0]+dx*k/12,n[1]+dy*k/12,36])){good=false;break}if(good)n[4].push([j,0])}return nodes}
const spawns=[[-864,-864,36],[-528,-864,36],[0,-864,36],[528,-864,36],[864,-864,36],[-864,864,36],[-528,864,36],[0,864,36],[528,864,36],[864,864,36],[-864,-432,36],[864,432,36]];
const prism={id:'prism',name:'Prism',label:'PRISM',type:'procedural',online:true,mapView:{width:2240,height:2240,cx:0,cy:0},spawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:clear,
 assets(){const mapcells=[];for(let x=-960;x<=960;x+=64)for(let y=-960;y<=960;y+=64)if(clear([x,y,36]))mapcells.push([x,y,false]);return {start:spawns[0],textures:[],groups:[],atlases:[],ladders:prismLadders,brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
 navigation:makeNavigation,
 build(T,scene){const walls=[];let seed=8931;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function texture(paint,rx,ry){const c=document.createElement('canvas');c.width=c.height=256;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
 const pavement=texture(g=>{g.fillStyle='#91928f';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){let v=137+Math.floor(rnd()*24);g.fillStyle='rgb('+v+','+(v+2)+','+(v+3)+')';g.fillRect(x+1,y+1,62,62)}for(let i=0;i<7000;i++){g.fillStyle=rnd()>.5?'#ffffff15':'#242d3018';g.fillRect(rnd()*256,rnd()*256,1,1)}},8,8);
 const panels=texture(g=>{g.fillStyle='#45525d';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){let gr=g.createLinearGradient(x,y,x+64,y+64);gr.addColorStop(0,'#8e9ca5');gr.addColorStop(.5,'#6c7d89');gr.addColorStop(1,'#5f6c76');g.fillStyle=gr;g.fillRect(x+2,y+2,60,60);g.fillStyle='#b6bcbf';g.fillRect(x+5,y+5,1,1);g.fillRect(x+58,y+5,1,1)}},3,2);
 const copper=texture(g=>{g.fillStyle='#bfa16a';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=16){g.fillStyle=x%32?'#93794f':'#d1b786';g.fillRect(x,0,1,256)}for(let i=0;i<4000;i++){g.fillStyle='#342b2210';g.fillRect(rnd()*256,rnd()*256,1,2)}},4,1);
 const glass=texture(g=>{let gr=g.createLinearGradient(0,0,256,256);gr.addColorStop(0,'#9cbcc5');gr.addColorStop(.5,'#527b8b');gr.addColorStop(1,'#394f61');g.fillStyle=gr;g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){g.strokeStyle='#233840';g.lineWidth=2;g.strokeRect(x,y,64,64);g.fillStyle=rnd()>.7?'#b6d5d518':'#1c2e4316';g.fillRect(x+2,y+2,60,60)}},3,2);
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.82,metalness:.08,...extra});const floorMat=mat(0xffffff,pavement),wallMat=mat(0xffffff,panels),accent=mat(0xffffff,copper,{metalness:.38,roughness:.46}),trim=mat(0x7d9797),roof=mat(0x697177),glassMat=mat(0xffffff,glass,{metalness:.28,roughness:.25});
 function cube(x,y,w,d,h,m,solid=true,base=0){const o=new T.Mesh(new T.BoxGeometry(w/40,h/40,d/40),m);o.position.set(x/40,(base+h/2)/40,-y/40);o.receiveShadow=true;o.castShadow=solid;scene.add(o);if(solid)walls.push(o);return o}
 cube(0,0,2112,2112,8,floorMat,true,-8);
 const lobbyWall=mat(0xd1d9d5),deskMat=mat(0x947b5c),lobbyFloor=mat(0xb4bec2,pavement),ladderMat=mat(0xd0bd7d,null,{metalness:.45,roughness:.46}),lamp=mat(0xffe7c0,null,{emissive:0xffd4a0,emissiveIntensity:.75});
 for(const [x,y,w,d,h,base,kind] of prismParts){
 const facade=kind==='upper'?glassMat:kind==='desk'?deskMat:lobbyWall;
 cube(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],true,base);
 }
 for(let i=0;i<blocks.length;i++){
 const [x,y,w,d,h]=blocks[i],lx=x+w/2+21;
 cube(x,y,w,d,3,accent,false,h-3);
 if(i<4){
 cube(x,y,w-24,d-24,.2,lobbyFloor,false,.02);
 cube(x,y,w*.52,7,2,lamp,false,101);
 cube(x,y+d/2-7,112,4,3,accent,false,92);
 for(const s of [-1,1])cube(x+s*60,y+d/2-7,4,4,92,accent,false,0);
 }
 // Ladder rungs and side rails are aligned with the engine's actual ladder volumes.
 for(const s of [-1,1])cube(lx,y+s*17,3,3,h+18,ladderMat,false);
 for(let z=8;z<h+12;z+=12)cube(lx,y,3,34,3,ladderMat,false,z);
 for(let z=30;z<h;z+=72)for(const s of [-1,1])cube(x+w/2+10,y+s*17,22,3,3,ladderMat,false,z);
 }
 cube(-1040,0,32,2112,230,wallMat);cube(1040,0,32,2112,230,wallMat);cube(0,-1040,2112,32,230,wallMat);cube(0,1040,2112,32,230,wallMat);
 for(let i=-896;i<=896;i+=128){cube(i,0,2,2016,.7,trim,false,.05);cube(0,i,2016,2,.7,trim,false,.05)}return walls;}
};
// A wholly original science-fiction exhibition arena. Not a real district or office site.
// Shared engine coordinates are 40 units per metre; collision and visible geometry share the same definitions.
// Original invented district composition; not a surveyed or real-world facility layout.
const auroraBlocks=[[300,-365,480,480,780],[1180,405,480,480,780],[300,405,480,480,780],[1180,-365,480,480,780],[740,20,176,176,72],[-130,-850,200,120,76],[780,1010,200,120,76],[-250,140,140,240,104],[1650,40,140,240,104],[-1820,-650,540,380,245],[-1700,620,704,548,210],[-650,1130,780,480,185],[-2100,100,432,388,210],[-850,-1150,768,416,180],[-1000,570,572,444,205],[-2000,-1190,624,324,100],[-1850,1190,624,364,95],[1990,-550,596,476,110],[2050,550,632,448,85],[1700,1160,624,364,100],[380,1220,496,276,85],[420,-1220,624,392,115],[1780,-1200,624,364,95],[-1220,-470,556,468,78],[2250,25,404,452,82]];
function auroraFree(p,duck=false){const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>480||Math.abs(x)>2512||Math.abs(y)>1488)return false;return !auroraBlocks.some(([cx,cy,w,d,h])=>Math.abs(x-cx)<w/2+16&&Math.abs(y-cy)<d/2+16&&z-36<h);}
function auroraNav(){const nodes=[],by=new Map(),step=48;for(let x=-2496;x<=2496;x+=step)for(let y=-1440;y<=1440;y+=step){if(!auroraFree([x,y,36]))continue;by.set(x+':'+y,nodes.length);nodes.push([x,y,36,0,[]])}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const j=by.get((n[0]+dx)+':'+(n[1]+dy));if(j==null)continue;let ok=true;for(let k=1;k<=12;k++){if(!auroraFree([n[0]+dx*k/12,n[1]+dy*k/12,36])){ok=false;break}}if(ok)n[4].push([j,0]);}return nodes}
const auroraSpawns=[[-864,-864,36],[-432,-864,36],[0,-864,36],[432,-864,36],[864,-864,36],[-864,864,36],[-432,864,36],[0,864,36],[432,864,36],[864,864,36],[-864,-480,36],[864,480,36]];
export function getDistrictMassing(){return {width:5120,depth:3072,blocks:auroraBlocks.map((b,i)=>({x:b[0],y:b[1],width:b[2],depth:b[3],height:b[4],type:i<4?'tower':i===4?'fountain':i<7?'pool':i<9?'garden':i<15?'office':i===23?'dome':i===24?'hall':[17,18,19,22].includes(i)?'canopy':'low-rise'}))};}
const aurora={id:'aurora',name:'Digital City (fictional)',label:'DIGITAL CITY',slug:'digital-city',type:'procedural',online:true,mapView:{width:5248,height:3200,cx:0,cy:0},spawns:auroraSpawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,team)=>team==='CT'?p[1]<-600:p[1]>600,free:auroraFree,navigation:auroraNav,
 assets(){const mapcells=[];for(let x=-2496;x<=2496;x+=64)for(let y=-1440;y<=1440;y+=64)if(auroraFree([x,y,36]))mapcells.push([x,y,false]);return {start:auroraSpawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}},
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
 // Recessed ornamental theater within the existing blocked fountain footprint.
 const [bowlX,bowlY,bowlW,bowlD]=auroraBlocks[4],bowlHalf=Math.min(bowlW,bowlD)/2;
 const bowlWaterY=-1.48;
 function box(x,y,w,d,h,m,solid=false,base=0,skipCut=false){
 // Cut the ground and thin paving layers around the actual recess; preserve all other geometry.
 if(!skipCut&&base<=1&&base+h<=1.6&&base+h>=-10){
 const l=x-w/2,r=x+w/2,b=y-d/2,t=y+d/2,hl=bowlX-bowlHalf,hr=bowlX+bowlHalf,hb=bowlY-bowlHalf,ht=bowlY+bowlHalf;
 const il=Math.max(l,hl),ir=Math.min(r,hr),ib=Math.max(b,hb),it=Math.min(t,ht);
 if(il<ir&&ib<it){for(const [a,e,u,v] of [[l,il,b,t],[ir,r,b,t],[il,ir,b,ib],[il,ir,it,t]])if(e-a>1e-4&&v-u>1e-4)box((a+e)/2,(u+v)/2,e-a,v-u,h,m,solid,base,true);return null;}
 }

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
 box(0,0,6000,3800,8,stone,false,-10);
 box(0,0,5120,3072,8,floor,true,-8);
 // Continuous ground composition, with three flush stone forecourts and promenade bands.
 const courtStone=mat(0xe5d9c4,pavement,{roughness:.75}),courtTrim=mat(0xa69a84),courtGreen=mat(0x687e54);
 for(const [x,y,w,d] of [[-1120,65,890,420],[740,20,570,225],[780,1010,420,210]]){
 box(x,y,w,d,.16,courtStone,false,.04);
 for(const sign of [-1,1]){box(x,y+sign*d/2,w,5,.16,courtTrim,false,.22);box(x+sign*w/2,y,5,d,.16,courtTrim,false,.22);}
 }
 for(const sign of [-1,1]){box(0,sign*735,4680,48,.16,courtStone,false,.04);box(sign*1320,0,40,2600,.16,courtStone,false,.04);}
 for(const sign of [-1,1]){box(sign*2424,0,26,2750,.16,courtGreen,false,.04);box(0,sign*1400,4800,26,.16,courtGreen,false,.04);}

 // A continuous architectural ground plane with varied stone scales and landscape inlays.
 const gardenPaving=mat(0xd6c9b2,pavement,{roughness:.83}),gardenDark=mat(0x6b746c);
 const lawnDetail=tex(g=>{let state=529;const next=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);g.fillStyle='#627a47';g.fillRect(0,0,512,512);for(let k=0;k<18000;k++){const x=next()*512,y=next()*512;g.fillStyle=['#53663c','#788b50','#82925b','#657b44'][k%4];g.fillRect(x,y,1+next()*3,1+next()*4);}},3,3);
 const gardenLawn=mat(0xffffff,lawnDetail,{roughness:.98});
 const gardenAccent=mat(0x8c995b,null,{roughness:.94}),gardenMulch=mat(0x746449,null,{roughness:.93});
 const gardenGravel=mat(0xc1b59d,null,{roughness:.92});
 const limestone=mat(0xe2d6c1,null,{roughness:.81});
 const goldInlay=mat(0xb3a17c,null,{roughness:.73});
 // Narrow landscaped verges outside the rectangular playable ground.
 for(const side of [-1,1]){
 box(side*2600,0,80,3072,2,gardenPaving,false,-2);
 box(side*2600,0,62,2920,.22,gardenLawn,false,.04);
 for(let y=-1260;y<=1260;y+=420)box(side*2600,y,76,46,.30,gardenPaving,false,.30);
 }
 // Surface-only landscape design: individual ornamental green panels, stone edges and contrasting planting bands.
 // Panels are kept flat and do not alter collision, visibility or navigation.
 const gardenPanels=[];
 function addGardenPanel(x,y,w,d){
 if(Math.abs(x)+w/2>2380||Math.abs(y)+d/2>1370)return;
 if(auroraBlocks.some(([a,b,u,v])=>Math.abs(x-a)<(w+u)/2+25&&Math.abs(y-b)<(d+v)/2+25))return;
 if(gardenPanels.some(([a,b,u,v])=>Math.abs(x-a)<(w+u)/2+12&&Math.abs(y-b)<(d+v)/2+12))return;
 gardenPanels.push([x,y,w,d]);
 box(x,y,w,d,.09,limestone,false,.54);
 box(x,y,w-6,d-6,.08,gardenLawn,false,.64);
 const horizontal=w>=d;
 for(const s of [-1,1]){
 if(horizontal){box(x,y+s*(d/2-5),w-10,3,.06,gardenMulch,false,.73);box(x,y+s*(d/2-10),w-14,3,.06,gardenAccent,false,.74);}
 else{box(x+s*(w/2-5),y,3,d-10,.06,gardenMulch,false,.73);box(x+s*(w/2-10),y,3,d-14,.06,gardenAccent,false,.74);}
 }
 if(Math.min(w,d)>40){
 if(horizontal)box(x,y,w*.72,3,.06,gardenGravel,false,.75);
 else box(x,y,3,d*.72,.06,gardenGravel,false,.75);
 }
 }
 // Repeated landscape surrounds are derived from the existing invented building envelopes.
 for(let i=0;i<auroraBlocks.length;i++){
 if(i>=4&&i<=8)continue;
 const [x,y,w,d]=auroraBlocks[i];
 for(const s of [-1,1]){
 for(const t of [-.24,.24]){
 addGardenPanel(x+w*t,y+s*(d/2+65),Math.min(180,w*.37),54);
 addGardenPanel(x+s*(w/2+65),y+d*t,54,Math.min(150,d*.37));
 }
 }
 }
 // Ground-level garden inlays selected from clear existing surface space; no new obstacles.
 const flatGardenCandidates=[[-1490,90,180,95],[-800,65,180,95],[-1120,270,300,50],[-1120,-145,300,50],[740,-185,150,60],[740,230,150,60],[1450,-830,240,90],[-340,790,160,70],[340,790,160,70],[-230,-270,140,80]];
 for(const [x,y,w,d] of flatGardenCandidates){
 addGardenPanel(x,y,w,d);
 }
 // Surface-only decoration: no change to the original fictional playable footprints.
 for(let i=0;i<4;i++){
 const [x,y,w,d]=auroraBlocks[i];
 box(x,y,w+52,d+52,.10,gardenPaving,false,.025);
 for(const s of [-1,1]){box(x,y+s*(d/2+12),w+28,3,.15,goldInlay,false,.30);box(x+s*(w/2+12),y,3,d+28,.15,goldInlay,false,.30);}
 }
 for(let i=9;i<auroraBlocks.length;i++){
 const [x,y,w,d]=auroraBlocks[i];
 box(x,y,w+34,d+34,.10,gardenPaving,false,.025);
 for(const sign of [-1,1]){
 box(x,y+sign*(d/2+8),w+18,2,.15,limestone,false,.18);
 box(x+sign*(w/2+8),y,2,d+18,.15,limestone,false,.18);
 }
 }
 for(const [x,y,w,d] of [[-1120,65,890,420],[740,20,570,225],[780,1010,420,210]]){
 for(let offset=-w/2+20;offset<w/2;offset+=40)box(x+offset,y,1.3,d-16,.08,goldInlay,false,.4);
 for(let offset=-d/2+20;offset<d/2;offset+=40)box(x,y+offset,w-16,1.3,.08,goldInlay,false,.4);
 }
 // Green inlays in decorative paving close to the existing planters.
 for(const i of [7,8]){
 const [x,y,w,d]=auroraBlocks[i];
 box(x,y,w+28,d+28,.24,limestone,false,.02);
 box(x,y,w+16,d+16,.13,gardenDark,false,.27);
 }
 const asphaltMat=mat(0xffffff,asphaltTex,{roughness:.97}),kerbMat=mat(0xd8cfbd),jointMat=mat(0x9b9384);
 // Flush perimeter paving bands; no changes to collision or navigation.
 for(const side of [-1,1]){
 box(side*2504,0,96,3072,.12,asphaltMat,false,.02);
 box(0,side*1480,4928,96,.12,asphaltMat,false,.02);
 box(side*2454,0,5,2860,.15,kerbMat,false,.15);
 box(0,side*1430,4908,5,.15,kerbMat,false,.15);
 for(let p=-900;p<=900;p+=80){box(side*2454,p,5,.8,.17,jointMat,false,.16);box(p,side*1430,.8,5,.17,jointMat,false,.16);}
 }
 // Low-profile inlaid pavement strips; decorative only.
 for(const side of [-1,1]){box(side*2474,0,8,2900,.4,teal,false,.04);box(0,side*1450,4948,8,.4,teal,false,.04);}
 // Original architectural language: shallow convex ribbon glazing, bronze surrounds and vertical fins.
 // The thin skin stays within the existing player clearance; no changes to navigable footprints.
 const litGold=[],litGlass=[],litBands=[],litShells=[],bronze=gold,roofMat=roof,cream=stone;
 function tower(x,z,w,d,h,angle){
 const group=new T.Group();group.position.set(x,0,z);group.rotation.y=angle;scene.add(group);
 function part(g,mat){let m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;group.add(m);return m}
 function panel(v,uv,idx,mat){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return part(g,mat)}
 const goldFace=gold.clone();goldFace.side=T.DoubleSide;const glassFace=curtainGlass.clone();glassFace.side=T.DoubleSide;litGlass.push(glassFace);litGold.push(goldFace);
 // Continuous recessed, tapered glass arch surrounded by the golden shell.
 const rows=40,edge=t=>w*.43*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),.65),recess=(u,t)=>d/2-.08-Math.min(d*.20,1.7)*Math.sin(Math.PI*(u+1)/2)*Math.pow(1-t,.65);
 const frontStart=group.children.length;
 const vv=[],uv=[],ii=[],cols=16;
 for(let i=0;i<=rows;i++){let t=i/rows,span=edge(t);for(let j=0;j<=cols;j++){let u=j/cols*2-1;vv.push(span*u,t*h,recess(u,t));uv.push(j/cols,t);if(i<rows&&j<cols){let k=i*(cols+1)+j;ii.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)}}}
 panel(vv,uv,ii,glassFace);
 for(let side of [-1,1]){let v=[],u=[],idx=[];for(let i=0;i<=rows;i++){let t=i/rows,e=edge(t)*side;v.push(side*w/2,t*h,d/2,e,t*h,d/2);u.push(side<0?0:1,t,(e+w/2)/w,t);if(i<rows){let k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}panel(v,u,idx,goldFace)}
 const oppositeFaceParts=group.children.slice(frontStart);
 const shellMat=gold.clone();litShells.push(shellMat);for(let side of [-1,1]){let m=part(new T.BoxGeometry(.35,h,d),shellMat);m.castShadow=true;m.position.set(side*w/2,h/2,0)}
 let top=part(new T.BoxGeometry(w+.28,.7,d+.28),bronze);top.position.y=h+.15;let roof=part(new T.BoxGeometry(w-1.2,.25,d-1.2),roofMat);roof.position.y=h+.57;
 for(let j=0;j<4;j++){let m=part(new T.BoxGeometry(w*.12,.8,d*.15),dark);m.position.set(-w*.3+j*w*.2,h+1,-d*.19)}
 let plinth=part(new T.BoxGeometry(w+.12,.35,d+.12),cream);plinth.position.y=.175;
 
 // Add depth at the glass edge, slim mullions and articulated roof trim.
 const mullionMat=new T.MeshStandardMaterial({color:0x52606a,roughness:.42,metalness:.42});
 const frontTrimStart=group.children.length;
 for(let side of [-1,1]){const points=[];for(let i=0;i<=rows;i++){const t=i/rows;points.push(new T.Vector3(side*edge(t),t*h,d/2+.045))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),40,.085,5,false),bronze)}
 for(let f=1;f<13;f++){const t=f/14,span=edge(t);const points=[];for(let j=0;j<=12;j++){const u=j/6-1;points.push(new T.Vector3(span*u,t*h,recess(u,t)+.025))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),12,.033,4,false),mullionMat)}
 // Articulated curtain-wall vertical divisions and layered side elevations.
 for(let j=1;j<8;j++){const u=j/4-1,points=[];for(let k=0;k<=32;k++){const t=k/32;points.push(new T.Vector3(edge(t)*u,t*h,recess(u,t)+.035))}part(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.022,4,false),mullionMat)}
 oppositeFaceParts.push(...group.children.slice(frontTrimStart));
 for(const side of [-1,1]){
 for(let j=1;j<5;j++){const z=(j/5-.5)*d;const fin=part(new T.BoxGeometry(.065,h-.45,.095),bronze);fin.position.set(side*(w/2+.035),h/2,z)}
 
 const trim=part(new T.BoxGeometry(.09,.28,d+.08),cream);trim.position.set(side*w/2,.35,0);
 }
 const crown=part(new T.BoxGeometry(w*.78,.22,d*.72),roofMat);crown.position.y=h+.78;
 // Revision 31C: layered horizontal facade bands and blue-grey roof panels.
 const bandMat=new T.MeshStandardMaterial({color:0xc7a467,metalness:.55,roughness:.35,envMap:reflection,envMapIntensity:.65,emissive:0xe8ac52,emissiveIntensity:.035});litBands.push(bandMat);
 const roofPanelMat=new T.MeshStandardMaterial({color:0x537484,metalness:.35,roughness:.38});
 const bandCount=22,bandMesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),bandMat,bandCount*6);
 const bm=new T.Matrix4();let bi=0;
 function band(x,y,z,sx,sy,sz){bm.makeScale(sx,sy,sz);bm.setPosition(x,y,z);bandMesh.setMatrixAt(bi++,bm);}
 for(let k=1;k<=bandCount;k++){const t=k/(bandCount+1),y=t*h,e=edge(t),wing=(w/2-e);
 for(const sign of [-1,1]){band(sign*(w/2+.045),y,0,.08,.045,d);band(sign*(e+wing/2),y,d/2+.045,wing,.045,.08);band(sign*(e+wing/2),y,-d/2-.045,wing,.045,.08);}
 }
 bandMesh.instanceMatrix.needsUpdate=true;group.add(bandMesh);
 const roofPanels=new T.InstancedMesh(new T.BoxGeometry(1,1,1),roofPanelMat,100);
 for(let i=0;i<100;i++){const xx=i%10,zz=Math.floor(i/10),pw=w*.78/10,pd=d*.74/10;bm.makeScale(pw*.95,.07,pd*.95);bm.setPosition((xx-4.5)*pw,h+.94,(zz-4.5)*pd);roofPanels.setMatrixAt(i,bm);}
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
 const frontReturnsStart=group.children.length;
 for(const sign of [-1,1]){
 const v=[],uvs=[],indices=[];
 for(let i=0;i<=rows;i++){const t=i/rows,e=sign*edge(t),inner=e-sign*Math.min(.16,edge(t)*.12);
 v.push(e,t*h,d/2,inner,t*h,d/2-.24);uvs.push(0,t,1,t);
 if(i<rows){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}
 panel(v,uvs,indices,goldFace);
 }
 oppositeFaceParts.push(...group.children.slice(frontReturnsStart));
 // Opposite elevation uses the same original sculptural design, mirrored by a half-turn.
 const opposite=new T.Group();opposite.rotation.y=Math.PI;for(const mesh of oppositeFaceParts)opposite.add(mesh.clone());group.add(opposite);
 const screenMat=new T.MeshStandardMaterial({color:0x514d44,metalness:.55,roughness:.38});
 for(const sign of [-1,1]){
 const rail=part(new T.BoxGeometry(w,.20,.18),screenMat);rail.position.set(0,h+1.04,sign*(d/2-.12));
 const sideRail=part(new T.BoxGeometry(.18,.20,d),screenMat);sideRail.position.set(sign*(w/2-.12),h+1.04,0);
 }
 const a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle)),hw=(w*a+d*b)/2,hd=(w*b+d*a)/2;
}

 // Mosaic finish for the existing decorative water feature.
 const mosaic=tex(g=>{g.fillStyle='#496675';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)for(let x=0;x<512;x+=32){g.fillStyle=['#376a87','#477f99','#598ca0','#29546b'][Math.floor(rnd()*4)];g.fillRect(x+1,y+1,30,30);g.fillStyle='#b5d4df38';g.fillRect(x+2,y+2,28,2);}},2,2);
 const tileMat=mat(0xffffff,mosaic,{roughness:.31,metalness:.12});
 const basinGlow=mat(0xa5d7e9,null,{emissive:0x83c7ff,emissiveIntensity:.1,roughness:.25});
 // Architectural finish kit for the invented exhibition district. All components are cosmetic.
 const officeWindowTexture=tex(g=>{
 const gradient=g.createLinearGradient(0,0,512,512);gradient.addColorStop(0,'#a1bbca');gradient.addColorStop(.37,'#668a9f');gradient.addColorStop(1,'#293f52');g.fillStyle=gradient;g.fillRect(0,0,512,512);
 for(let x=0;x<512;x+=64){g.fillStyle='#263d4d';g.fillRect(x,0,3,512);g.fillStyle='#c7d6dc66';g.fillRect(x+4,0,2,512);}
 for(let y=0;y<512;y+=128){g.fillStyle='#263d4d';g.fillRect(0,y,512,6);for(let x=0;x<512;x+=64){g.fillStyle=rnd()>.76?'#d7c6a74c':'#193a5024';g.fillRect(x+7,y+9,50,114);}}
 },2,1);
 const officeGlass=mat(0xffffff,officeWindowTexture,{roughness:.22,metalness:.30,envMap:reflection,envMapIntensity:.60,emissive:0x345e7c,emissiveIntensity:.06});
 const warmGlass=mat(0xded0bb,officeWindowTexture,{roughness:.29,metalness:.24,envMap:reflection,envMapIntensity:.45,emissive:0x826945,emissiveIntensity:.05});
 const paleStone=mat(0xddd3c3,concrete,{roughness:.83,bumpMap:stoneRelief,bumpScale:.012});
 const charcoalStone=mat(0x5b656c,concrete,{roughness:.86,bumpMap:stoneRelief,bumpScale:.012});
 const anodized=mat(0xa9a091,null,{roughness:.38,metalness:.55});
 const warmTrim=mat(0xb99b69,null,{roughness:.42,metalness:.55});
 const roofMembrane=mat(0x586970,null,{roughness:.86});
 const roofSolar=mat(0x455e76,null,{roughness:.34,metalness:.34});
 const roofEdge=mat(0x40494f,null,{roughness:.7});
 const stoneReveal=mat(0x9b9387,null,{roughness:.83}),facadeShade=mat(0x283945,null,{roughness:.69});
 const brushedMetal=mat(0xb8b7ad,null,{roughness:.43,metalness:.54});
 const facadeHighlight=mat(0xe5d9c2,null,{roughness:.65});
 const roofGravel=mat(0xb0aa9d,concrete,{roughness:.95});
 const litWindow=mat(0xffe2b0,null,{roughness:.55,emissive:0xe3b575,emissiveIntensity:.12});
 const facadeBeams=[];
 function decorativeBeam(a,b,m,width){facadeBeams.push({a,b,m,width});}
 function flushFacadeBeams(){
 const groups=new Map();for(const entry of facadeBeams){if(!groups.has(entry.m))groups.set(entry.m,[]);groups.get(entry.m).push(entry);}
 const geo=new T.BoxGeometry(1,1,1),matrix=new T.Matrix4(),quat=new T.Quaternion(),up=new T.Vector3(0,1,0);
 for(const [material,items] of groups){const mesh=new T.InstancedMesh(geo,material,items.length);
 items.forEach(({a,b,width},i)=>{const start=new T.Vector3(a[0]/40,a[2]/40,-a[1]/40),end=new T.Vector3(b[0]/40,b[2]/40,-b[1]/40);const dir=end.clone().sub(start),len=dir.length();quat.setFromUnitVectors(up,dir.normalize());matrix.compose(start.add(end).multiplyScalar(.5),quat,new T.Vector3(width/40,len,width/40));mesh.setMatrixAt(i,matrix);});
 mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;scene.add(mesh);}
 }
 // Distinct invented layout, with four identical towers at the existing fictional arena centers.
 for(let i=0;i<auroraBlocks.length;i++){const [x,y,w,d,h]=auroraBlocks[i];const isTower=i<4;const facade=isTower?gold:i>=9&&i<15?curtainGlass:stone;
 const collider=box(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],true);
 if(isTower){collider.material=new T.MeshBasicMaterial({visible:false});collider.castShadow=false;tower(x/40,-y/40,w/40,d/40,h/40,x<740?Math.PI/2:-Math.PI/2);}
 else if(i===4){
 // Existing obstacle remains reserved; the physical decorative bowl is below plaza level.
 collider.material=new T.MeshBasicMaterial({visible:false});collider.castShadow=false;collider.receiveShadow=false;
 const rimMat=mat(0xc5b7a4,concrete,{roughness:.84}),treadMat=mat(0x9a806b,concrete,{roughness:.89}),riserMat=mat(0x6e5848,null,{roughness:.89}),bottomMat=mat(0xbfb6a8,pavement,{roughness:.9});
 const railMat=mat(0xaeb4b5,null,{metalness:.6,roughness:.42}),stepGlow=mat(0xffe0b5,null,{emissive:0xffb96c,emissiveIntensity:.22});
 const group=new T.Group();group.position.set(x/40,0,-y/40);scene.add(group);
 const n=64,outer=bowlHalf/40,rad=outer*.91,inner=.87,tiers=5,depth=1.55;
 function ring(outerRadius,innerRadius,yOuter,yInner,material,square=false){
 const pos=[],uv=[],idx=[];
 for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,cs=Math.cos(a),sn=Math.sin(a),ro=square?outerRadius/Math.max(Math.abs(cs),Math.abs(sn)):outerRadius;
 pos.push(ro*cs,yOuter,ro*sn,innerRadius*cs,yInner,innerRadius*sn);uv.push((cs+1)/2,(sn+1)/2,(cs+1)/2,(sn+1)/2);
 if(k<n){const j=k*2;idx.push(j,j+1,j+2,j+1,j+3,j+2);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const m=material.clone();m.side=T.DoubleSide;const mesh=new T.Mesh(geo,m);mesh.receiveShadow=true;group.add(mesh);
 }
 ring(outer,rad,0,0,rimMat,true);
 for(let k=0;k<tiers;k++){
 const ro=rad-(rad-inner)*k/tiers,ri=rad-(rad-inner)*(k+1)/tiers,top=-depth*k/tiers,lower=-depth*(k+1)/tiers;
 ring(ro,ro,top,lower,riserMat);ring(ro,ri,lower,lower,treadMat);
 // Warm thin luminous line on the tread, not a dynamic light.
 ring(ro-.018,ro-.038,lower+.006,lower+.006,stepGlow);
 }
 const bottom=new T.Mesh(new T.CircleGeometry(inner,64),bottomMat);bottom.rotation.x=-Math.PI/2;bottom.position.y=-depth;bottom.receiveShadow=true;group.add(bottom);
 const basin=new T.Mesh(new T.CircleGeometry(.57,48),water);basin.rotation.x=-Math.PI/2;basin.position.y=bowlWaterY;group.add(basin);
 const rim=new T.Mesh(new T.TorusGeometry(.59,.045,8,48),tileMat);rim.rotation.x=-Math.PI/2;rim.position.y=bowlWaterY+.015;group.add(rim);
 // Short protective perimeter rails, indicating this is a decorative non-walkable feature.
 for(let k=0;k<16;k++){const ang=k/16*Math.PI*2,xx=rad*Math.cos(ang),zz=rad*Math.sin(ang);const post=new T.Mesh(new T.CylinderGeometry(.024,.024,.62,6),railMat);post.position.set(xx,.31,zz);group.add(post);}
 const guard=new T.Mesh(new T.TorusGeometry(rad,.026,6,64),railMat);guard.rotation.x=-Math.PI/2;guard.position.y=.62;group.add(guard);
 scene.userData.bowlStepGlow=stepGlow;
 }
 else if(i>=9){
 const mid=i<15,pavilion=i>=23,style=(i-9)%3;
 const finish=style===1?charcoalStone:paleStone,trim=style===0?warmTrim:anodized,glazing=style===2?warmGlass:officeGlass;
 // Plinth, roof edge, independent upper-level mass and inset mechanical roof.
 box(x,y,w+4,d+4,5,finish,false);
 box(x,y,w+5,d+5,5,trim,false,h);
 box(x,y,w*.92,d*.90,2,roofMembrane,false,h+5);
 // Layered stone cornice and shadow joint, kept within the cosmetic envelope.
 for(const s of [-1,1]){
 box(x,y+s*(d/2+.7),w,2,3,stoneReveal,false,h-4);
 box(x+s*(w/2+.7),y,2,d,3,stoneReveal,false,h-4);
 box(x,y+s*(d/2+1.1),w,2.8,1.2,facadeHighlight,false,h+3);
 box(x+s*(w/2+1.1),y,2.8,d,1.2,facadeHighlight,false,h+3);
 }
 if(!pavilion){
 const setback=mid?(style===0?.68:style===1?.76:.58):.56;
 const upper=mid?(style===0?30:style===1?17:23):8;
 box(x,y,w*setback,d*.66,upper,finish,false,h+7);
 box(x,y,w*setback+3,d*.66+3,3,trim,false,h+7+upper);
 // Setback roofs with proportionate dark framing and a gridded blue roof field.
 const rw=w*setback,rd=d*.66,rz=h+10+upper;
 box(x,y,rw*.89,rd*.88,2,roofEdge,false,rz);
 // Small roof surface strips give the inset field an architectural perimeter.
 for(const s of [-1,1]){
 box(x,y+s*rd*.44,rw*.88,rd*.055,.65,roofGravel,false,rz+2.05);
 box(x+s*rw*.44,y,rw*.055,rd*.88,.65,roofGravel,false,rz+2.05);
 }
 const nx=Math.max(4,Math.floor(rw/22)),ny=Math.max(3,Math.floor(rd/22)),pw=rw*.82/nx,pd=rd*.81/ny;
 for(let u=0;u<nx;u++)for(let v=0;v<ny;v++)box(x+(u-(nx-1)/2)*pw,y+(v-(ny-1)/2)*pd,pw*.93,pd*.93,.9,roofSolar,false,rz+2);
 for(const s of [-1,1]){box(x,y+s*rd*.48,rw,2.5,3,roofEdge,false,rz);box(x+s*rw*.48,y,2.5,rd,3,roofEdge,false,rz);}

 const step=mid?32:25,windowHeight=mid?23:15;
 for(let level=mid?16:12;level+windowHeight<h-5;level+=step){
 for(const sign of [-1,1]){
 // Shadow-backed ribbon glazing with individual metallic divisions.
 box(x,y+sign*(d/2+.65),w*.96,1.4,windowHeight+2,facadeShade,false,level-1);
 box(x+sign*(w/2+.65),y,1.4,d*.96,windowHeight+2,facadeShade,false,level-1);
 box(x,y+sign*(d/2+1.5),w*.94,1.6,windowHeight,glazing,false,level);
 box(x+sign*(w/2+1.5),y,1.6,d*.94,windowHeight,glazing,false,level);
 const panesX=Math.max(4,Math.round(w/28)),panesY=Math.max(4,Math.round(d/28));
 for(let k=1;k<panesX;k++)box(x+(k/panesX-.5)*w*.94,y+sign*(d/2+2.6),1.1,1.5,windowHeight,brushedMetal,false,level);
 for(let k=1;k<panesY;k++)box(x+sign*(w/2+2.6),y+(k/panesY-.5)*d*.94,1.5,1.1,windowHeight,brushedMetal,false,level);
 box(x,y+sign*(d/2+2.6),w*.94,1.6,1.2,brushedMetal,false,level+windowHeight*.52);
 box(x+sign*(w/2+2.6),y,1.6,d*.94,1.2,brushedMetal,false,level+windowHeight*.52);
 box(x,y+sign*(d/2+2),w,3,2,trim,false,level+windowHeight);
 box(x+sign*(w/2+2),y,3,d,2,trim,false,level+windowHeight);
 }
 if(style===1&&mid){box(x,y,w+5,d+5,3,finish,false,level+windowHeight+3);}
 // Sparse warm interior window panels; batched, with no actual dynamic lights.
 if((Math.floor(level/step)+i)%3===0){box(x-w*.22,y+d/2+2.1,w*.10,1,windowHeight*.68,litWindow,false,level+2);box(x+w/2+2.1,y+d*.18,1,d*.12,windowHeight*.68,litWindow,false,level+2);}
 }
 for(const sign of [-1,1]){
 const nx=Math.max(4,Math.round(w/45)),ny=Math.max(4,Math.round(d/45));
 for(let k=0;k<=nx;k++){
 const px=x+(k/nx-.5)*w,thick=style===1?5:2.5;
 box(px,y+sign*(d/2+2.5),thick,4,h-8,trim,false,4);
 box(px,y+sign*(d/2+4.65),Math.max(1,thick*.35),.7,h-10,facadeHighlight,false,5);
 }
 for(let k=0;k<=ny;k++){
 const py=y+(k/ny-.5)*d,thick=style===1?5:2.5;
 box(x+sign*(w/2+2.5),py,4,thick,h-8,trim,false,4);
 box(x+sign*(w/2+4.65),py,.7,Math.max(1,thick*.35),h-10,facadeHighlight,false,5);
 }
 // Varied graphic facade framing: structural-looking decorative lines only.
 if(mid&&style===2){
 const rows=3,cols=3;
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
 const xx=x-w/2+col*w/cols,xx2=xx+w/cols,z1=8+row*(h-16)/rows,z2=8+(row+1)*(h-16)/rows,yy=y+sign*(d/2+4);
 decorativeBeam([xx,yy,z1],[xx2,yy,z2],trim,3.2);
 decorativeBeam([xx2,yy,z1],[xx,yy,z2],trim,3.2);
 }}
 }
 }else{
 box(x,y,w*.76,d*.70,8,roofMembrane,false,h+6);
 for(const sign of [-1,1]){
 box(x,y+sign*(d/2+1),w*.9,2,h*.68,glazing,false,h*.14);
 box(x,y+sign*(d/2+2.2),w*.9,1.3,1.3,brushedMetal,false,h*.49);
 box(x+sign*(w/2+1),y,2,d*.9,h*.68,glazing,false,h*.14);
 box(x+sign*(w/2+2.2),y,1.3,d*.9,1.3,brushedMetal,false,h*.49);
 for(let k=-3;k<=3;k++){box(x+k*w/8,y+sign*(d/2+2),3,3,h-7,trim,false,4);box(x+sign*(w/2+2),y+k*d/8,3,3,h-7,trim,false,4);}
 }
 }
 }else{
 const isPool=i===5||i===6;
 box(x,y,w-.5,d-.5,1.4,isPool?tileMat:soil,false,h);
 if(isPool)box(x,y,w-12,d-12,1.4,water,false,h+1.5);
 for(let sign of [-1,1]){box(x,y+sign*(d/2-2),w,4,5,gold,false,h-2);box(x+sign*(w/2-2),y,4,d,5,gold,false,h-2);}
 }
 }
 flushFacadeBeams();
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
 for(let i=7;i<9;i++){const [x,y,w,d,h]=auroraBlocks[i];fanPalm(x,y,83,h);fanPalm(x-w*.23,y+d*.14,56,h);fanPalm(x+w*.23,y-d*.14,65,h);for(let k=0;k<14;k++){let a=k*Math.PI/7;shrubs.push([(x+Math.cos(a)*w*.30)/40,h/40+.19,-(y+Math.sin(a)*d*.30)/40,.29,.24,.29]);}for(let k=0;k<34;k++){let xx=x+(rnd()-.5)*w*.75,yy=y+(rnd()-.5)*d*.75;grasses.push([xx/40,h/40+.08,-yy/40,.13,.18+rnd()*.15,.13,rnd()*6.28]);}}
 // Perimeter trees on the non-playable verges, following the rectangular site.
 const gardenTrees=[];
 for(const side of [-1,1]){
 for(let t=-2376;t<=2376;t+=216){
 palm(t,side*1580,115+25*rnd());
 for(let k=0;k<3;k++)shrubs.push([(t-45+k*32)/40,.19,-side*1570/40,.32,.28,.32]);
 }
 for(let t=-1320;t<=1320;t+=220){
 palm(side*2600,t,115+25*rnd());
 for(let k=0;k<3;k++)shrubs.push([side*2590/40,.19,-(t-45+k*32)/40,.32,.28,.32]);
 const y=t+100,h=74+18*rnd(),x=side*2600;
 palms.push([x/40,h/80,-y/40,.16,h/40,.16]);
 gardenTrees.push([x/40,h/40+.30,-y/40,.66,.62,.66]);
 }
 }
 // Denser ornamental foliage on existing raised planters; no new obstacle volumes.
 for(const i of [7,8]){
 const [x,y,w,d,h]=auroraBlocks[i];
 for(let k=0;k<22;k++){
 const xx=x+(rnd()-.5)*w*.78,yy=y+(rnd()-.5)*d*.78;
 shrubs.push([xx/40,h/40+.22,-yy/40,.28+rnd()*.16,.22+rnd()*.12,.28+rnd()*.16]);
 }
 }
 // More planted depth on existing planter volumes.
 for(const i of [7,8]){
 const [x,y,w,d,h]=auroraBlocks[i];
 for(let k=0;k<12;k++){
 const a=k*Math.PI/6,xx=x+Math.cos(a)*w*.36,yy=y+Math.sin(a)*d*.36;
 shrubs.push([xx/40,h/40+.22,-yy/40,.36,.31,.36]);
 }
 }
 function plantBatch(geo,mat,items){const mesh=new T.InstancedMesh(geo,mat,items.length),matrix=new T.Matrix4(),quaternion=new T.Quaternion(),axis=new T.Vector3(0,1,0),p=new T.Vector3(),scale=new T.Vector3();for(let i=0;i<items.length;i++){const [x,y,z,w,h,d,ang=0]=items[i];quaternion.setFromAxisAngle(axis,ang);matrix.compose(p.set(x,y,z),quaternion,scale.set(w,h,d));mesh.setMatrixAt(i,matrix)}mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;mesh.castShadow=false;scene.add(mesh)}
 plantBatch(fanGeo,leaf,fans.filter((_,i)=>i%3!==0));plantBatch(fanGeo,leafLight,fans.filter((_,i)=>i%3===0));plantBatch(trunkGeo,bark,palms);plantBatch(trunkGeo,dark,bands);plantBatch(leafGeo,leaf,fronds.filter((_,i)=>i%3!==0));plantBatch(leafGeo,leafLight,fronds.filter((_,i)=>i%3===0));
 const shrubGeo=new T.IcosahedronGeometry(1,1),grassGeo=new T.ConeGeometry(1,1,5);
 plantBatch(shrubGeo,leaf,gardenTrees);plantBatch(shrubGeo,leaf,shrubs);plantBatch(shrubGeo,leafLight,shrubs.filter((_,i)=>i%2===0).map(([x,y,z,w,h,d])=>[x+.12,y+.1,z,w*.7,h*.8,d*.7]));
 plantBatch(grassGeo,leafLight,grasses);plantBatch(shrubGeo,bark,crowns);
 // Low ornamental flowering foliage on existing planter surfaces only.
 const flowerMat=mat(0xe8d7ac,null,{roughness:.85}),pinkFlowers=mat(0xb67c88,null,{roughness:.85});const flowers=shrubs.filter((_,i)=>i%3===0).map(([x,y,z,w,h,d])=>[x,y+h*.65,z,.085,.065,.085]);plantBatch(shrubGeo,flowerMat,flowers);plantBatch(shrubGeo,pinkFlowers,flowers.filter((_,i)=>i%3===0).map(([x,y,z,w,h,d])=>[x+.10,y-.03,z+.08,w,h,d]));
 // Road and garden context remain outside the world boundary; lower edge band is the existing solid boundary.
 for(const side of [-1,1]){box(side*2544,0,32,3072,56,stone,true);box(0,side*1520,5120,32,56,stone,true);box(side*2544,0,32.7,3072,4,gold,false,52);box(0,side*1520,5120,32.7,4,gold,false,52);}
 // A compact sculptural fountain on the pre-existing central solid; fine streams remain cosmetic.
 const jetMat=mat(0xc5edff,null,{transparent:true,opacity:.64,roughness:.18,emissive:0x325c71,emissiveIntensity:.25}),jetGeo=new T.CylinderGeometry(.012,.023,1,8),jets=[];
 water.roughness=.13;water.metalness=.32;water.envMap=reflection;water.envMapIntensity=.80;
 for(let i=0;i<8;i++){let ang=i*Math.PI*2/8,height=.14+(i%3)*.045;jets.push([Math.cos(ang)*.32,bowlWaterY+height/2,Math.sin(ang)*.32,1,height,1]);}jets.push([0,bowlWaterY+.19,0,1.2,.38,1.2]);
 const fountain=new T.InstancedMesh(jetGeo,jetMat,jets.length),fm=new T.Matrix4();
 const [fountainX,fountainY]=auroraBlocks[4];fountain.position.set(fountainX/40,0,-fountainY/40);
 const rippleMat=new T.MeshBasicMaterial({color:0xc0e7ee,transparent:true,opacity:.24,depthWrite:false});
 const ripples=[];for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(1,.012,5,48),rippleMat.clone());ring.rotation.x=-Math.PI/2;ring.position.set(fountainX/40,bowlWaterY+.01,-fountainY/40);scene.add(ring);ripples.push(ring);}
 fountain.frustumCulled=false;scene.add(fountain);let lastWater=-1;
 scene.userData.cityWaterTick=(t)=>{if(t>=lastWater&&t-lastWater<1/24)return;lastWater=t;for(let i=0;i<jets.length;i++){const [x,y,z,w,h,d]=jets[i],height=h*(1+.18*Math.sin(t*2.5+i*.7));fm.makeScale(w,height,d);fm.setPosition(x,bowlWaterY+height/2,z);fountain.setMatrixAt(i,fm)}fountain.instanceMatrix.needsUpdate=true;for(let i=0;i<ripples.length;i++){const p=(t*.35+i/3)%1; ripples[i].scale.setScalar(.08+p*.42);ripples[i].material.opacity=.24*(1-p);}};
 // Revision 28: layered water highlights and decorative fountain nozzles.
 const rippleTexture=tex(g=>{g.fillStyle='#6e6e6e';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=16){g.beginPath();for(let x=0;x<=512;x+=4){const yy=y+3*Math.sin(x*Math.PI/64+y*.08);if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy);}g.strokeStyle='#a0a0a0';g.lineWidth=2;g.stroke();}},3,3);
 rippleTexture.colorSpace=T.NoColorSpace;water.bumpMap=rippleTexture;water.bumpScale=.025;water.needsUpdate=true;
 const nozzleMat=mat(0x9c8967,null,{metalness:.65,roughness:.32});
 const nozzles=new T.InstancedMesh(new T.CylinderGeometry(.055,.075,.045,12),nozzleMat,jets.length);
 const nozzleMatrix=new T.Matrix4();jets.forEach(([x,y,z],i)=>{nozzleMatrix.makeTranslation(x,bowlWaterY+.012,z);nozzles.setMatrixAt(i,nozzleMatrix);});nozzles.instanceMatrix.needsUpdate=true;nozzles.position.set(fountainX/40,0,-fountainY/40);scene.add(nozzles);
 const waterTickPrevious=scene.userData.cityWaterTick;
 scene.userData.cityWaterTick=t=>{waterTickPrevious(t);rippleTexture.offset.set((t*.018)%1,(t*.012)%1);};
 scene.userData.cityWaterTick(0);
 // Revision 29: varied procedural ground cover, shared by decorative perimeter lawns.
 const lawnTexture=tex(g=>{g.fillStyle='#71834d';g.fillRect(0,0,512,512);let state=271;const random=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);for(let i=0;i<14000;i++){const x=random()*512,y=random()*512;g.strokeStyle=['#52663d','#84965a','#a2a66b','#657a45'][i%4];g.lineWidth=.7+random();g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*3-1.5,y-2-random()*5);g.stroke();}},8,8);
 const road=mat(0x65686a,asphaltTex,{roughness:.97}),grass=mat(0xffffff,lawnTexture,{roughness:.95});
 const roadPaint=mat(0xe1ddd0,null,{roughness:.8}),roadGold=mat(0xcdb477,null,{roughness:.8});
 const walkStone=mat(0xd5cabb,concrete,{roughness:.86}),kerbStone=mat(0xe5dccc,null,{roughness:.8});
 // Independent rounded perimeter landscape geometry. The playable boundary remains unchanged.
 // All contours are concentric offsets, so lane and sidewalk widths stay consistent at corners.
 const roadCorners=24;
 function roundedContour(hx,hy,r){
 const pts=[];
 for(let q=0;q<4;q++){
 const cx=(q===0||q===3?1:-1)*(hx-r),cy=(q<2?1:-1)*(hy-r);
 for(let j=0;j<=roadCorners;j++){const a=(q+j/roadCorners)*Math.PI/2;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
 }
 return pts;
 }
 function roundedBand(hx,hy,r,offsetA,offsetB,y,material){
 const a=roundedContour(hx+offsetA,hy+offsetA,r+offsetA),b=roundedContour(hx+offsetB,hy+offsetB,r+offsetB),pos=[],uv=[],ix=[];
 for(let j=0;j<a.length;j++)for(const p of [a[j],b[j]]){pos.push(p[0]/40,y/40,-p[1]/40);uv.push((p[0]+3000)/6000,(p[1]+1900)/3800);}
 for(let j=0;j<a.length;j++){const k=j*2,n=((j+1)%a.length)*2;ix.push(k,n,k+1,n,n+1,k+1);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 const surfaceMaterial=material.clone();surfaceMaterial.side=T.DoubleSide;
 const mesh=new T.Mesh(geo,surfaceMaterial);mesh.receiveShadow=true;scene.add(mesh);
 }
 const rhx=2820,rhy=1710,rr=230;
 roundedBand(rhx,rhy,rr,110,-110,.15,road);
 roundedBand(rhx,rhy,rr,-110,-160,.32,walkStone);
 roundedBand(rhx,rhy,rr,150,110,.32,walkStone);
 roundedBand(rhx,rhy,rr,-108,-115,.41,kerbStone);
 roundedBand(rhx,rhy,rr,115,108,.41,kerbStone);
 roundedBand(rhx,rhy,rr,-160,-171,.44,kerbMat);
 roundedBand(rhx,rhy,rr,150,142,.44,kerbMat);
 // Solid edge lines follow the same curved contour.
 roundedBand(rhx,rhy,rr,-96,-99,.50,roadPaint);
 roundedBand(rhx,rhy,rr,99,96,.50,roadPaint);
 // Equal-distance dashes follow the entire continuous rounded road loop.
 function dashedContour(offset,material,width,dash,gap){
 const pts=roundedContour(rhx+offset,rhy+offset,rr+offset),segments=[],lengths=[0];let total=0;
 for(let j=0;j<pts.length;j++){
 const a=pts[j],b=pts[(j+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
 if(len<1e-6)continue;segments.push({a,b,len});total+=len;lengths.push(total);
 }
 function at(s){s=((s%total)+total)%total;let i=0;while(i+1<lengths.length-1&&lengths[i+1]<s)i++;const {a,b,len}=segments[i],t=(s-lengths[i])/len,dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,-dy,dx];}
 const pos=[],idx=[];const count=Math.floor(total/(dash+gap)),period=total/count;
 for(let i=0;i<count;i++){const base=pos.length/3;for(let k=0;k<=4;k++){const [x,y,nx,ny]=at(i*period+dash*k/4);for(const s of [-1,1])pos.push((x+s*nx*width/2)/40,.55/40,-(y+s*ny*width/2)/40);if(k<4){const a=base+k*2;idx.push(a,a+2,a+1,a+2,a+3,a+1);}}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const surfaceMaterial=material.clone();surfaceMaterial.side=T.DoubleSide;scene.add(new T.Mesh(geo,surfaceMaterial));
 }
 dashedContour(0,roadGold,3,42,62);
 // Continuous verge within the sidewalk, with narrow ornamental grass strips.
 roundedBand(rhx,rhy,rr,-173,-186,.27,grass);
 for(const side of [-1,1]){
 box(side*2600,0,60,2740,.10,grass,false,.12);
 box(0,side*1580,4680,48,.10,grass,false,.12);
 }
  // Signature architectural structures, using the established fictional building envelopes.
 const sculptureGlass=mat(0x4c83b3,null,{metalness:.35,roughness:.20,envMap:reflection,envMapIntensity:.60,side:T.DoubleSide,emissive:0x6084bf,emissiveIntensity:.03});
 const sculptureFrame=mat(0xe1d8c6,null,{metalness:.48,roughness:.33,emissive:0xa2a6a4,emissiveIntensity:.025});
 const domeGold=mat(0xcda258,null,{metalness:.58,roughness:.30,envMap:reflection,envMapIntensity:.85,side:T.DoubleSide,emissive:0xb78339,emissiveIntensity:.06});
 const domeFrame=mat(0xe6c98e,null,{metalness:.56,roughness:.29,emissive:0xc99a49,emissiveIntensity:.05});
 // Batch curved structures' framing into three instanced beam groups.
 const signatureBeams=new Map();
 function signatureLine(points,material,width){
 if(!signatureBeams.has(material))signatureBeams.set(material,[]);
 const list=signatureBeams.get(material);
 for(let k=1;k<points.length;k++)if(points[k].distanceToSquared(points[k-1])>1e-8)list.push([points[k-1],points[k],width]);
 }
 function signatureFlush(){
 const geom=new T.CylinderGeometry(1,1,1,5),matrix=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0);
 for(const [material,list] of signatureBeams){
 const mesh=new T.InstancedMesh(geom,material,list.length);
 list.forEach(([a,b,w],i)=>{const delta=b.clone().sub(a),len=delta.length();q.setFromUnitVectors(up,delta.normalize());matrix.compose(a.clone().add(b).multiplyScalar(.5),q,new T.Vector3(w,len,w));mesh.setMatrixAt(i,matrix);});
 mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;scene.add(mesh);
 }
 }
 // Large faceted golden pavilion with a triangulated surface and a dark glazed base.
 {
 const [x,y,w,d,h]=auroraBlocks[23],rx=w*.48/40,rz=d*.48/40,hh=Math.min(w,d)*.49/40;
 const origin=new T.Vector3(x/40,(h+8)/40,-y/40);
 const layers=9,segments=32,vertices=[],indices=[],uv=[];
 const point=(ring,j)=>{const t=ring/layers*Math.PI/2,angle=(j+(ring%2)*.5)*Math.PI*2/segments;return new T.Vector3(rx*Math.cos(t)*Math.cos(angle),hh*Math.sin(t),rz*Math.cos(t)*Math.sin(angle));};
 const world=p=>p.clone().add(origin);
 for(let ring=0;ring<layers;ring++)for(let j=0;j<segments;j++){
 const p=point(ring,j);vertices.push(p.x,p.y,p.z);uv.push(j/segments,ring/layers);
 const next=(j+1)%segments;
 signatureLine([world(p),world(point(ring,next))],domeFrame,.035);
 if(ring<layers-1){
 const q1=ring%2?j:(j-1+segments)%segments,q2=(q1+1)%segments;
 signatureLine([world(p),world(point(ring+1,q1))],domeFrame,.031);
 signatureLine([world(p),world(point(ring+1,q2))],domeFrame,.031);
 const a=ring*segments+j,b=ring*segments+next,c=(ring+1)*segments+q2,e=(ring+1)*segments+q1;
 if(ring%2)indices.push(a,c,b,a,e,c);else indices.push(a,e,c,a,c,b);
 }else{
 signatureLine([world(p),world(new T.Vector3(0,hh,0))],domeFrame,.03);
 indices.push(ring*segments+j,layers*segments,ring*segments+next);
 }
 }
 vertices.push(0,hh,0);uv.push(.5,1);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
 const dome=new T.Mesh(geo,domeGold);dome.position.copy(origin);dome.receiveShadow=true;scene.add(dome);
 const collar=new T.Mesh(new T.CylinderGeometry(1,1,.21,48),domeFrame);collar.scale.set(rx*1.015,1,rz*1.015);collar.position.copy(origin);collar.position.y-=.09;scene.add(collar);
 }
 // Distinct blue barrel vaults: high curved profiles, a continuous glazing grid and warm fascia.
 for(const i of [17,18,19,22,24]){
 const [x,y,w,d,h]=auroraBlocks[i],span=w*.94,depth=d*.94,base=h+12;
 const rise=Math.min(w,d)*(i===24?.32:.27),n=32,m=12;
 const canopyHeight=(t,u)=>base+rise*Math.pow(Math.sin(t*Math.PI),.78)*(1+.06*Math.sin(u*Math.PI));
 const point=(t,u,offset=0)=>new T.Vector3((x+(t-.5)*span)/40,canopyHeight(t,u)/40+offset,(-y+(u-.5)*depth)/40);
 const verts=[],indices=[],uvs=[];
 for(let k=0;k<=n;k++)for(let j=0;j<=m;j++){
 const t=k/n,u=j/m,p=point(t,u);verts.push(p.x,p.y,p.z);uvs.push(t,u);
 if(k<n&&j<m){const a=k*(m+1)+j,b=a+m+1;indices.push(a,b,a+1,a+1,b,b+1);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();
 const shell=new T.Mesh(geo,sculptureGlass);shell.receiveShadow=true;scene.add(shell);
 // Transverse ribs follow the arch, with longitudinal members dividing the glass.
 for(let j=0;j<=12;j++){const pts=[];for(let k=0;k<=32;k++)pts.push(point(k/32,j/12,.035));signatureLine(pts,sculptureFrame,j===0||j===12?.078:.045);}
 for(let k=0;k<=10;k++){const pts=[];for(let j=0;j<=12;j++)pts.push(point(k/10,j/12,.035));signatureLine(pts,sculptureFrame,k===0||k===10?.066:.022);}
 for(const s of [-1,1]){box(x+s*span/2,y,9,depth+7,5,domeFrame,false,base-3);for(let k=0;k<=4;k++)box(x+s*span/2,y+(k/4-.5)*depth,6,6,12,sculptureFrame,false,h);}
 // Glazed curved end screens prevent the vault from reading as a floating sheet.
 for(const u of [0,1]){
 const endVerts=[],endIdx=[];
 for(let k=0;k<=n;k++){const p=point(k/n,u);endVerts.push(p.x,h/40,p.z,p.x,p.y,p.z);if(k<n){let j=k*2;endIdx.push(j,j+1,j+2,j+1,j+3,j+2);}}
 const endGeo=new T.BufferGeometry();endGeo.setAttribute('position',new T.Float32BufferAttribute(endVerts,3));endGeo.setIndex(endIdx);endGeo.computeVertexNormals();scene.add(new T.Mesh(endGeo,sculptureGlass));
 }
 }
 signatureFlush();
 // Decorative street furniture on existing planter surfaces and outside playable bounds.
 const furnitureMetal=mat(0x535b60,null,{metalness:.4,roughness:.42}),seatWood=mat(0x98734c,null,{roughness:.65}),lampLens=mat(0xfff3d8,null,{emissive:0xffe3ad,emissiveIntensity:.35});
 for(let i=7;i<9;i++){const [x,y,w,d,h]=auroraBlocks[i];
 for(const sign of [-1,1]){const yy=y+sign*(d/2-10);box(x,yy,w*.62,12,4,stone,false,h);for(let k=-2;k<=2;k++)box(x,yy+k*2,w*.62,1.6,1.1,seatWood,false,h+4);}
 }
 for(const side of [-1,1])for(let p=-850;p<=850;p+=340){
 const x=side*2600,y=p;box(x,y,5,5,150,furnitureMetal,false);box(x,y,26,7,4,furnitureMetal,false,146);box(x,y,22,5,1.5,lampLens,false,145);
 box(x+side*12,y+42,12,12,28,furnitureMetal,false);box(x+side*12,y+42,13,13,2,stone,false,28);
 }
 // Revision 30: refined decorative street furniture beyond playable bounds.
 for(const side of [-1,1])for(let p=-850;p<=850;p+=340){
 const x=side*2600,y=p;
 box(x,y,12,12,3,stone,false);
 box(x,y,30,9,2,furnitureMetal,false,150);
 box(x,y,18,4,2,lampLens,false,144);
 for(const offset of [-32,32]){
 const bx=x+side*18,by=y+offset;
 box(bx,by,8,8,24,furnitureMetal,false);
 box(bx,by,9,9,2,lampLens,false,22);
 }
 const sx=side*2620,sy=p+95;
 for(const end of [-1,1])box(sx,sy+end*24,12,5,15,furnitureMetal,false);
 for(let k=-2;k<=2;k++)box(sx+k*3,sy,2.6,56,2,seatWood,false,15);
 for(let k=0;k<3;k++)box(sx+side*7,sy,2,56,2,seatWood,false,20+k*4);
 }
 // Benches and warm landscape lighting in the decorative garden precinct.
 for(const side of [-1,1])for(let y=-1260;y<=1260;y+=420){
 const x=side*2600;
 for(const dx of [0]){
 const bx=x+dx;
 box(bx,y,58,18,3,stone,false,12);
 box(bx-22,y,6,15,12,furnitureMetal,false);
 box(bx+22,y,6,15,12,furnitureMetal,false);
 for(let k=-2;k<=2;k++)box(bx,y+k*2.6,58,2,1.2,seatWood,false,15);
 }
 box(x,y+100,5,5,95,furnitureMetal,false);
 box(x,y+100,18,6,3,lampLens,false,93);
 }
 // Keep the skyline open to the sky; no inherited photographic city background.
 // Night lighting is material-driven to avoid dozens of dynamic lights.
 // Warm architectural lighting matching the fictional concept's material mood.
 const nightGold=new T.Color(0xffbb58),nightGlass=new T.Color(0x90c7ed),nightPalette=[0x37aeda,0x9774ce,0x9774ce,0x37aeda];
 // Original exhibition lighting pattern: repeated soft luminous horizontal ribbons.
 const lightRibbon=tex(g=>{g.fillStyle='#161616';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64){const grad=g.createLinearGradient(0,y,0,y+64);grad.addColorStop(0,'#333333');grad.addColorStop(.3,'#eeeeee');grad.addColorStop(.65,'#eeeeee');grad.addColorStop(1,'#222222');g.fillStyle=grad;g.fillRect(0,y,512,64);for(let x=0;x<512;x+=8){g.fillStyle='#242424';g.fillRect(x,y,2,64);}}},2,2);
 const landscapeLight=mat(0xffdfb0,null,{roughness:.45,emissive:0xffbc68,emissiveIntensity:.07});
 const pathLight=mat(0xffe5c4,null,{roughness:.48,emissive:0xffc782,emissiveIntensity:.05});
 for(const side of [-1,1])for(let p=-1320;p<=1320;p+=240){
 box(side*2600,p+90,7,7,12,furnitureMetal,false,2);box(side*2600,p+90,7,7,2,landscapeLight,false,14);
 box(p+90,side*1580,7,7,12,furnitureMetal,false,2);box(p+90,side*1580,7,7,2,landscapeLight,false,14);
 }
 for(let i=0;i<4;i++){
 const [x,y,w,d]=auroraBlocks[i];
 for(const s of [-1,1]){
 box(x,y+s*(d/2+8),w*.9,2,.25,pathLight,false,.45);
 box(x+s*(w/2+8),y,2,d*.9,.25,pathLight,false,.45);
 }
 }
 for(const i of [5,6]){
 const [x,y,w,d,h]=auroraBlocks[i];
 for(const side of [-1,1]){
 box(x,y+side*(d/2-7),w-16,2,1,landscapeLight,false,h+3);
 box(x+side*(w/2-7),y,2,d-16,1,landscapeLight,false,h+3);
 }
 }
 scene.userData.cityNightMode=(index)=>{const level=[0,.05,.42,1][index]??0;if(scene.userData.bowlStepGlow)scene.userData.bowlStepGlow.emissiveIntensity=.10+level*1.4;
 for(const group of [litGold,litShells])for(let i=0;i<group.length;i++){const m=group[i];m.emissive.copy(nightGold);if(index===3)m.emissive.setHex(nightPalette[i%nightPalette.length]);const next=index===3?lightRibbon:cladding;if(m.emissiveMap!==next){m.emissiveMap=next;m.needsUpdate=true;}m.emissiveIntensity=.035+level*1.30;}
 for(const m of litBands)m.emissiveIntensity=.035+level*.92;
 domeGold.emissiveIntensity=.06+level*.55;domeFrame.emissiveIntensity=.05+level*1.25;
 for(const m of litGlass){m.emissive.copy(nightGlass);m.emissiveIntensity=.06+level*.38;}sculptureGlass.emissive.setHex(0x6084bf);sculptureGlass.emissiveIntensity=level*.35;
 officeGlass.emissiveIntensity=.06+level*.48;warmGlass.emissiveIntensity=.05+level*.36;litWindow.emissiveIntensity=.12+level*.9;
 landscapeLight.emissiveIntensity=.07+level*2.4;pathLight.emissiveIntensity=.05+level*1.6;
 basinGlow.emissiveIntensity=.10+level*1.8;lampLens.emissiveIntensity=.35+level*2.1;water.emissive.setHex(0x23657c);water.emissiveIntensity=.04+level*.48;jetMat.emissiveIntensity=.25+level*.55;
 };
 scene.userData.districtGardenPanels=gardenPanels.length;
 scene.userData.cityNightMode(0);
 flushDecorations();return walls;}
};

export function selectMap(url){const p=new URL(url).searchParams;return p.get('map')==='prism'?prism:['aurora','digital-city'].includes(p.get('map'))?aurora:assault}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const nav=map.navigation();if(!nav.length||!map.spawns.every(p=>map.free(p)))throw Error('Invalid procedural map');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(let [j] of nav[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j)}if(seen.size!==nav.length)throw Error('Disconnected procedural navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective positions');return {nodes:nav.length,edges:nav.reduce((a,n)=>a+n[4].length,0),reachable:seen.size};}return {spawns:map.spawns.length};}
