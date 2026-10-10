import type { PortfolioContent } from '@/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type ExperienceSectionProps = {
  content: PortfolioContent['experience']
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section experience-section">
      <div className="content-shell experience-layout">
        <div className="experience-heading">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} intro={content.intro} />
        </div>
        <div className="timeline">
          {content.items.map((item, index) => (
            <Reveal key={`${item.period}-${item.role}`} delay={index * 0.04}>
              <article className="timeline-item">
                <div className="timeline-marker" aria-hidden />
                <time>{item.period}</time>
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
