import { useEffect, useState } from 'react'

type TypewriterProps = {
  words: string[]
  typingSpeedMs?: number
  deletingSpeedMs?: number
  pauseMs?: number
  className?: string
}

export default function Typewriter({
  words,
  typingSpeedMs = 70,
  deletingSpeedMs = 35,
  pauseMs = 1500,
  className = '',
}: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState(words[0] ?? '')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length] ?? ''

    if (!isDeleting) {
      if (displayed.length < currentWord.length) {
        const id = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1))
        }, typingSpeedMs)
        return () => clearTimeout(id)
      }
      const id = setTimeout(() => setIsDeleting(true), pauseMs)
      return () => clearTimeout(id)
    }

    if (displayed.length > 0) {
      const id = setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length - 1))
      }, deletingSpeedMs)
      return () => clearTimeout(id)
    }

    setIsDeleting(false)
    setWordIndex((prev) => (prev + 1) % words.length)
  }, [displayed, isDeleting, pauseMs, typingSpeedMs, deletingSpeedMs, words, wordIndex])

  return (
    <span className={`inline-flex items-center ${className}`} aria-live="polite">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-[0.95em] bg-blue-600 dark:bg-emerald-400 ml-1.5 animate-pulse"
      />
    </span>
  )
}
