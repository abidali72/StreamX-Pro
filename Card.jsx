import React, { memo } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

// Bolt Optimization:
// 1. Memoize Card component to prevent unnecessary re-renders when parent components/rows update.
// 2. Add loading="lazy" and decoding="async" to defer offscreen thumbnail loading and avoid blocking main thread.
const Card = memo(({ movie }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="relative flex-none w-40 md:w-64 aspect-video bg-gray-900 rounded-md overflow-hidden cursor-pointer group shadow-xl"
    >
      <img 
        src={movie.thumbnail || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop'} 
        alt={movie.title || "Thumbnail"}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
        <div className="flex space-x-2 mb-2">
          <div className="bg-white rounded-full p-1"><Play className="w-4 h-4 fill-black text-black" /></div>
          <div className="border-2 border-gray-400 rounded-full p-1 hover:border-white"><Plus className="w-4 h-4" /></div>
          <div className="border-2 border-gray-400 rounded-full p-1 hover:border-white"><ThumbsUp className="w-4 h-4" /></div>
          <div className="ml-auto border-2 border-gray-400 rounded-full p-1 hover:border-white"><ChevronDown className="w-4 h-4" /></div>
        </div>
        <h3 className="text-sm font-bold truncate">{movie.title}</h3>
        <div className="flex items-center space-x-2 text-[10px] mt-1">
          <span className="text-green-500 font-bold">98% Match</span>
          <span className="border px-1 border-gray-500">16+</span>
          <span>4 Seasons</span>
          <span className="border px-1 border-gray-500 rounded-sm">HD</span>
        </div>
      </div>
    </motion.div>
  );
};

Card.displayName = 'Card';

export default Card;
