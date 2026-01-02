import React from 'react';

const Marquee: React.FC = () => {
  const text = "🍋 USD1 SZN IS HERE FOR REAL • IT'S $SZN TIME • SUPER ZESTY NARWHAL • THE MYTH IS REAL • ";
  // Repeat enough times to ensure it covers screens and loops smoothly
  const content = Array(6).fill(text).join("");

  return (
    <div className="bg-mythical-gold py-3 border-y-4 border-black rotate-1 scale-105 z-20 relative overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex w-fit">
        <span className="text-2xl md:text-3xl font-black font-comic text-black tracking-wider px-4">
          {content}
        </span>
        <span className="text-2xl md:text-3xl font-black font-comic text-black tracking-wider px-4">
          {content}
        </span>
      </div>
    </div>
  );
};

export default Marquee;