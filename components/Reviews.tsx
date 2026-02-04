import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-forest-900 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-forest-700 pb-8">
          <div>
             <span className="text-wood-400 font-bold tracking-wider uppercase text-sm">Guest Experiences</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">What Our Guests Say</h2>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className="text-right">
              <p className="text-2xl font-bold">4.5 / 5</p>
              <p className="text-sm text-gray-400">Based on 387 reviews</p>
            </div>
            <img
              src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_white.svg"
              alt="TripAdvisor"
              className="h-8 opacity-80"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-forest-800 p-8 rounded-lg relative hover:bg-forest-750 transition-colors">
              <Quote className="absolute top-6 right-6 text-forest-600 opacity-50" size={48} />
              <div className="flex gap-1 mb-4 text-wood-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} stroke="currentColor" />
                ))}
              </div>
              <h3 className="font-bold text-xl mb-2">{review.title}</h3>
              <p className="text-gray-300 mb-6 italic leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-forest-700 rounded-full flex items-center justify-center font-bold text-wood-300">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm">{review.author}</p>
                  <p className="text-xs text-gray-500">{review.location} • {review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;