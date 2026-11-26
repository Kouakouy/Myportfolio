import { NextPageContext } from 'next'
import { ErrorProps } from 'next/error'

function Error({ statusCode }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] dark:bg-[#090B10] px-4">
      <div className="text-center max-w-md mx-auto">
        <h1 className="font-display text-6xl font-bold text-slate-950 dark:text-white mb-4">
          {statusCode || '500'}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          {statusCode
            ? `Une erreur ${statusCode} s'est produite sur le serveur.`
            : "Une erreur s'est produite côté client."}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Recharger la page
        </button>
      </div>
    </div>
  )
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}

export default Error
