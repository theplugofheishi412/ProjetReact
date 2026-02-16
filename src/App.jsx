import { BrowserRouter  , Routes, Route } from 'react-router-dom'
import Accueil from './Pages/Accueil.jsx'
import About from './Pages/About.jsx'
import Faq from './Pages/Faq.jsx'
import Contact from './Pages/Contact.jsx'
import Load from './Loader/Load.jsx'
import './App.css'
function App() {
  return (
    <BrowserRouter>
     <Load/>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
