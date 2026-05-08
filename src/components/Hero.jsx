'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.to(videoRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        y: 150,
        scale: 1.15
      });

      // Foreground Atmosphere Parallax
      gsap.to(overlayRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        y: -100,
        opacity: 0.5
      });

      // Initial Title Animation
      gsap.from(titleRef.current, {
        y: 80,
        opacity: 0,
        duration: 2,
        ease: "power4.out",
        delay: 0.5
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[110vh] w-full overflow-hidden flex items-center justify-center">
      <Navbar />

      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover brightness-[0.65] contrast-[1.1]"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-hotel-lobby-with-a-reception-desk-42526-large.mp4" type="video/mp4" />
        </video>

        {/* Deep Atmosphere Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/40 via-transparent to-dark-navy/60"></div>
      </div>

      {/* Atmospheric Foreground Layer (Parallax) */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 pointer-events-none opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #F2C94C 0%, transparent 70%)',
          filter: 'blur(100px)'
        }}
      ></div>

      {/* Content */}
      <div className="relative z-20 text-center text-cream px-4 max-w-5xl">
        <div ref={titleRef}>
          <motion.div
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] md:text-xs uppercase mb-8 font-bold tracking-[0.5em]"
          >
            Since 1924 — Paris
          </motion.div>

          <h1 className="text-7xl md:text-[10rem] mb-12 leading-[0.85] font-playfair tracking-tighter">
            Lumière <br />
            <span className="italic font-normal text-6xl md:text-8xl opacity-80">Palais</span>
          </h1>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#F2C94C", color: "#2C3E6B" }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-cream text-dark-navy px-12 py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold shadow-2xl"
            >
              Check Availability
            </motion.button>
            <button className="text-cream text-[10px] uppercase tracking-[0.3em] font-bold border-b border-cream/30 pb-1 hover:border-gold transition-colors">
              Explore Suites
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] opacity-40 font-bold">Scroll</span>
        <div className="w-px h-20 bg-gradient-to-b from-cream to-transparent relative">
          <motion.div
            animate={{ y: [0, 40, 0], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gold shadow-[0_0_10px_#F2C94C]"
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
