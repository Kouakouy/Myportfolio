import Image from 'next/image'
import AnimatedText from './AnimatedText'

const projectsData = [
  {
    title: 'CFGE CI',
    category: 'Web APP',
    image: '/images/projet1.png',
    link: 'http://www.cfge.ci',
    gradient: true
  },
  {
    title: 'CFGE BENIN',
    category: 'Web APP',
    image: '/images/projet2.png',
    link: 'http://www.cifecbenin.net'
  },
  {
    title: 'Le Roi des Designers',
    category: 'Web APP',
    image: '/images/projet3.png',
    link: 'http://www.leroidesdesigners.com'
  },
  {
    title: 'DIBY PRODUCTION',
    category: 'Web APP',
    image: '/images/projet4.jpg',
    link: 'https://www.dibyproduction.com/'
  },
  {
    title: 'Tify Decor',
    category: 'Web APP',
    image: '/images/projet5.jpg',
    link: 'https://tifydecor.com/'
  }
]

export const Projects = () => {
  return (
    <section className="pt-32 py-20 md:py-32 bg-white border-4 border-green-500" id="projects">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <AnimatedText as="h2" className="font-abel text-[48px] leading-[120%] tracking-[-0.01em] text-black mb-6 md:mb-8">Projects</AnimatedText>
          <AnimatedText as="p" className="font-labil text-xl md:text-[32px] max-w-3xl text-gray-600 leading-relaxed">
            As a seasoned creator of contemporary applications and digital solutions, I aim to assist you in manifesting the brand of your fantasies.
          </AnimatedText>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projectsData.map((project, index) => (
            <a 
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card group w-full"
            >
              <div className={`relative w-full aspect-[592/500] ${project.gradient ? 'gradient-purple' : 'bg-gray-100'} rounded-3xl overflow-hidden transition-transform duration-300 hover:scale-[1.02]`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-8 px-2">
                <AnimatedText as="h3" className="font-labil text-xl md:text-2xl leading-tight text-black">{project.title}</AnimatedText>
                <p className="font-labil text-base md:text-lg text-gray-600">{project.category}</p>
              </div>
            </a>
          ))}
        </div>
  
      </div>
    </section>
  )
} 