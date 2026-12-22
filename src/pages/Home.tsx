import { Link } from 'react-router'
import Breadboard from '../components/Breadboard'
import ProjectPreview from '../components/ProjectPreview'
import usePageTitle from '../components/usePageTitle'
import { links, skills } from '../content'

export default function Home() {
  usePageTitle('Riley Blackwell, full-stack software engineer')
  return (
    <main>
      <header className="wrap">
        <div className="hero home-hero">
          <h1>Full-stack software engineer with a product mindset</h1>
          <div className="stack">
            <p className="intro">
              I’m Riley Blackwell. I founded Imagi, an AI app builder, and built it end to end: the
              product vision, the architecture, the AI agents, payments and deployment. I want to
              bring that same ownership to a team building AI products.
            </p>
            <div className="buttons">
              <a className="button" href="#projects">See my projects</a>
              <a className="button button-quiet" href={links.github}>GitHub</a>
            </div>
          </div>
        </div>
        <Breadboard />
      </header>

      <ProjectPreview
        id="projects"
        title="Imagi"
        text="I founded and built this AI web app builder. Describe an app in plain words and get a full-stack web app in under 5 seconds. A coordinator agent plans each request and hands tasks to agents working in parallel, which click and type through the running app to check their own work."
        path="/projects/imagi"
        action="Read about Imagi"
        live={{ href: links.imagi, label: 'Open Imagi' }}
        image={{
          src: '/imagi-workspace.webp',
          width: 1389,
          height: 868,
          alt: 'The Imagi workspace: a chat on the left, and the barbershop website it built running in a live preview on the right',
        }}
      />
      <div className="band">
        <ProjectPreview
          title="AI Fantasy Football Score Predictor"
          text="This web app projects weekly scores for 430+ NFL players and team defenses. Its machine-learning models retrain every day on 64,000+ player-games going back to 2016, using only what was known before each kickoff. Every projection is graded in public against the real box score, and about 7 in 10 land within 5 points."
          path="/projects/fantasy-football"
          action="Read about the predictor"
          live={{ href: links.predictor, label: 'Open the predictor' }}
          image={{
            src: '/predictor-rankings.webp',
            width: 1888,
            height: 1264,
            alt: 'The predictor’s home page, with week 16 projections led by Jahmyr Gibbs, Joe Burrow and Josh Allen',
          }}
        />
      </div>
      <ProjectPreview
        title="8-bit breadboard computer"
        text="I built this programmable computer from discrete logic chips and a lot of wire, with no microcontroller. I wired the whole CPU by hand, including the ALU, registers, RAM, clock and control logic. Then I wrote machine-code programs and checked them on the finished hardware, cycle by cycle."
        path="/projects/breadboard-computer"
        action="Read about the computer"
        image={{
          src: '/breadboard-running.webp',
          width: 1512,
          height: 1340,
          alt: 'The breadboard computer running, with rows of red, yellow and blue lights lit and 189 on its display',
        }}
      />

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
        <Link className="button button-quiet" to="/skills">See all my skills</Link>
      </section>
    </main>
  )
}
