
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