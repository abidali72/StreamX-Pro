import React from 'react';
import { Play, Info } from 'lucide-react';

const Hero = ({ movie }) => {
  return (
    <div className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={movie?.backdrop || 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop'} 
          alt="Hero backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-4 md:px-12 space-y-4 md:space-y-6 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
          {movie?.title || "Interstellar"}
        </h1>
        <p className="text-sm md:text-lg text-gray-200 line-clamp-3 md:line-clamp-none font-medium drop-shadow-lg">
          {movie?.description || "In the future, Earth is slowly becoming uninhabitable. Ex-pilot Cooper is tasked with leading a mission through a wormhole to find a new home for humanity."}
        </p>
        
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded hover:bg-white/90 transition-colors font-bold text-lg">
            <Play className="fill-current w-6 h-6" />
            <span>Play</span>
          </button>
          <button className="flex items-center space-x-2 bg-gray-500/50 text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-gray-500/40 transition-colors font-bold text-lg backdrop-blur-sm">
            <Info className="w-6 h-6" />
            <span>More Info</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
