// =====================================================================
//  Builds every page from CONTENT (js/content.js) and handles navigation.
//  Addresses look like  #/projects/2  ->  page "projects", item number 2.
//  You normally don't need to edit this file to add content.
// =====================================================================

// ---------- the main menu (order here = order on screen) ----------
const PAGES = [
  { id: 'education',    label: 'Education',        render: educationPage },
  { id: 'experience',   label: 'Experience',       render: i => entriesPage('experience', 'Experience', CONTENT.experience, i) },
  { id: 'projects',     label: 'Projects',         render: projectsPage },
  { id: 'skills',       label: 'Skills',           render: skillsPage },
  { id: 'volunteering', label: 'Volunteering',     render: i => entriesPage('volunteering', 'Volunteering', CONTENT.volunteering, i) },
  { id: 'contact',      label: 'Contact',          render: contactPage },
];

// ---------- small helpers ----------
const $ = sel => document.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => String(n).padStart(2, '0');
const clampIndex = (i, n) => Math.min(Math.max(0, i), n - 1);
const store = {   // localStorage can be blocked (private mode etc.), so never let it crash the page
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const chips = (items, firstAccent = false) =>
  `<div class="chips">${items.map((t, i) => `<span class="chip ${firstAccent && i === 0 ? 'a' : ''}">${esc(t)}</span>`).join('')}</div>`;
const bullets = items => `<ul class="bullets">${items.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`;

// Page title with one letter in the accent colour, Persona-style
function header(title, sub) {
  let k = Math.floor(title.length / 2);
  while (title[k] === ' ') k++;
  const t = esc(title.slice(0, k)) + `<em>${esc(title[k])}</em>` + esc(title.slice(k + 1));
  return `<header class="page-head">
    <h1 class="page-title" tabindex="-1">${t}</h1>
    ${sub ? `<div class="page-sub">${esc(sub)}</div>` : ''}
  </header>`;
}

function hintsHTML(hints) {
  const crtOn = !document.body.classList.contains('no-crt');
  return `<div class="hints">
    ${hints.map(([key, label]) => `<span class="hint"><kbd>${key}</kbd>${label}</span>`).join('')}
    <button class="hint crt-toggle" data-crt aria-pressed="${crtOn}">CRT ${crtOn ? 'ON' : 'OFF'}</button>
  </div>`;
}

const footer = hints => `<footer class="page-foot"><a class="back-btn" href="#/">◀ MENU</a>${hintsHTML(hints)}</footer>`;

// =====================================================================
//  PAGES
// =====================================================================

let menuIndex = 0;   // which menu item is highlighted

function menuPage() {
  const { first, last } = CONTENT.name;
  return `<section class="menu-screen">
    <div class="band" aria-hidden="true"></div>
    <header class="name">
      <h1><span class="first">${esc(first)}</span><span class="last">${esc(last)}</span></h1>
      <p class="tagline">${CONTENT.tagline.map(esc).join(' <b>//</b> ')}</p>
    </header>
    <nav class="menu" aria-label="Main menu">
      <ul class="menu-list">
        ${PAGES.map((p, i) => `<li style="--i:${i}" class="${i === menuIndex ? 'sel' : ''}">
          <a href="#/${p.id}" data-i="${i}"><span class="num">${num(i + 1)}</span>${esc(p.label)}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="menu-foot">${hintsHTML([['↑↓', 'Select'], ['Enter', 'Confirm']])}</div>
  </section>`;
}

function educationPage() {
  const certs = CONTENT.certifications;
  return `<section class="page page-education">
    ${header('Education')}
    <div class="page-body edu">
      ${CONTENT.education.map((e, i) => `<article class="panel edu-card" style="--i:${i}">
        <div class="date-chip">${esc(e.dates)}</div>
        <h2>${esc(e.school)}</h2>
        <p>${esc(e.degree)}</p>
      </article>`).join('')}
      ${certs.length ? `<article class="panel edu-card cert" style="--i:${CONTENT.education.length}">
        <div class="kind">Certifications</div>
        ${certs.map(c => `<h2 class="cert-item">★ ${esc(c)}</h2>`).join('')}
      </article>` : ''}
    </div>
    ${footer([['Esc', 'Menu']])}
  </section>`;
}

// Experience, Other Experience and Volunteering all use this layout:
// a list of entries on the left, the selected entry's details on the right.
function entriesPage(id, title, list, i) {
  i = clampIndex(i, list.length);
  const e = list[i];
  return `<section class="page page-entries">
    ${header(title, `${num(i + 1)} / ${num(list.length)}`)}
    <div class="page-body entries">
      <nav class="entry-list" aria-label="${esc(title)}">
        ${list.map((x, j) => `<a href="#/${id}/${j}" class="entry-tab ${j === i ? 'on' : ''}" style="--i:${j}" ${j === i ? 'aria-current="true"' : ''}>
          <span class="entry-org">${esc(x.org)}</span><span class="entry-date">${esc(x.dates)}</span></a>`).join('')}
      </nav>
      <article class="panel detail">
        ${e.team ? `<div class="kind">${esc(e.team)}</div>` : ''}
        <h2>${esc(e.title)}</h2>
        <div class="meta">${esc(e.org)}${e.location ? ` · ${esc(e.location)}` : ''}<span class="date-chip">${esc(e.dates)}</span></div>
        ${bullets(e.bullets)}
        ${e.tech ? `<div class="kind tech-label">Tech stack</div>${chips(e.tech, true)}` : ''}
      </article>
    </div>
    ${footer([['↑↓', 'Switch'], ['Esc', 'Menu']])}
  </section>`;
}

function projectsPage(i) {
  const list = CONTENT.projects;
  i = clampIndex(i, list.length);
  const p = list[i], n = p.images.length;
  const slides = n
    ? p.images.map((src, k) => `<img src="${esc(src)}" alt="${esc(p.title)}, screenshot ${k + 1}" ${k ? 'loading="lazy"' : ''}>`).join('')
    : `<div class="no-signal"><div class="bars">${'<i></i>'.repeat(7)}</div><p>NO SIGNAL</p><small>Screenshots coming soon</small></div>`;
  return `<section class="page page-projects">
    <div class="projects-top">
      ${header('Projects', `Technical projects · ${num(i + 1)}/${num(list.length)}`)}
      <nav class="tabs" aria-label="Projects">
        ${list.map((x, j) => `<a href="#/projects/${j}" class="tab ${j === i ? 'on' : ''}" ${j === i ? 'aria-current="true"' : ''}><b>${num(j + 1)}</b>${esc(x.title)}</a>`).join('')}
      </nav>
    </div>
    <div class="page-body project">
      <div class="viewer ${n > 1 ? 'multi' : ''}">
        ${n > 1 ? `<div class="counter" id="counter">1 / ${n}</div>
          <button class="arrow l" id="prevImg" aria-label="Previous image"></button>
          <button class="arrow r" id="nextImg" aria-label="Next image"></button>` : ''}
        <div class="frame"><div class="slides" id="slides" tabindex="0" aria-label="Screenshots">${slides}</div></div>
        ${n > 1 ? `<div class="thumbs">${p.images.map((src, k) =>
          `<button class="thumb ${k ? '' : 'on'}" data-k="${k}" aria-label="Show image ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      <article class="panel detail">
        ${p.tag ? `<div class="kind">${esc(p.tag)}</div>` : ''}
        <h2>${esc(p.title)}</h2>
        ${chips(p.tech, true)}
        ${bullets(p.bullets)}
        ${p.link ? `<a class="btn" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)} ▶</a>` : ''}
      </article>
    </div>
    ${footer([['← →', 'Images'], ['Q E', 'Project'], ['Esc', 'Menu']])}
  </section>`;
}

function skillsPage() {
  return `<section class="page page-skills">
    ${header('Skills')}
    <div class="page-body skills">
      ${CONTENT.skills.map((s, i) => `<article class="panel skill-card" style="--i:${i}">
        <h2 class="kind">${esc(s.category)}</h2>${chips(s.items)}
      </article>`).join('')}
    </div>
    ${footer([['Esc', 'Menu']])}
  </section>`;
}

function contactPage() {
  return `<section class="page page-contact">
    ${header('Contact')}
    <div class="page-body contact">
      ${CONTENT.links.map((l, i) => `<a class="contact-btn" style="--i:${i}" href="${esc(l.url)}" target="_blank" rel="noopener">
        <span class="contact-label">${esc(l.label)} ▶</span>
        <span class="contact-url">${esc(l.url.replace(/^https?:\/\/(www\.)?/, ''))}</span></a>`).join('')}
    </div>
    ${footer([['Esc', 'Menu']])}
  </section>`;
}

// =====================================================================
//  NAVIGATION
// =====================================================================

const app = $('#app');
let currentPage = null;

function parseHash() {
  const [, id = '', idx = '0'] = location.hash.split('/');
  return { page: PAGES.find(p => p.id === id), idx: parseInt(idx, 10) || 0 };
}

function route() {
  const { page, idx } = parseHash();
  const id = page ? page.id : '';
  const samePage = id === currentPage;
  const first = currentPage === null;
  currentPage = id;

  const show = () => {
    app.innerHTML = page ? page.render(idx) : menuPage();
    app.classList.toggle('enter', !samePage);
    app.scrollTop = 0;
    document.title = page ? `${page.label} · ${CONTENT.name.first} ${CONTENT.name.last}` : `${CONTENT.name.first} ${CONTENT.name.last}`;
    if (page) menuIndex = PAGES.indexOf(page);
    setupPage(!first && !samePage);
  };
  if (first || samePage || reducedMotion) show();
  else wipe(show);
}

// red diagonal sweep across the screen between pages
function wipe(swap) {
  const w = $('#wipe');
  w.classList.remove('go');
  void w.offsetWidth;            // restart the CSS animation
  w.classList.add('go');
  setTimeout(swap, 270);
}

function setupPage(moveFocus) {
  if (!currentPage) {
    // menu: highlight follows the mouse / keyboard focus
    app.querySelectorAll('.menu-list a').forEach(a => {
      const pick = () => selectMenu(+a.dataset.i);
      a.addEventListener('mouseenter', pick);
      a.addEventListener('focus', pick);
    });
    if (moveFocus) app.querySelector('.menu-list .sel a')?.focus({ preventScroll: true });
    return;
  }
  if (moveFocus) app.querySelector('.page-title')?.focus({ preventScroll: true });
  if (currentPage === 'projects') setupCarousel();
}

function selectMenu(i) {
  menuIndex = (i + PAGES.length) % PAGES.length;
  app.querySelectorAll('.menu-list li').forEach((li, j) => li.classList.toggle('sel', j === menuIndex));
}

// ---------- project image carousel ----------
function setupCarousel() {
  const slides = $('#slides');
  const n = slides ? slides.querySelectorAll('img').length : 0;
  if (n < 2) return;
  const at = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const go = k => slides.scrollTo({ left: ((k + n) % n) * slides.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });

  $('#prevImg').onclick = () => go(at() - 1);
  $('#nextImg').onclick = () => go(at() + 1);
  app.querySelectorAll('.thumb').forEach(t => t.onclick = () => go(+t.dataset.k));

  slides.addEventListener('scroll', () => {
    const k = at();
    $('#counter').textContent = `${k + 1} / ${n}`;
    app.querySelectorAll('.thumb').forEach((t, j) => t.classList.toggle('on', j === k));
  }, { passive: true });

  // mouse wheel scrolls through the images (one image per wheel "click")
  let locked = false;
  slides.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   // trackpad side-swipe: let it scroll natively
    e.preventDefault();
    if (locked) return;
    locked = true; setTimeout(() => locked = false, 350);
    go(at() + Math.sign(e.deltaY));
  }, { passive: false });
}

// ---------- keyboard ----------
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const { page, idx } = parseHash();

  if (!page) {                                     // main menu
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectMenu(menuIndex + (e.key === 'ArrowDown' ? 1 : -1));
      app.querySelector('.menu-list .sel a')?.focus({ preventScroll: true });
    } else if (e.key === 'Enter' && !document.activeElement.closest('a, button')) {
      location.hash = `#/${PAGES[menuIndex].id}`;
    }
    return;
  }

  if (e.key === 'Escape' || (e.key === 'Backspace' && !e.target.closest('input, textarea'))) {
    location.hash = '#/';
  } else if (page.id === 'projects') {
    const n = CONTENT.projects.length;
    if (e.key === 'ArrowLeft') $('#prevImg')?.click();
    else if (e.key === 'ArrowRight') $('#nextImg')?.click();
    else if (e.key === 'q' || e.key === 'Q') location.hash = `#/projects/${(idx - 1 + n) % n}`;
    else if (e.key === 'e' || e.key === 'E') location.hash = `#/projects/${(idx + 1) % n}`;
  } else if (['experience', 'volunteering'].includes(page.id) && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
    const n = app.querySelectorAll('.entry-tab').length;
    location.hash = `#/${page.id}/${(idx + (e.key === 'ArrowDown' ? 1 : -1) + n) % n}`;
  }
});

