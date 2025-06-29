import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SplitText } from 'gsap/dist/SplitText'
import AnimatedText from './AnimatedText'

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
      "-=1"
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
          <AnimatedText className="font-abel font-normal text-[60px] sm:text-[80px] md:text-[120px] xl:text-[140px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
            Fullstack
          </AnimatedText>
          <div className="h-4 md:h-6"></div>
          <AnimatedText className="font-abel font-normal text-[60px] sm:text-[80px] md:text-[120px] xl:text-[140px] leading-[90%] tracking-[-0.02em] text-gray-900 dark:text-white transition-colors duration-300">
            Developer
          </AnimatedText>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
          <div className="space-y-2 w-full md:w-auto">
            <AnimatedText as="h2" className="font-abel text-xl md:text-2xl text-gray-900 dark:text-white transition-colors duration-300">Let's Talk</AnimatedText>
            <a 
              ref={emailRef}
              href="mailto:contact@christianjuniorbraffo.com" 
              className="body-xl text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 break-words"
            >
              <AnimatedText as="span" className="inline-block">contact@christianjuniorbraffo.com</AnimatedText>
            </a>
          </div>
          <div className="w-full md:max-w-xl">
            <AnimatedText as="p" className="body-xl text-gray-700 dark:text-gray-300 transition-colors duration-300">
              Trainer and cloud operator, I am a problem solver above all. My job: transforming vague ideas into concrete, maintainable, and production-ready solutions. Whether it's coding an API, setting up an architecture, or unblocking a student, I solve problems with method, technique, and impact.
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  )
} 