import { useEffect, useState } from 'react'
import phoneFrame from '../assets/iphonescren.png'
import transfert from '../assets/Transfert d’argent.png'
import transfert1 from '../assets/Transfert d’argent-1.png'
import confirmer from '../assets/Confirmer le transfert.png'
import succes from '../assets/Transfert réussi  !.png'

const slides = [
  { id: 1, title: 'Transfert d’argent', image: transfert },
  { id: 2, title: 'Transfert d’argent (étape 2)', image: transfert1 },
  { id: 3, title: 'Confirmer le transfert', image: confirmer },
  { id: 4, title: 'Transfert réussi', image: succes },
]

function PhoneCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const current = slides[index]

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-[270px]">
        <img src={phoneFrame} alt="" className="absolute w-full h-auto z-11" />
        <img
          src={current.image}
          alt={current.title}
          className="relative top-2 left-1/2 w-[92%] h-[90%] rounded-[24px] object-cover -translate-x-1/2 z-10"
        />
      </div>

      <div className="flex gap-1.5">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setIndex(i)}
            aria-label={`Aller à l’écran ${slide.title}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-4 bg-blue-600' : 'w-1.5 bg-slate-400/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default PhoneCarousel

