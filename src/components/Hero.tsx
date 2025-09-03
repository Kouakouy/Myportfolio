import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SplitText } from 'gsap/dist/SplitText'
import AnimatedText from './AnimatedText'
import Image from 'next/image'
import Typewriter from './Typewriter'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const subtitleRef = useRef<HTMLHeadingElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const subtitle = subtitleRef.current
    const email = emailRef.current
    const description = descriptionRef.current

    if (!section || !subtitle || !email || !description) return

    // Timeline principale
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }
    })

    // Animation du nom
    tl.fromTo(
      section.querySelector('.hero-name'),
      {
        opacity: 0,
        y: 50,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1
      }
    )

    // Animation du titre
    tl.fromTo(
      section.querySelector('.hero-title'),
      {
        opacity: 0,
        y: 50,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1
      },
      "-=0.8"
    )

    // Animation du sous-titre
    tl.fromTo(
      subtitle,
      {
        opacity: 0,
        y: 50,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1
      },
      "-=0.6"
    )

    // Animation de l'email
    tl.fromTo(
      email,
      {
        opacity: 0,
        x: -50
      },
      {
        opacity: 1,
        x: 0,
        duration: 1
      },
      "-=0.5"
    )

    // Animation de la description
    tl.fromTo(
      description,
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 1
      },
      "-=0.5"
    )

    // Effet de parallaxe au scroll
    gsap.to(section, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    // Animation des éléments au scroll
    gsap.utils.toArray('.animate-on-scroll').forEach((element: any) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 100
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            end: "top 20%",
            scrub: 1
          }
        }
      )
    })

    // Animation de l'email au hover
    email.addEventListener('mouseenter', () => {
      gsap.to(email, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      })
    })

    email.addEventListener('mouseleave', () => {
      gsap.to(email, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      })
    })

    return () => {
      email.removeEventListener('mouseenter', () => {})
      email.removeEventListener('mouseleave', () => {})
    }
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center pt-20 md:pt-32 bg-white dark:bg-[#000000] transition-colors duration-300" id="home">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-20">
          {/* Nom */}
          <div className="hero-name mb-6">
            <AnimatedText className="font-abel font-normal text-[40px] sm:text-[60px] md:text-[80px] xl:text-[100px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
              KOUAKOU ESPERANCE
            </AnimatedText>
            <AnimatedText className="font-abel font-normal text-[40px] sm:text-[60px] md:text-[80px] xl:text-[100px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
              YANNICK
            </AnimatedText>
          </div>
          
          {/* Titre */}
          <div className="hero-title">
            <AnimatedText className="font-abel font-normal text-[60px] sm:text-[80px] md:text-[120px] xl:text-[140px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
              <Typewriter words={["Fullstack", "Frontend", "Backend"]} />
            </AnimatedText>
            <div className="h-4 md:h-6"></div>
            <AnimatedText className="font-abel font-normal text-[60px] sm:text-[80px] md:text-[120px] xl:text-[140px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
              Developer
            </AnimatedText>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
          <div className="space-y-2 w-full md:w-auto">
            <AnimatedText as="h2" className="font-abel text-xl md:text-2xl text-gray-900 dark:text-white transition-colors duration-300">
              Parlons de votre projet
            </AnimatedText>
            <a 
              ref={emailRef}
              href="mailto:contact@kouakouesperance.com" 
              className="body-xl text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 break-words"
            >
              <AnimatedText as="span" className="inline-block">contact@kouakouesperance.com</AnimatedText>
            </a>
          </div>
          <div className="w-full md:max-w-xl">
            <AnimatedText as="p" className="body-xl text-gray-700 dark:text-gray-300 transition-colors duration-300">
              Développeur Fullstack passionné et formateur, je suis avant tout un résolveur de problèmes. Mon métier : transformer des idées vagues en solutions concrètes, maintenables et prêtes pour la production. Que ce soit coder une API, mettre en place une architecture, ou débloquer un étudiant, je résous les problèmes avec méthode, technique et impact.
            </AnimatedText>
          </div>
          <div className="w-full md:w-[420px] lg:w-[520px] mx-auto md:mx-0">
            <div className="relative aspect-[4/5] max-w-full mx-auto">
              <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-gray-200 via-white to-gray-200 dark:from-gray-900 dark:via-black dark:to-gray-900 blur-[2px] opacity-70" />
              <div className="absolute inset-0 rounded-[28px] ring-1 ring-black/10 dark:ring-white/10" />
              <div className="absolute inset-1 rounded-[24px] bg-white/90 dark:bg-black/90 backdrop-blur-sm" />
              <div className="relative h-full w-full rounded-[24px] overflow-hidden ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
                <Image src="/images/image.jpg" alt="Photo" fill className="object-cover" />
              </div>
              <div className="pointer-events-none absolute -left-6 -top-6 w-16 h-16 rounded-2xl border-2 border-gray-300 dark:border-gray-700" />
              <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-2xl border-2 border-gray-300 dark:border-gray-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 
