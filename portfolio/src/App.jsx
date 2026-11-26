import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { portfolioData } from './data/portfolioData'

export default function App() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.id)
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sectionElements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id)
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0.05,
      }
    )

    sectionElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar
        personal={portfolioData.personal}
        navLinks={portfolioData.navLinks}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero
          personal={portfolioData.personal}
          highlights={portfolioData.highlights}
        />

        <About personal={portfolioData.personal} />

        <Skills skillGroups={portfolioData.skillGroups} />

        <Experience experience={portfolioData.experience} />

        <Projects
          projects={portfolioData.projects}
          githubProfileUrl={portfolioData.personal.github}
        />

        <Education
          education={portfolioData.education}
          certifications={portfolioData.certifications}
        />

        <Contact personal={portfolioData.personal} />
      </main>

      <Footer
        personal={portfolioData.personal}
        navLinks={portfolioData.navLinks}
      />
    </div>
  )
}
