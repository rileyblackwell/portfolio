import Figure from '../components/Figure'
import PredictorStats from '../components/PredictorStats'
import ProjectPage from '../components/ProjectPage'
import { links } from '../content'

export default function FantasyFootball() {
  return (
    <ProjectPage
      title="AI Fantasy Football Score Predictor"
      intro="Machine-learning projections for every NFL quarterback, running back, receiver, tight end and defense, published before kickoff and graded in public."
      actions={
        <>
          <a className="button" href={links.predictor}>Open the predictor</a>
          <a className="button button-quiet" href={links.predictorCode}>View the code</a>
        </>
      }
    >
      <div className="wrap">
        <Figure
          eager
          src="/predictor-rankings.webp"
          width={1920}
          height={1200}
          alt="The predictor’s home page: nine top players for week 17 standing on a football field at their projected yard lines, above the season’s accuracy and the top three projections"
          caption="Week 17 of the 2026 season. Each player gets a projection and a likely range, in three scoring formats."
        />
      </div>

      <section className="section wrap predictor">
        <h2>How close it gets</h2>
        <PredictorStats />
      </section>

      <section className="band">
        <div className="section wrap split split-wide">
          <div className="stack">
            <h2>Every week is graded</h2>
            <p className="lead">
              A published projection is never overwritten. Once the games are played, it’s compared
              with the real score and with a simple baseline.
            </p>
            <p className="muted">
              The yellow bars are the model’s average miss for each week. The grey bars are the miss
              from using a player’s last three games. Shorter is better.
            </p>
          </div>
          <Figure
            src="/predictor-scorecard.webp"
            width={1888}
            height={1525}
            alt="Scorecard for weeks 1 to 17, where the model’s average miss is smaller than the baseline’s every week"
            caption="Weeks 1 to 17 of the 2026 season, with week 17 still being played. Weeks 1 to 9 are a backtest."
          />
        </div>
      </section>

      <section className="section wrap split">
        <h2>What goes into a projection</h2>
        <div className="stack">
          <p className="lead">
            The model weighs 50 factors, including past performance, matchups, injuries and Vegas
            lines, using only what was known before each week’s games.
          </p>
          <p className="muted">
            Two LightGBM models are trained with a loss that keeps one freak game from skewing
            everything. The data refreshes daily, with hourly injury updates on game days.
          </p>
          <p className="muted">
            A redesigned model has to beat the current one across five past seasons, then run
            quietly alongside it for at least two weeks before it takes over.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="section wrap tools">
          <h2>Tools for the decisions that matter</h2>
          <div className="pair">
            <div className="stack">
              <h3>Start or sit</h3>
              <p className="muted">Compare up to four players and see who the model would start.</p>
              <Figure
                src="/predictor-startsit.webp"
                width={1888}
                height={1481}
                alt="Start or sit comparison that picks Josh Allen over Caleb Williams by 1.2 projected points"
              />
            </div>
            <div className="stack">
              <h3>Trade analyzer</h3>
              <p className="muted">Weigh both sides of a trade over the rest of the season.</p>
              <Figure
                src="/predictor-trade.webp"
                width={1888}
                height={1481}
                alt="Trade analyzer showing a one-for-one trade that would gain 17.8 projected points"
              />
            </div>
          </div>
          <p className="muted">
            Built with Django, Vue.js and PostgreSQL, and deployed on Railway.
          </p>
        </div>
      </section>
    </ProjectPage>
  )
}
