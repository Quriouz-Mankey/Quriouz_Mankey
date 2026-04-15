import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import WhyChooseUs from './sections/WhyChooseUs';
import AboutUs from './sections/AboutUs';
import Courses from './sections/Courses';
import OurProcess from './sections/OurProcess'; // This becomes Services
import MissionVision from './sections/MissionVision';
import Pricing from './sections/Pricing';
import Technologies from './sections/Technologies';
import Testimonials from './sections/Testimonials';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
// import BatchPopup from './components/BatchPopUp'; 
import './index.css';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      {/* <BatchPopup />  */}
      <TrustedBy />
      <WhyChooseUs />
      <AboutUs />
      <Courses />
      <OurProcess />  {/* This section will now have id="services" */}
      <MissionVision />
      <Pricing />
      <Technologies />
      <Testimonials />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;