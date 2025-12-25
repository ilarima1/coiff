import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import ToolsMarquee from './components/ToolsMarquee';

function App() {
  return (
    <div className="min-h-screen bg-salon-black font-sans text-zinc-100 selection:bg-gold-500 selection:text-salon-black">
      <Navbar />
      <main>
        <Hero />
        <ToolsMarquee />
        <Services />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;