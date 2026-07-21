import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustIndicators from '@/components/TrustIndicators';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import SpecialCare from '@/components/SpecialCare';
import PatientJourney from '@/components/PatientJourney';
import Stats from '@/components/Stats';
import Reviews from '@/components/Reviews';
import AppointmentForm from '@/components/AppointmentForm';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';

export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-medical-blue/20 selection:text-medical-blue">
      {/* Sticky header navigation */}
      <Header />

      <main className="relative">
        {/* Editorial introductory banner section with slot schedule simulation */}
        <Hero />

        {/* Highlight trust ribbons immediately below introduction */}
        <TrustIndicators />

        {/* Narrative column explaining physician backgrounds and credentials */}
        <About />

        {/* Benefits cards detailing 12 values of clinic */}
        <WhyChooseUs />

        {/* Interactive service explore block with instant searching/filtering and modals */}
        <Services />

        {/* Specialized treatment programs (dosage checkups, diabetes monitoring, etc.) */}
        <SpecialCare />

        {/* Progress tracker explaining patient diagnostic steps */}
        <PatientJourney />

        {/* Aggregate numeric indicators ribbon */}
        <Stats />

        {/* Patient reviews with Google maps integration indicators */}
        <Reviews />

        {/* Scheduling form with zod validation and digital WhatsApp ticket receipt sync */}
        <AppointmentForm />

        {/* Accordions answering general clinical queries */}
        <FAQ />

        {/* Direction guides, hours, and quick query forms */}
        <Contact />
      </main>

      {/* Semantic links footer */}
      <Footer />

      {/* Mobile-only sticky bottom action rails and scroll-to-top bubbles */}
      <FloatingElements />
    </div>
  );
}
