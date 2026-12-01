// THE MOUNTAIN PASS — V81.2 connected urban circulation.
// Fictional resort district. Units: 40 game units/metre. Art, props and systems follow later.
export const mountainPass=(()=>{
const S=[],D=[],zones=[],landmarks=[],perimeter=[],shells=[],R=14,X=1560,Y=1760;
const naturalGround=(x,y)=>{let z=y<=-1040?0:y<-600?(y+1040)*96/440:y<=-120?96:y<440?96+(y+120)*96/560:y<=880?192:y<1320?192+(y-880)*96/440:288;
 // Natural side slopes, level building pads in the central district.
 let edge=Math.max(0,Math.abs(x)-1220)/340;z+=edge*(12*Math.sin(y/180)+20*Math.sin(y/390)+18);return Math.floor(z/4)*4;};
const trench=(x,y)=>x>=320&&x<=640&&y>=-1040&&y<=-120;
const ground=(x,y)=>trench(x,y)?0:naturalGround(x,y);
const add=(x,y,w,d,h,b,k='stone',walk=false)=>{let q={x,y,w,d,h,b,k,walk};S.push(q);return q};
const detail=(x,y,w,d,h,b,k)=>D.push({x,y,w,d,h,b,k});
const door=(x=0,w=108)=>[x,w,0,94],win=(x=0,w=72)=>[x,w,44,94];
function wall(x,y,len,axis,b,h,k,gaps=[]){let cursor=-len/2;function seg(a,c,z,hh){if(c-a>.01&&hh>.01)add(x+(axis==='x'?(a+c)/2:0),y+(axis==='y'?(a+c)/2:0),axis==='x'?c-a:12,axis==='y'?c-a:12,hh,b+z,k)}
for(const [at,w,lo,hi] of [...gaps].sort((a,b)=>a[0]-b[0])){let a=at-w/2,c=at+w/2;seg(cursor,a,0,h);seg(a,c,0,lo);seg(a,c,hi,h-hi);cursor=c}seg(cursor,len/2,0,h)}
function shell(x,y,w,d,b,h,k,o){shells.push({x,y,w,d,b,h,k,o});wall(x,y-d/2,w,'x',b,h,k,o.s||[]);wall(x,y+d/2,w,'x',b,h,k,o.n||[]);wall(x-w/2,y,d,'y',b,h,k,o.w||[]);wall(x+w/2,y,d,'y',b,h,k,o.e||[])}
function zone(name,x,y,w,d,z,kind){zones.push({name,x,y,w,d,z,kind});landmarks.push({name,x,y,z});}
function stairs(x,y,axis,dir,n,b,w=112,rise=12,tread=32){for(let i=0;i<n;i++)add(x+(axis==='x'?dir*i*tread:0),y+(axis==='y'?dir*i*tread:0),axis==='x'?tread:w,axis==='y'?tread:w,(i+1)*rise,b,'concrete',true)}
// Lower village: three unique footprints and sheltered courtyard. All shells have open access.
zone('Old Village',-440,-1390,970,480,0,'village');
shell(-740,-1390,284,268,0,112,'stone',{s:[door(-45)],n:[door(45)],e:[door()],w:[win()]});add(-740,-1390,302,286,8,112,'roof');
shell(-350,-1500,260,204,0,106,'plaster',{s:[door()],n:[door()],w:[door()],e:[win()]});add(-350,-1500,276,222,8,106,'roof');
shell(-160,-1230,252,180,0,104,'stone',{s:[door()],n:[door()],w:[door()],e:[win()]});add(-160,-1230,270,198,8,104,'roof');
wall(-740,-1390,246,'y',0,112,'plaster',[door(0,110)]);
add(-400,-1260,72,54,38,0,'wood');add(-570,-1230,48,76,36,0,'planter');
// Lower parking undercroft: built into the slope visually in phase 2; two open bays and stair access to roof.
zone('Parking Undercroft',720,-1350,620,440,0,'garage');
shell(720,-1350,540,340,0,104,'concrete',{s:[door(-130,164),door(130,164)],n:[door(0,150)],w:[door()],e:[door()]});
add(720,-1350,552,352,12,104,'concrete',true);
for(const x of [555,885])for(const y of [-1450,-1250])add(x,y,24,24,104,0,'concrete');
for(const y of [-1405,-1295])add(790,y,110,52,42,0,'vehicle');
stairs(132,-1350,'x',1,9,0,112,12,32);add(414,-1350,60,112,116,0,'concrete',true);
stairs(1320,-1350,'x',-1,9,0,112,12,32);add(1012,-1350,60,112,116,0,'concrete',true);
// Central plaza: distinct public space with fountain, arcade, and lateral connections.
zone('Central Plaza',-90,-370,600,360,96,'plaza');
add(-90,-370,140,140,34,96,'stone');detail(-90,-370,116,116,2,130,'water');add(-90,-370,34,34,62,96,'stone');
for(const [x,y,w,d] of [[-305,-490,104,38],[130,-265,104,38],[-310,-265,42,100],[135,-500,42,100]])add(x,y,w,d,39,96,'planter');
for(const x of [-260,-120,20,160])add(x,-180,16,16,110,96,'stone');
detail(-50,-180,490,60,8,206,'wood');
// Restaurant, with dining room, kitchen partition and terrace.
zone('Cliffside Restaurant',-940,-360,420,340,96,'restaurant');
shell(-940,-360,360,280,96,112,'plaster',{s:[door(-75),win(90)],n:[door(75),win(-90)],w:[door()],e:[door(0,120)]});add(-940,-360,388,308,10,208,'dark');
wall(-940,-360,252,'y',96,112,'plaster',[door(30,100)]);
add(-1040,-430,72,42,38,96,'wood');add(-845,-300,70,42,38,96,'wood');
detail(-1180,-360,116,240,4,96,'deck');
// Maintenance workshop: different roof, loading bay, service door, van.
zone('Maintenance Workshop',930,-350,460,350,96,'workshop');
shell(930,-350,370,260,96,124,'concrete',{s:[door(0,196)],n:[door(-70)],w:[door()],e:[win()]});add(930,-350,396,288,12,220,'dark');
add(1045,-415,90,34,42,96,'wood');add(775,-275,54,52,66,96,'wood');add(1170,-485,156,76,62,96,'vehicle');
// Hotel: lobby and two-level wing, with two external stair approaches.
zone('Mountain Hotel',-240,660,650,360,192,'hotel');
shell(-240,660,580,340,192,116,'hotel',{s:[door(-155),door(0,132),win(164)],n:[door(-150),door(120)],w:[door()],e:[door()]});
wall(-240,660,312,'y',192,116,'plaster',[door(-55,120)]);add(-240,660,580,340,8,304,'concrete',true);
shell(-240,660,580,340,312,112,'hotel',{s:[door(-155),win(0,116),win(155)],n:[door(-80,136),win(120)],w:[door()],e:[door()]});
wall(-240,660,310,'y',312,112,'plaster',[door(0,116)]);add(-240,660,614,368,12,424,'dark');
add(-240,448,580,84,8,304,'concrete',true);
stairs(-850,660,'x',1,9,192,120,12,32);add(-548,660,50,120,120,192,'concrete',true);
stairs(350,660,'x',-1,9,192,120,12,32);add(72,660,40,120,120,192,'concrete',true);
add(-400,590,100,46,36,192,'wood');add(-80,735,110,40,42,192,'wood');add(-390,720,72,45,32,312,'wood');add(-90,580,80,42,34,312,'wood');
// Pool/wellness terrace on hotel level. Basin to be sculpted in structural pass.
zone('Wellness Terrace',930,660,470,340,192,'pool');
add(940,660,372,230,8,192,'deck',true);add(940,660,218,104,3,200,'water',true);
for(const s of [-1,1]){add(940+s*114,660,10,114,7,200,'stone');add(940,660+s*57,238,10,7,200,'stone');add(940+s*150,660,38,64,28,200,'wood')}
// Resort extension: deliberately different open-frame footprint with accessible low platform.
zone('Resort Extension',-1010,680,350,340,192,'extension');
for(const x of [-1140,-880])for(const y of [560,800])add(x,y,22,22,108,192,'concrete');
add(-1010,680,300,260,8,300,'concrete',true);wall(-1150,680,240,'y',192,108,'concrete',[door()]);
stairs(-600,680,'x',-1,9,192,112,12,32);add(-866,680,32,112,116,192,'concrete',true);
add(-920,720,52,52,46,192,'wood');
// Summit station: large ticket hall and covered boarding platform, open rear access.
zone('Cable Station',-150,1510,800,370,288,'station');
shell(-150,1510,650,280,288,128,'station',{s:[door(-170,136),door(145,132)],n:[door(0,182)],w:[door()],e:[door()]});
wall(-150,1510,258,'y',288,128,'concrete',[door(0,128)]);add(-150,1510,680,314,12,416,'dark');
for(const x of [-400,-150,100])add(x,1700,16,16,112,288,'dark');detail(-150,1700,650,88,10,400,'dark');
add(-315,1560,100,42,40,288,'wood');add(60,1450,78,42,38,288,'wood');
// Covered skybridge: walkable elevated hotel-to-station route with a separate ground route below.
zone('Summit Connector',-320,1100,180,540,312,'bridge');
add(-320,1070,152,480,10,302,'concrete',true);
for(const x of [-396,-244]){
 wall(x,1070,480,'y',312,40,'dark',[]);
 for(let y=870;y<1300;y+=80)add(x,y,8,8,74,352,'dark');
 add(x,1070,3,480,74,352,'glass');
}
add(-320,1070,168,480,10,426,'dark');
for(const y of [906,1130])for(const x of [-396,-244]){let b=naturalGround(x,y);add(x,y,14,14,302-b,b,'concrete')}
add(-320,1326,152,32,10,290,'concrete',true);add(-320,1358,152,32,10,278,'concrete',true);
// Cut-and-cover service tunnel under the middle terrace, open at its lower end.
// Independent surface roads and underground floor are both represented in the nav graph.
add(480,-480,320,240,12,84,'concrete',true);
for(const x of [320,640])for(let y=-1020;y<=-140;y+=40){let h=Math.max(4,naturalGround(x,y+20),naturalGround(x,y-20));add(x,y,12,40,h,0,'concrete')}
for(let i=0;i<8;i++)add(480,-344+i*32,152,32,(i+1)*12,0,'concrete',true);
for(const x of [370,590]){add(x,-505,16,16,84,0,'concrete');add(x,-402,16,16,84,0,'concrete');}
for(let y=-575;y<=-380;y+=55)detail(480,y,72,8,2,81,'lamp');
detail(480,-720,18,100,1,0,'mark');detail(480,-835,18,100,1,0,'mark');
// Hotel reception, guest suites, and restaurant/service fit-out (physical structural placeholders).
wall(-240,700,290,'x',312,112,'plaster',[door(62,112)]);
wall(-390,695,180,'y',312,112,'plaster',[door(-25,100)]);
add(-455,615,58,92,30,312,'linen');add(-125,770,72,40,34,312,'wood');
add(-95,555,102,32,42,192,'wood');add(-455,760,42,64,30,192,'linen');
add(-1030,-270,96,34,40,96,'wood');add(-835,-420,62,36,34,96,'wood');
add(-690,-1450,58,38,42,0,'wood');add(-410,-1550,74,32,42,0,'wood');
add(-115,-1280,54,30,34,0,'wood');
add(1010,-285,52,34,52,96,'metal');add(825,-425,44,50,38,96,'metal');
// Changing pavilion with separate pedestrian entries; pool basin geometry remains a later phase.
shell(650,800,184,144,192,102,'plaster',{s:[door(0,112)],n:[door(0,112)],e:[win(0,68)],w:[door(0,104)]});
add(650,800,198,158,8,294,'dark');add(588,832,26,38,30,192,'wood');
// Low parapets along upper floors, leaving stair and door access intact.
for(const [x,y,w,d,b] of [[720,-1518,540,10,116],[720,-1182,540,10,116],[-1010,550,300,10,308],[-1010,810,300,10,308],[-240,408,580,10,312]])add(x,y,w,d,32,b,'dark');

// Western trail and eastern road connect every ground terrace.
zone('Forest Trail',-1380,0,260,2800,96,'trail');zone('Mountain Road',1370,0,250,2800,96,'road');
// Retaining walls follow contour edges with continuous openings; do not cut off routes.
for(const [y,a,b] of [[-600,-1180,-680],[-600,-480,-220],[-600,210,610],[-120,-1130,-740],[-120,-440,-180],[-120,170,520],[440,-1180,-820],[440,-640,-460],[440,350,650],[880,-1200,-780],[880,-420,-130],[880,180,550],[1320,-1150,-730],[1320,200,620]])wall((a+b)/2,y,b-a,'x',ground(0,y),42,'stone');
for(const [x,y,w,d] of [[-1330,-800,54,70],[-1390,-230,72,62],[-1320,230,64,54],[-1400,975,70,70],[1240,1000,84,54],[1200,-800,62,52],[-1110,1450,80,62],[-760,1050,80,64]])add(x,y,w,d,52,ground(x,y),'rock');
// District enclosure: solid masonry boundaries plus a continuous non-playable city shell.
// Existing roads and the forest trail remain walkable inside the district.
for(const side of [-1,1]){
 for(let y=-1720;y<=1720;y+=80){let b=Math.min(naturalGround(side*1548,y-40),naturalGround(side*1548,y),naturalGround(side*1548,y+40))-12;add(side*1552,y,16,80,132,b,'stone');}
 for(let x=-1520;x<=1520;x+=80){let b=Math.min(naturalGround(x-40,side*1748),naturalGround(x,side*1748),naturalGround(x+40,side*1748))-12;add(x,side*1752,80,16,132,b,'stone');}
}
// Four sides of the surrounding village: varied widths, setbacks, heights and rooflines.
// These buildings are scenery, not playable interiors; the physical boundary is inside them.
function frontage(side,start,end,seed){let a=start,i=0;while(a<end-1){let w=Math.min([224,280,192,320,256][(i+seed)%5],end-a),u=a+w/2,depth=[220,288,260][(i+seed)%3],setback=[24,52,16,70][(i+seed)%4],h=[204,296,244,336,232][(i+seed)%5],vertical=side==='east'||side==='west',sign=side==='east'||side==='north'?1:-1,edge=vertical?X:Y,normal=sign*(edge+setback+depth/2),x=vertical?normal:u,y=vertical?u:normal;
 let b=naturalGround(vertical?sign*X:u,vertical?u:sign*Y)-24;
 perimeter.push({side,x,y,w,d:depth,h,b,setback,vertical,sign,style:(i+seed)%5});a+=w;i++;}}
frontage('west',-Y-220,Y+220,1);frontage('east',-Y-220,Y+220,3);frontage('south',-X,X,0);frontage('north',-X,X,2);
// Urban surface masterplan. Coordinates follow the existing walkable terrain;
// no change to structural collision, steps, underground floor or elevated bridge.
const streets=[
 {name:'Mountain Avenue',kind:'road',width:168,points:[[1250,-1740],[1260,-1460],[1250,-1100],[1190,-760],[1270,-530],[1280,-160],[1210,180],[1250,480],[1300,860],[1230,1180],[1260,1735]]},
 {name:'Village High Street',kind:'road',width:112,points:[[-1470,-1650],[-850,-1650],[-400,-1690],[80,-1650],[420,-1650],[1020,-1650],[1260,-1460]]},
 {name:'Plaza Avenue',kind:'road',width:124,points:[[-1260,-570],[-800,-575],[-360,-550],[100,-550],[480,-480],[760,-540],[1000,-540],[1270,-530]]},
 {name:'Hotel Approach',kind:'road',width:132,points:[[-1240,365],[-800,350],[-400,340],[80,350],[400,350],[840,375],[1250,480]]},
 {name:'Summit Forecourt',kind:'road',width:132,points:[[-1250,1260],[-800,1230],[-450,1220],[-50,1260],[400,1250],[850,1220],[1230,1180]]},
 {name:'Central Promenade',kind:'pavers',width:106,points:[[100,-1650],[90,-1220],[100,-850],[90,-550],[70,-170],[120,150],[180,350],[210,620],[120,900],[95,1130],[100,1260]]},
 {name:'Village Courtyard Lane',kind:'pavers',width:76,points:[[-1060,-1650],[-1060,-1380],[-1030,-1140],[-640,-1100],[-400,-1060],[90,-1050]]},
 {name:'Restaurant Service Lane',kind:'pavers',width:80,points:[[-1240,-570],[-1240,-150],[-1040,-100],[-750,-100],[-640,80],[-640,350]]},
 {name:'Workshop Access',kind:'road',width:88,points:[[1000,-540],[1175,-490],[1175,-180],[1030,-115],[750,-115],[700,120],[840,375]]},
 {name:'Wellness Drive',kind:'pavers',width:98,points:[[840,375],[740,485],[750,620],[780,940],[1100,970],[1300,860]]},
 {name:'Extension Walk',kind:'pavers',width:82,points:[[-1240,365],[-1240,900],[-1050,1000],[-740,1000],[-450,1220]]},
 {name:'Station Drop-off',kind:'road',width:102,points:[[850,1220],[800,1460],[540,1560],[540,1700],[110,1710]]},
 {name:'Forest Footpath',kind:'trail',width:68,points:[[-1390,-1600],[-1380,-1200],[-1440,-850],[-1370,-570],[-1420,-120],[-1380,260],[-1420,680],[-1350,1000],[-1390,1450]]}
];
const courts=[
 {x:-450,y:-1400,w:1040,d:540,k:'pavers'}, {x:720,y:-1550,w:680,d:200,k:'road'},
 {x:-90,y:-370,w:680,d:400,k:'pavers'},{x:-940,y:-350,w:530,d:380,k:'pavers'},
 {x:950,y:-370,w:510,d:370,k:'concrete'},{x:-240,y:445,w:740,d:150,k:'pavers'},
 {x:940,y:660,w:520,d:380,k:'pavers'},{x:-1010,y:680,w:460,d:450,k:'concrete'},
 {x:-150,y:1510,w:890,d:410,k:'pavers'},{x:700,y:1470,w:420,d:280,k:'road'},
 {x:-590,y:190,w:620,d:290,k:'pavers'},{x:940,y:160,w:400,d:300,k:'concrete'}
];
function streetDistance(s,x,y){let best=Infinity;for(let i=1;i<s.points.length;i++){const [ax,ay]=s.points[i-1],[bx,by]=s.points[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));best=Math.min(best,Math.hypot(x-ax-t*dx,y-ay-t*dy));}return best;}
function paving(x,y,upper=false){
 if(trench(x,y)&&!upper)return 'concrete';
 let closest=null,dist=Infinity;for(const s of streets){const d=streetDistance(s,x,y)-s.width/2;if(d<dist){dist=d;closest=s;}}
 if(closest&&dist<0)return closest.kind;
 if(closest&&dist<28&&closest.kind!=='trail')return 'sidewalk';
 for(const q of courts)if(Math.abs(x-q.x)<q.w/2&&Math.abs(y-q.y)<q.d/2)return q.k;
 // Compact blocks of stone hardscape between the major buildings; keep planted pockets
 // and a continuous western green belt instead of a site-wide lawn.
 const garden=(x<-1220)||(x>1370)||(x<-720&&y>-1100&&y<-730)||(x>690&&x<1120&&y>-1100&&y<-720)||(x>-750&&x<-300&&y>980&&y<1180)||(x>250&&x<730&&y>880&&y<1110);
 if(garden)return 'grass';
 if(Math.abs(x)<1160&&Math.abs(y)<1710)return 'pavers';
 return 'grass';
}
function surfaceStats(){const counts={};let total=0;for(let x=-X+10;x<X;x+=20)for(let y=-Y+10;y<Y;y+=20){const k=paving(x,y);counts[k]=(counts[k]||0)+1;total++;}return {streets:streets.length,courts:courts.length,pavedPercent:Math.round(100*(total-(counts.grass||0)-(counts.trail||0))/total),counts,total};}
// Index all collision volumes in spatial buckets.
const buckets=new Map(),B=128;
for(const q of S)for(let i=Math.floor((q.x-q.w/2-R)/B);i<=Math.floor((q.x+q.w/2+R)/B);i++)for(let j=Math.floor((q.y-q.d/2-R)/B);j<=Math.floor((q.y+q.d/2+R)/B);j++){let k=i+','+j;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(q)}
const near=(x,y)=>buckets.get(Math.floor(x/B)+','+Math.floor(y/B))||[],over=(q,x,y)=>Math.abs(x-q.x)<q.w/2+R&&Math.abs(y-q.y)<q.d/2+R;
function free(p,duck=false){if(p.length!==3||!p.every(Number.isFinite))return false;let [x,y,z]=p;if(Math.abs(x)>X||Math.abs(y)>Y||z<ground(x,y)+36||z>580)return false;return !near(x,y).some(q=>over(q,x,y)&&z-36<q.b+q.h-.0001&&z+(duck?15:36)>q.b+.0001)}
function surfaces(x,y){const v=new Set([ground(x,y)+36]);for(const q of near(x,y))if(q.walk&&over(q,x,y))v.add(q.b+q.h+36);return [...v].filter(z=>free([x,y,z])&&!free([x,y,z-1]))}
function move(p,x,y){for(let h=0;h<=18;h++){let z=p[2]+h;if(!free([x,y,z]))continue;if(h&&!free([p[0],p[1],z]))break;while(z>p[2]-25&&free([x,y,z-1]))z--;return z>p[2]-25?[x,y,z]:null}return null}
function connect(a,b){let p=a.slice(0,3),n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/5);for(let i=1;i<=n;i++){p=move(p,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(!p)return false}return Math.abs(p[2]-b[2])<=1}
let cache,rawCount=0;
function navigation(){if(cache)return cache;const nodes=[],by=new Map(),s=40;for(let x=-1520;x<=1520;x+=s)for(let y=-1720;y<=1720;y+=s)for(const z of surfaces(x,y)){let k=x+','+y;if(!by.has(k))by.set(k,[]);by.get(k).push(nodes.length);nodes.push([x,y,z,0,[]])}
for(let i=0;i<nodes.length;i++){const a=nodes[i];for(const [dx,dy] of [[s,0],[0,s]])for(const j of by.get((a[0]+dx)+','+(a[1]+dy))||[]){const b=nodes[j];if(Math.abs(a[2]-b[2])<=24&&connect(a,b)&&connect(b,a)){a[4].push([j,0]);b[4].push([i,0])}}}
rawCount=nodes.length;let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(const [j] of nodes[q[i]][4])if(!seen.has(j)){seen.add(j);q.push(j)}let remap=new Map(q.map((n,i)=>[n,i]));return cache=q.map(i=>[...nodes[i].slice(0,4),nodes[i][4].filter(([j])=>remap.has(j)).map(([j,m])=>[remap.get(j),m])])}
const spawns=[[-1190,-1550],[70,-1550],[1350,-1500],[-1180,-870],[1250,-850],[-560,-420],[550,-350],[-1250,260],[1250,300],[-650,950],[780,1030],[-900,1480],[400,1480],[1300,1500]].map(([x,y])=>[x,y,ground(x,y)+36]).filter(p=>free(p)&&!free([p[0],p[1],p[2]-1]));
function assets(){let mapcells=[];for(let x=-1520;x<=1520;x+=80)for(let y=-1720;y<=1720;y+=80)if(surfaces(x,y).length)mapcells.push([x,y,false]);return {start:spawns[0],textures:[],groups:[],atlases:[],ladders:[],brushes:[],crouchBrushes:[],planes:'',clips:'',head:-1,crouchHead:-1,mapcells}}
function build(T,scene){const walls=[],M={},mat=(c,e={})=>new T.MeshStandardMaterial({color:c,roughness:.86,...e});
Object.assign(M,{stone:mat(0x9e9583),plaster:mat(0xbfb7a4),hotel:mat(0xb6a58b),station:mat(0x9dadae),concrete:mat(0x969b98),dark:mat(0x343c3b),roof:mat(0x975d47),wood:mat(0x86654c),deck:mat(0xa58a66),water:mat(0x438d99,{roughness:.22,metalness:.15}),planter:mat(0x8d8a72),rock:mat(0x7f8278),vehicle:mat(0x8a9698),linen:mat(0xc9c2b2),metal:mat(0x555e60,{metalness:.55}),lamp:mat(0xffe2b1,{emissive:0xffc074,emissiveIntensity:.7}),mark:mat(0xe1ce96),facadeA:mat(0xb8a68f),facadeB:mat(0xc9c2b2),facadeC:mat(0x9d9c8b),facadeD:mat(0xa99c89),facadeE:mat(0xd0bda0),recess:mat(0x34464a,{roughness:.36}),shutter:mat(0x526653),limestone:mat(0xc1b49c),bronze:mat(0x4b4942,{metalness:.65,roughness:.33}),oak:mat(0x8d6242),tile:mat(0x985c43),soffit:mat(0xb49a79),ceiling:mat(0xe3ded2),roofEdge:mat(0x423d36),glass:new T.MeshPhysicalMaterial({color:0x9ec4cc,roughness:.12,transparent:true,opacity:.20,depthWrite:false,side:T.DoubleSide}),road:mat(0x535653),pavers:mat(0x969083),sidewalk:mat(0xb8b4a7),lanePaint:mat(0xe5dfc7),trail:mat(0x9b8b6e),grass:mat(0x78815a,{vertexColors:true})});
function mesh(g,m,x=0,y=0,z=0,collision=false){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=collision&&!m.transparent;o.receiveShadow=true;scene.add(o);if(collision)walls.push(o);return o}
function box(q,collision=true){return mesh(new T.BoxGeometry(q.w/40,q.h/40,q.d/40),M[q.k],q.x/40,(q.b+q.h/2)/40,-q.y/40,collision)}
// One ground mesh with material groups instead of competing overlapping road ribbons.
// 20-unit (0.5 m) cells follow the original height function; the trench remains open.
const bins=new Map();function tile(kind,x,y,step,zfunc){if(!bins.has(kind))bins.set(kind,{p:[],uv:[],color:[],idx:[]});let b=bins.get(kind),k=b.p.length/3;
 for(const [xx,yy] of [[x,y],[x+step,y],[x+step,y+step],[x,y+step]]){b.p.push(xx/40,zfunc(xx,yy)/40,-yy/40);b.uv.push(xx/80,yy/80);let v=.91+.05*Math.sin(xx*.014+yy*.009)+.03*Math.sin(yy*.037-xx*.023);b.color.push(v,v,v);}b.idx.push(k,k+1,k+2,k,k+2,k+3);}
for(let y=-Y;y<Y;y+=20)for(let x=-X;x<X;x+=20){let cut=trench(x+10,y+10),k=paving(x+10,y+10);tile(k,x,y,20,cut?()=>0:naturalGround);}
for(const [kind,b] of bins){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setAttribute('color',new T.Float32BufferAttribute(b.color,3));g.setIndex(b.idx);g.computeVertexNormals();mesh(g,M[kind],0,0,0,true);}
 // Asphalt over the existing service-tunnel roof, not across the underground opening.
for(let x=320;x<640;x+=20)for(let y=-600;y<-360;y+=20){const k=paving(x+10,y+10,true);if(k==='grass')continue;box({x:x+10,y:y+10,w:20,d:20,h:.12,b:96.1,k},false);}
 // Surface paint follows terrain and skips building footprints, physical obstacles and open trench.
const paint={p:[],idx:[]};
function groundMark(x,y,dx,dy,w,length){
 const ux=dx,uy=dy,nx=-uy,ny=ux,k=paint.p.length/3;
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+ux*a*length/2+nx*b*w/2,y+uy*a*length/2+ny*b*w/2]);
 if(corners.some(([xx,yy])=>Math.abs(xx)>X-18||Math.abs(yy)>Y-18||trench(xx,yy)||paving(xx,yy)!=='road'||shells.some(q=>q.b<=ground(xx,yy)+8&&Math.abs(xx-q.x)<q.w/2+8&&Math.abs(yy-q.y)<q.d/2+8)||near(xx,yy).some(q=>over(q,xx,yy)&&q.b<ground(xx,yy)+8&&q.b+q.h>ground(xx,yy)+3)))return;
 for(const [xx,yy] of corners)paint.p.push(xx/40,(naturalGround(xx,yy)+1.4)/40,-yy/40);
 paint.idx.push(k,k+1,k+2,k,k+2,k+3);
}
for(const s of streets.filter(s=>s.kind==='road'&&s.width>=100))for(let i=1;i<s.points.length;i++){const [a,b]=s.points[i-1],[c,d]=s.points[i],l=Math.hypot(c-a,d-b),dx=(c-a)/l,dy=(d-b)/l;for(let t=32;t<l-32;t+=96)groundMark(a+dx*t,b+dy*t,dx,dy,3,44);}
 // Crosswalks at the main avenue junctions and summit forecourt.
