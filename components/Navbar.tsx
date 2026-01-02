import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, DEXSCREENER_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-zesty-dark/90 backdrop-blur-md border-b-2 border-zesty-cyan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="font-comic text-4xl text-transparent bg-clip-text bg-gradient-to-r from-zesty-pink to-zesty-cyan hover:scale-105 transition-transform cursor-pointer">
              $SZN
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-comic text-xl text-white hover:text-zesty-yellow transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-zesty-pink text-white font-bold py-2 px-6 rounded-full transform hover:scale-110 transition-all border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px]"
              >
                CHART
              </a>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zesty-cyan hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-zesty-dark border-b border-zesty-pink">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:text-zesty-yellow block px-3 py-2 rounded-md text-base font-medium font-comic tracking-wider"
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