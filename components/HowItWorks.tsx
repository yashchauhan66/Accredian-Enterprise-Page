import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Choose Program',
    desc: 'Browse through our curated list of expert-led programs.'
  },
  {
    number: '02',
    title: 'Attend Classes',
    desc: 'Join live sessions or watch recordings at your convenience.'
  },
  {
    number: '03',
    title: 'Work on Projects',
    desc: 'Build a strong portfolio by working on real business problems.'
  },
  {
    number: '04',
    title: 'Get Certified',
    desc: 'Receive your industry-recognized certificate and kickstart your career.'
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How It Works</h2>
          <p className="mt-4 text-gray-600">Starting your journey is simple and straightforward.</p>
        </div>

        <div className="relative">
       
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-blue-100 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-brand-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg border-4 border-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
