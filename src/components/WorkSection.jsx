export function WorkSection({ work, onProject }) {
  return (
    <section id="work" className="work-section">
      <div className="section-heading"><p className="section-label">{work.label}</p><span className="mono">{work.note}</span></div>
      <div className="project-list">{work.projects.map((project, index) => <a className="project-card" href={`/work/${project.slug}`} onClick={(event) => { event.preventDefault(); onProject(project.slug) }} key={project.title}><span className="project-index">0{index + 1}</span><div><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.description}</p></div><span className="arrow">↗</span></a>)}</div>
    </section>
  )
}
