import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import MobileThemeSelector from './MobileThemeSelector';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu and prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-200 border-b-2 ${
          scrolled ? 'shadow-md py-2 sm:py-2.5 md:py-3' : 'py-2 sm:py-2.5 md:py-3.5'
        }`}
        style={{
          backgroundColor: 'var(--bg-panel)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0 min-w-0">
            <BrandLogo size="sm" />
          </div>

          {/* Clean Desktop Navigation Links */}
          <div className="hidden items-center gap-4 xl:gap-6 lg:flex font-bold text-xs xl:text-sm tracking-wide" style={{ color: 'var(--text-secondary)' }}>
            <a href="#services" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#portfolio" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Case Studies
            </a>
            <a href="#about" className="hover:text-red-600 transition-colors whitespace-nowrap">
              About
            </a>
            <a href="#team" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Team
            </a>
            <a href="#process" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Process
            </a>
            <a href="#pricing" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Pricing
            </a>
            <a href="#testimonials" className="hover:text-red-600 transition-colors whitespace-nowrap">
              Reviews
            </a>
          </div>

          {/* Right Action: Status Pill + Theme Toggle + CTA Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 flex-shrink-0">
            {/* Status indicator - Hidden on small/medium, visible on XL */}
            <div className="hidden xl:flex items-center gap-2 text-[10px] font-semibold text-gray-700 bg-gray-50 border border-gray-300 px-2.5 py-1.5 rounded-full whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>24/7 Available</span>
            </div>

            {/* Theme Toggle - Now visible on all screens */}
            <ThemeToggle />

            {/* CTA Button - Hidden on mobile, visible from MD */}
            <a
              href="#contact"
              className="btn btn-red text-[10px] sm:text-xs py-2 px-2.5 sm:px-3 md:py-2.5 md:px-4 lg:px-5 hidden md:inline-flex whitespace-nowrap"
            >
              <span className="hidden lg:inline">Get in Touch</span>
              <span className="lg:hidden">Contact</span>
              <i className="fa-solid fa-arrow-right text-[8px] sm:text-[10px] ml-1" />
            </a>

            {/* Mobile Hamburger Button - Only visible below LG */}
            <button
              id="menuBtn"
              className="w-9 h-9 sm:w-10 sm:h-10 border-2 flex items-center justify-center text-base sm:text-lg lg:hidden cursor-pointer transition-all flex-shrink-0"
              style={{
                backgroundColor: 'var(--bg-panel)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)'
              }}
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <div
          id="mobile-menu"
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } border-t-2 px-3 sm:px-4 py-3 sm:py-4 lg:hidden font-bold text-sm overflow-y-auto`}
          style={{
            backgroundColor: 'var(--bg-panel)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-primary)',
            maxHeight: 'calc(100vh - 60px)'
          }}
        >
          <div className="flex flex-col gap-1">
            <a
              href="#services"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Case Studies
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              About
            </a>
            <a
              href="#team"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Team
            </a>
            <a
              href="#process"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Process
            </a>
            <a
              href="#pricing"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              onClick={closeMenu}
              className="px-3 py-2.5 sm:py-3 hover:bg-yellow-100 border border-transparent hover:border-black transition-colors rounded-sm text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              Reviews
            </a>

            {/* Mobile Theme Selector */}
            <MobileThemeSelector />

            <div className="pt-2 sm:pt-3 mt-2" style={{ borderTop: '2px solid var(--border-color)' }}>
              <a
                href="#contact"
                onClick={closeMenu}
                className="btn btn-red w-full text-center block text-sm py-2.5 sm:py-3"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
