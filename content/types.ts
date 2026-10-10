export type Language = 'fi' | 'en'

export type SectionId =
  | 'top'
  | 'profile'
  | 'experience'
  | 'software'
  | 'credentials'
  | 'contact'

export type PortfolioContent = {
  languageName: string
  nav: { label: string; target: SectionId }[]
  hero: {
    location: string
    name: string
    roles: string[]
    intro: string
    primaryAction: string
    secondaryAction: string
    portraitAlt: string
    stats: { value: string; label: string }[]
  }
  profile: {
    eyebrow: string
    title: string
    intro: string
    areas: {
      key: 'leadership' | 'security' | 'software'
      title: string
      text: string
      highlights: string[]
    }[]
  }
  experience: {
    eyebrow: string
    title: string
    intro: string
    items: {
      period: string
      role: string
      company: string
      description: string
    }[]
  }
  software: {
    eyebrow: string
    title: string
    intro: string
    projectsTitle: string
    skillsTitle: string
    projects: {
      title: string
      status?: string
      description: string
      tags: string[]
    }[]
    skills: { title: string; items: string[] }[]
    githubAction: string
  }
  credentials: {
    eyebrow: string
    title: string
    intro: string
    items: { title: string; detail: string; year: string }[]
    recommendationsTitle: string
    recommendations: { quote: string; source: string }[]
    documentsTitle: string
    recommendationsAction: string
    languagesTitle: string
    languages: { language: string; level: string }[]
    certificatesAction: string
  }
  contact: {
    eyebrow: string
    title: string
    intro: string
    emailLabel: string
    phoneLabel: string
    locationLabel: string
    closing: string
  }
  footer: string
}
