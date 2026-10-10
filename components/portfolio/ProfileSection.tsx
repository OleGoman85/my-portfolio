import {
  RiCheckLine,
  RiCodeSSlashLine,
  RiShieldCheckLine,
  RiTeamLine,
} from 'react-icons/ri'
import type { PortfolioContent } from '@/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const areaIcons = {
  leadership: RiTeamLine,
  security: RiShieldCheckLine,
  software: RiCodeSSlashLine,
}

type ProfileSectionProps = {
  content: PortfolioContent['profile']
}

export function ProfileSection({ content }: ProfileSectionProps) {
  return (
    <section id="profile" className="section profile-section">
      <div className="content-shell">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} intro={content.intro} />
        <div className="area-grid">
          {content.areas.map((area, index) => {
            const Icon = areaIcons[area.key]

            return (
              <Reveal key={area.key} delay={index * 0.08}>
                <article className="area-card" data-area={area.key}>
                  <div className="area-card-top">
                    <span className="area-icon">
                      <Icon />
                    </span>
                    <span className="area-index">0{index + 1}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                  <ul>
                    {area.highlights.map((highlight) => (
                      <li key={highlight}>
                        <RiCheckLine />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
