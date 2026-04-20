import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservation' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-deep-charcoal/80 backdrop-blur-md border-b border-warm-white/10 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="text-4xl font-bebas text-vibrant-orange tracking-widest hover:text-golden-yellow transition-colors">
            BOW-BOW
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-inter uppercase tracking-widest transition-colors relative group ${
                  location.pathname === link.path ? 'text-vibrant-orange font-bold' : 'text-warm-white/80 hover:text-golden-yellow'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-vibrant-orange transform origin-left transition-transform duration-300 ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Reserve CTA */}
          <div className="hidden md:block">
            <Link to="/reservation" className="bg-vibrant-orange text-warm-white px-6 py-2.5 rounded-full font-poppins font-semibold hover:bg-golden-yellow hover:text-deep-charcoal transition-all shadow-lg hover:shadow-golden-yellow/30 uppercase text-sm tracking-wider inline-flex items-center gap-2">
              RESERVE
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-warm-white hover:text-vibrant-orange focus:outline-none transition-colors">
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-20 w-full bg-deep-charcoal/95 backdrop-blur-md border-b border-warm-white/10 transition-all duration-300 origin-top overflow-hidden ${
        isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
      }`}>
        <div className="px-4 py-8 space-y-6 flex flex-col items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-2xl font-bebas tracking-wider ${
                location.pathname === link.path ? 'text-vibrant-orange' : 'text-warm-white hover:text-golden-yellow'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/reservation" 
            onClick={() => setIsOpen(false)}
            className="mt-6 inline-block bg-vibrant-orange text-warm-white px-10 py-3 rounded-full font-poppins font-bold uppercase tracking-wider shadow-lg"
          >
            Reserve Table
          </Link>
        </div>
      </div>
    </header>
  );
}
