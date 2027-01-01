import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { projects } from '../content'

const PAGES = [
  { path: '/skills', name: 'Skills' },
  { path: '/resume', name: 'Resume' },
  { path: '/contact', name: 'Contact' },
]

/**
 * One panel hangs under the bar. The Projects button opens it on wide screens, where it holds the
 * projects. The Menu button opens it on phones, where it holds every page.
 */
export default function Nav() {
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const openedBy = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()

  useEffect(() => setOpen(false), [key])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      openedBy.current?.focus()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const toggle = {
    type: 'button' as const,
    'aria-expanded': open,
    'aria-controls': 'nav-panel',
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      openedBy.current = event.currentTarget
      setOpen(!open)
    },
  }
  const close = () => setOpen(false)

  return (
    <nav className="nav" aria-label="Main" ref={nav}>
      <div className="wrap nav-bar">
        <Link className="nav-name" to="/">Riley Blackwell</Link>
        <div className="nav-links">
          <button {...toggle}>
            Projects
            <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
              <path d="m1.5 1.5 4.5 4.5 4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          {PAGES.map(({ path, name }) => <NavLink key={path} to={path}>{name}</NavLink>)}
        </div>
        <button className="nav-toggle" {...toggle}>
          {open ? 'Close' : 'Menu'}
          <span className="nav-icon" />
        </button>
      </div>
      <div className="nav-panel" id="nav-panel" hidden={!open}>
        <div className="wrap">
          <p className="nav-heading">Projects</p>
          <ul className="nav-projects">
            {projects.map(({ path, name, summary, picture }) => (
              <li key={path}>
                <NavLink to={path} onClick={close}>
                  <img src={picture} width={768} height={480} alt="" />
                  <span>
                    <strong>{name}</strong>{' '}
                    <span className="muted">{summary}</span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="nav-pages">
            {PAGES.map(({ path, name }) => (
              <li key={path}><NavLink to={path} onClick={close}>{name}</NavLink></li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
