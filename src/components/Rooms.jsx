import React from 'react';
import { motion } from 'framer-motion';

const RoomCard = ({ title, videoUrl, subtitle }) => (
  <div className="flex flex-col items-center">
    <div className="w-full aspect-[4/5] relative border-4 border-uniform-navy overflow-hidden mb-6 shadow-[6px_6px_0px_rgba(44,62,107,1)]">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
      <div className="symmetry-overlay"></div>
      <div className="fuji-filter"></div>
    </div>
    <h3 className="text-2xl font-futura text-uniform-navy text-center">{title}</h3>
    <p className="text-sm font-courier text-uniform-navy italic mt-1">{subtitle}</p>
  </div>
);

const Rooms = () => {
  const rooms = [
    {
      title: "The Pink Suite",
      subtitle: "Stop-motion comfort",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-neatly-organized-bedroom-items-42526-large.mp4"
    },
    {
      title: "Mint Reading Room",
      subtitle: "Symmetrical silence",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-going-down-a-curved-staircase-of-a-classic-building-42524-large.mp4"
    },
    {
      title: "Mustard Dining",
      subtitle: "Geometric flavors",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-elegant-dining-room-table-setting-42527-large.mp4"
    }
  ];

  return (
    <section className="py-24 px-8 bg-lobby-pink">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-futura font-bold text-uniform-navy inline-block relative px-8 py-2">
            OUR ROOMS
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-uniform-navy"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-uniform-navy"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-uniform-navy"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-uniform-navy"></div>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <RoomCard {...room} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
