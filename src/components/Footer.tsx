import { Link } from 'react-router'
import { links } from '../content'

/** Each contact link sits at the end of a wire, longest wire last. */
const CONTACTS = [
  { name: 'Email', href: `mailto:${links.email}`, address: links.email, color: 'yellow' },
  { name: 'GitHub', href: links.github, address: 'github.com/rileyblackwell', color: 'red' },
  { name: 'LinkedIn', href: links.linkedin, address: 'in/rileyblackwell5', color: 'blue' },
]

export default function Footer() {
  return (
    <footer>
      <div className="footer-strip" />
      <div className="wrap">
        <div className="footer-contact">
          <h2>I’m looking for a team building AI products where I can own work end to end</h2>
          <ul>
            {CONTACTS.map(({ name, href, address, color }) => (
              <li key={name}>
                <a href={href}>
                  <span className={`footer-wire footer-wire-${color}`} />
                  <span className="plug" />
                  <strong>{name}</strong>{' '}
                  <span className="muted">{address}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-name"><Link to="/">Riley Blackwell</Link></p>
      </div>
    </footer>
  )
}
