import './App.css'
import './Responsive.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Solutions from './components/Solutions.jsx'
import About from './components/About.jsx'
import Steps from './components/Steps.jsx'
import Screens from './components/Screens.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      
      <About />
      
      <Steps />
      
      <Footer />
    </div>
  )
}

export default App
