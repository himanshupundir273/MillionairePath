import React, { useState, useEffect } from 'react';
import { Play, Check } from 'lucide-react';

// Course Curriculum Component
const CourseCurriculum = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 13,
    seconds: 13
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const modules = [
    { title: "Welcome Video ?", duration: "5 min" },
    { title: "What is Business ?", duration: "5 min" },
    { title: "Why Are Rules So Important in Your Life", duration: "5 min" },
    { title: "How to Grow On Social Media ?", duration: "5 min" },
    { title: "How to Minimize & Maximize In Your Money", duration: "5 min" },
    { title: "How to Make Digital Product ?", duration: "5 min" },
    { title: "What is My Opinion", duration: "5 min" },
    { title: "Final Chapter", duration: "5 min" }
  ];

  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          {/* Left Side - Hero Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-600 via-orange-500 to-yellow-700 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative aspect-[3/4]">
                {/* Placeholder for person image */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {/* Phone mockup */}
                    <div className="relative">
                      <div className="w-48 h-80 bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-4">
                        {/* Social Media Icons */}
                        <div className="space-y-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl">📷</span>
                          </div>
                          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl">M</span>
                          </div>
                          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl">f</span>
                          </div>
                          <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl">💬</span>
                          </div>
                          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl">▶</span>
                          </div>
                        </div>
                        
                        {/* Earnings Display */}
                        <div className="mt-4 bg-white border-2 border-gray-200 rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold text-black">₹82,478</div>
                          <div className="text-xs text-gray-600">Per Month</div>
                        </div>
                        
                        {/* No Boss Badge */}
                        <div className="mt-4 bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          <span className="font-bold text-sm">NO BOSS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="flex justify-center gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 bg-gray-900 rounded-lg px-4 py-3 min-w-[80px]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-400 mt-2">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 bg-gray-900 rounded-lg px-4 py-3 min-w-[80px]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-400 mt-2">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 bg-gray-900 rounded-lg px-4 py-3 min-w-[80px]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-400 mt-2">Seconds</div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8 text-center">
              <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-10 py-4 rounded-lg font-bold text-lg hover:from-yellow-600 hover:to-orange-600 transition shadow-lg shadow-orange-500/50 w-full md:w-auto">
                Join Now For ₹5,499 ₹799
                <div className="text-xs mt-1 opacity-90">**DOUBLE MONEY BACK GUARANTEE**</div>
              </button>
            </div>
          </div>

          {/* Right Side - Course Modules */}
          <div className="space-y-3">
            {modules.map((module, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center justify-between hover:border-orange-500 transition group cursor-pointer"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                    <Check className="w-4 h-4 text-black" />
                  </div>
                  <span className="text-white font-medium">{module.title}</span>
                </div>
                <span className="text-yellow-500 font-semibold text-sm ml-4">
                  {module.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseCurriculum;