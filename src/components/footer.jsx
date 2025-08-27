import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Cloud } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate(); // Initialize the hook

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0); // Scroll to top on navigation
  };

  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center">
              <Cloud className="h-6 w-6 text-blue-400 mr-2" />
              <span className="text-xl font-bold">SiyaCloud</span>
            </div>
            <p className="text-gray-400 text-sm">
              Vision to serve with Value Propositions. Independent Advisory with certified professionals.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <button onClick={() => handleNavigation('/services')} className="block hover:text-white text-left">Cloud Computing</button>
              <button onClick={() => handleNavigation('/digital-transformation')} className="block hover:text-white text-left">Digital Transformation</button>
              <button onClick={() => handleNavigation('/managed-services')} className="block hover:text-white text-left">Managed Services</button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <button onClick={() => handleNavigation('/about')} className="block hover:text-white text-left">About Us</button>
              <button onClick={() => handleNavigation('/careers')} className="block hover:text-white text-left">Careers</button>
              <button onClick={() => handleNavigation('/contact')} className="block hover:text-white text-left">Contact</button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div>Noida, Uttar Pradesh 201309</div>
              <div>info@siyacloud.com</div>
              <div>+91 XXX-XXX-XXXX</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          © 2025 SiyaCloud. All rights reserved. | System Integration & IT Solutions
        </div>
      </div>
    </footer>
  );
};

export default Footer;