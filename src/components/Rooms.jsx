'use client';

import React from 'react';
import { motion } from 'framer-motion';

const rooms = [
  {
    title: "The Royal Suite",
    description: "Panoramic ocean views with private terrace and infinity pool. A masterpiece of classical French architecture blended with modern amenities.",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Executive Lounge",
    description: "Modern minimalist design tailored for the sophisticated traveler. Featuring rare mahogany finishes and bespoke artisanal furniture.",
    price: "$850",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Zen Garden Room",
    description: "Find your inner peace in our nature-integrated living space. Inspired by traditional Kyoto retreats with a contemporary Parisian twist.",
    price: "$600",
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=1000",
  }
];

const RoomCard = ({ room, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-[2.5rem] bg-cream shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_50px_100px_-20px_rgba(44,62,107,0.2)] transition-all duration-700"
    >
      <div className="relative h-[500px] overflow-hidden">
        <motion.img
          src={room.image}
          alt={room.title}
          className="h-full w-full object-cover transition-transform duration-[1.5s] cubic-bezier(0.22, 1, 0.36, 1) group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-dark-navy/20 group-hover:bg-dark-navy/10 transition-colors duration-700"></div>

        {/* Glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-1000 bg-gradient-to-t from-gold/40 via-transparent to-transparent"></div>

        <div className="absolute top-10 right-10">
          <span className="bg-cream/90 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-bold tracking-widest text-dark-navy uppercase shadow-xl">
            Reserved
          </span>
        </div>
      </div>

      <div className="p-12">
        <div className="flex flex-col mb-8">
          <h3 className="text-3xl md:text-4xl font-playfair mb-4 group-hover:text-gold transition-colors duration-500">{room.title}</h3>
          <p className="text-dark-navy/60 leading-relaxed font-jakarta text-sm line-clamp-2 mb-6">
            {room.description}
          </p>
          <div className="h-px w-full bg-dark-navy/5 mb-6"></div>
          <div className="flex justify-between items-center">
            <span className="text-xl font-playfair italic text-dark-navy/80">{room.price} <span className="text-[10px] text-dark-navy/40 font-bold uppercase tracking-widest not-italic">/ Night</span></span>
            <motion.button
              whileHover={{ x: 8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-dark-navy"
            >
              Discover Suite
              <div className="w-8 h-px bg-dark-navy group-hover:bg-gold group-hover:w-12 transition-all duration-500"></div>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Rooms = () => {
  return (
    <section id="rooms" className="py-40 px-8 md:px-16 bg-beige/20 relative">
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-cream to-transparent"></div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[10px] uppercase tracking-[0.6em] text-gold font-bold mb-6 block"
            >
              Accommodation
            </motion.span>
            <h2 className="text-6xl md:text-8xl font-playfair tracking-tighter leading-[0.9]">World-Class <br /><span className="italic font-normal">Living</span></h2>
          </div>
          <p className="max-w-xs text-dark-navy/50 text-sm leading-relaxed mb-4">
            Meticulously designed sanctuaries that redefine the standard of Parisian elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {rooms.map((room, index) => (
            <RoomCard key={index} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
