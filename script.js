// Project filters: all content remains visible when JavaScript is disabled.
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const count = document.getElementById('filter-count');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  projects.forEach(project => {
    project.hidden = category !== 'all' && !project.dataset.category.split(' ').includes(category);
    if (!project.hidden) visible++;
  });
  if (count) count.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
}));
// Open a translation sample when someone follows its direct link.
function openLinkedTranslation() {
  const id = location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (target && target.tagName === 'DETAILS') target.open = true;
}
openLinkedTranslation();
window.addEventListener('hashchange', openLinkedTranslation);
