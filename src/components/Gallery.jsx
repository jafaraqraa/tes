'use client';

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const artwork = [
  { title: "Azure Dreams", color: "#00d4ff", desc: "A fluid exploration of oceanic depths and celestial clarity." },
  { title: "Crimson Silk", color: "#ff2d55", desc: "Capturing the tactile elegance of heritage textiles." },
  { title: "Golden Hour", color: "#F2C94C", desc: "The ephemeral transition between light and shadow." },
  { title: "Ethereal Mist", color: "#A8D5BA", desc: "Soft atmospheric gradients reflecting the dawn." }
];

const ArtCard = ({ art, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);

  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  function onMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;

    mouseX.set(x);
    mouseY.set(y);

    const xPct = (x / width - 0.5) * 25;
    const yPct = (y / height - 0.5) * -25;

    rotateX.set(yPct);
    rotateY.set(xPct);
  }

  function onMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.15 }}
      viewport={{ once: true }}
      className="relative h-[550px] w-full rounded-[2rem] bg-dark-navy border border-cream/5 flex flex-col items-center justify-end p-12 overflow-hidden cursor-crosshair group shadow-2xl"
    >
      {/* Background Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(44,62,107,0.8)_100%)] z-10 pointer-events-none"></div>

      {/* Abstract Neon Glow - Enhanced with drama */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full blur-[100px] opacity-40 mix-blend-screen"
        style={{
          backgroundColor: art.color,
          left: glowX,
          top: glowY,
          transform: "translate(-50%, -50%)"
        }}
      />

      {/* Editorial Content */}
      <div className="relative z-20 text-center pointer-events-none" style={{ transform: "translateZ(80px)" }}>
        <motion.span
          className="text-[10px] tracking-[0.6em] text-gold mb-4 block uppercase font-bold"
        >
          Installation 0{index + 1}
        </motion.span>
        <h3 className="text-4xl font-playfair italic text-cream mb-4">{art.title}</h3>
        <p className="text-[11px] text-cream/40 uppercase tracking-widest max-w-[200px] mx-auto leading-loose opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          {art.desc}
        </p>
      </div>

      {/* Border Highlight on Hover */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors duration-700 rounded-[2rem] z-30 pointer-events-none"></div>
    </motion.div>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-40 px-8 md:px-16 bg-cream relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[20vw] font-playfair font-bold text-dark-navy/[0.02] whitespace-nowrap pointer-events-none">
        EDITORIAL ART
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <span className="text-[10px] uppercase tracking-[0.6em] text-gold mb-6 font-bold">The Art of Living</span>
            <h2 className="text-6xl md:text-8xl leading-[0.9] font-playfair tracking-tighter">
              Curated <br /> <span className="italic font-normal">Experiences</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {artwork.map((art, i) => (
            <div key={i} className={i % 2 === 1 ? 'lg:mt-32' : ''}>
              <ArtCard art={art} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-32 flex flex-col md:flex-row gap-12 items-center justify-between border-t border-dark-navy/10 pt-24">
          <div className="max-w-md">
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Limited Exhibition</h4>
            <p className="text-dark-navy/60 text-sm leading-relaxed font-jakarta">
              Our curated gallery features rotating digital installations that respond to your presence, creating a unique dialogue between space and guest. Each piece is commissioned exclusively for Lumière.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-cream bg-dark-navy font-bold uppercase tracking-[0.3em] px-12 py-5 hover:bg-gold transition-all duration-500 rounded-full text-[10px]"
          >
            Enter the Vault
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
