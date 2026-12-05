/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for all portfolio content.
 *  Every section of the site reads from here.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  firstName: 'Om',
  lastName: 'Saini',
  fullName: 'Om Saini',
  role: 'Full-Stack Developer',
  location: 'Chandigarh, India',
  email: 'omsaini.tech@gmail.com',
  phone: '+91 77194 87204',
  availability: 'Open to opportunities',
  resumeFile: '/om-saini-resume.pdf',
  resumeName: 'Om-Saini-Resume.pdf',
  resumeUrl: 'https://flowcv.com/resume/fwtpdmusr9',
  resumeSummary:
    'Full-stack developer with 2+ years shipping production event-driven systems, RabbitMQ pipelines, real-time sync engines and multi-tenant infrastructure. Looking for a team that takes reliability as seriously as the interface.',
  heroLines: ['FULL-STACK', 'DEVELOPER'],
  // Wrap any phrase in *asterisks* to paint it in the accent colour.
  heroBlurb:
    'Most of my work never makes the screenshot. Pipelines that hold, sync that recovers, deploy flows that feel *expensive*, then a UI that looks like it was easy.',
  // Short "Currently wielding" strip in the hero — keep it to ~4 sharp signals.
  heroWielding: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis'],
  aboutIntro:
    "I'm a software engineer with close to *2 years* of experience building everything from *eye-candy* features to robust *backend systems*. I've spent that time shipping work that doesn't get to *fail quietly* and interfaces that never apologize for being sharp. I build the *boring parts* so well the flashy parts get to stay flashy: *event-driven* backends, real-time product surfaces, and deploy craft that holds under *pressure*. Reliability first. Presence on the surface. I care about both and I refuse to pick only one. Give me a hard infrastructure problem and an interface worth obsessing over. That's the only brief I need.",
  socials: [
    { label: 'GitHub', url: 'https://github.com/omsaini-1441' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/om-saini' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/om_saini' },
  ],
}

/**
 * Contact form delivery, powered by https://web3forms.com
 * The key lives in .env as VITE_WEB3FORMS_KEY (and in the Vercel dashboard
 * for production). It is public by design: it only permits sending mail to
 * the address it was issued for. If it is ever missing, the form degrades
 * to opening the visitor's mail app with the message pre-filled.
 */
export const contactFormAccessKey = import.meta.env.VITE_WEB3FORMS_KEY ?? ''

export const stats = [
  { value: 2, suffix: '+', label: 'Years shipping production systems' },
  { value: 20, suffix: '+', label: 'Platforms, products & modules delivered' },
  { value: 45, suffix: '%', label: 'Faster load times on my last launch' },
  { value: 0, suffix: '', label: "Silent failures I'll ship with" },
]

export const marqueeItems = [
  'TypeScript',
  'NestJS',
  'Next.js',
  'PostgreSQL',
  'Prisma',
  'Redis',
  'RabbitMQ',
  'Docker',
  'Traefik',
  'Socket.IO',
  'React',
  'MongoDB',
]

export const skillGroups = [
  {
    title: 'Backend',
    tagline: 'Event-driven & built to take a punch',
    skills: [
      'TypeScript',
      'NestJS',
      'Node.js',
      'Express.js',
      'REST APIs',
      'WebSockets',
      'Socket.IO',
      'Server-Sent Events',
      'RabbitMQ',
      'JWT',
    ],
  },
  {
    title: 'Database',
    tagline: 'Data modeled with intent',
    skills: [
      'PostgreSQL',
      'Prisma',
      'TypeORM',
      'MongoDB',
      'Redis',
      'SQLite',
      'PouchDB',
      'Change Streams',
    ],
  },
  {
    title: 'Frontend',
    tagline: 'Interfaces that feel alive',
    skills: [
      'Next.js',
      'React',
      'React Native',
      'Tailwind CSS',
      'Framer Motion',
      'TipTap',
      'NextAuth',
      'shadcn/ui',
    ],
  },
  {
    title: 'Infra & DevOps',
    tagline: 'Shipping is a feature',
    skills: ['Docker', 'dockerode', 'Traefik', 'Cloudinary', 'Nginx', 'PM2', 'CI / CD', 'GHCR'],
  },
  {
    title: 'Platform',
    tagline: 'Wherever the problem lives',
    skills: ['C#', '.NET', 'WPF', 'Chrome Extensions', 'WebCrypto', 'Gemini'],
  },
]

