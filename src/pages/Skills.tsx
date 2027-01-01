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
      'Relational database systems',
      'Computer systems security',
      'RESTful API design',
    ],
  },
  {
    title: 'AI and machine learning',
    proof: (
      <>
        {imagi} runs on a coordinator that hands tasks to agents working in parallel. The {predictor}{' '}
        weighs 50 factors and is trained on 65,000+ player-games.
      </>
    ),
    skills: [
      'LLM agent harness design',
      'OpenAI Agents SDK',
      'Anthropic and OpenAI APIs',
      'Claude Chat, Claude Code and Claude Duet',
    ],
  },
  {
    title: 'Full stack',
    proof: (
      <>
        {imagi} and the {predictor} both run on Django and PostgreSQL. Imagi builds its users’ apps
        with React, and has OAuth sign-in and Stripe payments of its own.
      </>
    ),
    skills: [
      'React',
      'Django',
      'PostgreSQL',
      'Tailwind CSS',
      'OAuth',
      'Stripe payments',
    ],
  },
  {
    title: 'Cloud and infrastructure',
    proof: <>Both web apps run in production, where the {predictor} also retrains its models every day.</>,
    skills: ['AWS', 'Docker', 'Linux', 'Git'],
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
        <p>
          What I work with, and where I’ve put it to use. I build across the whole product, from
          databases and AI agents to the page people see.
        </p>
      </header>

      <div className="wrap sections sections-close">
        {groups.map(({ title, proof, skills }) => (
          <section key={title}>
            <div className="words">
              <h2>{title}</h2>
              <p>{proof}</p>
            </div>
            <ul className="skill-list">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}

        <section>
          <div className="words">
            <h2>Self-directed computer science</h2>
            <p>From 2020 to 2025 I studied through Carnegie Mellon and MIT OpenCourseWare.</p>
          </div>
          <div className="columns">
            {subjects.map(({ title, studied, applied }) => (
              <div className="subject" key={title}>
                <h3>{title}</h3>
                <p>{studied}</p>
                <p>{applied}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="words">
            <h2>Explaining it to others</h2>
            <p>
              From 2022 to 2024 I tutored a student one-on-one for 100 hours in programming
              fundamentals, turning complex ideas into clear, structured lessons.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
