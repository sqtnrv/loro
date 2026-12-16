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
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Heritage />
      <Craftsmanship />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;