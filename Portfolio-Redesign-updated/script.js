function setupFilters(region) {
    const items = [...region.querySelectorAll('[data-filter-item]')];
    const buttons = [...region.querySelectorAll('[data-filter]')];
    const selects = [...region.querySelectorAll('[data-filter-key]')];
    const search = region.querySelector('[data-filter-search]');
    const count = region.querySelector('[data-filter-count]');
    const empty = region.querySelector('[data-filter-empty]');
    const label = region.dataset.itemLabel;
    const params = new URLSearchParams(window.location.search);
    let discipline = 'all';

    if (!items.length) return;

    function update() {
        const active = selects.map(select => [select.dataset.filterKey, select.value]);
        if (buttons.length) active.push(['discipline', discipline]);
        const terms = search ? search.value.trim().toLowerCase().split(/\s+/).filter(Boolean) : [];
        let visible = 0;

        for (const item of items) {
            const matchesFilters = active.every(([key, value]) => {
                const values = (item.dataset[key] || '').trim().split(/\s+/);
                return value === 'all' || values.includes(value);
            });
            const text = `${item.textContent} ${item.dataset.search || ''}`.toLowerCase();
            item.hidden = !matchesFilters || !terms.every(term => text.includes(term));
            if (!item.hidden) visible++;
        }

        if (count) {
            const plural = label === 'entry' ? 'entries' : `${label}s`;
            count.textContent = `${visible} ${visible === 1 ? label : plural}`;
        }
        if (empty) empty.hidden = visible !== 0;

        for (const button of buttons) {
            button.setAttribute('aria-pressed', String(button.dataset.filter === discipline));
        }
    }

    for (const select of selects) {
        const value = params.get(select.dataset.filterKey);
        if ([...select.options].some(option => option.value === value)) {
            select.value = value;
        }
        select.addEventListener('change', update);
    }

    for (const button of buttons) {
        button.addEventListener('click', () => {
            discipline = button.dataset.filter;
            update();
        });
    }

    if (search) search.addEventListener('input', update);

    const reset = region.querySelector('[data-filter-reset]');
    if (reset) {
        reset.addEventListener('click', () => {
            for (const select of selects) select.value = 'all';
            if (search) search.value = '';
            discipline = 'all';
            update();
        });
    }

    update();
    for (const controls of region.querySelectorAll('[data-filter-controls]')) {
        controls.hidden = false;
    }
}

for (const region of document.querySelectorAll('[data-filter-region]')) {
    setupFilters(region);
}

function setupContents() {
    const body = document.querySelector('[data-article-body]');
    const toc = document.querySelector('[data-toc]');
    if (!body || !toc) return;

    const headings = body.querySelectorAll('h2, h3');
    if (headings.length < 2) return;

    const list = toc.querySelector('ol');
    for (const [index, heading] of [...headings].entries()) {
        if (!heading.id) {
            let id = `section-${index + 1}`;
            while (document.getElementById(id)) id += '-';
            heading.id = id;
        }

        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${encodeURIComponent(heading.id)}`;
        link.textContent = heading.textContent;
        if (heading.tagName === 'H3') item.classList.add('toc-subheading');
        item.append(link);
        list.append(item);
    }

    toc.hidden = false;
}

setupContents();

function openLinkedTranslation() {
    let id;
    try {
        id = decodeURIComponent(location.hash.slice(1));
    } catch {
        return;
    }
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) target.open = true;
}

openLinkedTranslation();
window.addEventListener('hashchange', openLinkedTranslation);
