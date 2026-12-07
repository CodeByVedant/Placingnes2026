import React, { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Loader from './components/Loader';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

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
              observer.unobserve(entry.target);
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
      {/* Loader - Shows for 2 seconds on initial load */}
      {isLoading && <Loader onFinish={() => setIsLoading(false)} />}

      <div className="min-h-screen selection:bg-yellow-300 selection:text-black" style={{ 
        backgroundColor: 'var(--bg-primary)', 
        color: 'var(--text-primary)' 
      }}>
        {/* Global Tech & Marketing Header */}
        <Navbar />

        {/* Single-Page Content */}
        <Home />

        {/* Corporate Global Footer */}
        <Footer />

        {/* Floating WhatsApp Quick-Chat CTA */}
        <a
          href="https://wa.me/918857857667?text=Hi%20Placingnes%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-[110] inline-flex items-center gap-2.5 bg-[#25D366] text-black border-3 border-black px-4 py-3 font-black text-xs uppercase tracking-wider shadow-[4px_4px_0_#080808] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#080808] transition-all"
        >
          <i className="fa-brands fa-whatsapp text-xl" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>
    </ThemeProvider>
  );
}
