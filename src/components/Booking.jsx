import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Booking = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate bell sound (visual feedback)
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 2000);
  };

  return (
    <section className="relative py-32 px-8 flex items-center justify-center min-h-[80vh] bg-bellboy-cream">
      {/* Background Lobby Video */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-hallway-of-a-classic-building-42523-large.mp4" type="video/mp4" />
        </video>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-2xl bg-white border-4 border-uniform-navy p-12 shadow-[12px_12px_0px_rgba(44,62,107,1)]"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-futura font-bold text-uniform-navy">RESERVE A ROOM</h2>
          <p className="font-courier italic mt-2">Precision is our specialty.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label htmlFor="check-in" className="font-futura text-xs font-bold mb-2 uppercase tracking-tighter">Check-in</label>
              <input id="check-in" type="date" className="border-2 border-uniform-navy p-2 font-courier outline-none focus:bg-concierge-mint/20" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="check-out" className="font-futura text-xs font-bold mb-2 uppercase tracking-tighter">Check-out</label>
              <input id="check-out" type="date" className="border-2 border-uniform-navy p-2 font-courier outline-none focus:bg-concierge-mint/20" required />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="room-type" className="font-futura text-xs font-bold mb-2 uppercase tracking-tighter">Room Type</label>
            <select id="room-type" className="border-2 border-uniform-navy p-2 font-courier outline-none focus:bg-concierge-mint/20 bg-white">
              <option>The Pink Suite</option>
              <option>Mint Reading Room</option>
              <option>Mustard Dining Suite</option>
            </select>
          </div>

          <div className="text-center pt-4 relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="btn-mechanical w-full md:w-auto px-12"
            >
              RING FOR RESERVATION
            </motion.button>

            {isSubmitted && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 text-4xl"
              >
                🔔
              </motion.div>
            )}
          </div>
        </form>
      </motion.div>

      {/* Decorative Symmetry Markers */}
      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-uniform-navy/5 -z-10"></div>
    </section>
  );
};

export default Booking;
