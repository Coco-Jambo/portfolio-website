// =====================================================================
//  PAGES/PAGE-LIST.JS: the list of pages in the main menu
//
//  The order here is the order on screen. Each page has:
//    id     the name in the address (#/projects)
//    label  the text in the menu
//    render a function that returns the page's HTML
//    setup  (optional) a function to run once the page is on screen,
//           e.g. to make the image carousel work
//
//  To add a new page: make a file like skills.js, import it here and add
//  a line to the list (and some CSS for it in css/).
// =====================================================================

import { educationPage } from './education.js';
import { experiencePage, volunteeringPage } from './entries.js';
import { projectsPage, setupProjectsPage } from './projects.js';
import { skillsPage } from './skills.js';
import { contactPage } from './contact.js';


export const PAGES = [
  {
    id: 'education',
    label: 'Education',
    render: educationPage,
  },
  {
    id: 'experience',
    label: 'Experience',
    render: experiencePage,
  },
  {
    id: 'projects',
    label: 'Projects',
    render: projectsPage,
    setup: setupProjectsPage,
  },
  {
    id: 'skills',
    label: 'Skills',
    render: skillsPage,
  },
  {
    id: 'volunteering',
    label: 'Volunteering',
    render: volunteeringPage,
  },
  {
    id: 'contact',
    label: 'Contact',
    render: contactPage,
  },
];
