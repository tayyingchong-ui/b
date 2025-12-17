import React, { useState } from 'react';
import { RESTAURANTS } from '../constants';

const categories = ['All', 'Pasta/Pizza', 'Cafe/Breakfast', 'Dessert/Gelato', 'Street Food'];

const FoodGallery: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' 
    ? RESTAURANTS 
    : RESTAURANTS.filter(r => r.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat 
                ? 'bg-emerald-600 text-white shadow-md transform scale-105' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(place => (
          <div key={place.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-40 bg-slate-200 relative">
               <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
               <span className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-slate-800">
                 {place.rating} ★
               </span>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                   <h3 className="font-bold text-lg text-slate-900 leading-tight">{place.name}</h3>
                   <span className="text-xs text-emerald-600 font-medium">{place.category}</span>
                </div>
                <span className="text-sm font-semibold text-slate-500">{place.priceRange}</span>
              </div>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{place.description}</p>
              
              <a 
                href={place.locationLink}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium py-2 rounded-lg border border-slate-200 text-sm transition-colors"
              >
                View on Map
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodGallery;