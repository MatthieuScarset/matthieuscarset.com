import { StrictMode, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { experiences, profile, projects, skills } from './content'
import './styles.css'

function App() {
  const [activeGroup, setActiveGroup] = useState('All')
  const [question, setQuestion] = useState('')
  const groups = ['All', ...new Set(skills.map((skill) => skill.group))]
  const visibleSkills = useMemo(
    () => activeGroup === 'All' ? skills : skills.filter((skill) => skill.group === activeGroup),
    [activeGroup],
  )

  function handleQuestion(event) {
    event.preventDefault()
    if (!question.trim()) return
    setQuestion('')
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Back to top">MS<span>.</span></a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a><a href="#work">Work</a><a href="#skills">Stack</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href={`mailto:${profile.email}`}>Let&apos;s talk <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-grid">
          <div className="hero-copy">
            <p className="kicker"><span className="status-dot" /> Available for thoughtful projects</p>
            <h1>Building the <em>quietly</em> powerful web.</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span>↓</span></a><a className="text-link" href={`mailto:${profile.email}`}>Download CV <span>↗</span></a></div>
          </div>
          <div className="hero-aside"><div className="orb" aria-hidden="true"><span>MS</span></div><p className="aside-note">01 / 04<br /><span>Profile</span></p></div>
        </section>

        <section id="about" className="intro-section section-grid">
          <p className="section-label">01 — A little context</p>
          <div className="section-body">
            <h2>Technology is a team sport.</h2>
            <p>I help teams move from tangled requirements to clear, durable systems. My sweet spot sits between product thinking, technical leadership and hands-on delivery.</p>
            <div className="facts"><div><strong>01</strong><span>Make it clear<br />before making it clever.</span></div><div><strong>02</strong><span>Automate the repeatable,<br />protect the human.</span></div><div><strong>03</strong><span>Leave systems better<br />than you found them.</span></div></div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="section-heading"><p className="section-label">02 — Selected work</p><span className="mono">A few directions I explore</span></div>
          <div className="project-list">{projects.map((project, index) => <article className="project-card" key={project.title}><span className="project-index">0{index + 1}</span><div><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.description}</p></div><span className="arrow">↗</span></article>)}</div>
        </section>

        <section id="skills" className="skills-section section-grid">
          <p className="section-label">03 — The toolbox</p>
          <div className="section-body">
            <div className="filter-row" role="group" aria-label="Filter skills">{groups.map((group) => <button className={activeGroup === group ? 'filter active' : 'filter'} key={group} onClick={() => setActiveGroup(group)}>{group}</button>)}</div>
            <div className="skill-grid">{visibleSkills.map((skill) => <div className="skill" key={skill.name}><span>{skill.name}</span><small>{skill.level}</small></div>)}</div>
          </div>
        </section>

        <section className="timeline-section section-grid">
          <p className="section-label">04 — The path</p>
          <div className="timeline">{experiences.map((experience) => <div className="timeline-item" key={experience.period}><span className="mono">{experience.period}</span><div><h3>{experience.title}</h3><p>{experience.description}</p></div></div>)}</div>
        </section>

        <section id="contact" className="contact-section">
          <p className="section-label">05 — Start a conversation</p>
          <div className="contact-content"><h2>Have a good<br /><em>problem?</em></h2><form onSubmit={handleQuestion}><label htmlFor="question">Ask me anything about my work</label><div className="question-input"><input id="question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. How do you approach a platform migration?" /><button type="submit" aria-label="Send question">↗</button></div><small>This will connect to my personal knowledge base soon.</small></form></div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span className="mono">{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
