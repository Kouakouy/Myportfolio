import Image from 'next/image'
import AnimatedText from './AnimatedText'

const projectsData = [
  {
    title: 'WESSEMBA',
    category: 'Web APP - MOBILE',
    image: '/images/Wee.png',
    link: 'http://www.cfge.ci',
    gradient: true
  },
  // {
  //   title: 'CFGE BENIN',
  //   category: 'Web APP',
  //   image: '/images/projet2.png',
  //   link: 'http://www.cifecbenin.net'
  // },
  {
    title: 'Le Roi des Designers',
    category: 'Web APP',
    image: '/images/projet3.png',
    link: 'http://www.leroidesdesigners.com'
  },
  {
    title: 'HOPOEN',
    category: 'Web APP',
    image: '/images/projet.jpg',
    link: 'https://www.hopenvios.com.ar/'
  },
  // {
  //   title: 'Tify Decor',
  //   category: 'Web APP',
  //   image: '/images/projet5.jpg',
  //   link: 'https://tifydecor.com/'
  // }
]

export const Projects = () => {
  return (
    <section className="pt-32 py-20 md:py-32 bg-white dark:bg-[#000000] transition-colors duration-300" id="projects">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12 md:mb-20">
          <AnimatedText as="h2" className="font-abel text-[48px] md:text-[64px] leading-[110%] tracking-[-0.01em] text-gray-900 dark:text-white mb-4">Projets Sélectionnés</AnimatedText>
          <AnimatedText as="p" className="font-labil text-lg md:text-2xl max-w-3xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Une collection de produits conçus et développés avec soin, centrés sur l'impact et la qualité.
          </AnimatedText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projectsData.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-black dark:to-[#0a0a0a] ring-1 ring-black/10 dark:ring-white/10 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative w-full aspect-[4/3]">
                <div className={`absolute -inset-[1px] ${project.gradient ? 'bg-gradient-to-br from-violet-500/30 via-fuchsia-500/30 to-cyan-400/30' : 'bg-transparent'} blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-70" />
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-labil text-white text-lg md:text-xl">{project.title}</h3>
                    <p className="text-gray-300 text-sm md:text-base">{project.category}</p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-black/70 text-gray-900 dark:text-white text-xs md:text-sm ring-1 ring-black/10 dark:ring-white/10">
                      Voir
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400">Production ready</span>
                </div>
                <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{index + 1}/{projectsData.length}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
} 