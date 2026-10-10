'use client'

import { ContactSection } from './ContactSection'
import { CredentialsSection } from './CredentialsSection'
import { ExperienceSection } from './ExperienceSection'
import { HeroSection } from './HeroSection'
import { ProfileSection } from './ProfileSection'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { SoftwareSection } from './SoftwareSection'
import { usePortfolioController } from './usePortfolioController'

export default function Portfolio() {
  const {
    activeSection,
    changeLanguage,
    content,
    language,
    menuOpen,
    scrolled,
    scrollTo,
    toggleMenu,
  } = usePortfolioController()

  return (
    <div className="site-shell">
      <a className="skip-link" href="#profile">
        {language === 'fi' ? 'Siirry sisältöön' : 'Skip to content'}
      </a>

      <SiteHeader
        activeSection={activeSection}
        language={language}
        menuOpen={menuOpen}
        nav={content.nav}
        scrolled={scrolled}
        onLanguageChange={changeLanguage}
        onMenuToggle={toggleMenu}
        onNavigate={scrollTo}
      />

      <main>
        <HeroSection content={content.hero} onNavigate={scrollTo} />
        <ProfileSection content={content.profile} />
        <ExperienceSection content={content.experience} />
        <SoftwareSection content={content.software} />
        <CredentialsSection content={content.credentials} />
        <ContactSection content={content.contact} />
      </main>

      <SiteFooter text={content.footer} />
    </div>
  )
}
