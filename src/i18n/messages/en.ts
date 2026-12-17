import type { Education, Role } from '../../data/types.ts'

/** Per-project copy, keyed by project id (src/data/projects.ts). */
export interface ProjectText {
  kind: string
  summary: string
  highlights: string[]
  /** Overrides the project's year when it needs words (e.g. "2022 — present"). */
  year?: string
}

/**
 * English copy. This object defines the shape every language must match
 * (`Messages` below); sr.ts and ru.ts are checked against it.
 */
export const en = {
  meta: {
    title: 'Miloš Milinkov — Software engineer & web developer',
    description:
      'Software engineer at Euronet Worldwide and independent web developer in Belgrade. Explore my financial systems work, client websites and personal apps.',
    ogImageAlt: 'Miloš Milinkov — Software engineer & web developer',
    jobTitle: 'Software engineer',
  },
  a11y: {
    skip: 'Skip to content',
    newTab: '(opens in a new tab)',
    toTop: 'Miloš Milinkov — back to top',
  },
  header: {
    menu: 'Menu',
    cta: 'Get in touch',
    languages: 'Language',
  },
  nav: {
    projects: 'Work',
    experience: 'Experience',
    skills: 'Skills',
    services: 'Services',
    about: 'About',
  },
  hero: {
    headline: 'Miloš Milinkov',
    roleLine: 'Software engineer & web developer',
    lead: 'Since 2022, I’ve built invoicing and reporting systems at Euronet Worldwide. I also design, build and maintain websites and web apps for businesses.',
    primary: 'See my work',
    secondary: 'Start a project',
    portraitAlt: 'Portrait of Miloš Milinkov',
  },
  services: {
    title: 'Web development for businesses',
    lede: 'You work directly with me, from deciding what the site needs to making changes after launch.',
    includesLabel: (title: string) => `${title} includes`,
    items: {
      websites: {
        title: 'Business websites',
        summary: 'A fast, mobile-first site that explains what you do and makes it easy for customers to get in touch.',
        includes: ['Custom design for your brand', 'Mobile-first layout', 'On-page SEO and sitemap', 'Contact and booking links'],
      },
      'web-apps': {
        title: 'Web apps and dashboards',
        summary: 'I build client portals and dashboards around the way your team works, with different permissions for each role.',
        includes: ['Responsive dashboards', 'Server and API', 'Database design', 'Logins and user roles'],
      },
      content: {
        title: 'Content you can edit',
        summary: 'Publish articles and update pages yourself through a simple admin editor with a live preview.',
        includes: ['Simple admin editor', 'Articles with images', 'Per-page SEO tags', 'Images optimised for speed'],
      },
      care: {
        title: 'Hosting, speed and care',
        summary: 'I connect your domain, handle the launch and keep the site up to date as your business changes.',
        includes: ['Hosting setup', 'Domain and SSL', 'Security headers', 'Updates and fixes'],
      },
    },
    ctaText: 'Tell me who the site is for and what they need to do. I’ll suggest a scope and give you a free quote.',
    ctaButton: 'Get a free quote',
  },
  projects: {
    title: 'Selected work',
    navigation: 'Project categories',
    archiveTitle: 'More on GitHub',
    highlightsLabel: 'Key features',
    enlarge: (title: string) => `Enlarge screenshot of ${title}`,
    actualSize: 'Actual size',
    close: 'Close preview',
    status: { live: 'Live', source: 'Source only', classified: 'Internal' },
    groups: {
      client: { title: 'Client websites', label: 'Clients' },
      apps: { title: 'Applications & systems', label: 'Apps' },
      concept: { title: 'Concept sites', label: 'Concepts' },
    },
    links: {
      visit: 'Visit live site',
      source: 'Source',
      viewSource: 'View source on GitHub',
      noteSource: 'No hosted demo',
      noteDesktop: 'Personal Windows app',
      noteClassified: 'Covered by a confidentiality agreement.',
    },
    screenshotAlt: (title: string) => `Screenshot of the ${title} website`,
    appScreenshotAlt: (title: string) => `Screenshot of the ${title} app`,
    items: {
      'advokat-vladic': {
        kind: 'Law office',
        summary: 'I built a live preview so the law office can check articles before publishing them. I also migrated 11 articles from the old site.',
        highlights: [
          'Each practice area and article has its own search metadata.',
          'A sitemap helps search engines find both types of pages.',
        ],
      },
      arizonalifts: {
        kind: 'Personal training',
        summary: 'I put the coach’s programmes and recent posts on one mobile-friendly page. She can share a single link with prospective clients.',
        highlights: [
          'The page shows recent Instagram and TikTok posts and has a custom preview when shared.',
          'I host and maintain the site on the coach’s own domain.',
        ],
      },
      'little-fern-coffee': {
        kind: 'Concept site · café',
        summary: 'Is the café open right now? The page checks Belgrade time and highlights today’s hours alongside a chalkboard menu.',
        highlights: [
          'Separate tabs for coffee, other drinks and pastries.',
          'An illustrated map and upcoming events help visitors plan a visit.',
        ],
      },
      'mabels-chair': {
        kind: 'Concept site · hair studio',
        summary: 'Visitors can compare prices, see the team’s work and try a booking form beside the opening hours.',
        highlights: [
          'A lit mirror frames the opening image. A live indicator shows whether the studio is open.',
          'The demo form sends no requests.',
        ],
      },
      'lovely-layers': {
        kind: 'Concept site · bakery',
        summary: 'Build a cake and watch the illustration, cut slice and price change with each choice.',
        highlights: [
          'The browser draws each combination of flavour, size, frosting and decorations.',
          'The demo order form sends no requests.',
        ],
      },
      'prime-mover': {
        kind: 'Personal project · 3D anatomy',
        summary: 'Which muscles work during a squat? I mapped 128 exercises to 86 muscles on an interactive body that trainers can share with clients.',
        highlights: [
          'Patterns distinguish muscle roles even when colours are hard to tell apart.',
          'Rotate the model or peel back layers to inspect deeper muscles.',
          'The app cites 71 studies and gives each exercise and muscle its own link in English and Serbian.',
        ],
      },
      framedoctor: {
        kind: 'Game performance',
        summary: 'I matched each frame’s render time to other activity on the PC, so players can investigate what happened when a game stuttered.',
        highlights: [
          'Detects settings such as a high-refresh monitor running at 60 Hz.',
          'Restores the previous settings when the game exits, even after a crash.',
        ],
      },
      keepitincheck: {
        kind: 'Resource monitor',
        summary: 'A side panel groups windows by app and explains which idle processes still use memory. You decide what to close.',
        highlights: [
          'Excludes the active app, system processes and security software.',
          'Tracks processor and memory use locally and produces a weekly report.',
        ],
      },
      disksweep: {
        kind: 'Disk clean-up',
        summary: 'I designed clean-up around recovery. Each file has a risk rating and a reason for inclusion, with a way to restore removed files.',
        highlights: [
          'System folders, code repositories and cloud-synced folders are excluded.',
          'Files go to the Recycle Bin or a restorable quarantine.',
        ],
      },
      projectanvil: {
        kind: 'Personal project · team workspace',
        summary: 'I designed the architecture for an offline-capable workspace that connects tasks, notes and decisions. AI agents implemented features under my review.',
        highlights: [
          'Live editing with separate permissions for viewers, editors and admins.',
          'Recurring reminders account for time zones. Backups are verified and support rollback.',
        ],
      },
      euronet: {
        kind: 'Euronet Worldwide',
        year: '2022 — present',
        summary: 'I built automated email reports for finance and accounting teams, keeping the reporting logic in the database.',
        highlights: [],
      },
      'silicon-lottery': {
        kind: 'E-commerce web app (BSc thesis)',
        summary: 'An online store for computer components, built as my final-year thesis.',
        highlights: ['Separate back end and front end, with a layered architecture.', 'Runs in containers for a one-command setup.'],
      },
    } satisfies Record<string, ProjectText> as Record<string, ProjectText>,
  },
  process: {
    title: 'How we’ll work together',
    steps: [
      { title: 'Brief', text: 'A short call or email about your goals, pages and deadline. You get a clear, free quote.' },
      { title: 'Design', text: 'A layout and look that fit your brand, reviewed with you before any code is written.' },
      { title: 'Build', text: 'Fast, accessible pages, tested on phones and desktops, with SEO set up from the start.' },
      { title: 'Launch and care', text: 'Hosting, domain and analytics set up. I stay on for updates, fixes and new features.' },
    ],
  },
  hosting: {
    title: 'Hosting in your own account',
    lede: 'I deploy the site to your Cloudflare account. You keep control of the domain, billing and access. The setup guide explains how to invite me without sharing your password.',
    guideButton: 'Download setup guide (PDF)',
    guideOther: 'Other languages',
  },
  about: {
    title: 'About me',
    bio: [
      'I’ve played games since childhood. When a game stutters, I want to know what else the computer was doing at that instant. That’s the question behind FrameDoctor.',
      'I’m also into fitness. With Prime Mover, a trainer can show a client which muscles an exercise works, right there on a phone.',
    ],
    factsLabel: 'Quick facts',
    basedIn: 'Based in',
    location: 'Belgrade, Serbia',
    languagesTitle: 'Languages',
    languages: ['Serbian — Native', 'English — Fluent'],
    interestsTitle: 'Interests',
    interests: ['Gaming', 'Fitness'],
  },
  skills: {
    title: 'Engineering skills',
    lede: 'I work with C#, .NET and SQL Server at Euronet. For client websites I use Vue and Vite. Select a tool to see where I’ve used it.',
    tablistLabel: 'Skill groups',
    groups: {
      backend: { label: 'Backend', blurb: 'I use C# and .NET for financial systems and Node.js with Express for independent web projects.' },
      frontend: {
        label: 'Frontend',
        blurb: 'I used TypeScript on the law office site and React with three.js for Prime Mover.',
      },
      data: {
        label: 'Data',
        blurb: 'I write stored procedures, tune queries and build SSIS pipelines for financial data.',
      },
      ai: {
        label: 'AI',
        blurb: 'On ProjectAnvil, I defined the architecture and coding standards, then reviewed the agents’ implementation.',
      },
      tools: {
        label: 'Tools',
        blurb: 'I use Playwright for browser checks and Cloudflare Workers to serve client sites.',
      },
    },
    tiers: { core: 'Core', proficient: 'Proficient', familiar: 'Familiar' },
    usedIn: (n: number) => `Used in ${n} project${n === 1 ? '' : 's'}`,
    readoutIn: 'Related projects',
    workflowText: 'I use Claude Code and OpenAI Codex for implementation, tests and documentation. My review process is public.',
    workflowLink: 'claude-workflow on GitHub',
  },
  experience: {
    title: 'Experience & education',
    roles: [
      {
        title: 'Software Application Developer',
        org: 'Euronet Worldwide',
        place: 'Belgrade',
        period: '2022 — present',
        points: [
          {
            label: 'Invoicing and payments',
            text: 'I build and maintain the system that generates invoices and tracks payments for finance and accounting teams.',
          },
          {
            label: 'DCC reporting',
            text: 'I automated report delivery by email and implemented the report calculations in stored procedures. I also tune and deploy those procedures.',
          },
          {
            label: 'Data integration',
            text: 'I design data pipelines that transform financial records as they move between internal and external systems.',
          },
        ],
      },
      {
        title: 'Freelance Web Developer',
        org: 'Independent',
        place: 'Belgrade',
        period: '2024 — present',
        points: [
          {
            text: 'Deliver websites for small businesses — a law office, a construction company and a fitness coach — owning requirements, implementation, SEO, deployment and maintenance.',
          },
        ],
      },
      {
        title: 'Programming Educator',
        org: 'Kliker IT Center for Children',
        place: 'Belgrade',
        period: '2021 — 2023',
        points: [
          {
            label: 'Courses',
            text: 'Designed and taught beginner programming and game-development courses for children of different ages.',
          },
          {
            label: 'Teaching & content',
            text: 'Adapted methods to each group’s level and kept course materials current with programming trends.',
          },
          { label: 'Mentorship', text: 'Trained and mentored new educators.' },
        ],
      },
    ] as Role[],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        school: 'Visoka škola elektrotehnike i računarstva',
        place: 'Belgrade',
        period: '2019 — 2023',
        points: [
          'Specialisation in object-oriented programming, with balanced back-end and front-end work.',
          'For my thesis I built Silicon Lottery, an online shop for computer components.',
        ],
      },
    ] as Education[],
  },
  contact: {
    title: 'Let’s talk',
    lede: 'Hiring an engineer? Tell me about the team and the role. For a website or app, send a short brief and your target launch date.',
    emailButton: 'Email me',
    copyButton: 'Copy email',
    copyAria: 'Copy email address',
    copied: 'Email address copied',
    copyFailed: (email: string) => `Copy failed — the address is ${email}`,
    mailSubject: 'Portfolio enquiry',
    labels: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub', location: 'Location' },
  },
  error: {
    code: 'Error 404',
    title: 'Page not found',
    message: 'The link may be out of date or the page may have moved.',
    back: 'Return to the portfolio',
  },
  footer: {
    built: 'I designed and built this site.',
    source: 'Source on GitHub',
    top: 'Back to top',
  },
}

export type Messages = typeof en
