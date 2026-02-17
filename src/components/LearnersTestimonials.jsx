import { ChevronDown, Star, Shield, Award } from 'lucide-react';


const LearnersTestimonials = () => {
  const testimonials = [
    {
      name: "Md Sabir",
      role: "Digital Entrepreneur",
      text: "This course completely transformed my approach to online business! I went from struggling with inconsistent income to building a sustainable digital business. The step-by-step training was exactly what I needed.",
      rating: 5
    },
    {
      name: "Devyani Shree",
      role: "Content Creator",
      text: "I was skeptical at first, but the founder course gave me all the tools I needed to succeed. The community support made it easier for beginners to understand complex topics.",
      rating: 5
    },
    {
      name: "Shreya Mehta",
      role: "Social Media Manager",
      text: "What stood out to me was how practical everything was. No fluff, just actionable advice that I could implement right away. Within weeks, I saw real growth in my online business!",
      rating: 5
    },
    {
      name: "Sameer Rauth",
      role: "Affiliate Marketer",
      text: "The lifetime access is incredible! I can revisit the lessons anytime and the weekly live sessions keep me updated. Long-term value that keeps on giving. 100% worth it!",
      rating: 5
    }
  ];

  return (
    <section className="bg-gradient-to-b from-black to-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            From Learners to Millionaires
          </h2>
          
          <div className="flex items-center justify-center gap-8 mb-4">
            {/* Star Rating */}
            <div className="flex items-center gap-2 bg-gray-900 px-6 py-3 rounded-full border-2 border-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
              ))}
              <span className="text-yellow-500 font-bold ml-2">4.9</span>
            </div>
            
            {/* Satisfied Students */}
            <div className="bg-gray-900 px-6 py-3 rounded-full border-2 border-white">
              <span className="font-bold">★ 1000+ Satisfied Students</span>
            </div>
          </div>
          
          <p className="text-gray-400 text-lg">
            Read what future leaders are saying — and share your path to success.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-6 hover:border-orange-500 transition transform hover:-translate-y-2 duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              
              <h3 className="text-xl font-bold mb-2">{testimonial.name}</h3>
              <p className="text-orange-500 text-sm mb-4">{testimonial.role}</p>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearnersTestimonials;