/**
 * Salesforce Revamp — Editable Site Content & Configuration
 *
 * Update text, links, features, reviews, release notes, or creator details here.
 * No build step is required after editing this file.
 */
(function () {
  'use strict';

  const LOGO_URL =
    './images/aistudio/revamp_logo_clean_colors_shadows_1600_1141__1__7eb1ae72.png';

  const SITE_LINKS = {
    chromeWebStore:
      'https://chrome.google.com/webstore/detail/salesforce-revamp/llgcejoamphenmjaoiipcipcohjpmjof',
    chromeWebStoreReviews:
      'https://chromewebstore.google.com/detail/salesforce-revamp/llgcejoamphenmjaoiipcipcohjpmjof/reviews',
    officialWebsite: 'https://salesforcerevamp.github.io/',
    developerLinkedIn: 'https://www.linkedin.com/in/sudeerkamat/',
    developerTrailhead: 'https://trailblazer.me/id/sudeerkamat',
    developerYouTube: 'https://www.youtube.com/@sfdcsaga',
    developerBlog: 'https://sfdcsagas.blogspot.com/',
    contactEmail: 'salesforcerevamp@gmail.com',
    submitArticleMailto:
      'mailto:salesforcerevamp@gmail.com?subject=Submit%20Article%20for%20Salesforce%20Revamp',
  };

  const NOTO_ASSETS = {
    rocket: './images/noto/noto_3d_rocket_1798638291446.jpg',
    lightning: './images/noto/noto_3d_lightning_1798638291673.jpg',
    magnifier: './images/noto/noto_3d_magnifier_1798638291971.jpg',
    shield: './images/noto/noto_3d_shield_1798638291377.jpg',
    puzzle: './images/noto/noto_3d_puzzle_1798638293242.jpg',
    palette: './images/noto/noto_3d_palette_1798638293019.jpg',
  };

  const NOTO_FALLBACKS = {
    rocket: '🚀',
    lightning: '⚡',
    magnifier: '🔍',
    shield: '🛡️',
    puzzle: '🧩',
    palette: '🎨',
  };

  const NAV_ITEMS = [
    { id: 'features', label: 'Features' },
    { id: 'installation', label: 'Install' },
    { id: 'changelog', label: 'Changelog' },
    { id: 'articles', label: 'Articles' },
    { id: 'security', label: 'Security' },
    { id: 'about', label: 'About' },
  ];

  const VALID_PAGES = [
    'home',
    'features',
    'installation',
    'changelog',
    'articles',
    'security',
    'about',
  ];

  const PAGE_SEO = {
    home: {
      title: 'Salesforce Revamp — Free Chrome Extension for Admins & Devs',
      description:
        'Speed up Salesforce Lightning with inline API field names, Flow XML tools, smart cache refresh, and LWC inspection. Free, local-first, rated 5 by 6K users.',
    },
    features: {
      title: '24 Features — Salesforce Revamp Chrome Extension',
      description:
        'Browse all 24 features and 35 built-in tools across Admin, Developer, Session & Testing, and UI enhancements in Salesforce Revamp v1.4.9.',
    },
    installation: {
      title: 'Install Guide — Salesforce Revamp for Chrome, Brave & Kiwi',
      description:
        'Follow the quick 4-step setup checklist to install and pin Salesforce Revamp on Google Chrome, Brave, or Kiwi Browser for Android in under a minute.',
    },
    changelog: {
      title: 'Release Changelog (v1.4.9) — Salesforce Revamp Updates',
      description:
        'Track every Salesforce Revamp release, Salesforce API v68 upgrade, Cross-Org Flow XML deploy update, Cosmos SLDS 2 refresh, and bug fix.',
    },
    articles: {
      title: 'Articles, Guides & Demo Videos — Salesforce Revamp',
      description:
        'Watch walkthrough videos and read community reviews, LinkedIn guides, and blog posts highlighting Salesforce Revamp workflows.',
    },
    security: {
      title: 'Security & Privacy — Salesforce Revamp Local-First Design',
      description:
        'Review Salesforce Revamp security disclosures: 100% local browser execution, zero tracking, zero external data collection, and Chrome Web Store updates.',
    },
    about: {
      title: 'About Sudeer Kamat — Creator of Salesforce Revamp',
      description:
        'Meet Sudeer Kamat, Lead Consultant/Manager at ITC Infotech, 6x Salesforce certified developer, 7x Copado certified specialist, Canva certified, and creator of Salesforce Revamp & SFDC SAGA.',
    },
  };

  const CWS_DETAILS = {
    version: '1.4.9',
    updated: 'December 27, 2026',
    size: '389 KiB',
    language: 'English',
    category: 'Developer Tools',
    rating: '5',
    ratingCount: '30 ratings',
    storeUsers: '6K',
    publisher: 'Established Publisher · Non-trader',
    demoVideoUrl: 'https://www.youtube.com/watch?v=Ry9KbBTYUs4',
    demoVideoThumb: './images/cws/demo_thumb.jpg',
    feedbackNote:
      'Ratings and written reviews are the main input into what gets built next — if a feature is missing or something is broken, leaving a review or emailing salesforcerevamp@gmail.com is the fastest way to flag it.',
    trademarkNote:
      'Salesforce Revamp is an independent, third-party browser extension. It is not affiliated with, endorsed by, or sponsored by Salesforce.com, Inc. Salesforce, Lightning, Apex, and Flow Builder are trademarks of Salesforce.com, Inc.',
  };

  const CWS_PRIVACY_DECLARATIONS = [
    'Not sold to third parties, outside of approved Chrome Web Store use cases',
    'Not used or transferred for purposes unrelated to the extension’s core functionality',
    'Not used or transferred to determine creditworthiness or for lending purposes',
  ];

  const CWS_TOOLKIT_GROUPS = [
    {
      id: 'admin',
      label: 'Admin Shortcuts',
      tagline: 'Save dozens of repetitive clicks inside Salesforce Setup every day.',
      items: [
        {
          title: 'Bulk Permission Updates',
          detail: '"Check All" on Profiles and Permission Sets so access changes don’t take twenty clicks each.',
        },
        {
          title: 'Access Comparison',
          detail: 'Compare two profiles or permission sets side by side to audit object, field, and system access differences fast.',
        },
        {
          title: 'Smart Setup Navigation',
          detail: 'Jump straight to Profiles, Permission Sets, Roles, Groups, and Flows from a compact tab bar instead of the Setup tree.',
        },
        {
          title: 'Org & User Explorer',
          detail: 'Pull key org- and user-level details without hunting through multiple Setup pages.',
        },
        {
          title: 'User Summary Shortcut',
          detail: 'One-click button on any user’s profile straight to their User Summary.',
        },
        {
          title: 'Login As + Incognito',
          detail: 'One click into another user’s session using the platform’s Login As feature — now with an Incognito Login option.',
          badge: 'New in v1.4.9',
        },
        {
          title: 'Direct Field Setup Link',
          detail: 'Jump from any record straight to that field’s Setup configuration page.',
        },
      ],
    },
    {
      id: 'developer',
      label: 'Developer Tools',
      tagline: 'Faster inspection, debugging, and Flow XML workflows built directly into Lightning.',
      items: [
        {
          title: 'Smart Cache Refresh',
          detail: 'Clear cache and hard-reload in one click for faster dev and test cycles.',
        },
        {
          title: 'Web Console Shortcut',
          detail: 'Open browser-based development and debugging tools straight from Dev Tools.',
          badge: 'New in v1.4.9',
        },
        {
          title: 'Cross-Org Flow XML Deploy',
          detail: 'Copy or download Flow XML from a Dev org and deploy directly to Production with automatic test levels.',
          badge: 'New in v1.4.9',
        },
        {
          title: 'Apex Test Class Filter',
          detail: 'Filter the Developer Console’s test classes quickly by class name.',
        },
        {
          title: 'Inline API Field Names',
          detail: 'See API names directly on record pages and Flow Builder without opening Setup.',
        },
        {
          title: 'Copy Field API Name',
          detail: 'One click to copy any field’s API name to your clipboard.',
        },
        {
          title: 'One-Click Load All Fields',
          detail: 'Load every field at once inside Object Manager and Flow Builder.',
        },
        {
          title: 'Object Explorer',
          detail: 'See a field’s relationships and automation in one view instead of clicking through separate tabs.',
        },
        {
          title: 'Flow Metadata Download / Upload / Delete',
          detail: 'Pull a Flow’s metadata locally, edit it, push back as a new version, or delete an uploaded version.',
        },
        {
          title: 'Component Highlighter',
          detail: 'Outlines LWC and Aura components on the page so structure is visible at a glance.',
        },
        {
          title: 'Field Usage Calculator',
          detail: 'Flags fields nobody is using so org cleanup projects have a starting list.',
        },
        {
          title: 'Log Explorer',
          detail: 'Filter and view Apex execution logs in a cleaner, faster UI.',
        },
        {
          title: 'Metadata Explorer',
          detail: 'Browse metadata by category instead of raw Setup lists.',
        },
        {
          title: 'Screen Capture',
          detail: 'Grab and save the current screen for bug reports or documentation.',
        },
      ],
    },
    {
      id: 'session',
      label: 'Session & Testing',
      tagline: 'Built for QA engineers, demos, and safe multi-user troubleshooting.',
      items: [
        {
          title: 'Session ID Tools',
          detail: 'Grab the current session ID for reuse in an incognito test window or integration.',
        },
        {
          title: 'Auto-Fill (Tester Mode)',
          detail: 'Populate standard input fields automatically on create/edit pages for demos and QA. Lookup, picklist, multi-picklist, and address fields aren’t covered yet — toggle off to keep native behavior.',
        },
        {
          title: 'Field Type Identification',
          detail: 'See instantly whether a field is standard, custom, managed, or unmanaged.',
        },
      ],
    },
    {
      id: 'navigation',
      label: 'Navigation & Look',
      tagline: 'Cleaner, calmer, multi-org-friendly Salesforce workspace visuals.',
      items: [
        {
          title: 'Classic / Lightning Switch',
          detail: 'Jump between Classic UI and Lightning Experience in one click.',
        },
        {
          title: 'SLDS 2 (Cosmos) Theme',
          detail: 'Refresh the interface with the newer Winter ’26 design system, kept current with each release.',
        },
        {
          title: 'Flow Name Search + Auto-Scroll',
          detail: 'Find a Flow by name instead of scrolling the full list.',
        },
        {
          title: 'Header Quick-Access Icons',
          detail: 'Shortcut icons in the global header for common destinations.',
        },
        {
          title: 'Hide Sandbox Banner / Global Header',
          detail: 'Reclaim vertical screen space for denser Lightning layouts.',
        },
        {
          title: 'Header List Scroll Toggle',
          detail: 'Show or hide scrollbars in global header dropdown lists.',
        },
        {
          title: 'Modern Button Styling',
          detail: 'Converts Classic-style buttons to Lightning styling automatically.',
        },
        {
          title: 'Favicon & Header Logo Colors',
          detail: 'Color-code tabs per org so sandboxes and production are easy to tell apart.',
        },
        {
          title: 'Expand / Collapse All Sections',
          detail: 'One click on record pages with a lot of collapsible sections.',
        },
        {
          title: 'Password Reveal on Login',
          detail: 'Eye-icon toggle on the Salesforce login form.',
        },
        {
          title: 'Ad-Free Login Page',
          detail: 'Hides marketing ads on Salesforce login pages.',
        },
      ],
    },
  ];

  const CWS_REVIEWS = [
    {
      id: 'rev-davis',
      author: 'Davis Isabella',
      initials: 'DI',
      rating: 5,
      quote:
        'This extension is a productivity powerhouse! Features like Load All Fields, Apex test filtering, and the Session ID tool are lifesavers. Everything is intuitive and built with real admin and developer pain points in mind. Total game-changer.',
    },
    {
      id: 'rev-prince',
      author: 'Prince Kumar',
      initials: 'PK',
      rating: 5,
      quote:
        'This is called Extension Super loaded and Productivity power house packed with productivity, good one Sudeer Kamat. This is what is called engineering, making life easy.',
    },
    {
      id: 'rev-subhashini',
      author: 'Subhashini',
      initials: 'SU',
      rating: 5,
      quote:
        'This extension is very much useful for developers. I recommended this extension to my team as well, who can benefit from it. The display of API names, Security Scan, and Incognito mode are awesome features. Good work — appreciated.',
    },
    {
      id: 'rev-jake',
      author: 'Jake Donovan',
      initials: 'JD',
      rating: 5,
      quote:
        'Loving this tool. Only thing I would like is either be able to turn off Favicon settings, or allow org-specific colors. Right now it is overwriting my org-specific color settings in another extension.',
    },
    {
      id: 'rev-tommi',
      author: 'Tommi Contursi',
      initials: 'TC',
      rating: 5,
      quote: 'The best extension for true Salesforce enthusiasts.',
    },
    {
      id: 'rev-rakshitha',
      author: 'Rakshitha HC',
      initials: 'RH',
      rating: 5,
      quote: 'Must have extension for Salesforce testing.',
    },
    {
      id: 'rev-luis',
      author: 'Luis Martin Benitez',
      initials: 'LB',
      rating: 5,
      quote: 'It’s an amazing tool, I find it incredibly handy.',
    },
    {
      id: 'rev-amit',
      author: 'Amit Singh',
      initials: 'AS',
      rating: 5,
      quote: 'This is amazing!',
    },
  ];

  const ABOUT_CREATOR = {
    name: 'Sudeer Kamat',
    initials: 'SK',
    avatar:
      'https://media.licdn.com/dms/image/v2/D5603AQHt7n_ujfr-7g/profile-displayphoto-crop_800_800/B56Z874mZgHIAI-/0/1783416122403?e=1800489600&v=beta&t=kGsCDum3sKfSGwCbjtZh7mnOs9nl2CMyZvTK0moYiII',
    avatarFallback: './images/sudeer-kamat.png',
    sagaLogo: './images/sfdcsaga-logo.jpg',
    location: 'Bangalore, India',
    trailheadHighlight: '17x Ranger (1700+) · 60x Superbadge',
    githubUrl: 'https://github.com/SudeerKamat',
    certificationsUrl: 'https://www.linkedin.com/in/sudeerkamat/details/certifications/',
    headline: 'Lead Consultant/Manager @ ITC Infotech · Founder/Author @ Salesforce Saga',
    summary:
      'Over the past 11 years, I helped build 30+ Salesforce orgs and 9 .NET web apps for clients. I started as a .NET Developer and taught myself Salesforce — perfecting programmatic solutions and sharing practical advice along the way.',
    highlights: [
      { value: '11+ yrs', label: 'Experience · 30+ SF Orgs', accent: 'primary' },
      { value: '21K+', label: 'Online Audience', accent: 'cyan' },
      { value: '6x', label: 'Salesforce Certified', accent: 'violet' },
      { value: '7x', label: 'Copado Credentials', accent: 'emerald' },
    ],
    portfolioPoints: [
      'Lead Consultant/Manager @ ITC Infotech',
      '8 years in Salesforce Development & 1 year in .NET Development',
      'Helped build 30+ Salesforce orgs & 9 .NET web apps',
      'Programmatic product development, customization & enhancements',
      'Online audience of 21K+ followers across Salesforce channels',
      'Founder/Author @ Salesforce Saga · YouTube Creator · Trailblazer Mentor',
    ],
    personalProjects: [
      {
        id: 'salesforce-revamp',
        name: 'Salesforce Revamp',
        category: 'Chrome Extension',
        description:
          'Free, local-first Chrome extension with 35 tools for admins and devs — inline API names, Flow XML deploy, smart cache refresh, and SLDS 2 support.',
        url: 'https://chrome.google.com/webstore/detail/salesforce-revamp/llgcejoamphenmjaoiipcipcohjpmjof',
        accent: 'blue',
        cta: 'Chrome Store',
      },
      {
        id: 'sfdc-saga',
        name: 'SFDC SAGA',
        category: 'Blog & Community',
        description:
          'Tutorials, architecture notes, Apex & LWC walkthroughs, and real-world tips for Salesforce professionals.',
        url: 'https://salesforce-saga.blogspot.com',
        accent: 'orange',
        cta: 'Visit Blog',
      },
      {
        id: 'sf-decoded',
        name: 'SF Decoded',
        category: 'Learning Hub',
        description:
          'Clear, structured Salesforce developer concepts and guides designed to make complex platform topics approachable.',
        url: 'https://sfdecoded.github.io/index.html',
        accent: 'cyan',
        cta: 'Open Site',
      },
      {
        id: 'apexforce',
        name: 'ApexForce',
        category: 'Developer Tool',
        description:
          'Focused companion web app built to streamline everyday Apex development and Salesforce engineering workflows.',
        url: 'https://apexforce.netlify.app/',
        accent: 'violet',
        cta: 'Launch App',
      },
      {
        id: 'query-ninja',
        name: 'Query Ninja',
        category: 'SOQL Utility',
        description:
          'Interactive utility to help write, explore, and work faster with Salesforce queries.',
        url: 'https://queryninja.netlify.app/',
        accent: 'emerald',
        cta: 'Launch App',
      },
      {
        id: 'css-studio',
        name: 'CSS Studio',
        category: 'Design & UI Tool',
        description:
          'Hands-on browser studio for experimenting with and crafting clean CSS styles and visual layouts.',
        url: 'https://csstudio.netlify.app/',
        accent: 'pink',
        cta: 'Launch App',
      },
    ],
    certificationGroups: [
      {
        id: 'salesforce',
        company: 'Salesforce',
        title: 'Salesforce Certifications',
        subtitle: '6 certified credentials · 17x Ranger (1700+) · 60x Superbadge',
        logoKey: 'salesforce',
        tone: 'blue',
        items: [
          'Salesforce Certified Integration Architect',
          'Salesforce Certified Associate',
          'Salesforce Certified Platform App Builder',
          'Salesforce Certified JavaScript Developer I',
          'Salesforce Certified Platform Developer II',
          'Salesforce Certified Platform Developer I',
        ],
      },
      {
        id: 'copado',
        company: 'Copado',
        title: 'Copado Credentials',
        subtitle: 'DevOps, testing, AI & data lifecycle',
        logoKey: 'copado',
        tone: 'emerald',
        items: [
          'Fundamental I SFP',
          'Fundamental I MP (Copado Fundamentals I)',
          'Fundamental II MP (Copado Fundamentals II)',
          'Copado Robotic Testing',
          'Copado AI',
          'Copado Data 360',
          'Copado Agentia Advanced',
        ],
      },
      {
        id: 'anthropic',
        company: 'Anthropic',
        title: 'Anthropic',
        subtitle: 'AI engineering & Claude fundamentals',
        logoKey: 'anthropic',
        tone: 'orange',
        items: [
          'Introduction to agent skills',
          'Claude 101',
        ],
      },
      {
        id: 'canva',
        company: 'Canva',
        title: 'Canva Certified',
        subtitle: 'Visual communication & graphic design',
        logoKey: 'canva',
        tone: 'violet',
        items: [
          "Meet Canva's Visual Suite",
          'Canva Essentials',
          'Graphic Design Essentials',
        ],
      },
      {
        id: 'accredited',
        company: 'Salesforce Partners',
        title: 'Salesforce Partners',
        subtitle: 'Accredited Professional credential',
        logoKey: 'salesforce',
        tone: 'cyan',
        items: [
          'Financial Services Cloud Accredited Professional',
        ],
      },
      {
        id: 'gearset',
        company: 'Gearset',
        title: 'Gearset',
        subtitle: 'Salesforce DevOps & release management',
        logoKey: 'gearset',
        tone: 'blue',
        items: [
          'Gearset Fundamentals Certificate',
          'Salesforce DevOps Fundamentals Certificate',
        ],
      },
      {
        id: 'simplilearn',
        company: 'Simplilearn',
        title: 'Simplilearn',
        subtitle: 'Salesforce administration & app building',
        logoKey: 'simplilearn',
        tone: 'cyan',
        items: [
          'Salesforce Administration',
          'Salesforce Platform App Builder',
        ],
      },
      {
        id: 'apexhours',
        company: 'Apex Hours',
        title: 'Apex Hours',
        subtitle: 'Salesforce community certification',
        logoKey: 'apexhours',
        tone: 'orange',
        items: [
          'Salesforce Admin Certification',
        ],
      },
      {
        id: 'cisco',
        company: 'Cisco',
        title: 'Cisco',
        subtitle: 'Networking & cybersecurity fundamentals',
        logoKey: 'cisco',
        tone: 'cyan',
        items: [
          'Introduction to Cybersecurity',
        ],
      },
      {
        id: 'goi',
        company: 'Government of India',
        title: 'Government of India',
        subtitle: 'National cybersecurity awareness credential',
        logoKey: 'goi',
        tone: 'emerald',
        items: [
          'Cyber Security',
        ],
      },
      {
        id: 'udemy',
        company: 'Udemy',
        title: 'Udemy Courses & Certifications',
        subtitle: 'Salesforce, LWC, Chrome extensions & front-end engineering',
        logoKey: 'udemy',
        tone: 'violet',
        fullWidth: true,
        items: [
          'Build 7 Real-Time Salesforce(LWC) Projects',
          '50 Projects In 50 Days - HTML, CSS & JavaScript',
          'Salesforce Admin Masterclass: Salesforce Admin For Beginners',
          'Chrome Extensions Basics',
          'Salesforce Flow Builder Masterclass : Lightning Flow Builder',
          'JavaScript Complete Beginners Course For Web Development',
          'HTML, CSS, & JavaScript - Certification Course for Beginners',
          'Salesforce Certified Developer (beginner to expert level)',
          'Salesforce Certified JavaScript Developer',
          'Google Chrome Extension Development From Beginning',
          'Salesforce Experience (aka Community) Cloud Complete Guide',
          'CSS & JavaScript - Certification Course for Beginners',
          'CSS Basics To Advanced for front end development',
          'Salesforce New User Training: Admin & Development',
        ],
      },
    ],
    salesforceCerts: [
      'Salesforce Certified Associate',
      'Salesforce Certified Platform App Builder',
      'Salesforce Certified Platform Developer I',
      'Salesforce Certified Platform Developer II',
      'Salesforce Certified JavaScript Developer I',
      'Salesforce Certified Integration Architect',
    ],
    ecosystemCerts: [
      'Fundamental I SFP',
      'Fundamental I MP',
      'Fundamental II MP',
      'Copado Robotic Testing',
      'Copado AI',
      'Copado Data 360',
      'Copado Agentia Advanced',
      'Financial Services Cloud (FSC)',
      'Canva Essentials',
      'Graphics Design Essentials',
    ],
    focusAreas: [
      'Apex Programming',
      'Lightning Web Components (LWC)',
      'SOQL & Data Modeling',
      'Flow Automation & XML',
      'System Integrations',
      'Copado Release Management',
      '.NET Web Apps',
    ],
    channels: [
      { id: 'blog', label: 'Blog', detail: 'salesforce-saga.blogspot.com', url: 'https://salesforce-saga.blogspot.com', badge: 'BG' },
      { id: 'youtube', label: 'YouTube', detail: '@sfdcsaga', url: 'https://youtube.com/@sfdcsaga', badge: 'YT' },
      { id: 'linkedin', label: 'LinkedIn', detail: '@sudeerkamat', url: 'https://www.linkedin.com/in/sudeerkamat/', badge: 'in' },
      { id: 'twitter', label: 'Twitter', detail: '@sudeerkamat', url: 'https://twitter.com/sudeerkamat', badge: 'X' },
      { id: 'instagram', label: 'Instagram', detail: '@sudeerkamat', url: 'https://www.instagram.com/sudeerkamat', badge: 'IG' },
      { id: 'trailhead', label: 'Trailhead', detail: 'trailblazer.me/id/sudeerkamat', url: 'https://trailblazer.me/id/sudeerkamat', badge: 'TH' },
      { id: 'github', label: 'GitHub', detail: 'SudeerKamat', url: 'https://github.com/SudeerKamat', badge: 'GH' },
    ],
  };

  const TRUST_STATS = [
    { value: '5', label: 'Rating', detail: '30 Chrome Web Store reviews' },
    { value: '6K', label: 'Active Users', detail: 'Admins, devs & QA teams' },
    { value: '389 KiB', label: 'Extension Size', detail: 'Lightweight · Instant load' },
    { value: 'v1.4.9', label: 'API v68 Ready', detail: 'Updated Dec 27, 2026' },
  ];

  const KEY_FEATURES_PREVIEW = [
    {
      id: 'smart-cache-refresh',
      title: 'Smart Cache Refresh',
      description:
        'Instantly clear cache and reload Salesforce pages to see metadata changes immediately.',
      meta: 'Productivity · One click',
      iconKey: 'rocket',
      tone: 'primary',
      image: './images/features/ClearCache.png',
    },
    {
      id: 'api-field-names',
      title: 'API Field Names Inline',
      description:
        'View and copy API field names directly across Lightning record pages and Flow Builder.',
      meta: 'Developer · Inline overlay',
      iconKey: 'magnifier',
      tone: 'secondary',
      image: './images/features/FieldApiName.png',
    },
    {
      id: 'component-highlighter',
      title: 'Component Highlighter',
      description:
        'Highlight Lightning Web Components (LWC) and Aura components on any page for fast analysis.',
      meta: 'Inspection · LWC & Aura',
      iconKey: 'lightning',
      tone: 'tertiary',
      image: './images/features/ComponentHighlighter.png',
    },
    {
      id: 'cosmos-ui',
      title: 'Cosmos Theme & UI Cleanup',
      description:
        'Remove sandbox banners, ads, and scroll clutter while supporting Winter ’26 SLDS 2 styling.',
      meta: 'Interface · Multi-org',
      iconKey: 'palette',
      tone: 'coral',
      image: './images/features/CosmosTheme.png',
    },
  ];

  const ALL_FEATURES = [
    // Admin Tools
    {
      id: 'flow-search',
      title: 'Flow Search',
      description:
        'Quickly locate and open flows with Flow Name Search and auto-scroll support for complex layouts.',
      category: 'Admin Tools',
      iconKey: 'magnifier',
      tone: 'primary',
      image: './images/features/FlowSearch.png',
      keywords: ['automation', 'search', 'flows'],
    },
    {
      id: 'setup-tabs',
      title: 'Setup Tabs',
      description:
        'Access Profiles, Permission Sets, Roles, Groups, Flows, and more — all from one modern menu.',
      category: 'Admin Tools',
      iconKey: 'puzzle',
      tone: 'secondary',
      image: './images/features/SetupTab.png',
      keywords: ['profiles', 'permission sets', 'roles'],
    },
    {
      id: 'switch-classic',
      title: 'Switch to Classic in One Click',
      description: 'Instantly toggle between Lightning Experience and Classic UI with a single click.',
      category: 'Admin Tools',
      iconKey: 'lightning',
      tone: 'tertiary',
      image: './images/features/ClassictoLightning.png',
      keywords: ['classic', 'lightning', 'toggle'],
    },
    {
      id: 'login-as-user',
      title: 'Login as Another User',
      description:
        'Quickly impersonate users for troubleshooting, testing, or support workflows — now with Incognito Login.',
      category: 'Admin Tools',
      iconKey: 'shield',
      tone: 'coral',
      image: './images/features/LoginAs.png',
      keywords: ['impersonate', 'incognito', 'support'],
    },
    {
      id: 'org-user-explorer',
      title: 'Org and User Explorer',
      description:
        'View critical organization and user information at a glance directly inside your browser.',
      category: 'Admin Tools',
      iconKey: 'magnifier',
      tone: 'primary',
      image: './images/features/OrgInsights.png',
      keywords: ['org id', 'user details', 'limits'],
    },
    {
      id: 'user-profile-power-button',
      title: 'User Profile Power Button',
      description: 'Open and analyze user profiles in one click from any Salesforce page.',
      category: 'Admin Tools',
      iconKey: 'rocket',
      tone: 'secondary',
      image: './images/features/UserNavigation.png',
      keywords: ['profile', 'shortcut', 'permissions'],
    },

    // Developer Tools
    {
      id: 'api-field-names-inline',
      title: 'API Field Names Inline',
      description: 'View and copy API field names directly from record layouts or Flow Builder.',
      category: 'Developer Tools',
      iconKey: 'magnifier',
      tone: 'primary',
      image: './images/features/FieldApiName.png',
      keywords: ['api name', 'record page', 'flow builder'],
    },
    {
      id: 'session-sharing',
      title: 'Session Sharing Made Easy',
      description:
        'Extract and reuse Salesforce session IDs securely for development or integrations.',
      category: 'Developer Tools',
      iconKey: 'shield',
      tone: 'secondary',
      image: './images/features/CopySessionURL.png',
      keywords: ['session id', 'oauth', 'workbench'],
    },
    {
      id: 'component-highlighter-dev',
      title: 'Component Highlighter',
      description: 'Highlight Aura and LWC components directly on Salesforce pages.',
      category: 'Developer Tools',
      iconKey: 'lightning',
      tone: 'tertiary',
      image: './images/features/ComponentHighlighter.png',
      keywords: ['lwc', 'aura', 'debug', 'dom'],
    },
    {
      id: 'metadata-explorer',
      title: 'Metadata Explorer',
      description:
        'Search and navigate metadata items through an intuitive categorized explorer with pagination.',
      category: 'Developer Tools',
      iconKey: 'puzzle',
      tone: 'coral',
      image: './images/features/MetadataExplorer.png',
      keywords: ['xml', 'apex', 'flows', 'pagination'],
    },
    {
      id: 'log-explorer',
      title: 'Log Explorer',
      description:
        'View and filter Apex debug logs with enhanced performance, readability, and one-click trace flags.',
      category: 'Developer Tools',
      iconKey: 'rocket',
      tone: 'primary',
      image: './images/features/LogExplorer.png',
      keywords: ['apex', 'debug logs', 'trace flag'],
    },

    // UI Enhancements
    {
      id: 'cleaner-workspace',
      title: 'Cleaner Workspace',
      description: 'Hide sandbox banners, ads, and clutter for a focused Salesforce workspace.',
      category: 'UI Enhancements',
      iconKey: 'palette',
      tone: 'secondary',
      image: './images/features/HideAppDevBar.png',
      keywords: ['sandbox', 'banner', 'minimal'],
    },
    {
      id: 'slds-2-theme',
      title: 'SLDS 2 Theme Support',
      description:
        'Enjoy a modern look powered by the latest Salesforce Lightning Design System and Cosmos Winter ’26.',
      category: 'UI Enhancements',
      iconKey: 'palette',
      tone: 'primary',
      image: './images/features/CosmosTheme.png',
      keywords: ['cosmos', 'winter 26', 'theme'],
    },
    {
      id: 'unlock-global-header',
      title: 'Unlock Global Header',
      description:
        'Remove Salesforce’s sticky global header for a cleaner, roomier top navigation experience.',
      category: 'UI Enhancements',
      iconKey: 'lightning',
      tone: 'tertiary',
      image: './images/features/UnlockHeader.png',
      keywords: ['sticky header', 'layout', 'space'],
    },
    {
      id: 'global-header-shortcuts',
      title: 'Global Header Shortcuts',
      description:
        'Add productivity shortcuts and show or hide icons inside the Salesforce global header.',
      category: 'UI Enhancements',
      iconKey: 'puzzle',
      tone: 'coral',
      image: './images/features/QuickLaunchTool.png',
      keywords: ['toolbar', 'shortcuts', 'customize'],
    },
    {
      id: 'favicon-color',
      title: 'Favicon Color Customization',
      description:
        'Assign unique favicon colors for each org — ideal for distinguishing production and sandboxes.',
      category: 'UI Enhancements',
      iconKey: 'palette',
      tone: 'primary',
      image: './images/features/ChangeFavicon.png',
      keywords: ['tab icon', 'multi-org', 'sandbox'],
    },
    {
      id: 'logo-color',
      title: 'Logo Color Customization',
      description: 'Recolor Salesforce’s global header logo to match your org brand or environment.',
      category: 'UI Enhancements',
      iconKey: 'palette',
      tone: 'secondary',
      image: './images/features/ChangeLogo.png',
      keywords: ['branding', 'header logo', 'color'],
    },
    {
      id: 'ad-free-login',
      title: 'Ad-Free Login Pages',
      description: 'Automatically removes distracting marketing banners from Salesforce login pages.',
      category: 'UI Enhancements',
      iconKey: 'shield',
      tone: 'tertiary',
      image: './images/features/RemoveLoginAd.png',
      keywords: ['login', 'clean', 'focus'],
    },
    {
      id: 'show-hide-password',
      title: 'Show / Hide Password',
      description:
        'Adds a clean eye icon to the login page so you can toggle password visibility with one click.',
      category: 'UI Enhancements',
      iconKey: 'magnifier',
      tone: 'coral',
      image: './images/features/ShowPassword.png',
      keywords: ['eye icon', 'password', 'reveal'],
    },
    {
      id: 'hide-header-scroll',
      title: 'Hide Header List Scroll',
      description:
        'Removes horizontal scrollbars in the setup header list for stable, distraction-free navigation.',
      category: 'UI Enhancements',
      iconKey: 'lightning',
      tone: 'primary',
      image: './images/features/HeaderListScroll.png',
      keywords: ['scrollbar', 'setup header', 'cleanup'],
    },

    // Productivity & Insights
    {
      id: 'smart-cache-refresh-prod',
      title: 'Smart Cache Refresh',
      description:
        'Clear cache and hard-reload Salesforce instantly when UI or metadata changes occur.',
      category: 'Productivity & Insights',
      iconKey: 'rocket',
      tone: 'primary',
      image: './images/features/ClearCache.png',
      keywords: ['reload', 'cache', 'lightning'],
    },
    {
      id: 'field-usage-calculator',
      title: 'Field Usage Calculator',
      description:
        'Identify under-utilized fields with paginated audits to optimize org performance and data design.',
      category: 'Productivity & Insights',
      iconKey: 'magnifier',
      tone: 'secondary',
      image: './images/features/FieldUsage.png',
      keywords: ['audit', 'fields', 'data hygiene'],
    },
    {
      id: 'smart-object-explorer',
      title: 'Smart Object Explorer',
      description:
        'View fields, relationships, and automation across Salesforce objects in one unified view.',
      category: 'Productivity & Insights',
      iconKey: 'puzzle',
      tone: 'tertiary',
      image: './images/features/ObjectExplorer.png',
      keywords: ['sobject', 'relationships', 'automation'],
    },
    {
      id: 'screen-capture-docs',
      title: 'Screen Capture for Documentation',
      description:
        'Take annotated screenshots right inside your org for fast documentation and bug reporting.',
      category: 'Productivity & Insights',
      iconKey: 'palette',
      tone: 'coral',
      image: './images/features/Screenshot.png',
      keywords: ['screenshot', 'documentation', 'bug report'],
    },
  ];

  const FEATURE_CATEGORIES = [
    'All',
    'Admin Tools',
    'Developer Tools',
    'UI Enhancements',
    'Productivity & Insights',
  ];

  const CATEGORY_THEMES = {
    'Admin Tools': {
      accentBar: 'linear-gradient(90deg, #00a1e0 0%, #04e1cb 100%)',
      surface:
        'radial-gradient(circle at 88% 14%, rgba(0, 161, 224, 0.22), transparent 50%), radial-gradient(circle at 12% 88%, rgba(4, 225, 203, 0.16), transparent 46%), linear-gradient(155deg, #ffffff 0%, #edf8ff 100%)',
      chipBg: '#d8f1ff',
      chipText: '#034a78',
    },
    'Developer Tools': {
      accentBar: 'linear-gradient(90deg, #1b96ff 0%, #7c5cff 100%)',
      surface:
        'radial-gradient(circle at 88% 16%, rgba(124, 92, 255, 0.20), transparent 50%), radial-gradient(circle at 14% 86%, rgba(27, 150, 255, 0.15), transparent 46%), linear-gradient(155deg, #ffffff 0%, #f3efff 100%)',
      chipBg: '#e9e1ff',
      chipText: '#3a1b8f',
    },
    'UI Enhancements': {
      accentBar: 'linear-gradient(90deg, #7c5cff 0%, #ec4899 100%)',
      surface:
        'radial-gradient(circle at 88% 16%, rgba(236, 72, 153, 0.18), transparent 50%), radial-gradient(circle at 12% 88%, rgba(124, 92, 255, 0.16), transparent 46%), linear-gradient(155deg, #ffffff 0%, #fdf2ff 100%)',
      chipBg: '#fce0f3',
      chipText: '#7a1954',
    },
    'Productivity & Insights': {
      accentBar: 'linear-gradient(90deg, #10b981 0%, #00a1e0 100%)',
      surface:
        'radial-gradient(circle at 86% 16%, rgba(16, 185, 129, 0.20), transparent 50%), radial-gradient(circle at 12% 86%, rgba(56, 189, 248, 0.16), transparent 46%), linear-gradient(155deg, #ffffff 0%, #ebfbf5 100%)',
      chipBg: '#d3f7e7',
      chipText: '#094f35',
    },
  };

  const INSTALL_STEPS_FULL = [
    {
      step: '01',
      title: 'Install the Extension',
      description:
        'Open the Salesforce Revamp Chrome Web Store page and click "Add to Chrome". The extension installs in seconds with no extra setup.',
      iconKey: 'puzzle',
      tone: 'primary',
    },
    {
      step: '02',
      title: 'Pin to Toolbar',
      description:
        'Click the puzzle icon in your browser toolbar, locate Salesforce Revamp, and pin it so your shortcuts stay one click away.',
      iconKey: 'lightning',
      tone: 'tertiary',
    },
    {
      step: '03',
      title: 'Launch Salesforce',
      description:
        'Navigate to your Salesforce org. The Revamp icon lights up automatically when active — click it to open your control panel.',
      iconKey: 'rocket',
      tone: 'secondary',
    },
    {
      step: '04',
      title: 'Enjoy Smart Features',
      description:
        'Toggle inline API names, highlight components, refresh cache cleanly, inspect Flow metadata, and declutter your workspace.',
      iconKey: 'palette',
      tone: 'coral',
    },
  ];

  const MINIMUM_REQUIREMENTS = [
    'Google Chrome v100 or higher',
    'Brave Browser or Kiwi Browser (for Android)',
    'Salesforce Lightning or Classic org access',
    'Runs locally inside your active browser session',
  ];

  const CHANGELOG_RELEASES = [
    {
      version: 'v1.4.9',
      date: '27 Dec 2026',
      highlight: 'Latest',
      items: [
        { tag: 'New', label: 'New', text: 'Added Web Console to Dev Tools for easier browser-based development and debugging.' },
        { tag: 'New', label: 'New', text: 'Added an Incognito Login option under Login As.' },
        { tag: 'New', label: 'New', text: 'Added support for copying or downloading Flow XML from a Development org and deploying it directly to a Production org.' },
        { tag: 'Fixed', label: 'Fixed', text: 'Improved Flow search bar visibility and functionality on the Salesforce Flows screen.' },
        { tag: 'Fixed', label: 'Fixed', text: 'Improved Flow XML deployment handling — unchanged Flows now succeed cleanly without expecting a new version.' },
        { tag: 'Fixed', label: 'Fixed', text: 'Improved Flow version verification to detect newly created versions when metadata changes are deployed.' },
        { tag: 'Update', label: 'Update', text: 'Added automatic test-level selection for Flow deployments: NoTestRun for sandboxes and RunLocalTests for production orgs.' },
        { tag: 'Fixed', label: 'Minor Bug Fixes', text: 'General performance, stability, and UI refinements across the extension.' },
      ],
    },
    {
      version: 'v1.4.8',
      date: '25 Dec 2026',
      items: [
        { tag: 'Update', label: 'Update', text: 'Updated to support Salesforce API Version 68.' },
        { tag: 'Update', label: 'Update', text: 'Salesforce Cosmos Theme upgraded to Winter ’26 v3.9 for seamless compatibility with the latest UI changes.' },
        { tag: 'Fixed', label: 'Fixed', text: 'Resolved Salesforce session detection and retrieval issues on Setup pages across Lightning and Setup domains.' },
        { tag: 'Fixed', label: 'Fixed', text: 'Improved Flow search bar visibility and responsiveness on the Flows screen.' },
      ],
    },
    {
      version: 'v1.4.7',
      date: '3 Aug 2026',
      items: [
        { tag: 'New', label: 'New', text: 'Auto Fill Button Toggle — hide or show the Auto Fill button on record creation pages with a single switch.' },
        { tag: 'Update', label: 'Update', text: 'Updated to support Salesforce API Version 67.' },
        { tag: 'Update', label: 'Updated', text: 'Salesforce Cosmos Theme upgraded to Summer ’26 v3.0.' },
      ],
    },
    {
      version: 'v1.4.6',
      date: '23 Jun 2026',
      items: [
        { tag: 'Fixed', label: 'Bugs Fixed', text: 'Resolved Flow Builder Download/Upload button delay caused by Salesforce UI updates.' },
      ],
    },
    {
      version: 'v1.4.5',
      date: '25 Apr 2026',
      items: [
        { tag: 'Update', label: 'Updated', text: 'Salesforce Cosmos Theme upgraded to Winter ’26 v2.3.2.' },
        { tag: 'Fixed', label: 'Bugs Fixed', text: 'Further improved responsiveness of Flow Builder Download/Upload controls.' },
      ],
    },
    {
      version: 'v1.4.4',
      date: '21 Apr 2026',
      items: [
        { tag: 'New', label: 'Access Comparison', text: 'Compare profiles or permission sets side by side across object, field, and system permissions.' },
        { tag: 'Update', label: 'Updated', text: 'Added pagination to Field Usage and Metadata Finder for faster navigation on large org datasets.' },
        { tag: 'Fixed', label: 'Bugs Fixed', text: 'Fixed Flow XML upload failure causing intermittent 500 errors.' },
      ],
    },
    {
      version: 'v1.4.3',
      date: '13 Apr 2026',
      items: [
        { tag: 'New', label: 'Flow Metadata Upload / Download / Delete', text: 'Download Flow metadata directly from Flow Builder, edit locally, upload to auto-create a new version, or delete old versions quickly.' },
        { tag: 'Fixed', label: 'Minor Bugs Fixed', text: 'Small stability improvements and bug fixes.' },
      ],
    },
    {
      version: 'v1.4.2',
      date: '3 Apr 2026',
      items: [
        { tag: 'Update', label: 'New UI Across the Board', text: 'Redesigned interface across the entire extension for visual consistency and cleaner daily workflows.' },
        { tag: 'Update', label: 'Complete Architecture Rebuild', text: 'Rebuilt core modules from scratch for stronger maintainability, speed, and future capabilities.' },
        { tag: 'New', label: 'Global Header Controls', text: 'Hide or show icons and actions in the top-right section of the Salesforce global header.' },
        { tag: 'New', label: 'Flow Metadata Downloader', text: 'Extract Flow definitions directly from Flow Builder for inspection and documentation.' },
        { tag: 'New', label: 'Direct Go To Field Setup', text: 'Jump directly from record fields to their Field Setup configuration page.' },
        { tag: 'New', label: 'One-Click Debug Logs', text: 'Generate debug trace flags for users directly from the Login As tab.' },
        { tag: 'Update', label: 'Expand / Collapse Sections', text: 'Compact icon toggle restricted to record pages to reduce visual noise.' },
      ],
    },
    {
      version: 'v1.4.1',
      date: '6 Mar 2026',
      items: [
        { tag: 'New', label: 'Expand / Collapse Sections', text: 'One-click toggle on record pages to expand or collapse all layout sections.' },
        { tag: 'New', label: 'Required Field Highlighter', text: 'Bold visual indicator for mandatory form fields.' },
        { tag: 'New', label: 'Auto Fill Fields (Tester Mode)', text: 'Smart button on Create/Edit actions to populate standard input fields for demos and testing.' },
        { tag: 'Removed', label: 'Setup Menu Removed', text: 'Removed customizable Setup menu due to conflicts with Developer Console and Agentforce UI elements.' },
      ],
    },
    {
      version: 'v1.4.0',
      date: '27 Feb 2026',
      items: [
        { tag: 'New', label: 'Password Reveal', text: 'Added login page eye icon for effortless password checking.' },
        { tag: 'Update', label: 'Cosmos Theme v2.3', text: 'Upgraded Salesforce Cosmos Theme compatibility for Winter ’26 updates.' },
      ],
    },
    {
      version: 'v1.3.9',
      date: '24 Feb 2026',
      items: [
        { tag: 'New', label: 'Setup Menu', text: 'Introduced customizable Setup menu for quick admin navigation.' },
        { tag: 'New', label: 'Header List Scroll', text: 'Added option to enable or disable scrolling in header lists.' },
      ],
    },
    {
      version: 'v1.3.8',
      date: '9 Feb 2026',
      items: [
        { tag: 'Update', label: 'API Version 66', text: 'Updated extension endpoints to support Salesforce API Version 66.' },
      ],
    },
    {
      version: 'v1.3.7',
      date: '19 Nov 2025',
      items: [
        { tag: 'Update', label: 'API Version 65', text: 'Added support for Salesforce API Version 65.' },
      ],
    },
    {
      version: 'v1.3.6',
      date: '10 Nov 2025',
      items: [
        { tag: 'Update', label: 'Redesigned Popup Menu', text: 'Cleaner, faster popup navigation interface.' },
        { tag: 'New', label: 'Storage Insights', text: 'Visual breakdown of your Salesforce org storage usage.' },
        { tag: 'New', label: 'Release Updates', text: 'Track upcoming Salesforce releases directly inside the extension.' },
      ],
    },
    {
      version: 'v1.3.5',
      date: '4 Nov 2025',
      items: [
        { tag: 'New', label: 'Metadata Explorer', text: 'Categorized structure for exploring Salesforce metadata faster.' },
        { tag: 'New', label: 'Log Explorer', text: 'View and filter Apex execution logs with improved readability.' },
        { tag: 'Removed', label: 'Dark Mode Removed', text: 'Temporarily removed due to upstream Salesforce theme conflicts.' },
        { tag: 'Update', label: 'Cosmos Theme v1.6', text: 'Updated styling compatibility for Winter ’25 UI changes.' },
      ],
    },
    {
      version: 'v1.3.4',
      date: '6 Aug 2025',
      items: [
        { tag: 'Update', label: 'Unified Interface', text: 'Combined Apex Class Search, Code Coverage Viewer, Field Audit, and Security Scanner into one dashboard.' },
        { tag: 'Update', label: 'Popup Cleanup', text: 'Moved Field Audit and Security Scanner out of the popup for calmer navigation.' },
        { tag: 'New', label: 'Feedback Loop', text: 'Added direct bug report and enhancement request submission.' },
      ],
    },
  ];

  const ARTICLES_RESOURCES = [
    {
      id: 'sf-geek-2026',
      type: 'LinkedIn',
      title: 'Top 10 Chrome Extensions in 2026',
      author: 'Salesforce Geek',
      initials: 'SG',
      url: 'https://www.linkedin.com/posts/salesforcegeek_top-salesforce-extensions-in-2026-activity-7434455052213424128-2XQe',
      summary: 'Community roundup highlighting standout browser tools for admins and developers.',
    },
    {
      id: 'sukesh-useful',
      type: 'LinkedIn',
      title: 'Useful Chrome Extension for Salesforce',
      author: 'Sukesh Koppineedi',
      initials: 'SK',
      url: 'https://www.linkedin.com/posts/sukesh-koppineedi-225612120_useful-salesforce-chrome-extensions-activity-7398578646057164800-S3BA',
      summary: 'Practical walkthrough of daily productivity shortcuts inside Salesforce orgs.',
    },
    {
      id: 'cloudmetic-blog',
      type: 'Blog',
      title: 'Top Salesforce Chrome Extensions to Boost Productivity',
      author: 'CloudMetic',
      initials: 'CM',
      url: 'https://cloudmetic.com/blogs/top-salesforce-chrome-extensions/',
      summary: 'Feature guide covering cache clearing, API names, and component inspection.',
    },
    {
      id: 'concret-io-blog',
      type: 'Blog',
      title: 'Top 20 Google Chrome Extensions for Salesforce in 2026',
      author: 'Bhanujeet Singh Rajawat',
      initials: 'BR',
      url: 'https://www.concret.io/blog/salesforce-chrome-extensions',
      summary: 'In-depth comparison featuring Salesforce Revamp for modern org administration.',
    },
    {
      id: 'matts-cloud-yt',
      type: 'YouTube',
      title: "The Matt's Cloud — Salesforce Revamp Chrome Extension! Game changer for SF People",
      author: "The Matt's Cloud",
      initials: 'MC',
      url: 'https://www.youtube.com/watch?v=yNDUC2sd5d8',
      summary: 'Video walkthrough showcasing Salesforce Revamp features in action inside a live org.',
    },
  ];

  const SECURITY_SECTIONS = [
    {
      title: 'Infrastructure & Architecture',
      subtitle: 'Engineered to stay entirely inside your local browser boundary.',
      items: [
        {
          title: 'Local Browser Extension',
          description:
            'Runs completely inside your browser. No Salesforce data is transmitted to external servers — all processing stays on your machine.',
          iconKey: 'shield',
        },
        {
          title: 'Secure Update Mechanism',
          description:
            'All releases ship through the verified Chrome Web Store pipeline for automatic, tamper-resistant updates.',
          iconKey: 'puzzle',
        },
        {
          title: 'Minimal Access & Permissions',
          description:
            'Only permissions strictly needed for Salesforce UI enhancements are requested, and nothing is modified without user action.',
          iconKey: 'lightning',
        },
      ],
    },
    {
      title: 'Data Privacy & User Trust',
      subtitle: 'Zero telemetry, zero analytics tracking, zero credential storage.',
      items: [
        {
          title: 'No Data Collected',
          description:
            'Salesforce Revamp does not collect personal information or usage analytics. Org metadata remains private inside your session.',
          iconKey: 'shield',
        },
        {
          title: 'OAuth & Session Handling',
          description:
            'Relies strictly on your active Salesforce browser session. Credentials and tokens are never stored, logged, or shared.',
          iconKey: 'magnifier',
        },
        {
          title: 'Compliance & Best Practices',
          description:
            'Maintains a lean, reviewed codebase with dependency checks and HTTPS enforcement for all resources.',
          iconKey: 'rocket',
        },
      ],
    },
    {
      title: 'Your Role & Best Practices',
      subtitle: 'Simple habits to keep your browser environment secure.',
      items: [
        {
          title: 'Keep Your Browser Up-to-Date',
          description:
            'Use the latest Chrome, Brave, or Kiwi Browser release to benefit from upstream Chromium security fixes.',
          iconKey: 'rocket',
        },
        {
          title: 'Install Only From Official Store',
          description:
            'Download Salesforce Revamp exclusively from the official Chrome Web Store listing and avoid unofficial forks.',
          iconKey: 'puzzle',
        },
        {
          title: 'Monitor Permissions',
          description:
            'Review extension scopes anytime in your browser settings. Every requested permission is documented transparently.',
          iconKey: 'palette',
        },
      ],
    },
  ];

  window.SF_REVAMP_DATA = {
    LOGO_URL,
    SITE_LINKS,
    NOTO_ASSETS,
    NOTO_FALLBACKS,
    NAV_ITEMS,
    VALID_PAGES,
    PAGE_SEO,
    CWS_DETAILS,
    CWS_PRIVACY_DECLARATIONS,
    CWS_TOOLKIT_GROUPS,
    CWS_REVIEWS,
    ABOUT_CREATOR,
    TRUST_STATS,
    KEY_FEATURES_PREVIEW,
    ALL_FEATURES,
    FEATURE_CATEGORIES,
    CATEGORY_THEMES,
    INSTALL_STEPS_FULL,
    MINIMUM_REQUIREMENTS,
    CHANGELOG_RELEASES,
    ARTICLES_RESOURCES,
    SECURITY_SECTIONS,
  };
})();
