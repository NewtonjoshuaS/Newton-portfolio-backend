import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Qualifications from './components/sections/Qualifications'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div style={{ position:'absolute', width:700, height:700, borderRadius:'50%', background:'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 65%)', top:'-15%', right:'-10%', animation:'float 14s ease-in-out infinite' }} />
        <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 70%)', bottom:'5%', left:'-8%', animation:'float 18s ease-in-out infinite', animationDelay:'-8s' }} />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Qualifications />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
