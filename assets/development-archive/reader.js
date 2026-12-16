const docs = [
  {
    "pages": [
      "dna/01.webp",
      "dna/02.webp",
      "dna/03.webp",
      "dna/04.webp",
      "dna/05.webp",
      "dna/06.webp",
      "dna/07.webp",
      "dna/08.webp",
      "dna/09.webp",
      "dna/10.webp",
      "dna/11.webp",
      "dna/12.webp",
      "dna/13.webp",
      "dna/14.webp",
      "dna/15.webp",
      "dna/16.webp",
      "dna/17.webp",
      "dna/18.webp",
      "dna/19.webp",
      "dna/20.webp",
      "dna/21.webp",
      "dna/22.webp",
      "dna/23.webp",
      "dna/24.webp",
      "dna/25.webp"
    ],
    "pdf": "dna/document.pdf",
    "title": "D.N.A.",
    "role": "Programmer / Zelta Studios",
    "status": "Superseded concept"
  },
  {
    "pages": [
      "revised/01.webp",
      "revised/02.webp",
      "revised/03.webp",
      "revised/04.webp",
      "revised/05.webp",
      "revised/06.webp",
      "revised/07.webp",
      "revised/08.webp",
      "revised/09.webp",
      "revised/10.webp",
      "revised/11.webp",
      "revised/12.webp",
      "revised/13.webp",
      "revised/14.webp",
      "revised/15.webp",
      "revised/16.webp",
      "revised/17.webp",
      "revised/18.webp",
      "revised/19.webp",
      "revised/20.webp",
      "revised/21.webp"
    ],
    "pdf": "revised/document.pdf",
    "title": "A revised design framework.",
    "role": "Co-lead, Technical Director & Programmer / Five Guys Studios",
    "status": "Version 1.0 / Ongoing development"
  }
];
const annotations = [
  [
    [
      "Archive context",
      "This copy is explicitly marked defunct. It records an earlier direction rather than the current game."
    ],
    [
      "Original concept",
      "D.N.A. was our initial collaborative strategy game concept. I worked as a programmer and contributed to systems design and technical research."
    ],
    null,
    [
      "Authorship",
      "The colour index identifies my contributions in magenta. The document is collaborative; the game name is credited to TJ, Travis and Rico."
    ],
    [
      "My contribution",
      "I expanded the alternate-history premise and proposed dynamic progression requirements across historical periods. The idea was for advancement to depend on what a civilisation had achieved, rather than simply elapsed time."
    ],
    [
      "My contribution",
      "I developed the Parched trait example: 20% lower food consumption in exchange for 20% greater blunt damage vulnerability. It illustrates a mutation with a meaningful trade-off rather than an unconditional upgrade."
    ],
    [
      "Design rationale",
      "My mutation design made acquired traits permanent across generations. I also contributed the proposed ten-minute demo spanning five eras. Looking at the specification, that leaves only about two minutes per era — a substantial pacing and scope challenge."
    ],
    [
      "Scope",
      "The original document explicitly acknowledges that the concept is vast and difficult to realise. That tension between ambition and production is important context for the later redesign."
    ],
    [
      "Reference research",
      "Plague Inc. is included as a reference for mutation choices and trade-offs. The connection to D.N.A. is particularly visible in the proposed balance of advantages and disadvantages."
    ],
    [
      "Reference research",
      "Project Zomboid provides a reference for resource scarcity, survival pressures and environmental change. This is team research, not a claim of my individual authorship."
    ],
    [
      "Reference research",
      "Stellaris illustrates civilisation-scale management, diplomacy and competing resources — useful context for the breadth of our original concept."
    ],
    [
      "Reference research",
      "Civilization VI offers a comparison for historical progression, technology and settlement development. Our proposed dynamic era requirements were a different approach to progression."
    ],
    [
      "Reference research",
      "Spore is a particularly relevant comparison because its gameplay changes as a species develops through distinct stages. D.N.A. likewise proposed changes across eras."
    ],
    [
      "My technical research",
      "I wrote the Unreal Engine rationale, weighing our existing experience, teacher support, learning resources and the combination of C++ with visual scripting. The proposed division was C++ for core systems and Blueprints for rapid prototyping and related tasks."
    ],
    [
      "My technical research",
      "I compared Unreal with Unity and Godot. Although Godot was my personal preference, the document prioritised the team’s familiarity and available support. The revised GDD selects Unity and includes an expanded technical rationale."
    ],
    [
      "My technical research",
      "I compared Unreal with Unity and Godot, prioritising team familiarity and available support. The revised document now records the rationale for Unity and C#."
    ],
    [
      "Team structure",
      "This page records my original role as programmer / game engines, before the later leadership restructuring. It also describes the proposed art pipeline."
    ],
    [
      "Systems context",
      "The gameplay description connects population, food, stability and environmental needs. The proposed systems would need to interact consistently for the simulation to work."
    ],
    [
      "My contribution in context",
      "The sample playthrough incorporates the Parched mutation I described earlier. It shows how a numerical trade-off might affect decisions in a desert settlement. The wider playthrough and level design are collaborative context."
    ],
    [
      "My contribution",
      "I outlined how character attributes, traditions and infrastructure could develop over time. The document deliberately leaves open whether traditions would affect gameplay or remain part of the civilisation’s identity."
    ],
    [
      "My contribution",
      "I distinguished civilian and military populations while making mutations apply to both. I also proposed emergent religious identities, leaving specific military mechanics and theology unresolved."
    ],
    [
      "My contribution",
      "I described a shared human starting point from which civilisations diverge through geography, decisions and events. This ties the alternate-history premise to the proposed simulation systems."
    ],
    [
      "Collaborative artwork",
      "The map and building concepts illustrate the visual ambitions of the original game. These are team artefacts; I am not presenting the models as my own work."
    ],
    null,
    null
  ],
  [
    [
      "New direction",
      "Fiddin and I agreed to develop a new concept. I established the document structure and wrote most of its initial content."
    ],
    [
      "Document organisation",
      "The contents separate player experience, gameplay, demo mechanics and underlying systems."
    ],
    [
      "Scope and responsibilities",
      "Full-game ambitions, development principles and pending decisions are separated from the demo. Research, art and testing sections are planned."
    ],
    [
      "Document purpose",
      "I established the GDD as a shared design reference, subject to feasibility, testing and team approval."
    ],
    [
      "Demo scope",
      "Five players, ten minutes, dynamic alliances and permanent elimination. The 100-player target is a full-game ambition."
    ],
    [
      "Player experience",
      "The intended experience centres on tension, uncertainty and social interaction rather than predetermined alliances."
    ],
    [
      "Adaptation",
      "Dynamic alliances and randomised effects are intended to encourage players to reconsider their strategies."
    ],
    [
      "Technical research",
      "Fiddin selected Unity; I wrote the expanded rationale, considering feature availability, performance and development support."
    ],
    [
      "Technical research",
      "I considered platform support and the availability of documentation and learning resources."
    ],
    [
      "Programming workflow",
      "My C# section focuses on readable code, iteration and exposing values to the editor so teammates can adjust gameplay."
    ],
    [
      "Tooling and learning",
      "I researched refactoring tools, debugging support, documentation and practice resources for the team."
    ],
    [
      "Core loop",
      "The document connects exploration, resource gathering, adaptation and social interaction."
    ],
    [
      "Nonlinear progression",
      "Players can negotiate, craft, build and compete without following a predetermined order."
    ],
    [
      "Open design question",
      "Permanent elimination and last-survivor victory are specified, but the outcome at the time limit remains unresolved."
    ],
    [
      "Crafting design",
      "Fiddin provided the initial direction; I expanded it with inspiration from Minecraft and Raft, including automatic crafting of intermediate components."
    ],
    [
      "Knowledge and compromise",
      "Research reveals recipes. Equipment upgrades introduce advantages and disadvantages, encouraging strategic decisions."
    ],
    [
      "Equipment progression",
      "The weapon example illustrates the intended ability to modify upgrade trade-offs. Exact numerical balancing remains a design task."
    ],
    [
      "Potion systems",
      "Global effects impose random buffs and debuffs; individual potions provide voluntary advantages. Full-game ambitions remain separate."
    ],
    [
      "Future ambitions",
      "Legendary weapons, larger environments and expanded settlements are potential future features, not implemented systems."
    ],
    [
      "Production principles",
      "Functionality before polish, parallel development and placeholder assets are intended to keep production focused."
    ],
    [
      "Current responsibilities",
      "My role is co-lead, technical director and programmer. Multiplayer architecture and detailed responsibilities remain open."
    ]
  ]
];

