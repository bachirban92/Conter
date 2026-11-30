// Run with: node tests/release-check.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=Object.fromEntries(['map-registry.js','game.js','bootstrap.js','multiplayer.js','index.html','maps.html'].map(p=>[p,readFileSync(new URL('../'+p,import.meta.url),'utf8')]));
function releaseCheck(files){
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 const check=(v,m)=>{if(!v)throw Error(m)};
 for(const p of Object.keys(files).filter(p=>p.endsWith('.js')))new AsyncFunction(files[p].replace(/^import .*?;\n/,'').replace(/export /g,'').replaceAll('import.meta.url',"'https://example.invalid/script.js'"));
 const source=files['map-registry.js'].replace(/export /g,''),engine=files['game.js'];
 const registry=new Function('URL',source+`;const result={};for(const m of [assault,prism,aurora]){result[m.id]=validateMap(m);if(!m.online)throw Error('Online disabled: '+m.id);if(m.type==='procedural'){if(!m.spawns.every(p=>m.free(p)&&!m.free([p[0],p[1],p[2]-1])))throw Error('Invalid spawn floor');if(!m.spawns.some(p=>m.teamSide(p,'CT'))||!m.spawns.some(p=>m.teamSide(p,'T')))throw Error('Missing team spawn');}}for(const id of ['assault','prism','aurora'])if(selectMap('https://example.invalid/?room=room&map='+id).id!==id)throw Error('Map selection');if(selectMap('https://example.invalid/?room=legacy').id!=='assault')throw Error('Legacy invitation');return result;`)(URL);
 const start=engine.indexOf('function navStep('),end=engine.indexOf('function botCombatMove(',start);check(start>=0&&end>start,'Navigation section missing');
 const navCode=engine.slice(start,end);
 const navigation=new Function(source+`
 let total=0,steps=0;for(const mapConfig of [prism,aurora]){const navNodes=mapConfig.navigation(),free=mapConfig.free;
 const difficultyModes=[{pace:85,reaction:.85},{pace:118,reaction:.44},{pace:150,reaction:.23}],guns=[{mag:24}],botNames=['Viper','Ghost','Cipher','Rook','Echo','Shade'];let difficulty=1,combatTime=0,bots=[];
 `+navCode+`
 for(let d=0;d<3;d++){difficulty=d;for(let i=0;i<mapConfig.spawns.length;i++){const p=mapConfig.spawns[i],target=mapConfig.spawns[(i+5)%mapConfig.spawns.length];const b={name:botNames[i%6],weapon:0,p:p.slice(),hp:100};bots=[b];combatTime=0;resetBotNav(b);
 for(let f=0;f<2200;f++){combatTime+=.05;botNavigate(b,target,.05);steps++;if(!free(b.p))throw Error('Bot collision');if(navDistance(b.p,target)<4)break}
 if(navDistance(b.p,target)>=4)throw Error('Navigation destination not reached: '+mapConfig.id);total++;
 }}}return {routes:total,steps};`)();
 check(engine.includes('netModule.inviteLink(room,mapConfig.slug||mapConfig.id)'),'Invite missing map');
 check(engine.includes('return {map:mapConfig.id,p:'),'Sync missing map');
 check(files['multiplayer.js'].includes('p_map:map'),'Join missing map');
 for(const id of ['assault','digital-city'])check(files['maps.html'].includes('map='+id),'Missing menu link');check((files['maps.html'].match(/<article class="tile">/g)||[]).length===2,'Expected two map cards');
 return {registry,navigation,syntax:'passed',mapRouting:'passed',networkContract:'passed'};
}
const result=releaseCheck(files);assert.ok(result.navigation.routes>0);console.log(JSON.stringify(result,null,2));
