import { useEffect, useState } from 'react'

export function useTypingEffect(phrases: string[], typingSpeed = 55, pauseMs = 1600) {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    const phrase = phrases[phraseIndex % phrases.length]
    const timeouts: number[] = []
    let i = 0

    const clearAll = () => {
      for (const t of timeouts) window.clearTimeout(t)
    }

    const step = () => {
      if (i <= phrase.length) {
        setText(phrase.slice(0, i))
        i += 1
        timeouts.push(window.setTimeout(step, typingSpeed))
      } else {
        timeouts.push(
          window.setTimeout(() => {
            setPhraseIndex((p) => (p + 1) % phrases.length)
          }, pauseMs),
        )
      }
    }

    const startId = window.setTimeout(() => {
      setText('')
      step()
    }, 0)
    timeouts.push(startId)
    return clearAll
  }, [phraseIndex, phrases, pauseMs, typingSpeed])

  return text
}
