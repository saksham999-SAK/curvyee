import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Premium Cubic Bezier for buttery smooth apple-like transitions
const smoothEase = [0.16, 1, 0.3, 1];

const StartupCard = ({ startup }) => {
  const ref = useRef(null);

  // Mouse position values for the parallax and reflection effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Normalized spring values for tilt
  const xPct = useMotionValue(0);
  const yPct = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const smoothXPct = useSpring(xPct, springConfig);
  const smoothYPct = useSpring(yPct, springConfig);

  // Rotate based on cursor position (-6 to 6 degrees for a subtle, high-end feel)
  const rotateX = useTransform(smoothYPct, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothXPct, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPos = e.clientX - rect.left;
    const yPos = e.clientY - rect.top;

    mouseX.set(xPos);
    mouseY.set(yPos);

    // Normalize between -0.5 and 0.5
    xPct.set(xPos / rect.width - 0.5);
    yPct.set(yPos / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    xPct.set(0);
    yPct.set(0);
  };

  // Variants for staggered content
  const titleVariants = {
    rest: { opacity: 0, y: 20 },
    hover: { opacity: 1, y: 0, transition: { duration: 0.5, ease: smoothEase } }
  };

  const descVariants = {
    rest: { opacity: 0, y: 30 },
    hover: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.05, ease: smoothEase } }
  };

  const btnVariants = {
    rest: { opacity: 0, y: 40 },
    hover: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1, ease: smoothEase } }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial="rest"
      whileHover="hover"
      animate="rest"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative min-w-[300px] w-[80vw] md:min-w-[380px] md:w-[380px] aspect-[4/5] rounded-[2rem] overflow-hidden flex-shrink-0 cursor-pointer isolate bg-[#050505] border border-white/5"
    >
      {/* 1. Base Scale Transition on the Card itself (managed via Framer Motion) */}
      <motion.div
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.05, transition: { duration: 0.6, ease: smoothEase } }
        }}
        className="absolute inset-0 z-0 origin-center w-full h-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8),_0_0_40px_rgba(255,255,255,0.05)] transition-shadow duration-700"
      >
        {/* 2. Background Image with Slow Zoom */}
        <motion.img
          src={startup.founderImg}
          alt={startup.name}
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.1, transition: { duration: 0.8, ease: smoothEase } }
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Base dark gradient to ensure general readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

        {/* 3. Gradient Overlay Fading in on Hover (Bottom to Top) */}
        <motion.div
          variants={{
            rest: { opacity: 0, y: '20%' },
            hover: { opacity: 1, y: '0%', transition: { duration: 0.6, ease: smoothEase } }
          }}
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent backdrop-blur-[2px]"
        ></motion.div>

        {/* Cinematic Grain/Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

        {/* 4. Mouse-tracking Light Highlight Sweep */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.1), transparent 40%)`,
            // Optional edge glow
            boxShadow: useMotionTemplate`inset 0 0 0 1px rgba(255,255,255,0.05)`
          }}
        />

        {/* 5. Content Area */}
        {/* We use preserve-3d to push the text element towards the user (parallax Z translate) */}
        <motion.div
          style={{ transform: 'translateZ(40px)' }}
          className="absolute inset-0 p-8 flex flex-col justify-end z-30"
        >
          {/* Logo container at the top right, always visible but slightly separated from the text */}
          <div className="absolute top-6 right-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center overflow-hidden shadow-lg">
            {startup.logoImg ? (
              <img src={startup.logoImg} alt="Logo" className="w-full h-full object-contain p-2 drop-shadow-md" />
            ) : (
              <span className="text-xl font-black text-white">{startup.logo}</span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <motion.h3 variants={titleVariants} className="text-3xl font-bold text-white tracking-tight leading-none drop-shadow-sm">
              {startup.name}
            </motion.h3>

            <motion.p variants={descVariants} className="text-white/70 text-base font-light line-clamp-2 leading-relaxed max-w-[90%]">
              {startup.tagline}
            </motion.p>

            <motion.div variants={btnVariants} className="mt-4">
              <a
                href={startup.website || '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                View Startup
              </a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default StartupCard;
