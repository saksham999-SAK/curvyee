import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Startup from '../components/Startup';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LogoLoop from '../components/LogoLoop';

const startupsLogos = [
  { src: "https://www.vecteezy.com/free-vector/cool-logo", alt: "Google", href: "https://google.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg", alt: "Stripe", href: "https://stripe.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg", alt: "Spotify", href: "https://spotify.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg", alt: "Netflix", href: "https://netflix.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg", alt: "Figma", href: "https://figma.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg", alt: "Airbnb", href: "https://airbnb.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg", alt: "Amazon", href: "https://amazon.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg", alt: "Microsoft", href: "https://microsoft.com" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg", alt: "OpenAI", href: "https://openai.com" },
];

const Home = () => {
  return (
    <div id="home" className="bg-bg min-h-screen font-sans selection:bg-accent/30 selection:text-primary overflow-x-hidden flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <div className="w-full relative flex items-center justify-center">
          <LogoLoop
            logos={startupsLogos}
            speed={30}
            direction="left"
            pauseOnHover={true}
            scaleOnHover={true}
            fadeOut={true}
            logoHeight={40}
            gap={164}
            className="w-full opacity-80"
          />
        </div>
        
        <div className="py-24 border-y border-white/5 bg-bg/50 backdrop-blur-sm relative z-10 w-full overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">Trusted by Industry Leaders</h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">Join the fastest-growing startups building the future.</p>
          </div>
        </div>

        <About />
        <Startup />
        <Blog />
        <Contact />

      </main>
      <Footer />
    </div>
  );
};

export default Home;