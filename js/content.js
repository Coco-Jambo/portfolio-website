// =====================================================================
//  ALL THE WEBSITE'S TEXT LIVES HERE.
//  To add something new, copy one { ... } block in the right list,
//  paste it where you want it to appear, and edit the text.
//  (Keep the commas between blocks!)
// =====================================================================

const CONTENT = {

  name: { first: 'Réda', last: 'Alidrissi-Omari' },
  tagline: ['Computer Engineering', 'McGill', 'Montreal'],

  // Shown on the Contact page
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/redaao' },
    { label: 'GitHub',   url: 'https://github.com/Coco-Jambo' },
  ],

  // ------------------------------------------------------------------
  education: [
    {
      school: 'McGill University',
      dates: 'Sep 2022 – Dec 2026',
      degree: 'Bachelor of Computer Engineering, Minor in Applied Artificial Intelligence',
    },
    {
      school: 'Hong Kong Polytechnic University',
      dates: 'Jan 2025 – May 2025',
      degree: 'Exchange Semester, Department of Computing',
    },
    {
      school: 'Vanier College',
      dates: 'Sep 2020 – May 2022',
      degree: 'DEC in Computer Science and Math',
    },
  ],
  certifications: ['Google Cybersecurity Certificate'],

  // ------------------------------------------------------------------
  // Fields: org, team (optional), title, location (optional), dates,
  //         bullets (list), tech (optional list)
  experience: [
    {
      org: 'Morgan Stanley',
      team: 'Cyber Data Risk & Resilience',
      title: 'Technology Analyst Intern',
      location: 'Montreal, Canada (Hybrid)',
      dates: 'May 2026 – Aug 2026',
      bullets: [
        'Engineered a full-stack web app that converts bulk Excel ZIP files into RDF/SHACL ontology metadata for knowledge graphs.',
        'Eliminated weeks of manual onboarding for non-technical users by developing a one-click workflow with automated processing and real-time feedback.',
        'Modernized legacy scripts into a modular, production-ready service with comprehensive input/output validation, clear, actionable error handling, thorough documentation, and 247 automated tests.',
        'Deployed containerized services through CI/CD pipelines, configuring OIDC authentication, reverse-proxy routing, and structured audit logging to provide end-to-end traceability.',
      ],
      tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'OIDC', 'Jenkins'],
    },
    {
      org: 'Amazon AWS',
      title: 'Software Development Engineer Intern',
      location: 'Vancouver, Canada (On Site)',
      dates: 'Jun 2025 – Sep 2025',
      bullets: [
        'Automated daily batch ETL workflows by designing and implementing an ETL orchestration system with AWS CDK and Apache Airflow (MWAA) to manage complex workflow dependencies.',
        'Reduced ETL workflow creation from hours of manual setup to a single configuration update with minimal user input by building a DAG generation framework that generates workflows, executes Redshift SQL jobs, and deploys DAGs/configs to S3 via CDK.',
        'Improved operational reliability by implementing custom retry policies and CloudWatch monitoring for automated error handling, failure detection, and alerting.',
      ],
      tech: ['Python', 'TypeScript', 'AWS CDK', 'Apache Airflow (MWAA)', 'Amazon Redshift', 'AWS S3', 'CloudWatch', 'IAM'],
    },
    {
      org: 'Vanier College Pool',
      title: 'Lifeguard and Swimming Instructor',
      dates: 'Sep 2021 – May 2026',
      bullets: [
        'Collaborate within a team of about ten lifeguards to maintain a safe environment for swimmers.',
        'Administer first aid and emergency medical assistance as needed.',
        "Instruct swimming lessons tailored to the client's needs, promoting water safety and life-saving techniques.",
        "Adapt teaching methods and lesson plans to accommodate diverse skill levels and meet swimmers' goals.",
      ],
    },
    {
      org: 'TVM (SSMU McGill University)',
      title: 'Graphics Coordinator',
      dates: 'Sep 2023 – May 2024',
      bullets: [
        'Participate in weekly administrative meetings to coordinate various events hosted by TVM.',
        'Conduct workshops focusing on Photoshop techniques, teaching team members graphic design skills.',
        'Create visually engaging graphics using Photoshop and Canva to promote social media posts.',
        'Design a distinctive logo for stickers and merchandise, to enhance brand recognition.',
      ],
    },
  ],

  // ------------------------------------------------------------------
  // Fields: title, tag (optional small line above the title), tech (list),
  //         bullets (list), images (list of file paths, can be empty),
  //         link (optional: { label: 'VIEW ON GITHUB', url: 'https://...' })
  //
  // Images: put them in images/projects/<project-folder>/ and list them
  // below in the order you want, e.g. 'images/projects/os-shell/1.png'.
  projects: [
    {
      title: 'Terminal Chunk Partitioner',
      tag: '2-person team',
      tech: ['Python', 'Command-line', 'TCP/IP stack'],
      bullets: [
        'Developed a distributed P2P file-transfer system in a 2-person team that split files into 512-byte packets and shared them across a TCP/IP network spanning 4+ devices.',
        "Implemented TCP/IP networking using Python's socket, threading, os, and struct libraries.",
        'Developed file upload, packetization, download, and reconstruction algorithms with end-to-end file integrity.',
        'Built a command-line user interface for controlling file transfers and network operations across connected devices.',
      ],
      images: [],
      link: null,
    },
    {
      title: 'Custom Operating System Shell',
      tag: '2-person team',
      tech: ['C language', 'pthreads', 'Linux'],
      bullets: [
        'Developed a custom OS shell in a 2-person team with a command-line interpreter, batch execution, and variable storage.',
        'Implemented multi-process scheduling algorithms (SJF, Round Robin, Aging) and a multi-threaded scheduler using pthreads.',
        'Built a demand-paging virtual memory manager with LRU page replacement for dynamic memory management.',
      ],
      images: [],
      link: null,
    },
    {
      title: 'Snowboard2003',
      tag: 'A snowboarding game · Global Game Jam Concordia 2024',
      tech: ['Godot', 'Photoshop', 'FL Studio'],
      bullets: [
        'Designed and developed a 2D snowboarding game for Global Game Jam Concordia 2024.',
        'Implemented backend scripts, integrated auto-scroll gameplay, gravity physics, and level design.',
        'Created the game assets, composed soundtrack, and designed sound effects to support the overall game experience.',
      ],
      images: [],
      link: null, // e.g. { label: 'PLAY ON ITCH.IO', url: 'https://....itch.io/snowboard2003' }
    },
  ],

  // ------------------------------------------------------------------
  skills: [
    { category: 'Programming Languages', items: ['Python', 'Java', 'C', 'Bash', 'SQL', 'Typescript', 'VHDL', 'ARM Assembly', 'JavaFX'] },
    { category: 'Cloud & DevOps', items: ['AWS (CDK/SDK, S3, Redshift, CloudWatch)', 'Docker', 'Jenkins', 'CI/CD', 'Linux/Unix', 'OIDC'] },
    { category: 'Backend & Web', items: ['FastAPI', 'Spring Boot', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'] },
    { category: 'Developer Tools & Security', items: ['Git', 'Github', 'Wireshark', 'SIEM tools', 'JIRA', 'Figma', 'Command-line'] },
    { category: 'Engineering & Simulation', items: ['Quartus Prime', 'Logisim', 'Simulink', 'Matlab', 'ROS2 Humble', 'Godot'] },
    { category: 'Languages', items: ['French (native)', 'English (fluent)', 'Arabic (fluent)'] },
  ],

  // ------------------------------------------------------------------
  // Same fields as experience
  volunteering: [
    {
      org: 'Morgan Stanley',
      title: 'Global Volunteering Month',
      dates: 'Jun 2026 – Jul 2026',
      bullets: [
        'Participated in 5 volunteering activities.',
        'Introduction to Python to elementary school students, Pedal For Kids, Maison Le Chainon, Camille-Lefebre Hospital, Welcome Hall Mission.',
      ],
    },
    {
      org: 'The Factory (McGill University)',
      title: 'Communications Manager',
      dates: 'Sep 2023 – Apr 2024',
      bullets: [
        'Make graphics and videos for social media posts and workshops in Photoshop and Canva.',
        'Post Instagram stories and posts regularly to update and inform people about The Factory.',
      ],
    },
    {
      org: 'EUS Yearbook Committee (McGill University)',
      title: 'Graphic Designer',
      dates: 'Oct 2022 – May 2023',
      bullets: [
        'Design a new distinctive logo using Photoshop.',
        'Attended biweekly meetings to brainstorm ideas and plan the yearbook.',
        'Made and stylized yearbook pages such as transition pages, the ECSE department and more.',
      ],
    },
    {
      org: 'Vanier College',
      title: 'Vanier TV',
      dates: 'Dec 2021 – May 2022',
      bullets: [
        'Voice over an iteration of VTV Today.',
        'Participate in various VTV videos.',
      ],
    },
  ],

  // ------------------------------------------------------------------
  // Secret music player (click the moon 5 times!).
  // Put MP3 files in the music/ folder and list them here, e.g.
  //   { title: 'Snowboard2003 — Main Theme', file: 'music/snowboard-main.mp3' },
  music: [
  ],
};