export type Project = {
  index: string
  title: string
  category: string
  year: string
  description: string
  /** The deck's pitch: the situation the project was built into. */
  problem: string
  /** What the project actually does about that situation. */
  solution: string
  /** Short label on the overlapping still. Names the picture, not a metric. */
  callout: string
  stack: string[]
  image: string
  accent: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'OrchOrb',
    category: 'Infra · Multi-Tenant Docker Control Plane',
    year: '2026',
    description:
      'A self-hosted control plane that makes Docker microservices *feel like a managed cloud*. Deploy from an image or a Git repo, route live traffic per organization, promote or roll back versions, scale replicas and watch logs stream in real time. Traefik handles the dynamic routing, NestJS and dockerode keep the runtime honest, and small teams get a deploy experience that feels expensive without the Kubernetes tax.',
    problem: 'A team that hosts its own containers still ships the way people did years ago. Someone *edits a route by hand*, guesses which version the traffic is actually on, and opens a terminal the moment the logs go quiet.',
    solution: 'OrchOrb is the desk in front of that machine. Point it at an image or a repository and it routes each organization on its own. When a release misbehaves, you *roll it back* with the log still running. It feels like a managed cloud, and *nobody had to learn Kubernetes* to get there.',
    callout: 'Docker Control Plane',
    stack: ['NestJS', 'React', 'Traefik', 'PostgreSQL', 'Redis', 'RabbitMQ', 'dockerode'],
    image: '/projects/orchorb-ui.webp',
    accent: '#7c8cff',
  },
  {
    index: '02',
    title: 'Suryacon ERP',
    category: 'Enterprise · Construction Ops Platform',
    year: '2025',
    description:
      'The backend brain of a construction operations platform covering procurement, inventory, resource planning and multi-level billing. Hundreds of APIs power a dozen deeply relational modules with role-based access for the entire org chart. An *offline-first sync layer* keeps field teams working straight through dead zones, and message queues with *dead-letter safety nets* make sure a notification never quietly disappears.',
    problem: 'On a live site, the failure is rarely in the meeting. It is the person standing in the dust with a purchase order on a phone that *cannot reach the office*, while stock, billing, and the plan have already drifted apart.',
    solution: 'Suryacon keeps that person in the work. The order, the stock, and the bill stay *one system*, with a place for every role on the chart, and what was written offline finds its way home. A notification that cannot be delivered *does not disappear*. It waits.',
    callout: 'Construction ERP',
    stack: ['Node.js', 'Socket.IO', 'MongoDB', 'RabbitMQ', 'PouchDB', 'Redis'],
    image: '/projects/suryacon-ui.webp',
    accent: '#ff8a5c',
  },
  {
    index: '03',
    title: 'Auto-Pilot',
    category: 'Tooling · AI Job Outreach Studio',
    year: '2026',
    description:
      'A mobile-first outreach studio for the solo job hunt. Paste a job post and let *Gemini extract* the company, role and location, dump contacts one line at a time, then generate *rich-text drafts* that paste into Gmail with formatting intact. Prisma and Postgres keep every application accounted for, from first signal to sent mail.',
    problem: 'A search done alone falls into three untidy piles: a job post you only half understood, a name lost in a note, and a letter that arrives in Gmail with *all the care pressed out of it*.',
    solution: 'You paste the post, and the company, the role, and the city come back out of it. Contacts go in a line at a time. The letter that leaves *still looks like the letter you wrote*, and every application, from the first reading to the mail that went, stays in *one book*.',
    callout: 'Job Outreach Studio',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'TipTap', 'Gemini'],
    image: '/projects/autopilot-ui-v2.webp',
    accent: '#6ee7ff',
  },
  {
    index: '04',
    title: 'BitVault',
    category: 'Mobile · Offline-First Security Vault',
    year: '2026',
    description:
      'An *offline-first* mobile vault built on one belief: in the AI era of scrapers, leaks and training-data harvesting, the safest secret is the one that *never touches the internet*. Keys, credentials and identity documents live encrypted on the device — no cloud sync, no server to breach, nothing online to scrape. Biometric unlock and *client-side encryption* treat an API token with the same ceremony as a bank box.',
    problem: 'The secrets that leak now are not the ones in a drawer. They are the tokens and the scans that get copied onto *someone else\'s server*, then into a scrape, then into a model that was never meant to have them.',
    solution: 'BitVault refuses the trip. The key, the login, and the document stay *encrypted on the phone*. There is no account to break and no sync to forget to turn off. A fingerprint opens it, and an API token is kept with the same seriousness as a passport.',
    callout: 'Password Manager',
    stack: ['React Native', 'SQLite', 'WebCrypto', 'TypeScript'],
    image: '/projects/bitvault-ui-v2.webp',
    accent: '#e4c36a',
  },
  {
    index: '05',
    title: 'PeerPod',
    category: 'Realtime · Focus Gym for Builders',
    year: '2026',
    description:
      'A live *focus gym* for people who work better when someone else is in the room. Join a pod, start a session, and watch scores land on a *Redis leaderboard* while Socket.IO keeps presence, tasks and the timer in lockstep. NestJS and Postgres hold the source of truth; the client just makes the pressure feel stylish.',
    problem: 'Some hours only hold if another person is in the room. *A group chat is not that room.* It is a stream of small interruptions, and a timer nobody is actually sharing.',
    solution: 'A pod is the room. You join, you start, and the clock, the tasks, and the board *move together*, so the pressure is something you can see and the hour is not a story you have to tell later. The score is only there to keep the hour honest.',
    callout: 'Live Focus Room',
    stack: ['NestJS', 'Next.js', 'PostgreSQL', 'Redis', 'Socket.IO', 'TypeORM'],
    image: '/projects/peerpod-ui.webp',
    accent: '#2ee6d6',
  },
  {
    index: '06',
    title: 'Bonfire',
    category: 'Extension · On-Device Dark-Pattern Scanner',
    year: '2026',
    description:
      'A Chrome extension that reads the *current tab* for hidden text, fake urgency and checkout tricks, then scores the page from *unsafe 0* to *clear 100*. Everything runs on your machine. No account, no upload, just a second opinion before you hit Buy Now.',
    problem: 'The trick on a checkout page is patient. A line of text you were not meant to notice, a clock that is not real, a banner insisting the last one is about to go. You see it *after your hand is already on the button*.',
    solution: 'Bonfire reads the tab you already have open, on the machine you are sitting at, and tells you *how dirty the page is* before you pay. Nothing is uploaded. There is no account. It is a second opinion, and it arrives in time.',
    callout: 'Dark-Pattern Scanner',
    stack: ['Chrome Extension', 'JavaScript', 'Heuristics', 'Privacy'],
    image: '/projects/bonfire-ui.webp',
    accent: '#ff6b35',
  },
  {
    index: '07',
    title: 'Forever You',
    category: 'E-Commerce · Full-Stack Storefront',
    year: '2025',
    description:
      'A fashion storefront where the backend is the point: JWT auth, cart sync, *server-recalculated order totals* so the client can never lie about a price, and an admin panel for products and order status. MongoDB holds the catalog, Cloudinary the imagery, and the seeded store opens with 52 products ready to browse.',
    problem: 'A shop that lets the browser name the price will, sooner or later, *charge the wrong one*. The customer sees a total. The server never checked whether that total was allowed to exist.',
    solution: 'Forever You does not trust the page with money. The cart stays in step with the account, and every order is *added up again on the server* before it is permitted to become an order. The clothes are the storefront. The totals are the part that cannot be talked into a lie.',
    callout: 'Fashion Storefront',
    stack: ['React', 'Express', 'MongoDB', 'JWT', 'Cloudinary'],
    image: '/projects/foreveryou-ui.webp',
    accent: '#ffb3c7',
  },
  {
    index: '08',
    title: 'TradeSync',
    category: 'FinTech · Real-Time Copy Trading',
    year: '2025',
    description:
      'A real-time pipeline for a live copy trading platform, where every market move has to reach every connected trader instantly. *Multiplexed server-sent events* fan updates out across concurrent sessions while keeping server load impressively light. Built for the moment a market spikes and thousands of screens need to *agree on reality* at the same time.',
    problem: 'Copy trading is a promise that every screen is watching the same price. The moment the market jumps, a late number on one desk and a fresh number on another is not a delay. *It is a different trade.*',
    solution: 'TradeSync is the pipe that keeps those screens honest. Each move goes out to the people who are actually connected, together, without the process folding when the tape spikes. When the market lurches, the room still sees *one price*.',
    callout: 'Copy-Trading Feed',
    stack: ['Node.js', 'Server-Sent Events', 'React', 'Redis', 'TypeScript'],
    image: '/projects/tradesync-ui.webp',
    accent: '#4de3b8',
  },
  {
    index: '09',
    title: 'Mailcraft',
    category: 'SaaS · Drag-and-Drop Email Studio',
    year: '2025',
    description:
      'A drag-and-drop email studio built in React, with deeply nested component state, live reordering and a *serialization layer* that turns visual layouts into production-ready templates. The kind of interface where *the engineering stays invisible* precisely because the state management underneath is anything but simple.',
    problem: 'An email builder is usually one of two disappointments. It is a toy you outgrow before lunch, or it is a nest of blocks so deep that *moving one of them feels like a dare*.',
    solution: 'Mailcraft lets the letter be arranged the way a letter should be: dragged, tucked, reordered, until it looks like the thing you meant to send. Underneath, that picture becomes *a template that can actually leave*. The difficult part stays hidden, which is how a tool like this earns the right to be used.',
    callout: 'Email Builder',
    stack: ['React', 'DnD Pangea', 'TypeScript', 'Node.js'],
    image: '/projects/mailcraft-ui.webp',
    accent: '#cf9bff',
  },
  {
    index: '10',
    title: 'FumeShelf',
    category: 'Web App · Creator Perfume Shelves',
    year: '2026',
    description:
      'Curated perfume shelves for fragrance creators: *scenario and season picks*, ratings and averaged metrics for every bottle on display. NextAuth guards the shelves, Prisma models the collection on Neon Postgres, and Cloudinary serves the bottle shots. Built for people who take their *sillage* seriously.',
    problem: 'A shelf that is only pictures of bottles forgets why you reached for one of them. The weather, the room, the hour. *None of that survives a grid.*',
    solution: 'FumeShelf keeps *the reason beside the bottle*. A scent is filed by the season and the occasion, and the rating sits next to it instead of shouting over it. The collection remains the point. The numbers are only how you remember why it was there.',
    callout: 'Fragrance Collection',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'NextAuth', 'Cloudinary'],
    image: '/projects/fumeshelf-ui-v2.webp',
    accent: '#d98cff',
  },
  {
    index: '11',
    title: 'Walli',
    category: 'Desktop · Per-Monitor Wallpapers',
    year: '2026',
    description:
      'A native Windows utility that fixes an ancient annoyance: *one static wallpaper per monitor* without Windows forcing a slideshow on you. Drag, drop, apply, done — *zero background footprint*, no tray icon, no ads. Ships as both an installer and a portable exe, fully open source.',
    problem: 'Windows has never quite allowed a person to put one still picture on each monitor and walk away. Ask for that, and *it answers with a slideshow*.',
    solution: 'Walli is the small refusal. You drop a picture onto a screen and *it stays*. There is no icon waiting in the tray, no process left running after you close it, and no advertisement attached to the privilege. It can install, or you can carry the file and go.',
    callout: 'Wallpaper Manager',
    stack: ['C#', '.NET', 'WPF', 'Windows API'],
    image: '/projects/walli-ui-v2.webp',
    accent: '#3db8d4',
  },
  {
    index: '12',
    title: 'Savante',
    category: 'AI · Brand & Influencer Matching',
    year: '2024',
    description:
      'An AI matching room where brands meet creators who actually *share their audience*. Compatibility scores, niche filters and a deck of influencer cards that make the pairing feel inevitable. Motion-heavy, fully responsive, and *opinionated about first impressions*.',
    problem: 'A brand looking for someone to speak for it usually ends in *a sheet of follower counts*. That is a way of not looking at the person, and of pretending the audience is a number.',
    solution: 'Savante puts the person back on the table. A niche, a note about who actually watches, a card you can sit with. The match is *something you see* rather than a column you sort, and the first screen is already the decision.',
    callout: 'Creator Discovery',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
    image: '/projects/savante-ui.webp',
    accent: '#ff5ca8',
  },
]

