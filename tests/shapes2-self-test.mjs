// Deterministic DOM/logic checks. No browser paint or hit-test certification.
// UIW_DOM_MODULE may point at an already-installed happy-dom ES module.
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const {Window}=await import(process.env.UIW_DOM_MODULE || 'happy-dom');
const root=new URL('../',import.meta.url);
const names=['gravity-well-field','metaball-ink-reveal','pixel-dissolve-card','point-cloud-morph'];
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
 w.ResizeObserver=class{observe(){}disconnect(){}};
 w.Element.prototype.scrollIntoView=function(){};
 w.Element.prototype.setPointerCapture=function(){};
 w.Element.prototype.animate=function(k,o){return animate(this,k,o);};
 w.Element.prototype.getAnimations=function({subtree=false}={}){return animations.filter(a=>(a.element===this||(subtree&&this.contains(a.element)))&&!['finished','idle'].includes(a.playState));};
 w.Element.prototype.getBoundingClientRect=function(){return {left:0,top:0,width:600,height:460};};
 w.HTMLCanvasElement.prototype.getContext=function(){return {createRadialGradient(){return {addColorStop(){}};},createLinearGradient(){return {addColorStop(){}};},fillRect(){},drawImage(){},putImageData(){},setTransform(){},clearRect(){},beginPath(){},arc(){},fill(){},stroke(){},ellipse(){},moveTo(){},lineTo(){},closePath(){},fillText(){},getImageData(){const data=new Uint8ClampedArray(600*300*4);for(let y=40;y<260;y+=4)for(let x=40;x<560;x+=4)data[(y*600+x)*4+3]=255;return {data};}};};
 const live=d.getElementById('live');const originalText=Object.getOwnPropertyDescriptor(w.Node.prototype,'textContent');
 Object.defineProperty(live,'textContent',{get(){return originalText.get.call(this);},set(v){writes.push({value:v,at:now});originalText.set.call(this,v);}});
 w.__selectorSite=(id,selector)=>{coverage.get(n).seen.add(id);return selector;};
 const code=script(n).replace(/\.querySelector(All)?\(([^)]*)\)/g,(match,all,args,offset)=>`.querySelector${all||''}(__selectorSite(${offset},${args}))`);
 // Evaluate the entire production script, not extracted approximations.
 w.eval(code+';window.testAnnounce=announce;window.inspect=()=>('+({[names[0]]:'{count:particles.length,maxTrail:Math.max(...particles.map(p=>p.trail.length)),bound:particles.filter(p=>p.bound).length}',[names[1]]:'{scene,target,phase,blobs:blobs.length}',[names[2]]:'{count:cells.length,progress,target,running}',[names[3]]:'{count:points.length,index,phase}'}[n])+');');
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
const RM='(prefers-reduced-motion: reduce)';
for(const n of names){
 const h=harness(n);h.intersect(true);
 for(const b of h.all('[data-theme-choice]')){h.click(b);assert.equal(h.d.documentElement.dataset.theme,b.dataset.themeChoice);}
 h.message({type:'uiw-theme',theme:'nord'});assert.equal(h.d.documentElement.dataset.theme,'nord');h.message({type:'uiw-theme',theme:'invalid'});assert.equal(h.d.documentElement.dataset.theme,'nord');
 h.message({type:'uiw-contrast',value:'high'});assert.equal(h.get('#contrast').getAttribute('aria-pressed'),'true');h.click(h.get('#contrast'));assert(!h.d.documentElement.dataset.contrast);
 h.message({type:'uiw-vars',vars:{'--uiw-accent-2':'rebeccapurple','bad':'x'}});assert.equal(h.d.documentElement.style.getPropertyValue('--uiw-accent-2'),'rebeccapurple');assert(!h.d.documentElement.style.getPropertyValue('bad'));
 if(n===names[0]){
  assert.equal(h.w.inspect().count,300);await h.frames(100);assert(h.w.inspect().bound>0);assert(h.w.inspect().maxTrail<=10);
  h.event(h.get('#stage'),'pointermove',{clientX:200,clientY:100});await h.frames(3);h.event(h.get('#stage'),'pointerleave');
  h.hide(true);assert.equal(h.rafs.size,0);h.hide(false);h.intersect(false);assert.equal(h.rafs.size,0);h.intersect(true);
  h.mediaSet('(max-width: 600px)',true);assert.equal(h.w.inspect().count,160);h.mediaSet(RM,true);assert.equal(h.rafs.size,0);
  h.click(h.get('#explore'));await h.frames(2);assert(h.writes.at(-1).value.includes('Captured'));
  console.log('PASS gravity: 300/160 caps, orbit capture, <=10 history, pointer/leave, hidden/offscreen stop, static RM, CTA');
 }else if(n===names[1]){
  assert.equal(h.w.inspect().blobs,12);assert.equal(h.rafs.size,0);h.click(h.get('#switch'));await h.frames(20);assert.equal(h.w.inspect().scene,0);
  h.hide(true);assert.equal(h.rafs.size,0);assert(h.animations.every(a=>a.playState!=='running'));h.hide(false);
  await h.frames(14);assert.equal(h.w.inspect().scene,1);assert(h.get('#scene-a').hidden);await h.frames(40);assert.equal(h.w.inspect().phase,'idle');assert.equal(h.rafs.size,0);assert.equal(h.writes.at(-1).value,'After the rain revealed');
  h.click(h.get('#switch'));await h.frames(3);h.click(h.get('#switch'));await h.frames(80);assert.equal(h.w.inspect().scene,1);
  h.click(h.get('#switch'));h.mediaSet(RM,true);await h.frames(15);assert.equal(h.w.inspect().scene,0);assert.equal(h.rafs.size,0);
  h.click(h.get('#switch'));await h.frames(15);assert.equal(h.w.inspect().scene,1);assert.equal(h.rafs.size,0);
  console.log('PASS ink: 12 Canvas trajectories, full-cover delayed swap, hide/pause, settle/idle stop, rapid reversal, RM fade and live result');
 }else if(n===names[2]){
  assert(h.w.inspect().count<=2400);assert.equal(h.rafs.size,0);h.click(h.get('#toggle'));await h.frames(15);assert(h.w.inspect().progress>0);h.click(h.get('#toggle'));await h.frames(60);assert.equal(h.w.inspect().progress,0);assert.equal(h.rafs.size,0);
  h.click(h.get('#toggle'));h.intersect(false);assert.equal(h.rafs.size,0);h.intersect(true);await h.frames(60);assert.equal(h.w.inspect().progress,1);assert.equal(h.get('#toggle').getAttribute('aria-expanded'),'true');assert.equal(h.rafs.size,0);
  h.mediaSet('(hover: hover) and (pointer: fine)',true);h.event(h.get('#stage'),'pointerleave',{pointerType:'mouse'});await h.frames(60);assert.equal(h.w.inspect().target,0);h.event(h.get('#stage'),'pointerenter',{pointerType:'mouse'});await h.frames(60);assert.equal(h.w.inspect().target,1);
  h.mediaSet(RM,true);h.click(h.get('#toggle'));await h.frames(20);assert.equal(h.rafs.size,0);assert.equal(h.writes.at(-1).value,'Summary shown');
  console.log('PASS pixels: <=2400 cells, rapid reversal, hover, button state, offscreen pause, zero idle loop, RM fade');
 }else{
  assert.equal(h.w.inspect().count,800);await h.frames(70);assert.equal(h.w.inspect().phase,'hold');assert.equal(h.writes.at(-1).value,'NOVA formed');
  h.click(h.get('#next'));await h.frames(70);assert.equal(h.w.inspect().index,1);assert.equal(h.writes.at(-1).value,'Star formed');h.click(h.get('#next'));await h.frames(70);assert.equal(h.writes.at(-1).value,'UIW formed');await h.frames(280);assert.equal(h.w.inspect().index,0);
  h.hide(true);assert.equal(h.rafs.size,0);h.hide(false);h.intersect(false);assert.equal(h.rafs.size,0);h.intersect(true);
  h.mediaSet('(max-width: 600px)',true);assert.equal(h.w.inspect().count,400);h.mediaSet(RM,true);await h.frames(3);assert.equal(h.rafs.size,0);assert.equal(h.w.inspect().index,0);h.click(h.get('#next'));assert.equal(h.w.inspect().index,0);
  console.log('PASS cloud: 800/400 caps, NOVA/star/UIW and auto cycle, hidden/offscreen stop, fixed NOVA RM with zero loop');
 }
 if(n===names[0]){
  // docs/AUDIT-SHAPES-2-RECHECK.md V closure: retain a still-current write across resize;
  // discard only when a newer selection supersedes it.
  h.w.testAnnounce('still-current');h.event(h.w,'resize');await h.frames(3);assert(h.writes.some(x=>x.value==='still-current'));
  h.w.testAnnounce('stale sentinel');h.click(h.get('#explore'));h.event(h.w,'resize');await h.frames(3);assert(!h.writes.some(x=>x.value==='stale sentinel'));
 }else{
  // Make the sentinel stale by superseding the selection; resize alone is not supersession.
  h.w.testAnnounce('stale sentinel');h.w.testAnnounce('newer selection');h.event(h.w,'resize');await h.frames(3);assert(!h.writes.some(x=>x.value==='stale sentinel'));
 }
 await h.close();
}
for(const[n,{sites,seen}]of coverage){assert.deepEqual([...seen].sort((a,b)=>a-b),sites);console.log(`PASS ${n}: all ${sites.length} querySelector/querySelectorAll call sites executed in DOM harness; zero SyntaxError`);}
console.log('PASS gravity current speech survives resize; superseded speech is discarded across resize for all four components');
console.log('Canvas drawing and SVG/WAAPI are stubbed: this harness does not certify paint, target glyph sampling, hit testing or performance.');
console.log('ALL DETERMINISTIC CHECKS PASS');
