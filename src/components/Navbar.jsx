import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

// 1. IMPORT YOUR LOGO HERE
import logoMain from '../assets/images/logomain.jpeg';

// Custom Magnetic Link Component
const MagneticLink = ({ children, href, onClick }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    // Control magnetic strength with the divider (larger number = weaker pull)
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative group px-4 py-2 text-primary font-medium overflow-hidden rounded-full flex items-center justify-center cursor-pointer"
    >
      <span className="relative z-10 block transition-colors duration-300 group-hover:text-bg mix-blend-difference">{children}</span>
      <span className="absolute inset-0 bg-primary translate-y-[100%] rounded-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform z-0"></span>
    </motion.a>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Startups', href: '#portfolio' },
    { name: 'Blog', href: '#Blog' },
  ];

  const handleSmoothScroll = (e, targetHref) => {
    if (targetHref.startsWith('#')) {
      const id = targetHref.replace('#', '');
      const el = document.getElementById(id);

      if (el) {
        e.preventDefault();
        window.scrollTo({
          top: el.offsetTop,
          behavior: 'smooth'
        });

        // Push the hash to the URL natively without jumping
        window.history.pushState(null, '', targetHref);
      } else if (id === 'home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
      }
    }
    setMobileMenuOpen(false);
  };

  // Mobile Menu Variants
  const menuVariants = {
    closed: { opacity: 0, y: "-100%" },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
    }
  };

  const linkVariants = {
    closed: { y: 20, opacity: 0 },
    open: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: 0.1 + (i * 0.1), duration: 0.4, ease: "easeOut" }
    })
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/70 backdrop-blur-xl border-b border-primary/5 py-4' : 'bg-transparent py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-0 my-0 flex justify-between items-center">

          {/* Logo (Image Placeholder) */}
          <a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')} className="flex items-center z-50 relative group">
            <div className="w-30 h-20 relative  rounded overflow-hidden">
              <img src={logoMain} alt="Curvye Logo" className="w-full h-full object-contain object-left" />
            </div>
          </a>

          {/* Desktop Nav (Magnetic Links) */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <MagneticLink
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
              >
                {link.name}
              </MagneticLink>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:block z-50">
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="px-6 py-2.5 rounded-full bg-gradient-accent text-primary font-semibold hover:shadow-[0_0_15px_rgba(245,166,35,0.5)] transition-shadow duration-300 relative overflow-hidden group border border-transparent hover:border-accent/40 block"
            >
              <span className="relative z-10">Contact Us</span>
              <span className="absolute inset-0 bg-bg opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-0"></span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-primary p-2 z-50 relative mix-blend-difference focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={28} className="text-white" /> : <FiMenu size={28} />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-3xl flex flex-col justify-center px-10"
          >
            <div className="flex flex-col space-y-8 mt-16">
              {navLinks.map((link, i) => (
                <motion.div custom={i} variants={linkVariants} key={link.name} className="overflow-hidden">
                  <a
                    href={link.href}
                    className="text-bg text-5xl font-bold tracking-tight hover:text-accent transition-colors block"
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div custom={4} variants={linkVariants} className="pt-8 border-t border-bg/10">
                <a
                  href="#contact"
                  className="inline-block px-8 py-4 rounded-full bg-gradient-accent text-primary text-xl font-bold"
                  onClick={(e) => handleSmoothScroll(e, '#contact')}
                >
                  Contact Us
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;