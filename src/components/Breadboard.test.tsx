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

test('spells RILEY, then moves on to the next word', () => {
  render(<Breadboard />)
  wait(500 + 41 * 42)
  expect(word()).toBe('RILEY')
  wait(3600 + 41 * 42)
  expect(word()).toBe('IMAGI')
})

test('pausing stops the words from changing', () => {
  render(<Breadboard />)
  wait(2500)
  fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
  wait(20000)
  expect(word()).toBe('RILEY')
  expect(screen.getByRole('button', { name: 'Play' })).toBeTruthy()
})

test('spells a typed word and leaves it there', () => {
  render(<Breadboard />)
  fireEvent.change(screen.getByLabelText('Spell a word'), { target: { value: 'hi-5' } })
  wait(20000)
  expect(word()).toBe('HI5')
})

test('tapping a light flips that bit', () => {
  render(<Breadboard />)
  wait(2500)
  // R is 01010010, and setting its lowest bit gives S.
  fireEvent.click(screen.getByRole('button', { name: 'Letter 1, bit 0' }))
  wait(20000)
  expect(word()).toBe('SILEY')
})

test('does not animate when the visitor prefers reduced motion', () => {
  reduceMotion = true
  render(<Breadboard />)
  expect(word()).toBe('RILEY')
  wait(20000)
  expect(word()).toBe('RILEY')
  fireEvent.click(screen.getByRole('button', { name: 'Play' }))
  expect(word()).toBe('IMAGI')
})
