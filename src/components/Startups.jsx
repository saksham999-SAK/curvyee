import React from 'react';
import { motion } from 'framer-motion';
import StartupCard from './StartupCard';
import { startups } from '../data/startups';

const Startups = () => {
  // Container variant for staggering the children (cards)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Delays each card by 0.1s for a "ripple" effect
      },
    },
  };

  // Individual card variant
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <section id="startups" className="py-24 px-6 bg-primary text-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Animation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-bg">Featured </span>
            <span className="text-gradient">Startups</span>
          </h2>
          <p className="text-xl text-bg/60 font-light max-w-2xl">
            Explore the innovative companies shaping the future of our ecosystem. Connect, learn, and grow together.
          </p>
        </motion.div>

        {/* Animated Responsive Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }} // Starts when 10% of the grid is visible
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {startups.map((startup) => (
            <motion.div key={startup.id} variants={itemVariants}>
              <StartupCard startup={startup} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Startups;