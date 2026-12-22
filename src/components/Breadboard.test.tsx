import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import Breadboard from './Breadboard'

let reduceMotion = false

beforeEach(() => {
  reduceMotion = false
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({
    matches: reduceMotion,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const word = () =>
  Array.from(document.querySelectorAll('.display'), (el) => el.textContent).join('')
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))

test('plays the greeting word by word, then starts again', () => {
  render(<Breadboard />)
  wait(500 + 41 * 42)
  for (const next of ['HELLO', "I'M", 'RILEY', "LET'S", 'BUILD', 'HELLO']) {
    expect(word()).toBe(next)
    wait(2500 + 41 * 42)
  }
})

test('pausing stops the words from changing', () => {
  render(<Breadboard />)
  wait(2500)
  fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
  wait(20000)
  expect(word()).toBe('HELLO')
  expect(screen.getByRole('button', { name: 'Play' })).toBeTruthy()
})

test('spells a typed word and leaves it there', () => {
  render(<Breadboard />)
  fireEvent.change(screen.getByLabelText('Spell a word'), { target: { value: 'hi-5' } })
  wait(20000)
  expect(word()).toBe('HI5')
})

test('spells an apostrophe, including the curly one phones type', () => {
  render(<Breadboard />)
  fireEvent.change(screen.getByLabelText('Spell a word'), { target: { value: 'it’s' } })
  wait(20000)
  expect(word()).toBe("IT'S")
})

test('tapping a light flips that bit', () => {
  render(<Breadboard />)
  wait(2500)
  // H is 01001000, and setting its lowest bit gives I.
  fireEvent.click(screen.getByRole('button', { name: 'Letter 1, bit 0' }))
  wait(20000)
  expect(word()).toBe('IELLO')
})

test('does not animate when the visitor prefers reduced motion', () => {
  reduceMotion = true
  render(<Breadboard />)
  expect(word()).toBe('HELLO')
  wait(20000)
  expect(word()).toBe('HELLO')
  fireEvent.click(screen.getByRole('button', { name: 'Play' }))
  expect(word()).toBe("I'M")
})
