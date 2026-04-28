import React from 'react';

const features = [
  {
    title: 'Industry Experts',
    description: 'Learn from top professionals currently working at leading tech companies.',
    icon: '🚀'
  },
  {
    title: 'Hands-on Projects',
    description: 'Apply what you learn through real-world case studies and live projects.',
    icon: '💻'
  },
  {
    title: 'Career Support',
    description: 'Get placement assistance and resume building workshops.',
    icon: '🎯'
  },
  {
    title: 'Flexible Learning',
    description: 'Access recorded sessions and learn at your own pace anytime.',
    icon: '⏰'
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose Accredian?</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Our programs are designed to help you transform your career with practical knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50 transition-all group"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
