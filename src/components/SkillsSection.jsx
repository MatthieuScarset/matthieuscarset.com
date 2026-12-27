export function SkillsSection({ skills, activeGroup, onGroupChange }) {
  const visibleSkills = activeGroup === 'All' ? skills.items : skills.items.filter((skill) => skill.group === activeGroup)

  return (
    <section id="skills" className="skills-section section-grid">
      <p className="section-label">{skills.label}</p>
      <div className="section-body">
        <div className="filter-row" role="group" aria-label="Filter skills">{skills.groups.map((group) => <button className={activeGroup === group ? 'filter active' : 'filter'} key={group} onClick={() => onGroupChange(group)}>{group}</button>)}</div>
        <div className="skill-grid">{visibleSkills.map((skill) => <div className="skill" key={skill.name}><span>{skill.name}</span><small>{skill.level}</small></div>)}</div>
      </div>
    </section>
  )
}
