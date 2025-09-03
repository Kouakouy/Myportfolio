import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/dist/ScrollToPlugin'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { getLenisInstance } from '../pages/index'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState<string>('home')
  const [scrollProgress, setScrollProgress] = useState<number>(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const { theme, setTheme } = useTheme()
  const menuRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Gestion du scroll pour l'effet de fond/flou uniquement
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 50)
      const doc = document.documentElement
      const total = (doc.scrollHeight - doc.clientHeight) || 1
      setScrollProgress(Math.min(100, Math.max(0, (currentScrollY / total) * 100)))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section tracking
  useEffect(() => {
    const ids = ['home', 'projects', 'expertise', 'contact']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          const id = visible[0].target.id
          setActiveSection(id)
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
      }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        {
          scale: 0,
          opacity: 0,
          rotation: -180
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.5,
          ease: "back.out(1.7)"
        }
      )
    }

    // Animation du bouton hamburger
    if (hamburgerRef.current) {
      gsap.fromTo(
        hamburgerRef.current,
        {
          opacity: 0,
          scale: 0.8,
          y: -10
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
          delay: 0.2
        }
      )
    }

    // Animation initiale de la navigation
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        {
          y: -30,
          opacity: 0,
          scale: 0.8
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
          delay: 0.3
        }
      )
    }

    // Animation de flottement continue
    if (navRef.current) {
      gsap.to(navRef.current, {
        y: -5,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1
      })
    }
  }, [])

  // Animation du menu mobile
  useEffect(() => {
    if (!menuRef.current) return

    if (isMenuOpen) {
      gsap.fromTo(
        menuRef.current,
        {
          opacity: 0,
          y: -30,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out'
        }
      )
    }
  }, [isMenuOpen])

  const handleThemeChange = () => {
    // Animation du bouton
    gsap.to(buttonRef.current, {
      rotation: 360,
      duration: 0.5,
      ease: "power2.inOut"
    })
    
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const toggleMenu = () => {
    // Animation du bouton hamburger
    if (hamburgerRef.current) {
      gsap.to(hamburgerRef.current, {
        scale: 0.9,
        duration: 0.1,
        ease: "power2.inOut",
        yoyo: true,
        repeat: 1
      })
    }
    
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId: string) => {
    console.log('Tentative de défilement vers:', sectionId)
    const element = document.getElementById(sectionId)
    console.log('Élément trouvé:', element)
    if (element) {
      const lenis = getLenisInstance && getLenisInstance();
      if (lenis) {
        // Utilise Lenis pour le scroll smooth synchronisé
        lenis.scrollTo(element, { offset: -100 })
      } else {
        // Fallback natif
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      console.log('Élément non trouvé avec l\'ID:', sectionId)
    }
    setIsMenuOpen(false)
  }

  return (
    <header 
      ref={headerRef}
      className={`fixed w-full top-4 z-[99999] flex flex-col items-center transition-all duration-700 ease-out mx-4 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800' 
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress bar */}
      <div className="absolute -top-4 left-0 right-0 h-1 rounded-full bg-gray-200/60 dark:bg-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-400 transition-[width] duration-200"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <div className="w-full max-w-7xl px-4 flex justify-center items-center relative">
        {/* Logo / Brand à gauche */}
        <Link
          href="#home"
          onClick={() => scrollToSection('home')}
          className="absolute left-0 hidden md:flex items-center gap-3 group"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-black/10 dark:ring-white/10 bg-white dark:bg-black shadow-md shadow-black/10 dark:shadow-white/5 group-hover:scale-105 transition-transform duration-300">
            <h1/> K.E.Y <h1/>
          </div>
          <span className="font-labil text-lg text-gray-900 dark:text-white opacity-80 group-hover:opacity-100 transition-opacity">Kouakou E.</span>
        </Link>
        {/* Navigation Desktop - Centrée */}
        <nav 
          ref={navRef}
          className={`hidden md:block rounded-[80px] px-[5px] py-[5px] shadow-2xl transition-all duration-500 ease-out ${
            isScrolled 
              ? 'bg-black dark:bg-white shadow-black/30 dark:shadow-white/30' 
              : 'bg-black dark:bg-white shadow-black/30 dark:shadow-white/30'
          } hover:shadow-3xl`}
        >
          <div className="flex gap-2 p-1">
            <button 
              onClick={() => scrollToSection('home')}
              className={`nav-item relative font-labil text-xl px-5 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'bg-white dark:bg-black text-black dark:text-white' 
                  : 'bg-white dark:bg-black text-black dark:text-white'
              } ${activeSection === 'home' ? 'ring-2 ring-indigo-500/50' : ''}`}
            >
              <span className="relative z-10">Accueil</span>
              <span className="absolute inset-0 rounded-[60px] ring-1 ring-black/10 dark:ring-white/10"></span>
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className={`nav-item relative font-labil text-xl px-5 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                  : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
              } ${activeSection === 'projects' ? 'text-white dark:text-black' : ''}`}
            >
              <span className="relative z-10">Projets</span>
              <span className="pointer-events-none absolute left-1/2 bottom-1 h-[2px] w-0 -translate-x-1/2 bg-white dark:bg-black transition-all duration-300 group-hover:w-3/4"></span>
            </button>
            <button
              onClick={() => scrollToSection('expertise')}
              className={`nav-item relative font-labil text-xl px-5 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                  : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
              } ${activeSection === 'expertise' ? 'text-white dark:text-black' : ''}`}
            >
              <span className="relative z-10">Compétences</span>
              <span className="pointer-events-none absolute left-1/2 bottom-1 h-[2px] w-0 -translate-x-1/2 bg-white dark:bg-black transition-all duration-300 group-hover:w-3/4"></span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`nav-item relative font-labil text-xl px-5 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                  : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
              } ${activeSection === 'contact' ? 'text-white dark:text-black' : ''}`}
            >
              <span className="relative z-10">Contact</span>
              <span className="pointer-events-none absolute left-1/2 bottom-1 h-[2px] w-0 -translate-x-1/2 bg-white dark:bg-black transition-all duration-300 group-hover:w-3/4"></span>
            </button>
          </div>
        </nav>
        
        {/* Boutons à droite */}
        <div className="absolute right-0 flex items-center gap-3">
          <button
            ref={buttonRef}
            onClick={handleThemeChange}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* CTA Desktop */}
          <button
            onClick={() => scrollToSection('contact')}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 text-white text-sm font-medium shadow-lg shadow-indigo-600/20 hover:shadow-emerald-500/20 transition-all duration-300"
          >
            Travaillons ensemble
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          </button>

          {/* Menu Mobile - Bouton Hamburger */}
          <button
            ref={hamburgerRef}
            onClick={toggleMenu}
            className="md:hidden relative w-12 h-12 flex flex-col justify-center items-center gap-1.5 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ease-out ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`} />
            <span className={`w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ease-out ${
              isMenuOpen ? 'opacity-0 scale-0' : ''
            }`} />
            <span className={`w-6 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 ease-out ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`} />
          </button>
        </div>
      </div>

      {/* Menu Mobile Overlay */}
      {isMenuOpen && (
        <div 
          ref={menuRef}
          className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-[#000000] shadow-lg border-t border-gray-200 dark:border-gray-800 backdrop-blur-md"
        >
          <nav className="container px-4 py-8">
            <ul className="space-y-6">
              <li>
                <Link
                  href="#home"
                  onClick={() => scrollToSection('home')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  onClick={() => scrollToSection('projects')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Projets
                </Link>
              </li>
              <li>
                <Link
                  href="#expertise"
                  onClick={() => scrollToSection('expertise')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Compétences
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  onClick={() => scrollToSection('contact')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
} 