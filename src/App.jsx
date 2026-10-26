import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import TechStack from './components/TechStack';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [showToast, setShowToast] = useState(false);

  const handleMessageSent = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  useEffect(() => {
    // Ensure clean body state
    document.body.classList.remove('loading-active');

    // Scroll reveal observer for panels
    const reveals = document.querySelectorAll('.panel, .comic-grid');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen selection:bg-yellow-300 selection:text-black" style={{ 
        backgroundColor: 'var(--bg-primary)', 
        color: 'var(--text-primary)' 
      }}>
        {/* Success Notification */}
        <Toast show={showToast} />

        {/* Global Tech & Marketing Header */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          {/* Enterprise Command Hero */}
          <Hero />

          {/* Global Capabilities Marquee Ticker */}
          <Ticker />

          {/* Enterprise Cloud & Tech Stack Showcase */}
          <TechStack />

          {/* About Architecture & Manifesto */}
          <About />

          {/* Dual-Pillar Tech & Growth Services */}
          <Services />

          {/* 4-Step Battle-Tested Engineering Methodology */}
          <Process />

          {/* Why International Teams Trust Placingnes */}
          <WhyUs />

          {/* Verified Quantified Case Studies */}
          <Portfolio />

          {/* Global Executive Endorsements */}
          <Testimonials />

          {/* Transparent International Engagement Tiers */}
          <Pricing />

          {/* Core Engineering Leadership Team */}
          <Team />

          {/* Enterprise Intake with Direct Co-Founder Access */}
          <Contact onMessageSent={handleMessageSent} />
        </main>

        {/* Corporate Global Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
