// Project a weathered spray marking onto the actual cargo truck surface.
export function sprayTruckFlags(T,visual,asset,spec){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=352;
 const ctx=canvas.getContext('2d'),W=512,H=352;
 let seed=1975;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const ink=['#a72b32','#ddd8c7','#252721'],x=24,y=22,w=464,h=308;
 for(let k=0;k<3;k++){ctx.fillStyle=ink[k];ctx.globalAlpha=.88;ctx.fillRect(x,y+k*h/3,w,h/3+.6);}
 ctx.globalAlpha=.90;ctx.fillStyle='#37623b';
 for(const cx of [W*.34,W*.66]){ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?13:30;const px=cx+Math.cos(a)*r,py=H/2+Math.sin(a)*r;k?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();}
 ctx.globalAlpha=1;
 // Frayed stencil perimeter, overspray, pinholes and scratches expose the olive body.
 ctx.globalCompositeOperation='destination-out';
 for(let k=0;k<2400;k++){const px=x+rnd()*w,py=y+rnd()*h,d=Math.min(px-x,x+w-px,py-y,y+h-py);if(d<12||rnd()<.38){ctx.globalAlpha=d<12?.20+rnd()*.75:.08+rnd()*.35;ctx.beginPath();ctx.arc(px,py,.35+rnd()*(d<12?7:2.6),0,Math.PI*2);ctx.fill();}}
 for(let k=0;k<110;k++){ctx.globalAlpha=.12+rnd()*.24;ctx.fillRect(x+rnd()*w,y+rnd()*h,1+rnd()*12,.4+rnd()*1.6);}
 ctx.globalCompositeOperation='source-over';
 for(let k=0;k<2400;k++){const side=k%4;let px=x+rnd()*w,py=y+rnd()*h;const off=(rnd()-.5)*24;if(side===0)px=x+off;else if(side===1)px=x+w+off;else if(side===2)py=y+off;else py=y+h+off;ctx.fillStyle=ink[Math.max(0,Math.min(2,Math.floor((py-y)/(h/3))))];ctx.globalAlpha=.025+rnd()*.20;ctx.beginPath();ctx.arc(px,py,.35+rnd()*1.6,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const mat=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.025,depthWrite:false,roughness:.92,metalness:0,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 visual.updateMatrixWorld(true);const inv=new T.Matrix4().copy(visual.matrixWorld).invert(),bounds=new T.Box3().setFromObject(asset),meshes=[];asset.traverse(o=>{if(o.isMesh)meshes.push(o);});
 const ray=new T.Raycaster();const normalMatrix=new T.Matrix3();
 // Grid is generated once at loading; each vertex sits directly on the visible truck panel.
 for(const face of [-1,1,0]){
  const cols=30,rows=20,grid=[],width=face?1.30:.87,height=face?.88:.59;
  const direction=face?new T.Vector3(-face,0,0):new T.Vector3(0,0,-1);
  const outer=face?(face>0?bounds.max.x:bounds.min.x)+face*.25:bounds.max.z+.25;
  for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
   const u=k/cols,v=j/rows,offset=(u-.5)*width,yy=1.83+(v-.5)*height;
   const origin=face?new T.Vector3(outer,yy,.85-face*offset):new T.Vector3(offset,yy,outer);
   ray.set(origin,direction);ray.near=0;ray.far=.85;
   const hit=ray.intersectObjects(meshes,false)[0];if(!hit?.face){grid.push(null);continue;}
   const n=hit.face.normal.clone().applyMatrix3(normalMatrix.getNormalMatrix(hit.object.matrixWorld)).normalize();
   if(n.dot(direction)>-.20){grid.push(null);continue;}
   const point=hit.point.clone().addScaledVector(n,.004).applyMatrix4(inv);grid.push({point,u,v});
  }
  const pos=[],uv=[];const tri=(a,b,c)=>{if(!a||!b||!c||a.point.distanceTo(b.point)>.18||b.point.distanceTo(c.point)>.18||c.point.distanceTo(a.point)>.18)return;for(const q of [a,b,c]){pos.push(q.point.x,q.point.y,q.point.z);uv.push(q.u,q.v);}};
  for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){const a=grid[j*(cols+1)+k],b=grid[j*(cols+1)+k+1],c=grid[(j+1)*(cols+1)+k],d=grid[(j+1)*(cols+1)+k+1];tri(a,b,c);tri(b,d,c);}
  if(pos.length){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const decal=new T.Mesh(geo,mat);decal.renderOrder=3;decal.receiveShadow=true;visual.add(decal);}
 }
}
