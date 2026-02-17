import React, { useState } from 'react';

// Contact Form Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <p className="text-gray-300 mb-6 leading-relaxed">
        If you have any questions, need support, or require more information, feel free to reach out to us. We're here to help and ensure your experience is seamless!
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
            placeholder="Enter your name"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-400 text-sm mb-2">Your Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-400 text-sm mb-2">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition resize-none"
            placeholder="Type your message here..."
            required
          ></textarea>
        </div>
        
        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-8 py-3 rounded-lg font-bold hover:from-yellow-600 hover:to-orange-600 transition w-full"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;