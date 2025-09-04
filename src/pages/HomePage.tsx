import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import Contractors from '../components/Contractors';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  // Effet pour animer le défilement fluide entre les sections
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.tagName.toLowerCase() === 'a' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        
        const targetId = target.getAttribute('href')?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;
        
        window.scrollTo({
          top: targetElement.offsetTop - 100, // Ajuster selon la hauteur de l'en-tête
          behavior: 'smooth'
        });
      }
    };
    
    document.addEventListener('click', handleAnchorClick);
    
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);
  
  return (
    <div className="font-sans antialiased">
      <Header />
      
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Stats />
        <Contractors />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      
      <Footer />
      
      {/* Bouton de retour en haut fixe */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="#accueil"
          className="bg-[#007BFF] hover:bg-[#0056b3] w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110"
          aria-label="Retour en haut"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default HomePage;
