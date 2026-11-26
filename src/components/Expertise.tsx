import { useState } from 'react'
import Image from 'next/image'
import { interests, skillGroups, strengths, techLogos, TechToolItem } from '@/data/portfolioData'

type ToolFilter = 'all' | TechToolItem['category']

const toolTabs: { id: ToolFilter; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'frontend', label: 'Web Frontend' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'devops', label: 'DevOps & Outils' },
]

export const Expertise = () => {
  const [toolFilter, setToolFilter] = useState<ToolFilter>('all')

  const filteredTools =
    toolFilter === 'all' ? techLogos : techLogos.filter((tool) => tool.category === toolFilter)

  return (
    <section
      id="expertise"
      className="section-shell bg-white dark:bg-[#0D1017] border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-emerald-400 mb-3">
            03 / Compétences & Atouts
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-950 dark:text-white tracking-tight">
            Stack technique, architecture & savoir-être
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Une maîtrise transversale du cycle de vie logiciel : du design d’interface au mobile multiplateforme, jusqu’aux APIs et au déploiement CI/CD.
          </p>
        </div>

        {/* 4 Technical Competency Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-3xl p-6 sm:p-7 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-emerald-400/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
                  {group.title}
                </h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-blue-600 dark:text-emerald-400">
                  {group.badge}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                {group.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D1017] text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full Visual Tech Tools Wall */}
        <div className="mb-16 rounded-3xl p-6 sm:p-8 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white">
                Outils & Écosystème au quotidien ({filteredTools.length})
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Flutter, Dart, React Native, Next.js, Node.js, Laravel, Docker, Bases de données et CI/CD
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {toolTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setToolFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    toolFilter === tab.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm'
                      : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {filteredTools.map((tool) => (
              <div
                key={`${tool.category}-${tool.name}`}
                className="group flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl bg-white dark:bg-[#0D1017] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/50 dark:hover:border-emerald-400/50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white p-2 flex items-center justify-center ring-1 ring-slate-200/70 dark:ring-white/20 overflow-hidden">
                  <div className={`relative w-full h-full ${tool.padded ? 'scale-[1.35]' : ''}`}>
                    <Image
                      src={tool.src}
                      alt={tool.name}
                      fill
                      className="object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-center text-slate-800 dark:text-slate-200">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Atouts & Intérêts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-9">
            <h3 className="font-display font-bold text-2xl text-slate-950 dark:text-white mb-6">
              Atouts professionnels
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {strengths.map((item, idx) => (
                <div
                  key={item.title}
                  className={`rounded-2xl p-5 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10 ${
                    idx === strengths.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-emerald-400 shrink-0" />
                    <h4 className="font-display font-semibold text-base text-slate-950 dark:text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-2xl text-slate-950 dark:text-white mb-6">
              Centres d&apos;intérêt
            </h3>
            <div className="space-y-4">
              {interests.map((interest) => (
                <div
                  key={interest.label}
                  className="rounded-2xl p-5 bg-[#FAF9F6] dark:bg-[#131824] border border-slate-200/90 dark:border-white/10"
                >
                  <p className="font-display font-semibold text-base text-slate-950 dark:text-white">
                    {interest.label}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {interest.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
