const scenes = [...document.querySelectorAll('.steps section')];
const layer = document.getElementById('layer');
let active = -1;
function update() {
  const height = scenes[0].offsetHeight;
  if (!height) return;
  const index = Math.min(scenes.length-1, Math.max(0,Math.floor(scrollY/height + 0.5)));
  if (index === active) return;
  active = index;
  const art = scenes[index].dataset.art;
  if (art) layer.src = '/works/art/layer-' + art + '.webp';
  layer.hidden = !art;
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
update();
if (/^#feature-\d+$/.test(location.hash)) location.replace('/works/details.html'+location.hash);
