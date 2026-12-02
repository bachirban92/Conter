// V87 — Market District HDR post-processing, shared by gameplay and inspection.
export function marketRenderProfile(quality,scale=1){
 if(quality<1||scale<.9)return {name:'Classic',enabled:false,samples:0,ao:0,bloom:0,aa:0};
 return quality>=2?{name:'High FX',enabled:true,samples:12,ao:.38,bloom:.085,aa:1}:{name:'Balanced FX',enabled:true,samples:6,ao:.27,bloom:0,aa:.85};
}
const vertex='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const brightShader=`
varying vec2 vUv;uniform sampler2D source;uniform vec2 texel;
vec3 threshold(vec3 c){float l=max(c.r,max(c.g,c.b));float k=smoothstep(1.05,2.7,l);return min(c,vec3(8.))*k;}
void main(){
 vec3 c=threshold(texture2D(source,vUv).rgb)*.28;
 c+=threshold(texture2D(source,vUv+vec2(texel.x,0.)*2.).rgb)*.15;
 c+=threshold(texture2D(source,vUv-vec2(texel.x,0.)*2.).rgb)*.15;
 c+=threshold(texture2D(source,vUv+vec2(0.,texel.y)*2.).rgb)*.15;
 c+=threshold(texture2D(source,vUv-vec2(0.,texel.y)*2.).rgb)*.15;
 c+=threshold(texture2D(source,vUv+texel*3.).rgb)*.06;
 c+=threshold(texture2D(source,vUv-texel*3.).rgb)*.06;
 gl_FragColor=vec4(c,1.);
}`;
const composite=`
varying vec2 vUv;
uniform sampler2D source,depthMap,bloomMap;
uniform vec2 texel,bloomTexel;
uniform mat4 invProjection;
uniform float aoStrength,bloomStrength,aaStrength,high,grade;
float luma(vec3 c){c=max(c,vec3(0.));return dot(c/(1.+c),vec3(.2126,.7152,.0722));}
vec2 safeUv(vec2 u){return clamp(u,texel*.5,1.-texel*.5);}
vec3 rgb(vec2 u){return texture2D(source,safeUv(u)).rgb;}
float dep(vec2 u){return texture2D(depthMap,safeUv(u)).r;}
vec3 reconstruct(vec2 u,float d){vec4 p=invProjection*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
float occlusion(float depth){
 if(depth>=.99998)return 0.;
 vec3 p=reconstruct(vUv,depth);
 vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
 vec3 a=reconstruct(safeUv(vUv+dx),dep(vUv+dx))-p,b=p-reconstruct(safeUv(vUv-dx),dep(vUv-dx));
 vec3 c=reconstruct(safeUv(vUv+dy),dep(vUv+dy))-p,d=p-reconstruct(safeUv(vUv-dy),dep(vUv-dy));
 vec3 n=cross(length(a)<length(b)?a:b,length(c)<length(d)?c:d);float nl=length(n);if(nl<.000001)return 0.;n/=nl;if(n.z<0.)n=-n;
 float radius=.72,screen=clamp(radius/max(.6,-p.z),.002,.065),sum=0.,weight=0.;
 vec2 aspect=vec2(texel.x/texel.y,1.);
 // Two interleaved radii, stable golden-angle sampling, reject sky and unrelated depths.
 for(int i=0;i<12;i++){
  if(i>=6&&high<.5)break;
  float ang=float(i)*2.399963,scale=.30+.70*fract(float(i)*.618034+.15);
  vec2 u=vUv+vec2(cos(ang),sin(ang))*screen*scale*aspect;
  if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)continue;
  float z=dep(u);if(z>=.99998)continue;
  vec3 delta=reconstruct(u,z)-p;float dist=length(delta);
  if(dist<.02||dist>radius*1.8)continue;
  float w=1.-smoothstep(radius*.12,radius*1.8,dist);
  sum+=max(0.,dot(n,delta/dist)-.14)*w;weight+=w;
 }
 return clamp(sum/max(2.,weight*.65),0.,1.);
}
vec3 antialias(vec3 center){
 float m=luma(center),nw=luma(rgb(vUv+texel*vec2(-1.,1.))),ne=luma(rgb(vUv+texel*vec2(1.,1.))),sw=luma(rgb(vUv+texel*vec2(-1.,-1.))),se=luma(rgb(vUv+texel*vec2(1.,-1.)));
 float lo=min(m,min(min(nw,ne),min(sw,se))),hi=max(m,max(max(nw,ne),max(sw,se)));
 if(hi-lo<max(.025,hi*.12))return center;
 vec2 dir=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));
 float reduce=max((nw+ne+sw+se)*.03125,.0078125);
 dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+reduce),vec2(-5.),vec2(5.))*texel;
 vec3 a=.5*(rgb(vUv+dir*(-.16667))+rgb(vUv+dir*.16667));
 vec3 b=a*.5+.25*(rgb(vUv-dir*.5)+rgb(vUv+dir*.5));
 float lb=luma(b);return mix(center,(lb<lo||lb>hi)?a:b,aaStrength);
}
void main(){
 vec3 col=antialias(rgb(vUv));
 float ao=occlusion(dep(vUv));col*=1.-ao*aoStrength;
 if(bloomStrength>0.){
  vec3 glow=texture2D(bloomMap,vUv).rgb*.40;
  glow+=(texture2D(bloomMap,vUv+vec2(bloomTexel.x,0.)).rgb+texture2D(bloomMap,vUv-vec2(bloomTexel.x,0.)).rgb+texture2D(bloomMap,vUv+vec2(0.,bloomTexel.y)).rgb+texture2D(bloomMap,vUv-vec2(0.,bloomTexel.y)).rgb)*.15;
  col+=glow*bloomStrength;
 }
 float l=dot(col,vec3(.2126,.7152,.0722));
 col=mix(vec3(l),col,1.045);col*=mix(vec3(.985,1.,1.025),vec3(1.025,1.,.975),smoothstep(.15,1.3,l)*grade);
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export function createMarketRenderer(T){
 let state=null,failed=false,reason='',last='Classic';const size=new T.Vector2();
 const camera=new T.Camera();
 function quad(fragment,uniforms,toneMapped){
  const m=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,toneMapped,depthTest:false,depthWrite:false});
  const s=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);return {scene:s,mesh:q,uniforms};
 }
 function release(){if(!state)return;state.color.dispose();state.glow.dispose();for(const p of [state.bright,state.final]){p.mesh.geometry.dispose();p.mesh.material.dispose();}state=null;}
 function init(){
  const opts={type:T.HalfFloatType,depthBuffer:true,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
  const color=new T.WebGLRenderTarget(1,1,opts);color.texture.colorSpace=T.LinearSRGBColorSpace;
  color.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);color.depthTexture.minFilter=color.depthTexture.magFilter=T.NearestFilter;
  const glow=new T.WebGLRenderTarget(1,1,{...opts,depthBuffer:false});glow.texture.colorSpace=T.LinearSRGBColorSpace;
  const bright=quad(brightShader,{source:{value:color.texture},texel:{value:new T.Vector2()}},false);
  const final=quad(composite,{source:{value:color.texture},depthMap:{value:color.depthTexture},bloomMap:{value:glow.texture},texel:{value:new T.Vector2()},bloomTexel:{value:new T.Vector2()},invProjection:{value:new T.Matrix4()},aoStrength:{value:0},bloomStrength:{value:0},aaStrength:{value:0},high:{value:0},grade:{value:1}},true);
  state={color,glow,bright,final};
 }
 function render(renderer,scene,view,quality,scale=1,forceClassic=false){
  const profile=marketRenderProfile(quality,scale);
  if(forceClassic||!profile.enabled||failed){release();last=failed?'Classic fallback':'Classic';renderer.render(scene,view);return last;}
  if(!renderer.extensions.has('EXT_color_buffer_float')){failed=true;reason='HDR framebuffer unsupported';release();last='Classic fallback';renderer.render(scene,view);return last;}
  const previous=renderer.getRenderTarget(),debug=renderer.debug,oldError=debug.onShaderError;
  let shaderError=false;
  try{
   if(!state)init();const p=state;renderer.getDrawingBufferSize(size);const w=Math.max(1,size.x|0),h=Math.max(1,size.y|0),bw=Math.max(1,w>>1),bh=Math.max(1,h>>1);
   if(p.color.width!==w||p.color.height!==h)p.color.setSize(w,h);
   if(profile.bloom>0&&(p.glow.width!==bw||p.glow.height!==bh))p.glow.setSize(bw,bh);
   else if(profile.bloom===0&&(p.glow.width!==1||p.glow.height!==1))p.glow.setSize(1,1);
   const u=p.final.uniforms;u.texel.value.set(1/w,1/h);u.bloomTexel.value.set(1/bw,1/bh);u.invProjection.value.copy(view.projectionMatrixInverse);u.aoStrength.value=profile.ao;u.bloomStrength.value=profile.bloom;u.aaStrength.value=profile.aa;u.high.value=profile.samples===12?1:0;
   p.bright.uniforms.texel.value.set(1/w,1/h);
   debug.onShaderError=(...args)=>{shaderError=true;if(oldError)oldError(...args);};
   renderer.setRenderTarget(p.color);renderer.render(scene,view);
   if(profile.bloom>0){renderer.setRenderTarget(p.glow);renderer.render(p.bright.scene,camera);}
   renderer.setRenderTarget(previous);renderer.render(p.final.scene,camera);
   if(shaderError)throw Error('Post-processing shader failed');
   last=profile.name;return last;
  }catch(e){failed=true;reason=String(e.message||e);release();renderer.setRenderTarget(previous);renderer.render(scene,view);last='Classic fallback';return last;}
  finally{debug.onShaderError=oldError;renderer.setRenderTarget(previous);}
 }
 return {render,dispose:release,get status(){return last},get reason(){return reason},get failed(){return failed}};
}
