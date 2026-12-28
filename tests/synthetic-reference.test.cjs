'use strict';

// Evaluate the exact renderer action, with a mock of the desktop IPC and UI.
// No network, real filesystem archive, Electron or browser is used.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const renderer=fs.readFileSync(path.join(__dirname,'../desktop-source/app/app/desktop.js'),'utf8');
const match=renderer.match(/let syntheticDemoLoading=false;[\s\S]*?const actions=\{[\s\S]*?( reference:async\(\)=>\{[\s\S]*?\n \},)\n pdf:async/);
assert.ok(match,'Exact reference action must exist');
assert.ok(renderer.includes('data-action="reference">SENTETİK örnek katmanlar</button>'));
assert.doesNotMatch(match[1],/fetch\s*\(|asi-turkiye|asi-akarsular/);
const clone=value=>JSON.parse(JSON.stringify(value));
function harness(initial=[],failOnce=''){
 const layers=clone(initial),writes=[],toasts=[],calls=[];
 let nextId=0,refreshes=0,network=0;
 const context=vm.createContext({
  api:async(command,data)=>{
   calls.push(command);
   if(command==='state')return {layers:clone(layers)};
   assert.equal(command,'layer');
   if(data.reference===failOnce){failOnce='';throw new Error('mock write failed')}
   layers.push(clone(data));writes.push(clone(data));
  },
  refresh:async()=>{refreshes++},
  toast:text=>toasts.push(text),
  crypto:{randomUUID:()=>String(++nextId)},
  fetch:()=>{network++;throw new Error('unexpected network')},
  XMLHttpRequest:()=>{network++;throw new Error('unexpected network')}
 });
 const action=vm.runInContext('let syntheticDemoLoading=false;({'+match[1]+'}).reference',context);
 return {layers,writes,toasts,calls,action,get refreshes(){return refreshes},get network(){return network}};
}
async function test(){
 const old=[{id:'user-layer',name:'Kullanıcı katmanı',reference:'asi-turkiye.geojson',data:{abc:123}}];
 const h=harness(old);
 await Promise.all([h.action(),h.action()]);
 assert.equal(h.writes.length,2,'rapid duplicate click should not duplicate layers');
 assert.deepEqual(h.layers[0],old[0],'existing user layer is not changed');
 assert.equal(h.refreshes,1);
 assert.match(h.toasts[0],/SENTETİK.*Yaklaş/);
 const [poly,line]=h.writes;
 assert.notEqual(poly.reference,line.reference);
 for(const layer of h.writes){
  assert.equal(layer.kind,'vector');
  assert.equal(layer.visible,true);
  assert.match(layer.name,/^SENTETİK/);
  assert.equal(layer.data.type,'FeatureCollection');
  assert.equal(layer.data.features.length,1);
  assert.equal(layer.data.features[0].type,'Feature');
  assert.equal(layer.data.features[0].properties.name,layer.name);
  assert.match(layer.data.features[0].properties.source,/^SENTETİK/);
  assert.match(layer.reference,/^azil-synthetic-demo-/);
 }
 const pg=poly.data.features[0].geometry,lg=line.data.features[0].geometry;
 assert.equal(pg.type,'Polygon');assert.equal(lg.type,'LineString');
 const ring=pg.coordinates[0];
 assert.ok(ring.length>=4);assert.deepEqual(ring[0],ring[ring.length-1]);
 assert.ok(lg.coordinates.length>=2);
 for(const pair of [...ring,...lg.coordinates])assert.ok(pair.length===2&&pair.every(n=>Number.isFinite(n)&&Math.abs(n)<0.1),'fictional points near 0,0');
 await h.action();assert.equal(h.writes.length,2);assert.equal(h.refreshes,2);
 assert.match(h.toasts[1],/zaten mevcut/);assert.equal(h.network,0);
 const partial=harness([poly]);await partial.action();
 assert.equal(partial.writes.length,1);assert.equal(partial.writes[0].reference,line.reference);
 const retry=harness([],line.reference);
 await assert.rejects(retry.action(),/mock write failed/);
 await retry.action();assert.equal(retry.writes.length,2,'retry does not re-add the first successful layer');
 assert.equal(retry.network,0);
 assert.ok(h.calls.every(x=>['state','layer'].includes(x)));
 console.log('PASS: synthetic GeoJSON, no network, concurrent/repeat/partial/retry deduplication, user-layer preservation');
}
test().catch(e=>{console.error(e);process.exitCode=1});
