import Head from 'next/head'
import { Header } from '../components/Header'
import { Hero } from '@/components/Hero'
import { Projects } from '../components/Projects'
import { Expertise } from '@/components/Expertise'
import { Testimonials } from '@/components/Testimonials'
import { Contact } from '../components/Contact'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { ScrollSmoother } from 'gsap/dist/ScrollSmoother'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

export default function Home() {
  const mainRef = useRef<HTMLElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Animation du loader améliorée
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
          y: 20,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out"
        }
      )

      // Animation de la barre de progression
      tl.fromTo(
        loader.querySelector('.loader-progress'),
        {
          scaleX: 0
        },
        {
          scaleX: 1,
          duration: 5,
          ease: "power2.inOut"
        },
        "-=0.5"
      )

      // Animation de sortie
      tl.to(loader, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        delay: 0.5
      })
    }

    // Configuration du smooth scroll simplifiée
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 0.8,
      effects: false,
      normalizeScroll: true
    })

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
      if (smoother) {
        smoother.kill()
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <>
      <Head>
        <title>Portfolio - Christian Junior Braffo</title>
        <meta name="description" content="Portfolio de Joey - Développeur Fullstack" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logo.svg" />
      </Head>

      {/* Loader amélioré */}
      {isLoading && (
        <div 
          ref={loaderRef}
          className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center px-4"
        >
          <div className="text-center max-w-md mx-auto">
            <div className="loader-text text-white text-2xl md:text-4xl font-bold mb-8">
              Christian Junior Braffo
            </div>
            
            {/* Barre de progression */}
            <div className="w-full bg-gray-700 rounded-full h-1 mb-4">
              <div className="loader-progress bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 h-1 rounded-full transform origin-left" 
                   style={{
                     background: 'linear-gradient(90deg, #7A19F3, #A952F3, #FF6B6B)'
                   }}
              />
            </div>
            
            {/* Sous-titre */}
            <div className="text-gray-400 text-sm md:text-base animate-pulse">
              Chargement en cours...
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
            <Testimonials />
            <Contact />
          </main>
        </div>
      </div>
    </>
  )
}
