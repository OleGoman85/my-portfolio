
'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="hero"
      className="scroll-offset 
	  			min-h-screen 
				flex 
				flex-col 
				items-center 
				justify-center 
				px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl 
					md:text-6xl 
					font-extrabold 
					mb-6 
					text-center">
        Hi, I’m <span className="text-red-500">Oleg</span>
      </motion.h1>

      <p className="text-xl text-gray-300 max-w-xl text-center">
        I build modern web apps with{' '}
        <strong>React, Next.js & TypeScript</strong>.
      </p>

      <a href="#projects" className="btn-primary mt-10">
        View Projects
      </a>
    </section>
  )
}