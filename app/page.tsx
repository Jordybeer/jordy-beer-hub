'use client'

import { useState } from 'react'
import LinkCard from './components/LinkCard'
import AnimatedBackground from './components/AnimatedBackground'

const links = [
  {
    id: 'fx',
    title: 'FX',
    description: 'Effects & Visual Tools',
    url: 'https://fx.jordy.beer',
    gradient: 'from-blue-500 to-cyan-500',
    icon: '✨',
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Utility Collection',
    url: 'https://tools.jordy.beer',
    gradient: 'from-purple-500 to-pink-500',
    icon: '🛠️',
  },
  {
    id: 'trade',
    title: 'Trade',
    description: 'Trading Platform',
    url: 'https://trade.jordy.beer',
    gradient: 'from-green-500 to-emerald-500',
    icon: '📈',
  },
  {
    id: 'tracker',
    title: 'Tracker',
    description: 'Data Monitoring',
    url: 'https://tracker.jordy.beer',
    gradient: 'from-orange-500 to-red-500',
    icon: '📊',
  },
  {
    id: 'data',
    title: 'Data',
    description: 'Analytics Dashboard',
    url: 'https://data.jordy.beer',
    gradient: 'from-indigo-500 to-purple-500',
    icon: '📁',
  },
  {
    id: 'adc',
    title: 'ADC',
    description: 'Advanced Development Console',
    url: 'https://adc.jordy.beer',
    gradient: 'from-teal-500 to-cyan-500',
    icon: '💻',
  },
  {
    id: 'jobs',
    title: 'Jobs',
    description: 'Career Opportunities',
    url: 'https://jobs.jordy.beer',
    gradient: 'from-amber-500 to-orange-500',
    icon: '💼',
  },
]

export default function Home() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <main className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Jordy.beer
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 font-light">
            Choose your destination
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {links.map((link, index) => (
            <div
              key={link.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <LinkCard
                {...link}
                isHovered={hoveredId === link.id}
                onHover={() => setHoveredId(link.id)}
                onLeave={() => setHoveredId(null)}
              />
            </div>
          ))}
        </div>

        <footer className="mt-16 sm:mt-20 text-center text-sm text-gray-500 dark:text-gray-400 animate-fade-in">
          <p>© 2026 Jordy.beer • Made with passion</p>
        </footer>
      </div>
    </main>
  )
}
