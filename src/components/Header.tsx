import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/dist/ScrollToPlugin'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const { theme, setTheme } = useTheme()
  const menuRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Gestion du scroll avec mouvement fluide de la navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      setIsScrolled(currentScrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animation fluide du header avec GSAP
  useEffect(() => {
    if (headerRef.current) {
      gsap.to(headerRef.current, {
        y: scrollY,
        duration: 0.1,
        ease: "power1.out"
      })
    }
  }, [scrollY])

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
      console.log('Défilement vers l\'élément avec GSAP')
      gsap.to(window, {
        duration: 1.5,
        scrollTo: {
          y: element,
          offsetY: 100
        },
        ease: "power2.inOut"
      })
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
      <div className="w-full max-w-7xl px-4 flex justify-between items-center mb-2">
        <Link href="/" className="relative w-[250px] h-[60px]">
          <Image
            src="/images/logo.svg"
            alt="logo"
            fill
            priority
            className="object-contain dark:invert transition-transform duration-500"
          />
        </Link>
        
        <div className="flex items-center gap-3">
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
      
      {/* Menu Desktop */}
      <nav 
        ref={navRef}
        className={`hidden md:block rounded-[80px] px-[5px] py-[5px] shadow-2xl transition-all duration-500 ease-out ${
          isScrolled 
            ? 'bg-black dark:bg-white shadow-black/30 dark:shadow-white/30' 
            : 'bg-black dark:bg-white shadow-black/30 dark:shadow-white/30'
        } hover:shadow-3xl`}
      >
        <div className="flex gap-4">
          <button 
            onClick={() => scrollToSection('home')}
            className={`nav-item font-labil text-xl px-6 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'bg-white dark:bg-black text-black dark:text-white' 
                : 'bg-white dark:bg-black text-black dark:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className={`nav-item font-labil text-xl px-6 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('expertise')}
            className={`nav-item font-labil text-xl px-6 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
            }`}
          >
            Expertise
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')}
            className={`nav-item font-labil text-xl px-6 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
            }`}
          >
            Testimonials
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className={`nav-item font-labil text-xl px-6 py-3 rounded-[60px] transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black' 
                : 'text-[#C4C4C4] dark:text-gray-600 hover:text-white dark:hover:text-black'
            }`}
          >
            Contact
          </button>
        </div>
      </nav>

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
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  onClick={() => scrollToSection('projects')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#expertise"
                  onClick={() => scrollToSection('expertise')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Expertise
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  onClick={() => scrollToSection('testimonials')}
                  className="block text-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 py-2"
                >
                  Testimonials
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