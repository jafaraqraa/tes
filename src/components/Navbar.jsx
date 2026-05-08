'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-700 ease-in-out px-8 md:px-16 py-6 ${
        isScrolled
          ? 'bg-cream/10 backdrop-blur-xl border-b border-cream/10 py-4'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          className={`text-2xl font-playfair font-bold tracking-tighter transition-colors duration-500 ${
            isScrolled ? 'text-dark-navy' : 'text-cream'
          }`}
        >
          LUMIÈRE
        </motion.div>

        <div className={`flex gap-10 items-center transition-colors duration-500 ${
          isScrolled ? 'text-dark-navy' : 'text-cream'
        }`}>
          <a href="#rooms" className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors">Rooms</a>
          <a href="#facilities" className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors">Facilities</a>
          <a href="#gallery" className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors">Gallery</a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-2.5 border text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500 ${
              isScrolled
                ? 'border-dark-navy bg-dark-navy text-cream hover:bg-transparent hover:text-dark-navy'
                : 'border-cream text-cream hover:bg-cream hover:text-dark-navy'
            }`}
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
