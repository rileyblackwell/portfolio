import { useCallback, useEffect, useRef, useState } from 'react'

export const LETTERS = 5
const BITS = 8
/** A greeting, one word at a time. The spaces center I'M on the board. */
const WORDS = ['HELLO', " I'M ", 'RILEY', "LET'S", 'BUILD']
const START_MS = 500
const BIT_MS = 42
const HOLD_MS = 1500

const toBytes = (word: string) =>
  Array.from(word.padEnd(LETTERS, ' '), (char) => char.charCodeAt(0))

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)')

/**
 * Five bytes, one per letter. Words are clocked in one bit at a time, most
 * significant bit first, and the next word follows while `running` is true.
 */
export function useBreadboard() {
  const [bytes, setBytes] = useState(() => toBytes(WORDS[0]))
  const [loadingLetter, setLoadingLetter] = useState<number | null>(null)
  const [running, setRunning] = useState(() => !reducedMotion().matches)
  const [typed, setTyped] = useState('')
  const timer = useRef<number>(undefined)
  const wordIndex = useRef(0)

  const halt = useCallback(() => {
    window.clearTimeout(timer.current)
    setLoadingLetter(null)
  }, [])

  const load = useCallback((word: string, onDone?: () => void) => {
    window.clearTimeout(timer.current)
    const target = toBytes(word)
    if (reducedMotion().matches) {
      setBytes(target)
      return
    }
    let position = 0
    const step = () => {
      if (position === LETTERS * BITS) {
        setLoadingLetter(null)
        onDone?.()
        return
      }
      const letter = Math.floor(position / BITS)
      const mask = 1 << (BITS - 1 - (position % BITS))
      setLoadingLetter(letter)
      setBytes((current) =>
        current.map((byte, i) => (i === letter ? (byte & ~mask) | (target[i] & mask) : byte)),
      )
      position += 1
      timer.current = window.setTimeout(step, BIT_MS)
    }
    step()
  }, [])

  const cycle = useCallback(() => {
    load(WORDS[wordIndex.current], () => {
      wordIndex.current = (wordIndex.current + 1) % WORDS.length
      timer.current = window.setTimeout(cycle, HOLD_MS)
    })
  }, [load])

  useEffect(() => {
    const motion = reducedMotion()
    if (!motion.matches) {
      setBytes(Array(LETTERS).fill(0))
      timer.current = window.setTimeout(cycle, START_MS)
    }
    const onChange = () => {
      if (!motion.matches) return
      halt()
      setRunning(false)
    }
    motion.addEventListener('change', onChange)
    return () => {
      motion.removeEventListener('change', onChange)
      window.clearTimeout(timer.current)
    }
  }, [cycle, halt])

  const toggleRunning = () => {
    if (running) {
      halt()
      setRunning(false)
      return
    }
    setTyped('')
    if (reducedMotion().matches) {
      // No animation: each press shows the next word.
      wordIndex.current = (wordIndex.current + 1) % WORDS.length
      load(WORDS[wordIndex.current])
      return
    }
    setRunning(true)
    cycle()
  }

  const spell = (text: string) => {
    const word = text.toUpperCase().replace(/’/g, "'").replace(/[^A-Z0-9' ]/g, '').slice(0, LETTERS)
    setTyped(word)
    setRunning(false)
    load(word)
  }

  const flipBit = (letter: number, bit: number) => {
    halt()
    setRunning(false)
    setBytes((current) => current.map((byte, i) => (i === letter ? byte ^ (1 << bit) : byte)))
  }

  return { bytes, loadingLetter, running, typed, toggleRunning, spell, flipBit }
}
