'use client'

export default function Footer() {
  return (
    <footer className="bg-black text-white text-center py-6">
      <p>
        © {new Date().getFullYear()} Oleg Dev. Built with Next.js & TypeScript 🚀
      </p>
    </footer>
  )
}
