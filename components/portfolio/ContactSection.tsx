import { RiArrowRightUpLine, RiMailLine, RiMapPinLine, RiPhoneLine } from 'react-icons/ri'
import { contactLinks, type PortfolioContent } from '@/content'
import { Reveal } from './Reveal'

type ContactSectionProps = {
  content: PortfolioContent['contact']
}

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section id="contact" className="section contact-section">
      <div className="content-shell">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <p className="eyebrow">{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <p>{content.intro}</p>
            <span className="contact-closing">{content.closing}</span>
          </div>
          <div className="contact-links">
            <a href={`mailto:${contactLinks.email}`}>
              <span className="contact-link-icon">
                <RiMailLine />
              </span>
              <span>
                <small>{content.emailLabel}</small>
                <strong>{contactLinks.email}</strong>
              </span>
              <RiArrowRightUpLine className="contact-arrow" />
            </a>
            <a href={`tel:${contactLinks.phoneHref}`}>
              <span className="contact-link-icon">
                <RiPhoneLine />
              </span>
              <span>
                <small>{content.phoneLabel}</small>
                <strong>{contactLinks.phoneDisplay}</strong>
              </span>
              <RiArrowRightUpLine className="contact-arrow" />
            </a>
            <div className="contact-location">
              <span className="contact-link-icon">
                <RiMapPinLine />
              </span>
              <span>
                <small>{content.locationLabel}</small>
                <strong>Helsinki, Finland</strong>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
