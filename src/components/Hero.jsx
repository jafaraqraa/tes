import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Tracking Shot Video Loop */}
      <div className="video-container absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="video-bg"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-hallway-of-a-classic-building-42523-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="symmetry-overlay"></div>
        <div className="fuji-filter"></div>
      </div>

      {/* Title Card */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 text-center bg-white/90 backdrop-blur-sm px-12 py-8 border-4 border-uniform-navy shadow-[8px_8px_0px_rgba(44,62,107,1)]"
      >
        <h1 className="text-6xl md:text-8xl font-futura font-bold text-uniform-navy leading-none mb-4">
          THE & HOTEL
        </h1>
        <div className="w-full h-0.5 bg-uniform-navy mb-4"></div>
        <p className="text-xl md:text-2xl font-courier text-uniform-navy italic">
          Est. 1967 — Where Symmetry Is Policy
        </p>
      </motion.div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 border-t-2 border-l-2 border-uniform-navy w-12 h-12 z-40"></div>
      <div className="absolute top-8 right-8 border-t-2 border-r-2 border-uniform-navy w-12 h-12 z-40"></div>
      <div className="absolute bottom-8 left-8 border-b-2 border-l-2 border-uniform-navy w-12 h-12 z-40"></div>
      <div className="absolute bottom-8 right-8 border-b-2 border-r-2 border-uniform-navy w-12 h-12 z-40"></div>
    </section>
  );
};

export default Hero;
