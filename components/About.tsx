import React from 'react';
import { Flame, Mountain, Home, Coffee } from 'lucide-react';
import { LODGE_INFO } from '../constants';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border-b-4 border-wood-500 text-center hover:shadow-xl transition-shadow">
    <div className="text-forest-600 mb-4 flex justify-center">{icon}</div>
    <h3 className="font-serif font-bold text-xl mb-2 text-forest-900">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="accommodations" className="py-20 bg-wood-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <span className="text-wood-600 font-bold tracking-wider uppercase text-sm">Our Accommodations</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-forest-900">
              Rustic Luxury in the Heart of Alaska
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {LODGE_INFO.description}
            </p>
            <p className="text-gray-700 leading-relaxed">
              Touted as "Alaska's Playground", the Kenai Peninsula hosts an array of activities from fishing and rafting to hiking and wildlife cruises.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/cabin/600/800" alt="Cabin Exterior" className="rounded-lg shadow-lg w-full h-full object-cover mt-8" />
            <img src="https://picsum.photos/seed/fireplace/600/800" alt="Cozy Interior" className="rounded-lg shadow-lg w-full h-full object-cover mb-8" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Home size={40} />}
            title="Bungalow Style"
            text="Private porches and vaulted ceilings made of naturally finished wood."
          />
          <FeatureCard
            icon={<Flame size={40} />}
            title="Wood Stoves"
            text="Cozy sitting areas with wood-burning stoves in every room."
          />
          <FeatureCard
            icon={<Mountain size={40} />}
            title="River Views"
            text="Nestled on a hill overlooking the turquoise waters of the Kenai River."
          />
          <FeatureCard
            icon={<Coffee size={40} />}
            title="Modern Comforts"
            text="Designed for the utmost in comfort and relaxation after a day of adventure."
          />
        </div>
      </div>
    </section>
  );
};

export default About;