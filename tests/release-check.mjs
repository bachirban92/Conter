// Run with: node tests/release-check.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=Object.fromEntries(['cedar-assets.js','cedar-art.js','cedar-lighting.js','cedar-ridge.js','map-registry.js','game.js','bootstrap.js','multiplayer.js','index.html','maps.html'].map(p=>[p,readFileSync(new URL('../'+p,import.meta.url),'utf8')]));
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
for(const p of Object.keys(files).filter(p=>p.endsWith('.js')))new AsyncFunction(files[p].replace(/^import .*$/gm,'').replace(/^export /gm,'').replaceAll('import.meta.url',"'https://example.invalid/script.js'"));
const registry=new Function(files['cedar-ridge.js'].replace(/^import .*$/gm,'').replace(/^export /gm,'')+'\n'+files['map-registry.js'].replace(/^import .*$/gm,'').replace(/^export /gm,'')+';return {assault,beirut,cedarRidge,selectMap,validateMap};')();
assert.equal(registry.selectMap().id,'assault');
assert.ok(registry.validateMap(registry.assault).spawns>0);
assert.equal((files['maps.html'].match(/<article class="tile">/g)||[]).length,3);
const nav=registry.validateMap(registry.beirut);assert.equal(nav.nodes,nav.reachable);
assert.ok(files['maps.html'].includes('map=old-beirut'));
assert.ok(files['maps.html'].includes('map=assault'));
assert.ok(files['game.js'].includes('return {map:mapConfig.id,p:'));
assert.ok(files['multiplayer.js'].includes('p_map:map'));
const cedar=registry.validateMap(registry.cedarRidge);assert.equal(cedar.nodes,cedar.reachable);
assert.equal(registry.selectMap('https://example.invalid/?map=cedar-ridge').id,'cedar-ridge');
const d=registry.cedarRidge.diagnostics();assert.ok(d.villaGround>20&&d.villaUpper>20&&d.balcony>10&&d.westStairs>5&&d.eastStairs>5&&d.guest>10&&d.garage>10&&d.poolDeck>10&&d.spawns>=8);
console.log('All three map registries, navigation, menu, module syntax and multiplayer contract passed.');
