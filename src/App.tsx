import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Heritage from './components/Heritage';
import Craftsmanship from './components/Craftsmanship';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:p-3">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProductShowcase />
        <Heritage />
        <Craftsmanship />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;