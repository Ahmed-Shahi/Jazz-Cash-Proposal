import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TickerStrip from './components/TickerStrip';
import AwardsBanner from './components/AwardsBanner';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import FinancialsSection from './components/FinancialsSection';
import ImpactSection from './components/ImpactSection';
import GovernanceSection from './components/GovernanceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import JazzAssistant from './components/JazzAssistant';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F9FAFB] font-sans selection:bg-[#D11919] selection:text-white">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <TickerStrip />
        <AwardsBanner />
        <AboutSection />
        <ProductsSection />
        <FinancialsSection />
        <ImpactSection />
        <GovernanceSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive Jazz Assistant Chatbot */}
      <JazzAssistant />
    </div>
  );
}
