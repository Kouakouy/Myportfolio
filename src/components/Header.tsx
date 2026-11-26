import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { profile } from '@/data/portfolioData'
import { scrollToSection } from '@/lib/scroll'

const navItems = [
  { id: 'home', label: 'Accueil' },
  { id: 'experience', label: 'Parcours' },
  { id: 'projects', label: 'Projets' },
  { id: 'expertise', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
]

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsScrolled(currentY > 24)
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight || 1
      setScrollProgress(Math.min(100, Math.max(0, (currentY / total) * 100)))

      // Determine active section robustly based on scroll offset
      const offset = 180
      let current = navItems[0].id
      for (const item of navItems) {
        const el = document.getElementById(item.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= offset) {
            current = item.id
          }
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id: string) => {
    scrollToSection(id)
    setActiveSection(id)
    setIsMenuOpen(false)
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F6]/85 dark:bg-[#090B10]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-md ring-1 ring-slate-900/10 dark:ring-white/15 group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/images/logo.svg"
              alt="Logo K.E.Y"
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-semibold text-sm md:text-base text-slate-900 dark:text-white tracking-tight">
              {profile.shortName}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Fullstack Web & Mobile
            </span>
          </div>
        </a>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 shadow-sm backdrop-blur-md"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Changer de thème"
          >
            {mounted && resolvedTheme === 'dark' ? (
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-sm font-semibold shadow-sm transition-all duration-200"
          >
            <span>Me contacter</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5"
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`w-5 h-0.5 bg-slate-900 dark:bg-white transition-transform duration-200 ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-slate-900 dark:bg-white transition-opacity duration-200 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-slate-900 dark:bg-white transition-transform duration-200 ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-[#FAF9F6]/95 dark:bg-[#090B10]/95 backdrop-blur-xl shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <a href={profile.socials.email} className="hover:text-blue-600 dark:hover:text-emerald-400">
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="hover:text-blue-600 dark:hover:text-emerald-400">
                {profile.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
