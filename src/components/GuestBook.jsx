'use client';

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    text: "An unforgettable stay. The attention to detail is simply unmatched in every corner of the hotel.",
    author: "James Sutherland",
    date: "March 2024",
    rotation: -2
  },
  {
    text: "The perfect blend of modern luxury and timeless elegance. Truly a haven of serenity.",
    author: "Elena Rodriguez",
    date: "February 2024",
    rotation: 3
  },
  {
    text: "From the greeting at the door to the final checkout, everything was flawless.",
    author: "Michael Chen",
    date: "January 2024",
    rotation: -1
  },
  {
    text: "A masterpiece of editorial design come to life. The interactive gallery is a must-see.",
    author: "Sarah Jenkins",
    date: "April 2024",
    rotation: 2
  }
];

const StickyNote = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
      whileInView={{ opacity: 1, scale: 1, rotate: testimonial.rotation }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      className="bg-[#fff9e6] p-8 shadow-lg border border-dark-navy/5 relative flex flex-col justify-between min-h-[300px] w-full max-w-[350px] cursor-pointer"
    >
      {/* Tape Effect */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-cream/80 border border-dark-navy/5 rotate-1"></div>

      <div className="relative z-10">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mb-6 opacity-20">
          <path d="M10 25H15L18 15H13L10 25ZM22 25H27L30 15H25L22 25Z" fill="currentColor" />
        </svg>
        <p className="font-playfair italic text-lg leading-relaxed text-dark-navy/80">
          "{testimonial.text}"
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-dark-navy/10 flex justify-between items-end">
        <div>
          <p className="font-bold uppercase tracking-widest text-[10px] text-dark-navy">{testimonial.author}</p>
          <p className="text-[10px] text-dark-navy/40 mt-1">{testimonial.date}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-soft-pink/20 flex items-center justify-center">
          <span className="text-[8px] font-bold text-soft-pink">L.M.</span>
        </div>
      </div>
    </motion.div>
  );
};

const GuestBook = () => {
  return (
    <section id="guestbook" className="py-32 px-8 md:px-16 bg-beige/20 relative overflow-hidden">
      {/* Decorative text background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] select-none flex items-center justify-center">
        <h2 className="text-[20vw] font-playfair font-bold uppercase whitespace-nowrap">Testimonials</h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.5em] text-gold mb-4 block">Guest Voices</span>
          <h2 className="text-5xl md:text-6xl">The Guest Book</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 justify-items-center">
          {testimonials.map((t, i) => (
            <StickyNote key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestBook;
