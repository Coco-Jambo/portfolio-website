// =====================================================================
//  PAGES/PROJECTS.JS: the Projects page
//
//  Category tabs next to the title, the projects of the selected category
//  under them, then the screenshot viewer on the left and the details on
//  the right. Also the image carousel (arrows, thumbnails, mouse wheel).
//  Styled by: css/projects.css and css/page.css (the details panel)
// =====================================================================

import { CONTENT } from '../content.js';
import { $, app, esc, twoDigits, clampIndex, wrapIndex, reducedMotion } from '../utils.js';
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
  // One empty group per category. { ...category, projects: [] } makes a copy
  // of the category ({ id, label }) with an extra, empty "projects" list.
  const groups = CONTENT.projectCategories.map(category => ({ ...category, projects: [] }));
  // A project whose category isn't in the list goes into an extra "Other" group
  const other = { id: 'other', label: 'Other', projects: [] };
  groups.push(other);   // push adds an item at the end of a list

  // "for (const project of list)" runs the code once for each project
  for (const project of CONTENT.projects) {
    const group = groups.find(g => g.id === project.category) || other;
    group.projects.push(project);
  }

  // filter keeps only the items for which the function answers true: here,
  // the groups that got at least one project (so "Other" usually disappears)
  return groups.filter(g => g.projects.length > 0);
}


// ---------------------------------------------------------------------
//  The page
// ---------------------------------------------------------------------

