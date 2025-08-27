import React from 'react';
import { Cloud, Server, Headphones, Video, Shield, Code, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const stats = [
    { number: '150+', label: 'Successful Projects' },
    { number: '50+', label: 'Events' },
    { number: '200+', label: 'Recommendations' },
    { number: '75+', label: 'Workshops Conducted' }
  ];

  const values = ['Leadership', 'Trust', 'Consistency', 'Performance', 'Commitment', 'Delivery'];

  const services = [
    {
      icon: Cloud,
      title: 'Cloud Computing',
      description: 'Comprehensive cloud solutions with seamless migration and optimization strategies.'
    },
    {
      icon: Server,
      title: 'IT Infrastructure',
      description: 'Robust infrastructure design and implementation for enterprise-grade performance.'
    },
    {
      icon: Headphones,
      title: 'Contact Center Solutions',
      description: 'Advanced contact center technologies for enhanced customer engagement.'
    },
    {
      icon: Video,
      title: 'Audio & Video Integration',
      description: 'Professional AV system integration for modern workplace collaboration.'
    },
    {
      icon: Shield,
      title: 'Unified Communications',
      description: 'Integrated communication platforms for seamless business connectivity.'
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored application development using cutting-edge technologies.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Vision to serve with
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    {' '}Value Propositions
                  </span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                  Independent Advisory with certified professionals having 2+ decades of industry experience in System Integration and IT Solutions.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {values.map((value, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {value}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/services')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center"
                >
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-200"
                >
                  Get Consultation
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold">{stat.number}</div>
                      <div className="text-blue-100">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT solutions and system integration services designed to transform your business operations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:border-blue-200 cursor-pointer"
                  onClick={() => navigate('/services')}
                >
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-3 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
