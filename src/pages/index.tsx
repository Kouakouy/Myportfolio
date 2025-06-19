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
    // Animation du loader
    const loader = loaderRef.current
    if (loader) {
      const tl = gsap.timeline({
        onComplete: () => {
          // Supprimer le loader une fois l'animation terminée
          loader.style.display = 'none'
          setIsLoading(false)
        }
      })

      tl.to(loader, {
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        delay: 1
      })
    }

    // Configuration du smooth scroll
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
      normalizeScroll: true
    })

    // Animation des sections au scroll
    const sections = gsap.utils.toArray('section')
    sections.forEach((section: any) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 100
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 20%",
            scrub: 1
          }
        }
      )
    })

    // Effet de parallaxe sur le contenu
    gsap.to("#smooth-content", {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: "#smooth-content",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    return () => {
      smoother.kill()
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

      {/* Loader */}
      {isLoading && (
        <div 
          ref={loaderRef}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
          <div className="text-white text-4xl font-bold">
           Christian Junior Braffo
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
