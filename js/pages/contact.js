// =====================================================================
//  PAGES/CONTACT.JS: the Contact page
//
//  One big button per link in content.js (LinkedIn, GitHub).
//  Styled by: css/contact.css
// =====================================================================

import { CONTENT } from '../content.js';
import { esc } from '../utils.js';
import { headerHTML, footerHTML } from '../components.js';


export function contactPage() {
  const buttons = CONTENT.links.map((link, i) => {
    // "https://www.github.com/x" -> "github.com/x" (a "regular expression" finds the start to remove)
    const shortUrl = link.url.replace(/^https?:\/\/(www\.)?/, '');
    return `<a class="contact-btn" style="--i:${i}" href="${esc(link.url)}" target="_blank" rel="noopener">
      <span class="contact-label">${esc(link.label)} ▶</span>
      <span class="contact-url">${esc(shortUrl)}</span>
    </a>`;
  }).join('');

  return `<section class="page page-contact">
    ${headerHTML('Contact')}
    <div class="page-body contact">${buttons}</div>
    ${footerHTML([['Esc', 'Menu']])}
  </section>`;
}
