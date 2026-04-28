'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
         
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-brand-blue">
              Accredian
            </Link>
          </div>

         
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#features" className="text-gray-600 hover:text-brand-blue transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-brand-blue transition-colors">How it Works</Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-brand-blue transition-colors">Testimonials</Link>
            <Link href="#contact" className="bg-brand-blue text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-all">
              Get Started
            </Link>
          </div>

         
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

     
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 px-4 space-y-2 pt-2 shadow-lg">
          <Link href="#features" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">Features</Link>
          <Link href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">How it Works</Link>
          <Link href="#testimonials" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">Testimonials</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 bg-brand-blue text-white rounded-md text-center">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
