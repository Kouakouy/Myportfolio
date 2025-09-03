import Head from 'next/head'
import { Header } from '../components/Header'
import { Hero } from '@/components/Hero'
import { Projects } from '../components/Projects'
import { Expertise } from '@/components/Expertise'

import { Contact } from '../components/Contact'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Export Lenis instance pour d'autres composants
let lenisInstance: Lenis | null = null;
export function getLenisInstance() { return lenisInstance; }

export default function Home() {
  const mainRef = useRef<HTMLElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Animation du loader avec progression circulaire
    const loader = loaderRef.current
    if (loader) {
      const tl = gsap.timeline({
        onComplete: () => {
          // Supprimer le loader une fois l'animation terminée
          loader.style.display = 'none'
          setIsLoading(false)
        }
      })

      // Animation d'entrée du texte
      tl.fromTo(
        loader.querySelector('.loader-text'),
        {
          opacity: 0,
          y: 30,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)"
        }
      )

      // Animation d'entrée du cercle
      tl.fromTo(
        loader.querySelector('.loader-circle'),
        {
          scale: 0,
          rotation: -180,
          opacity: 0
        },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          ease: "elastic.out(1, 0.8)"
        },
        "-=0.5"
      )

      // Animation de la progression circulaire
      tl.to({}, {
        duration: 3.5,
        ease: "power2.inOut",
        onUpdate: function() {
          const progressValue = Math.round(this.progress() * 100)
          setProgress(progressValue)
        }
      })

      // Animation de sortie
      tl.to(loader.querySelector('.loader-content'), {
        scale: 0.8,
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power2.in"
      })

      tl.to(loader, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut"
      }, "-=0.3")
    }

    // --- Smooth scroll avec Lenis ---
    const lenis = new Lenis({
      lerp: 0.08,
      touchMultiplier: 1.5,
    })
    lenisInstance = lenis;
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    // Synchronisation GSAP + Lenis
    lenis.on('scroll', ScrollTrigger.update)
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (typeof value !== 'undefined') {
          lenis.scrollTo(value)
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    })
    // --- Fin intégration Lenis ---

    // Animation des sections au scroll simplifiée
    const sections = gsap.utils.toArray('section')
    sections.forEach((section: any) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
            once: true
          }
        }
      )
    })

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Calcul de la progression du cercle
  const circumference = 2 * Math.PI * 60 // rayon de 60
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <>
      <Head>
        <title>Portfolio - KOUAKOU ESPERANCE YANNICK</title>
        <meta name="description" content="Portfolio de KOUAKOU ESPERANCE YANNICK - Développeur Fullstack" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Loader avec progression circulaire */}
      {isLoading && (
        <div 
          ref={loaderRef}
          className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-red-900/20 z-50 flex items-center justify-center px-4"
        >
          <div className="loader-content text-center">
            {/* Nom avec animation */}
            <div className="loader-text text-white text-2xl md:text-4xl font-bold mb-12">
              <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-red-500 bg-clip-text text-transparent">
                KOUAKOU ESPERANCE YANNICK
              </div>
              <div className="text-slate-300 text-sm md:text-base mt-2 font-normal">
                Fullstack Developer
              </div>
            </div>
            
            {/* Cercle de progression */}
            <div className="loader-circle relative flex items-center justify-center">
              {/* Cercle de fond */}
              <svg 
                className="w-32 h-32 md:w-40 md:h-40 transform -rotate-90" 
                viewBox="0 0 140 140"
              >
                {/* Cercle de fond */}
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="4"
                />
                
                {/* Cercle de progression avec gradient */}
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300 ease-out"
                  style={{
                    stroke: `url(#progressGradient)`
                  }}
                />
                
                {/* Définition du gradient */}
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" /> {/* Bleu */}
                    <stop offset="50%" stopColor="#8B5CF6" /> {/* Violet */}
                    <stop offset="100%" stopColor="#EF4444" /> {/* Rouge */}
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Pourcentage au centre */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white">
                    {progress}%
                  </div>
                  <div className="text-xs md:text-sm text-slate-400 mt-1">
                    Loading...
                  </div>
                </div>
              </div>
              
              {/* Particules autour du cercle */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-500 rounded-full transform -translate-x-1/2 -translate-y-1 opacity-70"></div>
                <div className="absolute top-1/2 right-0 w-2 h-2 bg-red-500 rounded-full transform translate-x-1 -translate-y-1/2 opacity-70"></div>
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-500 rounded-full transform -translate-x-1/2 translate-y-1 opacity-70"></div>
                <div className="absolute top-1/2 left-0 w-2 h-2 bg-cyan-500 rounded-full transform -translate-x-1 -translate-y-1/2 opacity-70"></div>
              </div>
              
              {/* Effet de lueur */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-red-500/20 blur-xl animate-pulse"></div>
            </div>
            
            {/* Texte de statut */}
            <div className="mt-8 text-slate-400 text-sm md:text-base">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Initializing portfolio experience</span>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div id="smooth-wrapper" style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
        <div id="smooth-content">
          <main ref={mainRef}>
            <Header />
            <Hero />
            <Projects />
            <Expertise />
            <Contact />
          </main>
        </div>
      </div>
    </>
  )
}