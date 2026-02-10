import { useEffect, useState } from 'react'
import  iphonescren from '../assets/iphonescren.png'

const slides = [
  { id: 1, title: 'Scanner', image: iphonescren },
  { id: 2, title: 'Scanner', image: iphonescren },
  { id: 3, title: 'Scanner', image: iphonescren },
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
    <div className="hero-phone">
      <img src={current.image} alt={current.title} className="hero-phone-image" />
      <div className="hero-phone-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            className={`hero-phone-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Aller à l’écran ${slide.title}`}
          />
        ))}
      </div>
    </div>
  )
}

export default PhoneCarousel

