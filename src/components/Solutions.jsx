import { motion } from 'framer-motion'
import { FaExchangeAlt, FaQrcode, FaRegMoneyBillAlt } from 'react-icons/fa'
import phoneFrame from '../assets/iphonescren.png'
import transfert from '../assets/Transfert d’argent.png'
import transactions from '../assets/Transactions.png'
import services from '../assets/Services.png'
import qr from '../assets/Scan Carte QR.png'
import qr2 from '../assets/Carte QR.png'

function PhoneMock({ screen, alt, className = '' }) {
  return (
    <div className={`relative w-[280px] sm:w-[320px] ${className}`}>
      <img src={phoneFrame} alt="" className="block w-full h-auto" />
      <img
        src={screen}
        alt={alt}
        className="absolute top-[8%] left-[8%] w-[84%] h-[84%] rounded-[24px] object-cover"
      />
    </div>
  )
}

const items = [
  {
    id: 'transfer',
    pill: 'Nos solutions digitales',
    title: 'Transférez et payez en toute simplicité',
    text: "Effectuez vos transferts d'argent et paiements mobiles en quelques secondes, où que vous soyez. Grâce à une interface intuitive, Ahla rend les transactions rapides, sûres et accessibles à tous.",
    Icon: FaRegMoneyBillAlt,
    mainScreen: transfert,
    floatScreen: transactions,
  },
  {
    id: 'convert',
    pill: 'Nos solutions digitales',
    title: 'Convertissez vos devises en toute confiance',
    text: "Avec notre outil intégré de change, échangez vos devises au meilleur taux du marché local. Plus besoin de se déplacer, tout se fait directement depuis l'application, en toute transparence.",
    Icon: FaExchangeAlt,
    mainScreen: transactions,
    floatScreen: services,
    reverse: true,
  },
  {
    id: 'qr',
    pill: 'Nos solutions digitales',
    title: 'Paiements rapides par QR Code',
    text: "Réglez vos achats en un scan grâce au QR code sécurisé. Une solution moderne pour les commerces et les clients, sans besoin de contact ni d'espèces. Rapide, pratique et sans stress.",
    Icon: FaQrcode,
    mainScreen: qr,
    floatScreen: qr2,
  },
]

function Solutions() {
  return (
    <section className="px-6 sm:px-10 lg:px-16 py-12">
      <div className="space-y-10 max-w-7xl mx-auto">
        {items.map(({ id, pill, title, text, Icon, mainScreen, floatScreen, reverse }, index) => (
          <motion.div
            key={id}
            className="sticky relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#0b2a55] to-[#0a2347] shadow-[0_24px_70px_rgba(2,6,23,0.22)]"
            style={{ 
              top: `${80 + (index * 24)}px`,
              zIndex:  index + 1
            }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center p-8 sm:p-10 lg:p-14 ${reverse ? 'lg:[&>*:first-child]:order-1' : ''}`}>
              <div className="relative flex justify-center">
                <PhoneMock screen={mainScreen} alt={title} />
                <PhoneMock
                  screen={floatScreen}
                  alt=""
                  className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2 w-[220px] opacity-95"
                />
              </div>

              <div className="text-left">
                <div className="mb-6 flex justify-center lg:justify-start">
                  <span className="inline-flex items-center rounded-full border border-blue-300/20 bg-blue-500/20 px-4 py-1 text-sm font-semibold text-blue-100">
                    {pill}
                  </span>
                </div>

                <div className="mb-6 flex justify-center lg:justify-start">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
                    <Icon className="h-8 w-8 text-[#0b2a55]" />
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {title}
                </h3>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-200/80">
                  {text}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export default Solutions

