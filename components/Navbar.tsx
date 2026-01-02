import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { NAV_LINKS, DEXSCREENER_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-zesty-void/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-mythical-gold animate-pulse" />
            <a href="#" className="font-comic text-3xl tracking-wider text-white hover:text-mythical-gold transition-colors cursor-pointer text-glow">
              $SZN
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-comic text-lg text-gray-300 hover:text-mythical-gold transition-colors duration-200 tracking-wide"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-zesty-dark text-mythical-gold font-bold py-2 px-6 rounded-lg border border-mythical-gold/50 hover:bg-mythical-gold hover:text-black transition-all shadow-[0_0_15px_rgba(255,215,0,0.2)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)]"
              >
                CHART
              </a>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-mythical-gold hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-zesty-void border-b border-mythical-gold/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-mythical-gold block px-3 py-2 rounded-md text-base font-medium font-comic tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;