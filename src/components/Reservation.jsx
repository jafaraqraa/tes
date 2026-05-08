'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const InputField = ({ label, type, placeholder, options, isSelect }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="flex flex-col gap-3 relative group">
      <label className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-500 ${isFocused ? 'text-gold' : 'text-dark-navy/40'}`}>
        {label}
      </label>

      {isSelect ? (
        <select
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="bg-transparent border-b border-dark-navy/10 py-4 px-1 focus:outline-none focus:border-gold transition-all duration-700 font-jakarta text-sm appearance-none cursor-pointer"
        >
          {options.map((opt, i) => <option key={i}>{opt}</option>)}
        </select>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="bg-transparent border-b border-dark-navy/10 py-4 px-1 focus:outline-none focus:border-gold transition-all duration-700 font-playfair text-xl placeholder:text-dark-navy/10"
        />
      )}

      {/* Decorative Focus Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isFocused ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 w-full h-[2px] bg-gold origin-left pointer-events-none"
      />
    </div>
  );
};

const Reservation = () => {
  return (
    <section id="reservation" className="relative py-40 flex items-center justify-center overflow-hidden min-h-screen bg-dark-navy">
      {/* Cinematic Background with layered parallax feel */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.2, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Hotel Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-dark-navy/80 to-transparent"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-5xl px-8"
      >
        <div className="bg-cream p-12 md:p-24 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-gold/10 relative overflow-hidden">
          {/* Subtle decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "1em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
              className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 block font-bold"
            >
              Private Bookings
            </motion.span>
            <h2 className="text-5xl md:text-7xl mb-6 font-playfair tracking-tighter">Your Sanctuary <br /><span className="italic font-normal">Awaits</span></h2>
            <p className="text-dark-navy/50 text-sm max-w-md mx-auto leading-relaxed">
              Secure your place in our Parisian haven. Each reservation includes bespoke concierge service and curated arrivals.
            </p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            <InputField label="Full Name" type="text" placeholder="ALEXANDRE LUMIÈRE" />
            <InputField label="Email Address" type="email" placeholder="GUEST@LUMIERE.COM" />
            <InputField label="Arrival Date" type="date" />
            <InputField label="Departure Date" type="date" />
            <InputField
              label="Accommodation"
              isSelect
              options={["THE ROYAL SUITE", "EXECUTIVE LOUNGE", "ZEN GARDEN ROOM"]}
            />
            <InputField
              label="Guests"
              isSelect
              options={["1 GUEST", "2 GUESTS", "3 GUESTS", "4+ GUESTS"]}
            />

            <div className="md:col-span-2 mt-12 flex flex-col items-center">
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#2C3E6B", color: "#FFF5E1" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full md:w-auto md:min-w-[400px] bg-gold py-7 rounded-2xl text-cream font-bold uppercase tracking-[0.4em] text-[10px] shadow-[0_20px_40px_-10px_rgba(242,201,76,0.3)] transition-all"
              >
                Confirm Reservation
              </motion.button>
              <p className="mt-8 text-[9px] uppercase tracking-widest text-dark-navy/30 font-bold">
                Secure SSL Encrypted Booking System
              </p>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Reservation;
