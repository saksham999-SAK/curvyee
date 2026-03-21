import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 min-h-[90vh] flex items-center relative overflow-hidden bg-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 w-full">

        {/* Left Side: Layered Card Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 md:order-1 relative w-full isolate group pt-8 pl-8"
        >
          {/* Decorative Back Card 1 (Rotated Left) */}
          <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500 ease-out border border-primary/10 origin-bottom-right"></div>

          {/* Decorative Back Card 2 (Rotated Right) */}
          <div className="absolute inset-0 bg-primary/10 rounded-[2.5rem] transform rotate-3 group-hover:rotate-6 transition-transform duration-500 ease-out border border-primary/10 origin-bottom-left"></div>

          {/* Main Front Video Container */}
          <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-bg shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-primary/20 z-10 p-2">
            <div className="w-full h-full relative rounded-[1.5rem] overflow-hidden bg-primary isolate">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-80 mix-blend-screen scale-105"
                poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              >
                <source src="https://cdn.coverr.co/videos/coverr-abstract-neon-lines-5333/1080p.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/60 via-transparent to-primary/20 mix-blend-overlay pointer-events-none"></div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content (Untouched) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="order-1 md:order-2 space-y-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-tight tracking-tight">
            Connecting Startups Through <span className="text-gradient">Conversations</span>
          </h1>
          <p className="text-lg md:text-xl text-primary/70 max-w-lg leading-relaxed font-light">
            Curvye is a collaborative platform where founders and startups meet, share ideas, and grow together through meaningful roundtable discussions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#startups" className="px-8 py-4 rounded-full bg-gradient-accent text-primary font-bold text-lg text-center shadow-[0_4px_14px_rgba(245,166,35,0.39)] hover:shadow-[0_6px_20px_rgba(245,166,35,0.6)] hover:-translate-y-1 transition-all duration-300">Explore Startups</a>
            <a href="#contact" className="px-8 py-4 rounded-full bg-transparent border-2 border-primary/20 text-primary font-bold text-lg text-center hover:bg-primary/5 hover:border-primary/50 transition-all duration-300">Join the Network</a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;