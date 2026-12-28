// App.jsx: AI'm by VNS IT
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import SitiWeb from './components/SitiWeb.jsx'
import Risultati from './components/Risultati.jsx'
import Servizi from './components/Servizi-IT.jsx'
import FAQ from './components/FAQ.jsx'
import Blog from './components/Blog.jsx'
import DigitalSuite from './components/DigitalSuite.jsx'
import Contatti from './components/Contatti.jsx'
import Footer from './components/Footer.jsx'
import LangBanner from './components/LangBanner.jsx'

export default function App() {
  return (
    <>
      <LangBanner />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <SitiWeb />
        <Risultati />
        <Servizi />
        <FAQ />
        <Blog />
        <DigitalSuite />
        <Contatti />
      </main>
      <Footer />
    </>
  )
}
