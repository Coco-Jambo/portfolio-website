// =====================================================================
//  PAGES/PROJECTS.JS: the Projects page
//
//  Category tabs next to the title, the projects of the selected category
//  under them, then the screenshot viewer on the left and the details on
//  the right. Also the image carousel (arrows, thumbnails,
//  mouse wheel).
//  Styled by: css/projects.css and css/page.css (the details panel)
// =====================================================================

import { CONTENT } from '../content.js';
import { $, app, esc, twoDigits, clampIndex, reducedMotion } from '../utils.js';
import { headerHTML, footerHTML, bulletsHTML, chipsHTML } from '../components.js';


// ---------------------------------------------------------------------
//  Categories
//  The projects are shown grouped by category, in the order of
//  CONTENT.projectCategories. The number in the address (#/projects/4)
//  is a position in that grouped list, so Q / E go through every project,
//  one category after the other.
// ---------------------------------------------------------------------

// The categories, each with its list of projects:
//   [ { id: 'featured', label: 'Featured', projects: [...] }, ... ]
function groupedProjects() {
  const groups = CONTENT.projectCategories.map(cat => ({ ...cat, projects: [] }));
  // ({ ...cat, projects: [] } = a copy of cat with an extra "projects" list)

  const other = { id: 'other', label: 'Other', projects: [] };
  for (const project of CONTENT.projects) {
    const group = groups.find(g => g.id === project.category) || other;
    group.projects.push(project);
  }
  if (other.projects.length > 0) groups.push(other);
  return groups.filter(g => g.projects.length > 0);   // hide empty categories
}

// Every project in display order (category after category)
export function projectsInOrder() {
  return groupedProjects().flatMap(g => g.projects);   // flatMap = join the lists into one
}


// ---------------------------------------------------------------------
//  The page
// ---------------------------------------------------------------------

// i = which project is selected (from the address, e.g. #/projects/2)
export function projectsPage(i) {
  const list = projectsInOrder();
  i = clampIndex(i, list.length);
  const project = list[i];
  const groups = groupedProjects();
  const group = groups.find(g => g.projects.includes(project));

  // one tab per category; it links to the first project of that category
  const categoryTabs = groups.map(g => {
    const firstPosition = list.indexOf(g.projects[0]);
    return categoryTabHTML(g, firstPosition, g === group);
  }).join('');

  // one tab per project of the selected category
  const tabs = group.projects.map((item, k) => {
    const position = list.indexOf(item);   // its place in the whole list (used in the link)
    return projectTabHTML(item, position, k + 1, item === project);
  }).join('');

  // the buttons under the description. In content.js, "link" can be one link,
  // a list of links, or null; [].concat(...) turns all three into a list.
  const links = [].concat(project.link || []).map(link =>
    `<a class="btn" href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)} ▶</a>`
  ).join('');

  return `<section class="page page-projects">
    <div class="projects-head">
      <div class="projects-top">
        ${headerHTML('Projects')}
        <nav class="cat-tabs" aria-label="Project categories">${categoryTabs}</nav>
      </div>
      <nav class="tabs" aria-label="${esc(group.label)} projects">${tabs}</nav>
    </div>

    <div class="page-body project">
      ${viewerHTML(project)}

      <article class="panel detail">
        ${project.tag ? `<div class="kind">${esc(project.tag)}</div>` : ''}
        <h2>${esc(project.title)}</h2>
        ${chipsHTML(project.tech, true)}
        ${bulletsHTML(project.bullets)}
        ${links ? `<div class="btn-row">${links}</div>` : ''}
      </article>
    </div>

    ${footerHTML([['← →', 'Images'], ['Q E', 'Project'], ['Esc', 'Menu']])}
  </section>`;
}


// One category tab (e.g. "FEATURED"). firstPosition = where its first project is in the whole list.
function categoryTabHTML(group, firstPosition, isSelected) {
  const selected = isSelected ? 'on' : '';
  const current = isSelected ? 'aria-current="true"' : '';
  return `<a href="#/projects/${firstPosition}" class="cat-tab ${selected}" ${current}>${esc(group.label)}</a>`;
}

