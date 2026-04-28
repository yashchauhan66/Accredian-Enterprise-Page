import React from 'react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="lg:flex items-center">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Upskill Your Team with <span className="text-brand-blue">World-Class</span> Learning
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              Join thousands of professionals mastering new skills through our enterprise-grade curriculum and hands-on projects.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a href="#contact" className="px-8 py-4 bg-brand-blue text-white font-semibold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all text-center">
                Explore Programs
              </a>
              <a href="#how-it-works" className="px-8 py-4 bg-white text-brand-blue border border-brand-blue font-semibold rounded-xl hover:bg-blue-50 transition-all text-center">
                See How it Works
              </a>
            </div>
            
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/40?img=${i + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">Joined by 10,000+ professionals</p>
            </div>
          </div>
          
          <div className="hidden lg:block lg:w-1/2 mt-12 lg:mt-0 lg:pl-10">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100/50 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" 
                alt="Students learning" 
                className="relative rounded-2xl shadow-2xl border border-gray-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
