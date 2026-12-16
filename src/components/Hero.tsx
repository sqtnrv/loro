import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/5698454/pexels-photo-5698454.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Luxury cashmere texture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-white mb-6 tracking-wide leading-tight">
          Timeless
          <br />
          <span className="italic">Luxury</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          Discover the world's finest cashmere and exceptional craftsmanship, 
          where tradition meets contemporary elegance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="group bg-white text-stone-900 px-8 py-4 rounded-sm font-medium tracking-wide uppercase text-sm hover:bg-stone-100 transition-all duration-300 flex items-center space-x-2">
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <button className="group flex items-center space-x-3 text-white hover:text-stone-200 transition-colors duration-300">
            <div className="w-12 h-12 rounded-full border-2 border-white/70 flex items-center justify-center group-hover:border-white transition-colors duration-300">
              <Play className="w-5 h-5 ml-1" />
            </div>
            <span className="font-medium tracking-wide">Watch Our Story</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-px h-16 bg-white/50 animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;