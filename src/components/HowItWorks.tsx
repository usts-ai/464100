import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Définissez votre projet",
      description: "Décrivez vos besoins et le type de travaux que vous souhaitez réaliser sur notre plateforme.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
        </svg>
      )
    },
    {
      id: 2,
      title: "Obtenez des devis gratuits",
      description: "Recevez des propositions détaillées de la part d'artisans qualifiés dans votre région.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "Comparez et sélectionnez",
      description: "Analysez les différentes offres, consultez les avis et choisissez l'artisan qui vous convient.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: "Suivez l'avancement",
      description: "Suivez l'avancement de vos travaux et communiquez directement avec votre artisan via notre plateforme.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
        </svg>
      )
    }
  ];

  return (
    <section id="comment-ça-marche" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">Comment ça marche</h2>
          <div className="h-1 w-24 bg-[#007BFF] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Notre processus simple vous aide à trouver le bon artisan pour votre projet en quelques étapes faciles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Ligne de connexion entre les étapes (uniquement visible sur desktop) */}
          <div className="hidden lg:block absolute top-1/3 left-0 w-full h-1 bg-gray-300 -z-10"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              {/* Numéro de l'étape */}
              <div className="flex justify-center">
                <div className="relative z-10">
                  <div className="w-20 h-20 flex items-center justify-center bg-white rounded-full shadow-lg border-4 border-[#007BFF] mb-6 mx-auto text-[#007BFF]">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#007BFF] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.id}
                  </div>
                </div>
              </div>

              {/* Contenu de l'étape */}
              <div className="bg-white p-6 rounded-lg shadow-lg text-center h-64 flex flex-col justify-between transform transition-transform hover:scale-105 hover:shadow-xl">
                <h3 className="text-xl font-bold mb-3 text-[#333333]">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                <motion.button 
                  className="mt-4 text-[#007BFF] font-medium hover:text-[#0056b3] inline-flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                >
                  En savoir plus
                  <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 flex flex-col items-center justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-xl text-gray-700 font-medium mb-6 text-center max-w-2xl">
            Prêt à démarrer votre projet de rénovation ou de construction ?
          </p>
          <button className="bg-[#007BFF] hover:bg-[#0056b3] text-white font-medium py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-md">
            Trouver un artisan maintenant
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
