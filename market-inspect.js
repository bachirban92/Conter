import {loadMarketModels} from './market-models.js?v=96.4';
import {calibrateMarket,marketDiagnostic} from './market-calibration.js?v=96.7';
import {createMarketRenderer} from './market-render.js?v=96.4';
import * as T from './vendor/three.module.min.js';
import {compactPass} from './compact-pass.js?v=96.7';
import {makeCedarSky,cedarAtmospheres} from './cedar-lighting.js?v=77';
import {loadMarketAssets,applyMarketMaterials,showMarketPhotos} from './market-assets.js?v=96.4';
const $=id=>document.getElementById(id);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.AgXToneMapping;renderer.toneMappingExposure=1.1;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
$('stage').append(renderer.domElement);
const scene=new T.Scene();scene.background=makeCedarSky(T,0);scene.environment=scene.background;scene.environmentIntensity=.55;
const hemi=new T.HemisphereLight(0xe4efff,0x9e8063,.85);scene.add(hemi);const sun=new T.DirectionalLight(0xffe0bb,3);sun.position.set(-24,36,18);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-38,right:38,top:42,bottom:-42,near:.5,far:105});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.016;sun.shadow.bias=-.00012;scene.add(sun,sun.target);
const walls=compactPass.build(T,scene);calibrateMarket(scene,renderer,hemi,sun,0);scene.updateMatrixWorld(true);const marketFX=createMarketRenderer(T);let fxQuality=2;
const camera=new T.PerspectiveCamera(62,1,.05,150);
const views=[{name:'01 · Street',p:[2,1.65,24],t:[-2,2,-9]},{name:'02 · Fountain plaza',p:[7,1.65,4],t:[16,2,-11]},{name:'03 · Food truck lane',p:[-4,1.65,12],t:[-11,2,-5]},{name:'04 · Rooftop overview',p:[8,11,22],t:[-3,0,-9]},{name:'05 · Masterplan',p:[0,80,1],t:[0,0,0]}];
views.push({name:'06 · Limestone close-up',p:[-12.6,1.65,18],t:[-15.5,1.65,21.7]},{name:'07 · Stone arch',p:[2,1.65,-23],t:[0,2.7,-28.5]});
views.push({name:'08 · Market hall shopfront',p:[-12.2,1.65,-2.3],t:[-16.7,1.8,-5]},{name:'09 · Restaurant roof terrace',p:[12.4,5.1,-10.8],t:[17.5,4.2,-13]},{name:'10 · Enclosing town facades',p:[20,2,-20],t:[28,4,-24]});
views.push({name:'11 · Cafe interior',p:[-17.5,1.6,7.1],t:[-19.8,1.1,9.2]},{name:'12 · Food truck detail',p:[-5.3,1.6,14.5],t:[-8.75,1.4,14.1]},{name:'13 · Market hall interior',p:[-16.8,1.6,-9],t:[-19.5,1.1,-12]});
views.push({name:'14 · Olive planters',p:[5.5,1.6,8.9],t:[6.9,2.6,9]},{name:'15 · Fountain water',p:[8.6,1.8,3],t:[11.9,1.4,3]},{name:'16 · Urban skyline',p:[8,11,22],t:[-3,8,-46]});
views.push({name:'17 · Interior lighting',p:[-17.5,1.65,7.1],t:[-19.8,1.7,9.2]},{name:'18 · Fountain reflections',p:[9.7,1.55,3.3],t:[11.9,.78,3]});
views.push({name:'19 · Benchmark — restaurant exterior',p:[5.8,1.75,-3.4],t:[16.3,2.0,-8.6]},{name:'20 · Benchmark — plaza composition',p:[7.5,8.2,14.5],t:[9.2,1.2,-4.8]});
views.push({name:'21 · Restaurant stair & entrance',p:[5.3,1.75,-10.7],t:[15.4,2.2,-9.6]},{name:'22 · Beit el Jabal roof terrace',p:[13.5,4.8,-8.2],t:[18.1,3.9,-11.5]});
views.push({name:'23 · V91 Restaurant facade',p:[5.7,1.7,-10.7],t:[12.4,2.4,-11]},{name:'24 · V91 Dining pavilion',p:[13.8,4.7,-10.1],t:[19,4.2,-13.5]},{name:'25 · V91 Restaurant & plaza',p:[5.5,7.4,-2.5],t:[17.4,2.7,-11]});
views.push({name:'26 · Cedar Cafe storefront',p:[-8,1.7,8],t:[-13,2,7.1]},{name:'27 · Souk El Jabal market',p:[-3,2,-8.8],t:[-12,2,-9]},{name:'28 · South Arcade',p:[-6,2,22],t:[-13,2.5,21.75]},{name:'29 · Courtyard House',p:[-16.9,9,-23],t:[-17,0,-23.1]},{name:'30 · Dar El Jabal guesthouse',p:[8,2,22.7],t:[14.2,2.5,22.7]},{name:'31 · Atelier 07 service bay',p:[6.4,1.8,-25.5],t:[12.1,2,-25.5]});
views.push({name:'32 · V93 Fountain square',p:[5.7,2.1,8.6],t:[12.4,1.1,3]},{name:'33 · V93 Cafe forecourt',p:[-5.4,1.8,6.5],t:[-12,1.4,6.2]},{name:'34 · V93 Urban overview',p:[2,16,14],t:[0,0,-6]},{name:'35 · V93 Market approach',p:[-3,1.8,-7],t:[-11,1.8,-9]});
views.push({name:'36 · V94 Jabal Grill truck',p:[-4.7,1.6,12],t:[-8.75,1.2,14.1]},{name:'37 · V94 Lemon & Zaatar truck',p:[-4.5,1.7,-5.8],t:[-9.1,1.3,-2.6]},{name:'38 · V94 Cedar Coffee truck',p:[7.7,1.7,-18],t:[12.5,1.3,-19.1]},{name:'39 · V94 Rear roof ladder',p:[24.3,1.8,-7.5],t:[22.75,2.2,-9]});
views.push({name:'40 · V95 Olive trees and flowering square',p:[7.2,1.9,9.8],t:[14.5,2.9,4.5]},{name:'41 · V95 Restaurant flower terraces',p:[7.5,3.1,-10.5],t:[14,4.2,-11]},{name:'42 · V95 Guesthouse flower boxes',p:[8.8,1.8,22.6],t:[14,2.4,22.7]});
views.push({name:'43 · V96 Urban enclosure',p:[9,5.5,6],t:[-15,4,-14]},{name:'44 · V96 Restaurant entrance',p:[8.2,1.7,-11],t:[12.25,1.45,-11]},{name:'45 · V96 Cafe doorway',p:[-9,1.7,9.1],t:[-13.1,1.45,9.1]});
views.push({name:'46 · V96.1 Limestone & doorway',p:[-12.7,1.7,8.5],t:[-13.35,1.65,7.2]},{name:'47 · V96.1 Restaurant interior',p:[14.2,1.65,-10.5],t:[18.4,1.7,-12]},{name:'48 · V96.1 Pavilion light',p:[15.2,4.5,-10.9],t:[19,4.8,-13.5]});
views.push({name:'49 · V96.2 West rear service lane',p:[-24,1.7,28],t:[-24,1.6,8]},{name:'50 · V96.2 Covered cafe-plaza passage',p:[10.6,1.65,12],t:[16,1.65,12]},{name:'51 · V96.2 Main street masonry screen',p:[1.5,1.65,19],t:[-5.6,1.5,20.5]},{name:'52 · V96.2 East rear service lane',p:[24,1.7,-15],t:[24,1.6,-28]});
views.push({name:'53 · V96.3 North street gate',p:[0,1.7,-25],t:[0,2.7,-32.6]},{name:'54 · V96.3 South street gate',p:[0,1.7,25],t:[0,2.7,32.6]},{name:'55 · V96.3 Covered west alley',p:[-24,1.7,25],t:[-24,1.6,20]},{name:'56 · V96.3 Covered east alley',p:[24,1.7,-11.5],t:[24,1.6,-14.5]});
views.push({name:'57 · V96.4 Cafe preparation portal',p:[-17,1.65,7.625],t:[-17,1.45,9.5]},{name:'58 · V96.4 Guest room / reception',p:[18,1.65,25.25],t:[18,1.5,23.4]},{name:'59 · V96.4 Restaurant service portal',p:[16,1.65,-12],t:[16,1.5,-14]},{name:'60 · V96.4 Workshop storage portal',p:[16,1.65,-26],t:[16,1.5,-28]});
views.push({name:'61 · V96.6 South street thresholds',p:[0,1.7,25],t:[0,1.7,15]},{name:'62 · V96.6 Central exchange overview',p:[0,12,7],t:[0,0,-4]},{name:'63 · V96.6 Cafe cleared entry',p:[-11,1.65,9.1],t:[-17,1.5,9.1]},{name:'64 · V96.6 Market cleared entrance',p:[-10,1.65,-6.2],t:[-16,1.5,-6.2]});
views.push({name:'65 · V96.7 Site A Market court',p:[-11,2.2,-.8],t:[-12,.2,-2]},{name:'66 · V96.7 Site B Fountain court',p:[8,2.4,1],t:[10,.2,-1]});
let benchmarkRunning=false,benchmarkGeneration=0;
let current=0,drag=null,yaw=0,pitch=0,sampleScene=null,sampleCamera=null;const target=new T.Vector3();
function choose(i){sampleScene=null;sampleCamera=null;$('sample').textContent='Material swatches';current=i;const v=views[i];camera.position.set(...v.p);target.set(...v.t);camera.lookAt(target);camera.rotation.order='YXZ';yaw=camera.rotation.y;pitch=camera.rotation.x;$('view').value=String(i);render();}
function render(){renderer.info.autoReset=false;renderer.info.reset();if(sampleScene&&sampleCamera){sampleCamera.aspect=camera.aspect;sampleCamera.position.z=Math.max(7,9/camera.aspect);sampleCamera.lookAt(0,0,0);sampleCamera.updateProjectionMatrix();renderer.render(sampleScene,sampleCamera)}else{const now=performance.now()/1000;scene.userData.updateMarketLOD?.(camera,now,fxQuality,1,true);scene.userData.updateMarketAtmosphere?.(now);scene.userData.updateMarketLighting?.(camera,now,fxQuality);scene.userData.updateMarketReflection?.(renderer,camera,fxQuality>0);marketFX.render(renderer,scene,camera,fxQuality,1);}$('metrics').textContent=renderer.info.render.calls+' draw calls · '+renderer.info.render.triangles.toLocaleString()+' triangles (all passes) · '+(sampleScene?'Swatches':marketFX.status)+(marketFX.reason?' · '+marketFX.reason:'');renderer.info.autoReset=true;}
function resize(){let w=$('stage').clientWidth,h=$('stage').clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();render();}
for(let i=0;i<views.length;i++){let o=document.createElement('option');o.value=i;o.textContent=views[i].name;$('view').append(o);}
$('lighting').onchange=e=>{const index=Number(e.target.value),m=cedarAtmospheres[index],old=scene.background;scene.background=makeCedarSky(T,index);scene.environment=scene.background;old?.dispose?.();scene.fog.color.setHex(m.fog);const preset=calibrateMarket(scene,renderer,hemi,sun,index);sun.position.set(...preset.offset).multiplyScalar(2.4);scene.userData.setMarketLightMode(index);scene.userData.invalidateMarketReflection();render();};
let bakedAO=true;$('bakedAO').onclick=()=>{bakedAO=!bakedAO;scene.userData.setMarketBakedAO?.(bakedAO);$('bakedAO').textContent=bakedAO?'Baked AO: on':'Baked AO: off';render();};
$('renderQuality').onchange=e=>{fxQuality=Number(e.target.value);scene.userData.setMarketTextureQuality?.(fxQuality);render();};
// Interactive benchmark: warm up, then measure a fixed slow pan at the selected camera and quality.
 $('benchmark').onclick=()=>{
  if(benchmarkRunning){benchmarkGeneration++;benchmarkRunning=false;$('benchmark').textContent='Run FPS benchmark';$('benchmarkResult').textContent='Benchmark cancelled.';choose(current);return;}
  if(sampleScene)choose(current);
  const generation=++benchmarkGeneration,originalYaw=yaw,originalPitch=pitch,selected=current,selectedQuality=fxQuality;
  benchmarkRunning=true;$('benchmark').textContent='Stop benchmark';$('benchmarkResult').textContent='Warming up renderer…';
  let start=0,previous=0,frames=[],drawCalls=0,triangles=0;
  function step(now){
   if(generation!==benchmarkGeneration)return;
   if(document.hidden||selected!==current||selectedQuality!==fxQuality){benchmarkRunning=false;$('benchmark').textContent='Run FPS benchmark';$('benchmarkResult').textContent='Benchmark stopped: view or quality changed.';return;}
   if(!start){start=now;previous=now;}
   const elapsed=now-start;
   camera.rotation.set(originalPitch,originalYaw+Math.sin(elapsed*.0008)*.22,0,'YXZ');
   render();
   if(elapsed>1000){frames.push(now-previous);drawCalls+=renderer.info.render.calls;triangles+=renderer.info.render.triangles;}
   previous=now;
   if(elapsed<5000){requestAnimationFrame(step);return;}
   const sorted=frames.slice().sort((a,b)=>a-b),sum=frames.reduce((a,b)=>a+b,0),fps=sum?frames.length*1000/sum:0,p95=sorted[Math.min(sorted.length-1,Math.floor(sorted.length*.95))]||0;
   const data={fps:+fps.toFixed(1),p95FrameMs:+p95.toFixed(1),frames:frames.length,drawCalls:Math.round(drawCalls/Math.max(1,frames.length)),triangles:Math.round(triangles/Math.max(1,frames.length)),quality:marketFX.status,view:views[selected].name,pixelRatio:renderer.getPixelRatio()};
   window.marketBenchmark=data;benchmarkRunning=false;$('benchmark').textContent='Run FPS benchmark';
   $('benchmarkResult').textContent=data.fps+' FPS · p95 '+data.p95FrameMs+' ms · '+data.drawCalls+' calls · '+data.triangles.toLocaleString()+' triangles/frame · '+data.quality;
   choose(current);
  }
  requestAnimationFrame(step);
 };
 $('view').onchange=e=>choose(Number(e.target.value));$('reset').onclick=()=>choose(current);
