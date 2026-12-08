// Military cargo truck detail pass: shared texture and instanced geometry.
export function detailTruck(T,visual,asset,spec){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(256,256);
 let seed=123456789;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){const j=(y*256+x)*4,grain=Math.round(218+rnd()*30+5*Math.sin(x*.29)*Math.cos(y*.21));pixels.data[j]=grain;pixels.data[j+1]=grain;pixels.data[j+2]=grain-4;pixels.data[j+3]=255;}
 ctx.putImageData(pixels,0,0);ctx.strokeStyle='rgba(84,75,55,.12)';ctx.lineWidth=.75;
 for(let k=0;k<90;k++){const x=rnd()*256,y=rnd()*256;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rnd()*9,y+rnd()*2);ctx.stroke();}
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,3);tex.anisotropy=4;
 const materials=new Map();asset.traverse(o=>{if(!o.isMesh)return;const tune=m=>{if(!m)return m;if(materials.has(m))return materials.get(m);const n=m.clone();if(n.isMeshStandardMaterial||n.isMeshPhysicalMaterial){const c=n.color;const olive=c&&c.g>c.r*.90&&c.g>c.b*1.12&&c.g>.075;if(olive){if(!n.map&&o.geometry.attributes.uv)n.map=tex;n.roughness=.84;n.metalness=.10;}else if(c&&Math.max(c.r,c.g,c.b)<.12){n.roughness=.91;n.metalness=.03;}n.needsUpdate=true;}materials.set(m,n);return n;};o.material=Array.isArray(o.material)?o.material.map(tune):tune(o.material);});
 visual.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(asset),w=Math.min(spec.width/2,Math.max(Math.abs(bounds.min.x),Math.abs(bounds.max.x))),h=bounds.max.y,L=spec.length/2;
 if(!Number.isFinite(w+h)||w<.5||h<1)return;
 const mats={steel:new T.MeshStandardMaterial({color:0x383f32,roughness:.77,metalness:.34}),rubber:new T.MeshStandardMaterial({color:0x20221e,roughness:.96}),olive:new T.MeshStandardMaterial({color:0x50583c,map:tex,roughness:.82,metalness:.13}),light:new T.MeshStandardMaterial({color:0xd8d1b4,roughness:.38,metalness:.24}),red:new T.MeshStandardMaterial({color:0x9f221a,roughness:.42}),amber:new T.MeshStandardMaterial({color:0xd59129,roughness:.5})};
 const groups={};const box=(kind,x,y,z,sx,sy,sz)=>{(groups[kind]||=[]).push([x,y,z,sx,sy,sz]);};
 box('steel',0,.65,-L+.035,w*1.88,.18,.13);box('rubber',0,.87,-L+.02,w*.84,.32,.045);
 for(let k=0;k<5;k++)box('steel',0,.75+k*.065,-L-.005,w*.79,.025,.05);
 box('steel',0,.66,L-.04,w*1.84,.16,.13);
 for(const side of [-1,1]){
  box('steel',side*w*.72,.92,-L+.04,.31,.25,.13);box('light',side*w*.72,.92,-L-.035,.23,.17,.025);
  box('amber',side*w*.9,.76,-L-.005,.105,.075,.04);box('red',side*w*.77,.91,L+.02,.16,.13,.045);box('amber',side*w*.91,.91,L+.02,.085,.13,.04);
  box('steel',side*w*.45,.48,-L+.04,.12,.16,.12);box('steel',side*w*.45,.48,L-.04,.12,.16,.12);
  box('steel',side*(w-.045),.71,-L*.53,.17,.10,.78);
  for(let k=0;k<5;k++)box('rubber',side*(w-.025),.77,-L*.53-.3+k*.15,.16,.025,.045);
  box('olive',side*(w-.035),h*.43,L*.40,.09,.075,L*.94);
  for(let k=0;k<4;k++)box('steel',side*(w-.012),h*.47,L*.10+k*L*.23,.055,.13,.065);
 }
 const geom=new T.BoxGeometry(1,1,1),dummy=new T.Object3D();
 for(const [kind,items] of Object.entries(groups)){const mesh=new T.InstancedMesh(geom,mats[kind],items.length);items.forEach(([x,y,z,sx,sy,sz],k)=>{dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();mesh.setMatrixAt(k,dummy.matrix);});mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere?.();visual.add(mesh);}
}
