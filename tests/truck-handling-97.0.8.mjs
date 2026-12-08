import {vehicleSpecs,vehicleSurface,sweepVehicle,truckEscapeSurface} from '../vehicle-physics.js';
const v={spec:vehicleSpecs[0],p:[0,0,36],yaw:0,pitch:0,roll:0,speed:3};
const ground=p=>p[2]>=36, corridor=p=>p[2]>=36&&Math.abs(p[0])<35;
const f=(a,p,y)=>vehicleSurface(a,p,y,ground),wall=p=>p[2]>=36&&p[1]<105;
const wallFit=(a,p,y)=>vehicleSurface(a,p,y,wall)||truckEscapeSurface(a,p,y,wall);
const toward=sweepVehicle(v,.5,0,wallFit),overlapPose={...v,p:[0,11,36],speed:-2};
const tests=[['flat ground',vehicleSurface(v,v.p,0,ground)?.p[2]===36],['narrow corridor',!!vehicleSurface(v,v.p,0,corridor)],['forward',sweepVehicle(v,.1,0,f).p[1]>0],['reverse',sweepVehicle({...v,speed:-3},.1,0,f).p[1]<0],['low speed steering',Math.abs(sweepVehicle({...v,speed:.4},.1,1,f).yaw)>.03],['wall stops truck',toward.blocked&&toward.p[1]<15],['reverse after wall',sweepVehicle({...v,p:toward.p,speed:-2},.2,0,wallFit).p[1]<toward.p[1]],['escape pre-existing contact',!!truckEscapeSurface(overlapPose,[0,9,36],0,wall)],['reject blocked end',!truckEscapeSurface(overlapPose,[0,13,36],0,wall)],['motorcycle unchanged',vehicleSpecs[1].width===.93]];
for(const [name,passed] of tests){if(!passed)throw Error(name);console.log('PASS',name);}
