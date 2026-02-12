import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import apropos from '../assets/apropos.png';
import Footer from '../components/Footer.jsx';
import Cards from '../components/cards.jsx';

export default function AhlaFinancePresentation() {
    const [activeTab, setActiveTab] = useState('presentation');

    const tabs = [
        { id: 'presentation', label: 'Présentation' },
        { id: 'pourquoi', label: 'Pourquoi Ahla' },
        { id: 'engagements', label: 'Nos engagements' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100 relative overflow-hidden">
            <Navbar />
            {/* Subtle Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}
            />

            {/* Header */}

            <div className="relative z-10 pt-16 pb-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="badgeabout">
                        Apropos
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="text-gray-900">Découvrez </span>
                        <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                            Ahla Finance
                        </span>
                    </h1>
                    <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                        Qui sommes-nous, quelle est notre mission, et quels sont nos engagements envers vous ?
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Content Card */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Tabs */}
                            <div className="border-b border-gray-200">
                                <div className="flex gap-1 p-4">
                                    {tabs.map((tab) => {
                                        const IconComponent = tab.icon;
                                        return (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeTab === tab.id
                                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                                        : 'bg-transparent text-gray-600 hover:bg-gray-100'
                                                    }`}
                                            >

                                                {tab.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Tab Content */}
                            <div className="p-10">
                                {/* Présentation Tab */}
                                {activeTab === 'presentation' && (
                                    <div className="space-y-8 animate-fadeIn">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                                                <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                                                Qui sommes-nous ?
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed text-lg">
                                                Ahla est une équipe jeune, dynamique et passionnée, née de la volonté de répondre aux enjeux financiers au Tchad. Nous concevons des outils numériques accessibles et fiables pour accompagner chacun au quotidien.
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                                                <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                                                Notre mission
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed text-lg">
                                                Offrir à nos utilisateurs une expérience fluide, sécurisée et inclusive pour la gestion de leurs transactions et de leur budget, tout en tenant compte des réalités locales.
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                                                <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                                                Notre vision
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed text-lg">
                                                Être une référence en matière de solutions financières numériques sur le continent africain, en misant sur l'innovation, l'accessibilité et la confiance.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Pourquoi Ahla Tab */}
                                {activeTab === 'pourquoi' && (
                                    <div className="space-y-6 animate-fadeIn">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                                                <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                                                Pourquoi choisir Ahla ?
                                            </h3>
                                            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                                                <p>
                                                    Choisir Ahla, c'est opter pour une solution financière conçue pour vous, avec vous. Contrairement aux plateformes généralistes, nous avons fait le choix de construire une expérience utilisateur pensée spécifiquement pour les besoins et réalités des utilisateurs africains.
                                                </p>
                                                <p>
                                                    Nous plaçons l'humain au cœur de notre démarche. Derrière chaque fonctionnalité se cache une réflexion profonde sur la simplicité d'usage, la sécurité des données et la rapidité des transactions. En intégrant des fonctionnalités accessibles à tous et en assurant un support de proximité, nous visons à créer un lien de confiance durable avec notre communauté.
                                                </p>
                                                <p>
                                                    Ahla, c'est aussi un engagement technologique permanent. Nous améliorons continuellement notre plateforme pour vous offrir un service toujours plus fluide, plus intuitif et plus efficace.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Nos engagements Tab */}
                                {activeTab === 'engagements' && (
                                    <div className="space-y-6 animate-fadeIn">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                                                <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                                                Nos engagements
                                            </h3>
                                            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                                                <p>
                                                    Chez Ahla, nous croyons que la confiance se construit dans la durée. C'est pourquoi nous nous engageons à toujours faire preuve de transparence, aussi bien dans nos services que dans nos communications. Vous savez toujours où vont vos données, comment sont calculés les frais, et à quoi vous attendre.
                                                </p>
                                                <p>
                                                    Nous nous engageons également à rendre notre solution accessible au plus grand nombre. Cela signifie une interface simple, des frais maîtrisés et un accompagnement personnalisé. L'objectif : faire en sorte que chacun, quel que soit son niveau de familiarité avec la technologie, puisse tirer pleinement parti de notre plateforme.
                                                </p>
                                                <p>
                                                    Enfin, nous nous engageons à toujours écouter notre communauté. Vos retours guident nos décisions. Chaque mise à jour, chaque amélioration provient de vos expériences, de vos besoins et de vos suggestions.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right ImageCard  */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <img src={apropos} alt="Ahla Finance" className="w-full h-full " />
                        </div>
                    </div>
                </div>
            </div>
            {/* section*/}

            <Cards/>


            {/*style pour le badge*/}
            <style jsx>
            {`
            .badgeabout {
                color: white;
                display: inline-block;
                padding: 2px 20px;
                border-radius: 100px;
                background-color: blue;
                text-align: center;
            }`}
            </style>
            <Footer />
        </div>
    );
}