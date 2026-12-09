const menus = [...document.querySelectorAll('aside nav a')];
const verse = document.querySelector('.verse-stage');
const pane = document.querySelector('.works-stage');
function displayRoute() {
  const active = menus.find(link => link.pathname === location.pathname.replace(/\/?$/, '/'));
  const label = active?.textContent.trim();
  const page = label?.toLowerCase();
  document.body.dataset.panel = page || 'home';
  verse.hidden = !!active;
  pane.hidden = !active;
  document.querySelector('#toggle').hidden = !!active;
  for (const link of menus) {
    if (link === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (active) {
    const src = active.pathname + 'content.html' + location.hash;
    if (pane.querySelector('iframe')?.getAttribute('src') !== src) {
      const frame = document.createElement('iframe');
      frame.src = src;
      frame.title = label;
      pane.replaceChildren(frame);
    }
    pane.setAttribute('aria-label', label);
  }
  window.dispatchEvent(new Event('panelchange'));
  document.title = active ? label + ' | Branch & Fruits' : 'Branch & Fruits';
}
for (const link of menus) link.addEventListener('click', event => {
  if (link.pathname === '/works/' || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.pathname !== link.pathname) history.pushState(null, '', link.pathname);
  displayRoute();
  pane.querySelector('iframe')?.focus({preventScroll:true});
});
window.addEventListener('popstate', displayRoute);
displayRoute();
