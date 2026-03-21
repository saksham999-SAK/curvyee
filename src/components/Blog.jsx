import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useVelocity
} from 'framer-motion';

// Using high-end architectural and abstract photography for a "Selected Works" feel
const blogs = [
  {
    id: 1,
    title: "The Architecture of Scale",
    description: "Deep dive into the structural integrity of modern high-growth systems",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    title: "Design as a Multiplier",
    description: "How aesthetic precision drives user retention and unit economics",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "Future of Commerce",
    description: "Decentralized protocols and the next evolution of digital exchange",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
    link: "#"
  },
];

const MagneticButton = ({ children }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    setPos({ x: (clientX - (left + width / 2)) * 0.4, y: (clientY - (top + height / 2)) * 0.4 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="flex items-center gap-4 cursor-pointer mt-6"
    >
      {children}
    </motion.div>
  );
};

const BlogItem = ({ post, idx, setActiveHover }) => {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: itemRef, offset: ["start end", "end start"] });
  const scrollVelocity = useVelocity(scrollYProgress);
  const skew = useSpring(useTransform(scrollVelocity, [-1, 1], [-5, 5]), { stiffness: 400, damping: 30 });

  const titleLetters = post.title.split("");

  return (
    <motion.div
      ref={itemRef}
      onMouseEnter={() => setActiveHover(idx)}
      style={{ skewY: skew }}
      className="group block border-b border-white/5 pb-16 pt-8 relative will-change-transform"
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="text-[10px] font-mono text-yellow-400">0{idx + 1}</span>
        <div className="h-[1px] w-8 bg-white/10 group-hover:w-16 group-hover:bg-yellow-400 transition-all duration-500" />
      </div>

      <a href={post.link} className="block mb-6 overflow-hidden">
        <h3 className="text-4xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase flex flex-wrap transition-colors duration-500">
          {titleLetters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.01, ease: [0.215, 0.61, 0.355, 1] }}
              viewport={{ once: true }}
              className="inline-block group-hover:text-yellow-400 transition-colors duration-300"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h3>
      </a>

      <div className="max-w-2xl">
        <p className="text-lg md:text-xl text-white/40 font-light leading-relaxed group-hover:text-white/80 transition-colors duration-500">
          {post.description}. Focusing on technical excellence and design-driven growth strategies.
        </p>

        <MagneticButton>
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-yellow-400 group-hover:border-yellow-400 group-hover:text-black transition-all duration-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 group-hover:text-yellow-400 transition-all duration-500">
            Read Story
          </span>
        </MagneticButton>
      </div>
    </motion.div>
  );
};

const Blog = () => {
  const [activeHover, setActiveHover] = useState(0);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="Blog" ref={containerRef} className="py-24 bg-[#050505] text-[#FAFAFA] selection:bg-yellow-400 selection:text-black">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-white/10 pb-8">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none">
            Ved<br /> <span className="text-yellow-400">Blogs</span>
          </h2>
          <div className="text-right hidden md:block">
            <p className="text-[10px] font-mono tracking-widest opacity-30 mb-2 uppercase italic">Curvye Archive / 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left: Sticky Preview with Noise Texture */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24 h-[95vh] rounded-[2rem] overflow-hidden border border-white/5 bg-white/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHover}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 0.6, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src={blogs[activeHover]?.image}
                    style={{ scale: bgScale }}
                    className="w-full h-full object-cover grayscale"
                    alt=""
                  />
                  {/* Grainy Noise Overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Content Feed */}
          <div className="lg:col-span-8 flex flex-col">
            {blogs.map((post, idx) => (
              <BlogItem
                key={post.id}
                post={post}
                idx={idx}
                setActiveHover={setActiveHover}
              />
            ))}
          </div>

        </div>
      </div>

      <style jsx>{`
        section {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="%23facd05"/></svg>'), auto;
        }
      `}</style>
    </section>
  );
};

export default Blog;