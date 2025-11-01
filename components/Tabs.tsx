'use client'
import { useState } from 'react'
import { TABS_DATA } from '../app/data'

type TabKey = (typeof TABS_DATA)[number]['key']

export default function Tabs() {
  const [active, setActive] = useState<TabKey>('about')
  const activeTab = TABS_DATA.find((tab) => tab.key === active)

  const renderContent = () => {
    if (!activeTab) return null
    const { content } = activeTab

    switch (content.type) {
      case 'paragraph':
        return <p>{content.text}</p>
      case 'list':
        return (
          <ul className="list-disc pl-5 space-y-1">
            {content.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )
      case 'education':
        return (
          <div className="space-y-3">
            {content.items.map((item, index) => (
              <div key={index}>
                <p className="font-semibold">{item.title}</p>
                <p className="muted">{item.description}</p>
              </div>
            ))}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section id="about" className="section">
      <h2 className="section-heading">More about me</h2>

      <div className="mx-auto max-w-3xl">
        <div className="relative flex gap-2 card p-2">
          {TABS_DATA.map((tab) => {
            const isActive = tab.key === active
            return (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={[
                  'relative flex-1 rounded-xl px-4 py-2 text-sm md:text-base font-medium transition',
                  isActive
                    ? 'bg-white/10 border border-white/10 text-white'
                    : 'text-gray-300 hover:text-gray-100',
                ].join(' ')}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="card mt-6 min-h-[220px] text-gray-200">
          {renderContent()}
        </div>
      </div>
    </section>
  )
}