$('capture').onclick=()=>{render();renderer.domElement.toBlob(b=>{if(!b)return;let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='market-v96.3-view-'+(current+1)+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},'image/png')};
const cv=renderer.domElement;cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!drag||sampleScene)return;yaw-=(e.clientX-drag[0])*.004;pitch=Math.max(-1.55,Math.min(1.5,pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];camera.rotation.set(pitch,yaw,0,'YXZ');render()});for(const type of ['pointerup','pointercancel'])cv.addEventListener(type,()=>drag=null);
$('diagnostics').onclick=()=>{const out=$('diagnosticResult');out.hidden=!out.hidden;const d=marketDiagnostic(scene,renderer,marketFX,fxQuality,renderer.getPixelRatio());window.marketDiagnostics=d;out.textContent=JSON.stringify(d,null,2);};
window.addEventListener('resize',resize);const requestedView=Number(new URL(location.href).searchParams.get('view')||1);choose(Math.max(0,Math.min(views.length-1,requestedView-1)));resize();
loadMarketModels(T,scene,r=>{$('modelStatus').textContent='Models: '+r.ready+'/'+r.total+' · Professional '+r.professional+'/'+r.professionalSlots+' · '+r.bundle+(r.errors.length?' · '+r.errors.join(' | '):'');scene.userData.invalidateMarketReflection?.();render();});
loadMarketAssets(T,r=>{$('assets').textContent='Photographic bundle: '+r.ready+'/'+r.total+' · '+r.state;$('errors').textContent=r.errors.join(' | ');window.marketAssetReport=r;if(r.state==='verified'){$('sample').disabled=false;}}).then(r=>{
 const applied=applyMarketMaterials(T,scene,r,renderer);scene.userData.setMarketTextureQuality?.(fxQuality);scene.userData.invalidateMarketReflection?.();window.marketMaterialResult=applied;
 $('assets').textContent='Photographic materials applied: '+applied.applied+'/'+applied.total+' · '+r.state;
 $('errors').textContent=[...r.errors,...applied.errors].join(' | ');
 let photos=true;$('compare').disabled=applied.applied===0;$('compare').onclick=()=>{photos=!photos;showMarketPhotos(scene,photos);$('compare').textContent=photos?'Show plain materials':'Show photographic materials';if(sampleScene)choose(current);else render();};
 render();if(r.state!=='verified')return;
 $('sample').onclick=()=>{if(sampleScene){sampleScene=null;render();$('sample').textContent='Material swatches';return;}
 sampleScene=new T.Scene();sampleScene.background=new T.Color(0x53534f);sampleScene.environment=scene.environment;sampleScene.add(new T.HemisphereLight(0xffffff,0x777777,1.4));let light=new T.DirectionalLight(0xffe0bd,3);light.position.set(3,5,4);sampleScene.add(light);
 let i=0;for(const {textures:t} of Object.values(r.materials)){const sampleMap=tex=>{const s=tex.clone();s.repeat.set(1,1);s.needsUpdate=true;return s};let m=new T.MeshStandardMaterial({map:sampleMap(t.diff),normalMap:sampleMap(t.nor_gl),roughnessMap:sampleMap(t.rough),roughness:1});let o=new T.Mesh(new T.BoxGeometry(1.4,1.4,.35),m);o.position.set((i-2)*1.6,0,0);sampleScene.add(o);i++;}
 let c=new T.PerspectiveCamera(50,camera.aspect,.1,50);c.position.set(0,1.8,Math.max(7,9/camera.aspect));c.lookAt(0,0,0);sampleCamera=c;render();$('sample').textContent='Return to map';
 };
});
