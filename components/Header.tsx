import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Dining', href: '#dining' },
    { name: 'Activities', href: '#activities' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed w-full z-50 bg-forest-800/95 backdrop-blur-sm text-white shadow-lg border-b border-forest-700">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo Area */}
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-serif font-bold tracking-wide">KENAI PRINCESS</h1>
            <span className="text-xs text-forest-200 tracking-widest uppercase hidden md:block">Wilderness Lodge</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-wood-400 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a href="tel:9075951425" className="flex items-center gap-2 bg-wood-600 hover:bg-wood-500 px-4 py-2 rounded-full transition-colors text-sm font-bold">
              <Phone size={14} />
              <span>Book Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-4 space-y-4 border-t border-forest-600 mt-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-center text-lg py-2 hover:bg-forest-700 rounded"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex justify-center pt-2">
               <a href="tel:9075951425" className="flex items-center gap-2 bg-wood-600 px-6 py-3 rounded-full">
                <Phone size={16} />
                <span>(907) 595-1425</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;