import { useState } from 'react'
import { education, experiences } from '@/data/portfolioData'

type EduFilter = 'all' | 'diplome' | 'formation' | 'certification'

const kindLabels: Record<EduFilter, string> = {
  all: 'Tout voir',
  diplome: 'Diplômes',
  formation: 'Formations',
  certification: 'Certifications',
}

const kindBadgeStyles = {
  diplome: 'bg-blue-500/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300 border-blue-500/20',
  formation: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 border-emerald-500/20',
  certification: 'bg-violet-500/10 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300 border-violet-500/20',
}

export const Experience = () => {
  const [eduFilter, setEduFilter] = useState<EduFilter>('all')

  const filteredEducation =
    eduFilter === 'all' ? education : education.filter((item) => item.kind === eduFilter)

  return (
    <section
      id="experience"
      className="section-shell bg-white dark:bg-[#0D1017] border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-emerald-400 mb-3">
            01 / Parcours & Formation
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-950 dark:text-white tracking-tight">
            Expériences professionnelles & cursus académique
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Un parcours construit entre projets internationaux, missions freelance, ingénierie produit et solide formation mathématique & informatique.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Timeline Expériences */}
          <div className="lg:col-span-7">
            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-white/15 space-y-8">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="relative rounded-2xl p-6 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-emerald-400/40 transition-colors"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full border-4 border-white dark:border-[#0D1017] ${
                      exp.current
                        ? 'bg-blue-600 dark:bg-emerald-400 ring-4 ring-blue-600/20 dark:ring-emerald-400/20'
                        : 'bg-slate-400 dark:bg-slate-500'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold text-lg sm:text-xl text-slate-950 dark:text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                            Récent / Actif
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-blue-600 dark:text-emerald-400 mt-0.5">
                        {exp.company} • <span className="text-slate-500 dark:text-slate-400 font-normal">{exp.location}</span>
                      </p>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-4">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/70 dark:border-white/10">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Diplômes, Formations & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl p-6 sm:p-7 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
                  Diplômes & Certifications
                </h3>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {(['all', 'diplome', 'formation', 'certification'] as EduFilter[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setEduFilter(kind)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      eduFilter === kind
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                        : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {kindLabels[kind]}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredEducation.map((item) => (
                  <div
                    key={`${item.title}-${item.institution}`}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0D1017] border border-slate-200/80 dark:border-white/10 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span
                        className={`inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                          kindBadgeStyles[item.kind]
                        }`}
                      >
                        {item.kind === 'diplome'
                          ? 'Diplôme'
                          : item.kind === 'formation'
                            ? 'Formation'
                            : 'Certification'}
                      </span>
                      <h4 className="font-semibold text-sm sm:text-base text-slate-950 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        {item.institution}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 pt-1">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
