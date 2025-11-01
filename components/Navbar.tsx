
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
			`fixed 
			top-0 
			left-0 
			w-full 
			z-50 
			text-white 
			transition-colors`,
        scrolled
          ? 'backdrop-blur bg-black/50 border-b border-white/10'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}>
      <div
        ref={barRef}
        className="mx-auto 
					max-w-6xl 
					px-6 
					py-4 
					flex 
					items-center 
					justify-between">
        <button
          onClick={() => scrollToId('top')}
          className="font-bold 
		  			whitespace-nowrap 
					hover:text-red-400 
					transition">
          Oleg Dev
        </button>

        {/* Desktop */}
        <ul className="hidden md:flex gap-6 whitespace-nowrap">
          {NAV_LINKS.map((l) => (
            <li key={l.target}>
              <button
                className="hover:text-red-400 transition"
                onClick={() => scrollToId(l.target)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Burger */}
        <button
          className="md:hidden 
		  			inline-flex 
					items-center 
					justify-center 
					w-10 h-10 
					rounded-lg 
					bg-white/10 
					hover:bg-white/20 
					transition"
          onClick={() => setOpen((v) => !v)}>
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
            onClick={() => setOpen(false)}>
            <div
              className="absolute 
			  			left-0 right-0 
						top-[calc(var(--nav-h))] 
						px-4 pb-6"
              onClick={(e) => e.stopPropagation()}>
              <div className="mx-auto max-w-6xl card px-6 pt-3 pb-4">
                <ul className="flex flex-col gap-2">
                  {NAV_LINKS.map((l) => (
                    <li key={l.target}>
                      <button
                        className="block 
									w-full 
									text-left 
									py-2 
									hover:text-red-400 
									transition"
                        onClick={() => scrollToId(l.target)}>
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