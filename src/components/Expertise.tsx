import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Image from 'next/image'
import AnimatedText from './AnimatedText'

gsap.registerPlugin(ScrollTrigger)

const techLogos = [
  { src: '/images/aws.svg', alt: 'AWS' },
  { src: '/images/vitejs.svg', alt: 'Vite.js' },
  { src: '/images/tailwind.svg', alt: 'Tailwind CSS' },
  { src: '/images/nextjs2.svg', alt: 'Next.js' },
  { src: '/images/typescript.svg', alt: 'TypeScript' },
  { src: '/images/docker.svg', alt: 'Docker' },
  { src: '/images/gitlab.svg', alt: 'GitLab' },
  { src: '/images/digitalOcean.svg', alt: 'DigitalOcean' },
  { src: '/images/figma.svg', alt: 'Figma' },
  { src: '/images/framer.svg', alt: 'Framer' },
  { src: '/images/laravel.svg', alt: 'Laravel' },
  { src: '/images/spring.svg', alt: 'Springboot' },
  { src: '/images/jira.svg', alt: 'Jira' },
]

const expertiseData = [
  {
    icon: "🖥️",
    title: "Développement Front-End Avancé",
    description: "Je conçois des interfaces utilisateur élégantes et performantes avec React.js, Next.js et Tailwind CSS. Mon approche combine design moderne, accessibilité et performances optimales pour créer des expériences digitales mémorables."
  },
  {
    icon: "⚙️",
    title: "Architecture Back-End Robustes",
    description: "Je développe des APIs sécurisées et scalables avec Node.js, Express et des bases de données relationnelles et NoSQL. J'implémente des solutions techniques solides, prêtes pour la production et faciles à maintenir."
  },
  {
    icon: "☁️",
    title: "DevOps & Infrastructure Cloud",
    description: "Je maîtrise le déploiement et la gestion d'infrastructures cloud avec AWS, Docker et CI/CD. J'automatise les processus, assure la sécurité et optimise les performances pour des applications toujours disponibles."
  }
]

export const Expertise = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const sliderRef = useRef<HTMLDivElement>(null)
  const logoTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current
    const logoTrack = logoTrackRef.current

    if (section && cards) {
      // Animation du titre simplifiée
      gsap.fromTo(
        section.querySelector('h2'),
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: "play none none reverse",
            once: true
          }
        }
      )

      // Animation des cartes simplifiée
      cards.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { 
              opacity: 0,
              y: 30
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              delay: index * 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: "play none none reverse",
                once: true
              }
            }
          )
        }
      })
    }

    // Animation du défilement des logos simplifiée
    if (logoTrack) {
      const logoWidth = logoTrack.scrollWidth / 2
      
      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease: 'none' }
      })

      tl.to(logoTrack, {
        x: -logoWidth,
        duration: 30,
        ease: 'none'
      })

      // Pause sur hover simplifiée
      const slider = sliderRef.current
      if (slider) {
        const handleMouseEnter = () => tl.pause()
        const handleMouseLeave = () => tl.play()
        
        slider.addEventListener('mouseenter', handleMouseEnter)
        slider.addEventListener('mouseleave', handleMouseLeave)
        
        return () => {
          slider.removeEventListener('mouseenter', handleMouseEnter)
          slider.removeEventListener('mouseleave', handleMouseLeave)
        }
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="pt-32 py-20 md:py-32 bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 transition-colors duration-300" id="expertise">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <AnimatedText as="h2" className="font-abel text-[48px] md:text-[64px] leading-[110%] tracking-[-0.01em] text-gray-900 dark:text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600">
            Expertise Technique
          </AnimatedText>
          <p className="font-labil text-lg md:text-2xl max-w-3xl text-gray-600 dark:text-gray-300 mt-4">
            Des solutions complètes, de la conception au déploiement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 mb-16 md:mb-20">
          {expertiseData.map((expertise, index) => (
            <div
              key={index}
              ref={(el) => { if (el) cardsRef.current[index] = el }}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-[#0a0a0a] ring-1 ring-black/10 dark:ring-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500"></div>
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-110">{expertise.icon}</span>
                  <AnimatedText as="h3" className="title-sm text-gray-900 dark:text-white font-semibold">{expertise.title}</AnimatedText>
                </div>
                <AnimatedText as="p" className="body-xl text-gray-600 dark:text-gray-300">{expertise.description}</AnimatedText>
              </div>
              <div className="absolute -inset-[1px] bg-gradient-to-br from-blue-400/20 via-emerald-400/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative rounded-3xl ring-1 ring-black/10 dark:ring-white/10 overflow-hidden bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-black p-8 md:p-10">
            <h3 className="font-labil text-2xl md:text-3xl text-gray-900 dark:text-white mb-6">Méthodologie de travail</h3>
            <ul className="space-y-5">
              <li className="flex gap-4 items-start p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">Analyse et Conception</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Étude des besoins, définition des spécifications et architecture technique.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">Développement Itératif</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Implémentation progressive avec tests, revues de code et feedback continu.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">Déploiement et Maintenance</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Mise en production, monitoring et évolution de l'application.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="mb-4">
              <h3 className="font-labil text-2xl md:text-3xl text-gray-900 dark:text-white">Technologies Maîtrisées</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Un écosystème complet pour des applications modernes et performantes</p>
            </div>
            <div ref={sliderRef} className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-gray-800 to-black p-6">
              <div ref={logoTrackRef} className="flex gap-8 md:gap-16 items-center">
                {techLogos.map((logo, index) => (
                  <div key={index} className="flex-shrink-0 w-[60px] h-[60px] md:w-[80px] md:h-[80px] relative grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110">
                    <Image src={logo.src} alt={logo.alt} fill className="object-contain" />
                  </div>
                ))}
                {techLogos.map((logo, index) => (
                  <div key={`duplicate-${index}`} className="flex-shrink-0 w-[60px] h-[60px] md:w-[80px] md:h-[80px] relative grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110">
                    <Image src={logo.src} alt={logo.alt} fill className="object-contain" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}