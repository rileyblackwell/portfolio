import Breadboard from '../components/Breadboard'
import ProjectPreview from '../components/ProjectPreview'
import usePageTitle from '../components/usePageTitle'
import { links } from '../content'

export default function Home() {
  usePageTitle('Riley Blackwell, full-stack software engineer')
  return (
    <main>
      <header className="wrap">
        <div className="hero home-hero">
          <h1>Full-stack software engineer with a product mindset</h1>
          <div className="stack">
            <p className="intro">
              I’m Riley Blackwell. I built Imagi, an AI app builder tested with 5 early users, and
              owned the product vision, the architecture and the production deployment. I want to
              bring that same end-to-end ownership to a team building AI products.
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
        text="I built this open-source AI app builder, which turns a plain-English description into a full-stack web app. A live home page is up in under 5 seconds. A coordinator splits each request into tasks and runs them on up to 20 isolated threads in parallel. The agents click and type through a live preview to check their own work."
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
          text="This full-stack web app projects weekly fantasy points for 400+ NFL players and team defenses. Its machine-learning model weighs 50 factors, including past performance, matchups and injuries, and is trained on 65,000+ player-games. Across 5,400+ graded games in 2026, its average error is 11% lower than a player’s last-three-game average. About 7 in 10 projections land within 5 points."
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
    </main>
  )
}
