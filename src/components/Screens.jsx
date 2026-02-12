import accueil from '../assets/Accueil.png'
import intr1 from '../assets/intrscrn1.png'
import transfert from '../assets/Transfert d’argent.png'
import transfert1 from '../assets/Transfert d’argent-1.png'
import confirmer from '../assets/Confirmer le transfert.png'
import succes from '../assets/Transfert réussi  !.png'
import { motion } from 'framer-motion'
import './Screens.css'

const screens = [
  { id: 1, label: 'Accueil', image: accueil },
  { id: 2, label: 'Introduction', image: intr1 },
  { id: 3, label: 'Transfert d’argent', image: transfert },
  { id: 4, label: 'Transfert d’argent (étape 2)', image: transfert1 },
  { id: 5, label: 'Confirmer le transfert', image: confirmer },
  { id: 6, label: 'Transfert réussi', image: succes },
]

function Screens() {
  const loopScreens = [...screens, ...screens]

  return (
    <motion.section
      className="section screens"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <span className='span'>Ecrans de l'application</span>
      <h2>Découvrez <span style={{color:"blue",fontFamily:"sans-serif"}}>les interfaces</span> de Ahla Finance</h2>
      <div className="screens-scroller">
        <div className="screens-track">
          {loopScreens.map((screen) => (
            <div key={screen.id + '-' + screen.label} className="screen-card">
              <img
                src={screen.image}
                alt={screen.label}
                className="screen-image"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Screens

