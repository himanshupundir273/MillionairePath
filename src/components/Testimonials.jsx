import React from "react";

const Testimonials = () => {
  const testimonials = [
    { id: 1, image: '/testimonial1.png' },
    { id: 2, image: '/testimonial2.png' },
    { id: 3, image: '/testimonial3.png' },
    { id: 4, image: '/testimonial4.png' }
  ];

  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Your Feedback, Our Future!
        </h2>
        <p className="text-gray-400 text-center mb-12">
          We value your input and are committed to continuous improvement.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-orange-500 transition">
              <div className="aspect-[9/16] bg-gray-800">
                {/* Placeholder for testimonial screenshots */}
                <div className="w-full h-full flex items-center justify-center text-gray-600">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-4"></div>
                    <p className="text-sm">Customer Testimonial {testimonial.id}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;