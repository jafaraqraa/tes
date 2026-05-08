import React from 'react';
import { motion } from 'framer-motion';

const Postcard = ({ text, author, date }) => (
  <motion.div
    whileHover={{ rotate: 0, scale: 1.05 }}
    className="bg-white p-8 border-2 border-uniform-navy shadow-[4px_4px_0px_rgba(44,62,107,1)] max-w-xs transform -rotate-2 transition-transform cursor-pointer"
  >
    <div className="border-b border-dashed border-uniform-navy pb-4 mb-4">
      <p className="font-courier italic text-uniform-navy leading-relaxed">"{text}"</p>
    </div>
    <div className="flex justify-between items-end">
      <div>
        <p className="font-futura font-bold text-xs text-uniform-navy uppercase">{author}</p>
        <p className="font-courier text-[10px] text-uniform-navy/60">{date}</p>
      </div>
      <div className="w-8 h-10 border border-uniform-navy flex items-center justify-center text-[10px] font-futura">STAMP</div>
    </div>
  </motion.div>
);

const Guestbook = () => {
  return (
    <section className="relative py-24 px-8 overflow-hidden bg-uniform-navy">
      {/* Background Video for Guestbook */}
      <div className="absolute inset-0 opacity-40">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-writing-with-a-fountain-pen-on-paper-42533-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-futura font-bold text-bellboy-cream">GUESTBOOK</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
          <Postcard
            text="The symmetry here is quite refreshing. I counted exactly twelve tiles in my bathroom."
            author="Arthur C. Miller"
            date="Oct 12, 1974"
          />
          <Postcard
            text="I appreciate the fact that the cat was sitting exactly in the center of the chair."
            author="Eleanor Rigby"
            date="Aug 04, 1982"
          />
          <Postcard
            text="A delightful stay. The mustard in the dining room is perfectly matched to the elevator."
            author="Maximilian Fischer"
            date="Jan 19, 1991"
          />
        </div>
      </div>
    </section>
  );
};

export default Guestbook;
