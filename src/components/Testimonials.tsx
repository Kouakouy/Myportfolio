import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SplitText } from 'gsap/dist/SplitText'
import AnimatedText from './AnimatedText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const testimonials = [
  {
    content: "I had the privilege of working with Christian Junior Braffo as a Lead Manager, and it was an enriching experience. Working as a web designer, I always appreciated his ability to guide us while listening to our ideas and needs. He has this gift of making every decision clear and logical, and his way of managing the team is both human and effective. Thanks to him, even stressful moments always went smoothly, with a common vision that allowed us to deliver excellent work. He is a manager who truly combines rigor and benevolence.",
    author: "Adriel Zimbril",
    role: "SAAS BUILDER"
  },
  {
    content: "I highly recommend Christian Braffo as an exceptional developer whom I supervised in software development and AWS. His technical mastery, ability to solve complex problems, and deep expertise in AWS services, among others, are invaluable assets. He is an exceptional collaborator and ready to share his knowledge. He will undoubtedly bring significant value to any development team.",
    author: "Dexter Ouattara",
    role: "CPO CODELN"
  },
  {
    content: "I am delighted to highly recommend Christian Junior Braffo for any professional opportunity that requires advanced technical skills, expertise in Web Development, Cloud, and an exceptional ability to solve complex problems. As an Engineer, Christian Junior Braffo has consistently demonstrated a high level of technical competence, autonomy, and a proactive approach to challenges.",
    author: "Mohamet lamine diop",
    role: "Cloud DevOps Expert"
  },
  {
    content: "Christian Jr. is a talented and passionate web developer. His mastery of modern technologies, creativity, and attention to detail make him a valuable asset for any project. Always reliable and efficient, he excels both technically and in collaboration. I highly recommend him!",
    author: "Likeur",
    role: "Front-end Dev and Awwward Young Jury"
  }
]

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const timeline = useRef<gsap.core.Timeline | null>(null)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Animation initiale avec effet 3D plus prononcé
    gsap.fromTo(
      container,
      { 
        opacity: 0, 
        y: 200,
        rotationX: 90,
        transformOrigin: "50% 50% -200"
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
        },
      }
    )

    // Animation du titre avec SplitText et effet 3D plus prononcé
    const title = container.querySelector('h2')
    if (title) {
      // Commenté temporairement pour tester
      /*
      const splitTitle = new SplitText(title, { type: "chars,words,lines" })
      gsap.fromTo(
        splitTitle.chars,
        {
          opacity: 0,
          y: 200,
          rotationX: -90,
          transformOrigin: "0% 50% -200",
          z: -200
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          z: 0,
          duration: 1.5,
          stagger: 0.03,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
          }
        }
      )
      */
    }

    // Configuration du défilement automatique
    const autoplayInterval = setInterval(nextTestimonial, 8000)

    return () => {
      clearInterval(autoplayInterval)
      if (title) {
        const splitTitle = new SplitText(title, { type: "chars,words,lines" })
        splitTitle.revert()
      }
    }
  }, [])

  useEffect(() => {
    if (timeline.current) timeline.current.kill()
    
    timeline.current = gsap.timeline()
    
    cardsRef.current.forEach((card, index) => {
      if (!card) return

      if (index === currentIndex) {
        // Animation pour le témoignage entrant avec effet 3D plus prononcé
        timeline.current?.to(card, {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          rotationX: 0,
          z: 0,
          duration: 1.5,
          ease: "power3.out",
          zIndex: 1
        })
      } else {
        // Animation pour les témoignages sortants avec effet 3D plus prononcé
        timeline.current?.to(card, {
          opacity: 0,
          scale: 0.9,
          rotationY: index < currentIndex ? -90 : 90,
          rotationX: 45,
          z: -200,
          duration: 1.5,
          ease: "power3.out",
          zIndex: 0
        }, "<")
      }
    })
  }, [currentIndex])

  return (
    <section className="pt-32 py-20 md:py-32 bg-white dark:bg-[#000000] transition-colors duration-300" id="testimonials">
      <div ref={containerRef} className="container relative px-4 md:px-6">
        <AnimatedText as="h2" className="font-abel text-[48px] leading-[120%] tracking-[-0.01em] text-gray-900 dark:text-white mb-12 md:mb-16 transition-colors duration-300">Testimonials</AnimatedText>
        
        <div className="relative h-[300px] md:h-[400px] mb-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className={`absolute top-0 left-0 w-full transform transition-all duration-500 transform-gpu
                ${index === currentIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'}
              `}
            >
              <div className="bg-white dark:bg-[#000000] rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl transform-gpu hover:scale-105 transition-transform duration-300 border border-gray-200 dark:border-gray-800">
                <div className="max-w-3xl mx-auto">
                  <p className="text-lg md:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-6 md:mb-8 leading-relaxed transform-gpu transition-colors duration-300">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div>
                      <AnimatedText as="h3" className="font-bold text-lg md:text-xl text-gray-900 dark:text-white transform-gpu transition-colors duration-300">{testimonial.author}</AnimatedText>
                      <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 transform-gpu transition-colors duration-300">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicateurs de navigation avec effet 3D plus prononcé */}
        <div className="flex justify-center gap-2 md:gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 transform-gpu hover:scale-150
                ${index === currentIndex ? 'bg-gray-900 dark:bg-white scale-125' : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'}`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
} 