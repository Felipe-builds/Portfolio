const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const count = document.getElementById('filter-count');

function filterProjects(category) {
    let visible = 0;

    for (const project of projects) {
        const categories = project.dataset.category.split(' ');
        project.hidden = category !== 'all' && !categories.includes(category);

        if (!project.hidden) {
            visible++;
        }
    }

    for (const button of filters) {
        button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }

    if (count) {
        count.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
    }
}

for (const button of filters) {
    button.addEventListener('click', () => filterProjects(button.dataset.filter));
}

// Open a translation sample when its direct link is visited.
function openLinkedTranslation() {
    const target = document.getElementById(location.hash.slice(1));

    if (target instanceof HTMLDetailsElement) {
        target.open = true;
    }
}

openLinkedTranslation();
window.addEventListener('hashchange', openLinkedTranslation);
