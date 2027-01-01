import { useState } from 'react'
import usePageTitle from '../components/usePageTitle'
import { links } from '../content'

/** An address as people read it, without the https:// in front. */
const shown = (url: string) => url.replace('https://', '')

export default function Contact() {
  usePageTitle('Contact Riley Blackwell')
  return (
    <main>
      <header className="hero wrap">
        <h1>Tell me what your team is building</h1>
        <p className="intro">
          I’m looking for a team building AI products where I can own work end to end. Send me an
          email, or find me on GitHub and LinkedIn.
        </p>
      </header>
      <dl className="wrap contact">
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <CopyEmail />
          </dd>
        </div>
        <div>
          <dt>GitHub</dt>
          <dd><a href={links.github}>{shown(links.github)}</a></dd>
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd><a href={links.linkedin}>{shown(links.linkedin)}</a></dd>
        </div>
      </dl>
    </main>
  )
}

/** For visitors whose browser has no mail app to open the email link with. */
function CopyEmail() {
  const [result, setResult] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setResult('Copied')
    } catch {
      setResult('Couldn’t copy. Select the address instead.')
    }
  }
  return (
    <span className="copy">
      <button type="button" className="button button-quiet" onClick={copy}>Copy email</button>
      <span role="status">{result}</span>
    </span>
  )
}
