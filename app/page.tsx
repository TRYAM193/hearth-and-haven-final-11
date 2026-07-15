"use client";

import { useState } from 'react';
import { menuItems } from "../lib/menu-data";

export default function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, date, time });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="flex-grow container mx-auto px-4 py-12 md:py-20">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">
            Hearth & Haven
          </h2>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Where every meal is a celebration of rustic charm and culinary excellence.
          </p>
        </div>

        <div id="menu" className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-8">Our Menu</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="border rounded-lg p-6 shadow-sm">
                <h4 className="font-bold text-xl mb-2">{item.name}</h4>
                <p className="text-muted-foreground">{item.description}</p>
                <p className="font-bold mt-4 text-primary">{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="book" className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-8">Book Your Table</h3>
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="border p-3 rounded-lg" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="border p-3 rounded-lg" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
              />
              <input 
                type="date" 
                className="border p-3 rounded-lg" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
              />
              <input 
                type="time" 
                className="border p-3 rounded-lg" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
              />
              <button type="submit" className="bg-primary text-primary-foreground p-3 rounded-lg font-bold hover:opacity-90">
                Find a Table
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
