import appstrorebtn from '../assets/appstorebtn.png'
import googleplay from '../assets/googleplay.png'
import LogoAhlaPNG from '../assets/LogoAhlaPNG.png'
import './footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <div className="footer-logo">
            <a href="#"><img src={LogoAhlaPNG} alt="Ahla Finance Logo" /></a>
          </div>
          <p>
            Nous créons des expériences digitales innovantes pour les entreprises visionnaires.
          </p>
          <div className="footer-newsletter-block">
            <span className="footer-newsletter-label">Restez informé</span>
            <div className="newsletter">
              <input type="email" placeholder="Votre email" />
              <button className="newsletter-submit" aria-label="S&apos;inscrire à la newsletter">
                ↗
              </button>
            </div>
            <p className="footer-small">
              En vous inscrivant, vous acceptez nos conditions d&apos;utilisation.
            </p>
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigation</h4>
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>contact@ahla-finance.com</p>
          <p>+235 61 75 07 07</p>
        </div>
        <div className="footer-col">
          <h4>Application Mobile</h4>
          <img className='store-btn store-btn-apple' src={appstrorebtn} alt="App Store" />
          <img className='store-btn store-btn-google' src={googleplay} alt="Google Play" />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Tous droits réservés</span>
        <div className="footer-bottom-right">
          <div className="footer-socials">
            <span>f</span>
            <span>in</span>
            <span>ig</span>
          </div>
          <span>ByiTEA</span>
        </div>
        <button
          className="footer-scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut de page"
        >
          ↑
        </button>
      </div>
    </footer>
  )
}

export default Footer