for(const [x,y] of [[1250,-1110],[1260,-265],[1240,240],[1270,760],[1240,1370]])for(let i=-3;i<=3;i++)groundMark(x+i*16,y,0,1,8,35);
 // Winding roadside lane markings and parking bays.
for(let x=560;x<=900;x+=68)groundMark(x,-1570,0,1,3,68);
if(paint.p.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(paint.p,3));g.setIndex(paint.idx);g.computeVertexNormals();mesh(g,M.lanePaint);}
scene.userData.mountainCirculation=surfaceStats();
for(const q of S)box(q);for(const q of D)box(q,false);
// V81 architecture layer: unique roof forms, modeled reveals and facade articulation.
// The underlying collision shells are deliberately unchanged.
let architecturalParts=0;
function artBox(x,y,w,d,h,b,k){architecturalParts++;return box({x,y,w,d,h,b,k},false)}
function gable(x,y,w,d,b,rise,k='tile'){
 // Closed triangular prism, with separate roof surfaces and gable-end masonry.
 const P=[-w/2,0,-d/2,w/2,0,-d/2,0,rise,-d/2,-w/2,0,d/2,w/2,0,d/2,0,rise,d/2].map(v=>v/40);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4,0,1,4,0,4,3]);g.computeVertexNormals();let o=mesh(g,M.limestone,x/40,b/40,-y/40);o.castShadow=true;
 const angle=Math.atan2(rise,w/2),span=Math.hypot(w/2,rise)+8;
 for(const s of [-1,1]){let o=mesh(new T.BoxGeometry(span/40,.13,(d+14)/40),M[k],(x+s*w/4)/40,(b+rise/2+3)/40,-y/40);o.rotation.z=-s*angle;o.castShadow=true;}
 artBox(x,y,9,d+18,7,b+rise+3,'roofEdge');architecturalParts+=3;
}
function facade(q,side){
 const vertical=side==='w'||side==='e',sign=side==='n'||side==='e'?1:-1,len=vertical?q.d:q.w,edge=(vertical?q.x:q.y)+sign*(vertical?q.w:q.d)/2;
 const along=vertical?q.y:q.x;
 const place=(u,off,w,d,h,b,k)=>artBox(vertical?edge+sign*off:along+u,vertical?along+u:edge+sign*off,vertical?d:w,vertical?w:d,h,b,k);
 const gaps=q.o[side]||[],modern=['hotel','station','concrete'].includes(q.k),frame=modern?'bronze':'limestone';
 // Roof edge and plinth strips split at entrances so no doorway is visually blocked.
 place(0,9,len+14,6,5,q.b+q.h-7,modern?'roofEdge':'limestone');
 let cursor=-len/2;for(const [u,w,lo,hi] of [...gaps].sort((a,b)=>a[0]-b[0])){let left=u-w/2,right=u+w/2;if(left>cursor&&lo===0)place((cursor+left)/2,7,left-cursor,3,12,q.b,'limestone');if(lo===0)cursor=right;
  // Outer trim, reveal, lintel and projecting sill. Keep the aperture clear.
  for(const s of [-1,1]){place(u+s*(w/2+3),8,6,7,hi-lo+6,q.b+lo-2,frame);place(u+s*(w/2+1),0,2,13,hi-lo,q.b+lo,modern?'dark':'soffit');}
  place(u,8,w+12,7,6,q.b+hi,frame);
  if(lo>0){place(u,11,w+16,14,4,q.b+lo-4,'limestone');if(!modern){for(const s of [-1,1])place(u+s*(w/2+12),12,13,3,hi-lo,q.b+lo,'shutter');}}
  else if(q.k==='hotel'||q.k==='station'){place(u,9,w+18,8,5,q.b+hi+9,'oak');}
 }
 if(cursor<len/2)place((cursor+len/2)/2,7,len/2-cursor,3,12,q.b,'limestone');
 // Modern vertical fins in solid wall intervals only, with room for all existing openings.
 if(modern){for(let u=-len/2+22;u<len/2-15;u+=32){if(gaps.some(([a,w])=>Math.abs(a-u)<w/2+11))continue;place(u,10,4,8,q.h-25,q.b+14,q.k==='hotel'?'oak':'bronze');}}
 else for(const u of [-len/2+8,len/2-8])for(let z=16;z<q.h-12;z+=20)place(u,8,17,5,12,q.b+z,'limestone');
}
for(const q of shells){for(const side of ['s','n','w','e'])facade(q,side);
 // Ceiling-level beams and inset luminaires, above the walking envelope.
 const top=q.b+q.h;for(let x=q.x-q.w/2+35;x<q.x+q.w/2-20;x+=96){artBox(x,q.y,5,q.d-24,3,top-7,q.k==='hotel'?'oak':'ceiling');artBox(x,q.y,28,8,2,top-10,'lamp');}
 if(q.b===0&&q.x<0)gable(q.x,q.y,q.w+10,q.d+10,top+8,36+(Math.abs(q.x)%3)*8);
}
// Hotel: deep timber soffit, dark cantilever edge, upper-level balcony rhythm.
// The overhangs sit above openings; no added supports inside walkways.
artBox(-240,478,614,48,5,299,'soffit');artBox(-240,469,628,8,10,306,'roofEdge');
artBox(-240,660,636,386,7,436,'roofEdge');
for(let x=-510;x<=30;x+=36)artBox(x,478,4,48,3,296,'oak');
for(let x=-510;x<=30;x+=38)artBox(x,408,3,7,26,314,'bronze');
// Station: folded canopy with expressed ribs, boarding signage support and roof lantern.
artBox(-150,1695,682,102,5,405,'soffit');for(let x=-456;x<=156;x+=51)artBox(x,1695,5,104,6,399,'bronze');
artBox(-150,1510,530,50,18,428,'roofEdge');artBox(-150,1510,526,42,15,446,'recess');
for(let x=-390;x<=90;x+=80)artBox(x,1510,4,48,18,446,'bronze');
// Distinct roof profiles for the restaurant and industrial workshop.
artBox(-940,-360,398,318,5,218,'roofEdge');for(let y=-480;y<=-240;y+=40)artBox(-1128,y,20,4,4,211,'oak');
gable(930,-350,396,288,232,30,'metal');
for(let x=770;x<=1090;x+=40)artBox(x,-490,3,8,18,192,'bronze');
// Skybridge structural frames and overhead service tunnel soffit.
for(let y=870;y<=1270;y+=80){artBox(-320,y,164,7,8,418,'bronze');artBox(-320,y,146,12,2,416,'lamp');}
for(let y=-570;y<=-390;y+=60){artBox(480,y,310,5,3,81,'metal');}
// Central plaza arcade: beam end details and stone capital blocks.
for(const x of [-260,-120,20,160]){artBox(x,-180,23,23,7,198,'limestone');artBox(x,-180,24,24,7,96,'limestone');}
scene.userData.mountainArchitecture={shells:shells.length,parts:architecturalParts};
// Build the visible street walls as a layered facade rather than a flat fence.
// Local coordinates: u along the street, v outward from the inward-facing facade.
for(const q of perimeter){
 const {x,y,w,d,h,b,vertical,sign,style}=q,face=['facadeA','facadeB','facadeC','facadeD','facadeE'][style];
 const part=(u,v,ww,dd,hh,z,k)=>box({x:x+(vertical?sign*v:u),y:y+(vertical?u:sign*v),w:vertical?dd:ww,d:vertical?ww:dd,h:hh,b:b+z,k},false);
 part(0,0,w-2,d,h,0,face);
 part(0,-d/2+4,w,14,28,0,'stone'); // stone base
 const floor=94,n=Math.max(2,Math.floor((w-20)/64));
 for(let z=50;z<h-20;z+=floor){
  for(let i=0;i<n;i++){let u=(i-(n-1)/2)*(w-26)/n,ww=Math.min(43,(w-26)/n-8);
   part(u,-d/2-2,ww+10,6,58,z-4,'stone');
   part(u,-d/2-6,ww,3,50,z,'recess');
   part(u,-d/2-9,3,3,50,z,'dark');part(u,-d/2-8,ww,3,3,z+24,'dark');
   part(u,-d/2-10,ww+14,12,5,z-5,'stone');
   if(style===0||style===4){for(const s of [-1,1])part(u+s*(ww/2+7),-d/2-6,10,4,50,z,'shutter');}
   if(z>100&&style===2&&i%2===0){part(u,-d/2-25,ww+25,48,6,z-10,'concrete');part(u,-d/2-48,ww+25,4,24,z-4,'dark');}
  }
  if(z>50)part(0,-d/2-3,w,8,5,z-17,'stone');
 }
 // Shopfront and residential entry below the first floor.
 if(style===1||style===3){part(0,-d/2-4,w*.75,6,42,5,'recess');part(0,-d/2-17,w*.84,32,7,50,'dark');for(let i=1;i<4;i++)part(-w*.375+w*.75*i/4,-d/2-9,4,4,42,5,'dark');}
 else{part(0,-d/2-5,38,5,46,0,'dark');part(0,-d/2-9,48,9,6,45,'stone');}
 part(0,0,w+12,d+12,10,h,'dark');
 if(style===0||style===4){ // pitched roofs instead of a single repeated flat silhouette
  const roofMat=M.roof,angle=.35;for(const s of [-1,1]){const g=new T.BoxGeometry((w+18)/40,.16,(d/2+12)/40/Math.cos(angle));let o=mesh(g,roofMat,x/40,(b+h+12+d*.25*Math.tan(angle))/40,-y/40);if(vertical){o.rotation.y=Math.PI/2;o.position.x+=sign*s*d/160;o.rotation.z=0;o.rotateX(s*angle*sign);}else{o.position.z-=sign*s*d/160;o.rotation.x=s*angle*sign;} }
 }else{part(0,0,w*.53,d*.52,32,h+10,face);part(0,0,w*.57,d*.56,5,h+42,'dark');}
}
// Continuous ground apron behind the masonry; no visible void through alley gaps.
for(const side of [-1,1]){box({x:side*(X+210),y:0,w:420,d:2*Y+800,h:28,b:-28,k:'stone'},false);box({x:0,y:side*(Y+210),w:2*X+800,d:420,h:28,b:-28,k:'stone'},false);}
// Building names are mounted on architectural surfaces instead of floating in open space.
for(const z of landmarks){const q=shells.find(q=>q.x===z.x&&q.y===z.y&&q.b===z.z)||shells.find(q=>Math.abs(q.x-z.x)<60&&Math.abs(q.y-z.y)<60&&q.b===z.z);
 if(!q)continue;let c=document.createElement('canvas');c.width=512;c.height=96;let ctx=c.getContext('2d');ctx.fillStyle='#293533';ctx.fillRect(0,0,512,96);ctx.fillStyle='#ede3cf';ctx.font='bold 32px sans-serif';ctx.textAlign='center';ctx.fillText(z.name.toUpperCase(),256,59,480);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;let m=new T.MeshBasicMaterial({map:t,side:T.DoubleSide});mesh(new T.PlaneGeometry(Math.min(4,q.w/40*.7),.27),m,q.x/40,(q.b+q.h-10)/40,-(q.y-q.d/2-13)/40);}
