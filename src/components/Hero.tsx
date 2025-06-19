import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SplitText } from 'gsap/dist/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLHeadingElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const email = emailRef.current
    const description = descriptionRef.current

    if (!section || !title || !subtitle || !email || !description) return

    // Split text pour le titre
    const splitTitle = new SplitText(title, { type: "chars,words" })
    
    // Timeline principale
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }
    })

    // Animation du titre
    tl.fromTo(
      splitTitle.chars,
      {
        opacity: 0,
        y: 100,
        rotateX: -90,
        transformOrigin: "0% 50% -50"
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.5,
        stagger: 0.02,
        ease: "back.out(1.7)"
      }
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
      if (splitTitle) {
        splitTitle.revert()
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center pt-20 md:pt-32 bg-white dark:bg-[#000000] transition-colors duration-300" id="home">
      <div className="container px-4 md:px-6">
        <h1 ref={titleRef} className="font-abel font-normal text-[60px] sm:text-[80px] md:text-[120px] xl:text-[140px] leading-[90%] tracking-[-0.02em] text-center mb-12 md:mb-20 text-gray-900 dark:text-white transition-colors duration-300">
          Fullstack 
          <br />
          Developer
        </h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
          <div className="space-y-2 w-full md:w-auto">
            <h2 ref={subtitleRef} className="font-abel text-xl md:text-2xl text-gray-900 dark:text-white transition-colors duration-300">Let's Talk</h2>
            <a 
              ref={emailRef}
              href="mailto:contact@christianjuniorbraffo.com" 
              className="body-xl text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 break-words"
            >
              contact@christianjuniorbraffo.com
            </a>
          </div>
          <div className="w-full md:max-w-xl">
            <p ref={descriptionRef} className="body-xl text-gray-700 dark:text-gray-300 transition-colors duration-300">
              Trainer and cloud operator, I am a problem solver above all. My job: transforming vague ideas into concrete, maintainable, and production-ready solutions. Whether it's coding an API, setting up an architecture, or unblocking a student, I solve problems with method, technique, and impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
} 