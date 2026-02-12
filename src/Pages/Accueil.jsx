import '../Responsive.css'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Solutions from '../components/Solutions.jsx'
import About from '../components/About.jsx'
import Steps from '../components/Steps.jsx'
import Screens from '../components/Screens.jsx'

import Offre from '../components/Offre.jsx'
import Footer from '../components/Footer.jsx'
{{/*
    change les chemains
  Ce composant représente la page d'accueil de l'application. Il intègre tous les composants nécessaires pour afficher la page complète, y compris la barre de navigation, la section hero, les solutions, à propos, l'offre, les étapes, les captures d'écran et le pied de page.
*/}}

function Accueil() {
  return (
    <div className="app">
      {/** la bar de navigation */}
      <Navbar />
      {/** la section hero */}
      <Hero />
      {/** la section solution */}
      <Solutions/>
      {/** la section about*/}
      <About />
      {/** la section offre */}
      <Offre />
      
      <Steps />
      
      <Screens />
      
      <Footer />
    </div>
  )
}

export default Accueil
