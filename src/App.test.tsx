import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { links, projects } from './content'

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

test('on a phone the Menu button lists every page and closes after a choice', () => {
  open('/')
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
  const panel = document.getElementById('nav-panel')!
  const paths = within(panel).getAllByRole('link').map((link) => link.getAttribute('href'))
  expect(paths).toEqual([...projects.map(({ path }) => path), '/skills', '/resume', '/contact'])
  fireEvent.click(within(panel).getByRole('link', { name: 'Skills' }))
  expect(heading()).toBe('Skills')
  expect(panel.hidden).toBe(true)
})

test('the menu opens the contact page, which has every way to reach Riley', () => {
  open('/')
  fireEvent.click(screen.getByRole('link', { name: 'Contact' }))
  expect(document.title).toBe('Contact Riley Blackwell')
  const addresses = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
  for (const address of [`mailto:${links.email}`, links.github, links.linkedin]) {
    expect(addresses.filter((href) => href === address)).toHaveLength(1)
  }
})

test('the email address can be copied', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  open('/contact')
  fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
  await screen.findByText('Copied')
  expect(writeText).toHaveBeenCalledWith(links.email)
})

test('the menu opens the Skills page', () => {
  open('/')
  fireEvent.click(screen.getByRole('link', { name: 'Skills' }))
  expect(heading()).toBe('Skills')
  expect(document.title).toContain('Skills')
})

test('the menu opens the resume, which can be printed and leaves out the phone number', () => {
  const print = vi.fn()
  vi.stubGlobal('print', print)
  open('/')
  fireEvent.click(screen.getByRole('link', { name: 'Resume' }))
  expect(document.title).toContain('Resume')
  for (const section of ['Profile', 'Projects', 'Skills', 'Education', 'Leadership & Involvement']) {
    screen.getByRole('heading', { level: 2, name: section })
  }
  expect(document.body.textContent).not.toMatch(/\(\d{3}\)|\b\d{5}\b/)
  fireEvent.click(screen.getByRole('button', { name: 'Print or save as PDF' }))
  expect(print).toHaveBeenCalled()
})

test('the footer has the contact links', () => {
  open('/')
  const footer = within(screen.getByRole('contentinfo'))
  const addresses = footer.getAllByRole('link').map((link) => link.getAttribute('href'))
  expect(addresses).toEqual(['/', `mailto:${links.email}`, links.github, links.linkedin])
})

test('an unknown address offers a way home', () => {
  open('/nope')
  fireEvent.click(screen.getByRole('link', { name: 'Go to the home page' }))
  expect(heading()).toContain('Full-stack software engineer')
})
