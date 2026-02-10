import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Workshops from '../components/Workshops';
import Features from '../components/Features';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Workshops />
        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
