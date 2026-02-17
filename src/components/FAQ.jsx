import React, { useState } from 'react';
import { ChevronDown, Star, Shield, Award } from 'lucide-react';

// FAQ Component
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is this training suitable for beginners?",
      answer: "Yes. This program is 100% beginner-friendly. No prior experience or technical skills are required."
    },
    {
      question: "Do I really need zero investment to start?",
      answer: "Yes. You will learn how to start a digital business without any upfront investment using free tools and proven strategies."
    },
    {
      question: "What format is the training provided in?",
      answer: "The training includes pre-recorded video lessons, along with eBooks and PDF resources for easy learning."
    },
    {
      question: "Will I get live support?",
      answer: "Yes. You will get access to weekly live sessions where you can interact, ask questions, and learn with the community."
    },
    {
      question: "What is VIP community access?",
      answer: "VIP community is a private group where you can connect with other learners, get support, updates, and motivation."
    },
    {
      question: "Is there any earning opportunity?",
      answer: "Yes. You will get access to an affiliate program, allowing you to earn by promoting our products."
    },
    {
      question: "How long will I have access to the course?",
      answer: "You get lifetime access, including all future updates—no extra charges."
    },
    {
      question: "Can I learn at my own pace?",
      answer: "Absolutely. Since the lessons are pre-recorded, you can learn anytime, anywhere, at your own speed."
    },
    {
      question: "Is this available only in India?",
      answer: "This program is designed mainly for the Indian market, but anyone can join from anywhere."
    },
    {
      question: "How do I get access after purchase?",
      answer: "You will receive instant access to the training and resources right after successful payment."
}
];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Side - FAQ */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-300">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-800 rounded-lg overflow-hidden hover:border-orange-500 transition"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center p-4 text-left bg-gray-900 hover:bg-gray-800 transition"
                  >
                    <span className="text-gray-300 font-medium pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-orange-500 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="p-4 bg-gray-950 text-gray-400 border-t border-gray-800">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Course Description */}
          <div className="space-y-8">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-yellow-500 mb-4">
                Best Courses to Build a Successful Digital Business
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Our courses are carefully designed to provide you with learning and tools that equip you with skills from the ground up. Whether you're interested in starting as selling in a business structure, understanding digital marketing basics, and earning proven strategies that work in today's dynamic market, we've got you covered. By the end of your learning experience, you will gain the confidence to turn your ideas into actual results.
              </p>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                The Next Millionaire offers practical courses that focus on skills you can use immediately in the digital marketplace. Instead of vague theories, our training emphasizes real-world application, including social media growth strategies, content creation techniques, and monetization tactics. These courses are ideal for beginners and entrepreneurs who want to build their digital footprint and stand out in a competitive online space.
              </p>
              
              <p className="text-gray-300 leading-relaxed">
                What makes our courses stand out is the combination of structured video lessons, actionable templates, and live lessons and downloadable resources, you'll get access to live sessions, expert feedback, and a community of learners who share your goals. This supportive ecosystem ensures you stay motivated, learn effectively, and grow consistently as you build your digital business.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;