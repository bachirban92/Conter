import {compactPass} from './compact-pass.js?v=96.3';
import {mountainPass} from './mountain-pass.js?v=81.2';
import {cedarRidge} from './cedar-ridge.js?v=77';
// CONTER map adapters. Existing engine units, no real-world geography.
export const assault={id:'assault',name:'Assault',label:'ASSAULT',type:'bsp',online:true,mapView:{width:4500,height:4800,cx:-720,cy:1000},spawns:[[640,160,48],[-576,352,48],[-576,128,48],[-320,352,48],[-832,352,48],[320,192,64],[-320,128,48],[-832,128,48],[640,320,48],[480,160,48],[-528,2544,380],[-528,2384,380],[96,2816,384],[-96,2816,384],[-656,1888,352],[-656,2080,352],[-288,1728,176],[-128,1648,176],[-496,2512,176],[-496,2352,176]],rescue:[-496,2512,176],extract:[640,160,48],teamSide:(p,team)=>team==='CT'?p[1]<800:p[1]>1500};

// Fictional Mediterranean neighborhood, invented geometry.
const buildings=[[-744,-688,432,416,208,0,'CAFÉ ALBA'],[-128,-784,400,320,238,1,'LIBRAIRIE'],[744,-656,416,432,262,2,'HOTEL CÈDRE'],[-816,0,336,352,200,2,'ATELIER'],[792,144,352,368,230,0,'BOULANGERIE'],[-672,720,448,352,224,1,'MARCHÉ'],[144,768,384,336,250,2,'CINÉMA'],[800,736,304,336,192,0,'ÉPICERIE']];
const solids=[],platforms=[],doors=[];
function add(x,y,w,d,h,b=0,k='stone',v=0){const o={x,y,w,d,h,b,k,v};solids.push(o);return o}
function step(x,y,w,d,h){platforms.push(add(x,y,w,d,h,0,'pave'))}
for(let i=0;i<buildings.length;i++){
 const [x,y,w,d,h,v]=buildings[i],t=12;
 for(const s of [-1,1]){
 const yy=y+s*(d/2-t/2),shift=s*(i%2?32:-32),a=(w-112)/2+shift,b=w-112-a;
 add(x-w/2+a/2,yy,a,t,h,0,'stone',v);add(x+w/2-b/2,yy,b,t,h,0,'stone',v);add(x+shift,yy,112,t,h-104,104,'stone',v);doors.push([x+shift,yy,0,112]);
 const xx=x+s*(w/2-t/2);if(s===(i%2?1:-1)){const l=(d-104)/2;add(xx,y-d/2+l/2,t,l,h,0,'stone',v);add(xx,y+d/2-l/2,t,l,h,0,'stone',v);add(xx,y,t,104,h-104,104,'stone',v);doors.push([xx,y,1,104]);}else add(xx,y,t,d,h,0,'stone',v);
 }
 add(x,y,w-24,d-24,12,120,'ceiling');add(x,y,w,d,10,h-10,'roof');add(x+(i%2?56:-56),y,14,Math.min(112,d-150),92,0,'stone',v);add(x-w/2+34,y+d/2-42,40,56,42,0,'crate');
}
step(-64,24,176,224,48);for(let i=0;i<3;i++){step(-64,-102-i*28,176,28,36-i*12);step(-64,150+i*28,176,28,36-i*12);step(-166-i*28,24,28,112,36-i*12);}
// V69: three-way elevated courtyard, real stairs and defensive parapets.
step(432,416,192,160,96);
for(let i=0;i<7;i++){const h=84-i*12;step(432,320-i*32,112,32,h);step(432,512+i*32,112,32,h);step(320-i*32,416,32,112,h);}
add(528,416,12,160,42,96,'stone',1);
for(const y of [346,486])add(336,y,12,20,42,96,'stone',1);
for(const y of [336,496])for(const x of [354,510])add(x,y,36,12,42,96,'stone',1);
add(478,416,36,40,48,96,'crate');
// Offset corner pockets, crossfire breaks and alternate routes.
for(const [x,y,w,d,h] of [[-310,-238,20,96,104],[-266,-286,108,20,104],[148,172,100,20,102],[198,214,20,84,102],[-260,644,20,110,100],[-210,698,100,20,100],[860,-382,20,96,104],[902,-430,104,20,104]])add(x,y,w,d,h,0,'stone',2);
// Ground-floor firing windows are genuine openings in the collision hull, not decals.
const firingWindows=[];
for(const [x,y,w,d,h,v] of buildings){
 const candidates=solids.filter(q=>q.k==='stone'&&q.b===0&&q.h===h&&Math.abs(q.x-x)<=w/2&&Math.abs(q.y-y)<=d/2&&Math.max(q.w,q.d)>=150&&Math.min(q.w,q.d)<=12);
 const q=candidates.sort((a,b)=>Math.max(b.w,b.d)-Math.max(a.w,a.d))[0];if(!q)continue;
 const axis=q.w>q.d?0:1,len=axis===0?q.w:q.d,opening=76,side=(len-opening)/2;
 solids.splice(solids.indexOf(q),1);
 for(const s of [-1,1])add(q.x+(axis===0?s*(opening+side)/2:0),q.y+(axis===1?s*(opening+side)/2:0),axis===0?side:q.w,axis===1?side:q.d,q.h,0,'stone',q.v);
 add(q.x,q.y,axis===0?opening:q.w,axis===1?opening:q.d,48,0,'stone',q.v);
 add(q.x,q.y,axis===0?opening:q.w,axis===1?opening:q.d,q.h-110,110,'stone',q.v);
 firingWindows.push([q.x,q.y,axis,opening]);
}
const props=[[-320,-400,132,30,55,'stone'],[368,-448,30,128,72,'stone'],[-450,180,32,144,78,'stone'],[252,-144,104,44,44,'crate'],[384,112,36,116,60,'stone'],[-344,448,108,40,68,'stone'],[40,456,104,44,42,'crate'],[610,-144,32,100,62,'stone'],[-1000,-344,76,44,44,'crate'],[1040,440,64,40,42,'crate'],[-240,1000,120,32,50,'stone'],[256,-1008,112,32,54,'stone'],[-432,-72,56,50,48,'crate'],[216,292,56,54,46,'crate'],[-432,-984,96,38,42,'stone'],[448,944,72,40,48,'crate'],[72,-392,56,56,58,'planter'],[-320,280,56,56,58,'planter'],[324,12,64,56,48,'planter'],[-100,392,64,52,40,'planter'],[-544,-320,144,62,53,'car'],[530,-290,62,144,53,'car'],[-540,440,62,144,53,'car'],[560,640,144,62,53,'car']];
props.forEach(([x,y,w,d,h,k],i)=>add(x,y,w,d,h,0,k,i%3));
const overlap=(q,x,y)=>Math.abs(x-q.x)<q.w/2+16&&Math.abs(y-q.y)<q.d/2+16;
function beirutFree(p,duck=false){if(p.length!==3||!p.every(Number.isFinite))return false;const [x,y,z]=p;if(z<36||z>420||Math.abs(x)>1120||Math.abs(y)>1120)return false;return !solids.some(q=>overlap(q,x,y)&&z-36<q.b+q.h&&z+(duck?18:36)>q.b);}
const beirutSpawns=[[-1056,-960,36],[-560,-1056,36],[64,-1056,36],[480,-1056,36],[1056,-960,36],[-1056,960,36],[-400,1056,36],[0,1056,36],[640,1056,36],[1056,960,36],[-1056,0,36],[1056,0,36]];
function ground(x,y){let h=0;for(const q of platforms)if(overlap(q,x,y))h=Math.max(h,q.h);return 36+h;}
let navCache;
function beirutNav(){if(navCache)return navCache;const nodes=[],by=new Map(),s=32;for(let x=-1088;x<=1088;x+=s)for(let y=-1088;y<=1088;y+=s){const z=ground(x,y);if(!beirutFree([x,y,z]))continue;by.set(x+','+y,nodes.length);nodes.push([x,y,z,0,[]]);}for(const n of nodes)for(const [dx,dy] of [[s,0],[-s,0],[0,s],[0,-s]]){const j=by.get((n[0]+dx)+','+(n[1]+dy));if(j===undefined)continue;let ok=true,z=n[2];for(let k=1;k<=8;k++){const x=n[0]+dx*k/8,y=n[1]+dy*k/8,zz=ground(x,y);if(Math.abs(zz-z)>18||!beirutFree([x,y,zz])){ok=false;break;}z=zz;}if(ok)n[4].push([j,0]);}const root=by.get('-1056,-960'),seen=new Set([root]),queue=[root];for(let i=0;i<queue.length;i++)for(const [j] of nodes[queue[i]][4])if(!seen.has(j)){seen.add(j);queue.push(j);}const remap=new Map(queue.map((j,i)=>[j,i]));return navCache=queue.map(j=>[...nodes[j].slice(0,4),nodes[j][4].filter(([k])=>remap.has(k)).map(([k,m])=>[remap.get(k),m])]);}
export const beirut={id:'old-beirut',name:'Old Beirut',label:'OLD BEIRUT',type:'procedural',online:true,mapView:{width:2400,height:2400,cx:0,cy:0},spawns:beirutSpawns,rescue:[-160,960,36],extract:[-160,-1056,36],teamSide:(p,t)=>t==='CT'?p[1]<-600:p[1]>600,free:beirutFree,navigation:beirutNav,
assets(){const mapcells=[];for(let x=-1088;x<=1088;x+=48)for(let y=-1088;y<=1088;y+=48)if(beirutFree([x,y,ground(x,y)]))mapcells.push([x,y,false]);return {start:beirutSpawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells};},
build(T,scene){
 const walls=[],batches=new Map();let seed=1963;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function tex(draw){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;}
 function grain(g,n,a){for(let i=0;i<n;i++){g.fillStyle=rnd()<.5?'rgba(25,18,12,'+a+')':'rgba(255,247,222,'+a+')';g.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*2);}}
 function masonry(base){return tex(g=>{g.fillStyle='#655e50';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=-128;x<512;x+=128){let a=x+(y/64%2)*64,v=(rnd()-.5)*36;g.fillStyle='rgb('+base.map(n=>Math.round(n+v)).join(',')+')';g.fillRect(a+2,y+2,124,60);let d=g.createLinearGradient(a,y,a,y+64);d.addColorStop(0,'#fff3cf77');d.addColorStop(.12,'#ffffff00');d.addColorStop(.8,'#00000010');d.addColorStop(1,'#30271c88');g.fillStyle=d;g.fillRect(a+2,y+2,124,60);}grain(g,22000,.14);for(let i=0;i<85;i++){g.fillStyle='#493f3024';g.fillRect(rnd()*512,rnd()*512,2+rnd()*9,4+rnd()*45);}});}
 const asphalt=tex(g=>{g.fillStyle='#5d5b54';g.fillRect(0,0,512,512);grain(g,35000,.26);for(let i=0;i<60;i++){g.strokeStyle='#35353038';g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);g.lineTo(x+12,y-5);g.lineTo(x+30,y+9);g.stroke();}});
 const cobbles=tex(g=>{g.fillStyle='#5a564a';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=-80;x<512;x+=80){let k=120+Math.floor(rnd()*50);g.fillStyle='rgb('+(k+11)+','+(k+5)+','+k+')';g.fillRect(x+(y/64%2)*40+2,y+2,76,60);g.strokeStyle='#e4d7b54a';g.strokeRect(x+(y/64%2)*40+3,y+3,73,56);}grain(g,14000,.14);});
 const tiles=tex(g=>{g.fillStyle='#754335';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=40)for(let x=0;x<512;x+=32){let v=Math.floor(rnd()*30);g.fillStyle='rgb('+(135+v)+','+(61+v)+','+(40+v)+')';g.fillRect(x+2,y+2,29,36);g.fillStyle='#f2a36b50';g.fillRect(x+3,y+3,4,34);}grain(g,9000,.13);});
 const woodMap=tex(g=>{g.fillStyle='#6a4832';g.fillRect(0,0,512,512);for(let i=0;i<1400;i++){g.fillStyle=rnd()<.5?'#c99a6040':'#2b201c55';g.fillRect(rnd()*512,rnd()*512,1+rnd()*4,12+rnd()*180);}for(let x=0;x<512;x+=128){g.fillStyle='#2b201b';g.fillRect(x,0,3,512);}});
 const mat=(color,map=null,extra={})=>new T.MeshStandardMaterial({color,map,roughness:.86,metalness:.02,...extra});
 const stone=[mat(0xffffff,masonry([177,151,113])),mat(0xffffff,masonry([201,176,140])),mat(0xffffff,masonry([158,146,124]))],pave=mat(0xffffff,cobbles),road=mat(0xffffff,asphalt),roof=mat(0xffffff,tiles),wood=mat(0xffffff,woodMap),trim=mat(0xcbbb98),dark=mat(0x272b29),iron=mat(0x343b38,null,{metalness:.62}),glass=mat(0x52676b,null,{metalness:.28,roughness:.28}),shutters=[mat(0x3c6050),mat(0x4b6870),mat(0x764536)],leaf=mat(0x435b32),leaf2=mat(0x778449),soil=mat(0x645039),rubber=mat(0x292a26),chrome=mat(0xb5b8b0,null,{metalness:.76,roughness:.32}),paint=[mat(0x446f65),mat(0xab9975),mat(0x536c81)];
 // Surface relief and restrained reflections help masonry read as stone instead of flat color.
 for(const m of [...stone,pave,road,roof,wood]){m.bumpMap=m.map;m.bumpScale=m===road?.018:m===roof?.045:.055;m.needsUpdate=true;}
 const unit=new T.BoxGeometry(1,1,1),matrix=new T.Matrix4(),rot=new T.Matrix4(),sphere=new T.SphereGeometry(1,12,8),cyl=new T.CylinderGeometry(1,1,1,12);
 function batch(geo,m,x,y,z,sx=1,sy=1,sz=1,a=0){let key=geo.uuid+':'+m.uuid,b=batches.get(key);if(!b){b={geo,m,items:[]};batches.set(key,b);}b.items.push([x,y,z,sx,sy,sz,a]);}
 function detail(x,y,w,d,h,m,b=0){batch(unit,m,x/40,(b+h/2)/40,-y/40,w/40,h/40,d/40);}
 function mesh(geo,m,x,y,z,a=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.y=a;o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 function block(q,m,collide=true){let geo=new T.BoxGeometry(q.w/40,q.h/40,q.d/40),uv=geo.attributes.uv;for(let f=0;f<6;f++)for(let j=0;j<4;j++){let k=f*4+j;uv.setXY(k,uv.getX(k)*(f<2?q.d:q.w)/160,uv.getY(k)*(f<2?q.h:f<4?q.d:q.h)/160);}let o=mesh(geo,m,q.x/40,(q.b+q.h/2)/40,-q.y/40);if(collide)walls.push(o);return o;}
 block({x:0,y:0,w:2320,d:2320,h:8,b:-8},road);for(const s of [-1,1]){block({x:s*1160,y:0,w:36,d:2320,h:162,b:0},stone[2]);block({x:0,y:s*1160,w:2320,d:36,h:162,b:0},stone[2]);}
 block({x:0,y:24,w:620,d:720,h:.25,b:0},pave,false);for(const [x,y,w,d] of buildings){block({x,y,w:w+46,d:d+46,h:.4,b:0},pave,false);for(const s of [-1,1]){detail(x,y+s*(d/2+20),w+46,5,1.5,trim);detail(x+s*(w/2+20),y,5,d+46,1.5,trim);}}
 for(const q of solids){if(q.k==='car')continue;block(q,q.k==='stone'?stone[q.v%3]:q.k==='roof'?roof:q.k==='crate'?wood:q.k==='ceiling'?dark:q.k==='planter'?stone[1]:pave);if(q.k==='crate'){for(const s of [-1,1]){detail(q.x+s*(q.w/2-4),q.y,q.w*.09,q.d+2,q.h,iron);detail(q.x,q.y+s*(q.d/2-3),q.w+2,5,4,trim,q.h-6);}}if(q.k==='planter'){detail(q.x,q.y,q.w-8,q.d-8,3,soil,q.h);detail(q.x,q.y,q.w+4,q.d+4,3,trim,q.h-3);}}
 const arch=new T.Shape();arch.moveTo(-.45,0);arch.lineTo(.45,0);arch.lineTo(.45,.63);arch.absarc(0,.63,.45,0,Math.PI,false);arch.lineTo(-.45,0);const archGeo=new T.ShapeGeometry(arch);
 function windowAt(x,y,z,a,v){const nx=Math.sin(a),nz=Math.cos(a);for(const [m,offset,sy,sx,dy] of [[trim,.035,1.16,1.24,0],[dark,.045,1.03,1.08,.055],[glass,.055,.90,.86,.095]])batch(archGeo,m,x+nx*offset,y+dy,z+nz*offset,sx,sy,1,a);batch(unit,iron,x+nx*.08,y+.59,z+nz*.08,.035,.91,.04,a);batch(unit,iron,x+nx*.08,y+.50,z+nz*.08,.79,.035,.04,a);for(const s of [-1,1]){const xx=x+Math.cos(a)*s*.64,zz=z-Math.sin(a)*s*.64;batch(unit,shutters[v],xx+nx*.065,y+.60,zz+nz*.065,.26,1.06,.09,a);for(let l=0;l<7;l++)batch(unit,iron,xx+nx*.12,y+.19+l*.125,zz+nz*.12,.24,.016,.018,a);}batch(unit,trim,x+nx*.12,y-.035,z+nz*.12,1.23,.11,.28,a);}
 for(let i=0;i<buildings.length;i++){const [x,y,w,d,h,v,name]=buildings[i];for(const level of [108,174])if(level+40<h){for(const s of [-1,1]){for(let u=-w/2+52;u<w/2-36;u+=82)windowAt((x+u)/40,level/40,-(y+s*d/2)/40,s===1?Math.PI:0,v);for(let u=-d/2+50;u<d/2-36;u+=82)windowAt((x+s*w/2)/40,level/40,-(y+u)/40,s===1?Math.PI/2:-Math.PI/2,v);}}
 for(const z of [100,166,h-5])if(z<h)for(const s of [-1,1]){detail(x,y+s*d/2,w+12,8,4,trim,z);detail(x+s*w/2,y,8,d+12,4,trim,z);}
 const rw=w/40+.38,rd=d/40+.38,hh=1.15+(i%3)*.22,geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-rw/2,0,-rd/2,rw/2,0,-rd/2,rw/2,0,rd/2,-rw/2,0,rd/2,-rw*.24,hh,0,rw*.24,hh,0],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,rw/2,0,rw/2,rd/2,0,rd/2,rw*.12,rd/4,rw*.38,rd/4],2));geo.setIndex([0,5,1,0,4,5,1,5,2,2,4,3,2,5,4,3,4,0]);geo.computeVertexNormals();mesh(geo,roof,x/40,h/40,-y/40);detail(x+w*.25,y-d*.24,23,25,37,stone[v],h+9);detail(x+w*.25,y-d*.24,31,31,5,trim,h+46);
 for(const s of [-1,1]){const yy=y+s*(d/2+8);detail(x,yy,100,24,5,trim,100);detail(x,yy+s*11,100,3,3,iron,127);for(let a=-46;a<=46;a+=9)detail(x+a,yy+s*11,2,2,23,iron,105);}
 const can=document.createElement('canvas');can.width=512;can.height=128;const g=can.getContext('2d');g.fillStyle=['#354d3d','#683e32','#304653'][v];g.fillRect(0,0,512,128);g.strokeStyle='#d6be86';g.lineWidth=5;g.strokeRect(8,8,496,112);g.fillStyle='#eee0b5';g.font='bold 44px Georgia';g.textAlign='center';g.fillText(name,256,69);g.font='19px Georgia';g.fillText('• BEYROUTH •',256,100);const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;for(const s of [-1,1])mesh(new T.PlaneGeometry(3,.72),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}),x/40,2.48,-(y+s*(d/2+1))/40,s===1?Math.PI:0);
 }
 for(const [x,y,a,w] of doors){if(a===0){for(const s of [-1,1])detail(x+s*w/2,y,7,19,104,trim);detail(x,y,w+14,20,7,trim,104);}else{for(const s of [-1,1])detail(x,y+s*w/2,19,7,104,trim);detail(x,y,20,w+14,7,trim,104);}}
 // Thick stone sills, open shop windows and lintels. No glass blocks the firing lanes.
 for(const [x,y,a,w] of firingWindows){if(a===0){detail(x,y,w+14,25,5,trim,44);detail(x,y,w+14,22,6,trim,110);for(const s of [-1,1])detail(x+s*(w/2+3),y,6,20,62,trim,48);}else{detail(x,y,25,w+14,5,trim,44);detail(x,y,22,w+14,6,trim,110);for(const s of [-1,1])detail(x,y+s*(w/2+3),20,6,62,trim,48);}}
 // Interior floor patterns, ceiling beams and pendant lamps differentiate rooms.
 const floorMat=mat(0xffffff,cobbles),warm=mat(0xe1c39a,null,{emissive:0xd6a86b,emissiveIntensity:.25});
 for(const [x,y,w,d,h,v] of buildings){block({x,y,w:w-28,d:d-28,h:.6,b:.5},floorMat,false);for(let a=-w/2+40;a<w/2-20;a+=80)detail(x+a,y,8,d-26,7,wood,113);for(const a of [-1,1]){detail(x+a*w*.23,y,4,4,12,iron,106);detail(x+a*w*.23,y,22,22,6,warm,100);}}
 // Shop awnings and shutters give the ground level a recognizable street character.
 const awning=[mat(0x694336),mat(0x596a51),mat(0x9c8866)];
 for(let i=0;i<buildings.length;i++){const [x,y,w,d,h,v]=buildings[i],s=y<0?1:-1,yy=y+s*(d/2+25);for(let k=-3;k<=3;k++)detail(x+k*19,yy,18,50,4,awning[(k+3)%2===0?v:2],108);detail(x,yy+s*23,135,4,9,awning[v],102);for(const a of [-1,1])detail(x+a*64,yy,3,48,3,iron,104);}
 // Layered distant buildings break up the featureless boundary.
 for(let i=0;i<10;i++)for(const s of [-1,1]){const a=-1100+i*244+(rnd()-.5)*70,h=190+rnd()*150;detail(a,s*(1280+rnd()*110),180+rnd()*40,160,h,stone[i%3]);detail(s*(1280+rnd()*110),a,160,180+rnd()*40,h*.9,stone[(i+1)%3]);}
 const wheel=new T.CylinderGeometry(.30,.30,.19,20),hub=new T.CylinderGeometry(.15,.15,.21,16);
 for(const q of solids.filter(q=>q.k==='car')){const proxy=block(q,new T.MeshBasicMaterial({visible:false}));proxy.castShadow=false;const a=q.w>q.d?0:Math.PI/2,x=q.x/40,z=-q.y/40;function part(geo,m,l,y,s,sx,sy,sz){batch(geo,m,x+Math.cos(a)*l+Math.sin(a)*s,y,z-Math.sin(a)*l+Math.cos(a)*s,sx,sy,sz,a);}part(sphere,paint[q.v],0,.43,0,1.80,.37,.77);part(unit,paint[q.v],0,.43,0,3.22,.48,1.44);part(sphere,glass,-.16,.93,0,.94,.46,.65);part(sphere,paint[q.v],-.17,1.18,0,.75,.15,.59);for(const e of [-1,1]){part(unit,chrome,e*1.64,.36,0,.13,.13,1.39);part(unit,chrome,0,.60,e*.72,2.9,.045,.045);for(const s of [-1,1]){part(sphere,e===1?trim:shutters[2],e*1.53,.58,s*.53,.13,.13,.16);let g=mesh(wheel,rubber,x+Math.cos(a)*e*1.08+Math.sin(a)*s*.74,.30,z-Math.sin(a)*e*1.08+Math.cos(a)*s*.74);g.rotation.set(Math.PI/2,a,0,'YXZ');let h=mesh(hub,chrome,g.position.x,g.position.y,g.position.z);h.rotation.copy(g.rotation);}}}
 for(const q of solids.filter(q=>q.k==='planter')){const x=q.x/40,z=-q.y/40,b=q.h/40;batch(cyl,wood,x,b+.65,z,.10,1.3,.10);for(let j=0;j<7;j++)batch(sphere,j%2?leaf:leaf2,x+(rnd()-.5)*.8,b+1.25+rnd()*.65,z+(rnd()-.5)*.8,.43+rnd()*.35,.48+rnd()*.28,.43+rnd()*.35);}
 for(const [x,y] of [[-248,-260],[248,280],[-248,280],[248,-260],[-1040,-350],[1040,350],[-560,920],[520,-920]]){batch(cyl,iron,x/40,1.5,-y/40,.055,3,.055);batch(unit,iron,x/40,2.94,-y/40,.36,.12,.36);batch(sphere,trim,x/40,3.10,-y/40,.17,.23,.17);batch(cyl,iron,x/40,.12,-y/40,.13,.24,.13);}
 for(const {geo,m,items} of batches.values()){let inst=new T.InstancedMesh(geo,m,items.length);for(let i=0;i<items.length;i++){const [x,y,z,sx,sy,sz,a]=items[i];matrix.makeScale(sx,sy,sz);rot.makeRotationY(a);matrix.premultiply(rot);matrix.setPosition(x,y,z);inst.setMatrixAt(i,matrix);}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.receiveShadow=true;inst.castShadow=true;scene.add(inst);}
 return walls;
}
};
export function selectMap(url){try{const id=new URL(url).searchParams.get('map');return id==='mountain-pass-compact'?compactPass:id==='mountain-pass'?mountainPass:id==='cedar-ridge'?cedarRidge:id==='old-beirut'?beirut:assault;}catch{return assault;}}
export function validateMap(map){if(!map.spawns.length||!map.spawns.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Invalid spawn configuration');if(map.type==='procedural'){const n=map.navigation();if(!n.length||!map.spawns.every(p=>map.free(p)&&!map.free([p[0],p[1],p[2]-1])))throw Error('Invalid procedural spawn');const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(const [j] of n[q[k]][4])if(!seen.has(j)){seen.add(j);q.push(j);}if(seen.size!==n.length)throw Error('Disconnected navigation');if(![map.rescue,map.extract].every(p=>map.free(p)))throw Error('Invalid objective');return {nodes:n.length,reachable:seen.size,edges:n.reduce((s,x)=>s+x[4].length,0)};}return {spawns:map.spawns.length};}