export const experience = [
  {
    period: '07/2025 - Present',
    role: 'Full-Stack Developer',
    company: 'PSquare Company',
    description:
      'Architecting backend services for Suryacon ERP, a construction ops platform with deeply relational business logic across a dozen domain modules. Built the *offline-first* real-time sync layer, *RabbitMQ pipelines* with retry and dead-letter safety, cascading approval and soft-delete logic across a five-layer task hierarchy, and the data-heavy purchasing stack from cart negotiation to stock ledger.',
  },
  {
    period: '12/2024 - 06/2025',
    role: 'Software Engineer',
    company: 'Cloudberry Tech',
    description:
      'Engineered the real-time pipeline behind a live copy trading platform using multiplexed server-sent events, cutting server load by *nearly a third*. Built a drag-and-drop email editor in React and shipped the company website performance-first, with lazy loading and Framer Motion work that made it measurably faster and *noticeably stickier*.',
  },
]

export const education = {
  degree: 'B.E. Computer Science',
  school: 'Chitkara University, Punjab',
  period: '2020 - 2024',
  detail: 'CGPA 9.81 / 10',
}

export const highlights = [
  {
    platform: 'LeetCode',
    value: '1559',
    label: 'Contest rating',
    detail: 'Top 28.29%',
    logo: '/brands/leetcode.svg',
  },
  {
    platform: 'CodeChef',
    value: '1623',
    label: '3-star coder',
    detail: '★★★',
    logo: '/brands/codechef.svg',
  },
  {
    platform: 'CodeStudio',
    value: '11,180',
    label: 'Expert rank',
    detail: 'Expert',
    logo: '/brands/codestudio.svg',
  },
]

export const accolade = {
  title: 'Innovest Hackathon',
  badge: 'Semi-finalist',
  prize: '₹10,000',
  description:
    'Built *Leazify*, a peer-to-peer item lending platform for college hostel students — and walked away with prizes worth ₹10,000.',
}

export const footerNote = 'Designed & engineered with far too much attention to easing curves.'
