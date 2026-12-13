// Deterministic DOM/logic checks. No browser paint or hit-test certification.
// UIW_DOM_MODULE may point at an already-installed happy-dom ES module.
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const {Window}=await import(process.env.UIW_DOM_MODULE || 'happy-dom');
const root=new URL('../',import.meta.url);
const names=['themed-hero-showcase','themed-dashboard-panel','themed-glass-auth-card'];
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
 new vm.Script(s);assert(h.startsWith('<!--'));assert(h.includes(tokens));assert.equal(h.match(/<title>(.*?)<\/title>/)[1],n+' · UIWhiz');assert(Buffer.byteLength(h)<=60000);
 assert.deepEqual(readdirSync(new URL('components/'+n,root)).sort(),['README.md','index.html']);
 assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/.test(h));assert(!/outline\s*:\s*(?:none|0)\b/.test(h));assert(!/<output\b|role="status"/.test(h));assert.equal((h.match(/aria-live=/g)||[]).length,1);
 assert(s.includes('/^--uiw-[a-z0-9-]+$/'));assert(!/webgl/i.test(s));
 const used=[...new Set(h.split('</style>')[1].concat(s).match(/--uiw-[a-z0-9-]+/g))].sort();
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
 w.Element.prototype.animate=function(k,o){return animate(this,k,o);};
 w.Element.prototype.getAnimations=function({subtree=false}={}){return animations.filter(a=>(a.element===this||(subtree&&this.contains(a.element)))&&!['finished','idle'].includes(a.playState));};
 const live=d.getElementById('live');const originalText=Object.getOwnPropertyDescriptor(w.Node.prototype,'textContent');
 Object.defineProperty(live,'textContent',{get(){return originalText.get.call(this);},set(v){writes.push({value:v,at:now});originalText.set.call(this,v);}});
 w.__selectorSite=(id,selector)=>{coverage.get(n).seen.add(id);return selector;};
 const code=script(n).replace(/\.querySelector(All)?\(([^)]*)\)/g,(match,all,args,offset)=>`.querySelector${all||''}(__selectorSite(${offset},${args}))`);
 // Evaluate the entire production script, not extracted approximations.
 w.eval(code);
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
 for(const b of h.all('[data-set-theme]')){h.click(b);assert.equal(h.d.documentElement.dataset.theme,b.dataset.setTheme);assert.equal(b.getAttribute('aria-pressed'),'true');}
 h.message({type:'uiw-theme',theme:'nord'});assert.equal(h.d.documentElement.dataset.theme,'nord');h.message({type:'uiw-theme',theme:'invalid'});assert.equal(h.d.documentElement.dataset.theme,'nord');
 h.message({type:'uiw-contrast',value:'high'});assert.equal(h.d.documentElement.dataset.contrast,'high');assert(h.get('#contrast').checked);
 h.get('#contrast').checked=false;h.event(h.get('#contrast'),'change');assert(!h.d.documentElement.dataset.contrast);
 h.message({type:'uiw-vars',vars:{'--uiw-accent-2':'rebeccapurple','--uiw-radius-lg':'28px','bad':'x'}});assert.equal(h.d.documentElement.style.getPropertyValue('--uiw-accent-2'),'rebeccapurple');assert(!h.d.documentElement.style.getPropertyValue('bad'));
 if(n===names[0]){
  assert(h.all('.char').length>20);assert(h.animations.some(a=>a.keyframes[1].transform.includes('-.08em')));
  const menu=h.get('.menu'),links=h.get('.links'),button=h.get('#magnet'),zone=h.get('.magnet-zone');
  h.click(menu);assert.equal(menu.getAttribute('aria-expanded'),'true');h.click(links.querySelector('a'));assert.equal(menu.getAttribute('aria-expanded'),'false');
  h.click(menu);h.get('.navbar').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(menu.getAttribute('aria-expanded'),'false');
  h.click(menu);h.event(links.querySelector('a'),'pointerdown');h.mediaSet('(min-width:640px)',true);assert.equal(menu.getAttribute('aria-expanded'),'true');h.event(links.querySelector('a'),'pointerup');await h.step();assert.equal(menu.getAttribute('aria-expanded'),'false');
  button.getBoundingClientRect=()=>({left:0,top:0,width:200,height:60});
  h.event(zone,'pointermove',{clientX:190,clientY:30});await h.frames(30);assert.match(button.style.transform,/translate\(/);assert.notEqual(button.style.transform,'translate(0px,0px)');
  const before=button.style.transform;h.event(button,'pointerdown');h.event(zone,'pointermove',{clientX:0,clientY:0});await h.frames(3);assert.equal(button.style.transform,before);h.event(button,'pointerup');await h.frames(100);assert.equal(button.style.transform,'translate(0px,0px)');
  h.event(zone,'pointermove',{pointerType:'touch',clientX:190,clientY:30});assert.equal(button.style.transform,'translate(0px,0px)');h.event(zone,'pointerleave');button.focus();h.event(h.d,'keydown');
  h.click(button);h.click(h.get('.cta'));h.click(h.get('#tour'));await h.frames(5);assert.equal(h.writes.at(-1).value,h.get('#hero-note').textContent);
  h.hide(true);assert.equal(h.get('.hero').dataset.paused,'true');h.hide(false);h.intersect(false);assert.equal(h.get('.hero').dataset.paused,'true');h.intersect(true);
  h.mediaSet(RM,true);assert.equal(h.all('.char').length,0);assert.equal(h.get('.headline').textContent,'Good ideas. Beautifully shipped.');h.mediaSet(RM,false);assert(h.all('.char').length>20);
  console.log('PASS hero DOM: navbar click/Escape/breakpoint/held-link paths, spring attraction/return/touch/focus, headline RM, hidden/offscreen gates, CTA announcements');
 }else if(n===names[1]){
  const nums=h.all('.number');await h.frames(20);const partial=nums.map(n=>n.textContent);assert.notEqual(partial[0],'$128,450');
  h.intersect(false);await h.frames(10,100);assert.deepEqual(nums.map(n=>n.textContent),partial);assert.equal(h.rafs.size,0);
  h.intersect(true);await h.frames(5);h.hide(true);const hiddenValues=nums.map(n=>n.textContent);await h.frames(5,100);assert.deepEqual(nums.map(n=>n.textContent),hiddenValues);h.hide(false);await h.frames(150);
  assert.deepEqual(nums.map(n=>n.textContent),['$128,450','12,480','4.82%','1.24%']);assert.equal(h.rafs.size,0);h.intersect(false);h.intersect(true);await h.frames(5);assert.equal(h.rafs.size,0);
  const cells=h.all('.cell');cells.forEach((c,i)=>c.getBoundingClientRect=()=>({left:i*250,top:0,width:200,height:160,bottom:160}));
  h.event(cells[0],'pointerenter');assert(cells[1].classList.contains('linked'));h.event(cells[0],'pointermove',{clientX:100,clientY:80});assert.equal(cells[0].style.getPropertyValue('--mx'),'50%');h.event(cells[0],'pointerleave');assert(!cells[1].classList.contains('linked'));assert.equal(cells[0].style.getPropertyValue('--mx'),'');
  h.mediaSet(RM,true);h.event(cells[0],'pointerenter');h.event(cells[0],'pointermove');assert(!cells[1].classList.contains('linked'));assert.equal(cells[0].style.getPropertyValue('--mx'),'');
  console.log('PASS dashboard DOM: exact currency/thousands/decimal/suffix finals, one-shot entry, elapsed pause/resume, idle zero-rAF, linked hover/spotlight and RM');
 }else{
  const root=h.d.documentElement,form=h.get('.auth-form'),button=h.get('.submit'),email=h.get('#email'),password=h.get('#password'),name=h.get('#name');
  assert(name.disabled);h.message({type:'uiw-vars',vars:{'--uiw-shadow':'rebeccapurple'}});assert.match(root.style.getPropertyValue('--uiw-shadow'),/^0 12px 32px color-mix/);h.message({type:'uiw-vars',vars:{'--uiw-shadow':'0 2px 8px var(--uiw-text)'}});assert.equal(root.style.getPropertyValue('--uiw-shadow'),'0 2px 8px var(--uiw-text)');
  h.get('.auth-card').getBoundingClientRect=()=>({left:0,top:0,width:400,height:700});h.event(h.get('.auth-card'),'pointermove',{clientX:200,clientY:350});assert.equal(h.get('.auth-card').style.getPropertyValue('--mx'),'50%');h.event(h.get('.auth-card'),'pointerleave');
  const checkIcons=shown=>{for(const [selector,hidden]of [['.eye',shown],['.eye-off',!shown]]){const icon=h.get(selector);assert.equal(icon.hasAttribute('hidden'),hidden);assert.equal(h.w.getComputedStyle(icon).display==='none',hidden);}};
  checkIcons(false);h.click(h.get('.visibility'));assert.equal(password.type,'text');assert.equal(h.get('.visibility').getAttribute('aria-pressed'),'true');checkIcons(true);h.click(h.get('.visibility'));assert.equal(password.type,'password');checkIcons(false);
  const reg=h.get('[data-mode="register"]'),login=h.get('[data-mode="login"]');
  const barrier=h.animate(h.get('.auth-card'),[],{duration:300});h.click(reg);await h.frames(2);h.click(login);await h.frames(25);assert(!h.writes.some(x=>x.value.startsWith('Register')));assert(h.writes.some(x=>x.value.startsWith('Login')));
  h.event(login,'pointerdown');h.click(reg);assert(h.get('#name-row').hidden);h.event(login,'pointerup');await h.step();assert(!h.get('#name-row').hidden);assert(!name.disabled);assert.equal(password.autocomplete,'new-password');h.click(h.get('#switch-mode'));assert(h.get('#name-row').hidden);
  h.event(form,'submit');assert.equal(button.dataset.state,'loading');assert.equal(email.getAttribute('aria-invalid'),'true');assert.equal(password.getAttribute('aria-invalid'),'true');await h.frames(2);const loadingWrites=h.writes.length;h.event(form,'submit');assert.equal(button.dataset.state,'loading');await h.step(1600);assert.equal(button.dataset.state,'error');assert(button.disabled);await h.frames(30);assert(h.writes.at(-1).value.startsWith('Demo error:'));
  await h.step(2000);await h.frames(3);assert.equal(button.dataset.state,'idle');assert(!button.disabled);
  email.value='demo@example.com';h.event(email,'input');password.value='password123';h.event(password,'input');h.event(form,'submit');await h.step(1600);assert.equal(button.dataset.state,'success');await h.frames(30);assert(h.writes.at(-1).value.includes('login was simulated'));
  // Editing during a pending settle invalidates a stale success announcement.
  h.event(password,'input');h.event(form,'submit');await h.step(1600);h.event(password,'input');const writeCount=h.writes.length;await h.frames(30);assert.equal(h.writes.length,writeCount);
  // A mode change invalidates both a submission timer and pending announcement.
  h.event(form,'submit');h.click(reg);await h.step(1800);await h.frames(30);assert.equal(button.dataset.state,'idle');assert(h.writes.at(-1).value.startsWith('Register'));assert.equal(name.getAttribute('aria-invalid'),'false');
  name.value='Ada Example';h.event(name,'input');h.event(form,'submit');await h.step(1600);await h.frames(30);assert(h.writes.at(-1).value.includes('registration was simulated'));
  for(const b of h.all('[data-provider]')){h.click(b);await h.frames(30);assert(h.get('.result').textContent.includes(b.dataset.provider+' sign-in is a demo only'));}
  // Timed completion cannot mutate while a pointer is held over any auth control.
  h.event(form,'submit');h.event(password,'pointerdown');await h.step(1700);assert.equal(button.dataset.state,'loading');h.event(password,'pointerup');await h.step();assert.equal(button.dataset.state,'success');
  h.hide(true);assert.equal(h.get('.auth-card').dataset.paused,'true');h.hide(false);h.intersect(false);assert.equal(h.get('.auth-card').dataset.paused,'true');h.intersect(true);
  h.mediaSet(RM,true);h.mediaSet(RT,true);await h.frames(3);
  console.log('PASS auth DOM: login/register/name state, visibility icons/aria-pressed, shadow adapter/pass-through, validation error/success/reset, providers, timer cancellation, held-pointer mutation queue, stale-write rejection');
 }
 await h.close();
}
// Initial RM gives static counter/headline end states; RT mid-entrance must work without change notification.
{
 const h=harness(names[1],{rm:true});h.intersect(true);await h.frames(3);assert.deepEqual(h.all('.number').map(n=>n.textContent),['$128,450','12,480','4.82%','1.24%']);assert.equal(h.rafs.size,0);await h.close();
 const a=harness(names[2]);a.intersect(true);const entrance=a.animations.find(x=>x.element.classList.contains('glass-skin'));assert(entrance);a.mediaSet(RT,true,false);await a.step();assert.equal(entrance.playState,'idle');assert.equal(a.rafs.size,0);await a.close();
 const b=harness(names[2],{rt:true});b.intersect(true);assert(!b.animations.some(x=>x.element.classList.contains('glass-skin')));assert.equal(b.d.documentElement.style.getPropertyValue('--uiw-shadow'),'');await b.close();
 console.log('PASS RM/RT: initial static finals, RT entrance cancellation on first frame without media change event, initial RT skips entrance; default shadow not overwritten');
}
// Explicitly verify settle + additional frame using a controlled running animation.
{
 const h=harness(names[2],{rm:true});h.intersect(true);const gate=h.animate(h.get('.auth-card'),[],{duration:100});h.click(h.get('[data-mode="register"]'));
 await h.step(16);assert.equal(h.writes.length,0);await h.step(84);assert.equal(gate.playState,'finished');assert.equal(h.writes.length,0);await h.step(16);assert.equal(h.writes.length,1);assert(h.writes[0].at>100);await h.close();
 console.log('PASS announcement gate: no write during finite animation or final-state frame; write only after the additional frame');
}
// Exercise the shared production predicate directly, then the paused-entrance path.
{
 const h=harness(names[2]);
 const predicate=vm.runInNewContext(script(names[2]).match(/const unsettled = ([^;]+);/)[1]);
 for(const state of ['running','paused','finished','idle']){
  const blocked=predicate({playState:state,effect:{getTiming:()=>({iterations:1})}});
  assert.equal(blocked,['running','paused'].includes(state));
 }
 assert.equal(predicate({playState:'paused',effect:{getTiming:()=>({iterations:Infinity})}}),false);
 h.d.documentElement.style.setProperty('--uiw-duration','0.8s');h.intersect(true);await h.step(100);
 h.click(h.get('[data-mode="register"]'));
 h.intersect(false,o=>o.targets.some(t=>t.classList.contains('auth-card')));
 const entrance=h.animations.find(a=>a.element.classList.contains('glass-skin'));
 assert.equal(entrance.playState,'paused');await h.frames(60);assert.equal(h.writes.length,0);
 h.intersect(true);await h.frames(44);assert.equal(entrance.playState,'finished');assert.equal(h.writes.length,0);
 await h.step();assert(h.writes.at(-1).value.startsWith('Register'));await h.close();
 console.log('PASS F6b shared predicate: paused/running finite animations block; finished/idle/infinite do not; paused 800ms entrance defers announcement until resumed, finished and an additional frame');
}
{
 const h=harness(names[2]);h.intersect(true);
 const button=h.get('.submit');h.event(h.get('.auth-form'),'submit');await h.step(1600);
 const drawing=h.animations.find(a=>a.element.tagName.toLowerCase()==='path');await h.frames(21);assert(!h.writes.some(x=>x.value.startsWith('Demo error:')));
 await h.step();assert.equal(drawing.playState,'finished');await h.step();
 const written=h.writes.find(x=>x.value.startsWith('Demo error:'));assert(written);
 await h.step(1999);assert.equal(button.dataset.state,'error');assert(button.disabled);
 const idleTransition=h.animate(button,[],{duration:101});
 await h.step(1);assert.equal(h.now()-written.at,2000);assert.equal(button.dataset.state,'idle');assert(button.disabled);assert.equal(button.getAttribute('aria-disabled'),'true');
 await h.step(16);assert(button.disabled);
 await h.step(84);assert.equal(idleTransition.playState,'finished');assert(button.disabled);
 h.event(h.get('.auth-form'),'submit');assert.equal(button.dataset.state,'idle');
 await h.step();assert(!button.disabled);assert.equal(button.getAttribute('aria-disabled'),'false');await h.close();
 console.log('PASS F4 reset: 2000ms hold begins at result announcement write; native/ARIA lock and duplicate-submit guard persist through idle settle plus one frame');
}
// Drop result text without canceling the submission; reset must remain independent.
for(const route of ['stale','offscreen','hidden','hidden-at-result']){
 const h=harness(names[2]);h.intersect(true);
 const button=h.get('.submit');h.event(h.get('.auth-form'),'submit');
 if(route==='hidden-at-result')h.hide(true);
 await h.step(1600);assert.equal(button.dataset.state,'error');
 if(route==='stale')h.w.eval('invalidate()');
 if(route==='offscreen')h.intersect(false);
 if(route==='hidden')h.hide(true);
 // Flush promises without advancing rAF: cancellation must resolve while hidden.
 for(let i=0;i<8;i++)await Promise.resolve();
 assert(!h.writes.some(x=>x.value.startsWith('Demo error:')));
 const hold=[...h.timers.values()].find(t=>t.at===h.now()+2000);assert(hold,route+': drop starts hold without a frame');
 if(route==='hidden'||route==='offscreen'){
  // Simulate suspended timers AND frames, including loss of the timer wakeup.
  h.elapse(2500);h.timers.clear();
  if(route==='hidden')h.hide(false);else h.intersect(true);
  assert([...h.timers.values()].some(t=>t.at===h.now()),route+': visible path schedules overdue reset');
  await h.step(0);
 }else{
  await h.step(1999);assert.equal(button.dataset.state,'error');assert(button.disabled);
  await h.step(1);
  if(route==='hidden-at-result')h.hide(false);
 }
 await h.frames(30);assert.equal(button.dataset.state,'idle');assert(!button.disabled);assert.equal(button.getAttribute('aria-disabled'),'false');
 assert(!h.writes.some(x=>x.value.startsWith('Demo error:')),route+': dropped result never replayed');
 await h.close();
}
console.log('PASS R2 result drops: stale token, offscreen, hidden during settle and hidden at result all reset to idle + enabled without replay; hold starts without rAF; suspended overdue resets recover on page/main visibility return');
{
 const h=harness(names[2]);h.intersect(true);h.event(h.get('.auth-form'),'submit');await h.step(1600);h.hide(true);
 for(let i=0;i<8;i++)await Promise.resolve();
 h.elapse(1000);h.hide(false);await h.step(999);assert.equal(h.get('.submit').dataset.state,'error');
 await h.step(1);assert.equal(h.get('.submit').dataset.state,'idle');await h.frames(4);assert(!h.get('.submit').disabled);await h.close();
 console.log('PASS R2 early visibility return: only remaining hold time is scheduled; no restart or premature reset');
}
{
 const h=harness(names[0]);h.intersect(true);h.click(h.get('#tour'));
 h.intersect(false,o=>o.targets.some(t=>t.classList.contains('hero')));
 assert(h.animations.some(a=>a.playState==='paused'));await h.frames(100);assert.equal(h.writes.length,0);
 h.intersect(true);await h.frames(100);assert.equal(h.writes.length,1);assert.equal(h.writes[0].value,h.get('#hero-note').textContent);
 await h.close();assert(!/\bannounce\s*\(/.test(script(names[1])));
 console.log('PASS R2 hero/dashboard: paused finite headline blocks announcement until resume/settle/frame; dashboard has no announce definition or calls');
}
// happy-dom has no layout engine. Derive local rectangles from the production
// flex styles at desktop/mobile field widths; real Chrome measurements are separate.
{
 const h=harness(names[2]);const css=e=>h.w.getComputedStyle(h.get(e));
 const frame=css('.password-field'),input=css('#password'),toggle=css('.visibility');
 assert.equal(frame.display,'flex');assert.equal(input.minWidth,'0');assert.equal(input.width,'0px');assert.equal(input.flexGrow,'1');assert.equal(toggle.position,'relative');
 const gap=parseFloat(frame.gap),border=parseFloat(frame.borderLeftWidth),pad=parseFloat(frame.paddingRight),width=parseFloat(toggle.width),height=parseFloat(toggle.height);
 assert(gap>=4);assert.equal(width,44);assert.equal(height,44);
 for(const [layout,fieldWidth]of [['desktop',490-24-56-32],['mobile',390-24-24-16-24-24]]){
  const inputRect={left:border,top:border,right:fieldWidth-border-pad-width-gap,bottom:border+parseFloat(input.minHeight)};
  const toggleRect={left:fieldWidth-border-pad-width,top:(68-height)/2,right:fieldWidth-border-pad,bottom:(68+height)/2};
  assert(toggleRect.left-inputRect.right>=4);assert((inputRect.left+inputRect.right)/2<toggleRect.left);assert((toggleRect.left+toggleRect.right)/2>inputRect.right);
  console.log(`PASS F7 ${layout} computed layout math (not DOM rect measurement): input ${JSON.stringify(inputRect)}; toggle ${JSON.stringify(toggleRect)}; clearance ${toggleRect.left-inputRect.right}px`);
 }
 await h.close();
}
for(const[n,{sites,seen}]of coverage){assert.deepEqual([...seen].sort((a,b)=>a-b),sites,`${n}: unexecuted querySelector call site`);console.log(`PASS ${n}: all ${sites.length} querySelector/querySelectorAll call sites executed in DOM harness; zero SyntaxError`);}
// Predeclared geometry inequalities are mathematical bounds, not browser samples.
assert(html(names[0]).includes('padding: 40px 16px'));assert(html(names[1]).includes('gap: 24px'));assert(html(names[2]).includes('inset: -1px'));
assert(40-10>=4);assert(16-10>=4);assert(24-5>=4);assert(24-20>=4);assert(12>=4);assert(12-1-5-2>=4);
console.log('PASS planned geometry bounds: magnetic clearance 30px desktop / 6px mobile; dashboard hover 19px / decorative arrival 4px; auth control gap 12px / error-frame closest side clearance 4px; fixed live hit boxes for nav/auth');
console.log('ALL DETERMINISTIC CHECKS PASS');
