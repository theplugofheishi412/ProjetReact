import PhoneCarousel from './PhoneCarousel.jsx'
import googleplay from '../assets/googleplay.png'
import appstorebtn from '../assets/appstorebtn.png'
import { motion } from 'framer-motion'
import './Hero.css'
function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">Simplifiez vos transact</p>
        <h1>
          Votre solution mobile
          <br />
          pour <span className="hero-title-highlight">payer, envoyer, échanger</span>
        </h1>
        <p className="hero-text">
          Ahla Finance Digitale est une fintech tchadienne qui révolutionne l&apos;accès aux
          services financiers à travers une application intuitive et sécurisée.
        </p>
        <div className="hero-audio-row">
          <div className="hero-audio-dots">
            <span className="hero-audio-dot">60 x 6</span>
            <span className="hero-audio-dot">60 x 6</span>
            <span className="hero-audio-dot">60 x 6</span>
          </div>
          <button className="hero-audio-play" aria-label="Lire la présentation">
            ▶
          </button>
        </div>
        <div className="hero-subsection">
          <p className="hero-subtitle-strong">Une solution déjà adoptée au Tchad</p>
          <p className="hero-subtitle-text">
            Rejoignez le mouvement vers une finance plus simple et accessible
          </p>
          <div className="store-buttons">
            <img className='store-btn store-btn-google' src={googleplay} alt="Disponible sur Google Play" />
            <img className='store-btn store-btn-apple' src={appstorebtn} alt="Télécharger dans l'App Store" />
          </div>
        </div>
      </div>
      <div className="hero-image">
        <PhoneCarousel />
      </div>
    </section>
  )
}

export default Hero

