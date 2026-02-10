import appscreen from '../assets/appscreen.png'
import logo from '../assets/logo.png'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img className='logo_ahla' src={logo} alt="Logo Ahla " />
      </div>
      <nav className="navbar-center">
        <a href="#accueil">Accueil</a>
        <a href="#apropos">À propos</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="navbar-right">
        <button className="btn-outline">Téléchargez</button>
      </div>
    </header>
  )
}

export default Navbar

