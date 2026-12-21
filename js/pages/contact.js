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
    // "https://www.github.com/x" -> "github.com/x"
    // The /.../ is a "regular expression", a pattern to search for in text:
    //   ^         the very start of the text
    //   https?    "http", with or without the "s"
    //   :\/\/     "://"  (each / has a \ in front so it isn't read as the end of the pattern)
    //   (www\.)?  "www." if it's there
    // replace(pattern, '') removes whatever matched.
    const shortUrl = link.url.replace(/^https?:\/\/(www\.)?/, '');

    // target="_blank" opens the link in a new tab; rel="noopener" stops that
    // new tab from being able to control this one (a standard safety measure)
    return `<a class="contact-btn" style="--i:${i}" href="${esc(link.url)}" target="_blank" rel="noopener">
      <span class="contact-label">${esc(link.label)} ▶</span>
      <span class="contact-url">${esc(shortUrl)}</span>
    </a>`;
  }).join('');

  return `<section class="page page-contact">
    ${headerHTML('Contact')}
    <div class="page-body contact">${buttons}</div>
    ${footerHTML()}
  </section>`;
}
