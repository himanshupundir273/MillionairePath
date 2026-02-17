import React from "react";
import ContactForm from "./ContactForm";
import { Mail, Phone, Clock, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';


const ContactUs=()=>{
    return(
        <>
          {/* Connect With Us Section */}
      <div className="container mx-auto px-4 py-16 bg-black">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-400">
          Connect With Us
        </h2>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Side - About Us & Contact */}
          <div className="space-y-8">
            {/* About Us */}
            <div>
              <h3 className="text-2xl font-bold text-yellow-500 mb-4">About Us</h3>
              
              <div className="space-y-4 text-gray-400">
                <div>
                  <p className="text-white font-semibold mb-1">Platform:</p>
                  <p>The Next Millionaire</p>
                </div>
                
                <div>
                  <p className="text-white font-semibold mb-1">Founder:</p>
                  <p>Rahul Mondal</p>
                </div>
                
                <div>
                  <p className="text-white font-semibold mb-1">Type:</p>
                  <p>Digital Education & Online Training Platform</p>
                </div>
                
                <div>
                  <p className="text-white font-semibold mb-1">Services:</p>
                  <p>Digital business training, social media growth education, and online earning programs.</p>
                </div>
                
                <div>
                  <p className="text-white font-semibold mb-1">Access Type:</p>
                  <p>Digital products & online training programs</p>
                </div>
                
                <div>
                  <p className="text-white font-semibold mb-1">Operating Region:</p>
                  <p>India (Global Access Available)</p>
                </div>
              </div>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-2xl font-bold text-yellow-500 mb-4">Contact Us</h3>
              
              <div className="space-y-3 text-gray-400">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold mb-1">Email:</p>
                    <a href="mailto:help.thenextmillionaire@gmail.com" className="hover:text-orange-500 transition">
                      help.thenextmillionaire@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold mb-1">WhatsApp:</p>
                    <a href="tel:+917980268423" className="hover:text-orange-500 transition">
                      +91 7980268423
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400">We usually respond within 24-48 hours.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div>
            <ContactForm/>
          </div>
        </div>
      </div>
        </>
    )

}

export default ContactUs;
