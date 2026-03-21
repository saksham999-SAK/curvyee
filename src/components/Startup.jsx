import React from 'react';
import { motion } from 'framer-motion';
import StartupCard from './StartupCard';
import { startups } from '../data/startups';

const featuredStartups = startups.slice(0, 7);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Startup = () => {
  return (
    <section id="portfolio" className="py-24 bg-white text-[#1a1a1a]">
      <div className="max-w-full mx-auto">

        {/* Header - Kept aligned to your previous design */}
        <div className="px-6 md:px-12 mb-12 border-b border-slate-100 pb-10">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-6xl md:text-8xl lg:text-[9rem] font-[900] tracking-[-0.05em] leading-[0.85]"
          >
            <span className="text-black">StartUps</span>
            <span className="text-[#E5B152] ml-[0.15em]">Innov</span>
            <span className="text-black">.</span>
          </motion.h2>
        </div>

        {/* Tightened Horizontal Scroll */}
        <div className="relative">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            /* GAP REDUCED HERE: gap-4 instead of gap-12 */
            className="flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide gap-4 px-6 md:px-12 pb-10"
          >
            {featuredStartups.map((startup, index) => (
              <motion.div
                key={startup.id}
                variants={itemVariants}
                /* Removed extra padding around the div */
                className="shrink-0 snap-start"
              >
                {/* Index label pulled closer to card */}
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-[9px] font-black text-slate-200">0{index + 1}</span>
                  <div className="h-[1px] w-4 bg-slate-50" />
                </div>

                {/* Card Container - Width set to match your screenshot style */}
                <div className="w-[280px] md:w-[400px]">
                  <StartupCard startup={startup} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Subtle edge fades to show more content is coming */}
          <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Startup;