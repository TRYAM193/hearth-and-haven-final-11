import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialProps {
  name: string;
  avatar: string;
  rating: number;
  feedback: string;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ name, avatar, rating, feedback }) => (
  <div className="bg-charcoal-bg/60 backdrop-blur-lg border border-gray-800/80 rounded-xl p-8 shadow-xl
              transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_0_50px_-12px_rgba(211,162,55,0.25)] hover:border-gold/50">
    <div className="flex items-center mb-4">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-gold" />
      <div>
        <h4 className="text-lg font-semibold text-white">{name}</h4>
        <div className="flex items-center mt-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill={i < rating ? '#D3A237' : 'none'} stroke={i < rating ? '#D3A237' : '#777'} className="mr-1" />
          ))}
        </div>
      </div>
    </div>
    <p className="text-gray-300 leading-relaxed">{feedback}</p>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonialsData = [
    {
      name: 'Sarah K.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBwcm9maWxlfGVufDB8fHx8MTcwMzU4NzUwMHww&ixlib=rb-4.0.3&q=80&w=200',
      rating: 5,
      feedback: 'Hearth & Haven helped us find our dream villa. The process was seamless, and their expertise is unmatched!',
    },
    {
      name: 'John P.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwwfHx8fDE3MDM1ODc1MDF8MA&ixlib=rb-4.0.3&q=80&w=200',
      rating: 5,
      feedback: 'Professional, responsive, and truly understood our needs. Highly recommend Hearth & Haven for luxury properties.',
    },
    {
      name: 'Emily R.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHdmZW1hbGUlMjBhdmF0YXIlMjBwcm9maWxlfGVufDB8fHx8MTcwMzU4NzUwMnww&ixlib=rb-4.0.3&q=80&w=200',
      rating: 4,
      feedback: 'Great selection of properties and excellent customer service. Very happy with our new apartment.',
    },
    {
      name: 'Michael B.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-e695d7fe51ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzcxMzd8MHwxfHNlYXJjaHwxfHBoZW90byUyMG9mJTIwbWFuJTIwaGVhZCUyMHNob3R8ZW58MHx8fHwxNzIyNDk4NzY0fDA&ixlib=rb-4.0.3&q=80&w=200',
      rating: 5,
      feedback: 'The team went above and beyond to ensure every detail was perfect. A truly bespoke experience!',
    },
  ];

  return (
    <section id="testimonials" className="py-16 bg-charcoal-bg">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gold to-emerald-green">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
