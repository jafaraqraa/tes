import React from 'react';
import { motion } from 'framer-motion';

const StaffMember = ({ role, videoUrl, index }) => (
  <div className="flex flex-col items-center">
    <div className="w-48 h-48 rounded-full border-4 border-uniform-navy overflow-hidden mb-4 shadow-[4px_4px_0px_rgba(44,62,107,1)] relative">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
      <div className="fuji-filter"></div>
    </div>
    <span className="font-futura font-bold text-uniform-navy tracking-widest">{role}</span>
  </div>
);

const Staff = () => {
  const staff = [
    { role: "CONCIERGE", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-wearing-glasses-and-looking-at-camera-42531-large.mp4" },
    { role: "BELLBOY", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-with-glasses-looking-at-camera-42530-large.mp4" },
    { role: "MAID", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-with-glasses-looking-at-camera-42532-large.mp4" }
  ];

  return (
    <section className="py-24 bg-elevator-mustard border-b-4 border-uniform-navy">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-futura font-bold text-uniform-navy">THE STAFF</h2>
          <div className="w-16 h-1 bg-uniform-navy mx-auto mt-4"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-16 md:gap-24">
          {staff.map((member, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <StaffMember {...member} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staff;