const $ = id => document.getElementById(id);
const base = new URL('.', document.currentScript.src);
const keys = ['dna', 'revised'];
const positions = [1, 0];
let index = 1;
let page = 0;
let single = innerWidth < 850;

function renderNotes(end) {
    const root = $('pageNotes');
    root.replaceChildren();
    for (let i = page; i < end; i++) {
        const note = annotations[index][i];
        if (!note) continue;
        const section = document.createElement('section');
        const label = document.createElement('p');
        label.className = 'eyebrow';
        label.textContent = `PAGE ${String(i + 1).padStart(2, '0')}`;
        const title = document.createElement('h3');
        title.textContent = note[0];
        const text = document.createElement('p');
        text.textContent = note[1];
        section.append(label, title, text);
        root.append(section);
    }
    if (!root.children.length) root.textContent = 'No annotations for the visible pages.';
}

function render() {
    const doc = docs[index];
    const end = Math.min(page + (single ? 1 : 2), doc.pages.length);
    $('book').className = `book${single ? ' single' : ''}`;
    $('book').replaceChildren(...doc.pages.slice(page, end).map((path, i) => {
        const img = new Image();
        img.src = new URL(path, base).href;
        img.alt = `${doc.title} — document page ${page + i + 1}. Text available in the PDF.`;
        img.loading = 'lazy';
        return img;
    }));
    $('count').textContent = `${page + 1}${end > page + 1 ? '–' + end : ''} / ${doc.pages.length}`;
    $('prev').disabled = page === 0;
    $('next').disabled = end === doc.pages.length;
    $('jump').max = doc.pages.length;
    $('jump').value = page + 1;
    $('mode').textContent = single ? 'Book view' : 'Single page';
    renderNotes(end);
}

