import React from 'react';
import { LODGE_INFO } from '../constants';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/mountains/1920/1080"
          alt="Alaskan Wilderness"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/60 via-forest-900/40 to-forest-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto mt-16">
        <h2 className="text-sm md:text-lg uppercase tracking-[0.3em] mb-4 text-wood-300">Welcome to Cooper Landing</h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
          {LODGE_INFO.name}
        </h1>
        <p className="text-lg md:text-xl font-light text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          {LODGE_INFO.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-wood-600 hover:bg-wood-500 text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg">
            View Rooms
          </button>
          <button className="bg-transparent border-2 border-white hover:bg-white hover:text-forest-900 text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all">
            Explore Dining
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;