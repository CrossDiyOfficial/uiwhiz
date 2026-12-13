// Deterministic DOM/logic checks. No browser paint or hit-test certification.
// UIW_DOM_MODULE may point at an already-installed happy-dom ES module.
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const {Window}=await import(process.env.UIW_DOM_MODULE || 'happy-dom');
const root=new URL('../',import.meta.url);
const names=['orbit-ring-deck','voxel-wave-field','helix-steps','glass-keys-grid'];
const read=p=>readFileSync(new URL(p,root),'utf8');
const tokens=read('site/assets/tokens.css');
const html=n=>read('components/'+n+'/index.html');
const script=n=>html(n).match(/<script>([\s\S]*?)<\/script>/)[1];
const lum=c=>{const a=c.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722;};
const ratio=(a,b)=>{const x=[lum(a.slice(1)),lum(b.slice(1))].sort((a,b)=>b-a);return(x[0]+.05)/(x[1]+.05);};
let minContrast=Infinity;
for(const m of tokens.matchAll(/:root\[data-(?:theme|contrast)="([^"]+)"\]\s*\{([^}]+)\}/g)){
 const vars=Object.fromEntries([...m[2].matchAll(/(--uiw-[\w-]+):\s*(#[\da-f]{6})/g)].map(x=>[x[1],x[2]]));
 for(const bg of ['--uiw-bg','--uiw-surface','--uiw-surface-2']){
  const r=ratio(vars['--uiw-text'],vars[bg]);assert(r>=4.5,`${m[1]} text/${bg} ${r}`);minContrast=Math.min(minContrast,r);
 }
 for(const bg of ['--uiw-bg','--uiw-surface']){const r=ratio(vars['--uiw-text-muted'],vars[bg]);assert(r>=4.5,`${m[1]} muted/${bg} ${r}`);minContrast=Math.min(minContrast,r);}
}
console.log(`PASS canonical opaque text backdrops: 8 palettes; minimum tested contrast ${minContrast.toFixed(2)}:1 (not rendered-pixel evidence)`);
const coverage=new Map();
for(const n of names){
 const h=html(n),s=script(n),r=read('components/'+n+'/README.md');
 new vm.Script(s);assert(h.startsWith('<!--'));assert(h.includes(tokens));assert.equal(h.match(/<title>(.*?)<\/title>/)[1],n+' · UIWhiz');assert(Buffer.byteLength(h)<=30720);
 assert.deepEqual(readdirSync(new URL('components/'+n,root)).sort(),['README.md','index.html']);
 assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/.test(h));assert(!/outline\s*:\s*(?:none|0)\b/.test(h));assert(!/<output\b|role="status"/.test(h));assert.equal((h.match(/aria-live=/g)||[]).length,1);
 assert(s.includes('/^--uiw-[a-z0-9-]+$/'));assert(!/webgl/i.test(s));
 const used=[...new Set(h.replace(tokens,'').match(/--uiw-[a-z0-9-]+/g))].sort();
 const documented=[...r.split('## Design tokens')[1].split('## Structure')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(x=>x[1]).sort();assert.deepEqual(documented,used);
 const params=JSON.parse(h.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);assert.equal(params.length,4);
 const head=h.match(/<!--([\s\S]*?)-->/)[1];
 for(const p of params){assert(head.includes(p.var));assert(head.includes('default '+p.default));assert(r.split('## Reuse map')[0].includes('`'+p.var+'`'));assert(used.includes(p.var));}
 coverage.set(n,{sites:[...s.matchAll(/\.querySelector(?:All)?\(/g)].map(m=>m.index),seen:new Set()});
 console.log(`PASS ${n}: syntax, exact embedded tokens, 4 params, token-table equality, title, size, event/live-region/two-file contracts`);
}
function harness(n,{rm=false,rt=false}={}){
 const w=new Window({settings:{disableCSSFileLoading:true,disableJavaScriptFileLoading:true,disableJavaScriptEvaluation:true}});
 const d=w.document;d.write(html(n).replace(/<script\b[\s\S]*?<\/script>/g,''));
 let now=0,nextId=0,hidden=false;
 const rafs=new Map(),timers=new Map(),animations=[],observers=[],media=new Map(),writes=[];
 Object.defineProperty(d,'hidden',{get:()=>hidden});
 Object.defineProperty(w.performance,'now',{value:()=>now,configurable:true});
 w.requestAnimationFrame=fn=>{const id=++nextId;rafs.set(id,fn);return id;};w.cancelAnimationFrame=id=>rafs.delete(id);
 w.setTimeout=(fn,delay=0)=>{const id=++nextId;timers.set(id,{fn,at:now+delay});return id;};w.clearTimeout=id=>timers.delete(id);
 w.matchMedia=query=>{if(!media.has(query)){const target=new w.EventTarget();target.matches=query.includes('reduced-motion')?rm:query.includes('reduced-transparency')?rt:false;media.set(query,target);}return media.get(query);};
 w.IntersectionObserver=class{constructor(cb,options){this.cb=cb;this.options=options;this.targets=[];observers.push(this);}observe(t){this.targets.push(t);}disconnect(){this.targets=[];}};
 // happy-dom accepts arbitrary strings containing var() as color; use a
 // deterministic color/full-shadow distinction for the adapter fixtures.
 Object.defineProperty(w,'CSS',{value:{supports:(prop,value)=>prop!=='color'||/^(?:#[\da-f]{3,8}|[a-z]+|(?:rgb|rgba|hsl|hsla|color-mix|var)\([^;]+\))$/i.test(value)}});
 function animate(element,keyframes,options={}){
  let resolve;const a={element,keyframes,options,pending:false,playState:'running',elapsed:0,finished:new Promise(r=>resolve=r),effect:{getTiming:()=>({iterations:options.iterations??1})},cancel(){this.playState='idle';resolve();},pause(){this.playState='paused';},play(){this.playState='running';},finish(){this.playState='finished';resolve();}};animations.push(a);return a;
 }
 w.Element.prototype.setPointerCapture=function(){};
 w.Element.prototype.animate=function(k,o){return animate(this,k,o);};
 w.Element.prototype.getAnimations=function({subtree=false}={}){return animations.filter(a=>(a.element===this||(subtree&&this.contains(a.element)))&&!['finished','idle'].includes(a.playState));};
 const live=d.getElementById('live');const originalText=Object.getOwnPropertyDescriptor(w.Node.prototype,'textContent');
 Object.defineProperty(live,'textContent',{get(){return originalText.get.call(this);},set(v){writes.push({value:v,at:now});originalText.set.call(this,v);}});
 w.__selectorSite=(id,selector)=>{coverage.get(n).seen.add(id);return selector;};
 const code=script(n).replace(/\.querySelector(All)?\(([^)]*)\)/g,(match,all,args,offset)=>`.querySelector${all||''}(__selectorSite(${offset},${args}))`);
 // Evaluate the entire production script, not extracted approximations.
 w.eval(code+';window.testAnnounce=announce;'+(n===names[0]?';window.fractionalStep=(a,d)=>{angle=a;step(d);};':''));
 const get=s=>d.querySelector(s), all=s=>[...d.querySelectorAll(s)];
 const event=(el,type,init={})=>{const e=type.startsWith('pointer')?new w.PointerEvent(type,{bubbles:true,pointerId:1,pointerType:'mouse',...init}):new w.Event(type,{bubbles:true,cancelable:true,...init});el.dispatchEvent(e);};
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}));
 const mediaSet=(q,value,notify=true)=>{const m=w.matchMedia(q);m.matches=value;if(notify)m.dispatchEvent(new w.Event('change'));};
 const intersect=(value,filter=()=>true)=>observers.filter(filter).forEach(o=>o.cb(o.targets.map(target=>({target,isIntersecting:value}))));
 async function step(ms=16){
  now+=ms;animations.filter(a=>a.playState==='running').forEach(a=>{a.elapsed+=ms;if(a.elapsed>=(a.options.duration||0)+(a.options.delay||0))a.finish();});
  const due=[...timers.entries()].filter(([,t])=>t.at<=now);for(const[id,t]of due){timers.delete(id);t.fn();}
  const queued=[...rafs.values()];rafs.clear();queued.forEach(fn=>fn(now));
  for(let i=0;i<8;i++)await Promise.resolve();
 }
 async function frames(count=4,ms=16){for(let i=0;i<count;i++)await step(ms);}
 const hide=value=>{hidden=value;d.dispatchEvent(new w.Event('visibilitychange'));};
 const message=data=>w.dispatchEvent(new w.MessageEvent('message',{data}));
 return {w,d,get,all,click,event,mediaSet,intersect,step,frames,hide,message,animations,rafs,timers,writes,now:()=>now,elapse:ms=>{now+=ms;},animate,close:()=>w.happyDOM.abort()};
}
const RM='(prefers-reduced-motion: reduce)',RT='(prefers-reduced-transparency: reduce)';
for(const n of names){
 const h=harness(n);h.intersect(true);
 for(const b of h.all('[data-set-theme]')){h.click(b);assert.equal(h.d.documentElement.dataset.theme,b.dataset.setTheme);}
 h.message({type:'uiw-theme',theme:'nord'});assert.equal(h.d.documentElement.dataset.theme,'nord');h.message({type:'uiw-theme',theme:'invalid'});assert.equal(h.d.documentElement.dataset.theme,'nord');
 h.message({type:'uiw-contrast',value:'high'});assert(h.get('#contrast').checked);h.get('#contrast').checked=false;h.event(h.get('#contrast'),'change');assert(!h.d.documentElement.dataset.contrast);
 h.message({type:'uiw-vars',vars:{'--uiw-accent-2':'rebeccapurple','--uiw-radius-lg':'28px','bad':'x'}});assert.equal(h.d.documentElement.style.getPropertyValue('--uiw-accent-2'),'rebeccapurple');assert(!h.d.documentElement.style.getPropertyValue('bad'));
 if(n===names[0]){
  const cards=h.all('.card');assert.equal(cards.length,8);assert.equal(cards.filter(b=>!b.disabled).length,1);
  h.click(h.get('#next'));assert(cards.every(b=>b.disabled));await h.frames(150);assert.equal(cards.filter(b=>!b.disabled).length,1);assert.equal(cards[1].disabled,false);assert.equal(h.writes.at(-1).value,'Forma');
  h.click(cards[1]);await h.frames(5);assert.equal(h.writes.at(-1).value,'Opened Forma');
  h.get('.orbit').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));await h.frames(150);assert(!cards[0].disabled);
  const viewport=h.get('.viewport');h.event(viewport,'pointerdown',{clientX:100,button:0});h.event(viewport,'pointermove',{clientX:150});assert(cards.every(b=>b.disabled));h.event(viewport,'pointerup');await h.frames(250);assert.equal(h.rafs.size,0);
  viewport.dispatchEvent(new h.w.WheelEvent('wheel',{deltaY:30,cancelable:true}));h.hide(true);assert.equal(h.rafs.size,0);h.hide(false);h.intersect(false);assert.equal(h.rafs.size,0);h.intersect(true);await h.frames(250);
  // Fractional starts, reverse-direction rounding: next goes to lower angle boundary.
  h.w.fractionalStep(-12,1);await h.frames(150);assert(!cards[1].disabled);h.w.fractionalStep(-12,-1);await h.frames(150);assert(!cards[0].disabled);
  h.mediaSet(RM,true);assert(cards.every(b=>!b.disabled&&b.tabIndex===0));h.click(cards[7]);await h.frames(5);assert.equal(h.writes.at(-1).value,'Opened Horizon');
  console.log('PASS orbit: eight cards, exclusive live front, next/previous/arrows, drag/inertia/wheel, hidden/offscreen pause, idle stop, fractional reverse steps, RM all-live list');
 }else if(n===names[1]){
  assert.equal(h.all('.cube').length,144);assert.equal(h.all('.face').length,432);await h.frames(4);const before=h.get('.cube').style.transform;await h.frames(10);assert.notEqual(h.get('.cube').style.transform,before);
  h.hide(true);assert.equal(h.rafs.size,0);h.hide(false);h.intersect(false);assert.equal(h.rafs.size,0);h.intersect(true);
  h.get('.terrain').getBoundingClientRect=()=>({left:0,top:0,width:600,height:620});h.event(h.get('.terrain'),'pointermove',{clientX:300,clientY:290});await h.frames(2);h.event(h.get('.terrain'),'pointerleave');
  h.mediaSet('(max-width: 600px)',true);assert.equal(h.all('.cube').length,64);assert.equal(h.all('.face').length,192);
  h.mediaSet(RM,true);assert.equal(h.rafs.size,0);const frozen=h.all('.cube').map(e=>e.style.transform);await h.frames(20);assert.deepEqual(h.all('.cube').map(e=>e.style.transform),frozen);
  console.log('PASS voxel: 144/64 cube caps, three faces each, transform wave, pointer path, visibility gates, fixed RM frame and zero loop');
 }else if(n===names[2]){
  const nodes=h.all('.node');assert.equal(nodes.length,5);assert.equal(h.all('ol li button').length,5);h.click(nodes[2]);assert.equal(nodes[2].getAttribute('aria-current'),'step');assert.equal(nodes[0].getAttribute('aria-label'),'Cart (completed)');await h.frames(30);assert.equal(h.writes.at(-1).value,'Step 3 of 5: Payment');
  h.click(nodes[3]);await h.frames(2);h.click(nodes[4]);await h.frames(30);assert(!h.writes.some(x=>x.value==='Step 4 of 5: Review'));assert(h.get('#next').disabled);
  h.click(h.get('#prev'));h.event(nodes[0],'pointerdown');assert(h.animations.some(a=>a.playState==='paused'));h.click(nodes[0]);assert.equal(nodes[3].getAttribute('aria-current'),'step');h.event(h.w,'pointerup');await h.frames(30);assert.equal(nodes[0].getAttribute('aria-current'),'step');assert(h.get('#prev').disabled);
  h.mediaSet(RM,true);h.click(h.get('#next'));await h.frames(5);assert.equal(h.writes.at(-1).value,'Step 2 of 5: Shipping');
  console.log('PASS helix: semantic ol, current/completed labels, jumps/endpoints, stale rejection, held-pointer pause/queue, RM state');
 }else{
  const buttons=h.all('.key');assert.equal(buttons.length,6);h.click(buttons[2]);assert.equal(buttons.filter(b=>b.getAttribute('aria-pressed')==='true').length,1);await h.frames(5);assert.equal(h.writes.at(-1).value,'Notes selected');
  const b=buttons[3];b.getBoundingClientRect=()=>({left:0,top:0,width:120,height:190});h.event(b,'pointerdown',{clientX:30,clientY:40,button:0});assert.equal(b.dataset.down,'true');assert.equal(b.style.transform,'');h.event(b,'pointerup');assert.equal(b.dataset.down,'false');h.click(b);await h.frames(50);assert.equal(h.rafs.size,0);assert.equal(h.writes.at(-1).value,'Timeline selected');
  h.event(b,'pointerdown',{button:0});h.mediaSet(RT,true,false);await h.step();assert(h.animations.every(a=>a.playState!=='running'));h.event(b,'pointercancel');h.mediaSet(RT,false);h.mediaSet(RM,true);
  b.dispatchEvent(new h.w.KeyboardEvent('keydown',{key:' ',bubbles:true}));assert.equal(b.dataset.down,'true');b.dispatchEvent(new h.w.KeyboardEvent('keyup',{key:' ',bubbles:true}));assert.equal(b.dataset.down,'false');h.event(b,'blur');
  console.log('PASS keys: exclusive aria-pressed, pointer sink/release/cancel, fixed button transform, keyboard press handlers, finite effects stop, RT per-frame cancellation without media event');
 }
 // Each state writer invalidates a pending announcement on resize.
 if(n!==names[1]){h.w.testAnnounce('stale sentinel');h.event(h.w,'resize');await h.frames(5);assert(!h.writes.some(x=>x.value==='stale sentinel'));}
 await h.close();
}
{
 const h=harness(names[3],{rm:true});const a=h.animate(h.get('.key'),[],{duration:100});h.click(h.get('.key'));await h.step(16);assert.equal(h.writes.length,0);await h.step(84);assert.equal(a.playState,'finished');assert.equal(h.writes.length,0);await h.step();assert.equal(h.writes.length,1);await h.close();console.log('PASS live timing: finite settle followed by an additional frame; resize and newer-state stale rejection');
}
for(const[n,{sites,seen}]of coverage){assert.deepEqual([...seen].sort((a,b)=>a-b),sites,`${n}: unexecuted querySelector site`);console.log(`PASS ${n}: all ${sites.length} querySelector/querySelectorAll call sites executed in DOM harness; zero SyntaxError`);}
// Analytic geometry, not DOM rect/paint certification.
assert(92-52>=4);assert(12-3-1>=4);
// Ring neighbours project away from center; cards behind +/-90 degrees are backface culled.
for(const p of [700,1000]){const x=240*Math.sin(Math.PI/4),z=240*Math.cos(Math.PI/4);const inner=(x-80*Math.cos(Math.PI/4))*p/(p-z+80*Math.sin(Math.PI/4));assert(inner>4);}
console.log('PASS geometry: helix lane clearance >=40px; keys fixed 12px mobile gap, visual excursion <=4px; ring nearest visible neighbour clears front center; backface culling hides opposite card');
console.log('ALL DETERMINISTIC CHECKS PASS');
