import { Link } from 'react-router'

type Props = {
  id?: string
  title: string
  text: string
  path: string
  action: string
  image: { src: string; width: number; height: number; alt: string }
}

/** A project on the home page: its picture, then its name, a short description and a link. */
export default function ProjectPreview({ id, title, text, path, action, image }: Props) {
  return (
    <section className="section wrap split split-center" id={id}>
      <img className="photo" loading="lazy" {...image} />
      <div className="stack">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <Link className="button" to={path}>{action}</Link>
      </div>
    </section>
  )
}
