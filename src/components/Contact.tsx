import AnimatedText from './AnimatedText'

export const Contact = () => {
  return (
    <section className="pt-32 py-32 bg-white dark:bg-black" id="contact">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center gap-8 md:gap-12 text-center">
          <AnimatedText as="h2" className="title-lg md:title-xl text-gray-900 dark:text-white transition-colors duration-300">
            Parlons de votre projet !
          </AnimatedText>
          
          <a
            href="mailto:contact@kouakouesperance.com"
            className="bg-black dark:bg-white text-white dark:text-black rounded-full md:rounded-[144px] px-6 md:px-8 py-6 md:py-8 hover:bg-gray-900 dark:hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <AnimatedText as="span" className="font-abel text-lg md:text-xl">
                contact@kouakouesperance.com
              </AnimatedText>
              <svg 
                width="13" 
                height="15" 
                viewBox="0 0 13 15" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                className="rotate-[-135deg] flex-shrink-0"
              >
                <path 
                  d="M6.5 14L6.5 1M6.5 14L1 8.5M6.5 14L12 8.5" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </a>
          
          {/* Informations supplémentaires */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full max-w-4xl">
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
              <p className="text-gray-600 dark:text-gray-300">contact@kouakouesperance.com</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Localisation</h3>
              <p className="text-gray-600 dark:text-gray-300">Côte d'Ivoire</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Disponibilité</h3>
              <p className="text-gray-600 dark:text-gray-300">Disponible pour vos projets</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 md:mt-32 border-t border-gray-200 dark:border-gray-800 pt-8 md:pt-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
            <p className="body-base text-center md:text-left text-gray-600 dark:text-gray-400">
              2025 © — Portfolio by KOUAKOU ESPERANCE YANNICK
            </p>
            <div className="flex gap-6 md:gap-10">
              <a 
                href="https://web.facebook.com/profile.php?id=61573155691965" 
                className="body-base hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:scale-105 transform"
                target="_blank" rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a 
                href="https://www.linkedin.com/in/christian-junior-braffo-/" 
                className="body-base hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:scale-105 transform"
                target="_blank" rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
} 