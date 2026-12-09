
const stage = document.querySelector('.works-art');
function draw() {
  const track = stage.closest('.track');
  const top = track.getBoundingClientRect().top;
  const viewport = stage.parentElement.clientHeight;
  const distance = track.offsetHeight - viewport;
  const visible = Math.max(0, Math.min(1, 1 - top / viewport));
  stage.style.setProperty('--brightness', .42 + .58 * visible);
  const progress = distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
  stage.style.setProperty('--progress', progress);
  stage.style.setProperty('--rise', ((1 - progress) * stage.clientHeight * 0.18) + 'px');
}
let pending = false;
function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; draw(); });
}
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
addEventListener('pageshow', draw);
draw();
