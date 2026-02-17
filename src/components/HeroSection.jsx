import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      // You can set your target date here
      const now = new Date().getTime();
      const distance = now % 86400000; // Reset daily
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  const navigate = useNavigate();

  return (
    <>
    <section className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Video Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative aspect-video bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-black/70 transition">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
                <p className="text-black font-semibold">The Next Millionaire</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mb-12">
          <p className="text-gray-400 mb-4">Hurry Up! Seats Are Limited!</p>
          <button onClick={()=>navigate('/registration')} className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-8 py-4 rounded-lg font-bold text-lg hover:from-yellow-600 hover:to-orange-600 transition shadow-lg shadow-orange-500/50">
            Join Now For ₹5,499 ₹799
            <div className="text-xs mt-1 opacity-90">*FOUNDER MEMBER BENEFITS INCLUDED*</div>
          </button>
        </div>

        {/* Countdown Timer */}
        <div className="flex justify-center gap-8 mb-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {String(timeLeft.days).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-400">Days</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {String(timeLeft.hours).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-400">Hours</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {String(timeLeft.minutes).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-400">Minutes</div>
          </div>
        </div>

        {/* Benefits List */}
        <BenefitsList />
      </div>
    </section>
    
    </>
  );
  
};

// Benefits List Component
const BenefitsList = () => {
  const benefits = [
    "Start Your Digital Business Without Investment.",
    "Grow Fast On Social Media.",
    "Learn Anything With Pre-Recorded Videos.",
    "Weekly Live Sessions & PDF's.",
    "VIP Community Access.",
    "Weekly Live Sessions.",
    "Earn Through Affiliate Program.",
    "Lifetime Access."
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-center">
        <span className="text-orange-500">Your</span> elite depends:
      </h3>
      <div className="space-y-3">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start gap-3 text-gray-300">
            <span className="text-orange-500 font-bold min-w-[30px]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{benefit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;