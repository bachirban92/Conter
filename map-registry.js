// CONTER map adapters. Existing engine units, no real-world geography.
export const assault={id:'assault',name:'Assault',label:'ASSAULT',type:'bsp',online:true,mapView:{width:4500,height:4800,cx:-720,cy:1000},spawns:[[640,160,48],[-576,352,48],[-576,128,48],[-320,352,48],[-832,352,48],[320,192,64],[-320,128,48],[-832,128,48],[640,320,48],[480,160,48],[-528,2544,380],[-528,2384,380],[96,2816,384],[-96,2816,384],[-656,1888,352],[-656,2080,352],[-288,1728,176],[-128,1648,176],[-496,2512,176],[-496,2352,176]],rescue:[-496,2512,176],extract:[640,160,48],teamSide:(p,team)=>team==='CT'?p[1]<800:p[1]>1500};

// Old Beirut: original 1960s-inspired Mediterranean neighborhood. Invented geometry and storefronts.
const beirutBuildings=[
 [-840,-648,336,384,220,0],[-336,-648,320,384,274,1],[336,-648,320,384,230,2],[840,-648,336,384,290,0],
 [-840,648,336,384,275,2],[-336,648,320,384,220,0],[336,648,320,384,265,1],[840,648,336,384,230,2],
 [-840,0,336,304,192,1],[840,0,336,304,202,0]
];
const beirutProps=[[-564,-288,118,46,44],[564,288,118,46,44],[-560,288,46,118,44],[560,-288,46,118,44],[-144,0,84,76,52],[144,0,84,76,52]];
const beirutSolid=[...beirutBuildings.map(a=>a.slice(0,5)),...beirutProps];
function beirutFree(p,duck=false){const [x,y,z]=p;if(p.length!==3||!p.every(Number.isFinite)||z<36||z>420||Math.abs(x)>1120||Math.abs(y)>1120)return false;return !beirutSolid.some(([a,b,w,d,h])=>Math.abs(x-a)<w/2+16&&Math.abs(y-b)<d/2+16&&z-36<h);}
const beirutSpawns=[[-1056,-960,36],[-576,-960,36],[-48,-960,36],[480,-960,36],[1056,-960,36],[-1056,960,36],[-576,960,36],[-48,960,36],[480,960,36],[1056,960,36],[-1056,0,36],[1056,0,36]];
function beirutNav(){const nodes=[],by=new Map(),step=48;for(let x=-1104;x<=1104;x+=step)for(let y=-1104;y<=1104;y+=step){if(!beirutFree([x,y,36]))continue;by.set(x+','+y,nodes.length);nodes.push([x,y,36,0,[]]);}for(const n of nodes)for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const j=by.get((n[0]+dx)+','+(n[1]+dy));if(j===undefined)continue;let ok=true;for(let k=1;k<=12;k++)if(!beirutFree([n[0]+dx*k/12,n[1]+dy*k/12,36])){ok=false;break;}if(ok)n[4].push([j,0]);}return nodes;}
export const beirut={id:'old-beirut',name:'Old Beirut',label:'OLD BEIRUT',type:'procedural',online:true,mapView:{width:2400,height:2400,cx:0,cy:0},spawns:beirutSpawns,rescue:[0,864,36],extract:[0,-864,36],teamSide:(p,t)=>t==='CT'?p[1]<-600:p[1]>600,free:beirutFree,navigation:beirutNav,
 assets(){const mapcells=[];for(let x=-1088;x<=1088;x+=64)for(let y=-1088;y<=1088;y+=64)if(beirutFree([x,y,36]))mapcells.push([x,y,false]);return {start:beirutSpawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells};},
 build(T,scene){
 const walls=[],batches=new Map(),facadeBatches=new Map();let seed=1963;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function tex(paint,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=256;paint(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t;}
 function masonry(base){return tex(g=>{g.fillStyle='#887a64';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=24)for(let x=-40;x<256;x+=48){const k=(y/24)%2?24:0,v=Math.floor(rnd()*26)-13;g.fillStyle='rgb('+base.map(n=>Math.max(0,Math.min(255,n+v))).join(',')+')';g.fillRect(x+k+1,y+1,46,22);}for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'#ffffff16':'#47372518';g.fillRect(rnd()*256,rnd()*256,1,1);}},3,3);}
 const streetTex=tex(g=>{g.fillStyle='#666664';g.fillRect(0,0,256,256);for(let i=0;i<14000;i++){const a=80+Math.floor(rnd()*60);g.fillStyle='rgb('+a+','+a+','+(a-2)+')';g.fillRect(rnd()*256,rnd()*256,1,1);}},12,12);
 const pavingTex=tex(g=>{g.fillStyle='#9c9588';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=32)for(let y=0;y<256;y+=32){const v=156+Math.floor(rnd()*30);g.fillStyle='rgb('+(v+10)+','+(v+5)+','+v+')';g.fillRect(x+1,y+1,30,30);}},8,8);
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.85,metalness:.03,...extra});
 const stone=[mat(0xffffff,masonry([190,159,122])),mat(0xffffff,masonry([213,191,153])),mat(0xffffff,masonry([181,166,147]))],road=mat(0xffffff,streetTex),pave=mat(0xffffff,pavingTex),cream=mat(0xe0c7a3),dark=mat(0x293833),iron=mat(0x343e3b,null,{metalness:.5}),shutters=[mat(0x4a7060),mat(0x637e83),mat(0x844e39)],windowMat=mat(0x445a65,null,{metalness:.15,roughness:.28}),wood=mat(0x6d4633),roof=mat(0xa65238),soil=mat(0x8b795d),leaf=mat(0x506b43),leaf2=mat(0x71824e),rubber=mat(0x2b2d2a),carMat=[mat(0x658a83),mat(0xc3b79b),mat(0x6e8495),mat(0x994e42)],light=mat(0xf4d8a5,null,{emissive:0xffdb9a,emissiveIntensity:.18});
 const unit=new T.BoxGeometry(1,1,1);
 function box(x,y,w,d,h,m,base=0,solid=false){if(!solid){let a=batches.get(m);if(!a){a=[];batches.set(m,a);}a.push([x/40,(base+h/2)/40,-y/40,w/40,h/40,d/40]);return;}
 const o=new T.Mesh(new T.BoxGeometry(w/40,h/40,d/40),m);o.position.set(x/40,(base+h/2)/40,-y/40);o.castShadow=true;o.receiveShadow=true;scene.add(o);walls.push(o);return o;}
 function mesh(geo,m,x,y,z,ry=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;scene.add(o);return o;}
 box(0,0,2320,2320,8,road,-8,true);
 box(0,0,400,400,.6,pave,0);box(0,0,2320,30,.25,pave,0);box(0,0,30,2320,.25,pave,0);
 for(let s of [-1,1]){box(s*1160,0,36,2320,156,stone[1],0,true);box(0,s*1160,2320,36,156,stone[1],0,true);}
 // Arched recessed-looking windows, carved surrounds, wooden shutters and iron balconies.
 const archShape=new T.Shape();archShape.moveTo(-.43,0);archShape.lineTo(.43,0);archShape.lineTo(.43,.75);archShape.absarc(0,.75,.43,0,Math.PI,false);archShape.lineTo(-.43,0);const archGeo=new T.ShapeGeometry(archShape);
 const outerArch=new T.Shape();outerArch.moveTo(-.50,0);outerArch.lineTo(.50,0);outerArch.lineTo(.50,.75);outerArch.absarc(0,.75,.50,0,Math.PI,false);outerArch.lineTo(-.50,0);const frameGeo=new T.ShapeGeometry(outerArch),shutterGeo=new T.BoxGeometry(.26,1.14,.06);
 function facadePiece(geo,mat,x,y,z,ry){const key=geo.uuid+':'+mat.uuid;let b=facadeBatches.get(key);if(!b){b={geo,mat,items:[]};facadeBatches.set(key,b);}b.items.push([x,y,z,ry]);}
 for(let i=0;i<beirutBuildings.length;i++){
 const [x,y,w,d,h,v]=beirutBuildings[i],facade=stone[v],trim=cream;
 box(x,y,w,d,h,[facade,facade,roof,roof,facade,facade],0,true);
 box(x,y,w+8,d+8,5,trim,h-8);
 box(x,y,w+20,d+20,2,pave,0);
 for(let base=92;base<h-45;base+=64){box(x,y,w+3,d+3,3,trim,base-8);}
 const sides=[{x,y:y-d/2,rot:0,span:w,side:1},{x,y:y+d/2,rot:Math.PI,span:w,side:-1},{x:x-w/2,y,rot:-Math.PI/2,span:d,side:1},{x:x+w/2,y,rot:Math.PI/2,span:d,side:-1}];
 for(const f of sides){
 const alongX=Math.abs(Math.cos(f.rot))>.5,normalX=Math.sin(f.rot),normalZ=Math.cos(f.rot);
 const columns=Math.max(2,Math.floor(f.span/68));
 for(let floor=0;floor<Math.floor((h-24)/64);floor++)for(let j=0;j<columns;j++){
 const offset=(j-(columns-1)/2)*f.span/columns/40,xx=f.x/40+(alongX?offset:0),zz=-f.y/40+(alongX?0:offset),yy=(floor*64+14)/40;
 facadePiece(frameGeo,trim,xx+normalX*.016,yy,zz+normalZ*.016,f.rot);facadePiece(archGeo,windowMat,xx+normalX*.024,yy+.04,zz+normalZ*.024,f.rot);
 if(floor>0){for(const s of [-1,1]){const ox=alongX?s*.58:normalX*.04,oz=alongX?normalZ*.04:s*.58;facadePiece(shutterGeo,shutters[v],xx+ox,yy+.57,zz+oz,f.rot);}}
 }
 }
 // Traditional terracotta hipped roofs, with a visible overhanging stone cornice.
 const rw=w/40+.30,rd=d/40+.30,hh=1.1;const vertices=[-rw/2,0,-rd/2,rw/2,0,-rd/2,rw/2,0,rd/2,-rw/2,0,rd/2,-rw*.23,hh,0,rw*.23,hh,0];const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex([0,1,5,0,5,4,1,2,5,2,3,4,2,4,5,3,0,4]);geom.computeVertexNormals();mesh(geom,roof,x/40,h/40,-y/40);
 for(const s of [-1,1])for(let a=-w/2+44;a<w/2-32;a+=82){const yy=y+s*(d/2+5);box(x+a,yy,58,12,4,cream,80);box(x+a,yy+s*7,58,3,22,iron,84);for(let b=-26;b<=26;b+=10)box(x+a+b,yy+s*7,2,2,22,iron,84);}
 }
 // Period cars and low stone garden planters use the same collision bounds as the engine.
 for(let i=0;i<beirutProps.length;i++){const [x,y,w,d,h]=beirutProps[i];if(i<4){
 box(x,y,w,d,h*.48,carMat[i],0,true);
 // Invisible upper body completes the exact collision volume; details supply the silhouette.
 const proxy=box(x,y,w,d,h*.52,new T.MeshBasicMaterial({visible:false}),h*.48,true);proxy.castShadow=false;
 const longX=w>d,ww=longX?w*.55:w*.86,dd=longX?d*.86:d*.55;box(x,y,ww,dd,h*.43,windowMat,h*.48);box(x,y,ww*.91,dd*.91,4,carMat[i],h-4);
 for(const a of [-1,1])for(const b of [-1,1]){const wx=x+(longX?a*w*.30:a*w*.48),wy=y+(longX?b*d*.48:b*d*.30);const wheel=mesh(new T.CylinderGeometry(.20,.20,.10,12),rubber,wx/40,.20,-wy/40);wheel.rotation.z=longX?0:Math.PI/2;if(longX)wheel.rotation.x=Math.PI/2;}
 }else{box(x,y,w,d,h,stone[1],0,true);box(x,y,w-8,d-8,3,soil,h);mesh(new T.SphereGeometry(.66,8,6),leaf,x/40,h/40+.45,-y/40);}
 }
 for(const [x,y] of [[-170,-178],[170,178],[-170,178],[170,-178]]){mesh(new T.CylinderGeometry(.08,.15,1.7,8),wood,x/40,.85,-y/40);mesh(new T.SphereGeometry(.64,9,7),leaf,x/40,2.05,-y/40);mesh(new T.SphereGeometry(.5,9,7),leaf2,x/40+.28,2.35,-y/40-.14);}
 for(const [x,y] of [[-200,-200],[200,-200],[-200,200],[200,200],[-1060,-350],[1060,350]]){mesh(new T.CylinderGeometry(.045,.065,2.8,8),iron,x/40,1.4,-y/40);mesh(new T.SphereGeometry(.14,10,8),light,x/40,2.82,-y/40);}
 const signs=['CAFÉ','مقهى','BOULANGERIE','مخبز','LIBRAIRIE','دكان'];for(let i=0;i<beirutBuildings.length;i++){const [x,y,w,d]=beirutBuildings[i],side=y<0?1:-1,can=document.createElement('canvas');can.width=256;can.height=64;const g=can.getContext('2d');g.fillStyle=['#38594e','#8a4c36','#263e51'][i%3];g.fillRect(0,0,256,64);g.strokeStyle='#e2cba4';g.lineWidth=4;g.strokeRect(4,4,248,56);g.fillStyle='#fff0cf';g.font='bold 23px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(signs[i%signs.length],128,32);const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(2.5,.62),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}),x/40,1.98,-(y+side*(d/2+1))/40,side===1?Math.PI:0);}
 const matrix=new T.Matrix4();for(const {geo,mat,items} of facadeBatches.values()){const inst=new T.InstancedMesh(geo,mat,items.length);for(let i=0;i<items.length;i++){const [x,y,z,a]=items[i];matrix.makeRotationY(a);matrix.setPosition(x,y,z);inst.setMatrixAt(i,matrix);}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.receiveShadow=true;scene.add(inst);}for(const [m,items] of batches){const inst=new T.InstancedMesh(unit,m,items.length);for(let i=0;i<items.length;i++){const [x,y,z,w,h,d]=items[i];matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);inst.setMatrixAt(i,matrix);}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.receiveShadow=true;scene.add(inst);}
 return walls;
 }
};
export function selectMap(url){try{return new URL(url).searchParams.get('map')==='old-beirut'?beirut:assault;}catch{return assault;}}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const n=map.navigation();if(!n.length||!map.spawns.every(p=>map.free(p)&&!map.free([p[0],p[1],p[2]-1])))throw Error('Invalid procedural spawn');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(const [j] of n[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j);}if(seen.size!==n.length)throw Error('Disconnected navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective');return {nodes:n.length,reachable:seen.size,edges:n.reduce((s,x)=>s+x[4].length,0)};}return {spawns:map.spawns.length};}
