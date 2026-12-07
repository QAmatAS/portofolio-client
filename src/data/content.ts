/**
 * Everything you need to personalize the site lives in this file.
 * Replace the placeholder text, links and image, and the whole site updates.
 */

export const content = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Product Designer & Frontend Developer',
  tagline:
    'I design and build calm, thoughtful digital products — the kind that feel effortless to use.',
  headline: {
    lead: 'Design that works.',
    tail: 'Built to last.',
  },
  services: [
    {
      title: 'Product design',
      description:
        'Research, flows, interface design, and prototypes — from the first sketch to a product people can use.',
    },
    {
      title: 'Frontend development',
      description:
        'Fast, accessible React and TypeScript builds with clean, maintainable code and careful motion.',
    },
    {
      title: 'Design systems',
      description:
        'Tokens, components, and documentation that keep a growing product consistent and easy to extend.',
    },
  ],
  availability: 'Available for freelance projects',
  location: 'Based in Your City · Working worldwide',
  email: 'hello@yourname.com',

  socials: [
    { label: 'GitHub', href: 'https://github.com/yourname' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yourname' },
    { label: 'Dribbble', href: 'https://dribbble.com/yourname' },
  ],

  about: {
    title: 'A little about me',
    paragraphs: [
      'I’m a designer and developer who cares about the small details — a well-chosen typeface, a gentle transition, a form that feels human. I like turning vague ideas into interfaces that are clear, warm, and genuinely useful.',
      'Over the past few years I’ve worked with startups and small teams on product design, design systems, and front-end builds. When I’m not pushing pixels, you’ll find me sketching, drinking too much tea, or collecting far too many fonts.',
    ],
    facts: [
      { label: 'Focus', value: 'Product design, front end' },
      { label: 'Experience', value: '4+ years' },
      { label: 'Toolbox', value: 'Figma, React, TypeScript' },
      { label: 'Currently', value: 'Open to new work' },
    ],
  },

  projects: [
    {
      title: 'Project One',
      year: '2026',
      description:
        'A short, concrete sentence about the problem you solved and the outcome. Keep it to what matters — one or two lines is perfect.',
      tags: ['Product design', 'React', 'Design system'],
      href: '#',
      tone: 'sky' as const,
    },
    {
      title: 'Project Two',
      year: '2025',
      description:
        'Another placeholder project. Mention your role, the team, and one result you are proud of, like a metric or a shipped feature.',
      tags: ['Mobile app', 'UI/UX', 'Prototyping'],
      href: '#',
      tone: 'mint' as const,
    },
    {
      title: 'Project Three',
      year: '2025',
      description:
        'Use this space for a side project, a case study, or an experiment. Link the live site or a write-up so people can dig deeper.',
      tags: ['Branding', 'Webflow', 'Front end'],
      href: '#',
      tone: 'sky' as const,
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
    body: 'Have a project, a question, or just want to say hi? I read everything and usually reply within a day or two.',
  },
}

export type Content = typeof content
