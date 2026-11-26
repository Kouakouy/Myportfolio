import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { projects, ProjectItem } from '@/data/portfolioData'
import { getLenisInstance } from '@/lib/scroll'

type ProjectFilter = 'all' | 'web' | 'mobile'

export const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!selectedProject) return

    const lenis = getLenisInstance()
    lenis?.stop()

    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    modalRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      lenis?.start()
    }
  }, [selectedProject])

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  const counts = {
    all: projects.length,
    web: projects.filter((p) => p.category === 'web').length,
    mobile: projects.filter((p) => p.category === 'mobile').length,
  }

  return (
    <section
      id="projects"
      className="section-shell bg-[#FAF9F6] dark:bg-[#090B10] border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-emerald-400 mb-3">
              02 / Projets Réalisés
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-950 dark:text-white tracking-tight">
              Applications Web & Mobile conçues pour l&apos;impact
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Des marketplaces créatives aux applications mobiles EdTech avec synchronisation hors ligne et intelligence artificielle.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Tous (${counts.all})` },
                { id: 'web', label: `Web & Marketplace (${counts.web})` },
                { id: 'mobile', label: `Mobile Flutter (${counts.mobile})` },
              ] as { id: ProjectFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-[#111520] border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Visual Area */}
              <div
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                aria-label={`Voir les détails du projet ${project.title}`}
                className={`relative aspect-[16/11] w-full overflow-hidden ${
                  project.imageFit === 'contain' ? 'bg-[#D6D7E2]' : 'bg-slate-100 dark:bg-slate-900'
                } cursor-pointer`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={`${
                    project.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
                  } ${
                    project.imagePosition === 'top' ? 'object-top' : 'object-center'
                  } transition-transform duration-500 group-hover:scale-105`}
                />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-slate-950/75 text-white backdrop-blur-md border border-white/15">
                    {project.typeLabel}
                  </span>
                  {project.featured && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-500/90 text-slate-950 font-semibold">
                      Projet CV
                    </span>
                  )}
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-600 dark:text-emerald-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <span>Étude & fonctionnalités</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <span>Site</span>
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            data-lenis-prevent
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-white/15 shadow-2xl focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Close Button */}
            <div className="sticky top-4 z-20 h-0 overflow-visible flex justify-end pr-4 pointer-events-none">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fermer la fenêtre"
                className="pointer-events-auto w-9 h-9 rounded-full bg-slate-950/80 text-white hover:bg-slate-950 flex items-center justify-center border border-white/20 shadow-lg"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Top Visual */}
            <div
              className={`relative h-64 sm:h-80 w-full overflow-hidden ${
                selectedProject.imageFit === 'contain' ? 'bg-[#D6D7E2]' : 'bg-slate-900'
              }`}
            >
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className={`${
                  selectedProject.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                } ${
                  selectedProject.imagePosition === 'top' ? 'object-top' : 'object-center'
                }`}
              />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-block font-mono text-xs text-blue-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  {selectedProject.typeLabel}
                </span>
                <h3
                  id="modal-project-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-slate-950 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.valueAdded && (
                <div className="rounded-2xl p-4 bg-blue-50/80 dark:bg-emerald-500/10 border border-blue-200/70 dark:border-emerald-400/20">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-emerald-300 mb-1">
                    Valeur ajoutée
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-200">
                    {selectedProject.valueAdded}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                  Fonctionnalités principales
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/[0.03] p-3 rounded-xl border border-slate-200/70 dark:border-white/10"
                    >
                      <svg
                        className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                  Stack technique
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-end gap-3">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
                  >
                    <span>Visiter le site</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
