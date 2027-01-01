import { Link } from 'react-router'
import { projects } from '../content'

/** Each project link sits at the end of a wire, longest wire last. */
const WIRE_COLORS = ['yellow', 'red', 'blue']

export default function Footer() {
  return (
    <footer>
      <div className="footer-strip" />
      <div className="wrap">
        <div className="footer-projects">
          <p className="footer-title">Projects</p>
          <ul>
            {projects.map(({ path, shortName, summary }, i) => (
              <li key={path}>
                <Link to={path}>
                  <span className={`footer-wire footer-wire-${WIRE_COLORS[i]}`} />
                  <span className="plug" />
                  <strong>{shortName}</strong>{' '}
                  <span className="muted">{summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
