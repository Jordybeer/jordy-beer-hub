'use client'

interface LinkCardProps {
  title: string
  description: string
  url: string
  gradient: string
  icon: string
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

export default function LinkCard({
  title,
  description,
  url,
  gradient,
  icon,
  isHovered,
  onHover,
  onLeave,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`
          relative overflow-hidden rounded-2xl p-6 h-48
          backdrop-blur-xl bg-white/70 dark:bg-gray-800/70
          border border-gray-200/50 dark:border-gray-700/50
          shadow-lg hover:shadow-2xl
          transform transition-all duration-300 ease-out
          ${isHovered ? 'scale-105 -translate-y-2' : 'scale-100'}
        `}
      >
        <div
          className={`
            absolute inset-0 bg-gradient-to-br ${gradient}
            opacity-0 group-hover:opacity-10 transition-opacity duration-300
          `}
        />

        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div className="text-4xl mb-3 transform transition-transform duration-300 group-hover:scale-110">
              {icon}
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">
              {title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {description}
            </p>
          </div>

          <div className="flex items-center text-sm font-medium">
            <span
              className={`
                bg-gradient-to-r ${gradient}
                bg-clip-text text-transparent
              `}
            >
              Visit →
            </span>
          </div>
        </div>

        <div
          className={`
            absolute bottom-0 left-0 right-0 h-1
            bg-gradient-to-r ${gradient}
            transform origin-left transition-transform duration-300
            ${isHovered ? 'scale-x-100' : 'scale-x-0'}
          `}
        />
      </div>
    </a>
  )
}
