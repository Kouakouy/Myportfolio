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
  typingSpeedMs = 80,
  deletingSpeedMs = 40,
  pauseMs = 1200,
  className
}: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]

    if (!isDeleting) {
      if (displayed.length < currentWord.length) {
        const id = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1))
        }, typingSpeedMs)
        return () => clearTimeout(id)
      } else {
        const id = setTimeout(() => setIsDeleting(true), pauseMs)
        return () => clearTimeout(id)
      }
    } else {
      if (displayed.length > 0) {
        const id = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length - 1))
        }, deletingSpeedMs)
        return () => clearTimeout(id)
      } else {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }
    }
  }, [displayed, isDeleting, pauseMs, typingSpeedMs, deletingSpeedMs, words, wordIndex])

  return (
    <span className={className}>
      {displayed}
      <span className="inline-block w-[2px] h-[1em] align-[-0.1em] bg-gray-900 dark:bg-white ml-1 animate-pulse" />
    </span>
  )
}


