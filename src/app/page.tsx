'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import KGMSSection from '@/components/KGMSSection';
import ContactForm from '@/components/ContactForm';
import TrustSection from '@/components/TrustSection';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export default function Home() {
  const [showContactForm, setShowContactForm] = useState(false);

  const handleCTAClick = () => {
    setShowContactForm(true);
    // 스크롤을 문의 폼으로 이동
    document.getElementById('contact-form')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <Header />
      <HeroSection onCTAClick={handleCTAClick} />
      <ServicesSection />
      <KGMSSection />
      <div id="contact-form">
        <ContactForm />
      </div>
      <TrustSection />
      <Footer />
      <FloatingCTA onCTAClick={handleCTAClick} />
    </main>
  );
}
