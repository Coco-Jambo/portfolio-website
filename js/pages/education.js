// =====================================================================
//  PAGES/EDUCATION.JS: the Education page
//
//  One card per school, then a card for the certifications.
//  Styled by: css/education.css
// =====================================================================

import { CONTENT } from '../content.js';
import { esc } from '../utils.js';
import { headerHTML, footerHTML, logoHTML } from '../components.js';


export function educationPage() {
  const cards = CONTENT.education.map(educationCardHTML).join('');

  return `<section class="page page-education">
    ${headerHTML('Education')}
    <div class="page-body edu">
      ${cards}
      ${certificationsCardHTML()}
    </div>
    ${footerHTML([['Esc', 'Menu']])}
  </section>`;
}


// One school: dates + logo on top, then the name and the degree.
// i is the card's number, used by the CSS to tilt each card a bit differently.
function educationCardHTML(school, i) {
  return `<article class="panel edu-card" style="--i:${i}">
    <div class="edu-top">
      <div class="date-chip">${esc(school.dates)}</div>
      ${logoHTML(school)}
    </div>
    <h2>${esc(school.school)}</h2>
    <p>${esc(school.degree)}</p>
  </article>`;
}


function certificationsCardHTML() {
  const certs = CONTENT.certifications;
  if (certs.length === 0) return '';

  const i = CONTENT.education.length;   // comes right after the schools
  const names = certs.map(cert => {
    if (typeof cert === 'string') cert = { name: cert };   // a plain name works too
    const icon = cert.logo ? logoHTML(cert) : '★';         // the logo, or a star if there's none
    return `<h2 class="cert-item">${icon} ${esc(cert.name)}</h2>`;
  }).join('');

  return `<article class="panel edu-card cert" style="--i:${i}">
    <div class="kind">Certifications</div>
    ${names}
  </article>`;
}
