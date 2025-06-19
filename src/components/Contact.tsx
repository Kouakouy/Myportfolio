export const Contact = () => {
  return (
    <section className="pt-32 py-32" id="contact">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center gap-8 md:gap-12 text-center">
          <h2 className="title-lg md:title-xl text-gray-900 dark:text-white transition-colors duration-300">
            Let's talk!
          </h2>
          
          <a
            href="mailto:contact@christianjuniorbraffo.com"
            className="bg-black dark:bg-white text-white dark:text-black rounded-full md:rounded-[144px] px-6 md:px-8 py-6 md:py-8 hover:bg-gray-900 dark:hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <span className="font-abel text-lg md:text-xl">
                contact@christianjuniorbraffo.com
              </span>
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
        </div>
      </div>

      <footer className="mt-20 md:mt-32 border-t border-gray-200 dark:border-gray-800 pt-8 md:pt-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
            <p className="body-base text-center md:text-left text-gray-600 dark:text-gray-400">
              2025 © — Portfolio by Christian Junior Braffo
            </p>
            <div className="flex gap-6 md:gap-10">
              <a 
                href="#" 
                className="body-base hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:scale-105 transform"
              >
                Dribbble
              </a>
              <a 
                href="#" 
                className="body-base hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:scale-105 transform"
              >
                Instagram
              </a>
              <a 
                href="#" 
                className="body-base hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:scale-105 transform"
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