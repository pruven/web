export const services = [
  {
    title: 'Product design',
    description:
      'Map the user journey, work through the screens and test a prototype before moving into development.',
    tags: ['Discovery', 'UX research', 'Design systems', 'Prototyping'],
    art: 'micro-slats',
  },
  {
    title: 'Web engineering',
    description:
      'Build websites and web applications, connect APIs and test the workflows your users depend on.',
    tags: ['React and Next.js', 'TypeScript', 'APIs', 'Test automation'],
    art: 'pattern-waves',
  },
  {
    title: 'Cloud and platforms',
    description:
      'Set up deployments, move services to the cloud and add the monitoring needed to run them.',
    tags: ['AWS and Google Cloud', 'Kubernetes', 'CI/CD', 'Observability'],
    art: 'ghost-fibers',
  },
  {
    title: 'Data and AI',
    description:
      'Connect data sources, build reporting tools and add AI features where they solve a specific problem.',
    tags: ['Data engineering', 'Dashboards', 'LLM features', 'Forecasting'],
    art: 'crt-warp',
  },
] as const;
export const processSteps = [
  {
    name: 'Define the scope',
    time: 'The brief',
    description:
      'Talk through the problem, who the software is for and what the first version needs to do.',
  },
  {
    name: 'Try the design',
    time: 'The prototype',
    description:
      'Sketch the main flows and build a prototype to review before committing to the implementation.',
  },
  {
    name: 'Build and test',
    time: 'The software',
    description:
      'Develop the application, check how it behaves and prepare it for deployment.',
  },
  {
    name: 'Review and improve',
    time: 'The next version',
    description:
      'Use feedback from the release to fix issues, update the documentation and plan the next changes.',
  },
];
