import { ReactNode, MouseEvent } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

/**
 * Interactive container that tracks pointer position via CSS variables
 * to render a smooth GPU-friendly radial spotlight on hover.
 */
export function SpotlightCard({ children, className = '', onClick }: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  )
}
