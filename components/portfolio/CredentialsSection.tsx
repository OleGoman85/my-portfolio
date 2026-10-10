import {
  RiArrowRightUpLine,
  RiAwardLine,
  RiFolderOpenLine,
  RiGraduationCapLine,
} from 'react-icons/ri'
import { contactLinks, type PortfolioContent } from '@/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type CredentialsSectionProps = {
  content: PortfolioContent['credentials']
}

export function CredentialsSection({ content }: CredentialsSectionProps) {
  return (
    <section id="credentials" className="section credentials-section">
      <div className="content-shell">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} intro={content.intro} />
        <div className="credentials-grid">
          {content.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <article className="credential-card">
                <div className="credential-icon">
                  {index === 0 ? <RiGraduationCapLine /> : <RiAwardLine />}
                </div>
                <div>
                  <span className="credential-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="proof-grid">
          <Reveal className="recommendations-panel">
            <p className="eyebrow">{content.recommendationsTitle}</p>
            <div className="quote-list">
              {content.recommendations.map((recommendation) => (
                <blockquote key={recommendation.source}>
                  <p>“{recommendation.quote}”</p>
                  <cite>{recommendation.source}</cite>
                </blockquote>
              ))}
            </div>
          </Reveal>

          <Reveal className="languages-panel" delay={0.08}>
            <p className="eyebrow">{content.languagesTitle}</p>
            <div className="language-list">
              {content.languages.map((item) => (
                <div key={item.language}>
                  <strong>{item.language}</strong>
                  <span>{item.level}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="document-links">
          <div className="document-links-heading">
            <RiFolderOpenLine />
            <h3>{content.documentsTitle}</h3>
          </div>
          <div className="document-links-actions">
            <a
              className="text-link"
              href={contactLinks.recommendations}
              target="_blank"
              rel="noreferrer"
            >
              {content.recommendationsAction}
              <RiArrowRightUpLine />
            </a>
            <a
              className="text-link"
              href={contactLinks.securityCertificates}
              target="_blank"
              rel="noreferrer"
            >
              {content.certificatesAction}
              <RiArrowRightUpLine />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
