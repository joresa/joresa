import { useState } from 'react'
import './styles.css'
import {
  profile,
  stats,
  experience,
  skills,
  projects,
  initiatives,
  petProjects,
  certifications,
  education,
} from '../../data.js'
import { hero, record, about, statNotes, contact } from './copy.js'

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Initiatives', '#initiatives'],
  ['Pet projects', '#pet-projects'],
]

const icon = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}
const PinIcon = () => (
  <svg {...icon}>
    <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)
const ArrowIcon = () => (
  <svg {...icon} width={14} height={14}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const host = (url) => new URL(url).hostname.replace(/^www\./, '')
const Stack = ({ items }) => <p className="stack">{items.join(' · ')}</p>
const Tab = ({ children }) => <span className="tab">{children}</span>

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap">
        <a className="nav__name" href="#top">
          {profile.name}
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Sections">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn--quiet btn--sm" href="#contact" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <p className="hero__who">
            <PinIcon />
            {hero.kicker} {profile.location}
          </p>
          <h1>{hero.headline}</h1>
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View my work
            </a>
            <a className="btn btn--quiet" href="#contact">
              Contact me
            </a>
          </div>
        </div>

        <figure className="record" aria-labelledby="record-title">
          <div className="record__head">
            <div>
              <p className="record__title" id="record-title">
                {record.title}
              </p>
              <p className="record__sub">{record.sub}</p>
            </div>
            <Tab>{record.period}</Tab>
          </div>
          <div className="bars">
            <div>
              <div className="bar__label">
                <span>{record.before.label}</span>
                <b>{record.before.value}</b>
              </div>
              <div className="bar__track">
                <div className="bar__fill bar__fill--before" />
              </div>
            </div>
            <div>
              <div className="bar__label">
                <span>{record.after.label}</span>
                <b>{record.after.value}</b>
              </div>
              <div className="bar__track">
                <div className="bar__fill bar__fill--after" />
                <div className="bar__fill bar__fill--range" />
              </div>
              <div className="scale">
                <span>0</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
          <dl className="figs">
            {record.figures.map((f) => (
              <div key={f.label} className={f.lead ? 'lead' : undefined}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section__head">
          <h2>About</h2>
        </div>
        <div className="about">
          <p>{about}</p>
          <dl className="ledger">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>
                  {s.label}
                  {statNotes[s.label] && <span>{statNotes[s.label]}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section__head">
          <h2>Experience</h2>
        </div>
        <div className="rows">
          {experience.map((job, i) => (
            <article className="row" key={i}>
              <div className="row__side">
                <Tab>{job.period}</Tab>
                <p className="meta">{job.location}</p>
              </div>
              <div className="row__body">
                <div>
                  <h3>
                    {job.role} <span>at {job.company}</span>
                  </h3>
                  <p className="meta">{job.sub}</p>
                </div>
                <ul className="points">
                  {job.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
                <Stack items={job.stack} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section__head">
          <h2>Skills</h2>
        </div>
        <dl className="skills">
          {skills.map((cat) => (
            <div key={cat.group}>
              <dt>{cat.group}</dt>
              <dd>{cat.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section__head">
          <h2>Projects and freelance</h2>
        </div>
        <div className="cards">
          {projects.map((p) => (
            <article className="card" key={p.name}>
              <div>
                <Tab>{p.period}</Tab>
              </div>
              <h3>{p.name}</h3>
              <p className="meta">{p.role}</p>
              <p>{p.description}</p>
              <Stack items={p.stack} />
              <a className="card__url" href={p.url} target="_blank" rel="noreferrer">
                {host(p.url)} <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
        <div className="pair pair--first">
          <h3>Education</h3>
          <div>
            <p>{education.degree}</p>
            <p className="meta">
              {education.school} · {education.year}
            </p>
          </div>
        </div>
        <div className="pair">
          <h3>Certifications</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Initiatives() {
  return (
    <section className="section" id="initiatives">
      <div className="wrap">
        <div className="section__head">
          <h2>Initiatives and experiments</h2>
          <p className="section__lead">
            Internal tools, process improvements, and side builds: the smaller work that moved the
            needle.
          </p>
        </div>
        <div className="grid2">
          {initiatives.map((it) => (
            <article className="item" key={it.name}>
              <h3>{it.name}</h3>
              <p className="meta">{it.context}</p>
              <p>{it.description}</p>
              <Stack items={it.stack} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PetProjects() {
  return (
    <section className="section" id="pet-projects">
      <div className="wrap">
        <div className="section__head">
          <h2>Pet projects</h2>
          <p className="section__lead">
            Things I build for fun and to learn: personal apps, tools, and experiments outside of
            work.
          </p>
        </div>
        <ul className="list">
          {petProjects.map((p) => (
            <li key={p.name}>
              <div>
                <h3>
                  {p.url ? (
                    <a className="list__link" href={p.url} target="_blank" rel="noreferrer">
                      {p.name} <ArrowIcon />
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p className="meta">{p.tagline}</p>
              </div>
              <p>{p.description}</p>
              <Stack items={p.stack} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div>
          <h2>{contact.headline}</h2>
          <p>{contact.text}</p>
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            {contact.action}
          </a>
        </div>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                in/john-renzo-sabado
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Initiatives />
        <PetProjects />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          Designed and built by {profile.name} · {new Date().getFullYear()}
        </div>
      </footer>
    </>
  )
}
