import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiMessageCircle, FiTrendingUp, FiZap } from 'react-icons/fi';

const features = [
  {
    id: 1,
    title: "Connect",
    description: "Discover verified founders and innovative startups aligned with your vision.",
    icon: <FiUsers className="w-10 h-10 text-accent group-hover:text-white transition-colors duration-500 relative z-10" />,
    // Blob shape base and hover states using CSS border-radius manipulation
    initialRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
    hoverRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
    size: "col-span-12 md:col-span-7", // Asymmetric sizing
    bgColor: "bg-[#F3F6F8]",
    delay: 0.1
  },
  {
    id: 2,
    title: "Discuss",
    description: "Engage in meaningful roundtable talks to solve critical business challenges.",
    icon: <FiMessageCircle className="w-10 h-10 text-accent group-hover:text-white transition-colors duration-500 relative z-10" />,
    initialRadius: "70% 30% 50% 50% / 30% 60% 40% 70%",
    hoverRadius: "30% 70% 70% 30% / 50% 40% 60% 50%",
    size: "col-span-12 md:col-span-5",
    bgColor: "bg-[#FAFAFA]",
    delay: 0.2
  },
  {
    id: 3,
    title: "Collaborate",
    description: "Build partnerships, integrate APIs, and launch joint ventures effortlessly.",
    icon: <FiZap className="w-10 h-10 text-accent group-hover:text-white transition-colors duration-500 relative z-10" />,
    initialRadius: "30% 70% 30% 70% / 50% 50% 50% 50%",
    hoverRadius: "70% 30% 60% 40% / 40% 60% 40% 60%",
    size: "col-span-12 md:col-span-5",
    bgColor: "bg-[#FAFAFA]",
    delay: 0.3
  },
  {
    id: 4,
    title: "Grow",
    description: "Scale your startup faster with shared resources and collective intelligence.",
    icon: <FiTrendingUp className="w-10 h-10 text-accent group-hover:text-white transition-colors duration-500 relative z-10" />,
    initialRadius: "60% 40% 50% 50% / 40% 40% 60% 60%",
    hoverRadius: "40% 60% 40% 60% / 60% 50% 50% 40%",
    size: "col-span-12 md:col-span-7",
    bgColor: "bg-[#F3F6F8]",
    delay: 0.4
  }
];

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Subtle background abstract blobs */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-accent/5 rounded-full blur-[120px] pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-left mb-20 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-extrabold text-primary mb-6 tracking-tight"
          >
            Built for <span className="text-gradient">Innovators</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-2xl text-primary/60 font-light leading-relaxed gap-6"
          >
            We abandoned the traditional incubator model to build an ecosystem where real connections dictate the pace of innovation.
          </motion.p>
        </div>

        {/* Asymmetrical Organic Grid */}
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.9, y: 40, borderRadius: feature.initialRadius }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ 
                borderRadius: feature.hoverRadius,
                scale: 1.02,
                y: -15,
                boxShadow: "0 40px 80px -20px rgba(245, 166, 35, 0.25)"
              }}
              transition={{ 
                duration: 0.7, 
                delay: feature.delay,
                ease: [0.16, 1, 0.3, 1],
                borderRadius: { duration: 0.6, ease: "linear" } 
              }}
              className={`${feature.size} ${feature.bgColor} p-12 lg:p-16 border border-primary/5 group relative overflow-hidden isolate`}
            >
              {/* Intense Inner Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out -z-10"></div>
              
              <div className="mb-10 w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-primary/20 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] backdrop-blur-md transition-all duration-500 border border-primary/5 group-hover:border-white/20">
                {feature.icon}
              </div>
              
              <h3 className="text-3xl font-bold text-primary mb-4 group-hover:text-white transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-lg text-primary/60 leading-relaxed font-light group-hover:text-white/90 transition-colors duration-500 max-w-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