// Static structural render batches: raycast meshes remain separate, but are not drawn twice.
const batches=new Map();for(const o of [...scene.children]){if(!o.isMesh||o.geometry.type!=='BoxGeometry'||o.material.transparent||Math.abs(o.rotation.x)+Math.abs(o.rotation.y)+Math.abs(o.rotation.z)>.001)continue;o.updateMatrixWorld(true);let a=batches.get(o.material);if(!a){a=[];batches.set(o.material,a)}a.push(o);}
const unit=new T.BoxGeometry(1,1,1),mx=new T.Matrix4(),scale=new T.Vector3(),pos=new T.Vector3(),rot=new T.Quaternion();
for(const [m,list] of batches){const inst=new T.InstancedMesh(unit,m,list.length);for(let i=0;i<list.length;i++){const o=list[i],q=o.geometry.parameters;scale.set(q.width,q.height,q.depth);mx.compose(pos.copy(o.position),rot.copy(o.quaternion),scale);inst.setMatrixAt(i,mx);scene.remove(o)}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.castShadow=true;inst.receiveShadow=true;scene.add(inst)}
// Neutral scenic horizon for the structural preview. Photography can replace this whole group.
const horizon=new T.Group();scene.add(horizon);scene.userData.cedarPhotoFallback=horizon;
for(let layer=0;layer<3;layer++){let vertices=[],colors=[],ix=[],N=128,K=8,r0=57+layer*31,r1=r0+52,base=new T.Color([0x536653,0x71827a,0x8c9da3][layer]);for(let j=0;j<=K;j++){let t=j/K;for(let i=0;i<=N;i++){let a=i/N*Math.PI*2,rad=r0+(r1-r0)*t,h=-4+Math.sin(Math.PI*t)*((13+layer*5)*(1+.23*Math.sin(a*5+layer)+.14*Math.sin(a*11-layer)));vertices.push(rad*Math.cos(a),h,rad*Math.sin(a));let color=base.clone().multiplyScalar(.88+.12*Math.sin(a*9+j));colors.push(color.r,color.g,color.b)}}for(let j=0;j<K;j++)for(let i=0;i<N;i++){let n=j*(N+1)+i;ix.push(n,n+N+1,n+1,n+1,n+N+1,n+N+2)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ix);g.computeVertexNormals();horizon.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide})));}
return walls}
function diagnostics(){const n=navigation();let counts=Object.fromEntries(zones.map(q=>[q.name,n.filter(p=>Math.abs(p[0]-q.x)<q.w/2&&Math.abs(p[1]-q.y)<q.d/2).length]));return {circulation:surfaceStats(),architecturalShells:shells.length,perimeterBuildings:perimeter.length,nodes:n.length,rawNodes:rawCount,edges:n.reduce((a,p)=>a+p[4].length,0),zones:counts,spawns:spawns.length,hotelUpper:n.filter(p=>Math.abs(p[0]+240)<260&&Math.abs(p[1]-660)<145&&p[2]===348).length,extensionUpper:n.filter(p=>Math.abs(p[0]+1010)<150&&Math.abs(p[1]-680)<130&&p[2]===344).length,bridge:n.filter(p=>Math.abs(p[0]+320)<65&&p[1]>860&&p[1]<1300&&p[2]===348).length,tunnel:n.filter(p=>p[0]>340&&p[0]<620&&p[1]>-595&&p[1]<-365&&p[2]===36).length,tunnelRoof:n.filter(p=>p[0]>340&&p[0]<620&&p[1]>-595&&p[1]<-365&&p[2]===132).length,changing:n.filter(p=>Math.abs(p[0]-650)<65&&Math.abs(p[1]-800)<50&&p[2]===228).length,parkingRoof:n.filter(p=>Math.abs(p[0]-720)<250&&Math.abs(p[1]+1350)<150&&p[2]===152).length,levels:[0,96,192,288].map(z=>n.filter(p=>p[2]===z+36).length)}}
return {id:'mountain-pass',name:'The Mountain Pass',label:'THE MOUNTAIN PASS',type:'procedural',online:false,mapView:{width:3200,height:3600,cx:0,cy:0},spawns,rescue:spawns.at(-1),extract:spawns[0],teamSide:(p,t)=>t==='CT'?p[1]<-900:p[1]>900,free,navigation,assets,build,diagnostics,zones};
})();
