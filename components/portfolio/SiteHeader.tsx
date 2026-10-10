'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { RiArrowRightLine, RiCloseLine, RiMenu3Line } from 'react-icons/ri'
import type { Language, PortfolioContent, SectionId } from '@/content'

type SiteHeaderProps = {
  activeSection: SectionId
  language: Language
  menuOpen: boolean
  nav: PortfolioContent['nav']
  scrolled: boolean
  onLanguageChange: (language: Language) => void
  onMenuToggle: () => void
  onNavigate: (target: SectionId) => void
}

export function SiteHeader({
  activeSection,
  language,
  menuOpen,
  nav,
  scrolled,
  onLanguageChange,
  onMenuToggle,
  onNavigate,
}: SiteHeaderProps) {
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <button className="brand" onClick={() => onNavigate('top')} aria-label="Oleg Goman">
          <span className="brand-mark">OG</span>
          <span className="brand-name">Oleg Goman</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => (
            <button
              key={item.target}
              className={activeSection === item.target ? 'active' : ''}
              onClick={() => onNavigate(item.target)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="language-switch" aria-label="Language selector">
            {(['fi', 'en'] as const).map((item) => (
              <button
                key={item}
                className={language === item ? 'active' : ''}
                onClick={() => onLanguageChange(item)}
                aria-pressed={language === item}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="menu-toggle"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
          >
            {nav.map((item) => (
              <button key={item.target} onClick={() => onNavigate(item.target)}>
                <span>{item.label}</span>
                <RiArrowRightLine />
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
