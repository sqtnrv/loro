import React, { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';

const ProductShowcase = () => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Cashmere Overcoat",
      price: "€4,200",
      image: "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop",
      category: "Outerwear"
    },
    {
      id: 2,
      name: "Vicuña Scarf",
      price: "€1,800",
      image: "https://images.pexels.com/photos/5698460/pexels-photo-5698460.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop",
      category: "Accessories"
    },
    {
      id: 3,
      name: "Cashmere Sweater",
      price: "€1,200",
      image: "https://images.pexels.com/photos/5698461/pexels-photo-5698461.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop",
      category: "Knitwear"
    },
    {
      id: 4,
      name: "Silk Blouse",
      price: "€980",
      image: "https://images.pexels.com/photos/5698463/pexels-photo-5698463.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop",
      category: "Ready-to-wear"
    }
  ];

  return (
    <section className="py-20 bg-white" id="collections">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-stone-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Discover our curated selection of the finest materials and 
            impeccable craftsmanship in every piece.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative overflow-hidden bg-stone-100 aspect-[3/4] mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute top-4 right-4">
                    <button className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-stone-700 hover:bg-white transition-colors duration-300">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full bg-white/90 text-stone-900 py-3 px-4 rounded-sm font-medium tracking-wide uppercase text-sm hover:bg-white transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-xs uppercase tracking-wide text-stone-500 mb-1">
                  {product.category}
                </p>
                <h3 className="text-lg font-medium text-stone-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-stone-700 font-medium">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button className="group inline-flex items-center space-x-2 text-stone-900 border-b-2 border-stone-900 pb-1 hover:border-stone-600 transition-colors duration-300">
            <span className="font-medium tracking-wide uppercase text-sm">
              View All Collections
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;