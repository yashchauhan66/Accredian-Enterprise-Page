'use client';

import React, { useState } from 'react';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Data Science'
  });
  const [status, setStatus] = useState('idle'); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', program: 'Data Science' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden md:flex">
          <div className="md:w-1/2 bg-brand-blue p-12 text-white flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">Talk to our Career Experts</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Have questions about the program? Fill out the form and our team will get in touch within 24 hours.
            </p>
            <ul className="space-y-4 text-blue-50 text-sm">
              <li className="flex items-center">
                <span className="mr-3">✓</span> Free Career Counseling
              </li>
              <li className="flex items-center">
                <span className="mr-3">✓</span> Detailed Program Brochure
              </li>
              <li className="flex items-center">
                <span className="mr-3">✓</span> Admission Process Support
              </li>
            </ul>
          </div>
          
          <div className="md:w-1/2 p-12">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600">Our team will contact you soon.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-brand-blue font-semibold hover:underline"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Interest</label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none"
                  >
                    <option>Data Science</option>
                    <option>Product Management</option>
                    <option>Business Analytics</option>
                  </select>
                </div>
                
                <button
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50"
                >
                  {status === 'loading' ? 'Sending...' : 'Get in Touch'}
                </button>
                
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
