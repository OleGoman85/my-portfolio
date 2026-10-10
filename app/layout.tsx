
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Oleg Goman | Leadership · Security · Software Development',
  description:
    'Oleg Goman is a multidisciplinary professional in Helsinki with experience in leadership, security, operations and software development.',
  keywords: [
    'Oleg Goman',
    'leadership',
    'security',
    'software development',
    'Hive Helsinki',
    'Helsinki',
  ],
  openGraph: {
    title: 'Oleg Goman | Professional Profile',
    description: 'Leadership · Security · Software Development',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fi">
      <body>{children}</body>
    </html>
  )
}
