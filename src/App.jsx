import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

// Import Layout Components
import Header from  './components/header';
import Footer from './components/footer';

// Import Page Components
import HomePage from './Pages/Home';
import AboutPage from './Pages/About';
import ServicesPage from './Pages/Services';
import ManagedServicesPage from './Pages/ManagedServices';
import DigitalTransformationPage from './Pages/DigitalTransformation';
import CareersPage from './Pages/Careers';
import ContactPage from './Pages/ContactPage';

// This component wraps your pages with the Header and Footer
const PageLayout = () => (
  <>
    <Header />
    <main className="pt-20 min-h-screen">
      <Outlet /> 
    </main>
    <Footer />
  </>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/managed-services" element={<ManagedServicesPage />} />
          <Route path="/digital-transformation" element={<DigitalTransformationPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </Router>
  );
}