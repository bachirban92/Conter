// Run with: node tests/release-check.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=Object.fromEntries(['map-registry.js','game.js','bootstrap.js','multiplayer.js','index.html','maps.html'].map(p=>[p,readFileSync(new URL('../'+p,import.meta.url),'utf8')]));
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
for(const p of Object.keys(files).filter(p=>p.endsWith('.js')))new AsyncFunction(files[p].replace(/^import .*$/gm,'').replace(/^export /gm,'').replaceAll('import.meta.url',"'https://example.invalid/script.js'"));
const registry=new Function(files['map-registry.js'].replace(/^export /gm,'')+';return {assault,beirut,selectMap,validateMap};')();
assert.equal(registry.selectMap().id,'assault');
assert.ok(registry.validateMap(registry.assault).spawns>0);
assert.equal((files['maps.html'].match(/<article class="tile">/g)||[]).length,2);
const nav=registry.validateMap(registry.beirut);assert.equal(nav.nodes,nav.reachable);
assert.ok(files['maps.html'].includes('map=old-beirut'));
assert.ok(files['maps.html'].includes('map=assault'));
assert.ok(files['game.js'].includes('return {map:mapConfig.id,p:'));
assert.ok(files['multiplayer.js'].includes('p_map:map'));
console.log('Both map registries, navigation, menu, module syntax and multiplayer contract passed.');
