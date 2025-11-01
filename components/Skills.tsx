'use client'
import { SKILLS } from '../app/data'

export default function Skills() {
  const line = [...SKILLS, ...SKILLS]

  return (
    <section id="skills" className="scroll-offset py-12 text-gray-200">
      <h3 className="section-heading">Skills & Tools</h3>

      <div className="marquee">
        <div className="marquee-track">
          {line.map((s, i) => (
            <span
              key={i}
              className="tag rounded-xl px-4 py-2 whitespace-nowrap">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}