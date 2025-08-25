import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './compnents/Navbar';
import Header from './compnents/Header';
import About from './compnents/About';
import FeaturesSection from './compnents/FeaturesSection';
import Services from './compnents/Service';
import Pricing from './compnents/Pricing';
import FAQSection from './compnents/FAQSection';
import ContactSection from './compnents/ContactSection';
import Footer from './compnents/Footer';

import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,  // You can customize the animation duration
      once: true       // Animation happens only once when scrolling down
    });
  }, []);

  return (
    <div>
      <Navbar />
      <Header />
      <About />
      <FeaturesSection />
      <Services />
      <Pricing />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
