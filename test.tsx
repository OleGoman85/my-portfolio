// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/app/data.tsx

import React from 'react'

import {
  RiPhoneLine,
  RiMailLine,
  RiGithubLine,
  RiFolderOpenLine,
  RiLinkedinLine,
} from 'react-icons/ri'

export const NAV_LINKS = [
  { label: 'Home', target: 'top' },
  { label: 'About', target: 'about' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
] as const

export const TABS = [
  { key: 'about' as const, label: 'About' },
  { key: 'experience' as const, label: 'Experience' },
  { key: 'education' as const, label: 'Education' },
  { key: 'strengths' as const, label: 'Strengths' },
] as const

export const SKILLS = [
  'C',
  'C++',
  'Algorithms',
  'Multithreading',
  'Linux',
  'MacOs',
  'Docker',
  'Git',
  'Bash',
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind',
  'Framer Motion',
  'Flutter',
  'Android Studio',
  'Kotlin',
  'Firebase',
] as const

export const PROJECTS = [
  {
	title: 'Flutter Fitness & Gaming Partners App',
	desc: 'Mobile app to find training partners and organize group activities.',
	href: '#',
	tags: ['Flutter', 'Kotlin', 'Firebase'],
  },
  {
	title: 'Web UI Experiments',
	desc: 'Interactive web interfaces with React, Next.js, TypeScript, animations.',
	href: '#',
	tags: ['React', 'Next.js', 'TypeScript', 'Framer Motion'],
  },
  {
	title: 'C/C++ Systems Projects (HIVE)',
	desc: 'Algorithms, multithreading, and performance-focused exercises.',
	href: '#',
	tags: ['C', 'C++', 'Linux', 'Docker'],
  },
] as const

export interface ContactLink {
  label: string
  text: string
  href: string
  icon: React.ReactElement
  copy?: string
  external?: boolean
}

export const CONTACT_LINKS: ContactLink[] = [
  {
	label: 'Tel',
	icon: <RiPhoneLine className="w-5 h-5" />,
	href: 'tel:+358400674742',
	text: '+358 40 06 74 74 2',
	copy: '+358400674742',
	external: false,
  },
  {
	label: 'Email',
	icon: <RiMailLine className="w-5 h-5" />,
	href: 'mailto:olegoman85@gmail.com',
	text: 'olegoman85@gmail.com',
	copy: 'olegoman85@gmail.com',
	external: false,
  },
  {
	label: 'GitHub',
	icon: <RiGithubLine className="w-5 h-5" />,
	href: 'https://github.com/OleGoman85?tab=repositories',
	text: 'github.com/OleGoman',
	external: true,
  },
  {
	label: 'Google Dr',
	icon: <RiFolderOpenLine className="w-5 h-5" />,
	href: 'https://drive.google.com/drive/folders/1Rc_PmZEr9d54EAHlLUU2UZEMA7THMZGT?usp=sharing',
	text: 'drive.google.com/OleGoman',
	external: true,
  },
  {
	label: 'LinkedIn',
	icon: <RiLinkedinLine className="w-5 h-5" />,
	href: 'https://www.linkedin.com/in/oleg-goman-aa3ba075/',
	text: 'linkedin.com/OleGoman',
	external: true,
  },
]




// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/app/globals.css

@import "tailwindcss";

/* Ваши кастомные CSS переменные */
:root { 
  --nav-h: 96px;
  --background: #0a0a0a;
  --foreground: #ededed;
}

@media (prefers-color-scheme: light) {
  :root {
    --background: #ffffff;
    --foreground: #171717;
  }
}

/* Базовые стили */
html { 
  scroll-behavior: smooth; 
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

/* ===== Utility Classes ===== */
.scroll-offset { 
  scroll-margin-top: var(--nav-h); 
}

/* ===== Marquee (skills) ===== */
.marquee {
  display: flex;
  overflow: hidden;
  user-select: none;
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}

.marquee-track {
  display: flex;
  gap: 2rem;
  animation: marquee 18s linear infinite;
  will-change: transform;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ===== Component Classes ===== */
.section {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 4rem;
  padding-bottom: 4rem;
}

@media (min-width: 768px) {
  .section {
    padding-left: 2.5rem;
    padding-right: 2.5rem;
  }
}

.section-heading {
  font-size: 2.25rem;
  line-height: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 2.5rem;
}

.card {
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(8px);
  padding: 1.5rem;
}

.card-hover {
  transition: all 0.2s;
}

.card-hover:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-primary {
  border-radius: 1rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  background: white;
  color: black;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-primary:hover {
  transform: scale(1.05);
}

.btn-primary:focus-visible {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.7);
}

.tag {
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 1.5rem;
  line-height: 1rem;
  color: rgb(243, 244, 246);
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/app/layout.tsx

i
import './globals.css'
import type { Metadata } from 'next'
import ParticlesBackground from '@/components/ParticlesBackground'
import CursorGlow from '@/components/CursorGlow'

export const metadata: Metadata = {
  title: 'Oleg | Portfolio',
  description: 'React • Next.js • TypeScript',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
	<html lang="en">
	  <body className="min-h-screen bg-black text-white">
		<ParticlesBackground />
		<CursorGlow />
		<div className="relative z-10">{children}</div>
	  </body>
	</html>
  )
}


// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/app/page.tsx



import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Tabs from "@/components/Tabs";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
	<main id="top" className="font-sans pt-20">
	  {/* невидимый якорь со смещением под шапку */}
	  <div id="top" className="scroll-offset pointer-events-none h-0" />
	  <Navbar />
	  <Hero />
	  <Tabs />
	  <Projects />
	  <Skills />
	  <Contact />
	  <Footer/>
	</main>
  );
}




// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Contact.tsx


"use client";

'use client'
import { useState } from 'react'
import { CONTACT_LINKS } from '../app/data'
import { RiCheckLine, RiFileCopyLine } from 'react-icons/ri'

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)

      setTimeout(() => {
        setCopied(null)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
      const textArea = document.createElement('textarea')
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)

      setCopied(label)
      setTimeout(() => setCopied(null), 2000)
    }
  }

  return (
    <section id="contact" className="section scroll-offset">
      <h2 className="section-heading">Contact</h2>
      <div className="max-w-xl mx-auto card">
        <p className="text-gray-300 text-xl mb-4">Oleg Goman</p>
        <ul className="space-y-4 text-gray-300">
          {CONTACT_LINKS.map((link) => {
            const isCopied = copied === link.label

            return (
              <li key={link.label} className="flex items-center gap-3">
                <span className="text-white/70">{link.icon}</span>
                <strong className="min-w-20">{link.label}:</strong>

                {link.copy ? (
                  <button
                    onClick={() => {
                      if (link.copy) {
                        handleCopy(link.copy, link.label)
                      }
                    }}
                    className="flex items-center gap-2 underline hover:text-fuchsia-400 transition-colors"
                  >
                    <span>{link.text}</span>
                    {isCopied ? (
                      <RiCheckLine className="w-4 h-4 text-green-400" />
                    ) : (
                      <RiFileCopyLine className="w-4 h-4" />
                    )}
                  </button>
                ) : (
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="underline hover:text-fuchsia-400 transition-colors"
                  >
                    {link.text}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/CursorGlow.tsx

"use client";
import { useEffect, useRef } from "react";

type CursorGlowProps = {
  /** Диаметр круга, px */
  size?: number;         // default 220
  /** Прозрачность 0..1 */
  opacity?: number;      // default 0.2
  /** Инерция слежения (0..1), больше = быстрее */
  follow?: number;       // default 0.15
};

export default function CursorGlow({
  size = 220,
  opacity = 0.2,
  follow = 0.15,
}: CursorGlowProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
	const el = ref.current;
	if (!el) return;

	// выключаем на тач-устройствах
	const isTouch = window.matchMedia("(pointer: coarse)").matches;
	if (isTouch) {
	  el.style.display = "none";
	  return;
	}

	// стартовая позиция — центр экрана
	let x = window.innerWidth / 2;
	let y = window.innerHeight / 2;
	let tx = x, ty = y;
	let raf = 0;

	const onMove = (e: MouseEvent) => {
	  tx = e.clientX;
	  ty = e.clientY;
	  if (!raf) raf = requestAnimationFrame(tick);
	};

	const tick = () => {
	  x += (tx - x) * follow;
	  y += (ty - y) * follow;

	  // считаем половину по фактическим размерам (на случай CSS-округлений)
	  const halfW = el.offsetWidth / 2;
	  const halfH = el.offsetHeight / 2;

	  el.style.transform = `translate3d(${x - halfW}px, ${y - halfH}px, 0)`;
	  raf = requestAnimationFrame(tick);

	  if (Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05) {
		cancelAnimationFrame(raf);
		raf = 0;
	  }
	};

	window.addEventListener("mousemove", onMove, { passive: true });
	return () => {
	  window.removeEventListener("mousemove", onMove);
	  if (raf) cancelAnimationFrame(raf);
	};
  }, [follow]);

  const style: React.CSSProperties = {
	width: size,
	height: size,
	opacity,
  };

  return (
	<div
	  aria-hidden
	  ref={ref}
	  style={style}
	  className="
		fixed top-0 left-0 z-20 pointer-events-none
		rounded-full will-change-transform
		mix-blend-screen
		transition-opacity duration-300
		bg-[radial-gradient(circle,rgba(125,211,252,0.55)_0%,rgba(59,130,246,0.22)_26%,transparent_56%)]
	  "
	/>
  );
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Footer.tsx

"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-white text-center py-6">
      <p>
        © {new Date().getFullYear()} Oleg Dev. Built with Next.js & TypeScript 🚀
      </p>
    </footer>
  )
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Hero.tsx


'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="hero"
      className="scroll-offset min-h-screen flex flex-col items-center justify-center px-6"
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold mb-6 text-center"
      >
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



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Navbar.tsx



'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../app/data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLDivElement | null>(null)
  const [navH, setNavH] = useState(96)

  useEffect(() => {
	const onScroll = () => setScrolled(window.scrollY > 10)
	window.addEventListener('scroll', onScroll, { passive: true })
	onScroll()
	return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
	const h = barRef.current?.offsetHeight ?? 96
	document.documentElement.style.setProperty('--nav-h', `${h}px`)
	setNavH(h)
  }, [])

  const scrollToId = (id: string) => {
	const el = document.getElementById(id)
	if (!el) return
	const y = el.getBoundingClientRect().top + window.scrollY - navH
	window.scrollTo({ top: y, behavior: 'smooth' })
	setOpen(false)
  }

  return (
	<nav
	  className={[
		'fixed top-0 left-0 w-full z-50 text-white transition-colors',
		scrolled
		  ? 'backdrop-blur bg-black/50 border-b border-white/10'
		  : 'bg-transparent border-b border-transparent',
	  ].join(' ')}
	>
	  <div
		ref={barRef}
		className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between"
	  >
		<button
		  onClick={() => scrollToId('top')}
		  className="font-bold whitespace-nowrap hover:text-red-400 transition"
		>
		  Oleg Dev
		</button>

		{/* Desktop */}
		<ul className="hidden md:flex gap-6 whitespace-nowrap">
		  {NAV_LINKS.map((l) => (
			<li key={l.target}>
			  <button
				className="hover:text-red-400 transition"
				onClick={() => scrollToId(l.target)}
			  >
				{l.label}
			  </button>
			</li>
		  ))}
		</ul>

		{/* Burger */}
		<button
		  aria-label="Toggle menu"
		  aria-expanded={open}
		  aria-controls="mobile-menu"
		  className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 transition"
		  onClick={() => setOpen((v) => !v)}
		>
		  <span className="sr-only">Menu</span>
		  <div className="space-y-1.5">
			<span className="block h-0.5 w-5 bg-white" />
			<span className="block h-0.5 w-5 bg-white" />
			<span className="block h-0.5 w-5 bg-white" />
		  </div>
		</button>
	  </div>

	  {/* Mobile */}
	  <AnimatePresence>
		{open && (
		  <motion.div
			id="mobile-menu"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2 }}
			className="md:hidden fixed inset-0 z-40 backdrop-blur-sm bg-black/50"
			onClick={() => setOpen(false)}
		  >
			<div
			  className="absolute left-0 right-0 top-[calc(var(--nav-h))] px-4 pb-6"
			  onClick={(e) => e.stopPropagation()}
			>
			  <div className="mx-auto max-w-6xl card px-6 pt-3 pb-4">
				<ul className="flex flex-col gap-2">
				  {NAV_LINKS.map((l) => (
					<li key={l.target}>
					  <button
						className="block w-full text-left py-2 hover:text-red-400 transition"
						onClick={() => scrollToId(l.target)}
					  >
						{l.label}
					  </button>
					</li>
				  ))}
				</ul>
			  </div>
			</div>
		  </motion.div>
		)}
	  </AnimatePresence>
	</nav>
  )
}


// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/ParticlesBackground.tsx



"use client";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useState } from "react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 -z-10"
      options={{
        background: { color: { value: "#0a0a0a" } },
        fpsLimit: 60,
        detectRetina: true,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            resize: { enable: true },
          },
          modes: { repulse: { distance: 100, duration: 0.4 } },
        },
        particles: {
          number: { value: 200, density: { enable: true } },
          color: { value: "#7aa2ff" },
          links: { enable: true, color: "#7aa2ff", distance: 140, opacity: 0.2, width: 1 },
          move: { enable: true, speed: 0.5, random: true, outModes: { default: "out" } },
          opacity: { value: 0.45, animation: { enable: true, speed: 0.6, startValue: "random" } },
          size: { value: { min: 1, max: 5 }, animation: { enable: true, speed: 1.2 } },
          shape: { type: "circle" },
        },
        responsive: [
          {
            maxWidth: 768,
            options: {
              particles: {
                number: { value: 40 },
                links: { distance: 110, opacity: 0.16 },
                move: { speed: 0.4 },
              },
            },
          },
        ],
        reduceDuplicates: true,
      }}
    />
  );
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Projects.tsx



