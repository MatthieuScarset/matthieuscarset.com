export function Footer({ profile, footer }) {
  return <footer><span>{footer.copyright} {new Date().getFullYear()} {profile.name}</span><span className="mono">{profile.location}</span><a href="/#contact">{footer.contact}</a></footer>
}
