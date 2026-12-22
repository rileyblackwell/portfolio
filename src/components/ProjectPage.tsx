import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { projects } from '../content'
import usePageTitle from './usePageTitle'

type Props = { title: string; intro: string; actions?: ReactNode; children: ReactNode }

/** The heading every project page opens with, its content, and a link to the next project. */
export default function ProjectPage({ title, intro, actions, children }: Props) {
  usePageTitle(`${title}, by Riley Blackwell`)
  const { pathname } = useLocation()
  const next = projects[(projects.findIndex(({ path }) => path === pathname) + 1) % projects.length]

  return (
    <main>
      <header className="hero wrap">
        <h1>{title}</h1>
        <div className="stack">
          <p className="intro">{intro}</p>
          {actions && <div className="buttons">{actions}</div>}
        </div>
      </header>
      {children}
      <p className="wrap next">
        Next project <Link to={next.path}>{next.name}</Link>
      </p>
    </main>
  )
}
