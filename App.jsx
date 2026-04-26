import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Row from './Row';
import Footer from './Footer';
import { categories } from './data';
import './index.css';

function App() {
  const heroMovie = {
    title: "StreamX Originals: The Horizon",
    description: "In a world where digital consciousness is the only reality, one hacker discovers the truth behind the system that keeps humanity enslaved in a virtual paradise. A gripping original series from the creators of the future.",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069&auto=format&fit=crop"
  };

  return (
    <div className="relative bg-[#141414] min-h-screen">
      <Header />
      
      <main className="relative pb-24">
        <Hero movie={heroMovie} />
        
        <div className="-mt-12 md:-mt-32 relative z-40 space-y-8">
          {categories.map((category) => (
            <Row 
              key={category.id} 
              title={category.title} 
              movies={category.movies} 
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
