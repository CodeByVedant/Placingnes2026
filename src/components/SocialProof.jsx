import React, { useState, useEffect } from 'react';

export default function SocialProof() {
  const [activeClients, setActiveClients] = useState(0);

  const currentMonthYear = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    // Animate the counter
    const target = 47;
    const duration = 2000;
    const start = performance.now();

    const animate = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      setActiveClients(Math.floor(target * progress));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <section className="py-12 bg-white border-y-3 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Real-time Activity */}
          <div className="panel bg-gray-50 p-6 border-3 border-black shadow-[4px_4px_0_#080808]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-black uppercase text-gray-600">Live Now</span>
            </div>
            <p className="font-tech text-3xl text-black mb-1">{activeClients}</p>
            <p className="text-sm font-bold text-gray-700">
              Active clients across 12 countries
            </p>
          </div>

          {/* This Week Activity */}
          <div className="panel bg-gray-50 p-6 border-3 border-black shadow-[4px_4px_0_#080808]">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-users text-red-600 text-xl"></i>
              <span className="text-xs font-black uppercase text-gray-600">This Week</span>
            </div>
            <p className="font-tech text-3xl text-black mb-1">23</p>
            <p className="text-sm font-bold text-gray-700">
              New companies contacted us
            </p>
          </div>

          {/* Recent Launches */}
          <div className="panel bg-gray-50 p-6 border-3 border-black shadow-[4px_4px_0_#080808]">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-rocket text-yellow-500 text-xl"></i>
              <span className="text-xs font-black uppercase text-gray-600">Last Month</span>
            </div>
            <p className="font-tech text-3xl text-black mb-1">12</p>
            <p className="text-sm font-bold text-gray-700">
              Projects successfully launched
            </p>
          </div>
        </div>

        {/* Limited Availability Banner */}
        <div className="mt-8 bg-red-600 text-white p-4 border-3 border-black shadow-[4px_4px_0_#080808]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-clock text-yellow-400 text-2xl"></i>
              <div>
                <p className="font-tech text-lg">LIMITED AVAILABILITY</p>
                <p className="text-sm font-semibold">Only 3 project slots available in {currentMonthYear}</p>
              </div>
            </div>
            <a 
              href="#contact" 
              className="btn btn-yellow text-sm py-3 px-6 whitespace-nowrap"
            >
              <span>Reserve Your Slot</span>
              <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="font-tech text-2xl text-red-600">100%</p>
            <p className="text-xs font-bold text-gray-600 uppercase">On-Time Delivery</p>
          </div>
          <div>
            <p className="font-tech text-2xl text-black">95%</p>
            <p className="text-xs font-bold text-gray-600 uppercase">Client Retention</p>
          </div>
          <div>
            <p className="font-tech text-2xl text-red-600">4.2x</p>
            <p className="text-xs font-bold text-gray-600 uppercase">Average ROAS</p>
          </div>
          <div>
            <p className="font-tech text-2xl text-black">24/7</p>
            <p className="text-xs font-bold text-gray-600 uppercase">Support Available</p>
          </div>
        </div>
      </div>
    </section>
  );
}
