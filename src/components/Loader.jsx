import React, { useState, useEffect } from 'react';

export default function Loader({ onFinish }) {
  const [hidden, setHidden] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Check if this is the first visit in this session
    const hasSeenLoader = sessionStorage.getItem('placingnes-loader-seen');
    
    if (!hasSeenLoader) {
      // First visit - show loader
      setShouldShow(true);
      sessionStorage.setItem('placingnes-loader-seen', 'true');
      
      // Auto dismiss after 2 seconds
      const timer = setTimeout(() => {
        dismiss();
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      // Already seen loader in this session - skip it
      setShouldShow(false);
      if (onFinish) onFinish();
    }
  }, []);

  const dismiss = () => {
    setHidden(true);
    document.body.classList.remove('loading-active');
    setTimeout(() => {
      if (onFinish) onFinish();
    }, 500); // Wait for fade out animation
  };

  // Don't render if shouldn't show
  if (!shouldShow) {
    return null;
  }

  return (
    <div
      id="loader"
      className={`fixed inset-0 z-[200] flex items-center justify-center ${hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'} transition-opacity duration-500`}
      style={{ 
        backgroundColor: '#000000',
        border: '10px solid #E21818'
      }}
      onClick={dismiss}
      title="Click anywhere to skip"
    >
      <div className="text-center">
        {/* Placingnes Logo - Rotating 360° */}
        <div className="inline-block animate-spin-slow">
          <img 
            src="/assets/logo.png" 
            alt="Placingnes Logo" 
            className="w-56 h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 object-contain drop-shadow-2xl"
          />
        </div>
        
        {/* Loading text */}
        <p className="mt-8 text-sm font-bold text-white tracking-widest uppercase animate-pulse">
          Loading Experience...
        </p>
      </div>

      {/* Add custom spin animation in style tag */}
      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 2s linear forwards;
        }
      `}</style>
    </div>
  );
}
