// Cedar Ridge atmosphere. All assets here are generated locally; no external network requests.
// A panorama is shared by the background and the PBR environment, with a direction-matched sun.
export const cedarAtmospheres=[
 {fog:0xb4c4cc,sky:0xc5dfff,ground:0x867c64,ambient:.74,sun:3.0,sunColor:0xffedcf,offset:[-9,15,10],exposure:1.15,environment:.67,zenith:[58,113,176],horizon:[189,213,222],below:[126,140,136],glow:[255,231,182],cloud:[244,245,238],cloudiness:.45},
 {fog:0xc3c6c7,sky:0xd5e1ff,ground:0x8d8068,ambient:.68,sun:2.8,sunColor:0xffdfaa,offset:[-13,8,5],exposure:1.13,environment:.66,zenith:[74,124,180],horizon:[220,217,202],below:[148,153,143],glow:[255,207,139],cloud:[250,239,215],cloudiness:.34},
 {fog:0xa7a2ac,sky:0xb8c4ed,ground:0x96755d,ambient:.48,sun:2.15,sunColor:0xffa15f,offset:[10,4,-11],exposure:1.20,environment:.56,zenith:[67,87,141],horizon:[224,166,128],below:[126,121,123],glow:[255,160,79],cloud:[228,171,143],cloudiness:.42},
 {fog:0x465571,sky:0x8dabe4,ground:0x555c66,ambient:.30,sun:.40,sunColor:0xb3ccff,offset:[-8,13,-7],exposure:1.27,environment:.38,zenith:[13,22,47],horizon:[60,81,113],below:[44,54,68],glow:[170,203,255],cloud:[102,120,151],cloudiness:.29}
];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
export function makeCedarSky(T,index){
 const m=cedarAtmospheres[index]||cedarAtmospheres[0],W=768,H=384;
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const g=canvas.getContext('2d'),im=g.createImageData(W,H),data=im.data;
 const len=Math.hypot(...m.offset),sun=m.offset.map(n=>n/len),night=index===3;
 for(let j=0;j<H;j++){const phi=(.5-(j+.5)/H)*Math.PI,y=Math.sin(phi),r=Math.cos(phi),haze=Math.exp(-Math.abs(y)*5.5);
  for(let i=0;i<W;i++){const a=((i+.5)/W-.5)*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r,dot=clamp(x*sun[0]+y*sun[1]+z*sun[2],-1,1),k=(j*W+i)*4;
   const t=smooth(0,.85,y),disk=smooth(Math.cos(night?.024:.018),Math.cos(night?.012:.008),dot),halo=Math.pow(Math.max(dot,0),night?95:12)*(night?.23:.39)+Math.pow(Math.max(dot,0),120)*.38;
   const u=x/(Math.max(y,.16)+.25),v=z/(Math.max(y,.16)+.25);
   let f=.5+.18*Math.sin(u*5.1+Math.sin(v*3.7))+.15*Math.sin(v*7.4+Math.sin(u*4.9))+.085*Math.sin(u*15.4+v*11.2)+.045*Math.sin(u*34.7-v*27.8);
   let cloud=smooth(1-m.cloudiness,1-m.cloudiness+.25,f)*smooth(.02,.14,y)*(1-smooth(.78,.98,y))*.78;
   for(let k0=0;k0<3;k0++){let color=y<0?mix(m.below[k0],m.horizon[k0],haze):mix(m.horizon[k0],m.zenith[k0],t);color=mix(color,m.glow[k0],halo);color=mix(color,m.cloud[k0],cloud*(1-disk));color=mix(color,night?[223,234,255][k0]:[255,252,237][k0],disk);data[k+k0]=Math.round(clamp(color,0,255));}
   data[k+3]=255;
  }}
 g.putImageData(im,0,0);const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.mapping=T.EquirectangularReflectionMapping;texture.name='Cedar sky '+index;return texture;
}
