import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Staff from './components/Staff';
import Guestbook from './components/Guestbook';
import Booking from './components/Booking';
import ElevatorScroll from './components/ElevatorScroll';

const sections = ['hero', 'rooms', 'amenities', 'staff', 'guestbook', 'booking'];

function App() {
  return (
    <div className="relative">
      <ElevatorScroll sections={sections} />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <motion.div
          initial={{ x: '100%' }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          id="rooms"
        >
          <Rooms />
        </motion.div>

        <section id="amenities">
          <Amenities />
        </section>

        <motion.div
          initial={{ x: '-100%' }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          id="staff"
        >
          <Staff />
        </motion.div>

        <section id="guestbook">
          <Guestbook />
        </section>

        <section id="booking">
          <Booking />
        </section>
      </main>

      <footer className="bg-uniform-navy py-12 text-center border-t-2 border-bellboy-cream">
        <p className="font-futura text-bellboy-cream tracking-widest text-sm">
          © 1967 THE & HOTEL — SYMMETRY IS POLICY
        </p>
      </footer>
    </div>
  );
}

export default App;
