/**
 * Everything you need to personalize the site lives in this file.
 * Replace the placeholder text, links and image, and the whole site updates.
 *
 * All content below is dummy data for a fictional designer, "Avery Tan".
 */

export type Project = {
  slug: string
  title: string
  year: string
  description: string
  tags: string[]
  liveUrl: string
  repoUrl: string
  image: string
  cover: string
  role: string
  timeline: string
  team: string
  stack: string[]
  context: string
  approach: { title: string; body: string }[]
  outcome: string
  metrics: { value: string; label: string }[]
  quote: { text: string; name: string; role: string }
}

export const content = {
  name: 'Avery Tan',
  initials: 'AT',
  role: 'Product Designer & Frontend Developer',
  tagline:
    'I help small teams turn rough ideas into clear, dependable web products — from the first sketch to the shipped interface.',
  headline: {
    lead: 'Design that works.',
    tail: 'Built to last.',
  },
  portrait: {
    image: '/images/portrait.jpg',
    alt: 'Portrait of Avery Tan',
  },
  featuredProject: {
    title: 'Northwind Studio',
    meta: 'Architecture portfolio',
    year: '2025',
    image: '/images/featured-northwind.jpg',
  },
  services: [
    {
      title: 'Product design',
      description:
        'Discovery, flows, wireframes, and high-fidelity UI — shaped around the problem, not the trend.',
    },
    {
      title: 'Frontend development',
      description:
        'Production-ready React and TypeScript with accessible components, sensible state, and fast page loads.',
    },
    {
      title: 'Design systems',
      description:
        'Tokens, component libraries, and documentation that keep a growing product consistent without slowing the team down.',
    },
  ],
  availability: 'Available for projects — Q1 2027',
  location: 'Based in Singapore · Working worldwide',
  email: 'hello@averytan.studio',

  socials: [
    { label: 'GitHub', href: 'https://github.com/averytan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/averytan' },
    { label: 'Dribbble', href: 'https://dribbble.com/averytan' },
  ],

  about: {
    title: 'A little about me',
    paragraphs: [
      'I’m a product designer and frontend developer with six years of experience shipping web apps for early-stage teams. I care about clear hierarchy, fast interfaces, and the small details that make a product feel considered.',
      'These days I split my time between product design and frontend builds — usually React, TypeScript, and a design system we can actually maintain. Before going independent, I worked in-house at a fintech and a travel startup.',
    ],
    facts: [
      { label: 'Focus', value: 'Product design & frontend' },
      { label: 'Experience', value: '6 years' },
      { label: 'Toolbox', value: 'Figma, React, TypeScript' },
      { label: 'Currently', value: 'Booking Q1 2027' },
    ],
  },

  projects: [
    {
      slug: 'ledger',
      title: 'Ledger',
      year: '2026',
      description:
        'A budgeting dashboard for freelancers. Rebuilt onboarding and reporting so people reach their first useful insight in under a minute.',
      tags: ['Product design', 'React', 'Design system'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/example/ledger',
      image: '/images/project-ledger.jpg',
      cover: '/images/project-ledger.jpg',
      role: 'Product design & frontend',
      timeline: '8 weeks, 2026',
      team: 'Solo, with the founder',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      context:
        'Freelancers live with irregular income, but most budgeting tools assume a salary. Ledger’s onboarding asked for bank connections and categories before showing anything useful, so most new users left before their first insight.',
      approach: [
        {
          title: 'Map the money loop',
          body: 'I interviewed seven freelancers and mapped how they plan, invoice, and set aside tax. The friction was not tracking — it was deciding what was safe to spend.',
        },
        {
          title: 'Rebuild onboarding',
          body: 'We replaced the setup wizard with one question: last month’s income. The dashboard filled in from there and invited people to refine it later.',
        },
        {
          title: 'Design for three questions',
          body: 'The dashboard answers: what came in, what is already committed, and what is safe to spend — in that order, above the fold.',
        },
        {
          title: 'Build the interface',
          body: 'I built the frontend in React with a small token-based system, then paired with the founder on the Supabase data model.',
        },
      ],
      outcome:
        'Activation moved from a coin flip to the default. New users now reach a useful dashboard in under a minute, and setup-related support requests dropped by a third.',
      metrics: [
        { value: '9 min → 50 sec', label: 'Time to first insight' },
        { value: '+28%', label: 'Activation after onboarding' },
        { value: '−35%', label: 'Setup support tickets' },
      ],
      quote: {
        text: 'Avery turned a messy spreadsheet problem into something people actually enjoy opening.',
        name: 'Maya Chen',
        role: 'Founder, Ledger',
      },
    },
    {
      slug: 'northwind-studio',
      title: 'Northwind Studio',
      year: '2025',
      description:
        'A portfolio and booking site for an architecture practice. Image-first layout, flexible case studies, and a calm enquiry flow.',
      tags: ['Web design', 'Next.js', 'CMS'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/example/northwind',
      image: '/images/project-northwind.jpg',
      cover: '/images/featured-northwind.jpg',
      role: 'Design & frontend',
      timeline: '6 weeks, 2025',
      team: 'Solo, with the studio partners',
      stack: ['Next.js', 'Sanity', 'Tailwind CSS'],
      context:
        'Northwind is a small architecture practice with a strong body of work locked inside PDFs. Every project update meant emailing a designer and waiting, and the old site buried the buildings under text.',
      approach: [
        {
          title: 'Image-first structure',
          body: 'I designed the case study around a single full-bleed image, then drawings, then text — the order architects actually present their work.',
        },
        {
          title: 'Model the content',
          body: 'Projects, credits, and image sets became flexible content types in Sanity, so the studio could publish without touching code.',
        },
        {
          title: 'A quiet enquiry flow',
          body: 'The contact form asks three things: what they are building, when, and a rough budget. No long forms, no inbox archaeology.',
        },
        {
          title: 'Build and hand over',
          body: 'Built with Next.js and wrote a short publishing guide, then ran a working session with the studio team.',
        },
      ],
      outcome:
        'The studio now publishes a project in about twenty minutes. Enquiries doubled in the first quarter after launch, with better-qualified briefs.',
      metrics: [
        { value: '2×', label: 'Enquiries after launch' },
        { value: '20 min', label: 'To publish a project' },
        { value: '100', label: 'Lighthouse performance' },
      ],
      quote: {
        text: 'The site finally feels like our buildings — quiet, precise, and confident.',
        name: 'Jonas Reed',
        role: 'Partner, Northwind Studio',
      },
    },
    {
      slug: 'pulse',
      title: 'Pulse',
      year: '2025',
      description:
        'A habit tracker built around gentle streaks and weekly reviews. Designed the core loop, then built the marketing site.',
      tags: ['Mobile app', 'UI/UX', 'Prototyping'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/example/pulse',
      image: '/images/project-pulse.jpg',
      cover: '/images/project-pulse.jpg',
      role: 'Product design & prototyping',
      timeline: '5 weeks, 2025',
      team: 'Two designers, one engineer',
      stack: ['Figma', 'React Native', 'Expo'],
      context:
        'Most habit apps treat a missed day as failure, which makes people quit. Pulse started from the opposite idea: a missed day is information, not a verdict.',
      approach: [
        {
          title: 'Run a diary study',
          body: 'Twelve people tracked a daily habit for two weeks and sent a short note every evening. The pattern was clear: guilt led to uninstalling.',
        },
        {
          title: 'Design around the weekly review',
          body: 'Instead of an infinite streak, the core loop became a five-minute Sunday review that looked back at the week without judgement.',
        },
        {
          title: 'Prototype three paces',
          body: 'We tested daily, weekly, and event-based notification rhythms. The weekly rhythm won on both return rate and sentiment.',
        },
        {
          title: 'Ship the beta',
          body: 'Built in React Native and shipped to sixty testers, with a small marketing site to explain the idea.',
        },
      ],
      outcome:
        'The weekly review became the reason people came back. Week-four retention in the beta landed at 41%, and the streak language disappeared from the top of the app.',
      metrics: [
        { value: '41%', label: 'Week-four retention (beta)' },
        { value: '12k', label: 'Sessions in month one' },
        { value: '4.8', label: 'Beta feedback score' },
      ],
      quote: {
        text: 'The weekly review is the first habit feature I have actually stuck with.',
        name: 'Beta participant',
        role: 'Product designer',
      },
    },
  ] satisfies Project[],

  skills: [
    {
      group: 'Design',
      items: ['Product design', 'Design systems', 'Prototyping', 'Brand & identity', 'Motion'],
    },
    {
      group: 'Build',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node & Express'],
    },
    {
      group: 'Ways of working',
      items: ['Discovery', 'User research', 'Design critique', 'Async collaboration'],
    },
  ],

  contact: {
    title: 'Let’s work together.',
    body: 'Have a project in mind, or just want to compare notes? I read every message and usually reply within two working days.',
  },
}

export type Content = typeof content
