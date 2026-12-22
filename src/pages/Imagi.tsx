import Figure from '../components/Figure'
import ProjectPage from '../components/ProjectPage'
import { links } from '../content'

export default function Imagi() {
  return (
    <ProjectPage
      title="Imagi"
      intro="An AI web app builder I founded and built end to end. Describe an app in plain words and get a full-stack web app in under 5 seconds, then watch it update live as agents keep building."
      actions={
        <>
          <a className="button" href={links.imagi}>Open Imagi</a>
          <a className="button button-quiet" href={links.imagiCode}>View the code</a>
        </>
      }
    >
      <div className="wrap">
        <Figure
          eager
          src="/imagi-workspace.webp"
          width={1389}
          height={868}
          alt="The Imagi workspace, with a chat about a barbershop website on the left and the finished site running on the right"
          caption="The workspace. The conversation is on the left, and the app it built runs live on the right."
        />
      </div>

      <section className="section wrap rows">
        <div className="split">
          <h2>One coordinator, many builders</h2>
          <div className="stack">
            <p className="lead">
              You talk to a coordinator agent. It plans each request, splits it into tasks and hands
              them to background agents that write code at the same time.
            </p>
            <p className="muted">
              Tasks that depend on each other wait their turn, so parallel agents don’t trip over
              the same work. When a decision is yours to make, the coordinator asks. The agents run
              on the OpenAI Agents SDK, with a choice of OpenAI and Anthropic models.
            </p>
          </div>
        </div>
        <div className="split">
          <h2>Agents that test their own work</h2>
          <div className="stack">
            <p className="lead">
              The app runs in a live preview that the agents can use too. They click and type
              through it the way a visitor would.
            </p>
            <p className="muted">
              Errors from the running app go back to an agent to repair, so a broken page becomes
              the next task instead of a dead end.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section wrap split split-wide">
          <div className="stack">
            <h2>From a short brief to a running app</h2>
            <p className="lead">Name the app and say what it is and how it should work.</p>
            <p className="muted">
              Every project is a real codebase, with a React frontend and a Django backend.
            </p>
          </div>
          <Figure
            src="/imagi-create.webp"
            width={2400}
            height={1548}
            alt="The Create an app page for a stock tracker called Ticker Insights, with a live preview beside the first steps"
          />
        </div>
      </section>

      <section className="section wrap split split-center">
        <Figure
          src="/imagi-look.webp"
          width={1320}
          height={1710}
          alt="The last step of creating an app, with the Friendly style and Sunset colors picked and a live preview of the app below in that look"
        />
        <div className="stack">
          <h2>A look you choose up front</h2>
          <p className="lead">
            Pick a style and a color scheme and watch the preview change, or let Imagi choose.
          </p>
          <h3>How Imagi is built</h3>
          <p className="muted">
            Vue.js, Django REST Framework and PostgreSQL, with sign-in, Stripe payments and
            deployment on Railway. It’s open source, and 5 early users have tested it.
          </p>
        </div>
      </section>
    </ProjectPage>
  )
}
