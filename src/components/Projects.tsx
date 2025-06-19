import Image from 'next/image'

const projectsData = [
  {
    title: 'CFGE CI',
    category: 'Web APP',
    image: '/images/projet1.png',
    link: '#',
    gradient: true
  },
  {
    title: 'CFGE BENIN',
    category: 'Web APP',
    image: '/images/projet2.png',
    link: '#'
  },
  {
    title: 'Le Roi des Designers',
    category: 'Web APP',
    image: '/images/projet3.png',
    link: '#'
  },
  {
    title: 'Crmt',
    category: 'Mobile App',
    image: '/projects/crmt.png',
    link: '#'
  }
]

export const Projects = () => {
  return (
    <section className="py-20 md:py-32 bg-white" id="projects">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <h2 className="title-md text-4xl md:text-6xl mb-6 md:mb-8">Projects</h2>
          <p className="font-labil text-xl md:text-[32px] max-w-3xl text-gray-600 leading-relaxed">
            As a seasoned creator of contemporary applications and digital solutions, I aim to assist you in manifesting the brand of your fantasies.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projectsData.map((project, index) => (
            <a 
              key={index}
              href={project.link}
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
                <h3 className="font-labil text-3xl md:text-[48px] leading-tight text-black">{project.title}</h3>
                <p className="font-labil text-xl md:text-[32px] text-gray-600">{project.category}</p>
              </div>
            </a>
          ))}
        </div>
  
      </div>
    </section>
  )
} 