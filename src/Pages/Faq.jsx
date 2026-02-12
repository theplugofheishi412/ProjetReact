import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Cards from '../components/cards.jsx'
import '../components/Faq.css'

const FAQ_DATA = [
  {
    id: 1,
    question: 'Comment créer un compte sur Ahla Finance ?',
    answer: "Téléchargez l'application Ahla Finance depuis le Play Store ou l'App Store, puis suivez les étapes d'inscription. Vous aurez besoin de votre numéro de téléphone et d'une pièce d'identité valide pour finaliser la création de votre compte."
  },
  {
    id: 2,
    question: 'Comment faire un transfert d\'argent avec Ahla Finance ?',
    answer: "Ouvrez l'application, sélectionnez « Transfert », entrez le numéro du bénéficiaire ou choisissez un contact, indiquez le montant et validez. Le transfert est effectué instantanément vers tout compte Ahla."
  },
  {
    id: 3,
    question: 'Comment changer des devises avec Ahla Finance ?',
    answer: "Accédez à la section « Change » dans l'application. Sélectionnez la devise source et la devise de destination, entrez le montant souhaité. Le taux de change du jour s'affiche automatiquement avant confirmation."
  },
  {
    id: 4,
    question: 'Comment payer avec un QR code ?',
    answer: "Ouvrez l'application et scannez le QR code affiché chez le commerçant ou générez votre propre QR code pour recevoir un paiement. La transaction est sécurisée et instantanée."
  },
  {
    id: 5,
    question: "Est-ce qu'il y a des frais lors des transactions ?",
    answer: "Ahla Finance applique des frais transparents et compétitifs selon le type d'opération. Les frais exacts sont affichés avant chaque validation. Certaines opérations comme les vérifications de solde sont gratuites."
  },
  {
    id: 6,
    question: 'Comment recharger mon compte Ahla ?',
    answer: "Plusieurs options : dépôt en espèces chez un agent partenaire Ahla, virement bancaire, ou lien avec votre carte bancaire dans l'application. Consultez la section « Recharger » pour les points de dépôt proches de vous."
  },
  {
    id: 7,
    question: "Est-ce que mon argent est en sécurité sur Ahla Finance ?",
    answer: "Oui. Ahla Finance est régulée et applique des normes de sécurité strictes. Vos fonds sont protégés et vos données personnelles sont chiffrées. Nous sommes conformes aux réglementations en vigueur."
  },
  {
    id: 8,
    question: "Que faire si j'oublie mon mot de passe ?",
    answer: "Sur l'écran de connexion, cliquez sur « Mot de passe oublié ». Vous recevrez un code de réinitialisation par SMS sur le numéro enregistré. Suivez les étapes pour définir un nouveau mot de passe sécurisé."
  }
]

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}>
      <button
        type="button"
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="faq-question-text">{item.question}</span>
        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="faq-answer">
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  )
}

function Faq() {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const leftColumn = FAQ_DATA.slice(0, 4)
  const rightColumn = FAQ_DATA.slice(4, 8)

  return (
    <div className="faq-page">
      <Navbar />
      <section className="faq-section">
        <div className="faq-container">
          <div className="faq-header">
            <span className="faq-badge">Question & Réponse</span>
            <h2 className="faq-title">
              <span className="faq-title-blue">FAQs</span>
              <span className="faq-title-suffix"> - Foire aux questions</span>
            </h2>
          </div>
          <div className="faq-grid">
            <div className="faq-column">
              {leftColumn.map((item) => (
                <FaqItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>
            <div className="faq-column">
              {rightColumn.map((item) => (
                <FaqItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cards />
      <Footer />
    </div>
  )
}

export default Faq
