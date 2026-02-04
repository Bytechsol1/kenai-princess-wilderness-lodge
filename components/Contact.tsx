import React from 'react';
import { LODGE_INFO, OPERATING_HOURS } from '../constants';
import { MapPin, Phone, Clock, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-wood-100 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-bold text-forest-900 mb-4">Kenai Princess</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Nestled on a hill overlooking the turquoise waters of the Kenai River. The perfect mix of tranquility and adventure.
            </p>
            <a href="#" className="text-forest-700 font-bold text-sm hover:underline">VISIT PRINCESS CRUISES »</a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-forest-900 mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-700 text-sm">
                <MapPin className="text-wood-600 shrink-0" size={18} />
                <span>{LODGE_INFO.address}</span>
              </li>
              <li className="flex gap-3 text-gray-700 text-sm">
                <Phone className="text-wood-600 shrink-0" size={18} />
                <a href={`tel:${LODGE_INFO.phone.replace(/\D/g,'')}`} className="hover:text-forest-700">{LODGE_INFO.phone}</a>
              </li>
              <li className="flex gap-3 text-gray-700 text-sm">
                <Globe className="text-wood-600 shrink-0" size={18} />
                <a href="http://www.princesslodges.com" target="_blank" rel="noreferrer" className="hover:text-forest-700">www.princesslodges.com</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-forest-900 mb-4 uppercase tracking-wider text-sm">Front Desk Hours</h4>
            <ul className="space-y-2">
              {OPERATING_HOURS.map((item, idx) => (
                <li key={idx} className="flex justify-between text-sm text-gray-700 border-b border-wood-200 pb-2">
                  <span className="font-medium">{item.day}</span>
                  <span>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-forest-900 mb-4 uppercase tracking-wider text-sm">Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {['Fine Dining', 'Bar & Lounge', 'Wi-Fi (Lobby)', 'Hiking Trails', 'Fishing', 'Rafting', 'Gift Shop'].map(tag => (
                <span key={tag} className="bg-white px-3 py-1 rounded text-xs font-medium text-forest-700 shadow-sm border border-wood-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-wood-300 pt-8 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} Kenai Princess Wilderness Lodge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;