import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 relative">
        {/* Élément décoratif */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/20 blur-3xl"></div>
        
        <motion.div 
          className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-3xl shadow-2xl overflow-hidden relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12 lg:p-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  Prêt à trouver les meilleurs artisans pour votre projet ?
                </h2>
                <p className="text-white/90 text-lg mb-8">
                  Rejoignez des milliers de particuliers qui ont déjà trouvé l'artisan idéal pour leurs travaux. Inscription gratuite en moins de 2 minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    className="bg-white text-[#007BFF] hover:bg-gray-100 font-medium py-3 px-8 rounded-full transition-all shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Créer un compte
                  </motion.button>
                  <motion.button
                    className="bg-transparent text-white border-2 border-white hover:bg-white/10 font-medium py-3 px-8 rounded-full transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    En savoir plus
                  </motion.button>
                </div>
              </motion.div>
            </div>
            
            <div className="relative h-80 lg:h-full">
              <div className="absolute inset-0 bg-black/20"></div>
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89f329?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Artisan au travail" 
                className="h-full w-full object-cover"
              />
              {/* Badge flottant */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#007BFF]">98%</div>
                  <div className="text-sm font-medium text-gray-700">de clients satisfaits</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Wave SVG au bas de la section */}
          <div className="absolute bottom-0 left-0 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" fill="white">
              <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
