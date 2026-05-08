'use client';

import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Rooms from '../components/Rooms';
import Facilities from '../components/Facilities';
import Gallery from '../components/Gallery';
import GuestBook from '../components/GuestBook';
import Reservation from '../components/Reservation';
import { motion, useScroll, useSpring } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'guestbook', label: 'Guestbook' },
  { id: 'reservation', label: 'Reservation' }
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sectionElements.forEach((el, i) => {
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(sections[i].id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative bg-cream selection:bg-gold selection:text-cream">
      {/* Scroll Progress Indicator (Top) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Side Progress Navigation */}
      <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-6 items-center">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group relative flex items-center justify-center"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className={`absolute right-8 text-[10px] uppercase tracking-widest font-bold transition-all duration-500 whitespace-nowrap ${activeSection === section.id ? 'opacity-100 translate-x-0 text-dark-navy' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              {section.label}
            </span>
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 border border-dark-navy ${activeSection === section.id ? 'bg-gold scale-150 border-gold' : 'bg-transparent scale-100 group-hover:bg-dark-navy/20'}`}></div>
          </a>
        ))}
      </nav>

      {/* Page Entrance Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <section id="hero"><Hero /></section>
        <section id="rooms"><Rooms /></section>
        <section id="facilities"><Facilities /></section>
        <section id="gallery"><Gallery /></section>
        <section id="guestbook"><GuestBook /></section>
        <section id="reservation"><Reservation /></section>

        {/* Footer */}
        <footer className="py-20 bg-dark-navy text-cream/30 text-center border-t border-cream/5">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-cream text-3xl font-playfair italic mb-8">Lumière</h2>
            <div className="flex justify-center gap-12 text-[10px] uppercase tracking-[0.3em] font-bold mb-12">
              <a href="#" className="hover:text-gold transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms</a>
              <a href="#" className="hover:text-gold transition-colors">Contact</a>
            </div>
            <p className="text-[10px] uppercase tracking-widest">© 2024 Lumière Hotel Group — All Rights Reserved</p>
          </div>
        </footer>
      </motion.div>
    </main>
  );
}
