import Link from 'next/link'
import Head from 'next/head'
import { profile } from '@/data/portfolioData'

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 - Page non trouvée | {profile.fullName}</title>
        <meta name="description" content="Page non trouvée" />
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] dark:bg-[#090B10] px-4">
        <div className="text-center max-w-md mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-emerald-400 mb-3">
            Erreur 404
          </p>
          <h1 className="font-display text-7xl sm:text-8xl font-bold text-slate-950 dark:text-white mb-4">
            404
          </h1>
          <h2 className="font-display text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-3">
            Page non trouvée
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </>
  )
}
