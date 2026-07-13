import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 p-4 bg-charcoal-bg/60 backdrop-blur-lg border border-gray-800/60 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-green via-gold to-emerald-green">
          Hearth & Haven
        </a>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#properties" className="text-white hover:text-gold transition duration-300">Properties</a>
          <a href="#testimonials" className="text-white hover:text-gold transition duration-300">Testimonials</a>
          <a href="#contact" className="text-white hover:text-gold transition duration-300">Contact</a>
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-emerald-green to-gold text-white font-semibold shadow-md
                             hover:shadow-[0_0_20px_-5px_rgba(211,162,55,0.7)] transition-shadow duration-300">
            List Your Property
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4 items-center bg-charcoal-bg/80 backdrop-blur-md pb-4 border-t border-gray-700">
          <a href="#properties" className="text-white hover:text-gold transition duration-300" onClick={() => setIsOpen(false)}>Properties</a>
          <a href="#testimonials" className="text-white hover:text-gold transition duration-300" onClick={() => setIsOpen(false)}>Testimonials</a>
          <a href="#contact" className="text-white hover:text-gold transition duration-300" onClick={() => setIsOpen(false)}>Contact</a>
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-emerald-green to-gold text-white font-semibold shadow-md
                             hover:shadow-[0_0_20px_-5px_rgba(211,162,55,0.7)] transition-shadow duration-300">
            List Your Property
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
