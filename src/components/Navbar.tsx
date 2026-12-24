import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    'Collections',
    'Men',
    'Women',
    'Casa',
    'Craftsmanship',
    'Heritage'
  ];

  return (
    <nav aria-label="Main" className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-sm' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-serif font-bold text-stone-800 tracking-wide">
              LORO PIANA
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-stone-700 hover:text-stone-900 transition-colors duration-300 font-medium tracking-wide text-sm uppercase"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button aria-label="Search" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
              <Search className="w-5 h-5" />
            </button>
            <button aria-label="Account" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
              <User className="w-5 h-5" />
            </button>
            <button aria-label="Shopping bag" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-stone-200">
          <div className="px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-stone-700 hover:text-stone-900 transition-colors duration-300 font-medium tracking-wide text-sm uppercase"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="flex items-center space-x-4 pt-4 border-t border-stone-200">
              <button aria-label="Search" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
                <Search className="w-5 h-5" />
              </button>
              <button aria-label="Account" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
                <User className="w-5 h-5" />
              </button>
              <button aria-label="Shopping bag" aria-disabled="true" className="p-2 text-stone-700 hover:text-stone-900 transition-colors duration-300">
                <ShoppingBag className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;