// =====================================================================
//  CRT ON / OFF
// =====================================================================

function setCRT(on) {
  document.body.classList.toggle('no-crt', !on);
  Scene.setCurved(on);
  store.set('crt', on ? 'on' : 'off');
  document.querySelectorAll('[data-crt]').forEach(b => {
    b.textContent = `CRT ${on ? 'ON' : 'OFF'}`;
    b.setAttribute('aria-pressed', on);
  });
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-crt]')) setCRT(document.body.classList.contains('no-crt'));
});

// =====================================================================
//  EASTER EGG: click the moon 5 times to reveal the music player
// =====================================================================

const canvas = $('#scene'), player = $('#player'), audio = $('#audio');
const tracks = CONTENT.music;
let moonClicks = store.get('moonSecret') ? 5 : 0;   // once found, one click brings it back
let track = 0;

document.addEventListener('click', e => {
  if (e.target.closest('a, button, .panel, .frame, .player, .entry-list, .tabs, .contact-btn')) return;
  if (!Scene.hitsMoon(canvas, e.clientX, e.clientY)) return;
  Scene.flashMoon();
  if (++moonClicks >= 5 && player.hidden) {
    const firstTime = !store.get('moonSecret');
    store.set('moonSecret', '1');
    player.hidden = false;
    loadTrack(track);
    if (firstTime) { $('#secret').hidden = false; setTimeout(() => $('#secret').hidden = true, 3500); }
  }
});

