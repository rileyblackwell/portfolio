import { Link } from 'react-router'

type Props = {
  id?: string
  title: string
  text: string
  path: string
  action: string
  /** The running app, for projects that have one. */
  live?: { href: string; label: string }
  image: { src: string; width: number; height: number; alt: string }
}

/** A project on the home page: its picture, then its name, a short description and its links. */
export default function ProjectPreview({ id, title, text, path, action, live, image }: Props) {
  return (
    <section className="section wrap split split-center" id={id}>
      <img className="photo" loading="lazy" {...image} />
      <div className="stack">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <div className="buttons">
          <Link className="button" to={path}>{action}</Link>
          {live && <a className="button button-quiet" href={live.href}>{live.label}</a>}
        </div>
      </div>
    </section>
  )
}
