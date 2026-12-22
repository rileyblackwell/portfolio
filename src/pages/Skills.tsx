import type { ReactNode } from 'react'
import { Link } from 'react-router'
import usePageTitle from '../components/usePageTitle'

const imagi = <Link to="/projects/imagi">Imagi</Link>
const predictor = <Link to="/projects/fantasy-football">fantasy football predictor</Link>

/** Each group of skills from the resume, with where it has been put to work. */
const groups: { title: string; proof: ReactNode; skills: string[] }[] = [
  {
    title: 'Systems and architecture',
    proof: <>I designed {imagi} end to end, from the product plan and database schema to the way its agents share work.</>,
    skills: [
      'End-to-end product architecture',
      'Distributed systems',
      'Database systems',
      'Computer systems security',
      'RESTful API design',
    ],
  },
  {
    title: 'AI and machine learning',
    proof: (
      <>
        {imagi} runs on a coordinator that hands tasks to agents working in parallel. The {predictor}{' '}
        trains LightGBM models on 64,000+ player-games.
      </>
    ),
    skills: [
      'LLM agent harness design',
      'OpenAI Agents SDK',
      'Anthropic and OpenAI APIs',
      'LightGBM',
      'Claude Code and Claude Cowork',
    ],
  },
  {
    title: 'Full stack',
    proof: (
      <>
        {imagi} and the {predictor} both pair a Vue.js front end with Django REST Framework and
        PostgreSQL. Imagi adds sign-in and Stripe payments.
      </>
    ),
    skills: [
      'Django',
      'Django REST Framework',
      'Vue.js',
      'PostgreSQL',
      'Tailwind CSS',
      'Authentication',
      'Stripe payments',
    ],
  },
  {
    title: 'Cloud and infrastructure',
    proof: <>Both web apps run in production on Railway, where the {predictor} also retrains its models every day.</>,
    skills: ['AWS', 'Railway', 'Docker', 'Linux', 'Git', 'Production deployment'],
  },
  {
    title: 'Languages',
    proof: <>The {predictor} uses Python for its models and server, and TypeScript in the browser.</>,
    skills: ['Python', 'Go', 'C++', 'Java', 'TypeScript', 'SQL'],
  },
]

const subjects = [
  {
    title: 'Database systems',
    studied: 'Storage, buffer pools, B+tree indexes, query execution and transactions.',
    applied: 'I used it to design Imagi’s schema and run it in production on PostgreSQL.',
  },
  {
    title: 'Distributed systems',
    studied: 'Fault tolerance, consensus, replication and sharding, including MapReduce and Raft.',
    applied: 'It shapes the plan for growing Imagi from one database to sharded storage.',
  },
  {
    title: 'Computer systems security',
    studied: 'Isolation, privilege separation, buffer overflows, symbolic execution and web security.',
    applied: 'I used it to secure Imagi’s sign-in and payments, including CORS, CSRF protection and secret keys.',
  },
]

export default function Skills() {
  usePageTitle('Skills, by Riley Blackwell')
  return (
    <main>
      <header className="hero wrap">
        <h1>Skills</h1>
        <p className="intro">
          What I work with, and where I’ve put it to use. I build across the whole product, from
          databases and AI agents to the page people see.
        </p>
      </header>

      <div className="wrap skill-groups">
        {groups.map(({ title, proof, skills }) => (
          <section className="split" key={title}>
            <div className="stack">
              <h2>{title}</h2>
              <p className="muted">{proof}</p>
            </div>
            <ul className="skill-list">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>

      <section className="band">
        <div className="section wrap tools">
          <div className="stack">
            <h2>Self-directed computer science</h2>
            <p className="lead">
              From 2020 to 2025 I studied through Carnegie Mellon and MIT OpenCourseWare.
            </p>
          </div>
          <div className="columns">
            {subjects.map(({ title, studied, applied }) => (
              <div className="stack subject" key={title}>
                <h3>{title}</h3>
                <p className="muted">{studied}</p>
                <p>{applied}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap split">
        <h2>Explaining it to others</h2>
        <p className="lead">
          From 2022 to 2024 I tutored a student one-on-one for 100 hours in programming
          fundamentals, turning complex ideas into clear, structured lessons.
        </p>
      </section>
    </main>
  )
}
