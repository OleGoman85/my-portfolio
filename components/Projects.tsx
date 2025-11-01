'use client'
import { motion } from 'framer-motion'
import TiltCard from '@/components/TiltCard'
import { PROJECTS } from '../app/data'

export default function Projects() {
  return (
    <section id="projects" className="section scroll-offset">
      <h2 className="section-heading">Projects</h2>

      <div className="grid
	  				gap-6 
					md:grid-cols-2 
					lg:grid-cols-3 
					max-w-6xl 
					mx-auto">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08 }}>
            <TiltCard className="rounded-2xl" maxTilt={8}>
              <a href={p.href} className="card card-hover p-5 block">
                <div className="text-xl 
								font-semibold 
								mb-2 
								flex 
								items-center 
								justify-between">
                  <span>{p.title}</span>
                  <span className="text-sm text-gray-400">↗</span>
                </div>

                <p className="text-gray-300 mb-3">{p.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
