import type { ReactNode } from 'react'
import { Link } from 'react-router'
import usePageTitle from '../components/usePageTitle'
import { links } from '../content'

/** An address as people read it, without the https:// in front or a slash at the end. */
const shown = (url: string) => url.replace('https://', '').replace(/\/$/, '')

/** The wording follows Riley's resume document. Phone number and ZIP code are left out on purpose. */
const projects = [
  {
    title: 'Imagi — AI Web App Builder',
    dates: '6/2026 – 12/2026',
    path: '/projects/imagi',
    live: links.imagi,
    points: [
      'Founded and built an AI web app builder where users describe an app in plain words and get a full-stack web app in under 5 seconds, architected end to end on Vue.js, Django, and Django REST Framework (generated apps use React and Django) with authentication and Stripe payments; deployed to production on Railway and tested with 5 early users.',
      'Designed a coordinator-and-threads agent architecture on the OpenAI Agents SDK (8 selectable OpenAI and Anthropic models, adjustable reasoning effort): a coordinator agent plans requests, clarifies ambiguities, and dispatches independent tasks to parallel background worker threads while scheduling dependent tasks serially and routing errors back to the originating thread for self-repair.',
      'Built an interactive workspace with a live preview browser next to the chat that updates as agents edit the app, giving agents direct control to click and type through the running app like a user to test and verify their own work.',
    ],
  },
  {
    title: 'Fantasy Football Score Predictor',
    dates: '9/2026 – 12/2026',
    path: '/projects/fantasy-football',
    live: links.predictor,
    points: [
      'Built and deployed a full-stack web app that publishes weekly projections for 430+ players (every QB, RB, WR, TE, and team defense) in PPR, half-PPR, and standard scoring, plus a public scorecard that grades every projection against real box scores: 70% of 5,400+ graded 2026 player-games landed within 5 points.',
      'Engineered the data pipeline on nflverse’s public datasets (box scores, schedules, Vegas lines, rosters, and injury reports), building leak-free features that use only what was known before kickoff: recent scoring, usage (targets, carries, attempts), Vegas-implied team totals, and opponent points allowed by position.',
      'Trained LightGBM gradient-boosted models on 64,000+ player-games from every regular season since 2016, retrained daily on a CPU job on Railway. Across 2026’s graded games, projections miss by ±4.18 PPR points on average, 11% more accurate than each player’s last-3-game average.',
    ],
  },
  {
    title: '8-bit Breadboard Computer',
    dates: '1/2024 – 5/2024',
    path: '/projects/breadboard-computer',
    points: [
      'Built a Turing-complete, stored-program 8-bit computer entirely from discrete logic chips on breadboards, with no microcontrollers or pre-built boards.',
      'Designed and wired the full CPU by hand: ALU, registers, RAM, clock, and the control logic that decodes instructions into micro-operations.',
      'Wrote custom machine-code programs and ran them on the finished hardware, verifying the design cycle by cycle at the level of individual instructions.',
    ],
  },
]

const skills = [
  ['Systems & Architecture', 'End-to-end product architecture, distributed systems, database systems, computer systems security, RESTful API design'],
  ['AI & ML Engineering', 'LLM agent harness design (OpenAI Agents SDK, Anthropic and OpenAI APIs), LightGBM, AI-assisted development workflows (Claude Code, Claude Cowork)'],
  ['Full-Stack', 'Django, Django REST Framework, Vue.js, PostgreSQL, Tailwind CSS, authentication, Stripe payments'],
  ['Cloud & Infrastructure', 'AWS, Railway, Docker, Linux, Git, production deployment'],
  ['Languages', 'Python, Go, C++, Java, TypeScript, SQL'],
]

const courses = [
  ['Database Systems', 'Studied database internals, including storage, buffer pool management, B+tree indexing, query execution, and transaction processing. Applied this to design Imagi’s schema and run it in production on PostgreSQL.'],
  ['Distributed Systems', 'Studied fault tolerance, consensus, replication, and sharding (MapReduce, Raft, and replicated/sharded key-value stores), informing Imagi’s architectural path from single-node PostgreSQL to sharded storage and Kubernetes orchestration.'],
  ['Computer Systems Security', 'Studied isolation, privilege separation, memory-safety exploits such as buffer overflows, symbolic execution for finding bugs, and web and browser security. Applied this to secure Imagi’s web app, authentication, and payments, including CORS, CSRF protection, and secret-key management.'],
]

export default function Resume() {
  usePageTitle('Resume, by Riley Blackwell')
  return (
    <main className="wrap resume">
      <header className="stack">
        <h1>Riley A. Blackwell</h1>
        <p className="lead">Full-Stack Software Engineer</p>
        <ul className="resume-contact">
          <li>Grand Rapids, MI</li>
          <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
          <li><a href={links.github}>{shown(links.github)}</a></li>
          <li><a href={links.linkedin}>{shown(links.linkedin)}</a></li>
        </ul>
        <button type="button" className="button button-quiet" onClick={() => window.print()}>
          Print or save as PDF
        </button>
      </header>

      <Section title="Profile">
        <p>
          Full-stack software engineer with a product mindset and deep foundations across databases,
          distributed computing, security, and AI (models, hardware, and applications). Founded and
          built Imagi end to end—owning product vision, architecture, multi-agent orchestration,
          authentication, payments, and production deployment for an AI platform validated with early
          users. Seeking to bring that same end-to-end ownership to a team building AI products.
        </p>
      </Section>

      <Section title="Projects">
        {projects.map(({ title, dates, path, live, points }) => (
          <Entry key={path} title={<Link to={path}>{title}</Link>} dates={dates}>
            {live && <p><a href={live}>{shown(live)}</a></p>}
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </Entry>
        ))}
      </Section>

      <Section title="Skills">
        <TermList items={skills} />
      </Section>

      <Section title="Education">
        <Entry
          title="Self-Directed Computer Science Education — Carnegie Mellon & MIT OpenCourseWare"
          dates="2020 – 2025"
        >
          <TermList items={courses} />
        </Entry>
        <Entry title="GED" dates="2023">
          <p>Beckwith School, Grand Rapids, MI</p>
        </Entry>
        <Entry title="Forest Hills Northern High School" dates="GPA: 4.00/4.00">
          <p>Grand Rapids, MI</p>
        </Entry>
      </Section>

      <Section title="Leadership & Involvement">
        <Entry title="Programming & Computer Science Tutoring" dates="2022 – 2024">
          <p>
            Tutored a student one-on-one for 100 hours in programming fundamentals, turning complex
            technical concepts into clear, structured lessons and strengthening the ability to
            explain technical ideas to others.
          </p>
        </Entry>
      </Section>
    </main>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="resume-entries">{children}</div>
    </section>
  )
}

function Entry({ title, dates, children }: { title: ReactNode; dates: string; children: ReactNode }) {
  return (
    <article>
      <div className="resume-title">
        <h3>{title}</h3>
        <p className="muted">{dates}</p>
      </div>
      {children}
    </article>
  )
}

function TermList({ items }: { items: string[][] }) {
  return (
    <ul>
      {items.map(([term, text]) => <li key={term}><strong>{term}:</strong> {text}</li>)}
    </ul>
  )
}
