import { BrowserRouter  , Routes, Route } from 'react-router-dom'
import Accueil from './Pages/Accueil.jsx'
import About from './Pages/About.jsx'
import FAQ from './Pages/FAQ.jsx'
import Contact from './Pages/Contact.jsx'


import './App.css'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
