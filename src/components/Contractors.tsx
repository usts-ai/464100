import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { contractors } from '../data/mockData';

const Contractors: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  
  const specialties = ['Tous', ...Array.from(new Set(contractors.map(contractor => contractor.specialty)))];
  
  const filteredContractors = activeFilter === 'Tous' 
    ? contractors 
    : contractors.filter(contractor => contractor.specialty === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="artisans" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">Nos Artisans Qualifiés</h2>
          <div className="h-1 w-24 bg-[#007BFF] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Découvrez notre réseau d'artisans professionnels, tous vérifiés et certifiés pour vous garantir un travail de qualité
          </p>
        </motion.div>

        {/* Filtres */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {specialties.map((specialty, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveFilter(specialty)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === specialty
                  ? 'bg-[#007BFF] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {specialty}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid des artisans */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {filteredContractors.map((contractor) => (
            <motion.div
              key={contractor.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
              variants={itemVariants}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={contractor.image} 
                  alt={contractor.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 w-full">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xl font-bold text-white">{contractor.name}</h3>
                      <div className="flex items-center bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                        </svg>
                        <span className="text-white text-sm ml-1">{contractor.rating}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm bg-[#007BFF] px-3 py-1 rounded-full">
                        {contractor.specialty}
                      </span>
                      <span className="text-gray-200 text-sm">
                        {contractor.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-[#007BFF] mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                    </svg>
                    <span className="text-gray-600 text-sm">{contractor.projects} projets réalisés</span>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">⭐ {contractor.rating}/5</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <button className="text-[#007BFF] font-medium hover:text-[#0056b3] flex items-center">
                    Voir le profil
                    <svg className="ml-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </button>
                  <motion.button 
                    className="bg-[#007BFF] hover:bg-[#0056b3] text-white py-2 px-4 rounded-full text-sm font-medium transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contacter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bouton voir plus */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button className="bg-white border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF] hover:text-white font-medium py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-md">
            Voir tous nos artisans
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contractors;