function openDoc(i, target = positions[i]) {
    positions[index] = page;
    index = i;
    page = Math.max(0, Math.min(docs[i].pages.length - 1, target));
    $('archive').hidden = true;
    $('detail').hidden = false;
    $('doc0').setAttribute('aria-pressed', String(i === 0));
    $('doc1').setAttribute('aria-pressed', String(i === 1));
    $('title').textContent = docs[i].title;
    $('role').textContent = docs[i].role;
    $('status').textContent = docs[i].status;
    $('related').textContent = docs[1-i].title + ' ↗';
    render();
}

function navigate(i, target = positions[i], scroll = false) {
    openDoc(i, target);
    const hash = `#${keys[index]}/page/${page + 1}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
    if (scroll) window.scrollTo(0, 0);
}

function restore() {
    const match = location.hash.match(/^#(dna|revised)(?:\/page\/(\d+))?$/);
    if (match) {
        const i = keys.indexOf(match[1]);
        openDoc(i, match[2] ? Number(match[2]) - 1 : (i === 0 ? 1 : 0));
    } else if (!location.hash || location.hash === '#archive') {
        $('detail').hidden = true;
        $('archive').hidden = false;
    } else if (location.hash === '#essay' || location.hash.startsWith('#essay-')) {
        if ($('detail').hidden) openDoc(1);
    }
}

function move(delta) {
    navigate(index, page + delta * (single ? 1 : 2));
}

for (const [i, doc] of docs.entries()) {
    const button = document.createElement('button');
    button.className = 'archive-card';
    button.innerHTML = `<img loading="lazy" alt="${doc.title} cover" src="${new URL(doc.pages[i === 0 ? 1 : 0], base)}"><div><span class="eyebrow">GDD / 00${i+1}</span><h3>${doc.title}</h3><p>${doc.role}</p><p class="meta">${doc.pages.length} pages / ${doc.status}</p><p>Explore document ↗</p></div>`;
    button.onclick = () => navigate(i, positions[i], true);
    $('cards').append(button);
}
$('explore').onclick = event => { event.preventDefault(); navigate(1, positions[1], true); };
$('toggleProject').hidden = false;
$('toggleProject').onclick = () => {
    const expanded = !$('cards').hidden;
    $('cards').hidden = expanded;
    $('toggleProject').setAttribute('aria-expanded', String(!expanded));
    $('toggleProject').setAttribute('aria-label', expanded ? 'Expand document list' : 'Collapse document list');
};
$('doc0').onclick = () => navigate(0);
$('doc1').onclick = () => navigate(1);
$('related').onclick = () => navigate(1-index, positions[1-index], true);
$('prev').onclick = () => move(-1);
$('next').onclick = () => move(1);
$('mode').onclick = () => { single = !single; render(); };
$('go').onclick = () => navigate(index, Math.floor(Number($('jump').value) || 1) - 1);
$('jump').addEventListener('keydown', event => { if (event.key === 'Enter') $('go').click(); });
$('back').onclick = () => { history.pushState(null, '', '#archive'); restore(); window.scrollTo(0, 0); };
$('full').onclick = async () => {
    try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await $('reader').requestFullscreen();
    } catch { $('share-status').textContent = 'Fullscreen unavailable.'; }
};
$('pdf').onclick = () => { location.href = new URL(docs[index].pdf, base).href; };
$('share').onclick = async () => {
    const url = new URL(location.href);
    url.hash = `${keys[index]}/page/${page + 1}`;
    try { await navigator.clipboard.writeText(url.href); $('share-status').textContent = 'Link copied.'; }
    catch { $('share-status').textContent = url.href; }
};
window.addEventListener('popstate', restore);
window.addEventListener('hashchange', restore);
document.addEventListener('keydown', event => {
    if ($('detail').hidden || ! $('reader').contains(document.activeElement) || event.target.matches('input, textarea, select') || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
    }
});
restore();
