/**
 * Everything you need to personalize the site lives in this file.
 * Replace the placeholder text, links and image, and the whole site updates.
 *
 * All content below is dummy data for a fictional designer, "Avery Tan".
 */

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
      title: 'Ledger',
      year: '2026',
      description:
        'A budgeting dashboard for freelancers. Rebuilt onboarding and reporting so people reach their first useful insight in under a minute.',
      tags: ['Product design', 'React', 'Design system'],
      href: 'https://example.com',
      image: '/images/project-ledger.jpg',
    },
    {
      title: 'Northwind Studio',
      year: '2025',
      description:
        'A portfolio and booking site for an architecture practice. Image-first layout, flexible case studies, and a calm enquiry flow.',
      tags: ['Web design', 'Next.js', 'CMS'],
      href: 'https://example.com',
      image: '/images/project-northwind.jpg',
    },
    {
      title: 'Pulse',
      year: '2025',
      description:
        'A habit tracker built around gentle streaks and weekly reviews. Designed the core loop, then built the marketing site.',
      tags: ['Mobile app', 'UI/UX', 'Prototyping'],
      href: 'https://example.com',
      image: '/images/project-pulse.jpg',
    },
  ],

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
