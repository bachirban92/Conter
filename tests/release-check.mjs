// Run with: node tests/release-check.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=Object.fromEntries(['control-mode.js','performance-monitor.js','market-models.js','market-calibration.js','market-render.js','market-assets.js','market-inspect.js','market-inspect.html','compact-pass.js','mountain-pass.js','cedar-photo.js','cedar-art.js','cedar-lighting.js','cedar-ridge.js','map-registry.js','game.js','bootstrap.js','multiplayer.js','index.html','maps.html'].map(p=>[p,readFileSync(new URL('../'+p,import.meta.url),'utf8')]));
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
for(const p of Object.keys(files).filter(p=>p.endsWith('.js')))new AsyncFunction(files[p].replace(/^import .*$/gm,'').replace(/^export /gm,'').replaceAll('import.meta.url',"'https://example.invalid/script.js'"));
const registry=new Function(files['compact-pass.js'].replace(/^export /gm,'')+'\n'+files['mountain-pass.js'].replace(/^export /gm,'')+'\n'+files['cedar-ridge.js'].replace(/^export /gm,'')+'\n'+files['map-registry.js'].replace(/^import .*$/gm,'').replace(/^export /gm,'')+';return {assault,beirut,cedarRidge,mountainPass,compactPass,selectMap,validateMap};')();
assert.equal(registry.selectMap().id,'assault');
assert.ok(registry.validateMap(registry.assault).spawns>0);
assert.equal((files['maps.html'].match(/<article class="tile">/g)||[]).length,5);
const nav=registry.validateMap(registry.beirut);assert.equal(nav.nodes,nav.reachable);
assert.ok(files['maps.html'].includes('map=old-beirut'));
assert.ok(files['maps.html'].includes('map=assault'));
assert.ok(files['game.js'].includes('return {map:mapConfig.id,p:'));
assert.ok(files['multiplayer.js'].includes('p_map:map'));
const cedar=registry.validateMap(registry.cedarRidge);assert.equal(cedar.nodes,cedar.reachable);
assert.equal(registry.selectMap('https://example.invalid/?map=cedar-ridge').id,'cedar-ridge');
const d=registry.cedarRidge.diagnostics();assert.ok(d.villaGround>20&&d.villaUpper>20&&d.balcony>10&&d.westStairs>5&&d.eastStairs>5&&d.guest>10&&d.garage>10&&d.poolDeck>10&&d.spawns>=8);
const mountain=registry.validateMap(registry.mountainPass);assert.equal(mountain.nodes,mountain.reachable);assert.equal(registry.selectMap('https://example.invalid/?map=mountain-pass').id,'mountain-pass');const mp=registry.mountainPass.diagnostics();assert.equal(Object.keys(mp.zones).length,12);assert.ok(Object.values(mp.zones).every(n=>n>=10)&&mp.hotelUpper>25&&mp.parkingRoof>15&&mp.circulation.streets>=12&&mp.circulation.pavedPercent>=60&&mp.architecturalShells>=10&&mp.perimeterBuildings>=50&&mp.extensionUpper>10&&mp.bridge>15&&mp.tunnel>15&&mp.tunnelRoof>15&&mp.changing>=4&&mp.spawns>=10);
const compact=registry.validateMap(registry.compactPass);assert.equal(compact.nodes,compact.reachable);const cp=registry.compactPass.diagnostics();assert.equal(cp.area,3432);assert.ok(cp.flat&&cp.trucks===3&&cp.roofAccess.every(x=>x.nodes>5)&&cp.interiors.every(x=>x.nodes>5));assert.equal(registry.selectMap('https://example.invalid/?map=mountain-pass-compact').id,'mountain-pass-compact');console.log('All five map registries, navigation, menu, module syntax and multiplayer contract passed.');

