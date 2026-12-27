import { StrictMode, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { parse } from 'yaml'
import contentSource from './content.yaml?raw'
import './styles.css'

const content = parse(contentSource)
const { profile, navigation, hero, about, work, skills, path, contact, footer } = content

function App() {
  const [activeGroup, setActiveGroup] = useState('All')
  const [question, setQuestion] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const visibleSkills = useMemo(
    () => activeGroup === 'All' ? skills.items : skills.items.filter((skill) => skill.group === activeGroup),
    [activeGroup],
  )

  useEffect(() => {
    const imageRotation = window.setInterval(() => {
      setActiveImage((currentImage) => (currentImage + 1) % hero.images.length)
    }, 5000)

    return () => window.clearInterval(imageRotation)
  }, [])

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
          <a href="#about">{navigation.about}</a><a href="#work">{navigation.work}</a><a href="#skills">{navigation.stack}</a><a href="#contact">{navigation.contact}</a>
        </nav>
        <a className="header-cta" href={`mailto:${profile.email}`}>{navigation.talk} <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-grid">
          <div className="hero-copy">
            <p className="kicker"><span className="status-dot" /> {hero.availability}</p>
            <h1>{hero.title}</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">{hero.workCta} <span>↓</span></a><a className="text-link" href="/downloads/matthieu-scarset-cv.pdf" download="matthieu-scarset-cv.pdf">{hero.cvCta} <span>↓</span></a></div>
          </div>
          <div className="hero-aside"><div className="orb photo-orb">{hero.images.map((image, imageIndex) => <img className={imageIndex === activeImage ? 'is-active' : ''} key={image.src} src={image.src} alt={image.alt} />)}</div><p className="aside-note">01 / 04<br /><span>Profile</span></p></div>
        </section>

        <section id="about" className="intro-section section-grid">
          <p className="section-label">{about.label}</p>
          <div className="section-body">
            <h2>{about.title.trim().split('\n').map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <br />}{line}</span>)}</h2>
            <p>{about.text}</p>
            <div className="facts">{about.facts.map((fact) => <div key={fact.number}><strong>{fact.number}</strong><span>{fact.text.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</span></div>)}</div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="section-heading"><p className="section-label">{work.label}</p><span className="mono">{work.note}</span></div>
          <div className="project-list">{work.projects.map((project, index) => <article className="project-card" key={project.title}><span className="project-index">0{index + 1}</span><div><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.description}</p></div><span className="arrow">↗</span></article>)}</div>
        </section>

        <section id="skills" className="skills-section section-grid">
          <p className="section-label">{skills.label}</p>
          <div className="section-body">
            <div className="filter-row" role="group" aria-label="Filter skills">{skills.groups.map((group) => <button className={activeGroup === group ? 'filter active' : 'filter'} key={group} onClick={() => setActiveGroup(group)}>{group}</button>)}</div>
            <div className="skill-grid">{visibleSkills.map((skill) => <div className="skill" key={skill.name}><span>{skill.name}</span><small>{skill.level}</small></div>)}</div>
          </div>
        </section>

        <section className="timeline-section section-grid">
          <p className="section-label">{path.label}</p>
          <div className="timeline">{path.experiences.map((experience) => <div className="timeline-item" key={`${experience.period}-${experience.title}`}><span className="mono">{experience.period}</span><div><h3>{experience.title}</h3><p>{experience.description}</p></div></div>)}</div>
        </section>

        <section id="contact" className="contact-section">
          <p className="section-label">{contact.label}</p>
          <div className="contact-content"><h2>{contact.title}</h2><form onSubmit={handleQuestion}><label htmlFor="question">{contact.prompt}</label><div className="question-input"><input id="question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={contact.placeholder} /><button type="submit" aria-label="Send question">↗</button></div><small>{contact.note}</small></form></div>
        </section>
      </main>

      <footer><span>{footer.copyright} {new Date().getFullYear()} {profile.name}</span><span className="mono">{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
