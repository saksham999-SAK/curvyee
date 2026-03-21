import React from 'react';
import { FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-[#F7F8F9] py-12 px-6 border-t border-primary/5 text-primary">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left: Logo */}
        <div className="flex-1 flex justify-center md:justify-start">
          <a href="#" className="flex items-center">
            <span className="text-2xl font-bold tracking-tighter">Curvy</span>
            <span className="text-gradient text-3xl font-bold leading-none">.</span>
          </a>
        </div>

        {/* Middle: Quick Links */}
        <div className="flex-1 flex justify-center space-x-8 text-primary/70 font-medium">
          <a href="#home" className="hover:text-accent transition-colors">Home</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#startups" className="hover:text-accent transition-colors">Startups</a>
          <a href="#blog" className="hover:text-accent transition-colors">Blog</a>
        </div>

        {/* Right: Social Media Icons */}
        <div className="flex-1 flex justify-center md:justify-end space-x-6">
          <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center hover:bg-gradient-accent hover:text-primary transition-all duration-300">
            <FiLinkedin size={18} />
          </a>
          <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center hover:bg-gradient-accent hover:text-primary transition-all duration-300">
            <FiTwitter size={18} />
          </a>
          <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center hover:bg-gradient-accent hover:text-primary transition-all duration-300">
            <FiInstagram size={18} />
          </a>
        </div>

      </div>
      
      <div className="mt-12 text-center text-sm text-primary/40">
        &copy; {new Date().getFullYear()} Curvye Platform. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
