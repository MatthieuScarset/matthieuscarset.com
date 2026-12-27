export function ProjectDetail({ project, detail, onBack }) {
  return (
    <section className="project-detail section-grid">
      <div className="project-detail-aside">
        <button className="back-link" type="button" onClick={onBack}>← {detail.back}</button>
        <p className="section-label">{project.tag}</p>
      </div>
      <div className="project-detail-body">
        <p className="kicker">Selected work</p>
        <h1>{project.title}</h1>
        <p className="project-detail-intro">{project.description}</p>
        <div className="project-detail-grid">
          <div><p className="section-label">{detail.context}</p><p>{project.detail.context}</p></div>
          <div><p className="section-label">{detail.approach}</p><p>{project.detail.approach}</p></div>
          <div><p className="section-label">{detail.outcome}</p><p>{project.detail.outcome}</p></div>
        </div>
        <div className="project-stack"><p className="section-label">{detail.stack}</p><p>{project.detail.stack}</p></div>
      </div>
    </section>
  )
}
