import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        staggerChildren: 0.1,
        duration: 0.5,
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="text-2xl md:text-3xl font-bold">
              <span className="text-[#007BFF]">Bati</span>
              <span className={`${scrolled ? 'text-[#333333]' : 'text-white'}`}>Connect</span>
            </div>
          </motion.div>

          {/* Menu pour écran large */}
          <motion.nav 
            className="hidden md:flex items-center space-x-8"
            variants={navVariants}
            initial="hidden"
            animate="visible"
          >
            {['Accueil', 'Services', 'Comment ça marche', 'Artisans', 'Témoignages', 'Contact'].map((item, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link
                  to={item.toLowerCase().replace(/\s+/g, '-')}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={500}
                  className={`font-medium cursor-pointer transition-colors hover:text-[#007BFF] ${
                    scrolled ? 'text-[#333333]' : 'text-white'
                  }`}
                >
                  {item}
                </Link>
              </motion.div>
            ))}
            <motion.button
              variants={itemVariants}
              className="bg-[#007BFF] hover:bg-[#0056b3] text-white font-medium py-2 px-6 rounded-full transition-all transform hover:scale-105 shadow-md"
            >
              Demander un devis
            </motion.button>
          </motion.nav>

          {/* Menu hamburger pour mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`p-2 rounded-md focus:outline-none ${scrolled ? 'text-[#333333]' : 'text-white'}`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {['Accueil', 'Services', 'Comment ça marche', 'Artisans', 'Témoignages', 'Contact'].map((item, index) => (
                <Link
                  key={index}
                  to={item.toLowerCase().replace(/\s+/g, '-')}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={500}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#333333] font-medium py-2 hover:text-[#007BFF]"
                >
                  {item}
                </Link>
              ))}
              <button className="bg-[#007BFF] hover:bg-[#0056b3] text-white font-medium py-2 px-6 rounded-full transition-all transform hover:scale-105 shadow-md">
                Demander un devis
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
