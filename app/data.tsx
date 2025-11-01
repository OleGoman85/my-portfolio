import React from 'react'

export const TABS_DATA = [
  {
    key: 'about' as const,
    label: 'About',
    content: {
      type: 'paragraph',
      text: "I'm a results-driven developer (HIVE Helsinki graduate) transitioning from security & leadership roles into IT. I focus on clean UI, strong UX, and smooth animations, and I'm actively building with React/Next.js (web) and Flutter (mobile). I'm seeking an internship or junior role to contribute and grow."
    }
  },
  {
    key: 'experience' as const,
    label: 'Experience',
    content: {
      type: 'list',
      items: [
        "Web: React / Next.js (SSR/SSG), TypeScript, Tailwind, Framer Motion",
        "Mobile: Flutter, Android Studio, Kotlin",
        "Systems: C/C++ (algorithms, multithreading), Linux, Docker, Git, Bash",
        "Teamwork: code reviews, debugging, peer-to-peer learning"
      ]
    }
  },
  {
    key: 'education' as const,
    label: 'Education',
    content: {
      type: 'education',
      items: [
        {
          title: "HIVE Helsinki — Software Development (2023–2025)",
          description: "Intensive C/C++, algorithms, system programming; team projects, optimization."
        },
        {
          title: "Self-learning (2023–Present)",
          description: "Flutter, Android Studio & Kotlin; built a mobile app; UI/UX principles."
        },
        {
          title: "European Security Academy (2014), Amiedu Security Training (2015)",
          description: "Close Protection, First Aid, tools & procedures."
        }
      ]
    }
  },
  {
    key: 'strengths' as const,
    label: 'Strengths',
    content: {
      type: 'list',
      items: [
        "Analytical thinking & problem-solving",
        "Leadership & teamwork (teams of 30–50 people)",
        "Fast learner, adaptable to new tech",
        "Process & performance optimization"
      ]
    }
  },
] as const

import {
  RiPhoneLine,
  RiMailLine,
  RiGithubLine,
  RiFolderOpenLine,
  RiLinkedinLine,
} from 'react-icons/ri'

export const NAV_LINKS = [
  { label: 'Home', target: 'top' },
  { label: 'About', target: 'about' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
] as const

export const TABS = [
  { key: 'about' as const, label: 'About' },
  { key: 'experience' as const, label: 'Experience' },
  { key: 'education' as const, label: 'Education' },
  { key: 'strengths' as const, label: 'Strengths' },
] as const

export const SKILLS = [
  'C',
  'C++',
  'Algorithms',
  'Multithreading',
  'Linux',
  'MacOs',
  'Docker',
  'Git',
  'Bash',
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind',
  'Flutter',
  'Android Studio',
  'Kotlin',
  'Firebase',
] as const

export const PROJECTS = [
  {
    title: 'Flutter Fitness & Gaming Partners App',
    desc: 'Mobile app to find training partners and organize group activities.',
    href: '#',
    tags: ['Flutter', 'Kotlin', 'Firebase'],
  },
  {
    title: 'Web UI Experiments',
    desc: 'Interactive web interfaces with React, Next.js, TypeScript, animations.',
    href: '#',
    tags: ['React', 'Next.js', 'TypeScript', 'Framer Motion'],
  },
  {
    title: 'C/C++ Systems Projects (HIVE)',
    desc: 'Algorithms, multithreading, and performance-focused exercises.',
    href: '#',
    tags: ['C', 'C++', 'Linux', 'Docker'],
  },
] as const

export interface ContactLink {
  label: string
  text: string
  href: string
  icon: React.ReactElement
  copy?: string
  external?: boolean
}

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'Tel',
    icon: <RiPhoneLine className="w-5 h-5" />,
    href: 'tel:+358400674742',
    text: '+358 40 06 74 74 2',
    external: false,
  },
  {
    label: 'Email',
    icon: <RiMailLine className="w-5 h-5" />,
    href: 'mailto:olegoman85@gmail.com',
    text: 'olegoman85@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    icon: <RiGithubLine className="w-5 h-5" />,
    href: 'https://github.com/OleGoman85?tab=repositories',
    text: 'github.com/OleGoman',
    external: true,
  },
  {
    label: 'Google Dr',
    icon: <RiFolderOpenLine className="w-5 h-5" />,
    href: 'https://drive.google.com/drive/folders/1Rc_PmZEr9d54EAHlLUU2UZEMA7THMZGT?usp=sharing',
    text: 'drive.google.com/OleGoman',
    external: true,
  },
  {
    label: 'LinkedIn',
    icon: <RiLinkedinLine className="w-5 h-5" />,
    href: 'https://www.linkedin.com/in/oleg-goman-aa3ba075/',
    text: 'linkedin.com/OleGoman',
    external: true,
  },
]
