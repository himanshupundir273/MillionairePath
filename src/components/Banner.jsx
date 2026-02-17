import React from 'react';

// Banner Component
const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 py-6 border-y border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center flex-wrap gap-2 text-gray-400 text-sm md:text-base">
          <span className="font-bold text-white">COMPLETE DIGITAL BUSINESS SYSTEM WITH</span>
          <span className="text-orange-500 font-bold">ZERO INVESTMENT</span>
          <span className="font-bold text-white">, PROVEN GROWTH STRATEGIES, EXPERT TRAINING, COMMUNITY SUPPORT, AND</span>
          <span className="text-orange-500 font-bold">LIFETIME ACCESS</span>
          <span className="font-bold text-white">.</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;