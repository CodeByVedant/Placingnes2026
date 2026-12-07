import React, { useState, useEffect } from 'react';

export default function Hero() {
  const [counts, setCounts] = useState({ revenue: 0, projects: 0, retention: 0, roas: 0 });

  useEffect(() => {
    const duration = 1800;
    const start = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const factor = 1 - Math.pow(1 - progress, 3);

      setCounts({
        revenue: Math.round(42 * factor),
        projects: Math.round(150 * factor),
        retention: Math.round(95 * factor),
        roas: (4.2 * factor).toFixed(1)
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, []);

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden speed bg-white">
      {/* Background Tech Wireframe Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-red-500/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-yellow-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Tech & Marketing Core Pitch (7 cols) */}
          <div className="lg:col-span-7">
            {/* Trust Pill / Status */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="tag tag-red">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                ENTERPRISE TECH &amp; DIGITAL MARKETING
              </span>
              <span className="tag tag-black hidden sm:inline-flex">
                GLOBAL AGENCY
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-tech text-3xl sm:text-5xl md:text-6xl lg:text-[4.6rem] leading-[1.02] sm:leading-[0.95] text-black tracking-tight mb-6">
              ENGINEERED FOR <span className="text-red-600 underline decoration-black decoration-4">VELOCITY</span>.<br />
              SCALED FOR <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black inline-block mt-1 sm:mt-0">LEGENDARY</span> REVENUE.
            </h1>

            {/* Sub-headline / Mission statement */}
            <div className="p-4 sm:p-5 bg-gray-50 border-3 border-black shadow-[4px_4px_0_#080808] mb-8">
              <p className="font-bold text-gray-800 text-base md:text-lg leading-relaxed">
                Placingnes is a premier global agency combining <strong className="text-black">Autonomous AI Systems, Custom SaaS &amp; Mobile Engineering</strong> with <strong className="text-red-600">high-ROAS performance marketing</strong>. We turn high-complexity technology into multi-million dollar revenue engines for ambitious international brands.
              </p>
              <div className="mt-3 pt-3 border-t-2 border-dashed border-gray-300 flex flex-wrap gap-x-6 gap-y-1 text-xs font-extrabold text-gray-600 uppercase tracking-wider">
                <span>🛡️ Strict NDA &amp; 100% IP Ownership</span>
                <span>⚡ 24/7 Global Timezone Support</span>
                <span>🌍 Clients in US, UK, UAE &amp; APAC</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="btn btn-red text-base py-4 px-8 shadow-[5px_5px_0_#080808]">
                <span>Start Your Project</span>
                <i className="fa-solid fa-arrow-right" />
              </a>
              <a href="#services" className="btn btn-outline text-base py-4 px-8">
                <span>Explore Tech &amp; Marketing Stack</span>
              </a>
            </div>

            {/* Verified Performance Metrics */}
            <div className="pt-6 border-t-3 border-black grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="panel bg-white p-3 text-center">
                <p className="font-tech text-3xl sm:text-4xl text-red-600 leading-none">
                  ${counts.revenue}M+
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-700 mt-1">Client ARR Scaled</p>
              </div>
              <div className="panel bg-white p-3 text-center">
                <p className="font-tech text-3xl sm:text-4xl text-black leading-none">
                  {counts.projects}+
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-700 mt-1">Projects Shipped</p>
              </div>
              <div className="panel bg-white p-3 text-center">
                <p className="font-tech text-3xl sm:text-4xl text-red-600 leading-none">
                  {counts.retention}%
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-700 mt-1">Client Retention</p>
              </div>
              <div className="panel bg-white p-3 text-center">
                <p className="font-tech text-3xl sm:text-4xl text-black leading-none">
                  {counts.roas}x
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-700 mt-1">Avg Verified ROAS</p>
              </div>
            </div>
          </div>

          {/* Right Column: High-Tech Mission Control Telemetry (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="panel bg-black text-white p-0 overflow-hidden shadow-[8px_8px_0_#E21818] border-3 border-black">
              {/* Terminal Title Bar */}
              <div className="bg-[#18181E] px-3 sm:px-4 py-2.5 border-b-2 border-[#2E2E38] flex justify-between items-center gap-2 text-xs font-mono">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 inline-block shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 inline-block shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 inline-block shrink-0" />
                  <span className="text-gray-400 ml-1 sm:ml-2 font-bold truncate">placingnes-core-telemetry // v2.6</span>
                </div>
                <span className="text-[10px] bg-green-950 text-green-400 border border-green-700 px-2 py-0.5 rounded font-bold uppercase shrink-0">
                  ● LIVE
                </span>
              </div>

              {/* Terminal Body */}
              <div className="p-5 space-y-4 font-mono text-xs">
                {/* Tech Status Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#121217] p-3 border border-[#272730]">
                    <div className="text-gray-400 text-[10px] uppercase font-bold">AI Agent Workflows</div>
                    <div className="font-tech text-2xl text-yellow-400 mt-1">2.4M Ops</div>
                    <div className="text-[10px] text-green-400 font-bold">↑ 99.98% Success Rate</div>
                  </div>
                  <div className="bg-[#121217] p-3 border border-[#272730]">
                    <div className="text-gray-400 text-[10px] uppercase font-bold">Global Ad Spend Managed</div>
                    <div className="font-tech text-2xl text-white mt-1">$6.8M+</div>
                    <div className="text-[10px] text-yellow-400 font-bold">● 4.2x Avg ROAS</div>
                  </div>
                </div>

                {/* Cloud & Engineering Telemetry */}
                <div className="bg-[#121217] p-3.5 border border-[#272730] space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-bold">
                    <span className="text-gray-300">RAG Vector Query Latency</span>
                    <span className="text-green-400">84ms (Sub-100ms)</span>
                  </div>
                  <div className="w-full bg-gray-800 h-2 rounded overflow-hidden">
                    <div className="bg-green-500 h-full w-[94%]" />
                  </div>

                  <div className="flex justify-between items-center text-[11px] font-bold pt-1">
                    <span className="text-gray-300">AWS / Cloud Server Uptime</span>
                    <span className="text-yellow-400">99.99% Tier-1 SLA</span>
                  </div>
                  <div className="w-full bg-gray-800 h-2 rounded overflow-hidden">
                    <div className="bg-yellow-400 h-full w-[99%]" />
                  </div>
                </div>

                {/* Architecture & Tech Stack Badges */}
                <div className="pt-2">
                  <div className="text-gray-400 text-[10px] uppercase font-bold mb-2 tracking-wider">
                    Core Engineering &amp; Growth Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-sans">
                    <span className="bg-red-950/80 text-red-300 border border-red-800 text-[10px] font-bold px-2 py-0.5">OPENAI / ANTHROPIC</span>
                    <span className="bg-blue-950/80 text-blue-300 border border-blue-800 text-[10px] font-bold px-2 py-0.5">REACT / NEXT.JS</span>
                    <span className="bg-purple-950/80 text-purple-300 border border-purple-800 text-[10px] font-bold px-2 py-0.5">PYTHON / RAG</span>
                    <span className="bg-yellow-950/80 text-yellow-300 border border-yellow-800 text-[10px] font-bold px-2 py-0.5">AWS &amp; KUBERNETES</span>
                    <span className="bg-green-950/80 text-green-300 border border-green-800 text-[10px] font-bold px-2 py-0.5">FLUTTER / MOBILE</span>
                    <span className="bg-gray-800 text-gray-200 border border-gray-600 text-[10px] font-bold px-2 py-0.5">META &amp; GOOGLE PPC</span>
                  </div>
                </div>

                {/* Status Guarantee Tag */}
                <div className="p-3 bg-yellow-400 text-black border-2 border-black flex items-center justify-between font-sans">
                  <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wide">
                    <i className="fa-solid fa-shield-halved text-red-600 text-sm" />
                    <span>Enterprise Security &amp; NDA Ready</span>
                  </div>
                  <span className="text-[10px] font-extrabold bg-black text-white px-2 py-0.5">
                    VERIFIED
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Trust Seal */}
            <div
              className="hidden sm:flex flex-col items-center justify-center absolute -bottom-7 -right-5 bg-white text-black border-3 border-black p-3 shadow-[4px_4px_0_#080808] rotate-2 z-20"
              style={{ width: '130px' }}
            >
              <i className="fa-solid fa-certificate text-red-600 text-2xl mb-1" />
              <span className="font-tech text-xs text-center leading-tight">GLOBAL CLIENT GUARANTEE</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
