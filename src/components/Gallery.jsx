import React, { useState } from 'react';
import { Camera, Sparkles, Filter } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Consultation', 'Surgery', 'Facilities', 'Happy Pets', 'Grooming', 'Emergency'];

  const filteredGallery = activeFilter === 'All'
    ? clinicDetails.gallery
    : clinicDetails.gallery.filter(g => g.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full">
            Hospital Tour & Glimpses
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
            Inside Tirupati Vets Dwarka
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4">
            Take a look at our hygienic infrastructure, sterile operation theatre, modern diagnostic instruments, and happy furry patients.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFilter === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-slate-200 bg-slate-100 relative group h-64 sm:h-72"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase font-extrabold tracking-wider bg-indigo-600 px-2 py-0.5 rounded text-white">
                  {item.category}
                </span>
                <div className="text-sm font-black mt-2 leading-snug">
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
