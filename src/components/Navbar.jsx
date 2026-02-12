import logo from '../assets/logo.png'
import './Navbar.css'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img className='logo_ahla' src={logo} alt="Logo Ahla " />
      </div>
      <nav className="navbar-center">
        <Link to="/">Accueil</Link>
        <Link to="/about">À propos</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="navbar-right">
        <Button> Télécharger </Button>
      </div>
    </header>
  )
}

export default Navbar

