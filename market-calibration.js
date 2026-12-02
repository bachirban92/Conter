// V89 — common Market District visual calibration and diagnostic snapshot.
export const marketPresets=[
 {ambient:.76,environment:.63,sun:3.9,sunColor:0xffe1b2,sky:0xd9e8ff,ground:0xab9074,exposure:1.02,fog:0xc3d0d6,offset:[-11,12,8]},
 {ambient:.70,environment:.60,sun:3.65,sunColor:0xffd1a0,sky:0xdce7ff,ground:0xaf9678,exposure:1.03,fog:0xc1cbd0,offset:[-13,9,6]},
 {ambient:.72,environment:.66,sun:2.25,sunColor:0xffad70,sky:0xb9c9ef,ground:0xa58a71,exposure:1.17,fog:0xb6a5a7,offset:[10,4,-11]},
 {ambient:.40,environment:.43,sun:.43,sunColor:0xb7d0ff,sky:0x8dabe4,ground:0x686674,exposure:1.22,fog:0x465571,offset:[-8,13,-7]}
];
export function calibrateMarket(scene,renderer,hemi,sun,index=0){
 const p=marketPresets[index]||marketPresets[0];
 hemi.color.setHex(p.sky);hemi.groundColor.setHex(p.ground);hemi.intensity=p.ambient;
 sun.color.setHex(p.sunColor);sun.intensity=p.sun;
 scene.environmentIntensity=p.environment;renderer.toneMappingExposure=p.exposure;
 if(scene.fog){scene.fog.color.setHex(p.fog);scene.fog.near=60;scene.fog.far=165;}
 scene.userData.marketCalibration={index,preset:p};return p;
}
export function marketDiagnostic(scene,renderer,fx,quality,scale){
 const size=renderer.getDrawingBufferSize({x:0,y:0,set(x,y){this.x=x;this.y=y;return this},floor(){this.x=Math.floor(this.x);this.y=Math.floor(this.y);return this}});
 const targets=scene.userData.marketMaterialTargets||{},materialGroups={};
 for(const [key,group] of Object.entries(targets))materialGroups[key]={targets:group.length,photo:group.filter(m=>!!m.map&&!!m.userData.marketPhoto).length,normal:group.filter(m=>!!m.normalMap).length};
 const report=scene.userData.marketAssetReport||null,result=scene.userData.marketMaterialResult||null;
 return {version:'96.7',interiors:scene.userData.marketInteriors||null,boundary:scene.userData.marketBoundary||null,tactical:scene.userData.marketTactical||null,bakedAO:scene.userData.marketBakedAO||null,stoneGrain:result?.stoneGrain||null,grainError:result?.grainError||'',entrances:scene.userData.marketEntrances||null,vegetation:scene.userData.marketAtmosphere||null,ladders:scene.userData.marketLadders||null,vehicles:scene.userData.marketVehicles||null,urban:scene.userData.marketUrban||null,districtDesign:scene.userData.marketDistrictDesign||null,hero:scene.userData.marketHero||null,models:scene.userData.marketModelReport||null,quality,renderScale:scale,pixelRatio:renderer.getPixelRatio(),buffer:[size.x,size.y],cssSize:[renderer.domElement.clientWidth,renderer.domElement.clientHeight],renderer:fx?.status||'Classic',fallback:fx?.reason||'',hdr:renderer.extensions.has('EXT_color_buffer_float'),maxAnisotropy:renderer.capabilities.getMaxAnisotropy(),photographic:{state:report?.state||'checking',verified:report?.ready||0,applied:result?.applied||0,total:report?.total||5,errors:[...(report?.errors||[]),...(result?.errors||[])],groups:materialGroups},environment:!!scene.environment,environmentIntensity:scene.environmentIntensity,exposure:renderer.toneMappingExposure,lighting:scene.userData.marketCalibration||null,stoneCalibration:scene.userData.marketStoneCalibration||null,geometry:scene.userData.marketOptimization||null};
}
