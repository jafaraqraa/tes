import React from 'react';
import { motion } from 'framer-motion';

const AmenityPanel = ({ title, videoUrl, align = 'center' }) => (
  <div className="relative h-[60vh] flex-1 overflow-hidden border-x-2 border-uniform-navy group transition-all duration-500 hover:flex-[1.5]">
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={videoUrl} type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-uniform-navy/30 group-hover:bg-uniform-navy/10 transition-colors"></div>
    <div className="symmetry-overlay"></div>
    <div className="fuji-filter"></div>

    <div className="absolute inset-0 flex items-center justify-center">
      <h3 className="text-3xl md:text-4xl font-futura font-bold text-white tracking-widest drop-shadow-lg transform transition-transform group-hover:scale-110">
        {title}
      </h3>
    </div>
  </div>
);

const Amenities = () => {
  return (
    <section className="bg-concierge-mint py-0">
      <div className="flex flex-col md:flex-row w-full border-y-4 border-uniform-navy">
        <AmenityPanel
          title="POOL"
          videoUrl="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-swimming-pool-with-blue-water-42525-large.mp4"
        />
        <AmenityPanel
          title="DINING"
          videoUrl="https://assets.mixkit.co/videos/preview/mixkit-waiter-walking-in-a-classic-building-hallway-42529-large.mp4"
        />
        <AmenityPanel
          title="LOBBY"
          videoUrl="https://assets.mixkit.co/videos/preview/mixkit-man-walking-in-a-classic-hallway-42528-large.mp4"
        />
      </div>
    </section>
  );
};

export default Amenities;
