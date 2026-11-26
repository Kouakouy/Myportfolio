import { useState } from 'react'
import { profile } from '@/data/portfolioData'

export const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback if clipboard API is unavailable
    }
  }

  return (
    <section
      id="contact"
      className="section-shell pb-12 bg-[#FAF9F6] dark:bg-[#090B10] border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlight CTA Card */}
        <div className="relative rounded-[32px] p-8 sm:p-12 md:p-16 overflow-hidden bg-slate-950 dark:bg-[#111520] text-white border border-slate-800 dark:border-white/10 shadow-2xl">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              04 / Contact
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
              Parlons de votre prochain projet web ou mobile
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Disponible pour collaborer sur des applications React, Next.js, Flutter, React Native ou des architectures backend sur mesure.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={profile.socials.email}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-semibold text-sm sm:text-base transition-all"
              >
                <span>Envoyer un email</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-mono text-xs sm:text-sm transition-all"
              >
                <span>{copied ? 'Email copié !' : profile.email}</span>
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {copied ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <a
            href={profile.socials.email}
            className="rounded-2xl p-5 bg-white dark:bg-[#111520] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-emerald-400/40 transition-colors"
          >
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email</p>
            <p className="font-semibold text-sm sm:text-base text-slate-950 dark:text-white mt-1.5 break-all">
              {profile.email}
            </p>
          </a>

          <a
            href={profile.phoneHref}
            className="rounded-2xl p-5 bg-white dark:bg-[#111520] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-emerald-400/40 transition-colors"
          >
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Téléphone</p>
            <p className="font-semibold text-sm sm:text-base text-slate-950 dark:text-white mt-1.5">
              {profile.phone}
            </p>
          </a>

          <div className="rounded-2xl p-5 bg-white dark:bg-[#111520] border border-slate-200/90 dark:border-white/10">
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Localisation</p>
            <p className="font-semibold text-sm sm:text-base text-slate-950 dark:text-white mt-1.5">
              {profile.location}
            </p>
          </div>

          <div className="rounded-2xl p-5 bg-white dark:bg-[#111520] border border-slate-200/90 dark:border-white/10">
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Disponibilité</p>
            <p className="font-semibold text-sm sm:text-base text-emerald-600 dark:text-emerald-400 mt-1.5">
              {profile.availability}
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <p>
            © 2026 — <span className="font-semibold text-slate-900 dark:text-white">{profile.fullName}</span> • Développeur Fullstack Web & Mobile
          </p>
          <div className="flex items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href={profile.socials.email}
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
