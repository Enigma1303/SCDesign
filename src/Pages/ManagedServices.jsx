import React from 'react';
import { Settings, Code, Monitor, Briefcase, CheckCircle, Shield, TrendingUp, Users } from 'lucide-react';
const ManagedServicesPage = () => {
  const serviceCategories = [
    {
      title: 'AMC Support',
      icon: Settings,
      color: 'from-blue-500 to-blue-600',
      services: [
        'End User Compute AMC',
        'Server Support',
        'Network Support',
        'Voice /Telephony Support',
        'Contact Center and Application Support',
        'Application Support'
      ]
    },
    {
      title: 'Project Implementation',
      icon: Code,
      color: 'from-green-500 to-green-600',
      services: [
        'Network(LAN/WAN/SD WAN)',
        'Data center and Disaster Recovery',
        'Telephony, Audio & Video SI',
        'Microsoft Technologies',
        'Contact Center',
        'Private and Multi Cloud Cloud services',
        'Containers',
        'Security'
      ]
    },
    {
      title: 'NOC/Service Desk',
      icon: Monitor,
      color: 'from-purple-500 to-purple-600',
      services: [
        'Dedicated Multichannel 24×7 Service Desk',
        'Ticketing and SLA Management',
        'Network and Server Monitoring',
        'Multi cloud services monitoring and management',
        'L1,L2 and L3 engineers Remote assistance',
        'Security operation center'
      ]
    },
    {
      title: 'Field Support',
      icon: Briefcase,
      color: 'from-orange-500 to-orange-600',
      services: [
        'On Demand Field Support',
        'Rack and Mount Support',
        'Inventory ,OS ,AV, Patch Management',
        'Spare and Logistics Support',
        'Branch office Support',
        'Work from Home User Support'
      ]
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Managed Services and 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                {' '}Maintenance Support
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Offering for your IT Services Requirements, operational and maintenance needs...
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {serviceCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className={`bg-gradient-to-r ${category.color} p-6`}>
                    <div className="flex items-center space-x-4">
                      <div className="bg-white/20 p-3 rounded-lg">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="space-y-4">
                      {category.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700 font-medium">{service}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Managed Services?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: '24/7 Support',
                description: 'Round-the-clock monitoring and support for your critical systems'
              },
              {
                icon: TrendingUp,
                title: 'Scalable Solutions',
                description: 'Services that grow with your business requirements'
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Certified professionals with decades of industry experience'
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center p-8 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 w-fit mx-auto mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
export default ManagedServicesPage