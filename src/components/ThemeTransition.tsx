import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import gsap from 'gsap'

export const ThemeTransition = () => {
  const { theme } = useTheme()
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!overlayRef.current) return

    // Animation de transition
    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          delay: 0.1,
          ease: "power2.inOut"
        })
      }
    })
  }, [theme])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{
        background: theme === 'dark' ? '#000000' : '#FFFFFF',
        opacity: 0
      }}
    />
  )
} 