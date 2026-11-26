import { useEffect, useRef, MouseEvent } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Typewriter from './Typewriter'
import { SpotlightCard } from './SpotlightCard'
import { keyMetrics, profile } from '@/data/portfolioData'
import { scrollToSection } from '@/lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const portraitWrapRef = useRef<HTMLDivElement>(null)
  const magneticBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from('.hero-badge', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        clearProps: 'transform,opacity',
      })
        .from(
          '.hero-line-inner',
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.35',
        )
        .from(
          '.hero-stagger',
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.45',
        )
        .from(
          '.hero-portrait-card',
          {
            scale: 0.94,
            y: 28,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.65',
        )

      // Ambient orb scroll parallax
      gsap.to('.hero-orb-top', {
        y: -90,
        x: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-orb-bottom', {
        y: 80,
        x: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Metric counters
      section.querySelectorAll<HTMLElement>('.hero-count').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const suffix = el.dataset.suffix || ''
        if (!target) return
        const state = { val: 0 }
        gsap.to(state, {
          val: target,
          duration: 1.4,
          delay: 0.45,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(state.val)}${suffix}`
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  // Smooth 3D tilt on portrait frame
  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = portraitWrapRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(el, {
      rotateY: relX * 10,
      rotateX: -relY * 10,
      transformPerspective: 1000,
      duration: 0.4,
      ease: 'power2.out',
    })
  }

  const handlePortraitLeave = () => {
    const el = portraitWrapRef.current
    if (!el) return
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    })
  }

  // Magnetic primary CTA
  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = btn.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22
    gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' })
  }

  const handleMagneticLeave = () => {
    const btn = magneticBtnRef.current
    if (!btn) return
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' })
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#FAF9F6] dark:bg-[#090B10]"
    >
      {/* Architectural Grid & Parallax Orbs */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80" />
      <div className="hero-orb-top pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-blue-500/12 dark:bg-emerald-500/12 blur-[120px]" />
      <div className="hero-orb-bottom pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-sky-400/12 dark:bg-blue-600/12 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-badge inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                {profile.availability}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <div className="overflow-hidden">
                <p className="hero-line-inner font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-blue-600 dark:text-emerald-400">
                  Portfolio — Ingénierie Web & Mobile
                </p>
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl xl:text-[68px] leading-[1.06] tracking-tight text-slate-950 dark:text-white">
                <span className="block overflow-hidden">
                  <span className="hero-line-inner block">{profile.lastName}</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line-inner block bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 dark:from-sky-400 dark:via-emerald-400 dark:to-teal-300 bg-clip-text text-transparent">
                    {profile.firstName}
                  </span>
                </span>
              </h1>
              <div className="hero-stagger pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-display text-xl sm:text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-200 min-h-[2.5rem]">
                <span>Développeur</span>
                <Typewriter
                  words={profile.rolesAnimated}
                  className="text-blue-600 dark:text-emerald-400 font-semibold"
                />
              </div>
            </div>

            <p className="hero-stagger text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              {profile.bio}
            </p>

            {/* Magnetic & Action CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <button
                ref={magneticBtnRef}
                type="button"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-semibold text-sm sm:text-base shadow-lg shadow-slate-900/10 dark:shadow-white/10 transition-colors duration-200"
              >
                <span>Découvrir mes projets</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 font-medium text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg
                  className="w-4 h-4 text-blue-600 dark:text-emerald-400 transition-transform duration-200 group-hover:translate-y-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Télécharger mon CV</span>
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={profile.socials.email}
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-emerald-400 transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="font-mono">{profile.email}</span>
              </a>

              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-emerald-400 transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-mono">{profile.phone}</span>
              </a>

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-emerald-400 transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span className="font-mono">GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Portrait Frame */}
          <div className="lg:col-span-5 hero-portrait-card">
            <div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="relative max-w-[380px] sm:max-w-[420px] mx-auto will-change-transform"
            >
              <div className="pointer-events-none absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-blue-600/70 dark:border-emerald-400/70 rounded-tl-xl" />
              <div className="pointer-events-none absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-blue-600/70 dark:border-emerald-400/70 rounded-br-xl" />

              <div className="relative rounded-3xl p-2.5 bg-white dark:bg-[#111520] border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-900/10 dark:shadow-black/50">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src="/images/profile.jpg"
                    alt="Portrait de Kouakou Espérance Yannick"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                        Priviapps • France
                      </p>
                      <p className="text-sm font-semibold text-white">
                        Fullstack Web & Mobile
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/15 text-white backdrop-blur-md border border-white/20">
                      Next.js / Flutter
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badge with gentle levitation */}
              <div className="animate-float-slow hidden sm:flex items-center gap-3 absolute -left-8 top-10 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-[#151A28]/95 border border-slate-200 dark:border-white/10 shadow-lg backdrop-blur-md">
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 dark:bg-emerald-400/15 flex items-center justify-center text-blue-600 dark:text-emerald-400 font-mono text-xs font-bold">
                  M2
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Master Algèbre</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Rigueur analytique</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Bento Bar */}
        <div className="hero-stagger mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {keyMetrics.map((metric, idx) => (
            <SpotlightCard
              key={metric.label}
              className="rounded-2xl p-5 bg-white/90 dark:bg-[#111520]/90 border border-slate-200/80 dark:border-white/10 shadow-sm hover:border-blue-500/40 dark:hover:border-emerald-400/40 transition-colors"
            >
              <p className="font-display font-bold text-2xl sm:text-3xl text-slate-950 dark:text-white">
                {idx === 0 ? (
                  <span className="hero-count" data-count="4" data-suffix="+ ans">
                    {metric.value}
                  </span>
                ) : (
                  metric.value
                )}
              </p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-1">
                {metric.label}
              </p>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1">
                {metric.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
