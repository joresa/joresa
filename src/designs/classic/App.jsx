import { useState, useEffect } from 'react'
import './styles.css'
import {
  profile,
  stats,
  experience,
  skills,
  projects,
  initiatives,
  petProjects,
  testimonials,
  certifications,
  education,
} from '../../data.js'

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Initiatives', '#initiatives'],
    ['Pet Projects', '#pet-projects'],
    ['Contact', '#contact'],
  ]
  return (
    <header className="nav">
      <a href="#top" className="nav__logo">
        <span className="nav__bracket">&lt;</span>jrs<span className="nav__bracket">/&gt;</span>
      </a>
      <button
        className="nav__toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '✕' : '☰'}
      </button>
      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav__cta" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <p className="hero__greeting">
          <span className="blink">$</span> Hi, my name is
        </p>
        <h1 className="hero__name">{profile.name}.</h1>
        <h2 className="hero__title">{profile.title}</h2>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View my work
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            Contact me
          </a>
        </div>
        <div className="hero__meta">
          <span>📍 {profile.location}</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            in/john-renzo-sabado ↗
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <h2 className="section__title">
        <span className="section__num">01.</span> About me
      </h2>
      <div className="about">
        <p className="about__text">{profile.summary}</p>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat__value">{s.value}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <h2 className="section__title">
        <span className="section__num">02.</span> Experience
      </h2>
      <div className="timeline">
        {experience.map((job, i) => (
          <article className="job" key={i}>
            <div className="job__dot" />
            <div className="job__head">
              <h3 className="job__role">
                {job.role} <span className="job__at">@ {job.company}</span>
              </h3>
              <span className="job__period">{job.period}</span>
            </div>
            <p className="job__sub">
              {job.sub} · {job.location}
            </p>
            <ul className="job__points">
              {job.points.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
            <div className="tags">
              {job.stack.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="section__title">
        <span className="section__num">03.</span> Skills
      </h2>
      <div className="skills">
        {skills.map((cat) => (
          <div className="skillcard" key={cat.group}>
            <h3 className="skillcard__title">{cat.group}</h3>
            <div className="tags">
              {cat.items.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section__title">
        <span className="section__num">04.</span> Projects &amp; Freelance
      </h2>
      <div className="projects">
        {projects.map((p) => (
          <article className="project" key={p.name}>
            <div className="project__top">
              <span className="project__folder">▣</span>
              <a href={p.url} target="_blank" rel="noreferrer" className="project__link">
                ↗
              </a>
            </div>
            <h3 className="project__name">
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.name}
              </a>
            </h3>
            <p className="project__role">
              {p.role} · {p.period}
            </p>
            <p className="project__desc">{p.description}</p>
            <div className="tags tags--mono">
              {p.stack.map((t) => (
                <span className="tag tag--sm" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="extras">
        <div className="extras__col">
          <h3 className="extras__title">Education</h3>
          <p className="extras__main">{education.degree}</p>
          <p className="extras__sub">
            {education.school} · {education.year}
          </p>
        </div>
        <div className="extras__col">
          <h3 className="extras__title">Certifications</h3>
          <div className="tags">
            {certifications.map((c) => (
              <span className="tag tag--sm" key={c}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Initiatives() {
  return (
    <section className="section" id="initiatives">
      <h2 className="section__title">
        <span className="section__num">05.</span> Initiatives &amp; Experiments
      </h2>
      <p className="section__lead">
        Internal tools, process improvements, and side builds — the smaller work
        that moved the needle.
      </p>
      <div className="projects">
        {initiatives.map((it) => (
          <article className="project" key={it.name}>
            <div className="project__top">
              <span className="project__folder">▣</span>
            </div>
            <h3 className="project__name">{it.name}</h3>
            <p className="project__role">{it.context}</p>
            <p className="project__desc">{it.description}</p>
            <div className="tags tags--mono">
              {it.stack.map((t) => (
                <span className="tag tag--sm" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function PetProjects() {
  return (
    <section className="section" id="pet-projects">
      <h2 className="section__title">
        <span className="section__num">06.</span> Pet Projects
      </h2>
      <p className="section__lead">
        Things I build for fun and to learn — personal apps, tools, and
        experiments outside of work.
      </p>
      <div className="petgrid">
        {petProjects.map((p) => {
          const Wrap = p.url ? 'a' : 'div'
          const wrapProps = p.url
            ? { href: p.url, target: '_blank', rel: 'noreferrer' }
            : {}
          return (
            <Wrap className="pet" key={p.name} {...wrapProps}>
              <div className="pet__head">
                <span className="pet__icon">&gt;_</span>
                {p.url && <span className="pet__link">↗</span>}
              </div>
              <h3 className="pet__name">{p.name}</h3>
              <p className="pet__tagline">{p.tagline}</p>
              <p className="pet__desc">{p.description}</p>
              <div className="tags tags--mono">
                {p.stack.map((t) => (
                  <span className="tag tag--sm" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Wrap>
          )
        })}
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.length
  const go = (n) => setI((n + count) % count)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setI((p) => (p + 1) % count), 6000)
    return () => clearInterval(id)
  }, [paused, count])

  const t = testimonials[i]
  return (
    <section className="section" id="testimonials">
      <h2 className="section__title">
        <span className="section__num">07.</span> Shout-outs &amp; feedback
      </h2>
      <div
        className="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          className="carousel__arrow carousel__arrow--prev"
          aria-label="Previous testimonial"
          onClick={() => go(i - 1)}
        >
          ‹
        </button>

        <figure className="quote" key={i}>
          <span className="quote__mark">&ldquo;</span>
          <blockquote className="quote__text">{t.quote}</blockquote>
          <figcaption className="quote__by">
            <span className="quote__name">{t.name}</span>
            <span className="quote__role">
              {t.role} · {t.company}
            </span>
          </figcaption>
        </figure>

        <button
          className="carousel__arrow carousel__arrow--next"
          aria-label="Next testimonial"
          onClick={() => go(i + 1)}
        >
          ›
        </button>
      </div>

      <div className="dots">
        {testimonials.map((_, j) => (
          <button
            key={j}
            className={`dot ${j === i ? 'is-active' : ''}`}
            aria-label={`Go to testimonial ${j + 1}`}
            onClick={() => setI(j)}
          />
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section section--contact" id="contact">
      <p className="section__num">07. What's next?</p>
      <h2 className="contact__title">Let's build something.</h2>
      <p className="contact__text">
        I'm always open to discussing full-stack roles, freelance projects, or
        interesting engineering problems. The fastest way to reach me is email.
      </p>
      <a className="btn btn--primary" href={`mailto:${profile.email}`}>
        Say hello
      </a>
      <div className="contact__links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed &amp; built by {profile.name} · {new Date().getFullYear()}
      </p>
    </footer>
  )
}

export default function App() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight)
      setProgress(Math.min(scrolled, 1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="scrollbar" style={{ transform: `scaleX(${progress})` }} />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Initiatives />
        <PetProjects />
        {/* <Testimonials /> hidden until real quotes replace the placeholders in data.js */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
