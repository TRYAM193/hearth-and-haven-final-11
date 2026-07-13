import React from 'react';
import { Search, MapPin, Building, DollarSign } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-charcoal-bg h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ffcd1afe855b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2V8ZW58MHx8fHwxNzAzNTg3MDA2fDA&ixlib=rb-4.0.3&q=80&w=1920')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="relative z-10 p-8 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-gold via-emerald-green to-gold">
          Find Your Dream Luxury Home
        </h1>
        <p className="text-xl md:text-2xl text-white mb-10 opacity-90">
          Discover exquisite properties that define luxury and comfort.
        </p>

        {/* Search Bar */}
        <div className="bg-charcoal-bg/70 backdrop-blur-lg border border-gray-700/60 p-4 rounded-xl flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 shadow-xl">
          <div className="flex-grow w-full md:w-auto">
            <div className="flex items-center bg-gray-800 rounded-lg px-4 py-2">
              <Search className="text-gray-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Search by location, property type..."
                className="flex-grow bg-transparent text-white focus:outline-none placeholder-gray-500"
              />
            </div>
          </div>
          <button className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-green to-gold text-white font-semibold shadow-md
                             hover:shadow-[0_0_20px_-5px_rgba(211,162,55,0.7)] transition-shadow duration-300">
            Search
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-white">
          <div className="flex items-center opacity-90 bg-charcoal-bg/60 backdrop-blur-md border border-gray-700/60 px-5 py-3 rounded-full shadow-lg">
            <Building className="text-gold mr-3" size={24} />
            <span>Exclusive Listings</span>
          </div>
          <div className="flex items-center opacity-90 bg-charcoal-bg/60 backdrop-blur-md border border-gray-700/60 px-5 py-3 rounded-full shadow-lg">
            <DollarSign className="text-gold mr-3" size={24} />
            <span>Best Value Guaranteed</span>
          </div>
          <div className="flex items-center opacity-90 bg-charcoal-bg/60 backdrop-blur-md border border-gray-700/60 px-5 py-3 rounded-full shadow-lg">
            <MapPin className="text-gold mr-3" size={24} />
            <span>Prime Locations</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
