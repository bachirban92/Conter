import {startRam,advanceRam} from '../vehicle-ram.js';
function sim(move,origin=[0,0,36],dt=.016){let p=origin,k=startRam(1,0),peak=p[2],landed=false;for(let i=0;i<300&&k;i++){const r=advanceRam(p,k,dt,move);p=r.p;k=r.k;peak=Math.max(peak,p[2]);landed||=r.landed;}return {p,k,peak,landed};}
const flat=sim((a,b)=>b[2]>=36),wall=sim((a,b)=>b[2]>=36&&b[0]<80),raised=sim((a,b)=>b[2]>=156,[0,0,156]),lower=sim((a,b)=>b[2]>=36,[0,0,96]),slow=sim((a,b)=>b[2]>=36,[0,0,36],.08);
const tests=[['five metre throw',Math.abs(flat.p[0]-200)<1],['airborne apex',flat.peak>90],['landing',flat.landed&&Math.abs(flat.p[2]-36)<.1],['wall collision',wall.p[0]<80&&wall.landed],['elevated floor',Math.abs(raised.p[2]-156)<.1],['lower floor landing',lower.landed&&Math.abs(lower.p[2]-36)<.1],['consistent 12.5fps',Math.abs(slow.p[0]-200)<1],['zero direction',startRam(0,0)===null]];
for(const [name,passed] of tests){if(!passed)throw Error(name);console.log('PASS',name);}
