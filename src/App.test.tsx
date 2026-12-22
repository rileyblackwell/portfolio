import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { projects } from './content'

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  window.scrollTo = vi.fn()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
const menuButton = () => screen.getByRole('button', { name: 'Projects' })
const heading = () => screen.getByRole('heading', { level: 1 }).textContent

test('the Projects menu opens every project page and closes again', () => {
  open('/')
  for (const { name, summary } of projects) {
    fireEvent.click(menuButton())
    fireEvent.click(screen.getByRole('link', { name: `${name} ${summary}` }))
    expect(heading()).toBe(name)
    expect(document.title).toContain(name)
    expect(menuButton().getAttribute('aria-expanded')).toBe('false')
  }
})

test('Escape and clicking elsewhere close the Projects menu', () => {
  open('/')
  fireEvent.click(menuButton())
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(menuButton().getAttribute('aria-expanded')).toBe('false')
  expect(document.activeElement).toBe(menuButton())

  fireEvent.click(menuButton())
  fireEvent.pointerDown(document.body)
  expect(menuButton().getAttribute('aria-expanded')).toBe('false')
})

test('the menu opens the Skills page', () => {
  open('/')
  fireEvent.click(screen.getByRole('link', { name: 'Skills' }))
  expect(heading()).toBe('Skills')
  expect(document.title).toContain('Skills')
})

test('an unknown address offers a way home', () => {
  open('/nope')
  fireEvent.click(screen.getByRole('link', { name: 'Go to the home page' }))
  expect(heading()).toContain('Full-stack software engineer')
})