// index = which project is selected (from the address, e.g. #/projects/2)
export function projectsPage(index) {
  const groups = groupedProjects();
  // every project in display order: flatMap joins the groups' lists into one
  const list = groups.flatMap(g => g.projects);
  const selected = clampIndex(index, list.length);
  const project = list[selected];
  // the group that holds the selected project (includes = "is it in this list?")
  const group = groups.find(g => g.projects.includes(project));

  // One tab per category; it links to the first project of that category.
  // indexOf gives that project's position in the whole list.
  const categoryTabs = groups.map(g => {
    const firstPosition = list.indexOf(g.projects[0]);
    return categoryTabHTML(g, firstPosition, g === group);
  }).join('');

  // one tab per project of the selected category, numbered 1, 2, 3...
  const tabs = group.projects.map((item, k) => {
    const position = list.indexOf(item);   // its place in the whole list (used in the link)
    return projectTabHTML(item, position, k + 1, item === project);
  }).join('');

  // the buttons under the description (GitHub, website...)
  const links = linksOf(project).map(link =>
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

    ${footerHTML([['← →', 'Images'], ['Q E', 'Project']])}
  </section>`;
}


// In content.js, "link" can be one link, a list of links, or null.
// This always gives back a list (possibly empty), so the page can treat all three the same.
function linksOf(project) {
  if (!project.link) return [];                          // null: no buttons
  if (Array.isArray(project.link)) return project.link;  // already a list
  return [project.link];                                 // one link: a list of one
}


// One category tab (e.g. "FEATURED"). firstPosition = where its first project is in the whole list.
function categoryTabHTML(group, firstPosition, isSelected) {
  const selected = isSelected ? 'selected' : '';
  const current = isSelected ? 'aria-current="true"' : '';   // tells screen readers which tab is shown
  return `<a href="#/projects/${firstPosition}" class="cat-tab ${selected}" ${current}>${esc(group.label)}</a>`;
}

// One project tab (e.g. "01 TERMINAL CHUNK PARTITIONER").
// position = its place in the whole list (the link), number = 1, 2, 3... inside its category.
function projectTabHTML(project, position, number, isSelected) {
  const selected = isSelected ? 'selected' : '';
  const current = isSelected ? 'aria-current="true"' : '';
  return `<a href="#/projects/${position}" class="tab ${selected}" ${current}><b>${twoDigits(number)}</b> ${esc(project.title)}</a>`;
}


// The screenshot viewer. Arrows, counter and thumbnails only appear with 2+ images.
function viewerHTML(project) {
  const images = project.images;
  const several = images.length > 1;

  let slides;   // declared here, given a value by the if or the else below
  if (images.length === 0) {
    // no screenshots yet: a "NO SIGNAL" TV test pattern (7 coloured bars, css/projects.css)
    slides = `<div class="no-signal">
      <div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <p>NO SIGNAL</p>
      <small>Screenshots coming soon</small>
    </div>`;
  } else {
    slides = images.map((src, k) => {
      // loading="lazy": the browser only downloads the image when it's about
      // to be seen. The first one (k = 0) is shown right away, so not that one.
      const lazy = k > 0 ? 'loading="lazy"' : '';
      return `<img src="${esc(src)}" alt="${esc(project.title)}, screenshot ${k + 1}" ${lazy}>`;
    }).join('');
  }

  const controls = several ? `
    <div class="counter" id="counter">1 / ${images.length}</div>
    <button class="arrow left" id="prevImg" aria-label="Previous image"></button>
    <button class="arrow right" id="nextImg" aria-label="Next image"></button>` : '';

  const thumbs = several
    ? `<div class="thumbs">${images.map(thumbHTML).join('')}</div>`
    : '';

  // tabindex="0" lets the keyboard focus the slides (so they can be scrolled with the keys)
  return `<div class="viewer ${several ? 'multi' : ''}">
    ${controls}
    <div class="frame"><div class="slides" id="slides" tabindex="0" aria-label="Screenshots">${slides}</div></div>
    ${thumbs}
  </div>`;
}

// One thumbnail button under the viewer; the first one starts selected
function thumbHTML(src, k) {
  const selected = k === 0 ? 'selected' : '';
  return `<button class="thumb ${selected}" aria-label="Show image ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`;
}


// ---------------------------------------------------------------------
//  After the page is on screen (called by navigation.js)
// ---------------------------------------------------------------------

export function setupProjectsPage() {
  // On phones the row of project tabs scrolls sideways: scroll it so the
  // selected tab is in the middle. Done again once the fonts have loaded,
  // because they change the tabs' widths.
  const tabs = app.querySelector('.tabs');
  const selectedTab = tabs.querySelector('.tab.selected');
  function centreSelectedTab() {
    // offsetLeft = where the tab starts inside the row; clientWidth / offsetWidth = widths
    tabs.scrollLeft = selectedTab.offsetLeft - (tabs.clientWidth - selectedTab.offsetWidth) / 2;
  }
  centreSelectedTab();
  // document.fonts.ready is a "promise": a value that arrives later.
  // .then(fn) runs fn when it arrives, here when every font has loaded.
  document.fonts.ready.then(centreSelectedTab);

  setupCarousel();
}


// The image carousel.
// The images sit side by side in #slides, each as wide as #slides itself.
// Showing image k just means scrolling #slides sideways to k × (that width).
function setupCarousel() {
  const slides = $('#slides');
  const count = slides.querySelectorAll('img').length;
  if (count < 2) return;   // 0 or 1 image: nothing to scroll

  const counter = $('#counter');                  // "2 / 5"
  const thumbs = app.querySelectorAll('.thumb');  // every thumbnail button

  // Which image is showing: how many image widths we have scrolled
  // (Math.round, because mid-scroll it's somewhere in between)
  function currentImage() {
    return Math.round(slides.scrollLeft / slides.clientWidth);
  }

  // Scroll to image k (going round: after the last image comes the first)
  function showImage(k) {
    const target = wrapIndex(k, count);
    slides.scrollTo({ left: target * slides.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  $('#prevImg').addEventListener('click', () => showImage(currentImage() - 1));
  $('#nextImg').addEventListener('click', () => showImage(currentImage() + 1));
  thumbs.forEach((thumb, k) => {
    thumb.addEventListener('click', () => showImage(k));
  });

  // Whenever the images scroll (arrows, swipe, thumbnails...), update the
  // counter and the highlighted thumbnail.
  // { passive: true } promises the browser we won't cancel the scroll, so it can scroll smoothly.
  slides.addEventListener('scroll', () => {
    const k = currentImage();
    counter.textContent = `${k + 1} / ${count}`;
    thumbs.forEach((thumb, j) => thumb.classList.toggle('selected', j === k));
  }, { passive: true });

  // The mouse wheel: one image per wheel "click"
  let waiting = false;   // true for a short moment after each move
  slides.addEventListener('wheel', e => {
    // deltaX / deltaY = how much the wheel or trackpad moved sideways / up-down
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (sideways) return;   // trackpad side-swipe: let the browser scroll normally

    e.preventDefault();     // stop the page itself from scrolling
    if (waiting) return;
    waiting = true;
    setTimeout(() => {
      waiting = false;      // ignore the wheel for 0.35 s, so one "click" = one image
    }, 350);
    // Math.sign gives 1 (wheel down) or -1 (wheel up)
    showImage(currentImage() + Math.sign(e.deltaY));
  }, { passive: false });   // passive: false, because this one DOES cancel the scroll
}
