import React, { useState } from 'react';
import { Bed, Bath, Maximize2, MapPin } from 'lucide-react';

interface Property {
  id: number;
  category: string;
  image: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
}

const properties: Property[] = [
  {
    id: 1,
    category: 'Villas',
    image: 'https://images.unsplash.com/photo-1560518883-ffcd1afe855b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2V8ZW58MHx8fHwxNzAzNTg3MDA2fDA&ixlib=rb-4.0.3&q=80&w=1920',
    price: '$2,500,000',
    location: 'Beverly Hills, CA',
    beds: 5,
    baths: 6,
    sqft: '7,200',
    type: 'For Sale',
  },
  {
    id: 2,
    category: 'Apartments',
    image: 'https://images.unsplash.com/photo-1582268481358-1d2a454d6884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2V8ZW58MHx8fHwxNzIyNDk5MDM2fDA&ixlib=rb-4.0.3&q=80&w=1920',
    price: '$1,800,000',
    location: 'New York, NY',
    beds: 3,
    baths: 4,
    sqft: '3,500',
    type: 'For Sale',
  },
  {
    id: 3,
    category: 'Villas',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlc3RhdGV8ZW58MHx8fHwxNzIyNDk5MDM3fDA&ixlib=rb-4.0.3&q=80&w=1920',
    price: '$4,100,000',
    location: 'Miami, FL',
    beds: 6,
    baths: 7,
    sqft: '9,800',
    type: 'For Sale',
  },
  {
    id: 4,
    category: 'Apartments',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c65527d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhbXBhcnRtZW50fGVufDB8fHwxNzIyNDk5MDM5fDA&ixlib=rb-4.0.3&q=80&w=1920',
    price: '$1,200,000',
    location: 'London, UK',
    beds: 2,
    baths: 3,
    sqft: '2,100',
    type: 'For Rent',
  },
  {
    id: 5,
    category: 'Villas',
    image: 'https://images.unsplash.com/photo-1596434476686-e41b2f0a5f9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lcyUyMHdpdGglMjBwb29sfGVufDB8fHx8MTcyMjQ5OTU1Nnww&ixlib=rb-4.0.3&q=80&w=1920',
    price: '$3,200,000',
    location: 'Malibu, CA',
    beds: 4,
    baths: 5,
    sqft: '6,000',
    type: 'For Sale',
  }
];

const PropertiesGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredProperties = activeTab === 'All'
    ? properties
    : properties.filter(prop => prop.category === activeTab);

  const categories = [
    'All',
    ...Array.from(new Set(properties.map(prop => prop.category))),
  ];

  return (
    <section id="properties" className="py-16 bg-charcoal-bg">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gold to-emerald-green">
          Our Exclusive Listings
        </h2>

        {/* Category Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-charcoal-bg/70 backdrop-blur-lg border border-gray-700/60 rounded-full p-1 flex space-x-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeTab === category
                    ? 'bg-gradient-to-r from-emerald-green to-gold text-white shadow-md'
                    : 'text-gray-300 hover:text-gold hover:bg-gray-800/50'}
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map(property => (
            <div
              key={property.id}
              className="relative bg-charcoal-bg/60 backdrop-blur-lg border border-gray-800/80 rounded-xl overflow-hidden shadow-xl
                         transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_0_50px_-12px_rgba(211,162,55,0.25)] hover:border-gold/50"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <img src={property.image} alt={property.location} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-emerald-green text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {property.type}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{property.price}</h3>
                <p className="text-gray-400 flex items-center mb-4">
                  <MapPin size={16} className="mr-2 text-gold" /> {property.location}
                </p>
                <div className="flex justify-between items-center text-gray-300 border-t border-gray-700 pt-4">
                  <div className="flex items-center space-x-1">
                    <Bed size={18} className="text-gold" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Bath size={18} className="text-gold" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Maximize2 size={18} className="text-gold" />
                    <span>{property.sqft} SqFt</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesGrid;