// One project tab (e.g. "01 TERMINAL CHUNK PARTITIONER").
// position = its place in the whole list (the link), number = 1, 2, 3... inside its category.
function projectTabHTML(project, position, number, isSelected) {
  const selected = isSelected ? 'on' : '';
  const current = isSelected ? 'aria-current="true"' : '';
  return `<a href="#/projects/${position}" class="tab ${selected}" ${current}><b>${twoDigits(number)}</b> ${esc(project.title)}</a>`;
}


// The screenshot viewer. Arrows, counter and thumbnails only appear with 2+ images.
function viewerHTML(project) {
  const images = project.images;
  const several = images.length > 1;

  let slides;
  if (images.length === 0) {
    // no screenshots yet: a "NO SIGNAL" TV test pattern
    slides = `<div class="no-signal">
      <div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <p>NO SIGNAL</p>
      <small>Screenshots coming soon</small>
    </div>`;
  } else {
    slides = images.map((src, k) => {
      const lazy = k > 0 ? 'loading="lazy"' : '';   // only load the first image right away
      return `<img src="${esc(src)}" alt="${esc(project.title)}, screenshot ${k + 1}" ${lazy}>`;
    }).join('');
  }

  const controls = several ? `
    <div class="counter" id="counter">1 / ${images.length}</div>
    <button class="arrow l" id="prevImg" aria-label="Previous image"></button>
    <button class="arrow r" id="nextImg" aria-label="Next image"></button>` : '';

  const thumbs = several
    ? `<div class="thumbs">${images.map(thumbHTML).join('')}</div>`
    : '';

  return `<div class="viewer ${several ? 'multi' : ''}">
    ${controls}
    <div class="frame"><div class="slides" id="slides" tabindex="0" aria-label="Screenshots">${slides}</div></div>
    ${thumbs}
  </div>`;
}

function thumbHTML(src, k) {
  const selected = k === 0 ? 'on' : '';
  return `<button class="thumb ${selected}" data-k="${k}" aria-label="Show image ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`;
}


// ---------------------------------------------------------------------
//  The image carousel (called by navigation.js once the page is on screen)
//  The images sit side by side in #slides; showing image k just means
//  scrolling #slides sideways to k × (the width of one image).
// ---------------------------------------------------------------------

export function setupProjectsPage() {
  // the row of tabs can scroll sideways: make sure the selected one is visible
  // (done again once the fonts have loaded, because they change the tabs' widths)
  const tabs = app.querySelector('.tabs');
  const selectedTab = app.querySelector('.tab.on');
  function centreSelectedTab() {
    tabs.scrollLeft = selectedTab.offsetLeft - (tabs.clientWidth - selectedTab.offsetWidth) / 2;
  }
  centreSelectedTab();
  document.fonts.ready.then(centreSelectedTab);

  const slides = $('#slides');
  const count = slides.querySelectorAll('img').length;
  if (count < 2) return;   // 0 or 1 image: nothing to scroll

  function currentImage() {
    return Math.round(slides.scrollLeft / slides.clientWidth);
  }

  function showImage(k) {
    k = (k + count) % count;   // wraps around: after the last image comes the first
    slides.scrollTo({ left: k * slides.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  // "() => ..." is a short way to write a function (an "arrow function")
  $('#prevImg').onclick = () => showImage(currentImage() - 1);
  $('#nextImg').onclick = () => showImage(currentImage() + 1);
  app.querySelectorAll('.thumb').forEach(thumb => {
    thumb.onclick = () => showImage(Number(thumb.dataset.k));
  });

  // when the images scroll (arrows, swipe...), update the counter and thumbnails
  slides.addEventListener('scroll', () => {
    const k = currentImage();
    $('#counter').textContent = `${k + 1} / ${count}`;
    app.querySelectorAll('.thumb').forEach((thumb, j) => thumb.classList.toggle('on', j === k));
  }, { passive: true });

  // mouse wheel: one image per wheel "click"
  let waiting = false;
  slides.addEventListener('wheel', e => {
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (sideways) return;   // trackpad side-swipe: let the browser scroll normally

    e.preventDefault();     // stop the page itself from scrolling
    if (waiting) return;
    waiting = true;
    setTimeout(() => waiting = false, 350);   // ignore the wheel for 0.35s, so one "click" = one image
    showImage(currentImage() + Math.sign(e.deltaY));
  }, { passive: false });
}
