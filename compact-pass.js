// V96.7 — Compact Mountain Pass. Fictional flat Mediterranean town, inspired by approved concept.
export const compactPass=(()=>{
const X=1040,Y=1320,R=14,S=[],A=[],buildings=[],stairsList=[],rearLadders=[],trucks=[],arches=[],zones=[],masonryWalls=[],furnishings=[],entrances=[];
const ground=()=>0;
const add=(x,y,w,d,h,b=0,k='stone',walk=false)=>{const q={x,y,w,d,h,b,k,walk};S.push(q);return q};
const art=(x,y,w,d,h,b,k)=>A.push({x,y,w,d,h,b,k});
function wall(x,y,len,axis,b,h,k,gaps=[]){let cursor=-len/2;const seg=(a,c,z,hh)=>{if(c>a&&hh>0){const q=add(x+(axis==='x'?(a+c)/2:0),y+(axis==='y'?(a+c)/2:0),axis==='x'?c-a:12,axis==='y'?c-a:12,hh,b+z,k);if(k==='stone')masonryWalls.push({q,axis,origin:axis==='x'?x:y});}};
 for(const [u,w,lo,hi] of gaps.sort((a,b)=>a[0]-b[0])){if(lo===0&&hi>=90)entrances.push({x,y,axis,u:(axis==='x'?x:y)+u,w,h:hi,building:buildings.at(-1)?.name});seg(cursor,u-w/2,0,h);seg(u-w/2,u+w/2,0,lo);seg(u-w/2,u+w/2,hi,h-hi);cursor=u+w/2}seg(cursor,len/2,0,h);}
const door=(u=0,w=104)=>[u,w,0,96],window=(u=0,w=64)=>[u,w,44,94];
// V92: the six remaining buildings have distinct floor plans and street openings.
const districtDesign={
 'South arcade':{type:'arcade',front:[[-99,88,0,96],[99,88,0,96]],roofType:'arcade'},
 'Corner cafe':{type:'cafe',front:[[-78,84,0,96],[58,106,24,96]],roofType:'tile'},
 'Market hall':{type:'market',front:[[-112,90,0,96],[0,60,44,94],[112,90,0,96]],roofType:'market'},
 'North courtyard':{type:'court',front:[[0,104,0,96],[-110,44,44,94],[110,44,44,94]],roofType:'court'},
 'Guest house':{type:'guest',front:[[0,80,0,96],[-108,52,42,94],[108,52,42,94]],roofType:'tile'},
 'North workshops':{type:'workshop',front:[[0,152,0,96],[-112,48,58,94],[112,48,58,94]],roofType:'service'}
};
function house(name,x,y,w,d,style,roof=false){
 const design=districtDesign[name],k=style==='modern'?'plaster':'stone',h=112,side=x<0?1:-1;
 buildings.push({name,x,y,w,d,style,roof,design,side});zones.push({name,x,y,w,d});
 wall(x,y-d/2,w,'x',0,h,k,[door(-w*.22),window(w*.22)]);
 wall(x,y+d/2,w,'x',0,h,k,[door(w*.22),window(-w*.22)]);
 wall(x+side*w/2,y,d,'y',0,h,k,design.front.map(g=>g.slice()));
 wall(x-side*w/2,y,d,'y',0,h,k,[door()]);
 if(design.type==='court'){
  // An actual open-to-sky central court. Roof strips cover surrounding rooms, not the court.
  const inset=64;
  for(const a of [-1,1]){
   add(x+a*(w/2-inset/2),y,inset,d+12,8,112,'dark');
   add(x,y+a*(d/2-inset/2),w-2*inset,inset,8,112,'dark');
  }
 }else add(x,y,w+12,d+12,8,112,'dark',roof);
 if(roof){
  // Guard all roof edges except the actual 100-unit stair aperture.
  for(const sy of [-1,1])add(x,y+sy*(d/2+2),w+12,7,34,120,'stone');
  add(x+side*(w/2+2),y,7,d,34,120,'stone');
  const ly=name==='South arcade'?-800:440;
  for(const [a,b] of [[y-d/2,ly-50],[ly+50,y+d/2]])add(x-side*(w/2+2),(a+b)/2,7,b-a,34,120,'stone');
  rearLadders.push({name,wall:x-side*w/2,y:ly,side:-side,route:[[-920,ly,36],[-920,ly,156],[-840,ly,156]]});
 }
}
// V91 — Beit El Jabal: three arched street-facing bays, an open central entry, and a usable upper dining terrace.
function restaurant(){
 const x=700,y=440,w=420,d=420,h=112,k='stone',name='Restaurant arcade';
 buildings.push({name,x,y,w,d,style:'old',roof:true,hero:true});zones.push({name,x,y,w,d});
 wall(x,y-d/2,w,'x',0,h,k,[door(-w*.22),window(w*.22,88)]);
 wall(x,y+d/2,w,'x',0,h,k,[door(w*.22),window(-w*.22,88)]);
 wall(x+w/2,y,d,'y',0,h,k,[door()]);
 // West facade: actual segmented arched openings. The two outer bays have glazed sills.
 entrances.push({x:x-w/2,y,axis:'y',u:y,w:106,h:94,building:name,arched:true});
 const plane=x-w/2,bays=[{u:-130,r:35,spring:65,sill:24},{u:0,r:53,spring:55,sill:0},{u:130,r:35,spring:65,sill:24}];
 let cursor=-d/2;
 function solid(a,b,z,hh){if(b-a>.01&&hh>.01){const q=add(plane,y+(a+b)/2,12,b-a,hh,z,k);masonryWalls.push({q,axis:'y',origin:y});}}
 for(const bay of bays){const {u,r,spring,sill}=bay;solid(cursor,u-r,0,h);if(sill)solid(u-r,u+r,0,sill);
  const n=14;for(let i=0;i<n;i++){const a=u-r+i*2*r/n,b=a+2*r/n,t=(a+b)/2-u,top=spring+Math.sqrt(Math.max(0,r*r-t*t));const q=add(plane,y+t+u,12,b-a,h-top,top,k);q.heroArchBacking=true;}
  cursor=u+r;
 }solid(cursor,d/2,0,h);
 add(x,y,w+12,d+12,8,112,'dark',true);
 // Full perimeter except for a dedicated 2.5m stair landing aperture.
 for(const side of [-1,1])add(x,y+side*(d/2+2),w+12,7,34,120,'stone').heroGuard=true;
 add(x-w/2-2,y,7,d,34,120,'stone').heroGuard=true;
 const ly=360;for(const [lo,hi] of [[y-d/2,ly-50],[ly+50,y+d/2]])add(x+w/2+2,(lo+hi)/2,7,hi-lo,34,120,'stone').heroGuard=true;
 rearLadders.push({name,wall:x+w/2,y:ly,side:1,route:[[960,ly,36],[960,ly,156],[880,ly,156]]});
}
function stairs(x,y,axis,dir,n=10){const flight={x,y,axis,dir,n,steps:[]};stairsList.push(flight);for(let i=0;i<n;i++){flight.steps.push(add(x+(axis==='x'?i*28*dir:0),y+(axis==='y'?i*28*dir:0),axis==='x'?28:100,axis==='y'?28:100,(i+1)*12,0,'stone',true));}}
house('South arcade',-700,-870,350,350,'old',true);
house('Corner cafe',-700,-285,350,300,'old');
house('Market hall',-675,360,400,340,'old',true);
house('North courtyard',-680,925,400,350,'old');
restaurant();
house('Guest house',740,-910,350,340,'old');
house('North workshops',700,1020,420,300,'modern');
// Central square, service court, food-truck pockets. Ground remains at zero.
zones.push({name:'Fountain square',x:490,y:-120,w:470,d:480},{name:'Food truck lane',x:-290,y:-100,w:320,d:460},{name:'Main street',x:0,y:0,w:220,d:2400});
add(475,-120,138,138,28,0,'stone').fountainBase=true;art(475,-120,116,116,2,28,'water');add(475,-120,30,30,52,28,'stone').fountainColumn=true;
for(const [x,y,w,d] of [[275,-360,88,42],[680,-350,86,48],[715,65,68,52],[315,115,86,44],[-375,-480,70,42],[-400,690,72,44],[-365,-1050,68,46],[710,-675,72,44]])add(x,y,w,d,36,0,'planter');
function truck(x,y,color){const q=add(x,y,94,208,88,0,'truck');trucks.push({q,color});}
truck(-350,-565,'red');truck(-365,105,'yellow');truck(500,765,'teal');
for(const [x,y,w,d,h] of [[-145,-1140,70,48,40],[290,-1040,62,55,52],[-420,-75,52,48,46],[310,-630,80,42,44],[410,150,48,48,44],[-465,825,58,55,52],[310,1130,62,52,44],[800,-560,65,42,38]])add(x,y,w,d,h,0,'crate');
// Street arches are real openings, formed by masonry jambs and stepped curved voussoirs.
function arch(x,y,w,h){arches.push({x,y,w,h});let r=w/2,base=h-r;add(x-w/2-18,y,36,35,base+12,0,'stone');add(x+w/2+18,y,36,35,base+12,0,'stone');for(let i=0;i<12;i++){let a=-r+(i+.5)*w/12,z=base+Math.sqrt(Math.max(0,r*r-a*a));add(x+a,y,w/12+1,35,h+18-z,z,'stone');}add(x,y,w+72,44,12,h+18,'dark');}
arch(0,1140,220,168);arch(-690,-610,132,132);arch(725,705,144,144);
// V84: furnishings occupy corner pockets; collision and navigation share their footprints.
function furnish(kind,x,y,w,d,h,b=0){furnishings.push({kind,q:add(x,y,w,d,h,b,'furniture')});}
const roomPlans={
 'South arcade':['shelf','bench','rack','cabinet'],
 'Corner cafe':['counter','sofa','table','shelf'],
 'Market hall':['produce','counter','rack','shelf'],
 'North courtyard':['bench','table','cabinet','shelf'],
 'Restaurant arcade':['counter','sofa','table','cabinet'],
 'Guest house':['sofa','table','cabinet','shelf'],
 'North workshops':['workbench','toolRack','rack','cabinet']
};
const specs={shelf:[56,25,70],bench:[58,23,20],rack:[54,30,46],cabinet:[52,29,61],counter:[66,35,49],sofa:[66,32,35],table:[46,38,33],produce:[62,36,46],workbench:[64,34,41],toolRack:[54,28,70]};
for(const {name,x,y,w,d,roof} of buildings){
 for(let i=0;i<4;i++){const k=roomPlans[name][i],v=specs[k];furnish(k,x+(i%2?1:-1)*(w/2-51),y+(i<2?-1:1)*(d/2-52),...v);}
 if(roof&&name==='Restaurant arcade'){for(const [xx,yy] of [[620,510],[795,510],[795,320]])furnish('roofTable',xx,yy,76,64,42,120);}else if(roof){furnish('roofBench',x-w*.20,y-d*.30,56,22,20,120);furnish('roofTable',x+w*.20,y-d*.30,44,34,31,120);}
}
for(const [x,y] of [[560,-315],[635,35],[340,225],[-520,-475],[-505,635],[810,850]])furnish('concreteBench',x,y,66,22,19);
for(const [x,y] of [[580,-350],[665,65],[-490,-460],[-475,655]])furnish('bin',x,y,18,18,30);
// V93: small, intentional dining pockets. All furniture is included in collision and navigation.
for(const [x,y] of [[-420,-247],[-420,-155],[605,-216],[630,-112]])furnish('outdoorTable',x,y,74,64,42);
for(const [x,y] of [[-280,-355],[565,-40]])furnish('bollard',x,y,12,12,30);
zones.push({name:'Cedar Cafe forecourt',x:-415,y:-250,w:150,d:220},{name:'Fountain dining court',x:630,y:-165,w:165,d:230},{name:'Market approach',x:-350,y:360,w:220,d:310},{name:'Service lane',x:345,y:1020,w:250,d:360});
// V96.2 — connected ground circulation, covered links and masonry screen walls.
const tacticalShelters=[
 {name:'South arrival arcade',x:-520,y:-1200,w:136,d:100},
 {name:'Cafe-to-plaza passage',x:560,y:-480,w:136,d:100},
 {name:'Fountain service passage',x:600,y:160,w:136,d:100},
 {name:'North market passage',x:-520,y:1200,w:136,d:100}
];
const tacticalScreens=[
 {x:-65,y:-820,w:170,d:16,h:78,axis:'x',name:'South arrival gate wing'},
 {x:65,y:-650,w:170,d:16,h:78,axis:'x',name:'South pedestrian threshold'},
 {x:-240,y:-100,w:12,d:130,h:52,axis:'y',name:'Cafe forecourt edge'},
 {x:-65,y:440,w:170,d:16,h:78,axis:'x',name:'Market street gate wing'},
 {x:65,y:770,w:170,d:16,h:78,axis:'x',name:'North pedestrian threshold'},
 {x:240,y:850,w:12,d:120,h:52,axis:'y',name:'Workshop forecourt edge'}
];
for(const q of tacticalShelters){
 for(const a of [-1,1])for(const b of [-1,1])add(q.x+a*(q.w/2-7),q.y+b*(q.d/2-7),14,14,104,0,'stone').tacticalPier=true;
 add(q.x,q.y,q.w+10,q.d+10,8,104,'dark').tacticalRoof=true;
 zones.push({name:q.name,x:q.x,y:q.y,w:q.w,d:q.d});
}
for(const q of tacticalScreens){
 add(q.x,q.y,q.w,q.d,q.h,0,'stone').tacticalScreen=true;
 for(const a of [-1,1])add(q.x+(q.axis==='x'?a*(q.w/2-9):0),q.y+(q.axis==='y'?a*(q.d/2-9):0),20,20,q.h+5,0,'stone').tacticalPier=true;
}
// Continuous perimeter collision, with realistic town buildings behind it.
for(const side of [-1,1]){add(side*1032,0,16,2640,146,0,'stone').boundary=true;add(0,side*1312,2080,16,146,0,'stone').boundary=true;}
// Four non-walkable roof links, preserving full ground clearance and rear ladder routes.
const alleyLinks=[{x:-950,y:-920,w:148,d:84},{x:-952,y:280,w:144,d:84},{x:967,y:540,w:114,d:84},{x:970,y:-920,w:108,d:84}];
for(const q of alleyLinks){add(q.x,q.y,q.w,q.d,8,104,'dark').alleyRoof=true;zones.push({name:'Covered rear alley',...q});}
// V96.4 — permanent interior partitions and room-specific circulation.
const interiorLayouts={
 'South arcade':[{offset:60,doors:[-80,80],rooms:['Trading gallery','Stockroom']}],
 'Corner cafe':[{offset:-60,doors:[40],rooms:['Preparation room','Cafe dining']}],
 'Market hall':[{offset:60,doors:[-80,80],rooms:['Market floor','Stock & dispatch']}],
 'North courtyard':[],
 'Restaurant arcade':[{offset:80,doors:[-80,80],rooms:['Dining hall','Kitchen & service']}],
 'Guest house':[{offset:-60,doors:[-40],rooms:['Guest room A','Reception corridor']},{offset:60,doors:[40],rooms:['Reception corridor','Guest room B']}],
 'North workshops':[{offset:60,doors:[-80,80],rooms:['Repair garage','Tool storage']}]
};
const partitions=[],interiorRooms=[];
for(const b of buildings){
 const layout=interiorLayouts[b.name],cx=Math.round(b.x/40)*40;
 for(const p of layout){
  const y=b.y+p.offset;
  // Leave a side vestibule wherever a partition approaches an existing facade door.
  const inset=side=>entrances.some(e=>e.building===b.name&&e.axis==='y'&&Math.abs(e.x-(b.x+side*b.w/2))<1&&Math.abs(e.u-y)<e.w/2+24)?64:6;
  const left=b.x-b.w/2+inset(-1),right=b.x+b.w/2-inset(1);
  let doors=p.doors.map(dx=>({x:cx+dx,w:88})).filter(d=>d.x-d.w/2>=left+12&&d.x+d.w/2<=right-12).sort((a,b)=>a.x-b.x);
  if(!doors.length)doors=[{x:cx,w:88}];
  let cursor=left;
  const segment=(l,r,h=112,base=0)=>{if(r>l)add((l+r)/2,y,r-l,12,h,base,'plaster').interiorPartition=true;};
  for(const d of doors){segment(cursor,d.x-d.w/2);segment(d.x-d.w/2,d.x+d.w/2,16,96);cursor=d.x+d.w/2;}
  segment(cursor,right);partitions.push({building:b.name,y,left,right,doors,rooms:p.rooms});
 }
 const edges=[b.y-b.d/2,...layout.map(p=>b.y+p.offset),b.y+b.d/2];
 const names=layout.length?[layout[0].rooms[0],...layout.map(p=>p.rooms[1])]:['Open central courtyard'];
 for(let i=0;i<names.length;i++)interiorRooms.push({building:b.name,name:names[i],x:b.x,y:(edges[i]+edges[i+1])/2,w:b.w-16,d:edges[i+1]-edges[i]-12});
}
// Two privacy screens inside the covered courtyard wings, not across the open court or entrances.
for(const a of [-1,1])add(-680+a*162,925+a*75,60,12,70,0,'plaster').interiorPartition=true;

// V96.6 — re-use existing furniture; clear three previously obstructed street-facing approaches.
for(const {q} of furnishings){
 if(q.x===-576&&q.y===-383){q.x=-710;q.y=-405;}
 if(q.x===-526&&q.y===242)q.x=-650;
 if(q.x===-526&&q.y===478)q.x=-650;
}
// V96.7 — virtual capture-zone landmarks and dedicated four-slot team starts.
const objectiveSites=[
 {id:'A',name:'Market court',p:[-480,80,36],radius:60,color:0xd9af61},
 {id:'B',name:'Fountain court',p:[400,40,36],radius:60,color:0xd9af61}
];
const teamStarts={CT:[[-920,-1200,36],[-680,-1200,36],[680,-1200,36],[920,-1200,36]],T:[[-920,1200,36],[-680,1200,36],[680,1200,36],[920,1200,36]]};
const districts=[
 {name:'South arrival',x:0,y:-1100,w:1840,d:440},
 {name:'Central exchange',x:0,y:-100,w:400,d:760},
 {name:'Fountain square',x:490,y:-120,w:470,d:480},
 {name:'Cafe forecourt',x:-420,y:-240,w:340,d:380},
 {name:'Market approach',x:-350,y:360,w:260,d:340},
 {name:'Restaurant approach',x:340,y:440,w:280,d:380},
 {name:'North service court',x:0,y:1110,w:1840,d:420}
];
function areaCallout(p){
 const [x,y,z]=p;
 const contains=q=>Math.abs(x-q.x)<=q.w/2&&Math.abs(y-q.y)<=q.d/2;
 const site=objectiveSites.find(q=>z<75&&Math.hypot(x-q.p[0],y-q.p[1])<=q.radius);if(site)return 'Site '+site.id+' · '+site.name;
 const b=buildings.find(contains);
 if(b){if(z>130&&b.roof)return b.name+' terrace';return interiorRooms.find(r=>r.building===b.name&&contains(r))?.name||b.name;}
 if(x<=-920)return 'West service lane';if(x>=920)return 'East service lane';
 return districts.find(contains)?.name||(Math.abs(x)<220?'Main street':x<0?'West arcade walk':'East plaza walk');
}

const buckets=new Map(),B=128;
for(const q of S)for(let i=Math.floor((q.x-q.w/2-R)/B);i<=Math.floor((q.x+q.w/2+R)/B);i++)for(let j=Math.floor((q.y-q.d/2-R)/B);j<=Math.floor((q.y+q.d/2+R)/B);j++){let k=i+','+j;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(q)}
const near=(x,y)=>buckets.get(Math.floor(x/B)+','+Math.floor(y/B))||[],over=(q,x,y)=>Math.abs(x-q.x)<q.w/2+R&&Math.abs(y-q.y)<q.d/2+R;
function free(p,duck=false){if(p.length!==3||!p.every(Number.isFinite))return false;let [x,y,z]=p;if(Math.abs(x)>X||Math.abs(y)>Y||z<ground(x,y)+36||z>580)return false;return !near(x,y).some(q=>over(q,x,y)&&z-36<q.b+q.h-.0001&&z+(duck?15:36)>q.b+.0001)}
function surfaces(x,y){const v=new Set([ground(x,y)+36]);for(const q of near(x,y))if(q.walk&&over(q,x,y))v.add(q.b+q.h+36);return [...v].filter(z=>free([x,y,z])&&!free([x,y,z-1]))}
function move(p,x,y){for(let h=0;h<=18;h++){let z=p[2]+h;if(!free([x,y,z]))continue;if(h&&!free([p[0],p[1],z]))break;while(z>p[2]-25&&free([x,y,z-1]))z--;return z>p[2]-25?[x,y,z]:null}return null}
function connect(a,b){let p=a.slice(0,3),n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/5);for(let i=1;i<=n;i++){p=move(p,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(!p)return false}return Math.abs(p[2]-b[2])<=1}
let cache,rawCount=0;
function navigation(){if(cache)return cache;const nodes=[],by=new Map(),s=40;for(let x=-1000;x<=1000;x+=s)for(let y=-1280;y<=1280;y+=s)for(const z of surfaces(x,y)){let k=x+','+y;if(!by.has(k))by.set(k,[]);by.get(k).push(nodes.length);nodes.push([x,y,z,0,[]])}
for(let i=0;i<nodes.length;i++){const a=nodes[i];for(const [dx,dy] of [[s,0],[0,s]])for(const j of by.get((a[0]+dx)+','+(a[1]+dy))||[]){const b=nodes[j];if(Math.abs(a[2]-b[2])<=24&&connect(a,b)&&connect(b,a)){a[4].push([j,0]);b[4].push([i,0])}}}
// Explicit ladder links: ground -> vertical climb -> roof landing. Every segment is swept against collision.
for(const l of rearLadders){
 const [a,m,b]=l.route,find=p=>nodes.findIndex(n=>n[0]===p[0]&&n[1]===p[1]&&n[2]===p[2]),i=find(a),j=find(b);
 if(i<0||j<0)throw Error('Missing ladder endpoint '+l.name);
 for(const [p,q] of [[a,m],[m,b]])for(let t=0;t<=1.00001;t+=.0125)if(!free(p.map((v,k)=>v+(q[k]-v)*Math.min(1,t))))throw Error('Obstructed ladder '+l.name+' '+t);
 const k=nodes.length;nodes.push([...m,0,[[i,2],[j,2]]]);nodes[i][4].push([k,2]);nodes[j][4].push([k,2]);
}
rawCount=nodes.length;let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(const [j] of nodes[q[i]][4])if(!seen.has(j)){seen.add(j);q.push(j)}let remap=new Map(q.map((n,i)=>[n,i]));return cache=q.map(i=>[...nodes[i].slice(0,4),nodes[i][4].filter(([j])=>remap.has(j)).map(([j,m])=>[remap.get(j),m])])}

const spawns=[[-910,-1160],[130,-1190],[870,-1160],[-920,-510],[135,-460],[870,-420],[-890,100],[95,100],[885,205],[-920,780],[100,950],[850,795],[150,1200]].map(([x,y])=>[x,y,36]).filter(p=>free(p)&&!free([p[0],p[1],p[2]-1]));
function assets(){let mapcells=[];for(let x=-1000;x<=1000;x+=80)for(let y=-1280;y<=1280;y+=80)if(surfaces(x,y).length)mapcells.push([x,y,false]);return {start:spawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}}
function build(T,scene){
 const walls=[],draw=[],modelSlots=[],M={},mat=(c,e={})=>new T.MeshStandardMaterial({color:c,roughness:.8,...e});
 Object.assign(M,{stone:mat(0xcbb89a),plaster:mat(0xe0d1b9),dark:mat(0x494a43),roof:mat(0xa35b3f),wood:mat(0x79533c),glass:mat(0x455b5a,{roughness:.28,metalness:.28}),metal:mat(0x3e4441,{metalness:.4}),pavers:mat(0xada294),road:mat(0x45494a),mark:mat(0xe8ddbe),planter:mat(0x9a8a70),leaf:mat(0x526d39),flower:mat(0x9f3f69),water:mat(0x518d9b,{roughness:.2,metalness:.18}),crate:mat(0x7c8066),truck:mat(0x777777),red:mat(0x9f3429),yellow:mat(0xe2ad39),teal:mat(0x4a827c),rubber:mat(0x242824),curb:mat(0xb5ada0,{roughness:.95}),gutter:mat(0x65615b),joint:mat(0x81796c),drain:mat(0x414747,{metalness:.45,roughness:.75}),drainSlot:mat(0x252927),patch:mat(0x3d4141),lamp:mat(0xffd69a,{emissive:0xffb564,emissiveIntensity:.45})});
 // The authored ashlar has its own neutral surface: avoid double mortar patterns from the wall photograph.
 M.ashlar=mat(0xffffff,{vertexColors:true,roughness:.92});M.mortar=mat(0xb8a990,{roughness:1});M.dressed=mat(0xc5b397,{roughness:.85});
 // V83 — architectural palette. Shared materials keep facade detailing batched.
 Object.assign(M,{cream:mat(0xd5c7b2),sand:mat(0xbfb098),warmPlaster:mat(0xc6a98c),palePlaster:mat(0xdad4c1),frame:mat(0x353a37),bronze:mat(0x665747,{metalness:.45}),shutterGreen:mat(0x52635a),shutterBlue:mat(0x516875),canvasCream:mat(0xcab99a),canvasGreen:mat(0x687e69),canvasRed:mat(0x9d5344),canvasBlue:mat(0x617b89),roofEdge:mat(0x81523c),soffit:mat(0xa28c70),shadowRecess:mat(0x343b3b),signBoard:mat(0x474b3d),signTrim:mat(0xd8b98b)});
 Object.assign(M,{furniture:mat(0x777777),concrete:mat(0xb1aea3),steel:mat(0x9da6a3,{metalness:.65,roughness:.36}),chrome:mat(0xb8c1bd,{metalness:.75,roughness:.26}),upholstery:mat(0x746755),cushion:mat(0xbda88c),whitePaint:mat(0xe2dfd2),headlamp:mat(0xffecd0,{emissive:0xffd49a,emissiveIntensity:.15}),tailLamp:mat(0xa72b21),tireHub:mat(0x777d79,{metalness:.45}),produceGreen:mat(0x6d873e),produceOrange:mat(0xd89135),produceRed:mat(0xa64031),cardboard:mat(0xa98960),screen:mat(0x293b3a),counterTop:mat(0x565b53),paper:mat(0xe1d6b7)});
 const cube=new T.BoxGeometry(1,1,1);
 // Photographic materials use metres as UV units, not one repeat per entire wall.
 // Keep separate batches per material; geometry merging preserves real face dimensions.
 const photoKeys=['stone','road','pavers','roof','wood','planter','plaster'],photoSet=new Set(photoKeys.map(k=>M[k]));
 const meterUV=(g)=>{const pos=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;if(!uv||!n)return;
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i),u,v;
 if(Math.abs(nx)>.5){u=-Math.sign(nx)*z;v=y;}else if(Math.abs(ny)>.5){u=x;v=-Math.sign(ny)*z;}else{u=Math.sign(nz)*x;v=y;}uv.setXY(i,u,v);}uv.needsUpdate=true;};
 
 function mesh(g,m,x,y,z,collision=false){if(photoSet.has(m)&&g.type==='BoxGeometry')meterUV(g);let o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;o.castShadow=true;scene.add(o);if(collision)walls.push(o);return o}
 function box(q,collision=false,visible=true){const o=mesh(new T.BoxGeometry(q.w/40,q.h/40,q.d/40),M[q.k],q.x/40,(q.b+q.h/2)/40,-q.y/40,collision);if(!visible){scene.remove(o);o.updateMatrixWorld(true)}else draw.push(o);return o}
 const part=(x,y,w,d,h,b,k)=>box({x,y,w,d,h,b,k});
 M.heroLimestone=mat(0xd7c4a5,{roughness:.88});M.heroTimber=mat(0x67472e,{roughness:.73});M.heroGlass=mat(0x455c56,{roughness:.19,metalness:.18});M.heroFabric=mat(0x963e35,{roughness:.91,side:T.DoubleSide});M.heroBrass=mat(0xc3a46e,{metalness:.55,roughness:.36});M.heroCeiling=mat(0xa58b68);M.heroLight=mat(0xffdfaa,{emissive:0xffc47a,emissiveIntensity:1.4});
 // Metre UVs also on dressed trim and timber pavilion components.
 for(const m of [M.heroLimestone,M.dressed,M.heroTimber])photoSet.add(m);

 const slot=(file,x,y,b,rotation=0,scale=null,fallback=[])=>modelSlots.push({file,position:[x/40,b/40,-y/40],rotation,scale,fallback});
 M.plazaLight=mat(0xc6b8a1,{roughness:.95});M.plazaDark=mat(0xa99b85,{roughness:.95});M.plazaBorder=mat(0x817963,{roughness:.95});M.courtStone=mat(0xbeb09a,{roughness:.93});M.servicePave=mat(0x8f8c80,{roughness:.96});
 const roadX=y=>75*Math.sin(y/420)-25*Math.sin(y/180);
 // Distinct stone-sett service lanes and physical passage detailing.
 for(const side of [-1,1]){
  const laneGeo=new T.PlaneGeometry(104/40,(2*Y-76)/40),uv=laneGeo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*104/40,uv.getY(i)*(2*Y-76)/40);
  const lane=mesh(laneGeo,M.pavers,side*965/40,.004,0);lane.rotation.x=-Math.PI/2;lane.castShadow=false;
  part(side*1018,0,5,2*Y-76,.10,.24,'gutter');
  for(let y=-1200;y<=1200;y+=80)part(side*965,y,100,.65,.08,.24,'joint');
 }
 for(const q of tacticalShelters){
  for(const a of [-1,1])for(const b of [-1,1]){
   const xx=q.x+a*(q.w/2-7),yy=q.y+b*(q.d/2-7);
   part(xx,yy,19,19,5,0,'dressed');part(xx,yy,18,18,5,99,'dressed');
   for(let h=12;h<99;h+=12)part(xx,yy,14.8,14.8,.55,h,'mortar');
  }
  for(const b of [-1,1]){part(q.x,q.y+b*(q.d/2+4),q.w+13,5,10,103,'heroLimestone');part(q.x,q.y+b*(q.d/2+5),q.w+17,7,3,112,'dressed');}
  for(let x=q.x-q.w/2+10;x<q.x+q.w/2;x+=18)part(x,q.y,4,q.d+6,4,100,'heroTimber');
  part(q.x,q.y,16,10,2,97,'lamp');
 }
 for(const q of tacticalScreens){
  part(q.x,q.y,q.w+5,q.d+5,4,q.h,'heroLimestone');
  for(let h=12;h<q.h;h+=12)part(q.x,q.y,q.w+.8,q.d+.8,.6,h,'mortar');
 }
 scene.userData.marketTactical={lanes:3,crossConnections:4,shelters:tacticalShelters.length,screens:tacticalScreens.length,removedRearCrates:2,centerBreaks:4,throughBuildings:7};
 const groundGeo=new T.PlaneGeometry(2*X/40,2*Y/40);{const uv=groundGeo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2*X/40,uv.getY(i)*2*Y/40);uv.needsUpdate=true;}let base=mesh(groundGeo,M.pavers,0,0,0,true);base.rotation.x=-Math.PI/2;
 // V96.4 — finished room surfaces and timber portal surrounds, with no visual-only blocking geometry.
 M.roomWarm=mat(0xb5a18a);M.roomCool=mat(0x8b9690);M.roomTile=mat(0xc6bba5);M.roomTrim=mat(0x75695b);
 for(const r of interiorRooms){
  if(r.name==='Open central courtyard')continue;
  const service=/Stock|Preparation|Kitchen|Tool|Repair|dispatch/.test(r.name),k=service?'roomCool':/Guest|Reception/.test(r.name)?'roomWarm':'roomTile';
  const floor=mesh(new T.PlaneGeometry(r.w/40,r.d/40),M[k],r.x/40,.018,-r.y/40);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
  for(let xx=r.x-r.w/2+32;xx<r.x+r.w/2;xx+=32)part(xx,r.y,.45,r.d,.07,.75,'roomTrim');
  for(let yy=r.y-r.d/2+32;yy<r.y+r.d/2;yy+=32)part(r.x,yy,r.w,.45,.07,.75,'roomTrim');
 }
 for(const p of partitions)for(const d of p.doors){
  for(const side of [-1,1])part(d.x+side*(d.w/2+2),p.y,4,14,96,0,'wood');
  part(d.x,p.y,d.w+8,14,4,96,'wood');
  part(d.x,p.y,d.w,14,.12,0,'dressed');
 }
 scene.userData.marketInteriors={rooms:interiorPlan().rooms.length,partitions:partitions.length,doorways:interiorPlan().links.length,allConnected:interiorPlan().allConnected};

 // Static site boundary markings: two small unlit meshes, no new collision or texture.
 const siteMaterial=new T.MeshBasicMaterial({color:0xd9af61,side:T.DoubleSide});
 for(const q of objectiveSites){const ring=mesh(new T.RingGeometry((q.radius-3)/40,q.radius/40,24),siteMaterial,q.p[0]/40,.045,-q.p[1]/40);ring.rotation.x=-Math.PI/2;ring.castShadow=false;ring.receiveShadow=false;}
 // V82.3 — street reconstruction. These low visual features preserve the flat collision/nav baseline.
 const crossings=[-700,0,800],streetStats={curbHeightMetres:.125,drains:0,manholes:0,markPieces:0,pavingJoints:0};
 const ramp=y=>Math.min(1,...crossings.map(c=>Math.max(0,Math.min(1,(Math.abs(y-c)-36)/44))));
 const level=y=>.65+5*ramp(y);
 const constant=v=>()=>v;
 // Strip vertices use world metre UVs. Each surface can have an independent crossfall.
 function strip(a,b,k,left,right,y0=-Y,y1=Y){
  const p=[],idx=[],uv=[],steps=Math.ceil((y1-y0)/20);
  for(let i=0;i<=steps;i++){const y=y0+(y1-y0)*i/steps,x=roadX(y);p.push((x+a)/40,left(y)/40,-y/40,(x+b)/40,right(y)/40,-y/40);}
  for(let i=0;i<p.length/3-2;i+=2)idx.push(i,i+1,i+3,i,i+3,i+2);
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
  for(let i=0;i<p.length;i+=3)uv.push(p[i],-p[i+2]);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const o=mesh(g,M[k],0,0,0);o.castShadow=false;return o;
 }
 // Asphalt carriageway and two sloping gutter channels.
 strip(-105,105,'road',constant(.65),constant(.65));
 strip(-116,-105,'gutter',constant(.35),constant(.65));strip(105,116,'gutter',constant(.65),constant(.35));
 // Raised kerb cap and sloping faces; ramp down at every zebra crossing.
 strip(-124,-116,'curb',level,level);strip(116,124,'curb',level,level);
 strip(-116,-115.7,'curb',level,constant(.36));strip(115.7,116,'curb',constant(.36),level);
 // Wider textured footways transition gently into the existing flat plaza.
 strip(-180,-124,'pavers',level,level);strip(124,180,'pavers',level,level);
 strip(-190,-180,'pavers',constant(.03),level);strip(180,190,'pavers',level,constant(.03));
 // Narrow joints at regular intervals define individual curb stones and sidewalk bands.
 for(let y=-1290;y<Y;y+=42)for(const side of [-1,1]){
  if(ramp(y)<.98)continue;
  part(roadX(y)+side*120,y,7.8,.65,.08,level(y)+.04,'joint');
  streetStats.pavingJoints++;
 }
 for(let y=-1280;y<Y;y+=28)for(const side of [-1,1]){
  if(ramp(y)<.98)continue;
  part(roadX(y)+side*152,y,55,.55,.08,level(y)+.04,'joint');streetStats.pavingJoints++;
 }
 // Markings are short world-aligned strips, with deterministic chips rather than pristine paint.
 // Batch marking fragments as small boxes to keep draw calls bounded.
 function paintBox(offset,y,w,d){part(roadX(y)+offset,y,w,d,.10,.86,'mark');streetStats.markPieces++;}
 for(let y=-1250;y<1250;y+=108){if(crossings.some(c=>Math.abs(c-y)<95))continue;
  for(let i=0;i<3;i++){let len=13-((Math.abs(y)+i*7)%5);paintBox(0,y+i*15,2.8,len);}}
 for(const side of [-1,1])for(let y=-1300;y<1300;y+=30){if(crossings.some(c=>Math.abs(c-y)<42))continue;
  paintBox(side*96,y,2.1,26-((Math.abs(y)*7)%5));}
 for(const c of crossings)for(let x=-80;x<=80;x+=20){for(let i=0;i<3;i++)paintBox(x,c-18+i*18,9-(Math.abs(x+i*3)%3)*.45,16-(Math.abs(c+x+i)%4));}
 // Cast-metal drain grates with recessed-looking slots, placed inside gutters.
 for(const y of [-1140,-865,-470,-210,250,510,1040,1220])for(const side of [-1,1]){
  const x=roadX(y)+side*110.5;
  part(x,y,9,25,.12,.48,'drain');for(let i=-9;i<=9;i+=4.5)part(x,y+i,7,.9,.10,.61,'drainSlot');streetStats.drains++;
 }
 // Flush utility covers, with dark rims and cast-metal ribs.
 for(const [off,y] of [[-39,-970],[43,-330],[-35,410],[40,1120]]){
  const x=roadX(y)+off;
  let rim=mesh(new T.CylinderGeometry(.32,.32,.008,24),M.drainSlot,x/40,.021,-y/40);rim.castShadow=false;
  let cap=mesh(new T.CylinderGeometry(.285,.285,.008,24),M.drain,x/40,.029,-y/40);cap.castShadow=false;
  for(let i=-6;i<=6;i+=3)part(x,y+i,14,.55,.08,1.35,'drainSlot');streetStats.manholes++;
 }
 // Subtle asphalt repairs at the road margin and patterned plaza paving joints.
 for(const [off,y,w,d] of [[-75,-1050,20,35],[65,-520,17,25],[-78,210,18,34],[76,980,17,26]])part(roadX(y)+off,y,w,d,.06,.72,'patch');
 // V93: distinct public spaces. All paving relief remains visual; the ground collision is flat.
 const urban={sidewalkWidthMetres:1.4,plazaPavers:0,forecourtPavers:0,connectingWalks:0,publicDining:4,bollards:2,plazaBorders:0,fountainRebuilt:true};
 // Patterned paver panels merged per material by the existing batching system.
 function pavedCourt(x0,x1,y0,y1,size,style){
  for(let y=y0;y<y1;y+=size)for(let x=x0;x<x1;x+=size){
   const w=Math.min(size,x1-x),d=Math.min(size,y1-y);
   const edge=x===x0||y===y0||x+w===x1||y+d===y1;
   const k=edge?'plazaBorder':style==='service'?'servicePave':((Math.floor((x-x0)/size)+Math.floor((y-y0)/size))%5===0?'plazaDark':'plazaLight');
   part(x+w/2,y+d/2,w-.42,d-.42,.09,.16,k);
   if(style==='plaza')urban.plazaPavers++;else urban.forecourtPavers++;
  }
 }
 pavedCourt(240,760,-380,190,20,'plaza');
 pavedCourt(-510,-280,-420,-130,20,'cafe');
 pavedCourt(-470,-220,205,515,22,'market');
 pavedCourt(230,485,840,1200,28,'service');
 // Four connected pedestrian approaches, aligned from the existing road edge into each court.
 function walkLink(y0,y1,side,edge){
  const p=[],idx=[],steps=Math.ceil((y1-y0)/12);
  for(let i=0;i<=steps;i++){const y=y0+(y1-y0)*i/steps,a=roadX(y)+side*188,l=Math.min(a,edge),r=Math.max(a,edge);p.push(l/40,.003,-y/40,r/40,.003,-y/40);}
  for(let i=0;i<p.length/3-2;i+=2)idx.push(i,i+1,i+3,i,i+3,i+2);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();const o=mesh(g,M.courtStone,0,0,0);o.castShadow=false;urban.connectingWalks++;
 }
 walkLink(-255,-175,1,240);walkLink(-325,-245,-1,-280);walkLink(320,400,-1,-220);walkLink(970,1050,1,230);
 // Inlaid circular plaza mosaic, laid flat under the fountain and within the square.
 function mosaic(r0,r1,col){const g=new T.RingGeometry(r0,r1,80),o=mesh(g,M[col],475/40,.009,120/40);o.rotation.x=-Math.PI/2;o.castShadow=false;urban.plazaBorders++;}
 mosaic(1.82,1.94,'plazaBorder');mosaic(2.34,2.43,'plazaDark');mosaic(2.55,2.64,'plazaBorder');
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
  const r=2.15,xx=475/40+Math.cos(a)*r,zz=120/40+Math.sin(a)*r;
  const o=mesh(new T.PlaneGeometry(.29,.29),M.plazaBorder,xx,.011,zz);o.rotation.set(-Math.PI/2,0,a+Math.PI/4);o.castShadow=false;
 }
 scene.userData.marketUrban=urban;
 scene.userData.marketStreets=streetStats;
 for(const q of S){
 if(q.boundary){box(q,true,false);}
 else if(q.heroGuard){box(q,true,false);part(q.x,q.y,q.w,q.d,9,120,'heroLimestone');}
 else if(q.fountainBase||q.fountainColumn){box(q,true,false);}
 else if(q.heroStep){box(q,true,false);part(q.x,q.y,q.w,q.d,q.h,q.b,'heroLimestone');}
 else box(q,true,q.k!=='truck'&&q.k!=='furniture');
 }for(const q of A)if(q.k!=='water')box(q);
 // V82.4 — Lebanese-style ashlar, recessed mortar and radial voussoirs.
 // Build two combined vertex-coloured meshes, rather than thousands of separate stone meshes.
 const masonry={blocks:0,archStones:0,quoinStones:0,windowSurrounds:0,doorSurrounds:0,triangles:0,batches:0};
 const buffers={ashlar:{p:[],c:[]},mortar:{p:[],c:[]}};
 const palette=[0xd4c3a4,0xc6b596,0xdac9ae,0xbca98a,0xcfc0a5,0xd0b89b];
 const hash=(a,b,c=0)=>{let n=Math.sin(a*12.9898+b*78.233+c*19.19)*43758.5453;return n-Math.floor(n)};
 function polygon(key,pts,color,reverse=false){
  const buf=buffers[key];for(let i=1;i<pts.length-1;i++){const tri=reverse?[pts[0],pts[i+1],pts[i]]:[pts[0],pts[i],pts[i+1]];
   for(const p of tri){buf.p.push(...p.map(v=>v/40));buf.c.push(color.r,color.g,color.b);}}
 }
 function face(axis,side,plane){return (u,v,d=0)=>axis==='x'?[u,v,-(plane+side*d)]:[plane+side*d,v,-u]}
 const reversed=(axis,side)=>axis==='x'?side===1:side===-1;
 const rect=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
 // An ashlar block has a shallow projecting bevel; no geometry is added to collision arrays.
 function stone(poly,project,rev,seed,depth=.8,edge=.45){
  const cu=poly.reduce((n,p)=>n+p[0],0)/poly.length,cv=poly.reduce((n,p)=>n+p[1],0)/poly.length;
  const baseColor=new T.Color(palette[Math.floor(hash(cu,cv,seed)*palette.length)]);
  const weather=.94+.06*Math.min(1,Math.max(0,cv/36));baseColor.multiplyScalar(weather);
  const rim=poly.map(([u,v])=>project(u,v,.15));
  const inner=poly.map(([u,v])=>{const d=Math.hypot(cu-u,cv-v)||1,f=Math.min(.18,edge/d);return project(u+(cu-u)*f,v+(cv-v)*f,depth);});
  polygon('ashlar',inner,baseColor,rev);
  for(let i=0;i<rim.length;i++){const j=(i+1)%rim.length;polygon('ashlar',[rim[i],rim[j],inner[j],inner[i]],baseColor.clone().multiplyScalar(i===2?1.06:.87),rev);}
 }
 function courseFace(axis,side,plane,l,r,b,t,origin,seed){
  if(r-l<1||t-b<1)return;
  const project=face(axis,side,plane),rev=reversed(axis,side);
  polygon('mortar',rect(l,b,r,t).map(([u,v])=>project(u,v,.07)),new T.Color(0xffffff),rev);
  // 30 cm high courses, approximately 60 cm long, with staggered half bonds.
  for(let row=Math.floor(b/12);row*12<t;row++){
   const lo=Math.max(b,row*12)+.24,hi=Math.min(t,(row+1)*12)-.24;if(hi-lo<.4)continue;
   const shift=origin+(row%2?12:0);
   for(let col=Math.floor((l-shift)/24);shift+col*24<r;col++){
    const left=Math.max(l,shift+col*24)+.25,right=Math.min(r,shift+(col+1)*24)-.25;
    if(right-left<.4)continue;
    stone(rect(left,lo,right,hi),project,rev,seed,.6+hash(col,row,seed)*.48,.48);masonry.blocks++;
   }
  }
 }
 for(const {q,axis,origin} of masonryWalls){
  const u=axis==='x'?q.x:q.y,half=(axis==='x'?q.w:q.d)/2;
  for(const side of [-1,1]){
   const plane=axis==='x'?q.y+side*q.d/2:q.x+side*q.w/2;
   courseFace(axis,side,plane,u-half+.08,u+half-.08,q.b+.08,q.b+q.h-.08,origin,q.x+q.y);
  }
 }
 // Alternate longer and shorter corner quoins, dressed lintels and open jamb surrounds.
 for(const {x,y,w,d,style,hero} of buildings){
  if(hero)continue;
  if(style==='old')for(const sx of [-1,1])for(const sy of [-1,1])for(let row=0;row<9;row++){
   const b=row*12+.35,h=11.3,wx=row%2?13:22,wy=row%2?22:13;
   const px=x+sx*w/2,py=y+sy*d/2;
   part(px-sx*(wx/2-1),py+sy*6.9,wx,2.1,h,b,'dressed');
   part(px+sx*6.9,py-sy*(wy/2-1),2.1,wy,h,b,'dressed');masonry.quoinStones+=2;
  }
  for(const side of [-1,1]){
   const yy=y+side*(d/2+7.8),doorX=x+side*w*.22,winX=x-side*w*.22;
   // These pieces are outside the original opening, not across it.
   for(const s of [-1,1])part(doorX+s*55,yy,6,3,98,0,'dressed');
   part(doorX,yy,116,4,8,96,'dressed');masonry.doorSurrounds++;
   for(const s of [-1,1])part(winX+s*37,yy,7,4,58,40,'dressed');
   part(winX,yy,82,7,4,40,'dressed');part(winX,yy,81,5,6,94,'dressed');masonry.windowSurrounds++;

  }
 }
 // Individual radial wedge blocks on both faces of each existing street arch.
 // Keep the original stepped collision shape and structural backing unchanged.
 for(const {x,y,w,h} of arches){
  const r=w/2,base=h-r,outer=r+15,count=w>180?17:13;
  for(const side of [-1,1]){
   const plane=y+side*17.5,project=face('x',side,plane),rev=reversed('x',side);
   for(const sx of [-1,1])courseFace('x',side,plane,x+sx*(r+18)-17.8,x+sx*(r+18)+17.8,0,base+11,x,x+y);
   for(let i=0;i<count;i++){
    const gap=.007,a=i*Math.PI/count+gap,b=(i+1)*Math.PI/count-gap;
    const point=(rad,t)=>[x+rad*Math.cos(t),base+rad*Math.sin(t)];
    // Split the curved wedge into three facets along the arc, rather than using a single chord.
    const angles=[a,a+(b-a)/3,a+2*(b-a)/3,b];
    // Concave annular wedges: use three convex sub-quads for the front, continuous radial seams.
    const color=new T.Color(palette[Math.floor(hash(x+i,y,side)*palette.length)]);
    for(let j=0;j<3;j++){
     const q=[point(r+.5,angles[j]),point(outer,angles[j]),point(outer,angles[j+1]),point(r+.5,angles[j+1])];
     polygon('ashlar',q.map(([u,v])=>project(u,v,1.4)),color,rev);
     for(const [rad,mul] of [[r+.5,.82],[outer,.92]]){
      const p=point(rad,angles[j]),n=point(rad,angles[j+1]);
      polygon('ashlar',[project(...p,.18),project(...n,.18),project(...n,1.4),project(...p,1.4)],color.clone().multiplyScalar(mul),rad===outer?rev:!rev);
     }
    }
    for(const theta of [a,b]){const p=point(r+.5,theta),q=point(outer,theta);polygon('ashlar',[project(...p,.18),project(...q,.18),project(...q,1.4),project(...p,1.4)],color.clone().multiplyScalar(.8),theta===a?!rev:rev);}
    masonry.archStones++;
   }
   // Slightly larger central keystone and a horizontal impost band above each jamb.
   const a=Math.PI/2-.045,b=Math.PI/2+.045,point=(rad,t)=>[x+rad*Math.cos(t),base+rad*Math.sin(t)];
   stone([point(r-.3,a),point(outer+2,a),point(outer+2,b),point(r-.3,b)],project,rev,77,2.1,.35);
   for(const sx of [-1,1])part(x+sx*(r+18),y+side*18.5,38,4,4,base-3,'dressed');
  }
 }
 for(const [key,b] of Object.entries(buffers)){
  if(!b.p.length)continue;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
  if(key==='ashlar')g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
  g.computeVertexNormals();
  if(key==='ashlar'){
   const pos=g.attributes.position,n=g.attributes.normal,uv=[];
   for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
    if(Math.abs(nx)>Math.abs(nz)&&Math.abs(nx)>Math.abs(ny))uv.push(-Math.sign(nx)*z,y);
    else if(Math.abs(ny)>Math.abs(nz))uv.push(x,-Math.sign(ny)*z);else uv.push(Math.sign(nz)*x,y);}
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   // Deterministic seamless limestone micro-normal texture; only subtle surface grain, no extra joints.
   const nsize=64,data=new Uint8Array(nsize*nsize*4);
   const height=(x,y)=>.30*Math.sin(x*Math.PI/8+y*Math.PI/16)+.18*Math.sin(y*Math.PI/4-x*Math.PI/8)+.13*Math.sin((x+y)*Math.PI/2);
   for(let y=0;y<nsize;y++)for(let x=0;x<nsize;x++){let nx=(height(x-1,y)-height(x+1,y))*.34,ny=(height(x,y-1)-height(x,y+1))*.34,zz=1,l=Math.hypot(nx,ny,zz),i=(y*nsize+x)*4;data[i]=Math.round((nx/l*.5+.5)*255);data[i+1]=Math.round((ny/l*.5+.5)*255);data[i+2]=Math.round((zz/l*.5+.5)*255);data[i+3]=255;}
   const tex=new T.DataTexture(data,nsize,nsize,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,4);tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
   M.ashlar.normalMap=tex;M.ashlar.normalScale.set(.17,.17);scene.userData.marketMicroNormal=tex;
  }
  g.computeBoundingSphere();const o=mesh(g,M[key],0,0,0);o.castShadow=false;o.name='Market masonry '+key;
  masonry.triangles+=b.p.length/9;masonry.batches++;
 }
 scene.userData.marketMasonry=masonry;
 scene.userData.marketGrainTargets=[M.ashlar,M.heroLimestone,M.dressed];
 // V83 — individual building identities, roof construction, commercial facades and roof terraces.
 const architecture={facades:0,shopfronts:0,windowAssemblies:0,shutters:0,canopies:0,pitchedRoofs:0,parapetCaps:0,pergolas:0,roofTerraces:0,outerFacades:0,outerBalconies:0,outerWindows:0,roofVentStacks:0,outerRoofPavilions:0};
 // Face-local coordinates: u along the frontage, v height, n positive outwards.
 function facadePart(axis,side,plane,u,b,w,h,depth,n,k){
  if(axis==='x')return part(u,plane+side*n,w,depth,h,b,k);
  return part(plane+side*n,u,depth,w,h,b,k);
 }
 function facadeWindow(axis,side,plane,u,b,w,h,shutter=null,outer=false){
  const F=(u,b,w,h,d,n,k)=>facadePart(axis,side,plane,u,b,w,h,d,n,k);
  F(u,b-2,w+8,h+5,1.2,1,'shadowRecess');
  F(u,b,w,h,2,2,'glass');
  for(const a of [-1,1])F(u+a*(w/2),b-1,2.3,h+2,2.5,3.4,'frame');
  F(u,b-1,w+2,2.2,3,3.4,'frame');F(u,b+h-1,w+2,2.2,3,3.4,'frame');
  F(u,b,1.8,h,2.4,3.5,'frame');F(u,b+h*.57,w,1.6,2.4,3.5,'frame');
  F(u,b-4,w+12,3.2,6,3,'dressed');
  F(u,b+h+1,w+8,4,4,2.5,'dressed');
  if(shutter){for(const a of [-1,1]){
   const center=u+a*(w/2+10);F(center,b,17,h,2.4,4.1,shutter);
   for(let v=b+5;v<b+h-3;v+=5)F(center,v,15,1.3,1,5.8,'frame');
   for(const edge of [-1,1])F(center+edge*8,b,1.7,h,1.4,5.5,shutter);
   architecture.shutters++;
  }}
  if(outer)architecture.outerWindows++;else architecture.windowAssemblies++;
 }
 // Sloping fabric roof, constructed as one small indexed mesh plus a striped front valance.
 function canopy(x,y,side,w,depth,b,cloth){
  const g=new T.BufferGeometry(),x0=(x-w/2)/40,x1=(x+w/2)/40,z0=-y/40,z1=-(y+side*depth)/40;
  g.setAttribute('position',new T.Float32BufferAttribute([x0,b/40,z0,x1,b/40,z0,x1,(b-10)/40,z1,x0,(b-10)/40,z1],3));
  g.setIndex(side===1?[0,1,2,0,2,3]:[0,2,1,0,3,2]);g.computeVertexNormals();g.computeBoundingSphere();
  // Double-sided so the underside is visible from street level.
  M[cloth].side=T.DoubleSide;mesh(g,M[cloth],0,0,0);
  for(let u=-w/2+5,i=0;u<w/2;u+=10,i++)part(x+u,y+side*depth,Math.min(10,w/2-u+5),2.2,7,b-17,i%2?'canvasCream':cloth);
  part(x,y+side*depth,w+2,2,2,b-11,'metal');part(x,y,w+2,3,2,b,'metal');
  for(const a of [-1,1])part(x+a*(w/2-3),y+side*depth*.5,2,depth,2,b-11,'metal');
  architecture.canopies++;
 }
 // Roofs use correct planar slopes and gable infill, with overhang and rainwater goods.
 function pitchedRoof(x,y,w,d,b,rise){
  const span=w/2+9,halfD=d/2+11,angle=Math.atan2(rise,span),length=Math.hypot(span,rise);
  for(const a of [-1,1]){
   const o=mesh(new T.BoxGeometry(length/40,.17,2*halfD/40),M.roof,(x+a*span/2)/40,(b+rise/2)/40,-y/40);o.rotation.z=-a*angle;
   const bar=mesh(new T.BoxGeometry(length/40,.11,.13),M.roofEdge,(x+a*span/2)/40,(b+rise/2)/40,-(y+halfD)/40);bar.rotation.z=-a*angle;
   const back=mesh(new T.BoxGeometry(length/40,.11,.13),M.roofEdge,(x+a*span/2)/40,(b+rise/2)/40,-(y-halfD)/40);back.rotation.z=-a*angle;
   part(x+a*span,y,7,2*halfD,5,b-4,'soffit');
   part(x+a*(span+2),y,4,2*halfD,3,b-6,'metal');
  }
  part(x,y,9,2*halfD+3,7,b+rise-1,'roofEdge');
  const p=[],idx=[];for(const a of [-1,1]){const base=p.length/3,zz=-(y+a*(d/2-.3))/40;p.push((x-w/2)/40,b/40,zz,(x+w/2)/40,b/40,zz,x/40,(b+rise*(w/2)/span)/40,zz);idx.push(...(a===-1?[base,base+1,base+2]:[base,base+2,base+1]));}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,M.cream,0,0,0);
  part(x+w/2+7,y+d/2-10,3,3,b-4,0,'metal');
  part(x-w*.22,y-d*.19,18,16,36,b+rise*.48,'cream');part(x-w*.22,y-d*.19,23,21,4,b+rise*.48+36,'roofEdge');
  architecture.pitchedRoofs++;architecture.roofVentStacks++;
 }
 // V92: architectural typologies, not a single repeated facade template.
 const districtStats={buildings:[],frontOpenings:0,windows:0,canopies:0,roofTerraces:2,tiledRoofs:0,openCourts:0,serviceBays:0,roofTileInstances:0};
 const districtPalettes={
  arcade:{trim:'dressed',cloth:'canvasCream',shutter:null},
  cafe:{trim:'heroLimestone',cloth:'canvasGreen',shutter:'shutterGreen'},
  market:{trim:'dressed',cloth:'canvasRed',shutter:null},
  court:{trim:'heroLimestone',cloth:'canvasCream',shutter:'shutterBlue'},
  guest:{trim:'dressed',cloth:'canvasCream',shutter:'shutterGreen'},
  workshop:{trim:'sand',cloth:'canvasBlue',shutter:null}
 };
 const tileMatrices=[],tileColors=[];
 // Curved clay barrel tiles sit on actual pitched slopes, with variation, not repeated flat roof paint.
 const tileGeo=new T.CylinderGeometry(.105,.105,.37,8,1,true,0,Math.PI);
 tileGeo.rotateX(Math.PI/2);tileGeo.rotateY(Math.PI/2);tileGeo.translate(0,.03,0);
 function tiledRoof(q,rise){
  pitchedRoof(q.x,q.y,q.w,q.d,120,rise);districtStats.tiledRoofs++;
  const span=q.w/2+9,angle=Math.atan2(rise,span);
  for(const side of [-1,1])for(let u=5;u<span-1;u+=13)for(let v=-q.d/2-6;v<q.d/2+8;v+=9){
   const p=new T.Vector3((q.x+side*u)/40,(120+rise*(1-u/span))/40+.105,-(q.y+v)/40);
   const rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-side*angle),matrix=new T.Matrix4().compose(p,rot,new T.Vector3(1,1,1));
   tileMatrices.push(matrix);tileColors.push(new T.Color([0xa76043,0xb46e4e,0xc17e5b,0x9d583e][Math.abs(Math.floor(u*17+v*13))%4]));
  }
 }
 function sideDoor(q,side,u,width,trim){
  const plane=q.x+side*(q.w/2+6);
  for(const a of [-1,1])facadePart('y',side,plane,u+a*(width/2+4),0,8,96,5,2,trim);
  facadePart('y',side,plane,u,96,width+17,6,7,3,trim);
 }
 function sideCanopy(q,u,w,cloth){
  const side=q.side,x0=(q.x+side*(q.w/2+8))/40,x1=x0+side*.65,z0=-(u-w/2)/40,z1=-(u+w/2)/40;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x0,114/40,z0,x1,104/40,z0,x1,104/40,z1,x0,114/40,z1],3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();M[cloth].side=T.DoubleSide;mesh(g,M[cloth],0,0,0);
  part(x1*40,u,3,w,6,98,cloth);districtStats.canopies++;
 }
 for(const q of buildings){
  if(q.hero)continue;
  const {name,x,y,w,d,style,roof,design,side}=q,type=design.type,p=districtPalettes[type],plane=x+side*(w/2+6);
  architecture.facades++;
  // Real openings match their structural collision; trim never crosses the walkable entrance.
  for(const [offset,width,sill,top] of design.front){
   const u=y+offset;
   if(sill===0){
    sideDoor(q,side,u,width,p.trim);districtStats.frontOpenings++;
    if(type==='cafe'||type==='market')sideCanopy(q,u,width+14,p.cloth);
    if(type==='workshop'){
     // Raised ribbed roller shutter above the opening, with guide rails and utility header.
     facadePart('y',side,plane,u,98,width+8,13,7,3,'steel');
     for(let h=99;h<111;h+=3)facadePart('y',side,plane,u,h,width+6,1,1,7,'frame');
     for(const a of [-1,1])facadePart('y',side,plane,u+a*(width/2+2),0,3,97,3,4,'metal');
     districtStats.serviceBays++;
    }
   }else{
    facadeWindow('y',side,plane,u,sill+2,width-4,top-sill-4,p.shutter);
    districtStats.windows++;
    if(type==='cafe')sideCanopy(q,u,width+14,p.cloth);
    if(type==='guest'||type==='court')facadePart('y',side,plane,u,sill-10,width+10,8,12,8,'planter');
   }
  }
  sideDoor(q,-side,y,104,p.trim);
  for(const a of [-1,1]){
   const yy=y+a*(d/2+6),doorX=x+a*w*.22,winX=x-a*w*.22;
   for(const e of [-1,1])facadePart('x',a,yy,doorX+e*55,0,6,96,4,2,p.trim);
   facadePart('x',a,yy,doorX,96,116,6,6,3,p.trim);
   facadeWindow('x',a,yy,winX,46,62,46,p.shutter);
   facadePart('x',a,yy,x,108,w+10,6,7,3,p.trim);
  }
  facadePart('y',side,plane,y,109,d+12,7,8,3,p.trim);
  if(type==='arcade'||type==='market'){
   // An arcade reading as a sequence of thick stone piers, with open doors on either side of the stair.
   for(const u of [y-d/2+14,y-50,y+50,y+d/2-14]){
    facadePart('y',side,plane,u,0,10,108,8,4,p.trim);
    facadePart('y',side,plane,u,98,17,8,12,6,p.trim);
   }
   const py=y+(type==='arcade'?d*.21:-d*.21),pw=w*.58,pd=d*.30,top=211;
   for(const a of [-1,1])for(const b of [-1,1]){
    part(x+a*pw/2,py+b*pd/2,8,8,top-120,120,'heroTimber');part(x+a*pw/2,py+b*pd/2,12,12,5,120,p.trim);
   }
   for(const a of [-1,1])part(x,py+a*pd/2,pw+16,8,8,top,'heroTimber');
   for(let u=-pw/2;u<=pw/2;u+=17)part(x+u,py,5,pd+16,5,top+8,'heroTimber');
   if(type==='market')part(x,py,pw,pd,.8,top+14,'canvasRed');
   part(x,y,w-18,d-18,.12,120.06,'pavers');
   for(const a of [-1,1])part(x,y+a*(d/2+2),w+13,10,4,154,p.trim);
   part(x+side*(w/2+2),y,10,d,4,154,p.trim);
   const ly=name==='South arcade'?-800:440;
   for(const [a,b] of [[y-d/2,ly-50],[ly+50,y+d/2]])part(x-side*(w/2+2),(a+b)/2,10,b-a,4,154,p.trim);
  }else if(type==='cafe'||type==='guest'){
   tiledRoof(q,type==='guest'?56:36);
   // Café chimney/vent and guesthouse domestic rainwater features differ in size and position.
   if(type==='cafe'){part(x-w*.24,y+d*.22,22,23,36,146,'dressed');part(x-w*.24,y+d*.22,30,30,5,182,'roofEdge');}
  }else if(type==='court'){
   districtStats.openCourts++;
   for(const a of [-1,1]){
    part(x+a*(w/2-32),y,64,d+12,4,120,'roof');part(x,y+a*(d/2-32),w-128,64,4,120,'roof');
    part(x+a*(w/2+1),y,8,d+12,14,124,'dressed');part(x,y+a*(d/2+1),w,8,14,124,'dressed');
    part(x+a*(w/2-64),y,5,d-128,9,124,'dressed');part(x,y+a*(d/2-64),w-128,5,9,124,'dressed');
   }
  }else if(type==='workshop'){
   for(const a of [-1,1]){part(x+a*(w/2+1),y,7,d+4,12,120,'sand');part(x,y+a*(d/2+1),w+5,7,12,120,'sand');}
   for(const a of [-1,1]){
    part(x+a*75,y+65,44,32,24,120,'steel');part(x+a*75,y+65,48,36,3,144,'dark');
    for(let n=-16;n<=16;n+=5)part(x+a*75+n,y+48,2,2,18,122,'frame');
   }
   part(x-side*(w/2-24),y-95,18,18,42,120,'metal');
  }
  districtStats.buildings.push({name,type,roof:design.roofType,frontOpenings:design.front.length});
 }
 if(tileMatrices.length){const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.88,side:T.DoubleSide}),o=new T.InstancedMesh(tileGeo,m,tileMatrices.length);tileMatrices.forEach((v,i)=>{o.setMatrixAt(i,v);o.setColorAt(i,tileColors[i]);});o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;o.computeBoundingSphere();o.castShadow=true;o.receiveShadow=true;o.name='District clay roof tiles';scene.add(o);districtStats.roofTileInstances=tileMatrices.length;}
 scene.userData.marketDistrictDesign=districtStats;
 // V91 — purpose-designed hero restaurant. True arched openings, stone surrounds, glazed window recesses and an open rooftop pavilion.
 const heroStats={archedBays:0,glazedBays:0,terraceTables:0,pavilionColumns:0,awnings:0,railSlots:0,pendants:0};
 const restaurantHero=buildings.find(b=>b.hero),hx=restaurantHero.x,hy=restaurantHero.y,west=hx-restaurantHero.w/2;
 // West-facing parametric stone arch with separate radial voussoirs; rectangular door clearance remains at the base.
 function westArch(u,r,spring,sill,glazed){
  const plane=west-6.5,outer=r+9,steps=15;
  const P=(a,z,depth)=>[ (plane-depth)/40,z/40,-(u+a)/40 ];
  const positions=[],colors=[],palette=[0xe0cba9,0xd1ba97,0xe6d1b3,0xc8b08d];
  function tri(a,b,c,col){positions.push(...a,...b,...c);for(let i=0;i<3;i++)colors.push(col.r,col.g,col.b);}
  for(let i=0;i<steps;i++){
   const a=i*Math.PI/steps+.009,b=(i+1)*Math.PI/steps-.009,col=new T.Color(palette[i%palette.length]);
   const pt=(r,t,d)=>P(r*Math.cos(t),spring+r*Math.sin(t),d);
   const q=[pt(r,a,3),pt(outer,a,3),pt(outer,b,3),pt(r,b,3)];
   tri(q[0],q[2],q[1],col);tri(q[0],q[3],q[2],col);
   // Inner reveal and outer return give the arch physical depth.
   for(const rad of [r,outer]){const p0=pt(rad,a,0),p1=pt(rad,b,0),p2=pt(rad,b,3),p3=pt(rad,a,3);tri(p0,p1,p2,col);tri(p0,p2,p3,col);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();g.computeBoundingSphere();mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide}),0,0,0);
  for(const a of [-1,1]){
   part(west-8,u+a*(r+4.5),5,9,spring-sill,sill,'heroLimestone');
   part(west-9,u+a*(r+4.5),7,13,4,spring-3,'heroLimestone');
   part(west-8,u+a*(r+4.5),7,13,5,sill,'heroLimestone');
  }
  if(glazed){
   // Shaped glass follows the arch and sits behind the stone surround rather than on a blank wall.
   const p=[...P(0,sill,-5),...P(-r+2,sill,-5),...P(-r+2,spring,-5)];
   for(let i=0;i<=20;i++){const a=Math.PI-i*Math.PI/20;p.push(...P((r-2)*Math.cos(a),spring+(r-2)*Math.sin(a),-5));}
   p.push(...P(r-2,sill,-5));const idx=[];for(let i=1;i<p.length/3-1;i++)idx.push(0,i,i+1);
   const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.setIndex(idx);gg.computeVertexNormals();M.heroGlass.side=T.DoubleSide;mesh(gg,M.heroGlass,0,0,0);
   for(const a of [-1,1])part(west-4,u+a*(r-2),2,2,spring-sill,sill,'frame');
   part(west-4,u,2,2,spring+r-sill-3,sill,'frame');part(west-4,u,2,2*r-3,2,spring,'frame');part(west-10,u,9,2*r+14,4,sill-4,'heroLimestone');
   heroStats.glazedBays++;
  }
  heroStats.archedBays++;
 }
 westArch(hy-130,35,65,24,true);westArch(hy,53,55,0,false);westArch(hy+130,35,65,24,true);
 // Horizontal stone belt, framed side entrances and a deep burgundy canopy on the non-stair bay.
 part(west-6,hy,8,432,7,110,'heroLimestone');part(west-8,hy,11,432,5,117,'heroLimestone');
 for(const side of [-1,1]){
  const plane=hy+side*216,doorX=hx+side*92.4,winX=hx-side*92.4;
  facadeWindow('x',side,plane,winX,46,82,46,'shutterGreen');
  for(const a of [-1,1])facadePart('x',side,plane,doorX+a*54,0,7,96,5,3,'heroLimestone');
  facadePart('x',side,plane,doorX,96,120,8,6,3,'heroLimestone');
  canopy(doorX,plane+side*3,side,126,25,117,'heroFabric');heroStats.awnings++;
 }
 // A sloped canopy across the central entrance, with warm underside and a scalloped valance.
 {
  const x0=(west-8)/40,x1=(west-38)/40,z0=-(hy-62)/40,z1=-(hy+62)/40;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x0,115/40,z0,x1,105/40,z0,x1,105/40,z1,x0,115/40,z1],3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();mesh(g,M.heroFabric,0,0,0);
  part(west-38,hy,3,124,5,100,'heroFabric');heroStats.awnings++;
 }
 // Roof dining pavilion occupies the back half, leaving the landing and front overlook open.
 const px=746,py=535,pw=260,pd=180,top=222;
 for(const a of [-1,1])for(const b of [-1,1]){
  const xx=px+a*pw/2,yy=py+b*pd/2;
  part(xx,yy,12,12,99,120,'heroTimber');part(xx,yy,17,17,6,120,'heroLimestone');part(xx,yy,16,16,5,215,'heroTimber');heroStats.pavilionColumns++;
 }
 for(const a of [-1,1]){
  part(px,py+a*pd/2,pw+24,13,13,219,'heroTimber');part(px+a*pw/2,py,13,pd+24,13,219,'heroTimber');
 }
 for(let u=-pw/2;u<=pw/2;u+=19)part(px+u,py,7,pd+22,7,232,'heroTimber');
 for(let v=-pd/2+12;v<pd/2;v+=27)part(px,py+v,pw+16,5,4,239,'heroTimber');
 // Fabric panels shade the rear dining section; the front remains an open terrace.
 for(const a of [-1,1])part(px+a*60,py+40,114,78,1,240,'canvasCream');
 part(hx,hy,restaurantHero.w-18,restaurantHero.d-18,.12,120.06,'pavers');
 for(const xx of [px-72,px,px+72])for(const yy of [py-45,py+45]){
  part(xx,yy,1.5,1.5,18,201,'metal');
  mesh(new T.SphereGeometry(.085,10,8),M.heroLight,xx/40,199/40,-yy/40);heroStats.pendants++;
 }
 // Low stone plinths with decorative dark metal rails read as a real terrace, not a blank box.
 for(let u=-4;u<=4;u++){
  slot('terrace-rail.gltf',hx+u*40,hy-208,129,0);slot('terrace-rail.gltf',hx+u*40,hy+208,129,0);heroStats.railSlots+=2;
  if(Math.abs(hy+u*40-360)>=70){slot('terrace-rail.gltf',hx+212,hy+u*40,129,Math.PI/2);heroStats.railSlots++;}
 }
 for(const yy of [250,290,330,370,410,450,490,530,570,610,630]){slot('terrace-rail.gltf',west-2,yy,129,Math.PI/2);heroStats.railSlots++;}
 scene.userData.marketHero=heroStats;
 // V96: purposeful entrances with open door leaves, reveals, thresholds and hardware.
 const entranceStats={openings:entrances.length,doors:0,leaves:0,rollerBays:0,thresholds:0,urbanBackground:0,perimeterBays:0};
 M.doorOak=mat(0x775438,{roughness:.76});M.doorGreen=mat(0x425b4b,{roughness:.78});M.doorBlue=mat(0x4c626c,{roughness:.78});M.doorMetal=mat(0x555954,{metalness:.35,roughness:.63});M.doorInset=mat(0x3e3025,{roughness:.85});
 for(const e of entrances){
  const q=buildings.find(b=>b.name===e.building);if(!q)continue;
  const plane=e.axis==='x'?e.y:e.x,center=e.axis==='x'?q.y:q.x,side=plane<center?-1:1;
  const F=(u,b,w,h,depth,n,k)=>facadePart(e.axis,side,plane,u,b,w,h,depth,n,k);
  const w=e.w,u=e.u,h=e.arched?55:Math.min(94,e.h),type=q.design?.type||'restaurant';
  // Thin flush threshold and frame; no crossbar across the arched main opening.
  F(u,0,w-1,.12,15,0,'heroLimestone');entranceStats.thresholds++;
  for(const a of [-1,1]){F(u+a*(w/2+1.2),0,3,h,13,0,'doorOak');F(u+a*(w/2+2),0,3,h,3,7,'dressed');}
  if(!e.arched)F(u,h-1,w+5,3,13,0,'doorOak');
  if(type==='workshop'&&w>120){entranceStats.rollerBays++;continue;}
  // Open leaves park flat to either side of the doorway. Their visible geometry never overlaps the opening.
  const leafW=Math.min(w*.45,44),leafH=h-3,wood=type==='guest'||type==='cafe'?'doorGreen':type==='court'?'doorBlue':type==='workshop'?'doorMetal':'doorOak';
  for(const a of [-1,1]){
   const c=u+a*(w/2+leafW/2+2);
   F(c,2,leafW,leafH,2.4,9,wood);
   for(const v of [-1,1])F(c+v*(leafW/2-2),3,3,leafH-2,1.1,10.6,wood);
   for(const z of [6,leafH*.43,leafH-5])F(c,z,leafW-4,3,1.2,10.7,wood);
   if(type==='cafe'||type==='restaurant'||type==='market'){
    F(c,leafH*.46,leafW-8,leafH*.44,1.1,10.8,'heroGlass');
    F(c,leafH*.46,1.4,leafH*.44,1,11.7,'frame');
   }else for(const z of [12,leafH*.56])F(c,z,leafW-10,leafH*.30,1,10.8,'doorInset');
   for(const z of [15,leafH-12])F(u+a*(w/2+3),z,1.8,5,2,11.8,'heroBrass');
   F(c+a*(leafW/2-6),leafH*.47,2.6,2.6,2.2,12,'heroBrass');
   entranceStats.leaves++;
  }
  entranceStats.doors++;
 }
 scene.userData.marketEntrances=entranceStats;
 // V90.1 — give the buildings addresses, functions and intentional circulation.
 const buildingIdentity={'South arcade':['SOUTH ARCADE','SHADED MARKET WALK'],'Corner cafe':['CEDAR CAFE','COFFEE & BAKERY'],'Market hall':['SOUK EL JABAL','FRESH MARKET'],'North courtyard':['COURTYARD HOUSE','GUEST COURT'],'Restaurant arcade':['BEIT EL JABAL','RESTAURANT / ROOF TERRACE'],'Guest house':['DAR EL JABAL','GUEST HOUSE'],'North workshops':['ATELIER 07','REPAIR / SERVICE']};
 const identityStats={buildings:7,signs:0,stairFlights:stairsList.length,modelSlots:0};
 // Signs are real readable graphics; only browser builds need a canvas.
 function sign(title,sub,x,y,b,rotation=0,w=2.35,h=.46){
  let m=new T.MeshStandardMaterial({color:0x35463c,roughness:.75});
  if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=768;c.height=160;const ctx=c.getContext('2d');ctx.fillStyle='#30443b';ctx.fillRect(0,0,768,160);ctx.strokeStyle='#cbb58e';ctx.lineWidth=5;ctx.strokeRect(8,8,752,144);ctx.fillStyle='#f5e9d1';ctx.textAlign='center';ctx.font='bold 55px Georgia';ctx.fillText(title,384,70,725);ctx.font='22px Arial';ctx.fillText(sub,384,113,725);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;m.map=tx;m.color.setHex(0xffffff);}
  const o=mesh(new T.PlaneGeometry(w,h),m,x/40,b/40,-y/40);o.rotation.y=rotation;o.castShadow=false;identityStats.signs++;
 }
 for(const q of buildings){
  const [title,sub]=buildingIdentity[q.name],side=q.x<0?1:-1;
  if(q.hero)continue;
  // street-facing facade and separate side entrance identification
  sign(title,sub,q.x+side*(q.w/2+11),q.y,q.roof?141:106,side*Math.PI/2,2.65,.46);
  sign(title,sub,q.x-q.w*.22,q.y-q.d/2-10,105,0);
 }
 for(const p of partitions)for(const d of p.doors){
  sign(p.rooms[1].toUpperCase(),'INTERIOR',d.x,p.y-7,104,0,1.75,.28);
  sign(p.rooms[0].toUpperCase(),'INTERIOR',d.x,p.y+7,104,Math.PI,1.75,.28);
 }
 const hero=buildings.find(q=>q.name==='Restaurant arcade');
 for(const q of buildings.filter(b=>b.roof&&!b.hero)){
  sign(q.name==='Market hall'?'MARKET TERRACE':'SOUTH ARCADE','UPPER WALK / TERRACE',q.x+q.side*(q.w/2+10),q.y+58,145,q.side*Math.PI/2,2.25,.43);
  // Physical stair aperture remains open; roof furnishings remain inside their existing collision envelopes.
  for(const a of [-1,1])slot('wall-lantern.gltf',q.x+q.side*(q.w/2+12),q.y+a*70,76,q.side*Math.PI/2);
 }
 // Existing 3m roof is the actual restaurant terrace; the stair now runs beside the main door.
 // Dress each step with a contrasting nosing, and add sloped metal handrails on both sides.
 M.stepEdge=mat(0xdac7a8,{roughness:.92});M.stairIron=mat(0x39423f,{metalness:.62,roughness:.48});
 function rod(a,b,r,material){
  const A=new T.Vector3(a[0]/40,a[2]/40,-a[1]/40),B=new T.Vector3(b[0]/40,b[2]/40,-b[1]/40),delta=B.clone().sub(A),mid=A.clone().add(B).multiplyScalar(.5);
  const o=mesh(new T.CylinderGeometry(r/40,r/40,delta.length(),8),material,mid.x,mid.y,mid.z);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return o;
 }
 // V94: rear-wall steel ladders with wall brackets, rungs and raised grab rails.
 const ladderStats={count:rearLadders.length,rungs:0,frontStairs:0};
 for(const l of rearLadders){
  const xx=l.wall+l.side*20;
  for(const a of [-1,1]){
   const yy=l.y+a*17;
   rod([xx,yy,3],[xx,yy,153],1.7,M.stairIron);
   for(const z of [15,65,115])rod([l.wall+l.side*6,yy,z],[xx,yy,z],1.3,M.stairIron);
   rod([xx,yy,153],[l.wall-l.side*5,yy,153],1.7,M.stairIron);
  }
  for(let z=8;z<=120;z+=10){rod([xx,l.y-17,z],[xx,l.y+17,z],1.25,M.stairIron);ladderStats.rungs++;}
  sign('ROOF ACCESS','SERVICE LADDER',l.wall+l.side*9,l.y+42,83,l.side*Math.PI/2,1.15,.30);
 }
 scene.userData.marketLadders=ladderStats;
 sign('BEIT EL JABAL','RESTAURANT & TERRACE',hero.x-hero.w/2-10,hero.y,126,-Math.PI/2,3.05,.42);
 for(const side of [-1,1])slot('wall-lantern.gltf',hero.x-hero.w/2-13,hero.y+side*76,71,-Math.PI/2);
 // Reuse the existing terrace table collision footprint, replacing its primitive visual.
 for(const {kind,q} of furnishings)if((kind==='roofTable'&&q.b===120)||kind==='outdoorTable'){
  slot('terrace-bistro.gltf',q.x,q.y,q.b,0,[Math.min(.96,q.w/48),Math.min(1,q.h/32),Math.min(.96,q.d/34)]);Object.assign(modelSlots.at(-1),{external:'outdoor_table_chair_set_01',fit:[q.w/40,q.h/40,q.d/40]});q.heroAsset=true;if(kind==='roofTable'&&Math.abs(q.x-hero.x)<hero.w/2&&Math.abs(q.y-hero.y)<hero.d/2)heroStats.terraceTables++;
 }
 identityStats.modelSlots=modelSlots.length;scene.userData.marketIdentity=identityStats;scene.userData.marketModelSlots=modelSlots;
 // V84: procedural vehicle and furniture kits, with batched repeated cylinders.
 const objects={trucks:0,wheels:0,interiors:buildings.length,furniture:furnishings.length,publicBenches:0,bins:0,roofFurniture:0,produceItems:0,crateDetails:0,lamps:0};
 const rounds=new Map();
 function round(k,x,y,z,r,h,axis='y',segments=16){
  const id=k+':'+segments;if(!rounds.has(id))rounds.set(id,{g:new T.CylinderGeometry(1,1,1,segments),m:M[k],items:[]});
  const rot=new T.Quaternion();if(axis==='x')rot.setFromAxisAngle(new T.Vector3(0,0,1),Math.PI/2);
  const matrix=new T.Matrix4();matrix.compose(new T.Vector3(x/40,z/40,-y/40),rot,new T.Vector3(r/40,h/40,r/40));rounds.get(id).items.push(matrix);
 }
 // V94 custom vehicle bodywork: rounded panels, separately modeled cab, service hatch, glazing and branded paint.
 const vehicleStats={trucks:0,curvedPanels:0,serviceHatches:0,brands:[]};
 const brands={red:['JABAL GRILL','CHARCOAL KITCHEN',0xa53a29],yellow:['LEMON & ZAATAR','FRESH MANAKISH',0xe1ad36],teal:['CEDAR COFFEE','ESPRESSO / BAKERY',0x347e79]};
 const vehicleTrim=mat(0xd1d3cc,{metalness:.68,roughness:.28}),vehicleGlass=mat(0x263c43,{metalness:.35,roughness:.17}),vehicleRubber=mat(0x202322,{roughness:.94}),vehicleInner=mat(0x292a27,{roughness:.9});
 function roundedShape(w,h,r){
  const x=-w/2,y=-h/2,q=new T.Shape();q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);return q;
 }
 function panel(w,h,d,r,material,x,y,z,rotation=0){
  const g=new T.ExtrudeGeometry(roundedShape(w,h,r),{depth:d,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:2,steps:1,curveSegments:5});g.translate(0,0,-d/2);
  const o=mesh(g,material,x,y,z);o.rotation.y=rotation;vehicleStats.curvedPanels++;return o;
 }
 for(const {q,color} of trucks){
  const [title,sub,hex]=brands[color],paint=mat(hex,{metalness:.25,roughness:.37}),cream=mat(0xf0dfbb,{metalness:.1,roughness:.54}),x=q.x/40,z=-q.y/40;
  const P=(w,h,d,r,m,xx,yy,zz,rot=0)=>panel(w,h,d,r,m,x+xx,yy,z+zz,rot);
  const B=(w,h,d,m,xx,yy,zz)=>mesh(new T.BoxGeometry(w,h,d),m,x+xx,yy,z+zz);
  // Chassis, curved kitchen roof, rounded rear panel and continuous lower body.
  P(2.13,.30,4.96,.12,vehicleInner,0,.43,0);
  P(2.18,.18,3.22,.075,cream,0,2.11,.88);
  P(2.15,1.50,.12,.14,paint,0,1.33,2.44);
  P(3.16,1.50,.12,.14,paint,-1.07,1.33,.88,Math.PI/2);
  P(3.18,.46,.12,.09,paint,1.07,.81,.88,Math.PI/2);
  P(3.18,.20,.12,.07,paint,1.07,1.97,.88,Math.PI/2);
  for(const zz of [-.46,2.16])P(.45,.91,.12,.06,paint,1.07,1.49,zz,Math.PI/2);
  P(2.17,1.25,.12,.09,paint,0,1.31,-.69);
  // Service window is an actual recessed cavity; frame, countertop and stainless fittings.
  P(2.14,.87,.08,.07,vehicleInner,.81,1.47,.88,Math.PI/2);
  for(const yy of [1.04,1.91])P(2.17,.055,.10,.02,vehicleTrim,1.12,yy,.88,Math.PI/2);
  for(const zz of [-.19,1.95])P(.05,.90,.10,.02,vehicleTrim,1.12,1.47,zz,Math.PI/2);
  P(2.12,.075,.35,.025,vehicleTrim,1.06,1.04,.88,Math.PI/2);
  for(const zz of [.33,1.0,1.66])P(.43,.31,.20,.035,vehicleTrim,.79,1.23,zz,Math.PI/2);
  const awning=P(2.19,.08,.39,.035,cream,1.06,1.94,.88,Math.PI/2);awning.rotation.z=-.16;
  // Cab: sculpted side profile swept across vehicle width, with a sloping hood and windscreen.
  const profile=new T.Shape();profile.moveTo(-2.45,.58);profile.quadraticCurveTo(-2.58,.65,-2.50,.92);profile.lineTo(-2.35,1.13);profile.lineTo(-1.95,1.25);profile.lineTo(-1.55,1.95);profile.quadraticCurveTo(-1.43,2.09,-1.19,2.09);profile.lineTo(-.66,2.09);profile.lineTo(-.66,.58);profile.closePath();
  const cab=new T.ExtrudeGeometry(profile,{depth:1.96,bevelEnabled:true,bevelSize:.065,bevelThickness:.065,bevelSegments:3,curveSegments:8});cab.translate(0,0,-.98);cab.rotateY(-Math.PI/2);mesh(cab,paint,x,0,z);
  // Sloped windshield, two side windows and rubber surrounds.
  const wind=P(1.74,.68,.065,.08,vehicleGlass,0,1.62,-1.76);wind.rotation.x=-.49;
  B(.035,.68,.04,vehicleTrim,0,1.62,-1.8);
  for(const a of [-1,1]){
   P(.74,.48,.065,.08,vehicleGlass,a*1.05,1.69,-1.22,Math.PI/2);
   P(.60,.055,.06,.018,vehicleTrim,a*1.09,1.15,-1.25,Math.PI/2);
   P(.10,.28,.16,.03,vehicleInner,a*1.12,1.55,-1.86);
   P(.29,.19,.08,.05,M.headlamp,a*.73,.92,-2.52);
   P(.18,.20,.07,.04,M.tailLamp,a*.79,.81,2.52);
   for(const zz of [-1.70,1.56]){
    const wheel=mesh(new T.CylinderGeometry(.34,.34,.25,28),vehicleRubber,x+a*.99,.34,z+zz);wheel.rotation.z=Math.PI/2;
    const hub=mesh(new T.CylinderGeometry(.195,.195,.035,20),vehicleTrim,x+a*1.13,.34,z+zz);hub.rotation.z=Math.PI/2;
    const cap=mesh(new T.CylinderGeometry(.087,.087,.044,16),M.tireHub,x+a*1.154,.34,z+zz);cap.rotation.z=Math.PI/2;
    for(let k=0;k<5;k++){const an=k*Math.PI*2/5;mesh(new T.SphereGeometry(.017,6,4),vehicleInner,x+a*1.152,.34+Math.sin(an)*.13,z+zz+Math.cos(an)*.13);}
    objects.wheels++;
   }
   // Continuous two-tone pinstripe and lower protective molding.
   P(3.05,.075,.035,.025,cream,a*1.145,.95,.89,Math.PI/2);
  }
  P(1.91,.14,.16,.06,vehicleTrim,0,.56,-2.49);P(1.91,.13,.16,.06,vehicleTrim,0,.55,2.49);
  P(.84,.24,.08,.05,vehicleInner,0,.94,-2.50);
  for(let i=-3;i<=3;i++)B(.016,.18,.025,vehicleTrim,i*.105,.94,-2.555);
  // Low rooftop vent, rear service-door panel and individually readable livery.
  P(.58,.10,.65,.05,vehicleTrim,-.34,2.18,1.35);
  P(.74,1.03,.055,.05,cream,-.40,1.23,2.52);
  sign(title,sub,q.x-46,q.y-24,57,-Math.PI/2,2.62,.61);
  sign(title,sub,q.x+46,q.y-32,79,Math.PI/2,2.22,.28);
  vehicleStats.trucks++;vehicleStats.serviceHatches++;vehicleStats.brands.push(title);objects.trucks++;
 }
 scene.userData.marketVehicles=vehicleStats;
 for(const {kind,q} of furnishings){
  const {x,y,w,d,h,b}=q,P=(u,v,ww,dd,hh,z,k)=>part(x+u,y+v,ww,dd,hh,b+z,k);
  if(kind==='bench'||kind==='roofBench'||kind==='concreteBench'){
   for(const side of [-1,1])P(side*w*.31,0,11,d-3,h-4,0,'concrete');
   P(0,0,w,d,4,h-4,'concrete');if(kind==='concreteBench')objects.publicBenches++;
  }else if(kind==='bin'){
   P(0,0,w-2,d-2,h-3,0,'metal');P(0,0,w,d,3,h-3,'concrete');P(0,-d/2,w*.7,1,6,h-10,'frame');objects.bins++;
  }else if(kind==='bollard'){
   round('metal',x,y,b+14,4.8,28,'y',16);round('dressed',x,y,b+2,6,4,'y',16);round('chrome',x,y,b+25,5,2,'y',16);round('metal',x,y,b+29,5.5,2,'y',16);
  }else if(kind==='table'||kind==='roofTable'||kind==='outdoorTable'){
   if(q.heroAsset){const fallback=mesh(new T.BoxGeometry(w/40,3/40,d/40),M.wood,x/40,(b+h-2.5)/40,-y/40);const support=mesh(new T.BoxGeometry(.10,(h-4)/40,.10),M.wood,x/40,(b+(h-4)/2)/40,-y/40);const target=modelSlots.find(v=>v.file==='terrace-bistro.gltf'&&v.position[0]===x/40&&v.position[2]===-y/40);target.fallback=[fallback,support];if(kind==='roofTable')objects.roofFurniture++;continue;}
   for(const sx of [-1,1])for(const sy of [-1,1])P(sx*(w/2-5),sy*(d/2-5),4,4,h-4,0,'wood');
   P(0,0,w,d,3,h-4,'wood');P(0,0,12,8,.5,h-1,'paper');
  }else if(kind==='sofa'){
   P(0,0,w-2,d-2,12,0,'wood');P(0,0,w-6,d-5,8,12,'upholstery');P(0,-d/2+4,w,8,h-20,20,'upholstery');
   for(const side of [-1,1]){P(side*(w/2-4),0,8,d-4,11,16,'upholstery');P(side*w*.22,0,w*.42,d-13,3,20,'cushion');}
  }else if(['counter','workbench','produce'].includes(kind)){
   const top=kind==='counter'?34:kind==='workbench'?36:40;
   P(0,0,w-4,d-4,top-4,0,kind==='workbench'?'metal':'wood');P(0,0,w,d,4,top-4,'counterTop');
   for(const side of [-1,1])P(side*w*.22,d/2-1,w*.38,2,top-11,3,'dressed');
   if(kind==='counter'){P(-w*.24,0,18,14,9,top,'steel');P(-w*.24,0,13,4,6,top+9,'screen');P(w*.25,0,17,14,12,top,'steel');}
   if(kind==='workbench')for(let j=-1;j<=1;j++)P(j*15,0,10,7,5,top,'steel');
   if(kind==='produce')for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){round(['produceGreen','produceOrange','produceRed'][(i+4)%3],x+i*15,y+j*9,b+top+2,3.8,4,'y',8);objects.produceItems++;}
  }else{
   const material=kind==='toolRack'?'metal':'wood';
   for(const side of [-1,1])P(side*(w/2-2),0,4,d,h,0,material);P(0,-d/2+1,w,2,h,0,material);
   for(let z=0;z<h-3;z+=Math.max(14,Math.floor(h/3))){
    P(0,0,w,d,3,z,material);
    if(z+13<h)for(const side of [-1,1]){P(side*w*.22,0,w*.36,d*.68,10,z+3,kind==='toolRack'?'steel':kind==='cabinet'?'dressed':'cardboard');P(side*w*.22,d*.35,5,1,2,z+7,'paper');}
   }P(0,0,w,d,3,h-3,material);
  }
  if(kind==='roofBench'||kind==='roofTable')objects.roofFurniture++;
 }
 for(const q of S.filter(q=>q.k==='crate')){
  for(const side of [-1,1]){
   for(let z=6;z<q.h-4;z+=9){part(q.x,q.y+side*(q.d/2+.2),q.w,1.2,1,z,'wood');part(q.x+side*(q.w/2+.2),q.y,1.2,q.d,1,z,'wood');}
   part(q.x+side*(q.w/2-2),q.y,4,q.d+1,4,q.h-4,'wood');
  }
  for(let u=-q.w/2+9;u<q.w/2;u+=12)part(q.x+u,q.y,.8,q.d-3,.25,q.h,'dark');objects.crateDetails++;
 }
 for(const {g,m,items} of rounds.values()){const inst=new T.InstancedMesh(g,m,items.length);items.forEach((a,i)=>inst.setMatrixAt(i,a));inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=true;inst.receiveShadow=true;scene.add(inst);}
 scene.userData.marketObjects=objects;
 // V85 — planted streets, individual olive leaves, flowering vines and layered scenery.
 const atmosphere={trees:0,planters:0,leafInstances:0,flowerInstances:0,branchInstances:0,vines:0,mountainLayers:0,fountainDroplets:0,terraceTroughs:0,windowTroughs:0,canopyClusters:0,professionalPlantSlots:0};
 // Seeded generation gives identical vegetation in every client, without external downloads.
 let seed=85061;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const V=(x,y,z)=>new T.Vector3(x/40,z/40,-y/40);
 const leafGeometry=new T.BufferGeometry();
 leafGeometry.setAttribute('position',new T.Float32BufferAttribute([0,-.5,0,-.18,-.26,.025,-.27,.02,0,-.17,.30,.035,0,.5,.015,.17,.30,.035,.27,.02,0,.18,-.26,.025,0,0,.09],3));
 leafGeometry.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);leafGeometry.computeVertexNormals();
 const blossomGeometry=new T.BufferGeometry(),bp=[],bi=[];
 for(let petal=0;petal<3;petal++){const a=petal*Math.PI*2/3,o=bp.length/3;bp.push(0,0,0,Math.cos(a-.48)*.46,Math.sin(a-.48)*.46,.03,Math.cos(a)*.66,Math.sin(a)*.66,.12,Math.cos(a+.48)*.46,Math.sin(a+.48)*.46,.03);bi.push(o,o+1,o+2,o,o+2,o+3);}
 blossomGeometry.setAttribute('position',new T.Float32BufferAttribute(bp,3));blossomGeometry.setIndex(bi);blossomGeometry.computeVertexNormals();
 const leafMat=mat(0xffffff,{side:T.DoubleSide,roughness:.83,emissive:0x26301a,emissiveIntensity:.12}),flowerMat=mat(0xffffff,{side:T.DoubleSide,roughness:.82,emissive:0x3a1222,emissiveIntensity:.12}),barkMat=mat(0xffffff,{roughness:1});
 // Small irregular leafy sprigs provide a persistent silhouette, even at reduced leaf LOD.
 const sprigGeo=new T.BufferGeometry(),sp=[],si=[];
 for(let k=0;k<5;k++){const a=k*2.399963,dx=Math.cos(a),dz=Math.sin(a),base=sp.length/3,cy=(k-2)*.09;
  sp.push(0,cy,0,dx*.24-dz*.17,cy+.13,dz*.24+dx*.17,dx*.51,cy+.21,dz*.51,dx*.24+dz*.17,cy+.13,dz*.24-dx*.17);
  si.push(base,base+1,base+2,base,base+2,base+3);
 }sprigGeo.setAttribute('position',new T.Float32BufferAttribute(sp,3));sprigGeo.setIndex(si);sprigGeo.computeVertexNormals();
 const sprigMat=mat(0xffffff,{side:T.DoubleSide,roughness:.92,emissive:0x1e2817,emissiveIntensity:.16}),sprigData=[];
 const leafData=[],flowerData=[],branchData=[];
 function plantInstance(data,p,size,color,width=1){
  const rot=new T.Quaternion().setFromEuler(new T.Euler(rnd()*Math.PI,rnd()*Math.PI*2,rnd()*Math.PI*2));
  const m=new T.Matrix4().compose(p,rot,new T.Vector3(size*width,size,size));
  data.push({m,color:new T.Color(color)});
 }
 function branch(from,to,radius,color){
  const v=new T.Vector3().subVectors(to,from),rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize());
  const m=new T.Matrix4().compose(from.clone().add(to).multiplyScalar(.5),rot,new T.Vector3(radius,v.length(),radius));
  branchData.push({m,color:new T.Color(color)});
 }
 function foliage(center,rx,ry,rz,n,palette,size,width=1){
  for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,z=rnd()*2-1,r=Math.cbrt(rnd()),v=Math.sqrt(1-z*z);
   const p=center.clone().add(new T.Vector3(rx*r*v*Math.cos(a),ry*r*z,rz*r*v*Math.sin(a)));
   plantInstance(leafData,p,size*(.7+rnd()*.65),palette[Math.floor(rnd()*palette.length)],width);}
 }
 const olive=[0x657b51,0x9ca883,0x526b46,0xb0b99b,0x778f5c],green=[0x365a29,0x587c3e,0x78934e,0x4b7135],pink=[0xb51b62,0xd93280,0xf07eb4,0x9d1757,0xe75195],creamFlowers=[0xf0dfba,0xfaf1d7,0xd7bd91],redFlowers=[0xc63f36,0xe3684e,0x9e302e];
 function flowerCluster(p,rx,ry,rz,n,palette,size=.16){
  for(let j=0;j<n;j++){const a=rnd()*Math.PI*2,t=rnd()*2-1,r=Math.cbrt(rnd()),v=Math.sqrt(1-t*t);plantInstance(flowerData,p.clone().add(new T.Vector3(rx*r*v*Math.cos(a),ry*r*t,rz*r*v*Math.sin(a))),size*(.75+rnd()*.6),palette[Math.floor(rnd()*palette.length)]);}
 }
 function sprigs(p,rx,ry,rz,n,palette,size){
  for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,t=rnd()*2-1,r=Math.cbrt(rnd()),v=Math.sqrt(1-t*t);plantInstance(sprigData,p.clone().add(new T.Vector3(rx*r*v*Math.cos(a),ry*r*t,rz*r*v*Math.sin(a))),size*(.65+rnd()*.6),palette[Math.floor(rnd()*palette.length)]);}
 }
 for(const [i,q] of S.filter(q=>q.k==='planter').entries()){
  atmosphere.planters++;
  // Soil cap inside the original concrete planter, with a visible rim.
  if(!M.soil)M.soil=mat(0x554c37,{roughness:1});
  part(q.x,q.y,q.w-6,q.d-6,.6,q.h+.1,'soil');
  for(let k=0;k<4;k++){
   const p=V(q.x+(k-1.5)*q.w*.22,q.y+(rnd()-.5)*q.d*.35,q.h+6);
   foliage(p,.28,.24,.24,65,green,.16,1.35);sprigs(p,.26,.18,.22,12,green,.32);
   flowerCluster(p.clone().add(new T.Vector3(0,.13,0)),.25,.18,.22,24,i%3===0?creamFlowers:i%3===1?pink:redFlowers,.17);
  }
  // Trunks remain inside solid planter footprints; crowns begin above head height.
  if(i===2||i===5)continue;
  // Gnarled olive trunks with asymmetric forks and secondary branches.
  const root=V(q.x,q.y,q.h),fork=V(q.x+6,q.y-4,q.h+45),top=V(q.x-5,q.y+4,q.h+79);
  branch(root,fork,.155,0x71634c);branch(root.clone().lerp(fork,.35),fork.clone().add(new T.Vector3(-.08,.05,.05)),.10,0x8e7b5e);
  branch(fork,top,.10,0x89745a);
  for(let k=0;k<8;k++){const angle=k*Math.PI*2/8+rnd()*.35,rr=.60+rnd()*.27;
   const tip=top.clone().add(new T.Vector3(Math.cos(angle)*rr,.42+rnd()*.48,Math.sin(angle)*rr));
   const joint=fork.clone().lerp(top,.32+rnd()*.44);
   branch(joint,tip,.043,0x8b7b62);
   for(let n=0;n<2;n++){
    const twig=tip.clone().add(new T.Vector3((rnd()-.5)*.46,.14+rnd()*.25,(rnd()-.5)*.44));
    branch(joint.clone().lerp(tip,.70),twig,.016,0x8a7658);
   }
   foliage(tip,.64,.43,.58,135,olive,.19,.84);
   sprigs(tip,.61,.38,.54,26,olive,.58);atmosphere.canopyClusters++;
  }
  foliage(top.clone().add(new T.Vector3(0,.75,0)),.58,.41,.58,130,olive,.19,.84);
  sprigs(top.clone().add(new T.Vector3(0,.75,0)),.56,.37,.56,25,olive,.58);atmosphere.canopyClusters++;
  atmosphere.trees++;
 }
 // Climbing bougainvillea stays on facade corners, outside the entrance and rear ladder paths.
 for(const q of buildings.filter(b=>b.style==='old')){
  const plane=q.y-q.d/2-9,xx=q.x+q.w*.43,root=V(xx,plane,9),top=V(xx-3,plane,111);
  branch(root,top,.025,0x6a543d);
  for(let k=0;k<9;k++){
   const p=V(xx+Math.sin(k*1.7)*7,plane-3,26+k*10);
   foliage(p,.22,.24,.13,45,green,.16,1.2);sprigs(p,.22,.22,.11,10,green,.34);
   flowerCluster(p,.21,.22,.12,32,pink,.18);
  }
  atmosphere.vines++;
 }
 // Roof parapet planters on the street-facing sides: never the rear ladder opening.
 for(const q of buildings.filter(b=>b.roof)){
  const side=q.x<0?1:-1,xx=q.x+side*(q.w/2+1);
  for(const offset of [-q.d*.32,q.d*.32]){
   const yy=q.y+offset;
   part(xx,yy,11,46,8,154,'planter');part(xx,yy,8,42,.4,162,'soil');
   for(let k=0;k<4;k++){
    const p=V(xx+side*2,yy+(k-1.5)*10,165);
    foliage(p,.18,.17,.24,36,green,.15,1.3);sprigs(p,.16,.16,.22,8,green,.29);flowerCluster(p,.16,.16,.22,23,pink,.17);
   }
   // Cascading stems are on the outside of the guard, not in the walking surface.
   for(let k=0;k<5;k++){
    const p=V(xx+side*7,yy+Math.sin(k*1.5)*10,159-k*6);
    foliage(p,.13,.18,.18,25,green,.14,1.3);flowerCluster(p,.13,.18,.18,20,pink,.16);
   }
   atmosphere.terraceTroughs++;
  }
 }
 // Dress the existing window boxes of courtyard and guesthouse, keeping flowers below glazing.
 for(const q of buildings.filter(b=>b.design?.type==='guest'||b.design?.type==='court')){
  const side=q.side,xx=q.x+side*(q.w/2+14);
  for(const [u,w,sill] of q.design.front){if(!sill)continue;
   for(let k=0;k<3;k++){const p=V(xx,q.y+u+(k-1)*w*.26,sill+3);
    foliage(p,.14,.12,.18,30,green,.13,1.3);sprigs(p,.14,.12,.18,7,green,.26);flowerCluster(p,.14,.12,.18,21,redFlowers,.15);}
   atmosphere.windowTroughs++;
  }
 }
 // V88 — spatially grouped foliage. Stable shuffled instance prefixes implement distance LOD.
 const vegetationGroups=[];
 function instances(g,m,data,name,shadow){
  const o=new T.InstancedMesh(g,m,data.length);for(let i=0;i<data.length;i++){o.setMatrixAt(i,data[i].m);o.setColorAt(i,data[i].color);}
  o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;o.computeBoundingSphere();o.castShadow=shadow;o.receiveShadow=true;o.name=name;scene.add(o);return o;
 }
 function foliageGroups(g,m,data,name,kind){
  const cells=new Map();
  for(const item of data){const e=item.m.elements,key=Math.floor(e[12]/9)+','+Math.floor(e[14]/9);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(item);}
  for(const [key,list] of cells){
   // Deterministic permutation avoids losing an entire crown when reducing the instance count.
   const ordered=list.map((item,i)=>({item,rank:(Math.imul(i+1,2654435761)>>>0)})).sort((a,b)=>a.rank-b.rank).map(x=>x.item);
   const o=instances(g,m,ordered,name+' '+key,false);vegetationGroups.push({o,total:ordered.length,kind});
  }
 }
 instances(new T.CylinderGeometry(.65,1,1,8),barkMat,branchData,'Market olive trunks and branches',true);
 foliageGroups(sprigGeo,sprigMat,sprigData,'Market persistent canopy sprigs','sprig');
 foliageGroups(leafGeometry,leafMat,leafData,'Market olive and vine leaves','leaf');
 foliageGroups(blossomGeometry,flowerMat,flowerData,'Market flowering plants','flower');
 atmosphere.sprigInstances=sprigData.length;atmosphere.leafInstances=leafData.length;atmosphere.flowerInstances=flowerData.length;atmosphere.branchInstances=branchData.length;
 // Fountain: circular water surface on the existing basin, concentric rim and animated droplets.
 const cx=475/40,cz=120/40;
 const fountainStone=mat(0xc1b299,{roughness:.83});
 function disk(r,y,m){const o=mesh(new T.CircleGeometry(r,48),m,cx,y,cz);o.rotation.x=-Math.PI/2;o.castShadow=false;return o;}
 function rim(r,y,t){const o=mesh(new T.TorusGeometry(r,t,8,48),fountainStone,cx,y,cz);o.rotation.x=Math.PI/2;return o;}
 // Circular carved basin on the original conservative square collision footprint.
 // The low square plinth visually explains the collision corners; a turned stone pedestal supports the upper bowls.
 const plinth=mesh(new T.BoxGeometry(3.45,.11,3.45),fountainStone,cx,.055,cz);
 const baseProfile=[[0,0],[1.58,0],[1.62,.10],[1.57,.16],[1.49,.20],[1.48,.61],[1.55,.66],[1.57,.72],[1.43,.76],[1.32,.68],[1.32,.26],[0,.26]];
 mesh(new T.LatheGeometry(baseProfile.map(v=>new T.Vector2(...v)),64),fountainStone,cx,.10,cz);
 const columnProfile=[[0,.25],[.38,.25],[.38,.34],[.27,.39],[.22,.50],[.22,1.16],[.34,1.22],[.34,1.30],[.19,1.35],[.15,1.77],[.26,1.85],[.26,1.94],[0,1.94]];
 mesh(new T.LatheGeometry(columnProfile.map(v=>new T.Vector2(...v)),40),fountainStone,cx,0,cz);
 disk(1.36,.735,M.water);rim(1.40,.79,.10);
 for(const [r,y] of [[.69,1.30],[.33,1.94]]){mesh(new T.CylinderGeometry(r*.96,r*.72,.13,32),fountainStone,cx,y-.075,cz);disk(r*.89,y+.001,M.water);rim(r,y,.047);}
 const rippleMaterial=new T.MeshBasicMaterial({color:0xaedce2,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide});
 const ripples=[];for(let i=0;i<3;i++){const o=mesh(new T.RingGeometry(.96,1,48),rippleMaterial.clone(),cx,.748+i*.001,cz);o.rotation.x=-Math.PI/2;o.castShadow=false;ripples.push(o);}
 const dropMaterial=new T.MeshStandardMaterial({color:0xb9e0e4,metalness:.15,roughness:.2,transparent:true,opacity:.65,depthWrite:false});
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,6,4),dropMaterial,48),dm=new T.Matrix4(),ds=new T.Vector3(.021,.045,.021),dq=new T.Quaternion(),dp=new T.Vector3();
 drops.frustumCulled=false;drops.castShadow=false;drops.name='Market fountain droplets';scene.add(drops);atmosphere.fountainDroplets=drops.count;
 scene.userData.updateMarketAtmosphere=(seconds)=>{
  for(let i=0;i<ripples.length;i++){const t=(seconds*.37+i/3)%1;const r=.41+t*.89;ripples[i].scale.set(r,r,1);ripples[i].material.opacity=(1-t)*.36;}
  for(let i=0;i<drops.count;i++){const ray=i%8,phase=(seconds*.82+Math.floor(i/8)/6)%1,a=ray*Math.PI/4,r=.11+phase*1.13,y=1.96+.72*phase-1.92*phase*phase;dp.set(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r);dm.compose(dp,dq,ds);drops.setMatrixAt(i,dm);}
  drops.instanceMatrix.needsUpdate=true;
 };
 scene.userData.updateMarketAtmosphere(0);
 // V96: no artificial mountain silhouettes. The district is enclosed by an urban skyline.
 if(!scene.fog)scene.fog=new T.Fog(0xb4c4cc,60,165);
 scene.userData.marketAtmosphere=atmosphere;
 for(const [x,y] of [[230,-500],[240,280],[-240,-230],[-240,640],[255,960],[-260,-1070]]){
 const fallback=[mesh(new T.CylinderGeometry(.035,.055,2.4,8),M.metal,x/40,1.2,-y/40),mesh(new T.BoxGeometry(.3,.45,.3),M.lamp,x/40,2.525,-y/40),mesh(new T.BoxGeometry(.425,.1,.425),M.dark,x/40,2.8,-y/40)];
 slot(null,x,y,0,0,null,fallback);Object.assign(modelSlots.at(-1),{external:'street_lamp_01',fit:[.55,2.85,.55]});objects.lamps++;
 }
 // Small terracotta pots on the existing plaza planter soil; no new obstruction.
 for(const q of S.filter(q=>q.k==='planter'&&q.x>0)){
 const x=q.x-q.w*.29,y=q.y;const pot=mesh(new T.CylinderGeometry(.115,.075,.20,12),M.roof,x/40,(q.h+4)/40,-y/40);
 slot(null,x,y,q.h,0,null,[pot]);Object.assign(modelSlots.at(-1),{external:'planter_pot_clay',fit:[.26,.25,.26]});
 }
 // Source model requests on three existing planter footprints; existing clay pots remain the fallback.
 for(const [i,v] of modelSlots.filter(v=>v.external==='planter_pot_clay').entries())if(i%2===0){
  v.external='potted_plant_01';v.fit=[.42,.64,.42];v.alternateExternal='planter_pot_clay';atmosphere.professionalPlantSlots++;
 }
 identityStats.modelSlots=modelSlots.length;
 // V83 — varied surrounding town blocks. These are scenery behind the existing perimeter collision.
 // V96.3 — continuous building street frontages, not a grey screen wall.
 const boundaryStats={facades:0,shops:0,homes:0,serviceFronts:0,closedGates:0,coveredAlleys:alleyLinks.length,oldWallMeshes:0};
 for(const q of alleyLinks){
  for(const side of [-1,1]){part(q.x,q.y+side*(q.d/2-1),q.w+2,5,11,103,'heroLimestone');part(q.x,q.y+side*(q.d/2+1),q.w+4,7,3,113,'dressed');}
  for(let y=q.y-q.d/2+8;y<q.y+q.d/2;y+=14)part(q.x,y,q.w,4,4,100,'heroTimber');
  part(q.x,q.y,12,8,2,98,'lamp');
 }
 let outer=0;
 const outerPalette=['cream','sand','warmPlaster','palePlaster','stone'];
 for(const side of [-1,1])for(const axis of ['x','y']){
  const lim=axis==='x'?Y:X;
  const modules=Math.ceil(lim*2/240),pitch=lim*2/modules;
  for(let i=0;i<modules;i++){
   const u=-lim+(i+.5)*pitch,depth=210+(i%3)*22,face=axis==='x'?1024:1304;
   const x=axis==='x'?side*(face+depth/2):u,y=axis==='x'?u:side*(face+depth/2),w=axis==='x'?depth:pitch,d=axis==='x'?pitch:depth;
   const floors=2+(outer*7+Math.floor(outer/4))%3,h=56+floors*70+(outer%4)*10,k=outerPalette[(outer*3+Math.floor(outer/5))%outerPalette.length];
   part(x,y,w,d,h,0,k);part(x,y,w+9,d+9,7,h,'dressed');part(x,y,w+14,d+14,4,h+7,'soffit');
   const fa=axis==='x'?'y':'x',front=-side,plane=axis==='x'?x-side*w/2:y-side*d/2,center=axis==='x'?y:x,width=axis==='x'?d:w;
   const F=(u,b,w,h,dep,n,k)=>facadePart(fa,front,plane,u,b,w,h,dep,n,k);
   // Vertical facade divisions, ground plinth, and stone bands between storeys.
   F(center,0,width,14,3,1.5,'sand');
   for(const a of [-1,1])F(center+a*(width/2-9),15,12,h-15,3,2.5,'dressed');
   // Closed ground-level frontages match the non-playable edge; no false open exits.
   const gate=axis==='y'&&i===Math.floor(modules/2),typ=outer%3;
   function closedDoor(u,w,h,material){
    F(u,0,w+8,h+5,2,1.2,'shadowRecess');F(u,1,w,h-2,2,2.5,material);
    for(const t of [-1,1])F(u+t*(w/2+1),0,4,h+3,4,3,'dressed');
    F(u,h,w+8,5,5,3.5,'dressed');F(u+w*.36,h*.48,1.6,7,2,4.3,'heroBrass');
   }
   if(gate){
    const gw=Math.min(width-42,174),spring=91,r=gw/2;
    F(center,0,gw,93,3,2,'doorMetal');
    for(let v=-gw/2+5;v<gw/2;v+=9)F(center+v,2,1.7,89,1.5,4,'frame');
    F(center,3,gw-4,3,2,4,'frame');F(center,53,gw-4,3,2,4,'frame');
    for(let n=0;n<18;n++){const t=-r+(n+.5)*gw/18,z=spring+Math.sqrt(Math.max(0,r*r-t*t));F(center+t,spring,gw/18+.3,z-spring,3,2,'doorMetal');F(center+t,z,gw/18+1,9,4,3,'dressed');}
    for(const t of [-1,1]){F(center+t*(gw/2+6),0,10,spring+3,6,3,'heroLimestone');F(center+t*(gw/2+6),spring-4,15,6,7,4,'dressed');}
    boundaryStats.closedGates++;
   }else if(typ===0){
    const u=center-width*.16,ww=width*.52;
    F(u,7,ww+8,87,2,1.4,'shadowRecess');F(u,10,ww,79,2,2.7,'doorMetal');
    for(let h=13;h<88;h+=5)F(u,h,ww-3,.8,1.1,4,'frame');
    F(u,90,ww+12,9,5,3.3,'dressed');
    for(const a of [-1,1])F(u+a*(ww/2+2),7,3,82,3,3.2,'frame');
    closedDoor(center+width*.32,width*.20,91,'doorGreen');boundaryStats.shops++;
   }else if(typ===1){
    closedDoor(center,width*.26,91,outer%2?'doorOak':'doorBlue');
    for(const t of [-1,1])facadeWindow(fa,front,plane,center+t*width*.33,30,width*.19,47,null,true);
    boundaryStats.homes++;
   }else{
    const ww=width*.62;closedDoor(center,ww,89,'doorMetal');
    for(let h=9;h<86;h+=8)F(center,h,ww-6,1.1,1.4,4.2,'frame');
    F(center,95,ww+15,5,5,3.5,'dressed');boundaryStats.serviceFronts++;
   }
   boundaryStats.facades++;entranceStats.perimeterBays++;
   for(let f=1;f<floors;f++){
    const base=38+f*70;
    if(gate&&f===1)continue;F(center,base-9,width,3,5,2.5,'dressed');
    for(let j=-1;j<=1;j++){
     const uu=center+j*66,shutter=(outer+f)%3===0?'shutterBlue':(outer+f)%3===1?'shutterGreen':null;
     facadeWindow(fa,front,plane,uu,base,35,44,shutter,true);
    }
    // Non-walkable ornamental balconies on distant background facades.
    if(f>0&&(outer+f)%3!==0){
     const bw=(outer%2?132:57),u=center+(outer%2?0:66),bb=base-5;
     F(u,bb,bw,4,23,12,'dressed');F(u,bb-5,bw-6,5,12,6,'soffit');
     F(u,bb+30,bw,2,2.5,23,'bronze');F(u,bb+5,bw,2,2.5,23,'bronze');
     for(let j=-bw/2+3;j<bw/2;j+=9)F(u+j,bb+5,1.7,25,1.8,23,'bronze');
     for(const a of [-1,1]){
      F(u+a*bw/2,bb+4,2.5,28,22,12,'bronze');
      F(u+a*bw*.33,bb-10,5,7,12,7,'soffit');
     }
     architecture.outerBalconies++;
    }
   }
   // Alternating roofline: raised parapets, rooftop service pavilions and ventilation stacks.
   for(const a of [-1,1]){
    part(x+a*(w/2-4),y,7,d,14,h+11,k);part(x,y+a*(d/2-4),w,7,14,h+11,k);
   }
   if(outer%3===0){part(x-w*.16,y+d*.10,w*.46,d*.39,38,h+11,k);part(x-w*.16,y+d*.10,w*.46+9,d*.39+9,5,h+49,'roofEdge');architecture.outerRoofPavilions++;}
   else{part(x+w*.19,y-d*.19,17,17,24,h+11,'sand');part(x+w*.19,y-d*.19,22,22,4,h+35,'dark');architecture.roofVentStacks++;}
   architecture.outerFacades++;outer++;
  }
 }
 // Second urban layer, with offset roof heights and simple architectural silhouettes.
 // Background only: no collision and no fake mountain cutouts.
 for(const side of [-1,1])for(const axis of ['x','y']){
  const lim=axis==='x'?Y:X;
  for(let u=-lim+70,i=0;u<lim;u+=310,i++){
   const x=axis==='x'?side*(X+435+(i%2)*70):u+125,y=axis==='x'?u+125:side*(Y+435+(i%2)*70);
   const w=235+(i%3)*18,d=220+(i%2)*35,h=265+(i*73%175),k=outerPalette[(i+side+5)%5];
   part(x,y,w,d,h,0,k);part(x,y,w+12,d+12,7,h,'dressed');
   const fa=axis==='x'?'y':'x',plane=axis==='x'?x-side*w/2:y-side*d/2,center=axis==='x'?y:x;
   for(let z=155;z<h-35;z+=70)for(const v of [-68,0,68])facadeWindow(fa,-side,plane,center+v,z,29,37,null,true);
   if(i%3===0){part(x,y,w*.48,d*.53,39,h+7,k);part(x,y,w*.48+10,d*.53+10,5,h+46,'roofEdge');}
   else{part(x-35,y+27,38,27,24,h+7,'steel');part(x+41,y-22,19,19,31,h+7,'sand');}
   entranceStats.urbanBackground++;
  }
 }
 scene.userData.marketBoundary=boundaryStats;
 scene.userData.marketArchitecture=architecture;
 // V86 — local lighting, contact shading and physically based reflective finishes.
 const lighting={interiors:buildings.length,fixtures:0,pointLightSlots:3,contactPatches:0,reflectionMaterials:0,reflectionResolution:128};
 M.fixture=mat(0xffe6bf,{emissive:0xffc47a,emissiveIntensity:.8,roughness:.72});
 M.glass.color.setHex(0x718b8b);M.glass.roughness=.16;M.glass.metalness=.28;M.glass.envMapIntensity=.95;
 M.steel.roughness=.29;M.steel.envMapIntensity=.95;M.chrome.roughness=.19;M.chrome.envMapIntensity=1.12;
 M.water.color.setHex(0x75a7ae);M.water.roughness=.14;M.water.metalness=.28;M.water.envMapIntensity=1.05;
 lighting.reflectionMaterials=4;
 const rooms=buildings.filter(q=>q.design?.type!=='court').map(q=>({x:q.x/40,y:2.52,z:-q.y/40,w:q.w/80,d:q.d/80,color:q.name==='North workshops'?0xe6eeff:0xffd5a1,power:q.name==='North workshops'?23:21}));
 // Rooftop pavilion has its own light source, rather than a ground-floor light leaking through its roof.
 rooms.push({x:746/40,y:4.93,z:-535/40,w:3.25,d:2.25,color:0xffd29a,power:16});
 const doorLights=entrances.filter(e=>e.building==='Restaurant arcade'||e.building==='Corner cafe'||e.building==='Market hall').map(e=>({x:(e.axis==='x'?e.u:e.x)/40,y:1.95,z:-(e.axis==='x'?e.y:e.u)/40,w:.36,d:.36,color:0xffc68b,power:5.5}));
 rooms.push(...doorLights);lighting.indirectZones=rooms.length;lighting.entranceLights=doorLights.length;
 for(const q of buildings){
  if(q.design?.type==='court')continue;
  for(const dx of [-q.w*.22,q.w*.22]){
   part(q.x+dx,q.y,32,10,3,108,'metal');part(q.x+dx,q.y,27,7,1.5,106.5,'fixture');lighting.fixtures++;
  }
 }
 // Fixed two light slots, blended by camera proximity and confined to the interior floor.
 // No shadow maps for these point lights: retain a single directional shadow system.
 const localLights=Array.from({length:3},()=>{const l=new T.PointLight(0xffd5a1,0,6.5,2);l.castShadow=false;scene.add(l);return l;});
 let lightMode=0,lastLightTime=null;
 scene.userData.setMarketLightMode=(index)=>{lightMode=Math.max(0,Math.min(3,index|0));M.fixture.emissiveIntensity=[.75,.95,1.35,1.9][lightMode];M.lamp.emissiveIntensity=[.24,.40,1.10,1.85][lightMode];M.heroLight.emissiveIntensity=[.85,1.15,2.1,3.1][lightMode];};
 scene.userData.updateMarketLighting=(camera,seconds,quality=1)=>{
  const p=camera.position||camera,dt=lastLightTime===null?1:Math.max(0,Math.min(.25,seconds-lastLightTime));lastLightTime=seconds;
  const blend=1-Math.exp(-dt*9),active=rooms.map(r=>{
   const dx=Math.max(0,Math.abs(p.x-r.x)-r.w),dz=Math.max(0,Math.abs(p.z-r.z)-r.d),dist=Math.hypot(dx,dz);
   const height=Math.max(0,1-Math.max(0,Math.abs(p.y-(r.y-.8))-.75)/1.35);
   return {r,weight:Math.max(0,1-dist/1.8)*height};
  }).sort((a,b)=>b.weight-a.weight);
  for(let i=0;i<localLights.length;i++){
   const l=localLights[i],v=active[i],goal=(i>=1&&quality===0||i>=2&&quality===1)?0:v.weight*v.r.power*[.60,.85,1.35,1.85][lightMode];
   if(l.userData.room!==v.r){l.userData.room=v.r;l.position.set(v.r.x,v.r.y,v.r.z);l.color.setHex(v.r.color);l.intensity=0;}
   l.intensity+=(goal-l.intensity)*blend;
  }
 };
 scene.userData.setMarketLightMode(0);
 // V96.1: CPU-baked ground ambient occlusion field from real building walls, roofs and solid cover.
 // Bake once per map build, no GPU raymarch or per-frame generation. Alpha approximates nearby sky occlusion.
 const bw=256,bh=320,field=new Float32Array(bw*bh),stepX=2*X/bw,stepY=2*Y/bh;
 let occluders=0;
 for(const q of S){
  if(q.h<18||q.b>1||q.k==='furniture')continue;
  const radius=Math.min(76,18+q.h*.34),strength=Math.min(.32,.10+q.h*.002),hx=q.w/2,hy=q.d/2;
  const x0=Math.max(0,Math.floor((q.x-hx-radius+X)/stepX)),x1=Math.min(bw-1,Math.ceil((q.x+hx+radius+X)/stepX));
  const y0=Math.max(0,Math.floor((q.y-hy-radius+Y)/stepY)),y1=Math.min(bh-1,Math.ceil((q.y+hy+radius+Y)/stepY));
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
   const x=-X+(i+.5)*stepX,y=-Y+(j+.5)*stepY,dx=Math.max(0,Math.abs(x-q.x)-hx),dy=Math.max(0,Math.abs(y-q.y)-hy),d=Math.hypot(dx,dy);
   if(d>=radius)continue;const t=1-d/radius,k=j*bw+i,alpha=strength*t*t*(3-2*t);
   field[k]=1-(1-field[k])*(1-alpha);
  }occluders++;
 }
 // Under roof slabs: softer enclosure shading, excluding the open courtyard.
 for(const q of buildings.filter(q=>q.design?.type!=='court')){
  const x0=Math.max(0,Math.floor((q.x-q.w/2+X)/stepX)),x1=Math.min(bw-1,Math.ceil((q.x+q.w/2+X)/stepX));
  const y0=Math.max(0,Math.floor((q.y-q.d/2+Y)/stepY)),y1=Math.min(bh-1,Math.ceil((q.y+q.d/2+Y)/stepY));
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
   const x=-X+(i+.5)*stepX,y=-Y+(j+.5)*stepY,d=Math.min(q.w/2-Math.abs(x-q.x),q.d/2-Math.abs(y-q.y));
   if(d>0){const v=.14*Math.min(1,d/40),k=j*bw+i;field[k]=1-(1-field[k])*(1-v);}
  }
 }
 const bakedBytes=new Uint8Array(bw*bh*4);let darkened=0,peak=0;
 // Plane UV v=0 at world +Z (map y=-Y), so rows match map y.
 for(let i=0;i<field.length;i++){const v=Math.min(.43,field[i]);bakedBytes[i*4]=45;bakedBytes[i*4+1]=39;bakedBytes[i*4+2]=34;bakedBytes[i*4+3]=Math.round(v*255);if(v>.025)darkened++;peak=Math.max(peak,v);}
 const bakedTex=new T.DataTexture(bakedBytes,bw,bh,T.RGBAFormat);bakedTex.colorSpace=T.SRGBColorSpace;bakedTex.magFilter=T.LinearFilter;bakedTex.minFilter=T.LinearFilter;bakedTex.needsUpdate=true;
 const bakedMat=new T.MeshBasicMaterial({map:bakedTex,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.82});
 const baked=mesh(new T.PlaneGeometry(2*X/40,2*Y/40),bakedMat,0,.013,0);baked.rotation.x=-Math.PI/2;baked.castShadow=false;baked.receiveShadow=false;baked.renderOrder=1;baked.name='Market baked ground ambient occlusion';
 scene.userData.marketBakedAO={resolution:[bw,bh],occluders,darkenedTexels:darkened,peakAlpha:peak,bytes:bakedBytes.byteLength};
 scene.userData.setMarketBakedAO=enabled=>{baked.visible=!!enabled;};
 // Baked-style soft contact patches below furniture, vehicles, planters and fountain.
 // A single transparent mesh interpolates vertex alpha from core to edge; no textures or extra shadow maps.
 const cp=[],cc=[],ci=[],segments=16;
 function contact(x,y,w,d,b,opacity){
  const base=cp.length/3,rx=w*.5+5,rz=d*.5+5;
  cp.push(x/40,b/40,-y/40);cc.push(.075,.060,.045,opacity);
  for(let ring=0;ring<2;ring++)for(let i=0;i<segments;i++){
   const a=i*Math.PI*2/segments,k=ring===0?.65:1;cp.push((x+Math.cos(a)*rx*k)/40,b/40,-(y+Math.sin(a)*rz*k)/40);cc.push(.075,.060,.045,ring===0?opacity*.78:0);
  }
  for(let i=0;i<segments;i++){const j=(i+1)%segments,a=base+1+i,c=base+1+j,e=a+segments,f=c+segments;ci.push(base,a,c,a,e,f,a,f,c);}
  lighting.contactPatches++;
 }
 for(const {q} of furnishings)contact(q.x,q.y,q.w,q.d,q.b+(q.b===120?.28:1.2),.21);
 for(const q of S.filter(q=>['planter','truck','crate'].includes(q.k)))contact(q.x,q.y,q.w,q.d,1.2,.27);
 contact(475,-120,145,145,1.25,.30);
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(cp,3));cg.setAttribute('color',new T.Float32BufferAttribute(cc,4));cg.setIndex(ci);cg.computeVertexNormals();cg.computeBoundingSphere();
 const cm=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const contacts=mesh(cg,cm,0,0,0);contacts.castShadow=false;contacts.receiveShadow=false;contacts.renderOrder=2;contacts.name='Market soft contact shadows';
 // A local cubemap reflects actual nearby static scenery in the fountain. Sky remains the fallback.
 // Capture lazily at most once per environment revision; never render the water into itself.
 let reflection=null,probeDone=false;
 scene.userData.invalidateMarketReflection=()=>{M.water.envMap=null;M.water.needsUpdate=true;reflection?.dispose();reflection=null;probeDone=false;};
 scene.userData.updateMarketReflection=(renderer,camera,enabled=true)=>{
  if(!enabled){if(reflection)scene.userData.invalidateMarketReflection();return false;}
  if(probeDone||camera.position.distanceTo(new T.Vector3(cx,.9,cz))>16)return false;
  probeDone=true;let rt,probe;const hidden=[],previous=renderer.getRenderTarget(),oldShadow=renderer.shadowMap.autoUpdate,oldUpdate=renderer.shadowMap.needsUpdate;
  try{
   rt=new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
   probe=new T.CubeCamera(.08,145,rt);probe.position.set(cx,.95,cz);scene.add(probe);
   scene.traverse(o=>{if(o.isMesh&&o.visible&&(o.material===M.water||o.material===dropMaterial||ripples.includes(o)||o===contacts)){hidden.push(o);o.visible=false;}});
   renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;probe.update(renderer,scene);
   M.water.envMap=rt.texture;M.water.needsUpdate=true;reflection=rt;return true;
  }catch(e){rt?.dispose();console.warn('Market local fountain reflection unavailable',e);return false;}
  finally{for(const o of hidden)o.visible=true;if(probe)scene.remove(probe);renderer.setRenderTarget(previous);renderer.shadowMap.autoUpdate=oldShadow;renderer.shadowMap.needsUpdate=oldUpdate;}
 };
 scene.userData.marketLighting=lighting;
 // V88 — spatial batching for large groups. Small material groups remain combined.
 const optimization={materialGroups:0,spatialBatches:0,mergedBatches:0,instancedBatches:0,vegetationGroups:vegetationGroups.length,disposedSourceGeometries:0,foliageTotal:leafData.length+flowerData.length+sprigData.length,foliageActive:leafData.length+flowerData.length+sprigData.length};
 const collisionSet=new Set(walls);
 let byMaterial=new Map(),matrix=new T.Matrix4(),scale=new T.Vector3(),quat=new T.Quaternion();
 for(const o of draw){o.updateMatrixWorld(true);if(!byMaterial.has(o.material))byMaterial.set(o.material,[]);byMaterial.get(o.material).push(o);}
 optimization.materialGroups=byMaterial.size;
 function removeSource(o){scene.remove(o);if(!collisionSet.has(o)){o.geometry.dispose();optimization.disposedSourceGeometries++;}}
 function createBatch(m,list){
  if(photoSet.has(m)){
   const p=[],n=[],uv=[],idx=[];
   for(const o of list){const g=o.geometry,pos=g.attributes.position,norm=g.attributes.normal,start=p.length/3;
    for(let i=0;i<pos.count;i++){const x=pos.getX(i)+o.position.x,y=pos.getY(i)+o.position.y,z=pos.getZ(i)+o.position.z,nx=norm.getX(i),ny=norm.getY(i),nz=norm.getZ(i);p.push(x,y,z);n.push(nx,ny,nz);
     if(Math.abs(nx)>.5)uv.push(-Math.sign(nx)*z,y);else if(Math.abs(ny)>.5)uv.push(x,-Math.sign(ny)*z);else uv.push(Math.sign(nz)*x,y);
    }
    for(let i=0;i<g.index.count;i++)idx.push(start+g.index.getX(i));removeSource(o);
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeBoundingSphere();mesh(g,m,0,0,0);optimization.mergedBatches++;return;
  }
  const inst=new T.InstancedMesh(cube,m,list.length);
  for(let i=0;i<list.length;i++){const o=list[i],q=o.geometry.parameters;matrix.compose(o.position,quat,scale.set(q.width,q.height,q.depth));inst.setMatrixAt(i,matrix);removeSource(o);}
  inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=![M.mark,M.joint,M.drainSlot,M.patch].includes(m);inst.receiveShadow=true;scene.add(inst);optimization.instancedBatches++;
 }
 for(const [m,list] of byMaterial){
  if(list.length<90){createBatch(m,list);continue;}
  const cells=new Map();for(const o of list){const k=(o.position.x<0?0:1)+','+(o.position.z<-11?0:o.position.z>11?2:1);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(o);}
  if(cells.size<2){createBatch(m,list);continue;}
  for(const group of cells.values()){createBatch(m,group);optimization.spatialBatches++;}
 }
 // Clear build-only arrays; collision meshes remain referenced by the game and keep their geometry.
 draw.length=0;byMaterial.clear();
 let lastLOD=-Infinity,lastQuality=-1,lastScale=-1;
 scene.userData.updateMarketLOD=(camera,seconds,quality=1,renderScale=1,force=false)=>{
  if(!force&&quality===lastQuality&&renderScale===lastScale&&seconds-lastLOD<.18)return optimization.foliageActive;
  lastLOD=seconds;lastQuality=quality;lastScale=renderScale;let active=0;
  const p=camera.position||camera;
  for(const group of vegetationGroups){
   const {o,total,kind}=group,b=o.boundingSphere;
   const distance=Math.max(0,p.distanceTo(b.center)-b.radius);
   const near=quality>=2?15:quality===1?11:8,mid=quality>=2?30:quality===1?23:16;
   const ratio=kind==='sprig'?(distance<near?1:distance<mid?.88:.66):distance<near?1:distance<mid?.55:kind==='leaf'?.24:.20;
   const boost=renderScale<.9?(kind==='sprig'?.85:.65):1;
   const count=Math.max(1,Math.round(total*ratio*boost));
   o.count=count;active+=count;
  }
  optimization.foliageActive=active;return active;
 };
 scene.userData.marketOptimization=optimization;
 scene.userData.marketMaterialTargets={stone:[M.stone,M.planter],road:[M.road],pavers:[M.pavers],roof:[M.roof],wood:[M.wood,M.heroTimber]};
 scene.userData.compactPass={outerBuildings:outer,trucks:trucks.length,stairs:stairsList.length,arches:arches.length};return walls;
}
let interiorCache;
function interiorPlan(){
 if(interiorCache)return interiorCache;
 const n=navigation(),rooms=[],links=[];
 for(const b of buildings){
  const inside=p=>p[2]===36&&Math.abs(p[0]-b.x)<b.w/2-8&&Math.abs(p[1]-b.y)<b.d/2-8;
  const ids=n.map((p,i)=>inside(p)?i:-1).filter(i=>i>=0),allowed=new Set(ids);
  const remaining=new Set(ids);let components=[];
  while(remaining.size){const start=remaining.values().next().value,q=[start];remaining.delete(start);
   for(let i=0;i<q.length;i++)for(const [j,mode] of n[q[i]][4])if(mode===0&&allowed.has(j)&&remaining.delete(j))q.push(j);
   components.push(q);
  }
  components.sort((a,b)=>b.length-a.length);
  const local=interiorRooms.filter(r=>r.building===b.name),contains=(r,p)=>Math.abs(p[0]-r.x)<r.w/2&&Math.abs(p[1]-r.y)<r.d/2;
  const best=components.find(c=>local.every(r=>c.some(i=>contains(r,n[i]))))||[];
  for(const r of local)rooms.push({...r,nodes:ids.filter(i=>contains(r,n[i])).length,connected:best.some(i=>contains(r,n[i]))});
 }
 for(const p of partitions)for(const d of p.doors){const a=[d.x,p.y-26,36],b=[d.x,p.y+26,36];links.push({building:p.building,x:d.x,y:p.y,w:d.w,connected:free(a)&&free(b)&&connect(a,b)&&connect(b,a)});}
 return interiorCache={rooms,links,partitions,allConnected:rooms.every(r=>r.nodes>0&&r.connected)&&links.every(d=>d.connected)};
}

