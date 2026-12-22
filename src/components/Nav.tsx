import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { projects } from '../content'

export default function Nav() {
  return (
    <nav className="nav wrap" aria-label="Main">
      <Link to="/">Riley Blackwell</Link>
      <ProjectsMenu />
      <NavLink to="/skills">Skills</NavLink>
      <NavLink to="/resume">Resume</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  )
}

function ProjectsMenu() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()

  useEffect(() => setOpen(false), [key])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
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

  return (
    <div className="menu" ref={menu}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="projects-menu"
        onClick={() => setOpen(!open)}
      >
        Projects
        <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
          <path d="m1.5 1.5 4.5 4.5 4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <ul id="projects-menu" hidden={!open}>
        {projects.map(({ path, name, summary }) => (
          <li key={path}>
            <NavLink to={path} onClick={() => setOpen(false)}>
              {name}{' '}
              <span>{summary}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
