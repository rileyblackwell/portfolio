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
      picture={
        <Figure
          eager
          src="/predictor-rankings.webp"
          width={1920}
          height={1200}
          alt="The predictor’s home page: nine top players for week 17 standing on a football field at their projected yard lines, above the season’s accuracy and the top three projections"
          caption="Week 17 of the 2026 season. Each player gets a projection and a likely range, in three scoring formats."
        />
      }
    >
      <section>
        <div className="words">
          <h2>How close it gets</h2>
        </div>
        <PredictorStats />
      </section>

      <section>
        <div className="words">
          <h2>Every week is graded</h2>
          <p>
            A published projection is never overwritten. Once the games are played, it’s compared
            with the real score and with a simple baseline.
          </p>
          <p>
            The yellow bars are the model’s average miss for each week. The grey bars are the miss
            from using a player’s last three games. Shorter is better.
          </p>
        </div>
        <Figure
          maxWidth={880}
          src="/predictor-scorecard.webp"
          width={1888}
          height={1525}
          alt="Scorecard for weeks 1 to 17, where the model’s average miss is smaller than the baseline’s every week"
          caption="Weeks 1 to 17 of the 2026 season, with week 17 still being played. Weeks 1 to 9 are a backtest."
        />
      </section>

      <section>
        <div className="words">
          <h2>What goes into a projection</h2>
          <p>
            The model weighs 50 factors, including past performance, matchups, injuries and Vegas
            lines, using only what was known before each week’s games.
          </p>
          <p>
            Two LightGBM models are trained with a loss that keeps one freak game from skewing
            everything. The data refreshes daily, with hourly injury updates on game days.
          </p>
          <p>
            A redesigned model has to beat the current one across five past seasons, then run
            quietly alongside it for at least two weeks before it takes over.
          </p>
        </div>
      </section>

      <section>
        <div className="words">
          <h2>Tools for the decisions that matter</h2>
        </div>
        <div className="pair">
          <div className="tool">
            <h3>Start or sit</h3>
            <p>Compare up to four players and see who the model would start.</p>
            <Figure
              src="/predictor-startsit.webp"
              width={1888}
              height={1481}
              alt="Start or sit comparison that picks Josh Allen over Caleb Williams by 1.2 projected points"
            />
          </div>
          <div className="tool">
            <h3>Trade analyzer</h3>
            <p>Weigh both sides of a trade over the rest of the season.</p>
            <Figure
              src="/predictor-trade.webp"
              width={1888}
              height={1481}
              alt="Trade analyzer showing a one-for-one trade that would gain 17.8 projected points"
            />
          </div>
        </div>
        <div className="words">
          <p>
            Built with Django, Vue.js and PostgreSQL, and deployed on Railway.
          </p>
        </div>
      </section>
    </ProjectPage>
  )
}