assert.ok(files['compact-pass.js'].includes('scene.userData.marketStreets=streetStats'));
assert.ok(files['compact-pass.js'].includes('const crossings=[-700,0,800]'));
assert.ok(files['compact-pass.js'].includes('curbHeightMetres:.125'));
assert.ok(files['map-registry.js'].includes('compact-pass.js?v=96.7'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketMasonry=masonry'));
assert.ok(files['market-inspect.js'].includes('Limestone close-up'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketArchitecture=architecture'));
assert.ok(files['market-inspect.js'].includes('Restaurant roof terrace'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketObjects=objects'));
assert.equal(cp.nodes,cp.rawNodes);assert.equal(cp.spawns,13);

assert.ok(files['compact-pass.js'].includes('scene.userData.marketAtmosphere=atmosphere'));
assert.ok(files['game.js'].includes('scene.userData.updateMarketAtmosphere?.(now/1000)'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketLighting=lighting'));
assert.ok(files['game.js'].includes('scene.userData.updateMarketLighting?.(camera,now/1000,quality)'));
assert.ok(files['market-inspect.html'].includes('id="lighting"'));

const profile=new Function(files['market-render.js'].replace(/^export /gm,'')+';return marketRenderProfile')();
assert.equal(profile(0).enabled,false);assert.equal(profile(1,.8).enabled,false);assert.equal(profile(1).samples,6);assert.equal(profile(2).samples,12);assert.equal(profile(1).bloom,0);assert.ok(profile(2).bloom>0);
assert.ok(files['market-inspect.html'].includes('id="renderQuality"'));assert.ok(files['game.js'].includes('marketFX.render(renderer,scene,camera'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketOptimization=optimization'));
assert.ok(files['market-inspect.html'].includes('id="benchmark"'));
assert.ok(files['game.js'].includes('scene.userData.updateMarketLOD(camera,now/1000,quality,scale)'));

assert.ok(files['market-inspect.html'].includes('id="diagnostics"'));
assert.ok(files['game.js'].includes('calibrateMarket(districtWorld,renderer,districtAmbient,districtSun,index)'));
assert.ok(files['compact-pass.js'].includes('stone:[M.stone,M.planter]'));

assert.equal(cp.stairs,0);assert.equal(cp.ladders,3);
assert.ok(files['compact-pass.js'].includes('scene.userData.marketModelSlots=modelSlots'));
assert.ok(files['market-models.js'].includes('GLTFLoader'));

assert.ok(files['market-models.js'].includes('fitMarketModel'));
assert.ok(files['compact-pass.js'].includes("external:'outdoor_table_chair_set_01'"));

assert.ok(files['compact-pass.js'].includes('function restaurant()'));
assert.ok(files['compact-pass.js'].includes('scene.userData.marketHero=heroStats'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketDistrictDesign=districtStats'));
assert.ok(files['market-inspect.js'].includes('Atelier 07 service bay'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketUrban=urban'));
assert.ok(files['market-inspect.js'].includes('V93 Fountain square'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketVehicles=vehicleStats'));
assert.equal(registry.compactPass.ladderRoutes.length,3);
assert.equal(registry.compactPass.navigation().reduce((n,p)=>n+p[4].filter(e=>e[1]===2).length,0),12);

assert.ok(files['compact-pass.js'].includes('Market persistent canopy sprigs'));
assert.ok(files['market-inspect.js'].includes('V95 Olive trees'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketEntrances=entranceStats'));
assert.ok(!files['compact-pass.js'].includes('Market distant ridge'));

assert.ok(files['compact-pass.js'].includes('scene.userData.marketBakedAO='));
assert.ok(files['market-assets.js'].includes('function stoneGrain'));
assert.ok(files['market-inspect.html'].includes('id="bakedAO"'));

const tactical=registry.compactPass.tacticalPlan();assert.equal(tactical.lanes.length,3);assert.equal(tactical.cross.length,4);assert.ok([...tactical.lanes,...tactical.cross].every(r=>r.points?.length>2));assert.equal(tactical.shelters.length,4);assert.equal(tactical.screens.length,6);

assert.equal(registry.compactPass.tacticalPlan().alleyLinks.length,4);assert.ok(files['compact-pass.js'].includes('scene.userData.marketBoundary=boundaryStats'));

const interiors=registry.compactPass.interiorPlan();assert.equal(interiors.rooms.length,14);assert.equal(interiors.links.length,8);assert.ok(interiors.allConnected);assert.ok(interiors.rooms.every(r=>r.nodes>0&&r.connected));assert.ok(interiors.links.every(d=>d.connected));assert.equal(registry.compactPass.tacticalPlan().interior.allConnected,true);assert.ok(files['compact-pass.js'].includes('scene.userData.marketInteriors='));assert.ok(files['market-inspect.js'].includes('V96.4 Guest room / reception'));

const makeMonitor=new Function(files['performance-monitor.js'].replace(/^export /gm,'')+';return createPerformanceMonitor')();
const monitor=makeMonitor(30000);monitor.start();for(let i=0;i<=1801;i++)monitor.sample(i*1000/60,1.2);assert.ok(!monitor.active&&Math.abs(monitor.result.fps-60)<.01);assert.equal(monitor.result.p95Ms,17);assert.equal(monitor.result.over50,0);
monitor.start();monitor.sample(0,1);for(let i=1,t=0;i<=600;i++){t+=i%10===0?100:50;monitor.sample(t,i<200?1:.65)}assert.ok(monitor.result.over50>0);assert.equal(monitor.result.minScale,.65);assert.ok(monitor.result.over33Pct>99);monitor.start();monitor.sample(0,1);monitor.cancel();assert.ok(!monitor.active&&!monitor.result);
assert.ok(files['game.js'].includes("createPerformanceMonitor()"));assert.ok(!files['game.js'].includes("Math.max(.9,autoScale)"));assert.ok(files['index.html'].includes('id="perfBenchmark"'));assert.ok(files['bootstrap.js'].includes('game.js?v=96.7.13'));

const redesigned=registry.compactPass.tacticalPlan();assert.equal(redesigned.centerBreaks,4);assert.equal(redesigned.passages.length,7);assert.ok(redesigned.passages.every(r=>r.connected&&r.points.length>5));assert.equal(redesigned.lanes[1].metres,70);assert.equal(registry.compactPass.areaCallout([0,0,36]),'Central exchange');assert.equal(registry.compactPass.areaCallout([-960,0,36]),'West service lane');assert.ok(files['game.js'].includes('mapConfig.areaCallout(pos)'));

const sites=registry.compactPass.tacticalPlan().objectiveRoutes;assert.equal(sites.length,2);assert.ok(sites.every(q=>q.closest.CT===q.closest.T&&q.entryDirections===4&&q.freeNodes>=8));assert.equal(sites[0].closest.CT,39);assert.equal(sites[1].closest.CT,40);assert.ok(Object.values(registry.compactPass.teamStarts).every(a=>a.length===4&&a.every(p=>registry.compactPass.free(p))));assert.equal(registry.compactPass.areaCallout([-480,80,36]),'Site A · Market court');assert.equal(registry.compactPass.areaCallout([400,40,36]),'Site B · Fountain court');assert.ok(files['game.js'].includes('function localTeamPool'));assert.ok(files['game.js'].includes('mapConfig.objectiveSites||[]'));

assert.ok(!/id="(?:cam|turnL|turnR)"/.test(files['index.html']));assert.ok(!/\$\('(?:cam|turnL|turnR)'\)/.test(files['game.js']));assert.ok(files['index.html'].includes('id="profileCamera"'));assert.ok(files['index.html'].includes('setCollapsed(matchMedia'));assert.ok(files['index.html'].includes('.map.compact> :not(canvas):not(#arenaSettings)'));assert.ok(files['index.html'].includes('bootstrap.js?v=96.7.13'));

const smooth=new Function(files['game.js'].match(/function smoothVelocity\([^\n]+/)[0]+';return smoothVelocity')();let v=0;for(let i=0;i<10;i++)v=smooth(v,150,.01,19);assert.ok(v>120&&v<150);assert.ok(Math.abs(v-smooth(0,150,.1,19))<1e-8);assert.ok(smooth(150,0,.2,30)<1);assert.ok(files['game.js'].includes('camera.updateMatrixWorld(true);updateCombat'));assert.ok(files['game.js'].includes('fireQueuedUntil'));assert.ok(files['game.js'].includes('function tickGrenades(dt)'));assert.ok(files['game.js'].includes('grenades.length>=2'));assert.ok(files['index.html'].includes('id="grenade"'));assert.ok(files['index.html'].includes('-webkit-touch-callout:none'));assert.ok(files['index.html'].includes("area.addEventListener('contextmenu'"));

const handlingSource=files['game.js'].match(/const handling=\[[^\n]+/)[0],spreadSource=files['game.js'].match(/function shotSpread\([^\n]+/)[0];const spread=new Function(handlingSource+'\n'+spreadSource+';return shotSpread')();assert.ok(spread(0,3.75,false,0,0)>spread(0,0,false,0,0));assert.ok(spread(5,0,true,2,0)<spread(5,0,false,0,0));assert.ok(spread(0,0,false,0,.01)>spread(0,0,false,0,0));assert.ok(files['game.js'].includes('effects.length>=32'));assert.ok(files['game.js'].includes('b.animationSpeed=smoothVelocity'));assert.ok(files['game.js'].includes('aimPitch'));assert.ok(files['index.html'].includes('id="shotFeedback"'));assert.ok(files['game.js'].includes('if(!g.shell||a.ammo<=0)return'));

const aiSource=files['game.js'].match(/function botCandidateScore\([^\n]+/)[0];const aiScore=new Function(aiSource+';return botCandidateScore')();assert.ok(aiScore(10,true)<aiScore(10,false));assert.ok(aiScore(10,false)<aiScore(20,false));assert.ok(files['game.js'].includes('candidates.slice(0,3)'));assert.ok(files['game.js'].includes('b.knownGoal:null'));assert.ok(files['game.js'].includes("b.behaviour='search'"));assert.ok(files['game.js'].includes('b.dwellUntil'));assert.ok(files['game.js'].includes('b.thinkAt=combatTime+.04*'));

const control=new Function(files['control-mode.js'].replace(/^export /gm,'')+';return {createControlRound,stepControlRound,insideControlSite}')();
const state=control.createControlRound([{id:'A'},{id:'B'}]);for(let i=0;i<16;i++)control.stepControlRound(state,[{CT:1,T:0},{CT:0,T:1}],.25,180);assert.equal(state.sites[0].owner,'CT');assert.equal(state.sites[1].owner,'T');const beforeControl=state.score.CT;control.stepControlRound(state,[{CT:1,T:1},{CT:0,T:0}],.25,180);assert.equal(state.score.CT,beforeControl);assert.ok(state.sites[0].contested);for(let i=0;i<32;i++)control.stepControlRound(state,[{CT:0,T:1},{CT:0,T:0}],.25,180);assert.equal(state.sites[0].owner,'T');for(let i=0;i<140;i++)control.stepControlRound(state,[{CT:0,T:0},{CT:0,T:0}],.25,180);assert.equal(state.winner,'T');const tied=control.createControlRound([{id:'A'}]);control.stepControlRound(tied,[],.1,0);assert.equal(tied.winner,'DRAW');assert.ok(control.insideControlSite([0,0,36],{p:[0,0,36],radius:60}));assert.ok(!control.insideControlSite([0,0,156],{p:[0,0,36],radius:60}));assert.ok(files['game.js'].includes("option.value='control'"));assert.ok(files['game.js'].includes('stepControlRound(controlRound,occupancy,dt'));assert.ok(files['game.js'].includes('if(controlReserve(b))continue'));assert.ok(files['game.js'].includes("controlSites.length!==2"));

const staminaFn=new Function(files['game.js'].match(/function staminaStep\([^\n]+/)[0]+';return staminaStep')();let energy=100;for(let i=0;i<50;i++)energy=staminaFn(energy,true,0,.1);assert.equal(energy,0);assert.equal(staminaFn(50,false,.1,.1),50);assert.equal(staminaFn(99,false,0,.1),100);assert.ok(Math.abs(staminaFn(100,true,0,1)-77)<1e-9);assert.ok(files['game.js'].includes('sprinting?220:150'));assert.ok(files['game.js'].includes('jumpBuffer=.12'));assert.ok(files['game.js'].includes('grounded?.075'));assert.ok(files['game.js'].includes('stamina>=25'));assert.ok(files['index.html'].includes('id="staminaFill"'));assert.ok(files['index.html'].includes('id="sprint"'));assert.ok(files['game.js'].includes('sprinting=!netRoom'));

const ctrlSource=files['game.js'].slice(files['game.js'].indexOf('const controlDefaults='),files['game.js'].indexOf('let controlPrefs='));const ctrl=new Function(ctrlSource+';return {cleanControls,stickVector,aimDelta}')();const clean=ctrl.cleanControls({horizontal:999,vertical:NaN,deadzone:-4,leftHand:true,invert:true});assert.equal(clean.horizontal,200);assert.equal(clean.vertical,100);assert.equal(clean.deadzone,0);assert.equal(clean.leftHand,true);assert.equal(ctrl.stickVector(.04,0,8).x,0);assert.ok(Math.abs(ctrl.stickVector(3,4,8).x-.6)<1e-9);assert.ok(Math.abs(ctrl.aimDelta(100,50,0,clean)[0]-1.2)<1e-9);assert.ok(ctrl.aimDelta(0,50,0,clean)[1]>0);assert.ok(ctrl.aimDelta(100,0,2,clean)[0]<ctrl.aimDelta(100,0,0,clean)[0]);assert.ok(files['game.js'].includes("localStorage.setItem('conter.controls.v1'"));assert.ok(files['index.html'].includes('id="controlsDialog"'));assert.ok(files['index.html'].includes('#stage.left-hand .joy'));assert.ok(files['game.js'].includes('controlsOpen()&&!netRoom'));assert.ok(files['game.js'].includes('stickVector(x,y,controlPrefs.deadzone)'));

const arcadeBuyFn=new Function(files['game.js'].match(/function arcadeBuy\([^\n]+/)[0]+';return arcadeBuy')();assert.equal(arcadeBuyFn(300,300),0);assert.equal(arcadeBuyFn(300,450),null);assert.equal(arcadeBuyFn(300,-1),null);assert.equal(arcadeBuyFn(300,0),300);assert.ok(files['game.js'].includes('addCredits(150)'));assert.ok(files['game.js'].includes('arcadeOwned=new Set([1,4])'));assert.ok(files['game.js'].includes('stats.kills>=15'));assert.ok(files['index.html'].includes('id="arsenalDialog"'));assert.ok(files['index.html'].includes('id="arsenalShop"'));assert.ok(files['game.js'].includes('canSelectWeapon(i)'));assert.ok(files['game.js'].includes("['control','arsenal'].includes"));

assert.equal(ctrl.cleanControls(null).fireDrag,true);assert.equal(ctrl.cleanControls({fireDrag:false,floatingStick:false}).fireDrag,false);assert.equal(ctrl.cleanControls({fireDrag:false,floatingStick:false}).floatingStick,false);assert.ok(files['game.js'].includes("const assaultInput=mapConfig.id==='assault'"));assert.ok(files['game.js'].includes('aimPointer===null&&gameplayInputAllowed()'));assert.ok(files['game.js'].includes('stickBounds=joy.getBoundingClientRect()'));assert.ok(files['game.js'].includes('function releaseStick()'));assert.ok(files['index.html'].includes('data-control="fireDrag"'));assert.ok(files['index.html'].includes('data-control="floatingStick"'));

const avatarHit=new Function(files['game.js'].slice(files['game.js'].indexOf('function avatarRayHit('),files['game.js'].indexOf('function assaultShot('))+';return avatarRayHit')();const avatarDir={x:0,y:0,z:-1},avatarP=[0,400,36],avatarOrigin={x:0,y:.9,z:0};assert.ok(Math.abs(avatarHit(avatarOrigin,avatarDir,avatarP,false,20)-9.63)<1e-6);assert.equal(avatarHit(avatarOrigin,avatarDir,avatarP,false,5),null);assert.equal(avatarHit({x:.7,y:.9,z:0},avatarDir,avatarP,false,20),null);assert.ok(avatarHit({x:0,y:1.5,z:0},avatarDir,avatarP,false,20)!==null);assert.equal(avatarHit({x:0,y:1.5,z:0},avatarDir,avatarP,true,20),null);assert.equal(avatarHit({x:0,y:.9,z:-11},avatarDir,avatarP,false,20),null);assert.ok(files['game.js'].includes('if(assaultInput&&!netRoom){const from=actorPoint'));assert.ok(files['game.js'].includes('const travel=end.clone().sub(from).normalize()'));assert.ok(files['game.js'].includes('startFall(target.actor,!!target.navDuck)'));assert.ok(files['index.html'].includes('#crosshair.hit::before'));

assert.ok(files['game.js'].includes('if(assaultInput)grenadeBurst(at)'));assert.ok(files['game.js'].includes('return grenadeArt.clone(true)'));assert.ok(files['game.js'].includes('new T.CanvasTexture(canvas)'));assert.ok(files['game.js'].includes('qualityMode===0&&autoScale<.9?5:8'));assert.ok(files['game.js'].includes("typeof e.animate==='function'"));assert.ok(files['game.js'].includes('function disposeGrenade(mesh)'));assert.ok(files['game.js'].includes('gestureAge>=0&&gestureAge<.45'));

// Multiplayer movement: shortest turn, bounded travel, stale stop and respawn snap.
const remoteFns=new Function(files['game.js'].slice(files['game.js'].indexOf('function remoteAngle('),files['game.js'].indexOf('function netAccept('))+';return {remoteSnapshot,remoteMotion}')();
const rp={p:[0,0,36]};remoteFns.remoteSnapshot(rp,{p:[0,0,36],yaw:Math.PI-.1},1000);remoteFns.remoteSnapshot(rp,{p:[40,0,36],yaw:-Math.PI+.1},1180);remoteFns.remoteMotion(rp,1256.5,.0765);assert.ok(Math.abs(rp.p[0]-20)<1e-8);assert.ok(Math.abs(rp.renderYaw-Math.PI)<1e-8);remoteFns.remoteMotion(rp,1800,.1);assert.equal(rp.p[0],40);assert.equal(rp.animationSpeed,0);remoteFns.remoteSnapshot(rp,{p:[500,0,36],yaw:0},1810,true);assert.equal(rp.p[0],500);assert.equal(rp.renderYaw,0);assert.ok(files['multiplayer.js'].includes('180-(performance.now()-started)'));assert.ok(files['game.js'].includes('u.originalUniform'));assert.ok(files['game.js'].includes('0x609fff:0xffa14c'));

// Assault faction visuals are cosmetic and scoped to Assault.
assert.ok(files['game.js'].includes("CT:'Lebanese Army',T:'Hezbollah'"));assert.ok(files['game.js'].includes('function factionKitMesh'));assert.ok(files['game.js'].includes('updateFactionGear(g,mm,floor)'));assert.ok(files['game.js'].includes("mapConfig.id==='assault'&&key!=='FFA'"));assert.ok(files['game.js'].includes('factionWeaponFinish(actor,actor.userData.teamVisual)'));
