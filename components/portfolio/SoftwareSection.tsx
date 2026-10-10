import { RiArrowRightUpLine } from 'react-icons/ri'
import { contactLinks, type PortfolioContent } from '@/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type SoftwareSectionProps = {
  content: PortfolioContent['software']
}

export function SoftwareSection({ content }: SoftwareSectionProps) {
  return (
    <section id="software" className="section software-section">
      <div className="content-shell">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} intro={content.intro} />

        <div className="subsection-heading">
          <h3>{content.projectsTitle}</h3>
          <a href={contactLinks.github} target="_blank" rel="noreferrer">
            {content.githubAction}
            <RiArrowRightUpLine />
          </a>
        </div>
        <div className="project-grid">
          {content.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <article className="project-card">
                <div className="project-number">0{index + 1}</div>
                <div className="project-title-row">
                  <h4>{project.title}</h4>
                  {project.status && <span className="status-pill">{project.status}</span>}
                </div>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="skills-block">
          <h3>{content.skillsTitle}</h3>
          <div className="skills-grid">
            {content.skills.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.06}>
                <article className="skill-group">
                  <h4>{group.title}</h4>
                  <div className="skill-list">
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
