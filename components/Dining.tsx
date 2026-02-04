import React, { useState } from 'react';
import { RESTAURANTS } from '../constants';
import { Utensils, Wine } from 'lucide-react';

const Dining: React.FC = () => {
  const [activeTab, setActiveTab] = useState(RESTAURANTS[0].name);

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-wood-600 font-bold tracking-wider uppercase text-sm">Taste of Alaska</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-forest-900 mt-2">World-Class Dining</h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {RESTAURANTS.map((restaurant) => (
            <button
              key={restaurant.name}
              onClick={() => setActiveTab(restaurant.name)}
              className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
                activeTab === restaurant.name
                  ? 'bg-forest-800 text-white shadow-lg scale-105'
                  : 'bg-wood-100 text-forest-900 hover:bg-wood-200'
              }`}
            >
              {restaurant.name}
            </button>
          ))}
        </div>

        {/* Content */}
        {RESTAURANTS.map((restaurant) => (
          <div
            key={restaurant.name}
            className={`transition-opacity duration-500 ${activeTab === restaurant.name ? 'block opacity-100' : 'hidden opacity-0'}`}
          >
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xl text-gray-600 italic font-serif">"{restaurant.description}"</p>
              <div className="flex justify-center items-center gap-2 mt-4 text-wood-600 font-medium">
                {restaurant.type === 'Fine Dining' ? <Utensils size={20} /> : <Wine size={20} />}
                <span>{restaurant.type}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurant.menu.map((item) => (
                <div key={item.id} className="group">
                  <div className="overflow-hidden rounded-t-lg h-48">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-wood-50 p-6 rounded-b-lg border border-wood-100 h-full">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif font-bold text-lg text-forest-900">{item.name}</h4>
                      <span className="font-bold text-wood-600">{item.price}</span>
                    </div>
                    <span className="inline-block bg-white text-xs font-bold px-2 py-1 rounded text-gray-500 mb-2 uppercase tracking-wide">{item.category}</span>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dining;