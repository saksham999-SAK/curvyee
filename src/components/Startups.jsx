import React from 'react';
import StartupCard from './StartupCard';
import { startups } from '../data/startups';

const Startups = () => {
  return (
    <section id="startups" className="py-24 px-6 bg-primary text-bg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-bg">Featured </span>
            <span className="text-gradient">Startups</span>
          </h2>
          <p className="text-xl text-bg/60 font-light max-w-2xl">
            Explore the innovative companies shaping the future of our ecosystem. Connect, learn, and grow together.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {startups.map((startup) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Startups;
