import React, { useState } from 'react';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import TrustBadges from '../components/TrustBadges';
import TechStack from '../components/TechStack';
import SocialProof from '../components/SocialProof';
import About from '../components/About';
import Services from '../components/Services';
import Process from '../components/Process';
import WhyUs from '../components/WhyUs';
import Guarantee from '../components/Guarantee';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Team from '../components/Team';
import Contact from '../components/Contact';
import Toast from '../components/Toast';

export default function Home({ onMessageSent }) {
  const [showToast, setShowToast] = useState(false);
  const [preselectedInquiry, setPreselectedInquiry] = useState(null);

  const handleMessageSent = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
    if (onMessageSent) onMessageSent();
  };

  const handleSelectInquiry = (selection) => {
    setPreselectedInquiry({ ...selection, key: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Success Notification */}
      <Toast show={showToast} />

      {/* Main Content Sections */}
      <main>
        {/* Enterprise Command Hero */}
        <Hero />

        {/* Trust & Security Badges */}
        <TrustBadges />

        {/* Global Capabilities Marquee Ticker */}
        <Ticker />

        {/* Enterprise Cloud & Tech Stack Showcase */}
        <TechStack />

        {/* Social Proof & Live Activity */}
        <SocialProof />

        {/* About Architecture & Manifesto */}
        <About />

        {/* Dual-Pillar Tech & Growth Services */}
        <Services onSelectService={(service) => handleSelectInquiry({ service })} />

        {/* 4-Step Battle-Tested Engineering Methodology */}
        <Process />

        {/* Why International Teams Trust Placingnes */}
        <WhyUs />

        {/* Zero-Risk Guarantee */}
        <Guarantee />

        {/* Verified Quantified Case Studies */}
        <Portfolio />

        {/* Global Executive Endorsements */}
        <Testimonials />

        {/* Transparent International Engagement Tiers */}
        <Pricing onSelectPlan={handleSelectInquiry} />

        {/* Core Engineering Leadership Team */}
        <Team />

        {/* Enterprise Intake with Direct Co-Founder Access */}
        <Contact
          onMessageSent={handleMessageSent}
          preselectedInquiry={preselectedInquiry}
        />
      </main>
    </>
  );
}
