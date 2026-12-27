export function AboutSection({ about }) {
  return (
    <section id="about" className="intro-section section-grid">
      <p className="section-label">{about.label}</p>
      <div className="section-body">
        <h2>{about.title.trim().split('\n').map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <br />}{line}</span>)}</h2>
        <p>{about.text}</p>
        <div className="facts">{about.facts.map((fact) => <div key={fact.number}><strong>{fact.number}</strong><span>{fact.text.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</span></div>)}</div>
      </div>
    </section>
  )
}
