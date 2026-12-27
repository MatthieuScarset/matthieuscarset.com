export function Hero({ profile, hero, activeImage }) {
  return (
    <section className="hero section-grid">
      <div className="hero-copy">
        <p className="kicker"><span className="status-dot" /> {hero.availability}</p>
        <h1>{hero.title}</h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">{hero.workCta} <span>↓</span></a><a className="text-link" href="/downloads/matthieu-scarset-cv.pdf" download="matthieu-scarset-cv.pdf">{hero.cvCta} <span>↓</span></a></div>
      </div>
      <div className="hero-aside"><div className="orb photo-orb">{hero.images.map((image, imageIndex) => <img className={imageIndex === activeImage ? 'is-active' : ''} key={image.src} src={image.src} alt={image.alt} />)}</div><p className="aside-note">01 / 04<br /><span>Profile</span></p></div>
    </section>
  )
}
