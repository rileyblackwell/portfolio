import Breadboard from '../components/Breadboard'
import ProjectPreview from '../components/ProjectPreview'
import usePageTitle from '../components/usePageTitle'
import { links, skills } from '../content'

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

      <ProjectPreview
        id="projects"
        title="Imagi"
        text="An AI app builder. Describe an app in plain words, and a team of agents writes it, tests it and gives you a working full-stack web app in under 5 seconds."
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
          text="Weekly projections for NFL players and defenses, published before kickoff and graded in public. About 7 in 10 land within 5 points of the real score."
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
        text="A programmable computer made from discrete logic chips and a lot of wire. I built the CPU by hand, then wrote machine-code programs and checked them cycle by cycle."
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
      </section>
    </main>
  )
}
