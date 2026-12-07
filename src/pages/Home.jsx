import React from 'react';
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

export default function Home() {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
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
      <Services onSelectService={scrollToContact} />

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
      <Pricing onSelectPlan={scrollToContact} />

      {/* Core Engineering Leadership Team */}
      <Team />

      {/* Executive Contact Desk */}
      <Contact />
    </main>
  );
}
