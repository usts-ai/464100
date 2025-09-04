import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section 
      id="accueil" 
      className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
    >
      {/* Overlay foncé pour améliorer la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-0"></div>
      
      {/* Contenu du héros */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-3xl">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Trouvez les meilleurs artisans qualifiés pour vos projets
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-200 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            La plateforme qui simplifie la mise en relation entre particuliers et professionnels du bâtiment
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <input
              type="text"
              placeholder="Quel type de travaux ?"
              className="px-6 py-4 bg-white rounded-lg shadow-lg w-full sm:w-64 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            />
            <input
              type="text"
              placeholder="Votre localisation"
              className="px-6 py-4 bg-white rounded-lg shadow-lg w-full sm:w-64 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            />
            <button className="px-8 py-4 bg-[#007BFF] text-white rounded-lg shadow-lg font-medium hover:bg-[#0056b3] transition-all transform hover:scale-105 w-full sm:w-auto">
              Rechercher
            </button>
          </motion.div>
          
          <motion.div 
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: '⚡', text: 'Rapide et facile' },
              { icon: '✅', text: 'Artisans vérifiés' },
              { icon: '🔒', text: 'Paiements sécurisés' },
              { icon: '⭐', text: 'Service de qualité' }
            ].map((item, index) => (
              <div 
                key={index} 
                className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-4 text-white border border-white/20"
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-sm font-medium">{item.text}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Élément décoratif - Vague en bas de la section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg
          className="relative block w-full"
          style={{ height: '70px' }}
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-white"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
