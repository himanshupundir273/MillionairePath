import React, { useState } from 'react';
import { Mail, Phone, Clock, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import Logo from '../assets/Logo1.png'

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      {/* Bottom Footer Section */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto  grid md:grid-cols-3 gap-8">
            {/* Logo & Tagline */}
            <div className=''>
              <div className="flex items-center justify-center gap-3 mb-4">
                <img src={Logo} className='h-22' />
              </div>
              <p className="text-gray-400 text-2xl font-bold text-center">
                Build your digital business from scratch with zero upfront investment. Learn proven strategies, grow on social media, and take action with clear guidance.              </p>
            </div>

            {/* Policies & Responsibilities */}
            <div>
              <h4 className="font-bold text-lg mb-4">Our Policies & Your Responsibilities:</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>All payments are final and refundable under our Double Money-Back Guarantee.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Our courses are for personal use only and should not be shared.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>We do not guarantee income results, as success depends on individual effort.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>All content is copyrighted.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Your data is secure and we respect your privacy by not selling your data to third-party sellers.</span>
                </li>
              </ul>
            </div>

            {/* Copyright & Social Links */}
            <div>
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-2">© 2025 The Next Millionaire.</p>
                <p className="text-gray-400 text-sm mb-4">All rights reserved.</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Our mission is to empower individuals and entrepreneurs with high-quality, accessible education and innovative digital solutions to help them succeed in a fast-evolving digital economy.
                </p>
              </div>

              {/* Social Media Links */}
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Developer Credit */}
          <div className="mt-12 pt-8 border-t border-gray-800 text-center">


            {/* Footer Links */}
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
              <a href="#" className="hover:text-orange-500 transition">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-500 transition">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-500 transition">Payment Security</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-500 transition">Cancellation & Refund</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-500 transition">Shipping Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