function loadTrack(k) {
  if (!tracks.length) {
    $('#playerCount').textContent = 'NOW PLAYING · 0/0';
    $('#playerTitle').textContent = 'No tracks yet';
    return;
  }
  track = (k + tracks.length) % tracks.length;
  audio.src = tracks[track].file;
  $('#playerCount').textContent = `NOW PLAYING · ${track + 1}/${tracks.length}`;
  $('#playerTitle').textContent = tracks[track].title;
}
function skip(step) {
  if (!tracks.length) return;
  const wasPlaying = !audio.paused;
  loadTrack(track + step);
  if (wasPlaying) audio.play();
}

$('#playBtn').onclick = () => { if (tracks.length) audio.paused ? audio.play() : audio.pause(); };
$('#prevBtn').onclick = () => skip(-1);
$('#nextBtn').onclick = () => skip(1);
$('#closeBtn').onclick = () => { audio.pause(); player.hidden = true; };
audio.addEventListener('play', () => { player.classList.add('playing'); $('#playBtn').textContent = '❚❚'; $('#playBtn').setAttribute('aria-label', 'Pause'); });
audio.addEventListener('pause', () => { player.classList.remove('playing'); $('#playBtn').textContent = '▶'; $('#playBtn').setAttribute('aria-label', 'Play'); });
audio.addEventListener('ended', () => { loadTrack(track + 1); audio.play(); });

// =====================================================================
//  START
// =====================================================================

Scene.start(canvas, !reducedMotion);
setCRT(store.get('crt') !== 'off');
window.addEventListener('hashchange', route);
route();
