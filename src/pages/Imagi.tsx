import Figure from '../components/Figure'
import ProjectPage from '../components/ProjectPage'
import { links } from '../content'

export default function Imagi() {
  return (
    <ProjectPage
      title="Imagi"
      intro="An open-source AI app builder I designed, built and deployed. Describe an app in plain English and get a full-stack web app, with a live home page in under 5 seconds."
      actions={
        <>
          <a className="button" href={links.imagi}>Open Imagi</a>
          <a className="button button-quiet" href={links.imagiCode}>View the code</a>
        </>
      }
      picture={
        <Figure
          eager
          src="/imagi-workspace.webp"
          width={1389}
          height={868}
          alt="The Imagi workspace, with a chat about a barbershop website on the left and the finished site running on the right"
          caption="The workspace. The conversation is on the left, and the app it built runs live on the right."
        />
      }
    >
      <section>
        <div className="words">
          <h2>One coordinator, many builders</h2>
          <p>
            You talk to a coordinator agent. It splits each request into tasks and runs them on
            up to 20 isolated threads in parallel.
          </p>
          <p>
            Tasks that depend on each other wait their turn, so parallel agents don’t trip over
            the same work. When a decision is yours to make, the coordinator asks. The agents run
            on the OpenAI Agents SDK, with a choice of OpenAI and Anthropic models.
          </p>
        </div>
      </section>

      <section>
        <div className="words">
          <h2>Agents that test their own work</h2>
          <p>
            The app runs in a live preview that the agents can use too. They click and type
            through it the way a visitor would.
          </p>
          <p>
            Errors from the running app go back to an agent to repair, so a broken page becomes
            the next task instead of a dead end.
          </p>
        </div>
      </section>

      <section>
        <div className="words">
          <h2>From a short brief to a running app</h2>
          <p>
            Name the app and say what it is and how it should work. Every project is a real
            codebase, with a React frontend and a Django backend.
          </p>
        </div>
        <Figure
          src="/imagi-create.webp"
          width={2400}
          height={1548}
          alt="The Create an app page for a stock tracker called Ticker Insights, with a live preview beside the first steps"
        />
      </section>

      <section>
        <div className="words">
          <h2>A look you choose up front</h2>
          <p>
            Pick a style and a color scheme and watch the preview change, or let Imagi choose.
          </p>
        </div>
        <Figure
          maxWidth={620}
          src="/imagi-look.webp"
          width={1320}
          height={1710}
          alt="The last step of creating an app, with the Friendly style and Sunset colors picked and a live preview of the app below in that look"
        />
      </section>

      <section>
        <div className="words">
          <h2>How Imagi is built</h2>
          <p>
            Vue.js, Django and PostgreSQL, with OAuth sign-in and Stripe payments. It’s open source,
            runs in production and has been tested with 5 early users.
          </p>
        </div>
      </section>
    </ProjectPage>
  )
}
