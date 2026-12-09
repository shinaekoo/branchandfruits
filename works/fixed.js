const root = document.querySelector('.first-screen');
const verse = root.querySelector('.verse-stage');
const canvas = root.querySelector('.work-canvas');
const control = root.querySelector('#toggle');
const anchor = document.querySelector('#works');
const clamp = n => Math.min(1, Math.max(0,n));
const editionsContent = canvas.querySelectorAll('.shalom-ring, .editions-caption');
const alignmentContent = canvas.querySelectorAll('.word-network, .alignment-caption:not(.figures-caption, .map-caption, .study-caption)');
const figuresContent = canvas.querySelectorAll('.figure-network, .figures-caption');
const mapContent = canvas.querySelectorAll('.places-map, .map-caption');
const studyCaption = canvas.querySelector('.study-caption');
const momoStage = root.querySelector('.momo-stage');
const bbdStage = root.querySelector('.bbd-stage');
const contactsStage = root.querySelector('.contacts-stage');
const appDrawer = root.querySelector('.work-app-drawer');
const worksLink = root.querySelector('a[href="#works"]');
const appLinks = [...appDrawer.querySelectorAll('a')];
const appScenes = {'connect-bible': 1, momo: 6, bbd: 7};
let activeApp;
const phoneView = matchMedia('(max-width:700px) and (orientation:portrait)');
const phoneContacts = root.querySelector('.site-work-nav > a:last-child');
const logo = root.querySelector('aside > a');
let menuOpen=false, frame=0, phoneOffset=0;
const names=['말씀','12개 언어 성경','AI 낱말 대응','인물','지명','묵상 메모','MOMO','BBD','Contacts'];
const rail=document.createElement('div');
rail.className='phone-rail';
rail.setAttribute('role','group');
rail.setAttribute('aria-label','페이지 이동');
const dots=names.map((name,i)=>{
  const dot=document.createElement('button');
  dot.setAttribute('aria-label',name);
  dot.onclick=()=>goToScene(i);
  rail.append(dot);
  return dot;
});
const down=document.createElement('button');
down.className='phone-down';
down.setAttribute('aria-label','Connect Bible로 이동');
down.onclick=()=>goToScene(1);
root.append(rail,down);
function showDrawer(open){
  menuOpen=phoneView.matches && open;
  const visible=phoneView.matches ? menuOpen : !!activeApp;
  appDrawer.inert=!visible;
  worksLink.setAttribute('aria-expanded',String(visible));
}
function syncPhone(i){
  root.dataset.scene=i;
  dots.forEach((dot,n)=>dot.setAttribute('aria-current',n===i?'step':'false'));
  showDrawer(false);
}
function movePhone(index,animate){
  cancelAnimationFrame(frame);
  const start=phoneOffset, end=index===0?0:1+1.7*sceneStops[index];
  const then=performance.now();
  function step(now){
    const t=animate && !reducedMotion.matches && start!==end ? Math.min(1,Math.max(0,(now-then)/720)):1;
    phoneOffset=start+(end-start)*(t*t*(3-2*t));
    paint();
    frame=t<1?requestAnimationFrame(step):0;
  }
  step(then);
}
for(const [link,index,hash] of [[phoneContacts,8,'#contacts'],[logo,0,'#home']]){
  link.addEventListener('click',e=>{
    if(!phoneView.matches || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if(location.hash!==hash)history.pushState(null,'',hash);
    goToScene(index);
  });
}
document.addEventListener('click',e=>{
  if(menuOpen && !e.target.closest('.site-work-nav'))showDrawer(false);
});
document.addEventListener('keydown',e=>{
  if(menuOpen && e.key==='Escape'){showDrawer(false);worksLink.focus();}
});

const balloons = [...canvas.querySelectorAll('.shalom-ring li')];
function paint(){
  const height = Math.max(1,anchor.offsetTop);
  const position = phoneView.matches ? phoneOffset : scrollY / height;
  const entry = clamp(position);
  const progress = Math.max(0, (position - 1) / 1.7);
  const editions = clamp(progress / .32);
  const editionsExit = clamp((progress - .50) / .20);
  const alignment = clamp((progress - .66) / .26);
  const alignmentExit = clamp((progress - 1.03) / .20);
  const figures = clamp((progress - 1.19) / .28);
  const figuresExit = clamp((progress - 1.60) / .20);
  const map = clamp((progress - 1.76) / .28);
  const mapExit = clamp((progress - 2.18) / .20);
  const study = clamp((progress - 2.34) / .34);
  const studyExit = clamp((progress - 2.80) / .19);
  const momo = clamp((progress - 2.91) / .31);
  const momoExit = clamp((progress - 3.42) / .19);
  const bbd = clamp((progress - 3.49) / .32);
  const bbdExit = clamp((progress - 3.94) / .19);
  const contacts = clamp((progress - 4.06) / .32);
  root.style.setProperty('--entry',entry);
  root.style.setProperty('--brightness',.52+.48*entry);
  root.style.setProperty('--verse',1-entry);
  root.style.setProperty('--verse-y',(-entry*100)+'%');
  root.style.setProperty('--art-y',((1-entry)*100)+'%');
  const sceneHeight = canvas.clientHeight;
  root.style.setProperty('--progress', editions * (1 - editionsExit));
  root.style.setProperty('--rise', ((1 - editions) * .16 - editionsExit * .32) * sceneHeight + 'px');
  root.style.setProperty('--editions-exit', editionsExit);
  root.style.setProperty('--ring-exit-y', -editionsExit * sceneHeight * .32 + 'px');
  root.style.setProperty('--alignment', alignment);
  root.style.setProperty('--alignment-opacity', alignment * (1 - alignmentExit));
  root.style.setProperty('--alignment-rise', ((1 - alignment) * .16 - alignmentExit * .32) * sceneHeight + 'px');
  root.style.setProperty('--figures', figures);
  root.style.setProperty('--figures-opacity', figures * (1 - figuresExit));
  root.style.setProperty('--figures-rise', ((1 - figures) * .16 - figuresExit * .32) * sceneHeight + 'px');
  root.style.setProperty('--map', map * (1 - mapExit));
  root.style.setProperty('--map-rise', ((1 - map) * .16 - mapExit * .32) * sceneHeight + 'px');
  root.style.setProperty('--study', study);
  root.style.setProperty('--study-opacity', study * (1 - studyExit));
  root.style.setProperty('--study-rise', ((1 - study) * .16 - studyExit * .32) * sceneHeight + 'px');
  root.style.setProperty('--momo', momo);
  root.style.setProperty('--momo-opacity', momo * (1 - momoExit));
  root.style.setProperty('--momo-rise', ((1 - momo) * .12 - momoExit * .24) * sceneHeight + 'px');
  root.style.setProperty('--bbd', bbd);
  root.style.setProperty('--bbd-opacity', bbd * (1 - bbdExit));
  root.style.setProperty('--bbd-rise', ((1 - bbd) * .12 - bbdExit * .24) * sceneHeight + 'px');
  root.style.setProperty('--contacts', contacts);
  root.style.setProperty('--contacts-rise', (1 - contacts) * sceneHeight * .12 + 'px');
  editionsContent.forEach(element => element.setAttribute('aria-hidden', String(editions === 0 || editionsExit === 1)));
  alignmentContent.forEach(element => element.setAttribute('aria-hidden', String(alignment === 0 || alignmentExit === 1)));
  figuresContent.forEach(element => element.setAttribute('aria-hidden', String(figures === 0 || figuresExit === 1)));
  mapContent.forEach(element => element.setAttribute('aria-hidden', String(map === 0 || mapExit === 1)));
  studyCaption.setAttribute('aria-hidden', String(study === 0 || studyExit === 1));
  momoStage.setAttribute('aria-hidden', String(momo === 0 || momoExit === 1));
  bbdStage.setAttribute('aria-hidden', String(bbd === 0 || bbdExit === 1));
  contactsStage.setAttribute('aria-hidden', String(contacts === 0));
  contactsStage.inert = contacts < .99;
  root.classList.toggle('contacts-active', contacts >= .99);
  // Connect Bible 장면이 보일 때만 배지(웹 링크)를 누를 수 있게 한다 — 안 보이는 링크가 눌리지 않도록
  root.classList.toggle('cb-active', entry > .5 && momo < .5 && contacts < .5);
  const app = contacts >= .5 || entry < .5 ? ''
    : bbd >= .5 ? 'bbd'
    : momo >= .5 ? 'momo'
    : 'connect-bible';
  if (app !== activeApp) {
    activeApp = app;
    if (!phoneView.matches) showDrawer(false);
    for (const link of appLinks) {
      if (link.dataset.app === app) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  balloons.forEach((balloon, i) => {
    balloon.classList.toggle('visible', editions > .025 + ((i * 5) % 12) * .036);
  });
  verse.inert = entry>=1;
  canvas.inert = entry === 0 || momo === 1;
  control.setAttribute('aria-hidden',String(entry>=1));
  if (phoneView.matches) control.inert=entry>0;
  else control.inert=false;
}

// Each stop sits after its entrance finishes and before its exit starts.
const sceneStops = [null, .43, .99, 1.53, 2.10, 2.74, 3.31, 3.89, 4.48];
const lastScene = sceneStops.length - 1;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const worksPage = location.pathname.replace(/\/$/, '') === '/works';
let currentScene = 0;
let scrollTarget = null;
let scrollIdle;
let wheelIdle;
let wheelBurst = false;
let touchStart = null;

function sceneOffset(index) {
  if (index === 0) return 0;
  if (index === lastScene) return Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const height = Math.max(1, anchor.offsetTop);
  return Math.round(height * (1 + 1.7 * sceneStops[index]));
}

function nearestScene() {
  return sceneStops.reduce((nearest, _, index) =>
    Math.abs(scrollY - sceneOffset(index)) < Math.abs(scrollY - sceneOffset(nearest)) ? index : nearest
  , 0);
}

function goToScene(index, animate = true) {
  currentScene = Math.min(lastScene, Math.max(0, index));
  syncPhone(currentScene);
  if(phoneView.matches) {
    clearTimeout(scrollIdle);
    scrollTarget=null;
    return movePhone(currentScene,animate);
  }
  cancelAnimationFrame(frame);
  frame=0;
  const top = sceneOffset(currentScene);
  if (Math.abs(scrollY - top) <= 1) {
    scrollTarget = null;
    paint();
    return;
  }
  scrollTarget = currentScene;
  window.scrollTo({top, behavior: animate && !reducedMotion.matches ? 'smooth' : 'instant'});
}

function settleScroll() {
  if (scrollTarget !== null) {
    goToScene(scrollTarget, false);
    return;
  }
  goToScene(nearestScene());
}

function onScroll() {
  if(phoneView.matches) return;
  paint();
  clearTimeout(scrollIdle);
  scrollIdle = setTimeout(settleScroll, 170);
}

function canScrollContacts(element, direction) {
  if (!element || contactsStage.inert) return false;
  const remaining = direction > 0 ? element.scrollHeight - element.clientHeight - element.scrollTop : element.scrollTop;
  return remaining > 1;
}

addEventListener('wheel', event => {
  if (event.ctrlKey || event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
  if (canScrollContacts(event.target.closest?.('.contacts-copy'), event.deltaY)) return;
  event.preventDefault();
  clearTimeout(wheelIdle);
  wheelIdle = setTimeout(() => { wheelBurst = false; }, 180);
  if (wheelBurst) return;
  wheelBurst = true;
  goToScene(currentScene + Math.sign(event.deltaY));
}, {passive: false});

addEventListener('touchstart', event => {
  if (event.touches.length !== 1) {
    touchStart = null;
    return;
  }
  const {clientX: x, clientY: y} = event.touches[0];
  touchStart = {x, y, copy: event.target.closest?.('.contacts-copy'), scrollInside: null};
}, {passive: true});

addEventListener('touchmove', event => {
  if (!touchStart || !root.classList.contains('contacts-active') || event.touches.length !== 1) return;
  const dy = touchStart.y - event.touches[0].clientY;
  const dx = touchStart.x - event.touches[0].clientX;
  if (Math.abs(dy) <= Math.abs(dx)) return;
  touchStart.scrollInside ??= canScrollContacts(touchStart.copy, dy);
  if (!touchStart.scrollInside && event.cancelable) event.preventDefault();
}, {passive: false});

addEventListener('touchend', event => {
  if (!touchStart || event.touches.length !== 0) return;
  const dy = touchStart.y - event.changedTouches[0].clientY;
  const dx = touchStart.x - event.changedTouches[0].clientX;
  const {scrollInside} = touchStart;
  touchStart = null;
  if (phoneView.matches && (frame || menuOpen)) { if(Math.abs(dy)>8)showDrawer(false); return; }
  if (!scrollInside && Math.abs(dy) >= 8 && Math.abs(dy) > Math.abs(dx)) {
    goToScene(currentScene + Math.sign(dy));
  }
}, {passive: true});

addEventListener('touchcancel', () => { touchStart = null; }, {passive: true});

addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
  const space = event.key === ' ';
  if (space && event.target.closest?.('button, a')) return;
  const next = event.key === 'ArrowDown' || event.key === 'PageDown' || (space && !event.shiftKey);
  const previous = event.key === 'ArrowUp' || event.key === 'PageUp' || (space && event.shiftKey);
  const destinations = {Home: 0, End: lastScene};
  if (!next && !previous && !Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  if (!event.repeat) goToScene(next ? currentScene + 1 : previous ? currentScene - 1 : destinations[event.key]);
});

function linkedScene() {
  if (location.hash === '#home') return 0;
  if (location.hash === '#contacts') return lastScene;
  if (location.hash === '#places') return 4;
  if (location.hash === '#guide') return appScenes.bbd;
  const app = location.hash.slice(1);
  if (Object.hasOwn(appScenes, app)) return appScenes[app];
  if (worksPage || location.hash === '#works' || location.hash === '#apps') return 1;
  return 0;
}

for (const link of [worksLink, ...appLinks]) {
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if(phoneView.matches && link===worksLink){showDrawer(!menuOpen);return;}
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    goToScene(appScenes[link.dataset.app] ?? 1);
  });
}

addEventListener('hashchange', () => goToScene(linkedScene()));
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', () => {
  clearTimeout(scrollIdle);
  goToScene(currentScene, false);
});
addEventListener('pageshow', event => {
  if (event.persisted) goToScene(phoneView.matches ? currentScene : nearestScene(), false);
});
goToScene(linkedScene(), false);
