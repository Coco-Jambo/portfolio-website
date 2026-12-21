// =====================================================================
//  PAGES/SKILLS.JS: the Skills page
//
//  One card per skill category, each with a row of tags.
//  Styled by: css/skills.css
// =====================================================================

import { CONTENT } from '../content.js';
import { esc } from '../utils.js';
import { headerHTML, footerHTML, chipsHTML } from '../components.js';


export function skillsPage() {
  // one card per group, e.g. { category: 'Cloud & DevOps', items: ['Docker', ...] }.
  // --i (the card's number) tilts each card a bit differently (css/skills.css).
  const cards = CONTENT.skills.map((group, i) => `<article class="panel skill-card" style="--i:${i}">
    <h2 class="kind">${esc(group.category)}</h2>
    ${chipsHTML(group.items)}
  </article>`).join('');

  return `<section class="page page-skills">
    ${headerHTML('Skills')}
    <div class="page-body skills">${cards}</div>
    ${footerHTML()}
  </section>`;
}
