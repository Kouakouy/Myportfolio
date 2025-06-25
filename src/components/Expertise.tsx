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
    title: "Front-End Developer",
    description: "I create clear, fluid, and impactful interfaces. My code is clean, structured, and designed for user experience. I master React.js, Tailwind CSS, and modern design systems. What I deliver is beautiful... but above all, functional."
  },
  {
    icon: "⚙️",
    title: "Back-End Developer",
    description: "I architect robust, scalable, and secure APIs. Node.js, Express, PostgreSQL, MongoDB, JWT Auth, role management, queue, webhooks: I build solid solutions, ready for production. Specs don't stay in Notion; I transform them into living endpoints."
  },
  {
    icon: "🎓",
    title: "Trainer",
    description: "I make code accessible, without bullshit. I help developers understand, practice, and progress. My approach: direct pedagogy, concrete cases, visible results. I train to build skills... not just to look good on LinkedIn."
  },
  {
    icon: "☁️",
    title: "DevOps / AWS Operator",
    description: "I deploy, scale, and secure. With AWS (EC2, S3, Lambda, RDS, CloudWatch), Docker, GitHub Actions, I move projects from 'local' to 'live'. I automate deliveries, monitor metrics, and ensure availability like a true OPS."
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
    <section ref={sectionRef} className="pt-32 py-20 md:py-32 bg-white dark:bg-[#000000] transition-colors duration-300" id="expertise">
      <div className="container px-4 md:px-6">
        <AnimatedText as="h2" className="title-md text-gray-900 dark:text-white mb-12 md:mb-16 transition-colors duration-300">Expertise</AnimatedText>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mb-16 md:mb-20">
          {expertiseData.map((expertise, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className="bg-white dark:bg-[#000000] rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-800"
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="text-3xl md:text-4xl">{expertise.icon}</span>
                <AnimatedText as="h3" className="title-sm text-gray-900 dark:text-white">{expertise.title}</AnimatedText>
              </div>
              <AnimatedText as="p" className="body-xl text-gray-600 dark:text-gray-300">{expertise.description}</AnimatedText>
            </div>
          ))}
        </div>

        <div ref={sliderRef} className="relative w-full overflow-hidden bg-black rounded-2xl md:rounded-3xl py-8 md:py-10">
          <div ref={logoTrackRef} className="flex gap-8 md:gap-16 items-center px-4 md:px-8">
            {/* Premier groupe de logos */}
            {techLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-[60px] h-[60px] md:w-[100px] md:h-[100px] relative">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
            {/* Deuxième groupe de logos pour le défilement infini */}
            {techLogos.map((logo, index) => (
              <div key={`duplicate-${index}`} className="flex-shrink-0 w-[60px] h-[60px] md:w-[100px] md:h-[100px] relative">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
} 