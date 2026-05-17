import { About } from './components/About'
import { AnimatedBackground } from './components/background/AnimatedBackground'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Skills } from './components/Skills'

function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      <AnimatedBackground />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />
        <main>
          <Hero />
          <hr className="divider" />
          <About />
          <hr className="divider" />
          <Skills />
          <hr className="divider" />
          <Experience />
          <hr className="divider" />
          <Education />
          <hr className="divider" />
        </main>
        <Contact />
      </div>
    </div>
  )
}

export default App
