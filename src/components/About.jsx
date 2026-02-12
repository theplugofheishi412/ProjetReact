import iphonescren from '../assets/iphonescren.png'
import SCR from '../assets/SCR.png'
import appscreen from '../assets/appscreen.png'
import { motion } from 'framer-motion'
import './About.css'

function About() {
  return (
    <motion.section
      id="apropos"
      className="section about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="about-header">
        <span className="about-pill">À propos de nous</span>
        <h2>
          Une interface fluide qui transforme les{' '}
          <span className="about-highlight">visiteurs en utilisateurs engagés</span>
        </h2>
      </div>
      <div className="about-layout">
        <div className="about-stats">
          <div className="about-stat-circle">
            <span className="about-stat-main">25M+</span>
            <span className="about-stat-label">Utilisateurs</span>
          </div>
          <div className="about-stat-circle">
            <span className="about-stat-main">500+</span>
            <span className="about-stat-label">Avis</span>
          </div>
          <div className="about-stat-circle">
            <span className="about-stat-main">1+</span>
            <span className="about-stat-label">Pays</span>
          </div>
          <div className="about-stat-circle">
            <span className="about-stat-main">8M+</span>
            <span className="about-stat-label">Abonnés</span>
          </div>
        </div>

        <div className="about-phone-wrapper">
          <img src={appscreen} alt="Écran Ahla Finance" className="about-phone-image" />
        </div>

        <div className="about-right">
          <p className="about-text">
            Ahla Finance Digitale révolutionne les services financiers au Tchad en offrant une
            plateforme numérique simple et intuitive, permettant à chaque utilisateur d&apos;accéder
            aux services de transfert d&apos;argent, paiement mobile, change de devises, et bien
            plus.
          </p>
          <div className="about-actions">
            <div className="about-cta-card">
              <img className='scr' src={SCR} alt="App Store" />
            </div>
            <button className="btn-primary about-cta-button">Essayer gratuitement</button>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About

