import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { parse } from 'yaml'
import contentSource from './content.yaml?raw'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PathSection } from './components/PathSection'
import { ProjectDetail } from './components/ProjectDetail'
import { SkillsSection } from './components/SkillsSection'
import { WorkSection } from './components/WorkSection'
import './styles.css'

const content = parse(contentSource)
const { profile, navigation, hero, about, work, skills, path, contact, footer } = content

function App() {
  const [activeGroup, setActiveGroup] = useState('All')
  const [activeImage, setActiveImage] = useState(0)
  const [pathname, setPathname] = useState(window.location.pathname)
  const selectedProject = pathname.startsWith('/work/')
    ? work.projects.find((project) => project.slug === pathname.split('/')[2])
    : null

  useEffect(() => {
    const imageRotation = window.setInterval(() => {
      setActiveImage((currentImage) => (currentImage + 1) % hero.images.length)
    }, 5000)
    return () => window.clearInterval(imageRotation)
  }, [])

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(nextPath) {
    window.history.pushState({}, '', nextPath)
    setPathname(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="grain" aria-hidden="true" />
      <Header navigation={navigation} images={hero.images} activeImage={activeImage} onHome={() => navigate('/')} />
      <main id="top">
        {selectedProject ? <ProjectDetail project={selectedProject} detail={work.detail} onBack={() => navigate('/')} /> : <>
          <Hero profile={profile} hero={hero} activeImage={activeImage} />
          <AboutSection about={about} />
          <WorkSection work={work} onProject={(slug) => navigate(`/work/${slug}`)} />
          <SkillsSection skills={skills} activeGroup={activeGroup} onGroupChange={setActiveGroup} />
          <PathSection path={path} />
          <ContactSection contact={contact} />
        </>}
      </main>
      <Footer profile={profile} footer={footer} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