'use client'
import { motion } from 'framer-motion'
import TiltCard from '@/components/TiltCard'
import { PROJECTS } from '../app/data'

export default function Projects() {
  return (
	<section id="projects" className="section scroll-offset">
	  <h2 className="section-heading">Projects</h2>

	  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
		{PROJECTS.map((p, i) => (
		  <motion.div
			key={p.title}
			initial={{ opacity: 0, y: 16 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-80px' }}
			transition={{ duration: 0.4, delay: i * 0.08 }}
		  >
			<TiltCard className="rounded-2xl" maxTilt={8}>
			  <a href={p.href} className="card card-hover p-5 block">
				<div className="text-xl font-semibold mb-2 flex items-center justify-between">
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



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Skills.tsx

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
			  className="tag rounded-xl px-4 py-2 whitespace-nowrap"
			>
			  {s}
			</span>
		  ))}
		</div>
	  </div>
	</section>
  )
}


// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/Tabs.tsx



'use client'
import { useState } from 'react'
import { TABS } from '../app/data'

type TabKey = (typeof TABS)[number]['key']

export default function Tabs() {
  const [active, setActive] = useState<TabKey>('about')

  return (
    <section id="about" className="section">
      <h2 className="section-heading">More about me</h2>

      <div className="mx-auto max-w-3xl">
        <div
          role="tablist"
          aria-label="About sections"
          className="relative flex gap-2 card p-2"
        >
          {TABS.map((t) => {
            const isActive = t.key === active
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${t.key}`}
                id={`tab-${t.key}`}
                onClick={() => setActive(t.key)}
                className={[
                  'relative flex-1 rounded-xl px-4 py-2 text-sm md:text-base font-medium transition',
                  isActive
                    ? 'bg-white/10 border border-white/10 text-white'
                    : 'text-gray-300 hover:text-gray-100',
                ].join(' ')}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="card mt-6 min-h-[220px] text-gray-200"
        >
          {/* Content remains the same */}
          {active === 'about' && (
            <p>
              I`m a results-driven developer (HIVE Helsinki graduate)
              transitioning from security & leadership roles into IT. I focus on
              clean UI, strong UX, and smooth animations, and I`m actively
              building with React/Next.js (web) and Flutter (mobile). I`m
              seeking an internship or junior role to contribute and grow.
            </p>
          )}

          {active === 'experience' && (
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Web: React / Next.js (SSR/SSG), TypeScript, Tailwind, Framer
                Motion
              </li>
              <li>Mobile: Flutter, Android Studio, Kotlin</li>
              <li>
                Systems: C/C++ (algorithms, multithreading), Linux, Docker, Git,
                Bash
              </li>
              <li>Teamwork: code reviews, debugging, peer-to-peer learning</li>
            </ul>
          )}

          {active === 'education' && (
            <div className="space-y-3">
              <div>
                <p className="font-semibold">
                  HIVE Helsinki — Software Development (2023–2025)
                </p>
                <p className="muted">
                  Intensive C/C++, algorithms, system programming; team
                  projects, optimization.
                </p>
              </div>
              <div>
                <p className="font-semibold">Self-learning (2023–Present)</p>
                <p className="muted">
                  Flutter, Android Studio & Kotlin; built a mobile app; UI/UX
                  principles.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  European Security Academy (2014), Amiedu Security Training
                  (2015)
                </p>
                <p className="muted">
                  Close Protection, First Aid, tools & procedures.
                </p>
              </div>
            </div>
          )}

          {active === 'strengths' && (
            <ul className="list-disc pl-5 space-y-1">
              <li>Analytical thinking & problem-solving</li>
              <li>Leadership & teamwork (teams of 30–50 people)</li>
              <li>Fast learner, adaptable to new tech</li>
              <li>Process & performance optimization</li>
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}



// /Users/olegoman/WORK/TypeScript/TS+R/my_portfolio/my-portfolio/components/TiltCard.tsx

'use client'
import { HTMLAttributes, PropsWithChildren, useRef } from 'react'

type Props = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & { maxTilt?: number; glare?: boolean }
>

export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  glare = true,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current!
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (py - 0.5) * (maxTilt * 4)
    const ry = (0.5 - px) * (maxTilt * 4)
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
    if (glare) {
      const glareEl = el.querySelector<HTMLDivElement>('[data-glare]')
      if (glareEl) {
        const angle =
          (Math.atan2(
            e.clientY - (rect.top + rect.height / 2),
            e.clientX - (rect.left + rect.width / 2)
          ) *
            180) /
            Math.PI +
          180
        glareEl.style.background = `conic-gradient(from ${angle}deg, rgba(255,255,255,0.25), transparent 30%)`
      }
    }
  }

  const onLeave = () => {
    const el = ref.current!
    el.style.transform =
      'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    if (glare) {
      const glareEl = el.querySelector<HTMLDivElement>('[data-glare]')
      if (glareEl) glareEl.style.background = 'transparent'
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      className={[
        'relative will-change-transform transition-transform duration-200 ease-out',
        className,
      ].join(' ')}
      {...rest}
    >
      {glare && (
        <div
          data-glare
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-60 mix-blend-soft-light"
          style={{ background: 'transparent' }}
        />
      )}
      {children}
    </div>
  )
}