import portfolioData from './data/portfolioData.json'
import { useTheme } from './hooks/useTheme'
import { useScrollSpy } from './hooks/useScrollSpy'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'blog',
  'contact',
]

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeId = useScrollSpy(SECTION_IDS)

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#111111] transition-colors duration-200 dark:bg-[#0D0D0F] dark:text-white">
      <Navbar
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        brandName={portfolioData.profile.displayName}
      />

      <main>
        <Hero
          profile={portfolioData.profile}
          heroPills={portfolioData.heroPills}
          toolStrip={portfolioData.toolStrip}
        />
        <About
          about={portfolioData.about}
          profile={portfolioData.profile}
          stats={portfolioData.stats}
        />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Timeline timeline={portfolioData.timeline} />
        <Blog articles={portfolioData.articles} />
        <Contact profile={portfolioData.profile} />
      </main>

      <Footer profile={portfolioData.profile} socials={portfolioData.socials} />
    </div>
  )
}
