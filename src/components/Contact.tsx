export const Contact = () => {
  return (
    <section className="pt-32 py-32" id="contact">
      <div className="container">
        <div className="flex flex-col items-center gap-12">
          <h2 className="title-xl">Let's talk!</h2>
          
          <a
            href="contact@christianjuniorbraffo.com"
            className="bg-black text-white rounded-[144px] px-8 py-8 hover:bg-gray-900 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="font-abel text-xl">contact@christianjuniorbraffo.com</span>
              <svg width="13" height="15" viewBox="0 0 13 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-[-135deg]">
                <path d="M6.5 14L6.5 1M6.5 14L1 8.5M6.5 14L12 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </a>
        </div>
      </div>

      <footer className="mt-32">
        <div className="container">
          <div className="flex justify-between items-center">
            <p className="body-base">2025 © — Portfolio by Christian Junior Braffot</p>
            <div className="flex gap-10">
              <a href="#" className="body-base hover:text-gray-600">Dribbble</a>
              <a href="#" className="body-base hover:text-gray-600">Instagram</a>
              <a href="#" className="body-base hover:text-gray-600">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
} 