// =====================================================================
//  PAGES/ENTRIES.JS: the Experience and Volunteering pages
//
//  Both use the same layout: a list of entries on the left (with logos),
//  the selected entry's details on the right.
//  Styled by: css/experience.css and css/page.css (the details panel)
// =====================================================================

import { CONTENT } from '../content.js';
import { esc, twoDigits, clampIndex } from '../utils.js';
import { headerHTML, footerHTML, bulletsHTML, chipsHTML, logoHTML } from '../components.js';


// The two pages: same layout, different list from content.js.
// index = which entry is selected (from the address, e.g. #/experience/2)
export function experiencePage(index) {
  return entriesPage('experience', 'Experience', CONTENT.experience, index);
}

export function volunteeringPage(index) {
  return entriesPage('volunteering', 'Volunteering', CONTENT.volunteering, index);
}


function entriesPage(id, title, list, index) {
  // a number from the address could be too big (#/experience/99): keep it inside the list
  const selected = clampIndex(index, list.length);
  const entry = list[selected];

  // one tab per entry; "j === selected" is true only for the selected one
  const tabs = list.map((item, j) => entryTabHTML(id, item, j, j === selected)).join('');
  // " · Montreal, Canada" after the company name, or nothing if there's no location
  const place = entry.location ? ` · ${esc(entry.location)}` : '';

  // The parts with "? ... : ''" only appear when content.js has that field
  // (a team, a tech stack).
  return `<section class="page page-entries">
    ${headerHTML(title, `${twoDigits(selected + 1)} / ${twoDigits(list.length)}`)}

    <div class="page-body entries">
      <nav class="entry-list" aria-label="${esc(title)}">${tabs}</nav>

      <article class="panel detail">
        ${entry.team ? `<div class="kind">${esc(entry.team)}</div>` : ''}
        <h2>${esc(entry.title)}</h2>
        <div class="meta"><span>${logoHTML(entry)}${esc(entry.org)}${place}</span><span class="date-chip">${esc(entry.dates)}</span></div>
        ${bulletsHTML(entry.bullets)}
        ${entry.tech ? `<div class="kind tech-label">Tech stack</div>${chipsHTML(entry.tech, true)}` : ''}
      </article>
    </div>

    ${footerHTML([['↑↓', 'Switch']])}
  </section>`;
}


// One button in the list on the left (logo, then name + dates).
// It's a link to e.g. #/experience/1, so clicking it shows that entry.
// aria-current tells screen readers which entry is the one shown.
function entryTabHTML(pageId, item, j, isSelected) {
  const selected = isSelected ? 'selected' : '';
  const current = isSelected ? 'aria-current="true"' : '';
  return `<a href="#/${pageId}/${j}" class="entry-tab ${selected}" style="--i:${j}" ${current}>
    ${logoHTML(item)}
    <span class="entry-text">
      <span class="entry-org">${esc(item.org)}</span>
      <span class="entry-date">${esc(item.dates)}</span>
    </span>
  </a>`;
}
