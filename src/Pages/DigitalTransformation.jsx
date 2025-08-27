import React from 'react';
const DigitalTransformationPage = () => {
  const transformationAreas = [
    {
      title: 'IT Transformation',
      color: 'from-green-500 to-emerald-600',
      services: [
        'Data Center Modernization',
        'Cloud Advisory and Consulting',
        'Security Audits and Advisory',
        'Work Loads and Application Migration to Cloud',
        'IT Service Automation',
        'Service Desk Modernization'
      ]
    },
    {
      title: 'Business Intelligence & Analytics',
      color: 'from-blue-500 to-cyan-600',
      services: [
        'CRM and Application Development',
        'Data mining and Analytics',
        'Reports /Dashboard Automation',
        'KPI and Quota Mapping',
        'Training and Certification',
        'Document/Records'
      ]
    },
    {
      title: 'Internet of Things',
      color: 'from-purple-500 to-violet-600',
      services: [
        'Vehicle Tracking',
        'IOT Solution for Manufacturing Unit',
        'IOT Solution for Stores and Logistics Unit',
        'Patient Tracking',
        'Sensors and Applications'
      ]
    },
    {
      title: 'Customer Experience',
      color: 'from-pink-500 to-rose-600',
      services: [
        'Customer Experience Management',
        'Multichannel Communications',
        'Chat Bots',
        'Voice Guided Bots and Self Service',
        'eKYC'
      ]
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Digital 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {' '}Transformation
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              When you re-imagine your current business and associated goals in a Digital age, Our consulting & Advisory 
              engineering team extends their expertise. We leverage with your Business functions, Internal and external 
              Stakeholders, IT Team in understanding your Business requirements, associated goals, current IT Infrastructure, 
              Automation needs, Redefining of the processes, course correction strategies, Integration of various technologies 
              together be it Data Center modernization, customer experience, Relationship management, Insights & Development 
              activity, BI and Analytics, Productivity.
            </p>
          </div>
        </div>
      </section>

      {/* Transformation Areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {transformationAreas.map((area, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-r ${area.color} text-white p-6 rounded-xl mb-6`}>
                  <h3 className="text-2xl font-bold text-center">{area.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {area.services.map((service, serviceIndex) => (
                    <div key={serviceIndex} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${area.color} mt-2 flex-shrink-0`}></div>
                      <p className="text-gray-700 font-medium">{service}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Let our experts help you navigate your digital transformation journey
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
            Start Your Transformation
          </button>
        </div>
      </section>
    </div>
  );
};
export default DigitalTransformationPage
