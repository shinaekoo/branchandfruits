const panels = [...document.querySelectorAll('.feature-panel')];
function showPanel(index) {
  const selected = panels[index];
  panels.forEach(panel => { panel.open = panel === selected; });
  selected.querySelector('summary').focus({preventScroll: true});
  selected.scrollIntoView({block: 'start', behavior: 'instant'});
}
panels.forEach((panel, index) => {
  const paging = panel.querySelector('.paging');
  paging.hidden = false;
  paging.querySelectorAll('button').forEach(button => {
    const target = index + Number(button.dataset.step);
    button.disabled = target < 0 || target >= panels.length;
    button.addEventListener('click', () => showPanel(target));
  });
  panel.addEventListener('toggle', () => {
    if (panel.open) panels.forEach(other => { if (other !== panel) other.open = false; });
  });
});
