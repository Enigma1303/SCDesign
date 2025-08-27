import React from 'react';
import { Cloud, Server, Headphones, Video, Shield, Code, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServicesPage = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Cloud,
      title: 'Cloud Computing',
      description: 'Comprehensive cloud solutions with seamless migration and optimization strategies.',
      features: ['Cloud Migration', 'Multi-Cloud Management', 'Cloud Security', 'Cost Optimization']
    },
    {
      icon: Server,
      title: 'IT Infrastructure',
      description: 'Robust infrastructure design and implementation for enterprise-grade performance.',
      features: ['Data Center Setup', 'Network Design', 'Server Management', 'Disaster Recovery']
    },
    {
      icon: Headphones,
      title: 'Contact Center Solutions',
      description: 'Advanced contact center technologies for enhanced customer engagement.',
      features: ['Omnichannel Support', 'AI-Powered Routing', 'Analytics Dashboard', 'CRM Integration']
    },
    {
      icon: Video,
      title: 'Audio & Video Integration',
      description: 'Professional AV system integration for modern workplace collaboration.',
      features: ['Video Conferencing', 'Digital Signage', 'Sound Systems', 'Control Systems']
    },
    {
      icon: Shield,
      title: 'Unified Communications',
      description: 'Integrated communication platforms for seamless business connectivity.',
      features: ['VoIP Solutions', 'Messaging Platforms', 'Collaboration Tools', 'Mobile Integration']
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored application development using cutting-edge technologies.',
      features: ['Web Applications', 'Mobile Apps', 'API Development', 'Database Design']
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {' '}Services
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT solutions and system integration services designed to transform your business operations with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 w-fit mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => navigate('/contact')}
                    className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
                  >
                    Learn More
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Our experts can design and implement tailored IT solutions for your unique business requirements
          </p>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Get Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
