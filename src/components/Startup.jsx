import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import StartupCard from './StartupCard';
import { startups } from '../data/startups';

const featuredStartups = startups.slice(0, 7);

const Startup = () => {
  const containerRef = useRef(null);
  
  // Track scroll progress of the container
  const { scrollXProgress } = useScroll({
    container: containerRef,
  });

  // Create a smooth physics-based spring for the scroll progress
  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate the background text parallax
  const xTransform = useTransform(smoothProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section id="portfolio" className="py-24 bg-white text-[#1a1a1a] overflow-hidden">
      <div className="max-w-full mx-auto">
        
        {/* Advanced Header with Parallax Span */}
        <div className="px-6 md:px-12 mb-12 border-b border-slate-100 pb-10 relative">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-[9rem] font-[900] tracking-[-0.05em] leading-[0.85] relative z-20"
          >
            <span className="text-black">StartUps</span>
            <motion.span 
              style={{ x: useTransform(smoothProgress, [0, 1], [0, 50]) }}
              className="inline-block text-[#E5B152] ml-[0.15em]"
            >
              Innov
            </motion.span>
            <span className="text-black">.</span>
          </motion.h2>
          
          {/* Decorative Ghost Text behind the cards */}
          <motion.div 
            style={{ x: xTransform }}
            className="absolute top-20 left-10 text-[15rem] font-black text-slate-50 pointer-events-none -z-10 whitespace-nowrap opacity-50"
          >
            VENTURE SCALE REVOLUTION
          </motion.div>
        </div>

        {/* The Advanced Scroll Track */}
        <div className="relative group">
          <motion.div
            ref={containerRef}
            className="flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide gap-6 px-6 md:px-12 pb-20 perspective-1000"
          >
            {featuredStartups.map((startup, index) => (
              <CardWrapper key={startup.id} startup={startup} index={index} scrollXProgress={scrollXProgress} />
            ))}
          </motion.div>

          {/* Custom Progress Bar at bottom */}
          <div className="mx-6 md:mx-12 h-[2px] bg-slate-100 relative overflow-hidden">
            <motion.div 
              style={{ scaleX: smoothProgress }}
              className="absolute top-0 left-0 w-full h-full bg-[#E5B152] origin-left"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </section>
  );
};

// Internal component for Card logic to handle per-card 3D effects
const CardWrapper = ({ startup, index, scrollXProgress }) => {
  const cardRef = useRef(null);
  
  // Advanced 3D entrance and exit rotations
  const { scrollX } = useScroll({ target: cardRef });
  
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateY: 20 }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        rotateY: 0,
        transition: { 
          type: "spring", 
          stiffness: 50, 
          delay: index * 0.05 
        } 
      }}
      whileHover={{ 
        scale: 1.02, 
        z: 50, 
        transition: { duration: 0.4 } 
      }}
      viewport={{ once: true, margin: "-50px" }}
      className="shrink-0 snap-center py-4"
    >
      {/* Index label with vertical line reveal */}
      <div className="mb-4 flex flex-col gap-2">
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: 24 }}
          className="w-[1px] bg-[#E5B152]" 
        />
        <span className="text-[10px] font-black tracking-widest text-slate-300">
          PROJECT_0{index + 1}
        </span>
      </div>

      <div className="w-[300px] md:w-[450px] transition-shadow duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
        <StartupCard startup={startup} />
      </div>
    </motion.div>
  );
};

export default Startup;