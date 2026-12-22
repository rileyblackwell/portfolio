import { links } from '../content'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="section wrap stack">
        <h2>I’m looking for a team building AI products where I can own work end to end</h2>
        <div className="buttons">
          <a className="button" href={`mailto:${links.email}`}>Email me</a>
          <a className="button button-quiet" href={links.github}>GitHub</a>
          <a className="button button-quiet" href={links.linkedin}>LinkedIn</a>
        </div>
        <p>{links.email}</p>
      </div>
    </footer>
  )
}
