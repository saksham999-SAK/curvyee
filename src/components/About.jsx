import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiMessageCircle, FiTrendingUp, FiZap } from 'react-icons/fi';

const features = [
  {
    id: 1,
    title: "Connect",
    description: "Discover verified founders and innovative startups aligned with your vision.",
    icon: <FiUsers className="w-10 h-10 text-black transition-colors duration-500 relative z-10" />,
    initialRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
    hoverRadius: "79% 21% 75% 25% / 23% 77% 23% 77%",
    size: "col-span-12 md:col-span-7", 
    bgColor: "bg-[#F3F6F8]",
    delay: 0.1
  },
  {
    id: 2,
    title: "Discuss",
    description: "Engage in meaningful roundtable talks to solve critical business challenges.",
    icon: <FiMessageCircle className="w-10 h-10 text-black transition-colors duration-500 relative z-10" />,
    initialRadius: "62% 38% 61% 39% / 41% 54% 46% 59%",
    hoverRadius: "26% 74% 23% 77% / 72% 23% 77% 28%",
    size: "col-span-12 md:col-span-5",
    bgColor: "bg-[#FAFAFA]",
    delay: 0.2
  },
  {
    id: 3,
    title: "Collaborate",
    description: "Build partnerships, integrate APIs, and launch joint ventures effortlessly.",
    icon: <FiZap className="w-10 h-10 text-black transition-colors duration-500 relative z-10" />,
    initialRadius: "30% 70% 30% 70% / 50% 50% 50% 50%",
    hoverRadius: "81% 19% 82% 18% / 19% 84% 16% 81%",
    size: "col-span-12 md:col-span-5",
    bgColor: "bg-[#FAFAFA]",
    delay: 0.3
  },
  {
    id: 4,
    title: "Grow",
    description: "Scale your startup faster with shared resources and collective intelligence.",
    icon: <FiTrendingUp className="w-10 h-10 text-black transition-colors duration-500 relative z-10" />,
    initialRadius: "53% 47% 34% 66% / 54% 39% 61% 46%",
    hoverRadius: "15% 85% 15% 85% / 85% 15% 85% 15%",
    size: "col-span-12 md:col-span-7",
    bgColor: "bg-[#F3F6F8]",
    delay: 0.4
  }
];

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-left mb-20 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-extrabold text-black mb-6 tracking-tight"
          >
            Built for <span className="text-gradient">Innovators</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl text-black/60 font-light leading-relaxed"
          >
            We abandoned the traditional incubator model to build an ecosystem where real connections dictate the pace of innovation.
          </motion.p>
        </div>

        <div className="grid grid-cols-12 gap-8 md:gap-12">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.9, y: 40, borderRadius: feature.initialRadius }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ 
                borderRadius: feature.hoverRadius,
                scale: 1.05,
                rotate: 1,
                y: -15,
                boxShadow: "0 40px 80px -20px rgba(0, 0, 0, 0.12)"
              }}
              transition={{ 
                duration: 0.8, 
                delay: feature.delay,
                ease: [0.23, 1, 0.32, 1],
                borderRadius: { duration: 0.8, ease: "easeInOut" } 
              }}
              className={`${feature.size} ${feature.bgColor} p-12 lg:p-16 border border-black/5 group relative overflow-hidden isolate cursor-pointer`}
            >
              {/* HEADING: Turns Yellow on hover */}
              <h3 className="text-3xl font-bold text-black mb-4 group-hover:text-yellow-500 transition-colors duration-500">
                {feature.title}
              </h3>

              {/* PARAGRAPH: Stays Black (60% opacity) */}
              <p className="text-lg text-black/60 leading-relaxed font-light transition-colors duration-500 max-w-sm">
                {feature.description}
              </p>
              
              <div className="mt-10 w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-all duration-500 border border-black/5">
                {feature.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;