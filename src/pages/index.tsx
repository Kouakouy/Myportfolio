import Head from 'next/head'
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Experience } from '@/components/Experience'
import { Projects } from '@/components/Projects'
import { Expertise } from '@/components/Expertise'
import { Contact } from '@/components/Contact'
import { profile } from '@/data/portfolioData'
import { setLenisInstance } from '@/lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.085,
      touchMultiplier: 1.5,
    })
    setLenisInstance(lenis)

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const handleLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleLoad)

    return () => {
      window.removeEventListener('load', handleLoad)
      gsap.ticker.remove(tick)
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Head>
        <title>{profile.fullName} — Développeur Fullstack Web & Mobile</title>
        <meta
          name="description"
          content="Portfolio de KOUAKOU ESPÉRANCE YANNICK, Développeur Fullstack Web & Mobile (React, Next.js, Flutter, React Native, Node.js, Laravel) basé à Abidjan, Côte d'Ivoire."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logo.svg" type="image/svg+xml" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Experience />
          <Projects />
          <Expertise />
          <Contact />
        </main>
      </div>
    </>
  )
}
