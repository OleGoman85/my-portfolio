'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  RiArrowDownLine,
  RiArrowRightLine,
  RiGithubLine,
  RiLinkedinLine,
  RiMailLine,
  RiMapPinLine,
} from 'react-icons/ri'
import { contactLinks, type PortfolioContent, type SectionId } from '@/content'

type HeroSectionProps = {
  content: PortfolioContent['hero']
  onNavigate: (target: SectionId) => void
}

export function HeroSection({ content, onNavigate }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="content-shell hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="location-line">
            <RiMapPinLine />
            {content.location}
          </p>
          <h1>{content.name}</h1>
          <div className="hero-roles" aria-label={content.roles.join(', ')}>
            {content.roles.map((role, index) => (
              <span key={role}>
                {role}
                {index < content.roles.length - 1 && <i aria-hidden>·</i>}
              </span>
            ))}
          </div>
          <p className="hero-intro">{content.intro}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => onNavigate('profile')}>
              {content.primaryAction}
              <RiArrowDownLine />
            </button>
            <button className="button button-secondary" onClick={() => onNavigate('contact')}>
              {content.secondaryAction}
              <RiArrowRightLine />
            </button>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <a href={contactLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <RiGithubLine />
            </a>
            <a
              href={contactLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <RiLinkedinLine />
            </a>
            <a href={`mailto:${contactLinks.email}`} aria-label="Email">
              <RiMailLine />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="portrait-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <Image
              src="/oleg-goman.jpg"
              alt={content.portraitAlt}
              width={608}
              height={760}
              priority
              sizes="(max-width: 760px) 76vw, 420px"
            />
            <div className="portrait-caption">
              <span className="status-dot" />
              <span>FI</span>
              <span>EN</span>
              <span>RU</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
        >
          {content.stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
