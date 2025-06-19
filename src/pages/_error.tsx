import { NextPageContext } from 'next'
import { ErrorProps } from 'next/error'

function Error({ statusCode }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
          {statusCode || '500'}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          {statusCode
            ? `Une erreur ${statusCode} s'est produite sur le serveur`
            : 'Une erreur s\'est produite côté client'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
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