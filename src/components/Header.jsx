export function Header({ navigation, images, activeImage, onHome }) {
  return (
    <header className="site-header">
      <span className="mobile-header-album" aria-hidden="true">
        {images.map((image, imageIndex) => <img className={imageIndex === activeImage ? 'is-active' : ''} key={image.src} src={image.mobileSrc} alt="" />)}
      </span>
      <a className="brand" href="/" aria-label="Back to top" onClick={(event) => { event.preventDefault(); onHome() }}>MS<span>.</span></a>
      <nav aria-label="Primary navigation">
        <a href="/#about">{navigation.about}</a><a href="/#work">{navigation.work}</a><a href="/#skills">{navigation.stack}</a><a href="/#contact">{navigation.contact}</a>
      </nav>
      <a className="header-cta" href="/#contact">{navigation.talk} <span>↗</span></a>
    </header>
  )
}
