import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Card from './Card';

const Row = ({ title, movies }) => {
  const rowRef = useRef(null);

  const slide = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-2 md:space-y-4 px-4 md:px-12 py-4 group">
      <h2 className="text-xl md:text-2xl font-bold text-gray-200 hover:text-white transition-colors cursor-pointer inline-block">
        {title}
      </h2>
      
      <div className="relative">
        <button 
          onClick={() => slide('left')}
          className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 w-12 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <div 
          ref={rowRef}
          className="flex space-x-2 md:space-x-4 overflow-x-scroll no-scrollbar py-2"
        >
          {movies.map((movie, idx) => (
            <Card key={idx} movie={movie} />
          ))}
        </div>

        <button 
          onClick={() => slide('right')}
          className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 w-12 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default Row;
