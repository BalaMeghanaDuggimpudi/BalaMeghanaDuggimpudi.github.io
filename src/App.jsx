import { useEffect, useMemo, useRef, useState } from 'react'
import {
  profile,
  about,
  pipeline,
  experience,
  projects,
  skillGroups,
  skillLegend,
  glossary,
} from './data.js'

/* A tag/chip label: shows the full name on hover when it is an abbreviation */
function Tag({ t }) {
  const tip = glossary[t]
  return tip ? (
    <li className="has-tip" title={tip}>
      {t}
    </li>
  ) : (
    <li>{t}</li>
  )
}

const NAV = [
  ['about', 'About'],
  ['process', 'How I ship'],
  ['journey', 'Journey'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ── helpers ─────────────────────────────────────────── */

function monthsBetween(from, to) {
  const [fy, fm] = from.split('-').map(Number)
  const end = to ? to.split('-').map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1]
  return (end[0] - fy) * 12 + (end[1] - fm) + 1
}

function useExperience() {
  return useMemo(() => {
    const total = profile.experienceSpans.reduce((s, x) => s + monthsBetween(x.from, x.to), 0)
    return { years: Math.floor(total / 12), months: total % 12 }
  }, [])
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (reducedMotion()) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    NAV.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

function SectionHead({ kicker, title, children }) {
  return (
    <header className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section-lede">{children}</p>}
    </header>
  )
}

/* ── nav ─────────────────────────────────────────────── */

function Nav() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="logo" aria-label="Back to top">
          <span className="logo-mark">BM</span>
          <span className="logo-text">{profile.shortName}</span>
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          {profile.resume && (
            <li>
              <a className="btn btn-small" href={profile.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}

/* ── hero ────────────────────────────────────────────── */

function Console() {
  const xp = useExperience()
  const lines = useMemo(
    () => [
      { t: 'cmd', v: 'whoami' },
      { t: 'out', v: `${profile.name}, ${profile.role}` },
      { t: 'cmd', v: 'status --current' },
      { t: 'kv', k: 'role', v: 'Software Engineer @ Foxconn Industrial Internet' },
      { t: 'kv', k: 'domain', v: 'Manufacturing Execution Systems, Warehouse Management Systems, AI Server Manufacturing' },
      { t: 'kv', k: 'stack', v: 'Python · FastAPI · PostgreSQL' },
      { t: 'kv', k: 'exploring', v: 'Large Language Models, Model Context Protocol, AI agents' },
      { t: 'kv', k: 'location', v: profile.location },
      { t: 'cmd', v: 'uptime' },
      {
        t: 'ok',
        v: `${xp.years} yrs ${xp.months} mos shipping production software`,
      },
    ],
    [xp]
  )
  const [shown, setShown] = useState(reducedMotion() ? lines.length : 0)

  useEffect(() => {
    if (shown >= lines.length) return
    const delay = lines[shown].t === 'cmd' ? 520 : 150
    const id = setTimeout(() => setShown((s) => s + 1), delay)
    return () => clearTimeout(id)
  }, [shown, lines])

  return (
    <div className="console" role="img" aria-label="A terminal summarizing Bala Meghana's current role, stack and experience">
      <div className="console-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="console-title">~/bala-meghana</span>
      </div>
      <div className="console-body" aria-hidden="true">
        {lines.slice(0, shown).map((l, i) => {
          if (l.t === 'cmd')
            return (
              <div key={i} className="ln">
                <span className="prompt">$</span> {l.v}
              </div>
            )
          if (l.t === 'kv')
            return (
              <div key={i} className="ln kv">
                <span className="k">{l.k}</span>
                <span className="v">{l.v}</span>
              </div>
            )
          if (l.t === 'ok')
            return (
              <div key={i} className="ln ok">
                <span className="pulse" /> {l.v}
              </div>
            )
          return (
            <div key={i} className="ln out">
              {l.v}
            </div>
          )
        })}
        <div className="ln">
          <span className="prompt">$</span> <span className="caret" />
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-id">
            <div className="avatar">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="96" height="96" />
            </div>
            <p className="eyebrow">
              <span className="live-dot" /> {profile.role} · {profile.location}
            </p>
          </div>
          <h1>
            Hi, I'm {profile.shortName}.
            <span className="grad"> {profile.tagline}</span>
          </h1>
          <p className="hero-sub">{profile.subTagline}</p>
          <div className="hero-cta">
            <a className="btn" href="#work">
              See my work
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé
              </a>
            )}
          </div>
          <ul className="hero-links">
            <li>
              <a href={`mailto:${profile.email}`}>Email</a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </div>
        <Console />
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  )
}

/* ── about ───────────────────────────────────────────── */

function About() {
  return (
    <section id="about" className="section">
      <SectionHead kicker="01 · About" title="Engineering that starts with real problems" />
      <div className="about-grid">
        <div className="about-text reveal">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <blockquote>“{about.quote}”</blockquote>
        </div>
        <aside className="about-side reveal">
          {about.pillars.map((p) => (
            <div className="pillar" key={p.title}>
              <span className="pillar-icon" aria-hidden="true">
                {p.icon}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
          <div className="langs">
            <p className="mini-label">I speak</p>
            <ul>
              {about.languages.map((l) => (
                <li key={l.name}>
                  <strong>{l.name}</strong>
                  <span>{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

/* ── pipeline ────────────────────────────────────────── */

function Pipeline() {
  const [idx, setIdx] = useState(0)
  const [auto, setAuto] = useState(!reducedMotion())
  const step = pipeline[idx]

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setIdx((i) => (i + 1) % pipeline.length), 5200)
    return () => clearInterval(id)
  }, [auto])

  const select = (i) => {
    setAuto(false)
    setIdx(i)
  }

  return (
    <section id="process" className="section section-alt">
      <SectionHead kicker="02 · How I ship" title="From a conversation on the floor to verified in production">
        My work runs the full lifecycle. Pick a stage to see what I do there.
      </SectionHead>
      <div className="pipe reveal">
        <ol className="pipe-track" role="tablist" aria-label="Delivery pipeline stages">
          {pipeline.map((s, i) => (
            <li key={s.id} className={i < idx ? 'done' : i === idx ? 'current' : ''}>
              <button
                role="tab"
                aria-selected={i === idx}
                aria-controls="pipe-panel"
                onClick={() => select(i)}
              >
                <span className="node">{String(i + 1).padStart(2, '0')}</span>
                <span className="pipe-label">{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="pipe-panel" id="pipe-panel" role="tabpanel" key={step.id}>
          <p className="pipe-cmd">
            <span className="prompt">$</span> {step.cmd}
          </p>
          <h3>{step.headline}</h3>
          <p>{step.text}</p>
          <ul className="tags">
            {step.tags.map((t) => (
              <Tag key={t} t={t} />
            ))}
          </ul>
          {auto && <div className="pipe-progress" />}
        </div>
      </div>
    </section>
  )
}

/* ── journey ─────────────────────────────────────────── */

function TimelineDetails({ e }) {
  if (e.sections) {
    return (
      <div className="tl-sections">
        {e.sections.map((sec) => (
          <div className="tl-section" key={sec.heading}>
            <p className="mini-label">{sec.heading}</p>
            {sec.items && (
              <ul>
                {sec.items.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {sec.groups && (
              <div className="course-groups">
                {sec.groups.map((g) => (
                  <div className="course-group" key={g.name}>
                    <p className="course-group-name">{g.name}</p>
                    <ul className="tags small">
                      {g.items.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {sec.defs && (
              <dl className="defs">
                {sec.defs.map((d) => (
                  <div key={d.term}>
                    <dt>{d.term}</dt>
                    <dd>{d.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        ))}
        {e.takeaway && <p className="tl-takeaway">{e.takeaway}</p>}
      </div>
    )
  }
  return (
    <ul>
      {e.points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  )
}

function Journey() {
  const [open, setOpen] = useState(() => new Set(['foxconn']))
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  return (
    <section id="journey" className="section">
      <SectionHead kicker="03 · Journey" title="Hyderabad → Pune → Houston">
        Two industries, two countries, one habit: getting reliable software into the hands of the people who depend on it.
      </SectionHead>
      <ol className="timeline">
        {experience.map((e) => {
          const isOpen = open.has(e.id)
          const expandable = (e.points?.length ?? 0) > 0 || (e.sections?.length ?? 0) > 0
          return (
            <li key={e.id} className={`tl-item reveal ${e.kind}`}>
              <span className="tl-dot" aria-hidden="true" />
              <div className={`tl-card ${isOpen ? 'open' : ''}`}>
                <div className="tl-head">
                  <div>
                    <p className="tl-period">
                      {e.period} · {e.place}
                    </p>
                    <h3>
                      {e.role} <span className="at">@ {e.org}</span>
                    </h3>
                  </div>
                  <span className={`badge ${e.kind}`}>{e.kind === 'work' ? 'Work' : 'Education'}</span>
                </div>
                <p className="tl-summary">{e.summary}</p>
                {e.highlights && (
                  <ul className="tl-highlights">
                    {e.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {expandable && (
                  <>
                    <div className="tl-more" id={`tl-${e.id}`} hidden={!isOpen}>
                      <TimelineDetails e={e} />
                    </div>
                    <div className="tl-foot">
                      <ul className="tags small">
                        {e.stack.map((t) => (
                          <Tag key={t} t={t} />
                        ))}
                      </ul>
                      <button
                        className="link-btn"
                        aria-expanded={isOpen}
                        aria-controls={`tl-${e.id}`}
                        onClick={() => toggle(e.id)}
                      >
                        {isOpen ? 'Show less' : 'Show details'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/* ── work / projects ─────────────────────────────────── */

function Work() {
  return (
    <section id="work" className="section section-alt">
      <SectionHead kicker="04 · Work" title="Selected projects & case studies">
        Work details are generalized to respect confidentiality. The problems are real.
      </SectionHead>
      <div className="cards">
        {projects.map((p, i) => (
          <article className="card reveal" key={p.title} style={{ '--d': `${(i % 3) * 80}ms` }}>
            <p className="card-context">{p.context}</p>
            <h3>{p.title}</h3>
            <div className="card-block">
              <p className="mini-label">Problem</p>
              <p>{p.problem}</p>
            </div>
            <div className="card-block">
              <p className="mini-label">What I built</p>
              <p>{p.built}</p>
            </div>
            <ul className="tags small">
              {p.stack.map((t) => (
                <Tag key={t} t={t} />
              ))}
            </ul>
            {p.links?.length > 0 && (
              <div className="card-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

/* ── skills ──────────────────────────────────────────── */

function Skills() {
  const [filter, setFilter] = useState(null)
  return (
    <section id="skills" className="section">
      <SectionHead kicker="05 · Skills" title="Toolkit, with context">
        A list of keywords says little. Filter to see where I've used each one: at work, in coursework, or in what I'm exploring now.
      </SectionHead>
      <div className="skill-filter reveal" role="group" aria-label="Filter skills by where they were used">
        <button className={filter === null ? 'on' : ''} onClick={() => setFilter(null)} aria-pressed={filter === null}>
          All
        </button>
        {Object.entries(skillLegend).map(([k, v]) => (
          <button
            key={k}
            className={`f-${k} ${filter === k ? 'on' : ''}`}
            onClick={() => setFilter(filter === k ? null : k)}
            aria-pressed={filter === k}
          >
            <span className={`swatch s-${k}`} /> {v}
          </button>
        ))}
      </div>
      <div className="skill-groups">
        {skillGroups.map((g) => (
          <div className="skill-group reveal" key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((s) => {
                const dim = filter && !s.where.includes(filter)
                return (
                  <li key={s.n} className={`chip ${dim ? 'dim' : ''} ${glossary[s.n] ? 'has-tip' : ''}`} title={glossary[s.n]}>
                    {s.n}
                    <span className="chip-dots" aria-label={`Used at: ${s.where.map((w) => skillLegend[w]).join(', ')}`}>
                      {s.where.map((w) => (
                        <span key={w} className={`swatch s-${w}`} />
                      ))}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── contact ─────────────────────────────────────────── */

function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="section contact">
      <div className="contact-card reveal">
        <p className="kicker">06 · Contact</p>
        <h2>Let's build something dependable.</h2>
        <p className="section-lede">
          I'm interested in roles where thoughtful engineering meets real-world impact: full-stack, backend, enterprise integrations, and practical AI. I'd love to hear from you.
        </p>
        <div className="contact-actions">
          <a className="btn" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <button className="btn btn-ghost" onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          {profile.github && (
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}
        </div>
        <p className="contact-email mono">{profile.email}</p>
      </div>
      <footer className="footer">
        <span className="mono">
          <span className="pulse" /> all systems operational
        </span>
        <span>
          © {new Date().getFullYear()} {profile.name} · Built with React
        </span>
      </footer>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#about" className="skip">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Pipeline />
        <Journey />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