let tacticalCache;
function tacticalPlan(){
 if(tacticalCache)return tacticalCache;
 const n=navigation(),find=p=>n.findIndex(q=>q[0]===p[0]&&q[1]===p[1]&&q[2]===36);
 function path(a,b,allowed){
  const start=find(a),end=find(b);if(start<0||end<0||!allowed(n[start])||!allowed(n[end]))return null;
  const queue=[start],prev=new Map([[start,-1]]);
  for(let k=0;k<queue.length&&!prev.has(end);k++)for(const [v,mode] of n[queue[k]][4])if(mode===0&&n[v][2]===36&&allowed(n[v])&&!prev.has(v)){prev.set(v,queue[k]);queue.push(v);}
  if(!prev.has(end))return null;
  const points=[];for(let v=end;v!==-1;v=prev.get(v))points.push(n[v].slice(0,2));points.reverse();
  return {points,metres:Math.round(points.slice(1).reduce((d,p,i)=>d+Math.hypot(p[0]-points[i][0],p[1]-points[i][1]),0)/40*10)/10};
 }
 const specs=[['West service lane',[-960,-1240],[-960,1240],p=>p[0]<=-920],['Main street',[0,-1240],[0,1240],p=>Math.abs(p[0])<=200],['East service lane',[960,-1240],[960,1240],p=>p[0]>=920]];
 const lanes=specs.map(([name,a,b,ok])=>({name,...path(a,b,ok)}));
 const cross=[-1200,-480,200,1200].map((y,i)=>({name:['South arrival','Cafe / plaza','Market / restaurant','North service'][i],...path([-960,y],[960,y],p=>Math.abs(p[1]-y)<=80)}));
 // Building-specific through-routes: search stays inside the building's frontage-to-rear strip.
 const passages=buildings.map(b=>{
  const side=b.x<0?1:-1,edge=b.x+side*b.w/2,back=b.x-side*b.w/2;
  const allowed=p=>p[2]===36&&p[1]>=b.y-b.d/2+14&&p[1]<=b.y+b.d/2-14&&(p[0]-edge)*side<=130&&(p[0]-back)*side>=-100;
  const starts=n.map((p,i)=>allowed(p)&&(p[0]-edge)*side>=30?i:-1).filter(i=>i>=0);
  const ends=new Set(n.map((p,i)=>allowed(p)&&(p[0]-back)*side<=-30?i:-1).filter(i=>i>=0));
  const q=starts.slice(),prev=new Map(q.map(i=>[i,-1]));let end=-1;
  for(let k=0;k<q.length;k++){const i=q[k];if(ends.has(i)){end=i;break;}for(const [j,mode] of n[i][4])if(mode===0&&allowed(n[j])&&!prev.has(j)){prev.set(j,i);q.push(j);}}
  const points=[];for(let i=end;i!==-1;i=prev.get(i))points.push(n[i].slice(0,2));points.reverse();
  return {name:b.name,connected:points.length>0,points,metres:Math.round(points.slice(1).reduce((d,p,i)=>d+Math.hypot(p[0]-points[i][0],p[1]-points[i][1]),0)/40*10)/10};
 });
 // Verify the old straight street center is interrupted, but the full navigable street is connected.
 const centerBreaks=tacticalScreens.filter(q=>Math.abs(q.x)<q.w/2&&q.h>=72).length;
 // Ground-only route lengths from each dedicated team slot; calculated only for the plan/tests.
 const objectiveRoutes=objectiveSites.map(site=>{
  const distances={};for(const team of ['CT','T'])distances[team]=teamStarts[team].map(p=>path(p,site.p,()=>true)?.metres??null);
  const closest=Object.fromEntries(['CT','T'].map(team=>[team,Math.min(...distances[team].filter(Number.isFinite))]));
  const entryDirections=n[find(site.p)]?.[4].filter(([i,mode])=>mode===0&&n[i][2]===36).length||0;
  return {...site,distances,closest,entryDirections,freeNodes:n.filter(p=>p[2]===36&&Math.hypot(p[0]-site.p[0],p[1]-site.p[1])<=site.radius).length};
 });
 return tacticalCache={objectiveRoutes,teamStarts,districts,passages,centerBreaks,bounds:{x:X,y:Y},lanes,cross,shelters:tacticalShelters.map(q=>({...q})),screens:tacticalScreens.map(q=>({...q})),alleyLinks:alleyLinks.map(q=>({...q})),interior:interiorPlan(),buildings:buildings.map(({name,x,y,w,d,roof})=>({name,x,y,w,d,roof})),obstacles:S.filter(q=>q.b===0&&q.h>=18).map(({x,y,w,d,k,h})=>({x,y,w,d,k,h})),spawns:spawns.map(p=>p.slice(0,2)),ladders:rearLadders.map(l=>({name:l.name,point:l.route[0].slice(0,2)}))};
}
function diagnostics(){let n=navigation();return {area:3432,flat:true,buildings:buildings.length,trucks:trucks.length,stairs:stairsList.length,ladders:rearLadders.length,arches:arches.length,nodes:n.length,rawNodes:rawCount,spawns:spawns.length,roofAccess:buildings.filter(q=>q.roof).map(q=>({name:q.name,nodes:n.filter(p=>Math.abs(p[0]-q.x)<q.w/2&&Math.abs(p[1]-q.y)<q.d/2&&p[2]===156).length})),interiors:buildings.map(q=>({name:q.name,nodes:n.filter(p=>Math.abs(p[0]-q.x)<q.w/2-20&&Math.abs(p[1]-q.y)<q.d/2-20&&p[2]===36).length}))}}
return {id:'mountain-pass-compact',name:'Mountain Pass — Market District',label:'MOUNTAIN PASS · MARKET DISTRICT',type:'procedural',online:false,ladderRoutes:rearLadders.map(l=>l.route),mapView:{width:2160,height:2720,cx:0,cy:0},spawns,rescue:spawns.at(-1),extract:spawns[0],teamSide:(p,t)=>t==='CT'?p[1]<-650:p[1]>650,free,navigation,assets,build,diagnostics,tacticalPlan,interiorPlan,areaCallout,objectiveSites,teamStarts,zones};
})();
