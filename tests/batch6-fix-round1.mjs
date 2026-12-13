// Deterministic logic harness; browser paint/hit-testing remains an omp check.
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const names=['liquid-orbital-lens','radial-context-menu','dropzone-upload-card','liquid-mesh-shader-bg','scroll-reveal-paragraph'];
const html=n=>readFileSync(new URL('../components/'+n+'/index.html',import.meta.url),'utf8');
const script=n=>html(n).match(/<script>([\s\S]*?)<\/script>/)[1];
function fn(n,name){const s=script(n),start=s.indexOf('function '+name+'(');assert(start>=0);const open=s.indexOf('{',start);let depth=1,i=open+1;for(;depth;i++){if(s[i]==='{')depth++;if(s[i]==='}')depth--}return (s.slice(start-6,start)==='async '?'async ':'')+s.slice(start,i)}
const tokens=readFileSync(new URL('../site/assets/tokens.css',import.meta.url),'utf8');
for(const n of names){const h=html(n);new vm.Script(script(n));assert(h.includes(tokens));assert.equal(readdirSync(new URL('../components/'+n,import.meta.url)).length,2);assert(!/\.on[a-z]+\s*=/.test(h));const used=new Set(h.slice(h.indexOf('</style>')).match(/--uiw-[a-z0-9-]+/g));const readme=readFileSync(new URL('../components/'+n+'/README.md',import.meta.url),'utf8').split('## Design tokens')[1].split('## Structure')[0];for(const t of used)assert(readme.includes('`'+t+'`'),n+': '+t);console.log('PASS '+n+': syntax, canonical tokens, token documentation, event registration, two-file contract')}
// Exercise the actual fallback drawing function with a recording 2D context.
{
 const calls=[],ctx=new Proxy({}, {get:(_,k)=>(...args)=>calls.push([k,...args]),set:()=>true});
 vm.runInNewContext(fn(names[0],'drawFallback')+';drawFallback()', {sceneImage:{},fallbackCanvas:{getContext:k=>{assert.equal(k,'2d');return ctx}},sceneCanvas:{},radius:()=>90,x:.5,y:.5,mag:1.5,Math,color:n=>n,reduceTransparency:{matches:true}});
 assert.equal(calls.filter(c=>c[0]==='drawImage').length,2);assert(calls.some(c=>c[0]==='clip'));assert.equal(calls.findLast(c=>c[0]==='drawImage')[4],120);
 console.log('PASS lens: separate 2D canvas draws scene plus clipped magnified region in RT mode');
}
// Actual draw scheduling: static pointer moves and offscreen/hidden gates.
{
 let requests=0;const c={staticFrame:true,gl:{},raf:0,visible:true,pageVisible:true,requestAnimationFrame:()=>++requests,render:()=>{}};vm.createContext(c);vm.runInContext(fn(names[3],'draw')+';'+fn(names[3],'setPointer')+';setPointer({})',c);assert.equal(requests,0);c.visible=false;vm.runInContext('draw()',c);assert.equal(requests,0);c.visible=true;c.pageVisible=false;vm.runInContext('draw()',c);assert.equal(requests,0);c.pageVisible=true;vm.runInContext('draw();draw()',c);assert.equal(requests,1);console.log('PASS mesh: static pointer makes zero requests; independent pause gates; single queued frame');
}
{
 const c={root:{},getComputedStyle:()=>({getPropertyValue:()=>c.value})};vm.createContext(c);vm.runInContext(fn(names[2],'speed'),c);for(const [value,expected]of [['.2s',600],['.35s',1200],['.6s',2400]]){c.value=value;assert.equal(vm.runInContext('speed()',c),expected)}
 c.pointers=new Set([1]);c.mutations=[];c.count=0;vm.runInContext(fn(names[2],'mutate')+';mutate(()=>count++)',c);assert.equal(c.count,0);c.pointers.clear();vm.runInContext('mutations.shift()()',c);assert.equal(c.count,1);console.log('PASS upload: duration presets and pointer-down mutation deferral');
}
{
 const items=Array.from({length:5},()=>({tabIndex:-1,focus(){this.focused=true}})),c={items,open:true,index:0};vm.createContext(c);vm.runInContext(fn(names[1],'rove')+';rove(3)',c);assert.deepEqual(items.map(i=>i.tabIndex),[-1,-1,-1,0,-1]);c.open=false;vm.runInContext('rove(3,false)',c);assert(items.every(i=>i.tabIndex===-1));console.log('PASS menu: roving focus and zero closed tab stops');
}
{
 const words=Array.from({length:72},()=>({classList:{toggle(k,v){this.lit=v}},getBoundingClientRect:()=>({top:9999,height:10})}));const c={words,raf:1,enhanced:true,native:false,reduceMotion:{matches:false},scroller:{scrollTop:599,scrollHeight:1000,clientHeight:400,getBoundingClientRect:()=>({top:0,height:400})}};vm.runInNewContext(fn(names[4],'update')+';update()',c);assert(words.every(w=>w.classList.lit));console.log('PASS scroll: fallback end state lights 72/72 words');
}
// Exercise real deferred writers with controlled settle gates and versions.
{
 let timer, writes=[];const c={version:0,announceTimer:0,mag:1.35,dragging:false,frameEl:{getAnimations:()=>[]},frame:async()=>{},clearTimeout:()=>{},setTimeout:f=>(timer=f,1),live:{set textContent(v){writes.push(v)}}};vm.createContext(c);vm.runInContext(fn(names[0],'announce'),c);for(let i=0;i<6;i++){c.mag+=.05;vm.runInContext('announce()',c)}assert.equal(writes.length,0);await timer();assert.deepEqual(writes,['Magnification 1.65 times']);vm.runInContext('announce()',c);c.version++;await timer();assert.equal(writes.length,1);console.log('PASS lens: six-key stream coalesces to final value; superseded write discarded');
}
{
 const writes=[],frames=[];const c={announcements:[],announcing:false,version:1,running:()=>false,frame:()=>new Promise(r=>frames.push(r)),live:{set textContent(v){writes.push(v)}}};vm.createContext(c);vm.runInContext(fn(names[2],'announce')+';'+fn(names[2],'drain')+';announce("a uploaded");announce("b uploaded")',c);for(let i=0;i<12;i++){frames.shift()?.();await Promise.resolve();await Promise.resolve()}assert.deepEqual(writes,['a uploaded','b uploaded']);console.log('PASS upload: distinct simultaneous completions are written in queue order');
}

console.log('ALL DETERMINISTIC CHECKS PASS');
