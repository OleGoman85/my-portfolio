'use client'
import { CONTACT_LINKS } from '../app/data'

export default function Contact() {
  return (
    <section id="contact" className="section scroll-offset">
      <h2 className="section-heading">Contact</h2>
      <div className="max-w-xl mx-auto card">
        <p className="text-gray-300 text-xl mb-4">Oleg Goman</p>
        <ul className="space-y-4 text-gray-300">
          {CONTACT_LINKS.map((link) => (
            <li key={link.label} className="flex items-center gap-3">
              <span className="text-white/70">{link.icon}</span>
              <strong className="min-w-20">{link.label}:</strong>
              <a
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="underline hover:text-blue-400 transition-colors"
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
