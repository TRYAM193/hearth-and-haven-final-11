import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-bg/80 backdrop-blur-lg border-t border-gray-800/60 text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-green via-gold to-emerald-green mb-4">
            Hearth & Haven
          </h3>
          <p className="text-gray-400 mb-4">
            Your trusted partner in luxury real estate, finding homes that resonate with your lifestyle.
          </p>
          <div className="flex flex-col space-y-2">
            <span className="flex items-center"><MapPin size={18} className="mr-2 text-gold" /> 123 Luxury Lane, Elite City</span>
            <span className="flex items-center"><Phone size={18} className="mr-2 text-gold" /> +1 (555) 123-4567</span>
            <span className="flex items-center"><Mail size={18} className="mr-2 text-gold" /> info@hearthandhaven.com</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#hero" className="hover:text-gold transition-colors duration-300">Home</a></li>
            <li><a href="#properties" className="hover:text-gold transition-colors duration-300">Properties</a></li>
            <li><a href="#testimonials" className="hover:text-gold transition-colors duration-300">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors duration-300">Contact</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">About Us</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4">Stay updated with our latest listings and offers.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email address"
              className="p-3 rounded-l-lg bg-gray-800 border border-gray-700 focus:border-gold focus:outline-none text-white placeholder-gray-500 flex-grow"
            />
            <button className="p-3 rounded-r-lg bg-gradient-to-r from-emerald-green to-gold text-white font-semibold transition-shadow duration-300 hover:shadow-[0_0_20px_-5px_rgba(211,162,55,0.7)]">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-300"><Facebook size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-300"><Twitter size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-300"><Instagram size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-300"><Linkedin size={24} /></a>
          </div>
        </div>

      </div>
      {
        /* Copyright */
      }
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
        &copy; {new Date().getFullYear()} Hearth & Haven. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
