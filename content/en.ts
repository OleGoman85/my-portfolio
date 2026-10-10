import type { PortfolioContent } from './types'

export const enContent: PortfolioContent = {
  languageName: 'English',
  nav: [
    { label: 'Profile', target: 'profile' },
    { label: 'Experience', target: 'experience' },
    { label: 'Software', target: 'software' },
    { label: 'Credentials', target: 'credentials' },
    { label: 'Contact', target: 'contact' },
  ],
  hero: {
    location: 'Helsinki, Finland',
    name: 'Oleg Goman',
    roles: ['Leadership', 'Security', 'Software Development'],
    intro:
      'A multidisciplinary professional with strong hands-on experience in team leadership, security and operational work, complemented by software development education at Hive Helsinki.',
    primaryAction: 'Explore my profile',
    secondaryAction: 'Contact me',
    portraitAlt: 'Portrait of Oleg Goman',
    stats: [
      { value: '50', label: 'people in teams led' },
      { value: '3,000+', label: 'Hive project hours' },
      { value: '3', label: 'working languages' },
    ],
  },
  profile: {
    eyebrow: 'Profile',
    title: 'One profile, three strong areas of expertise',
    intro:
      'I connect people leadership, responsible decision-making and technical problem-solving. My practical experience also gives me a strong foundation for a new career in technology.',
    areas: [
      {
        key: 'leadership',
        title: 'Leadership and operations',
        text:
          'I have led multicultural teams on passenger ships, coordinated personnel during a nuclear power plant outage and managed the full daily operation of my own restaurant.',
        highlights: [
          'Teams of 30–50 people',
          'Resource and shift planning',
          'Onboarding, quality and client cooperation',
        ],
      },
      {
        key: 'security',
        title: 'Security and calm under pressure',
        text:
          'My experience covers Helsinki Prison, passenger ships, events, restaurants and international security training. I work calmly, accurately and according to established procedures.',
        highlights: [
          'Regulated operating environments',
          'Managing challenging situations',
          'Communication and responsible decisions',
        ],
      },
      {
        key: 'software',
        title: 'Software development',
        text:
          'I graduated from Hive Helsinki in 2025. I build web, mobile and backend solutions with TypeScript, React, React Native and Node.js, supported by a strong foundation in C and C++.',
        highlights: [
          'Full-stack and mobile projects',
          'C, C++, TypeScript and JavaScript',
          'Linux, Git, REST APIs and databases',
        ],
      },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Experience built on responsibility, people and changing situations',
    intro:
      'My career has been shaped by roles where trust, clear communication and practical problem-solving were essential.',
    items: [
      {
        period: '2023–2025',
        role: 'Software Development',
        company: 'Hive Helsinki · 42 Network',
        description:
          'More than 3,000 hours of project-based learning in C and C++: algorithms, Unix, multithreading, networking, Docker, Git, peer reviews and teamwork.',
      },
      {
        period: '2020–2022',
        role: 'Security Guard',
        company: 'Prison and Probation Service · Helsinki Prison',
        description:
          'Security and supervision in a highly regulated environment, requiring responsible decisions, cooperation and calm resolution of challenging situations.',
      },
      {
        period: '2020',
        role: 'Annual Outage Supervisor',
        company: 'Loviisa Nuclear Power Plant',
        description:
          'Coordinated work groups and personnel resources, prioritised tasks and ensured safe operating practices.',
      },
      {
        period: '2016–2019',
        role: 'Entrepreneur and Restaurant Manager',
        company: 'Restaurant business',
        description:
          'Responsible for personnel, shifts, customer service, purchasing, inventory, sales, costs and profitability.',
      },
      {
        period: '2012–2016',
        role: 'Team Leader, Service Supervisor and Foreman',
        company: 'SOL Palvelut Oy · Viking Line',
        description:
          'Led multicultural teams of 30–50 people on passenger ships, planned daily work and ensured service quality.',
      },
      {
        period: '2007–2020',
        role: 'Security Steward',
        company: 'Narikka Oy · Silja Line · assignments',
        description:
          'Customer-facing security work in restaurants, events, casinos and passenger ships.',
      },
    ],
  },
  software: {
    eyebrow: 'Software Development',
    title: 'Technical skills applied in real projects',
    intro:
      'Software development is the newest direction in my career. Alongside systems projects at Hive Helsinki, I build my own full-stack mobile applications.',
    projectsTitle: 'Selected projects',
    skillsTitle: 'Technologies and tools',
    projects: [
      {
        title: 'SportBody',
        status: 'In development',
        description:
          'A mobile app for discovering and organising sports events. Map search, user profiles, chats, authentication, image management and a PostgreSQL backend.',
        tags: ['React Native', 'Expo', 'TypeScript', 'Express', 'PostgreSQL'],
      },
      {
        title: 'CarePing',
        status: 'In development',
        description:
          'A two-role safety and medication companion with local notifications, safety check-ins, SOS features and a Fastify API.',
        tags: ['React Native', 'Expo', 'Fastify', 'REST API', 'Notifications'],
      },
      {
        title: 'Hive Helsinki projects',
        description:
          'Long-form C and C++ projects in Linux environments covering shells, graphics, multithreading, networking, containers and a full-stack final project.',
        tags: ['C', 'C++', 'Linux', 'Docker', 'Git'],
      },
    ],
    skills: [
      {
        title: 'Web and mobile',
        items: [
          'HTML5',
          'CSS3',
          'TypeScript',
          'JavaScript',
          'React',
          'Next.js',
          'React Native',
          'Expo',
          'Flutter',
        ],
      },
      {
        title: 'Backend and data',
        items: ['Node.js', 'Express', 'Fastify', 'REST API', 'PostgreSQL', 'Firebase', 'SQL'],
      },
      {
        title: 'Systems and tools',
        items: ['C', 'C++', 'Linux', 'Git', 'GitHub', 'Docker (basic)', 'Bash', 'VS Code'],
      },
    ],
    githubAction: 'View GitHub profile',
  },
  credentials: {
    eyebrow: 'Credentials',
    title: 'Education, certificates and recommendations',
    intro:
      'My capabilities are grounded in project-based technical education, practical responsibility and certified security training.',
    items: [
      {
        title: 'Hive Helsinki Alumni',
        detail: 'Mandatory software development studies completed',
        year: '2025',
      },
      {
        title: 'Close Protection Operative',
        detail: 'European Security Academy · 140 hours',
        year: '2014',
      },
      {
        title: 'Private Military Contractor',
        detail: 'European Security Academy · 70 hours',
        year: '2014',
      },
      {
        title: 'Security Guard Training',
        detail: 'Amiedu · guard fundamentals and basic course',
        year: '2014',
      },
      {
        title: 'STCW Security Training',
        detail: 'Security Awareness and Designated Security Duties',
        year: '2015',
      },
    ],
    recommendationsTitle: 'What others say',
    recommendations: [
      {
        quote:
          'An accurate, dependable and trustworthy employee who can be trusted with challenging assignments.',
        source: 'Criminal Sanctions Supervisor · Helsinki Prison',
      },
      {
        quote:
          'He handled his responsibilities conscientiously and with excellent results, proving to be a reliable partner.',
        source: 'Housekeeper · Viking Line',
      },
    ],
    documentsTitle: 'Certificates and recommendations',
    recommendationsAction: 'Recommendations (PDF)',
    languagesTitle: 'Languages',
    languages: [
      { language: 'Russian', level: 'Native' },
      { language: 'Finnish', level: 'Fluent working proficiency' },
      { language: 'English', level: 'Fluent working proficiency' },
    ],
    certificatesAction: 'Certificates (PDF)',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s connect',
    intro:
      'I am interested in opportunities where I can apply my leadership, security or software development skills while continuing to grow professionally.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    closing: 'Thank you for visiting.',
  },
  footer: 'Designed and built with Next.js and TypeScript.',
}
