import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ElevatorScroll = ({ sections }) => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      const sectionElements = sections.map(id => document.getElementById(id));

      sectionElements.forEach((el, index) => {
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center bg-white border-2 border-uniform-navy p-2 shadow-[4px_4px_0px_rgba(44,62,107,1)]">
      <div className="font-futura font-bold text-[10px] text-uniform-navy mb-2 uppercase border-b border-uniform-navy w-full text-center pb-1">
        Floor
      </div>
      <div className="flex flex-col gap-3 py-2">
        {sections.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: activeSection === i ? 1.2 : 0.8,
              backgroundColor: activeSection === i ? "#2C3E6B" : "#FFF5E1"
            }}
            className="w-3 h-3 border border-uniform-navy rounded-sm"
          />
        ))}
      </div>
      <div className="mt-2 text-xl text-uniform-navy">
        {activeSection + 1}
      </div>
    </div>
  );
};

export default ElevatorScroll;
