import React from 'react';
import { Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutPage = () => {
  const navigate = useNavigate();

  const values = ['Leadership', 'Trust', 'Consistency', 'Performance', 'Commitment', 'Delivery'];
  
  const stats = [
    { number: '20+', label: 'Years Experience' },
    { number: '150+', label: 'Successful Projects' },
    { number: '50+', label: 'Events' },
    { number: '200+', label: 'Recommendations' }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
                {' '}SiyaCloud
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              A leading System Integration company specializing in transforming businesses through innovative technology solutions
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  SiyaCloud is a leading System Integration company specializing in Cloud computing, IT Infrastructure, 
                  Contact center solutions, Unified Communication, and Audio & Video System Integration.
                </p>
                <p>
                  Our certified professionals bring over 2 decades of industry experience in Core IT Infrastructure, 
                  Cloud Computing, Contact Center technologies, and Unified Communications & Collaborations.
                </p>
                <p>
                  We maintain strategic partnerships with the best OEMs in our domains and have dedicated teams for 
                  R&D, Open Source development, Custom application development, and Project management.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
              <p className="text-teal-100 mb-6">
                Performance that improves business processes & helps do more through the right tools & technologies. 
                We deliver evident benefits from productivity to costs, helping you make accurate business decisions.
              </p>
              <div className="flex items-center">
                <Users className="h-8 w-8 text-teal-200 mr-3" />
                <div>
                  <div className="font-semibold">Experienced Tech Leaders</div>
                  <div className="text-teal-200 text-sm">Ready to help you achieve your goals</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {values.map((value, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 rounded-full text-lg font-medium hover:from-teal-200 hover:to-cyan-200 transition-colors"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Our Impact</h2>
            <p className="text-teal-100">Numbers that speak for our commitment</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-teal-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
