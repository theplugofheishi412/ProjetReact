import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Offre.css';
import ergonomie from '../assets/ergonome.png'
import security from '../assets/security.png'
import support from '../assets/support.png'
import navigation from '../assets/navigation.png'
import gestion from '../assets/gestion.png'
import recharge from '../assets/recharge-1.png'

function Offre() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const autoPlayRef = useRef();

    const offers = [
        {
            icon: ergonomie,
            title: "Ergonomie pensée pour tous",
            description: "L'application Ahla est intuitive et facile à utiliser, accessible à tous dès la première utilisation."
        },
        {
            icon: security,
            title: "Sécurité certifiée",
            description: "Nous respectons les normes internationales pour garantir la protection de vos données."
        },
        {
            icon: support,
            title: "Support à votre écoute",
            description: "Notre service client est disponible 7 jours sur 7, prêt à vous assister à tout moment."
        },
        {
            icon: navigation,
            title: "Navigation intuitive",
            description: "Une interface simple qui facilite toutes vos opérations quotidiennes, en toute simplicité."
        },
        {
            icon: gestion,
            title: "Gestion de requêtes simplifiée",
            description: "Envoyez des demandes de paiement, crédit, ou factures facilement via l'application."
        },
        {
            icon: recharge,
            title: "Rechargement pratique",
            description: "Rechargez votre compte Ahla depuis divers points ou avec votre carte bancaire."
        }
    ];

    // Auto-play
    useEffect(() => {
        if (!isHovered) {
            autoPlayRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % offers.length);
            }, 3000);
        }

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isHovered, offers.length]);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? offers.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % offers.length);
    };

    // Fonction pour obtenir les cartes visibles (3 cartes)
    const getVisibleCards = () => {
        const cards = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentIndex + i) % offers.length;
            cards.push({ ...offers[index], key: index });
        }
        return cards;
    };
  return (
        <section id="offre" className="offre min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-5 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[30%] left-[20%] w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-[30%] right-[20%] w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl w-full mx-auto relative z-10">
                {/* Title */}
                <motion.h2 
                    className="offre-title text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-20 text-gray-900 tracking-tight"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="span-txt ">Nous vous</span> offrons
                </motion.h2>

                {/* Carousel Container */}
                <div className="value_slider">
                    <div 
                        className="relative"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        {/* Navigation Buttons */}
                        <motion.button
                            onClick={handlePrev}
                            className="owl-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-12 h-12 flex items-center justify-center rounded-full bg-white border-2 border-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 shadow-lg z-20 text-3xl font-light"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Previous"
                        >
                            ‹
                        </motion.button>

                        <motion.button
                            onClick={handleNext}
                            className="owl-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-12 h-12 flex items-center justify-center rounded-full bg-white border-2 border-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 shadow-lg z-20 text-3xl font-light"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Next"
                        >
                            ›
                        </motion.button>

                        {/* Cards Grid */}
                        <div className="owl-stage-outer overflow-hidden px-2">
                            <motion.div 
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                {getVisibleCards().map((offer, idx) => (
                                    <motion.div
                                        key={`${offer.key}-${currentIndex}`}
                                        className="item"
                                        initial={{ opacity: 0, x: 100 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ 
                                            duration: 0.5,
                                            delay: idx * 0.1
                                        }}
                                    >
                                        <div className="value_block bg-white rounded-3xl p-10 md:p-12 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full flex flex-col min-h-[400px]">
                                            {/* Icon */}
                                            <motion.div 
                                                className="icon mb-8"
                                                whileHover={{ scale: 1.05, y: -4 }}
                                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                            >
                                                <div className="w-28 h-28 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/40">
                                                    <img 
                                                        src={offer.icon} 
                                                        alt={offer.title}
                                                        className="w-14 h-14 object-contain filter brightness-0 invert"
                                                    />
                                                </div>
                                            </motion.div>

                                            {/* Text */}
                                            <div className="text text-center flex-1 flex flex-col">
                                                <h3 className="text-2xl font-semibold text-gray-900 mb-4 leading-tight">
                                                    {offer.title}
                                                </h3>
                                                <p className="text-lg text-gray-600 leading-relaxed">
                                                    {offer.description}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center gap-2 mt-10">
                    {offers.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                index === currentIndex 
                                    ? 'w-8 bg-blue-600' 
                                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                            }`}
                            aria-label={`Aller à l'offre ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Offre;