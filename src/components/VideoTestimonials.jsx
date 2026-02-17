import React from "react";
import { Play } from 'lucide-react';


const VideoTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      thumbnail: '/testimonial-video-1.jpg',
      duration: '2:45'
    },
    {
      id: 2,
      thumbnail: '/testimonial-video-2.jpg',
      duration: '3:12'
    },
    {
      id: 3,
      thumbnail: '/testimonial-video-3.jpg',
      duration: '2:58'
    }
  ];

  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-400">Your Feedback,</span>{' '}
            <span className="text-white">Our Future!</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We value your input and are committed to continuous improvement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative group cursor-pointer"
            >
              <div className="bg-gray-900 rounded-2xl overflow-hidden border-2 border-gray-800 hover:border-orange-500 transition-all duration-300 transform hover:scale-105">
                <div className="relative aspect-[9/16] bg-gradient-to-br from-gray-800 to-gray-900">
                  {/* Placeholder for video thumbnail */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-black/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500 transition backdrop-blur-sm border-2 border-white/20">
                        <Play className="w-8 h-8 text-white ml-1" fill="white" />
                      </div>
                    </div>
                  </div>

                  {/* Video duration badge */}
                  <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                    {testimonial.duration}
                  </div>

                  {/* Customer number */}
                  <div className="absolute top-4 left-4 bg-orange-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    Customer {index + 1}
                  </div>
                </div>
              </div>

              {/* Decorative glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-lg font-bold hover:bg-orange-500 hover:text-black transition">
            View More Testimonials
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;