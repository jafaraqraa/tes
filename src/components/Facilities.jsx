'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    title: "Infinity Pool",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1000",
    label: "WELLNESS",
    desc: "A seamless horizon of azure waters."
  },
  {
    title: "Fine Dining",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
    label: "GASTRONOMY",
    desc: "Michelin-starred culinary excellence."
  },
  {
    title: "The Spa",
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d4b1b2?auto=format&fit=crop&q=80&w=1000",
    label: "RELAXATION",
    desc: "Ancient rituals for modern souls."
  },
  {
    title: "The Lobby",
    image: "https://images.unsplash.com/photo-1521783988139-89397d761dce?auto=format&fit=crop&q=80&w=1000",
    label: "ATMOSPHERE",
    desc: "The beating heart of Parisian luxury."
  }
];

const Facilities = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.facility-card');

    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            end: "top center",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <section id="facilities" className="py-40 bg-dark-navy text-cream overflow-hidden relative">
      {/* Decorative side text */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[15vh] font-playfair font-bold text-cream/[0.02] whitespace-nowrap pointer-events-none">
        THE FACILITIES
      </div>

      <div className="px-8 md:px-16 mb-32 flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.6em] text-gold font-bold mb-6 block"
          >
            Exclusive Services
          </motion.span>
          <h2 className="text-6xl md:text-9xl leading-[0.85] font-playfair tracking-tighter">Unrivaled <br /> <span className="italic font-normal opacity-70">Facilités</span></h2>
        </div>
        <p className="max-w-sm text-cream/40 leading-relaxed font-jakarta text-sm mb-4">
          Every detail is meticulously curated to provide an unparalleled experience of comfort and luxury, blending heritage with avant-garde amenities.
        </p>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 h-full relative z-10">
        {facilities.map((facility, i) => (
          <div key={i} className="facility-card relative h-[700px] overflow-hidden group cursor-pointer rounded-[2rem]">
            <img
              src={facility.image}
              alt={facility.title}
              className="h-full w-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[1.5s] ease-[0.22,1,0.36,1] group-hover:scale-110"
            />

            {/* Cinematic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-dark-navy/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000"></div>

            <div className="absolute bottom-12 left-12 transform translate-y-8 group-hover:translate-y-0 transition-all duration-700 ease-[0.22,1,0.36,1]">
              <span className="text-[10px] tracking-[0.4em] text-gold font-bold uppercase mb-4 block opacity-0 group-hover:opacity-100 transition-opacity duration-700">{facility.label}</span>
              <h3 className="text-4xl font-playfair mb-4">{facility.title}</h3>
              <p className="text-xs text-cream/50 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                {facility.desc}
              </p>
            </div>

            {/* Corner Decorative Elements */}
            <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-cream/20 group-hover:border-gold transition-colors duration-700"></div>
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-cream/20 group-hover:border-gold transition-colors duration-700"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
