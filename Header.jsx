import React, { useState, useEffect } from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-colors duration-300 px-4 md:px-12 py-4 flex items-center justify-between ${
        isScrolled ? 'bg-[#141414]' : 'bg-transparent bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="flex items-center space-x-4 md:space-x-10">
        <h1 className="text-red-600 font-black text-2xl md:text-3xl tracking-tighter cursor-pointer">
          STREAMX
        </h1>
        <nav className="hidden md:flex space-x-4 text-sm font-medium">
          <a href="#" className="hover:text-gray-300 transition-colors">Home</a>
          <a href="#" className="hover:text-gray-300 transition-colors">TV Shows</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Movies</a>
          <a href="#" className="hover:text-gray-300 transition-colors">New & Popular</a>
          <a href="#" className="hover:text-gray-300 transition-colors">My List</a>
        </nav>
      </div>

      <div className="flex items-center space-x-4 text-white">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-400" />
        <p className="hidden lg:block text-sm font-medium cursor-pointer">DVD</p>
        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-400" />
        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center cursor-pointer">
          <User className="w-6 h-6" />
        </div>
      </div>
    </header>
  );
};

export default Header;
