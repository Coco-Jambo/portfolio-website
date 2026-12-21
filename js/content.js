// =====================================================================
//  ALL THE WEBSITE'S TEXT LIVES HERE.
//  To add something new, copy one { ... } block in the right list,
//  paste it where you want it to appear, and edit the text.
//  (Keep the commas between blocks!)
//
//  ("export" means other files can use CONTENT: they get it by writing
//   import { CONTENT } from './content.js';)
// =====================================================================

export const CONTENT = {

  name: { first: 'Réda', last: 'Alidrissi-Omari' },
  tagline: ['Computer Engineer', 'Montreal'],

  // Short intro in the dialogue box on the main menu (2–3 sentences fit best).
  // Leave it empty ('') to hide the box.
  intro: "Hi, I'm Réda! I am a recent graduate in Computer Engineering with a minor in Applied Artificial Intelligence at McGill, I've interned at Amazon AWS and Morgan Stanley, building cloud ETL pipelines and full-stack tools. My main interests are cybersecurity, hardware, networking, embedded systems, and backend development.",

  // Shown on the Contact page
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/redaao' },
    { label: 'GitHub',   url: 'https://github.com/Coco-Jambo' },
  ],

  // ------------------------------------------------------------------
  // Fields: school, dates, degree, logo (optional), logoTile (see experience below)
  education: [
    {
      school: 'McGill University',
      dates: 'September 2022 – December 2026',
      degree: 'Bachelor of Computer Engineering, Minor in Applied Artificial Intelligence',
      logo: 'images/logos/mcgill_logo.png',
      logoTile: false,
    },
    {
      school: 'Hong Kong Polytechnic University',
      dates: 'January 2025 – May 2025',
      degree: 'Winter Exchange Semester, Department of Computing',
      logo: 'images/logos/polyu-white.png',
      logoTile: false,
    },
    {
      school: 'Vanier College',
      dates: 'September 2020 – May 2022',
      degree: 'DEC in Computer Science and Math',
      logo: 'images/logos/vanier-white.png',
      logoTile: false,
    },
  ],
  certifications: [
    { name: 'Google Cybersecurity Certificate', logo: 'images/logos/google.png', logoTile: false },
  ],

  // ------------------------------------------------------------------
  // Fields: org, team (optional), title, location (optional), dates,
  //         logo (optional), bullets (list), tech (optional list)
  //
  // logo:   the company's logo, shown next to its name.
  //         Put it in images/logos/, e.g.  logo: 'images/logos/aws.png',
  // logoTile: false = show the logo as it is (best for white logos on a
  //                   transparent background)
  //           true  = put the logo on a cream square (for coloured logos,
  //                   or logos with their own background)
  experience: [
    {
      org: 'Morgan Stanley',
      team: 'Cyber Data Risk & Resilience',
      title: 'Technology Analyst Intern',
      location: 'Montreal, Canada (Hybrid)',
      dates: 'May 2026 – August 2026',
      logo: 'images/logos/morgan_logo.jpg',
      logoTile: true,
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
      dates: 'June 2025 – September 2025',
      logo: 'images/logos/amazon-white-icon.png',
      logoTile: false,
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
      dates: 'September 2021 – May 2026',
      logo: 'images/logos/vanier-white.png',
      logoTile: false,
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
      dates: 'September 2023 – May 2024',
      logo: 'images/logos/tvm-cropped.png',
      logoTile: true,
      bullets: [
        'Participate in weekly administrative meetings to coordinate various events hosted by TVM.',
        'Conduct workshops focusing on Photoshop techniques, teaching team members graphic design skills.',
        'Create visually engaging graphics using Photoshop and Canva to promote social media posts.',
        'Design a distinctive logo for stickers and merchandise, to enhance brand recognition.',
      ],
    },
  ],

  // ------------------------------------------------------------------
  // The project categories (tabs at the top of the Projects page), in order.
  // Each project below says which one it belongs to with  category: 'featured'
  // (a project with an unknown category goes into an extra "Other" tab).
  projectCategories: [
    { id: 'featured',  label: 'Featured' },
    { id: 'cybersecurity', label: 'Cybersecurity' },
    { id: 'hardware',  label: 'Hardware' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'ai',        label: 'AI' },
    { id: 'backend',   label: 'Backend' },
    { id: 'games',     label: 'Games' },
  ],

  // Fields: title, category, tag (optional small line above the title), tech (list),
  //         bullets (list), images (list of file paths, can be empty),
  //         link (optional: { label: 'VIEW ON GITHUB', url: 'https://...' }
  //               or several buttons: [ { label: ..., url: ... }, { label: ..., url: ... } ])
  //
  // Images: put them in images/projects/<project-folder>/ and list them
  // below in the order you want, e.g. 'images/projects/os-shell/1.png'.
  projects: [

    // FEATURED
    {
      title: 'EMG-Based Ankle Torque Prediction',
      category: 'featured',
      tag: 'McGill Capstone last year project, REKLab // Supervised by Dr. Robert Kearney and Dr. Ehsan Sobhani Tehrani',
      tech: ['MATLAB App Designer', 'Simulink Real-Time', 'SpeedGoat', 'Python', 'TensorFlow'],
      bullets: [
        'Built a system on a 6-person team that predicts ankle force from leg muscle signals (EMG), a step toward smarter prosthetics and rehab tools.',
        "Redesigned the lab's MATLAB/Simulink data acquisition GUI for an ankle rig, recording 6 channels at 1 kHz and adding imposed movement experiments with safety checks.",
        'Tested the system with lab supervisors, fixed 6 software faults, then ran 2–3 hour sessions with 6 volunteers to collect training data.',
        "Data trained the team's ML model (R² = 0.968); wrote the operator guide so future lab members can run experiments independently.",
      ],
      images: ['images/projects/emg/emg1.jpg', 'images/projects/emg/emg2.jpg', 'images/projects/emg/emg4.png', 'images/projects/emg/emg6.png', 'images/projects/emg/emg7.png', 'images/projects/emg/emg8.png', 'images/projects/emg/emg9.png', 'images/projects/emg/emg3.png', 'images/projects/emg/emg10.png', 'images/projects/emg/emg11.png', 'images/projects/emg/emg12.png', 'images/projects/emg/emg13.png', 'images/projects/emg/emg14.png', 'images/projects/emg/emg15.png', 'images/projects/emg/emg16.png'],
      link: null,
    },
    {
      title: 'Terminal Chunk Partitioner',
      category: 'featured',
      tech: ['Python', 'Command-line', 'TCP/IP stack'],
      bullets: [
        'Developed a distributed P2P file-transfer system in a 2-person team that split files into 512-byte packets and shared them across a TCP/IP network spanning 4+ devices.',
        "Implemented TCP/IP networking using Python's socket, threading, os, and struct libraries.",
        'Developed file upload, packetization, download, and reconstruction algorithms with end-to-end file integrity.',
        'Built a command-line user interface for controlling file transfers and network operations across connected devices.',
      ],
      images: ['images/projects/tcp/tcp1.png', 'images/projects/tcp/tcp2.png', 'images/projects/tcp/tcp3.png', 'images/projects/tcp/tcp4.png'],
      link: { label: 'VIEW ON GITHUB', url: 'https://github.com/Vega32/Terminal_Chunk_Partitioner' },
    },
    {
      title: 'Custom Operating System Shell',
      category: 'featured',
      tech: ['C language', 'pthreads', 'Linux'],
      bullets: [
        'Developed a custom OS shell in a 2-person team with a command-line interpreter, batch execution, and variable storage.',
        'Implemented multi-process scheduling algorithms (SJF, Round Robin, Aging) and a multi-threaded scheduler using pthreads.',
        'Built a demand-paging virtual memory manager with LRU page replacement for dynamic memory management.',
      ],
      images: ['images/projects/os-shell/os1.jpg', 'images/projects/os-shell/os2.jpg', 'images/projects/os-shell/os3.jpg', 'images/projects/os-shell/os4.jpg'],
      link: null,
    },

    // CYBERSECURITY
    {
      title: 'Password Evaluator and generator',
      category: 'cybersecurity',
      tag: 'ConUHacks VII at Concordia',
      tech: ['Java', 'HTML', 'CSS', 'Photoshop'],
      bullets: [
        'Collaborated in a team of 4 on a website during ConUHacks VII at Concordia that evaluates passwords by comparing them to a database of 14 million commonly used passwords.',
        'Developed a password generator capable of creating secure passwords based on user-defined criteria.',
        'Developed a file splitter program to split the most used password file because it was too big.',
        'Designed custom logos and assets using Adobe Photoshop to establish brand identity.',
      ],
      images: ['images/projects/diamond/d1.png', 'images/projects/diamond/d2.png', 'images/projects/diamond/d3.png'],
      link: [
        { label: 'VIEW ON GITHUB', url: 'https://github.com/Coco-Jambo/DiamondSec' },
        { label: 'VISIT WEBSITE', url: 'https://kritgrover.github.io/conuhacks/' },
      ],
    },

    // FULL-STACK
    {
      title: 'Sport Center management application',
      category: 'fullstack',
      tag: 'Software Engineering',
      tech: ['Java', 'Spring Boot', 'Vue.js', 'PostgreSQL', 'Gradle'],
      bullets: [
        'Developed a full-stack website to run a sport center, with different pages for the owner, instructors and customers.',
        'Built a weekly class schedule where customers register for sessions and rate them, and instructors offer to teach them.',
        'Implemented login and sign-up with bcrypt-encrypted passwords, and owner tools to approve classes and manage rooms.',
        'Added paid credit bundles and unlimited monthly plans; classes cost credits per hour.',
        'Designed the frontend and backend using a model-view-controller architecture, with Spring Boot for the backend and Vue.js for the frontend.',
      ],
      images: ['images/projects/sport/sport1.png', 'images/projects/sport/sport2.png'],
      link: null,
    },
    {
      title: 'AssetPlus hotel asset management application',
      category: 'fullstack',
      tag: 'Model-Based Software Engineering',
      tech: ['Java', 'JavaFX', 'Umple', 'Gradle', 'Cucumber', 'CSS', 'Figma'],
      bullets: [
        "Developed in a team of 7 a desktop application that manages a hotel's assets, employees, guests and maintenance tickets.",
        'Supported different types of users (manager, employees and guests), each with their own role in the maintenance process.',
        'Built the controllers for asset types and maintenance ticket approval, and the ticket status page with filtering.',
        'Designed the JavaFX interface and styled most of its pages with CSS, including a dashboard with a live clock.',
        'Modelled the domain with Umple and validated the features with Cucumber acceptance tests.',
      ],
      images: [
        'images/projects/assetplus/assetplus1.jpg', 'images/projects/assetplus/assetplus2.jpg',
        'images/projects/assetplus/assetplus3.jpg', 'images/projects/assetplus/assetplus4.jpg',
        'images/projects/assetplus/assetplus5.jpg', 'images/projects/assetplus/assetplus6.jpg',
        'images/projects/assetplus/assetplus7.jpg', 'images/projects/assetplus/assetplus8.jpg',
        'images/projects/assetplus/assetplus9.jpg',
      ],
      link: null,
    },

    // AI
    {
      title: 'Swin Transformer image classifier',
      category: 'ai',
      tag: 'Machine Learning',
      tech: ['Python', 'PyTorch', 'Transfer learning'],
      bullets: [
        'Built a CNN and a ViT from scratch in a team of 4 (93.3% / 87.2% accuracy) on RIVAL10 (21K images, 10 classes).',
        "Fine-tuned a pretrained Swin-Base to 99.62% validation and 99.87% Kaggle accuracy, the team's best model.",
        'Benchmarked it against ConvNeXt-Small, Swin-Tiny and an ensemble that matched it at 2× the training time.',
        'Tuned AdamW with a 10× lower LR on pretrained layers, warm-up + cosine decay, label smoothing, stochastic depth.',
        'Trained on one 16 GB T4 GPU with mixed precision, best-epoch checkpointing and test-time augmentation.',
      ],
      images: ['images/projects/swin/swin1.jpg', 'images/projects/swin/swin2.jpg', 'images/projects/swin/swin3.jpg', 'images/projects/swin/swin4.jpg', 'images/projects/swin/swin5.jpg'],
      link: null,
    },
    {
      title: 'Robot arm path planning with RRT-Connect',
      tag: 'Robotics',
      category: 'ai',
      tech: ['Python', 'NumPy', 'SciPy'],
      bullets: [
        'Implemented an RRT-Connect planner that grows two trees, from the start and from the goal, to find a collision-free path for a robot arm through a maze of balloons.',
        'Used KD-trees to cut the nearest-neighbour search from linear to roughly logarithmic time.',
        'Solved the hardest environment in about 4 seconds on average (about 6,200 nodes), and the easy ones in under a second.',
      ],
      images: ['images/projects/rrt/rrt1.jpg', 'images/projects/rrt/rrt2.jpg', 'images/projects/rrt/rrt3.jpg'],
      link: null,
    },
    {
      title: 'Ataxx-playing AI agent',
      tag: 'Artificial intelligence algorithms',
      category: 'ai',
      tech: ['Python', 'Alpha-Beta search'],
      bullets: [
        'Built an agent that plays Ataxx, a two-player strategy game on a 7×7 board, picking each move in under 2 seconds.',
        'Implemented Alpha-Beta search with a depth limit, memoization of already-seen boards, and move ordering that tries captures, corners and edges first.',
        'Won 100% of test games against the random and greedy-corners agents.',
      ],
      images: ['images/projects/ataxx/ataxx1.jpg', 'images/projects/ataxx/ataxx2.jpg', 'images/projects/ataxx/ataxx3.jpg'],
      link: null,
    },
    // {
    //   title: 'Natural language processing AI project',
    //   category: 'ai',
    //   tag: 'MAIS Hackathon at McGill',
    //   tech: ['Python', 'Co:here', 'Flask'],
    //   bullets: [
    //     'Collaborated in a team of 3 to develop a Python-based short story generator for the MAIS Hackathon at McGill.',
    //     'Utilized advanced AI tools such as Co:here to generate engaging short stories based on user input.',
    //     'Integrated Flask for web application deployment, enhancing accessibility and user interaction.',
    //   ],
    //   images: ['images/projects/nlp/nlp1.jpg', 'images/projects/nlp/nlp2.jpg'],
    //   link: { label: 'VIEW ON GITHUB', url: 'https://github.com/Coco-Jambo/disco-time' },
    // },
    // {
    //   title: 'Face detection software',
    //   category: 'ai',
    //   tag: 'To keep artists anonymous easily',
    //   tech: ['Python', 'OpenCV'],
    //   bullets: [
    //     'Developed a Python-based face detection application utilizing the OpenCV library, that puts an image on the detected face.',
    //     'Implemented machine learning algorithms provided by OpenCV to detect faces accurately.',
    //     'Leveraged webcam input processing to create a seamless user experience.',
    //     'Designed the different faces to use in Photoshop.',
    //   ],
    //   images: [],
    //   link: { label: 'VIEW ON GITHUB', url: 'https://github.com/Coco-Jambo/FunkyCam' },
    // },
    // {
    //   title: 'Hackathon AI project',
    //   category: 'ai',
    //   tag: 'POLYAI Hackathon at Polytechnique de Montréal',
    //   tech: ['Python', 'Pandas', 'Sklearn'],
    //   bullets: [
    //     'In a team of 4, trained an AI model in Python to replace missing data in a table based on the data it is provided.',
    //     'Utilized Python and AI tools such as Pandas and Sklearn, and was ranked 5th of its category at the end of the event.',
    //   ],
    //   images: [],
    //   link: { label: 'VIEW ON GITHUB', url: 'https://github.com/Coco-Jambo/PolyML' },
    // },

    // HARDWARE
    {
      title: 'Smart alarm clock on STM32',
      category: 'hardware',
      tag: 'Microprocessors',
      tech: ['C', 'STM32', 'Wi-Fi', 'I²C', 'QSPI', 'DAC', 'UART'],
      bullets: [
        'Built a configurable alarm clock on an STM32 IoT board, set up from a UART terminal: city, alarm time, duration and snooze.',
        'Fetched the time and weather over Wi-Fi from a weather API, and read the room temperature and humidity from I²C sensors.',
        'Played a ringtone stored in QSPI flash through the DAC at 8 kHz, using a timer interrupt and a buffer to limit flash reads.',
        'Cut power use by 6% while waiting for the alarm by putting the processor to sleep (WFI instruction).',
      ],
      images: ['images/projects/stm32/stm-setup.jpg', 'images/projects/stm32/stm1.jpg', 'images/projects/stm32/stm2.jpg', 'images/projects/stm32/stm3.jpg'],
      link: null,
    },
    {
      title: '16-bit CPU design',
      category: 'hardware',
      tag: 'Computer Organization',
      tech: ['Logisim', 'Digital logic'],
      bullets: [
        'Designed a 16-bit CPU in Logisim, with an ALU supporting 8 operations (arithmetic, logic and shifts) and a register file of 8 registers.',
        'Built the datapath and a finite state machine that runs the five stages: fetch, decode, execute, memory and writeback.',
        'Added load / store instructions for memory access, and branching.',
      ],
      images: ['images/projects/cpu16/cpu1.jpg', 'images/projects/cpu16/cpu2.jpg', 'images/projects/cpu16/cpu3.jpg'],
      link: null,
    },
    {
      title: 'Pipelined RISC-V processor in VHDL',
      category: 'hardware',
      tag: 'Computer Architecture',
      tech: ['VHDL', 'RISC-V', 'ModelSim', 'Tcl'],
      bullets: [
        'Built a 5-stage pipelined 32-bit RISC-V processor (RV32I + mul) with hazard detection that stalls dependent instructions.',
        'Wrote the pipeline datapath and its pipeline registers, the register file and the immediate generator, and flushed the pipeline on taken branches.',
        'Designed a direct-mapped, write-back cache (32 blocks of 4 words) with a 7-state controller and a 16-case testbench.',
      ],
      images: ['images/projects/riscv/riscv-viz.jpg', 'images/projects/riscv/riscv1.jpg', 'images/projects/riscv/riscv2.jpg', 'images/projects/riscv/riscv3.jpg'],
      link: null,
    },
    // {
    //   title: 'Labyrinth game on the DE1-SoC FPGA board',
    //   category: 'hardware',
    //   tag: 'Computer Organization',
    //   tech: ['C', 'ARM assembly', 'DE1-SoC', 'VGA', 'PS/2'],
    //   bullets: [
    //     "Wrote drivers in ARM assembly (inside C) for the DE1-SoC board's switches, LEDs, 7-segment displays, push-buttons, VGA screen and PS/2 keyboard.",
    //     'Built a labyrinth game on top of them: choose a maze with the keyboard, then guide the player to the exit with the arrow keys.',
    //   ],
    //   images: ['images/projects/maze/maze1.jpg', 'images/projects/maze/maze2.jpg'],
    //   link: null,
    // },

    // GAMES
    {
      title: 'Snowboard2003',
      category: 'games',
      tag: 'Global Game Jam Concordia 2024',
      tech: ['Godot', 'Photoshop', 'FL Studio'],
      bullets: [
        'Designed and developed a 2D snowboarding game for Global Game Jam Concordia 2024.',
        'Implemented backend scripts, integrated auto-scroll gameplay, gravity physics, and level design.',
        'Created the game assets, composed soundtrack, and designed sound effects to support the overall game experience.',
      ],
      images: ['images/projects/snb/snb1.png', 'images/projects/snb/snb2.png', 'images/projects/snb/snb3.png', 'images/projects/snb/snb4.png'],
      link: null, // e.g. { label: 'PLAY ON ITCH.IO', url: 'https://....itch.io/snowboard2003' }
    },
    {
      title: 'Skateboard gravity simulator',
      category: 'games',
      tag: 'Integrative project in Computer Science and Math at Vanier College ',
      tech: ['Java', 'JavaFX', 'Photoshop', 'CSS'],
      bullets: [
        'Utilized Java and JavaFX in a team of 4 to create a skateboard gravity simulator.',
        'Created all the visual assets using Photoshop.',
        'Integrated all the assets in the project using CSS.',
        'Used Java and JavaFX to create the About window and contributed to many other parts of the back-end of the project.',
      ],
      images: ['images/projects/skate/skate1.png', 'images/projects/skate/skate 2.png', 'images/projects/skate/skate 3.png', 'images/projects/skate/skate 4.png'],
      link: { label: 'VIEW ON GITHUB', url: 'https://github.com/Coco-Jambo/TonyHawkSkateSimulator' },
    },

    // BACKEND
    {
      title: 'Spotify to YouTube playlist converter',
      category: 'backend',
      tag: '',
      tech: ['Python', 'Spotify API', 'YouTube Data API', 'OAuth 2.0', 'Tkinter'],
      bullets: [
        'Built a tool that copies a Spotify playlist to YouTube, logging into both accounts with OAuth 2.0.',
        'Matched each song by its ISRC code first, then by name and artist, and listed the songs it could not find.',
        "Saved the progress when YouTube's daily API quota ran out, so a long playlist resumes where it stopped.",
        'Added a small Tkinter desktop interface on top of the command-line version.',
      ],
      images: ['images/projects/converter/conv1.jpg', 'images/projects/converter/conv2.jpg'],
      link: null,
    },
    // {
    //   title: 'Phonebook manager in C',
    //   category: 'backend',
    //   tech: ['C', 'Make', 'Git', 'Linux'],
    //   bullets: [
    //     'Wrote a command-line phonebook in C that loads, searches, adds and saves records in a CSV file.',
    //     'Reworked it as a team into modular C compiled with Make, using Git with private and shared repositories.',
    //   ],
    //   images: ['images/projects/phonebook/pb1.jpg', 'images/projects/phonebook/pb2.jpg'],
    //   link: null,
    // },
  ],

  // ------------------------------------------------------------------
  skills: [
    { category: 'Programming Languages', items: ['Python', 'Java', 'C', 'Bash', 'SQL', 'Typescript', 'VHDL', 'ARM Assembly', 'JavaFX'] },
    { category: 'Cloud & DevOps', items: ['AWS (CDK/SDK, S3, Redshift, CloudWatch)', 'Docker', 'Jenkins', 'CI/CD', 'Linux/Unix', 'OIDC'] },
    { category: 'Backend & Web', items: ['FastAPI', 'Spring Boot', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'] },
    { category: 'Developer Tools & Security', items: ['Git', 'Github', 'Wireshark', 'SIEM tools', 'JIRA', 'Figma', 'Command-line'] },
    { category: 'Engineering & Simulation', items: ['Quartus Prime', 'Logisim', 'Simulink', 'MATLAB', 'STM32', 'FPGA', 'ROS2 Humble', 'Godot'] },
    { category: 'Languages', items: ['French (fluent)', 'English (fluent)', 'Arabic (fluent)'] },
  ],

  // ------------------------------------------------------------------
  // Same fields as experience (logos work the same way)
  volunteering: [
    {
      org: 'Morgan Stanley',
      title: 'Global Volunteering Month',
      dates: 'June 2026 – July 2026',
      logo: 'images/logos/morgan_logo.jpg',
      logoTile: true,
      bullets: [
        'Participated in 5 volunteering activities.',
        'Introduction to Python to elementary school students, Pedal For Kids, Maison Le Chainon, Camille-Lefebre Hospital, Welcome Hall Mission.',
      ],
    },
    {
      org: 'The Factory (McGill University)',
      title: 'Communications Manager',
      dates: 'September 2023 – April 2024',
      logo: 'images/logos/thefactory.jpg',
      logoTile: false,
      bullets: [
        'Make graphics and videos for social media posts and workshops in Photoshop and Canva.',
        'Post Instagram stories and posts regularly to update and inform people about The Factory.',
      ],
    },
    {
      org: 'EUS Yearbook Committee (McGill University)',
      title: 'Graphic Designer',
      dates: 'October 2022 – May 2023',
      logo: 'images/logos/yearbook-badge.png',
      logoTile: false,
      bullets: [
        'Design a new distinctive logo using Photoshop.',
        'Attended biweekly meetings to brainstorm ideas and plan the yearbook.',
        'Made and stylized yearbook pages such as transition pages, the ECSE department and more.',
      ],
    },
    {
      org: 'Vanier College',
      title: 'Vanier TV',
      dates: 'December 2021 – May 2022',
      logo: 'images/logos/vanier-white.png',
      logoTile: false,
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
    { title: 'Bem-Vindo!',                    file: 'music/Funky Jambo - Bem-Vindo!.mp3' },
    { title: 'Drifting Through the Galaxy',   file: 'music/Funky Jambo - Drifting Through the Galaxy.mp3' },
    { title: 'Encuentro Bossa',               file: 'music/Funky Jambo - Encuentro Bossa.mp3' },
    { title: 'Funky Clouds',                  file: 'music/Funky Jambo - Funky Clouds.mp3' },
    { title: 'gran turismo galattico',        file: 'music/Funky Jambo - gran turismo galattico.mp3' },
    { title: 'Loading...',                    file: 'music/Funky Jambo - Loading....mp3' },
    { title: 'PlanetFunk89',                  file: 'music/Funky Jambo - PlanetFunk89.mp3' },
    { title: 's a f a r . سفر . FM',          file: 'music/Funky Jambo - s a f a r . سفر . FM.mp3' },
    { title: 'Sky Atlas Zone',                file: 'music/Funky Jambo - Sky Atlas Zone.mp3' },
    { title: 'Step Forward (From Home)',      file: 'music/Funky Jambo - Step Forward (From Home).mp3' },
    { title: 'Step Forward (To Infinity)',    file: 'music/Funky Jambo - Step Forward (To Infinity).mp3' },
    { title: 'summer (instrumental)',         file: 'music/Funky Jambo - summer - instrumental.mp3' },
    { title: 'The Sky Blushes When It Sees You and Your Splendor Ripples Accross the Ocean',
      file: 'music/Funky Jambo - The Sky Blushes When It Sees You and Your Splendor Ripples Accross the Ocean.mp3' },
    { title: 'You are a Star! (Instrumental)',file: 'music/You are a Star! instrumental [MASTERED].mp3' },
    { title: 'Warm Sands',                    file: 'music/Funky Jambo - Warm Sands.mp3' },
    { title: 'Wii Beach e Praça',             file: 'music/Funky Jambo - Wii Beach e Praça.mp3' },
    { title: 'Have a Short Rest · Atlus Sound Team',      file: 'music/ATLUS Sound Team, ATLUS GAME MUSIC - Have a Short Rest.mp3' },
    { title: 'Life Goes On · Atlus Sound Team',           file: 'music/ATLUS Sound Team, ATLUS GAME MUSIC - Life Goes On.mp3' },
    { title: 'Phantom · Atlus Sound Team',                file: 'music/ATLUS Sound Team, ATLUS GAME MUSIC - Phantom.mp3' },
    { title: 'Tokyo Emergency · Atlus Sound Team',        file: 'music/ATLUS Sound Team, ATLUS GAME MUSIC - Tokyo Emergency.mp3' },
    { title: 'Royal Days · Atlus Sound Team',             file: 'music/アトラスサウンドチーム - Royal Days.mp3' },
    { title: 'Iwatodai Dorm -Reload- · Persona 3 Reload', file: 'music/Persona 3 Reload - Iwatodai Dorm -Reload- (with Lyrics).mp3' },
    { title: 'Underground Theme · Emapea',                file: 'music/Emapea - Underground Theme.mp3' },
    { title: 'Incognito · Incognito',                     file: 'music/Incognito - Incognito.mp3' },
    { title: 'Depois Do Natal · João Donato',             file: 'music/João Donato - Depois Do Natal.mp3' },
    { title: 'Jodel · João Donato',                       file: 'music/João Donato - Jodel.mp3' },
    { title: 'Naquela Base · João Donato',                file: 'music/João Donato - Naquela Base.mp3' },
    { title: 'Outra Vez · João Donato',                   file: 'music/João Donato - Outra Vez.mp3' },
    { title: 'Everything I Am (Instrumental) · Kanye West', file: 'music/Kanye West - Everything I Am [Official Instrumental].mp3' },
    { title: 'All Spice · MF DOOM',                       file: 'music/MF DOOM - All Spice.mp3' },
    { title: 'The Final View · Nujabes',                  file: 'music/Nujabes - The Final View.mp3' },
    { title: 'The Space Between Two World · Nujabes',     file: 'music/Nujabes - the space between two world.mp3' },
    { title: 'Tsurugi no Mai · Nujabes',                  file: 'music/Nujabes - tsurugi no mai.mp3' },
    { title: 'Heven -sweet sugar mix- · ReBRiLLiANCE',    file: 'music/ReBRiLLiANCE -07 Heven -sweet sugar mix-.mp3' },
    { title: 'Get Smart! · Shiro Sagisu',                 file: 'music/Shiro SAGISU - Get Smart!.mp3' },
    { title: 'Shady Charade · Shiro Sagisu',              file: 'music/Shiro SAGISU - shady charade.mp3' },
    { title: '收斂水 · Soft Lipa',                         file: 'music/Soft Lipa - 收斂水.mp3' },
    { title: '遇見 · Soft Lipa',                           file: 'music/Soft Lipa - 遇見.mp3' },
    { title: '關於小熊 · Soft Lipa',                       file: 'music/Soft Lipa - 關於小熊.mp3' },
    { title: '關鍵字 (Intro) · Soft Lipa',                 file: 'music/Soft Lipa - 關鍵字 (Intro).mp3' },
    { title: 'No Vacancy (Instrumental) · Westside Gunn', file: 'music/No Vacancy Instrumental  WestSide Gunn No Vacancy Instrumental -westside gunn instrumental.mp3' },
    { title: 'Margiela Split Toes (Instrumental) · Westside Gunn', file: 'music/WESTSIDE GUNN - MARGIELA SPLIT TOES INSTRUMENTAL (FT. MACH-HOMMY) (PROD. BY CAMOUFLAGE MONK).mp3' },
    { title: 'Big Al (Instrumental) · Westside Gunn', file: 'music/WESTSIDE GUNN x ROME STREETZ - BIG AL INSTRUMENTAL (PROD. BY DENNY LAFLARE).mp3' },
    { title: 'Letters to Jun(E) · Witness',               file: 'music/Witness - Letters to Jun(E).mp3' },
    { title: 'Poe Mans Dreams (Instrumental) · Kendrick Lamar',    file: 'music/Poe Mans Dreams Instrumental wDownload.mp3' },
  ],
};
