import React, { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

export default function App() {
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
        {/* Global Tech & Marketing Header */}
        <Navbar />

        {/* Single-Page Content */}
        <Home />

        {/* Corporate Global Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
