import howstep1 from '../assets/howstep1.png'
import howstep2 from '../assets/howstep2.png' 
import howstep3 from '../assets/howstep3.png'
import { FaApple, FaAndroid } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './Steps.css' 
import Button from './Button'

function Steps() {
  return (
    <motion.section
      className="section steps"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="steps-panel">
        <div className="steps-pill">Rapide et facile</div>
        <h2 className="steps-title" style={{color:'#ffffff'}}>Comment ça fonctionne en 3 étapes</h2>

        <div className="steps-grid-modern">
          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              <img src={howstep1} alt="Télécharger l'application" />
            </div>
            <h3>Téléchargez l&apos;app</h3>
            <div className="store-icons">
              <a href="#"> <FaAndroid size={28} /></a>
             <a href="#"> <FaApple size={28} /></a>
            </div>
            <p className="steps-sub">L&apos;application est disponible pour</p>
            <p className="steps-text">Android, Mac et Windows.</p>
          </div>

          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              <img src={howstep2} alt="Créer votre compte" />
            </div>
            <h3>Créez votre compte</h3>
            <p className="steps-sub">La création de compte est gratuite</p>
            <p className="steps-text">Inscrivez-vous gratuitement pour la période d&apos;essai.</p>
          </div>

          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              <img src={howstep3} alt="Profitez de l'application" />
            </div>
            <h3>Profitez de l&apos;application</h3>
            <p className="steps-sub">Consultez la FAQ pour toute question</p>
            <p className="steps-text">
              Profitez de notre application et partagez votre expérience incroyable.
            </p>
          </div>
        </div>

        <div className="steps-timeline" aria-hidden="true">
          <span className="steps-dot">01</span>
          <span className="steps-line" />
          <span className="steps-dot">02</span>
          <span className="steps-line" />
          <span className="steps-dot">03</span>
        </div>

        <Button>Commencez maintenant</Button>
      </div>
    </motion.section>
  )
}

export default Steps

