import { Link } from 'react-router'
import Breadboard from '../components/Breadboard'
import PredictorStats from '../components/PredictorStats'
import usePageTitle from '../components/usePageTitle'
import { links, skills } from '../content'

const LIGHTS = 20
const LIGHTS_ON = 14

export default function Home() {
  usePageTitle('Riley Blackwell, full-stack software engineer')
  return (
    <main>
      <header className="wrap">
        <div className="hero">
          <h1>Riley Blackwell builds AI products end to end</h1>
          <div className="stack">
            <p className="intro">
              Full-stack engineer and founder of Imagi, where a plain-English description becomes a
              working web app in under 5 seconds. I design the agents, write the full stack and run
              it in production.
            </p>
            <div className="buttons">
              <a className="button" href="#projects">See my projects</a>
              <a className="button button-quiet" href={links.github}>GitHub</a>
            </div>
          </div>
        </div>
        <Breadboard />
      </header>

      <section className="section wrap imagi" id="projects">
        <div className="stack">
          <h2>Imagi</h2>
          <p className="lead">
            Describe an app in plain words and get a working full-stack web app in under 5 seconds.
          </p>
          <p className="muted">
            A coordinator agent plans each request and hands tasks to background agents that write
            React and Django code in parallel, test the running app and fix what breaks.
          </p>
          <Link className="button" to="/projects/imagi">Read about Imagi</Link>
        </div>
        <img
          className="screenshot"
          src="/imagi-workspace.webp"
          width={1389}
          height={868}
          alt="The Imagi workspace: a chat on the left, and the barbershop website it built running in a live preview on the right"
        />
      </section>

      <section className="band">
        <div className="section wrap predictor">
          <div className="split split-end">
            <h2>AI Fantasy Football Score Predictor</h2>
            <div className="stack">
              <p className="lead">
                Weekly projections for NFL players and defenses, published before kickoff and graded
                in public against the real box scores.
              </p>
              <Link className="button" to="/projects/fantasy-football">Read about the predictor</Link>
            </div>
          </div>
          <div
            className="board lights"
            role="img"
            aria-label={`A row of ${LIGHTS} lights with ${LIGHTS_ON} lit`}
          >
            {Array.from({ length: LIGHTS }, (_, i) => (
              <span key={i} className={i < LIGHTS_ON ? 'light light-on' : 'light'} />
            ))}
          </div>
          <PredictorStats />
        </div>
      </section>

      <section className="section wrap split split-center">
        <img
          className="photo"
          src="/breadboard-running.webp"
          width={1512}
          height={1340}
          loading="lazy"
          alt="The breadboard computer running, with rows of red, yellow and blue lights lit and 189 on its display"
        />
        <div className="stack">
          <h2>8-bit breadboard computer</h2>
          <p className="lead">
            A programmable computer made from discrete logic chips and a lot of wire. I built the
            CPU by hand, then wrote machine-code programs and checked them cycle by cycle.
          </p>
          <Link className="button" to="/projects/breadboard-computer">Read about the computer</Link>
        </div>
      </section>

      <section className="wrap skills" id="skills">
        <h2>Skills and education</h2>
        <div className="columns">
          {skills.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
