export function PathSection({ path }) {
  return (
    <section className="timeline-section section-grid">
      <p className="section-label">{path.label}</p>
      <div className="timeline">{path.experiences.map((experience) => <div className="timeline-item" key={`${experience.period}-${experience.title}`}><span className="mono">{experience.period}</span><div><h3>{experience.title}</h3><p>{experience.description}</p></div></div>)}</div>
    </section>
  )
}
