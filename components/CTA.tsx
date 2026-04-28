import React from 'react';

const CTA = () => {
  return (
    <section className="py-20 bg-brand-blue relative overflow-hidden">
     
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to take the next step?</h2>
        <p className="text-blue-100 text-xl mb-10">
          Join our upcoming cohort and start your transformation journey today. 
          Limited seats available for early bird discounts.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="px-10 py-4 bg-white text-brand-blue font-bold rounded-xl hover:bg-gray-100 transition-all shadow-xl">
            Register Now
          </a>
          <a href="#" className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all">
            Download Brochure
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
