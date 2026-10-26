import React from 'react';

export default function About() {
  return (
    <section id="about" className="relative py-24 ht-dark text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 relative">

        <div className="text-center mb-16">
          <span className="tag fc text-xs inline-block mb-3 bg-yellow-400 text-black">
            The Placingnes Architecture
          </span>
          <h2 className="font-tech text-white text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none mt-2">
            WHERE ELITE ENGINEERING<br />
            MEETS <span className="text-red-500 underline decoration-white decoration-4">UNSTOPPABLE GROWTH</span>
          </h2>
          <p className="text-gray-400 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Why hire a software shop that doesn't understand marketing, or a marketing agency that can't write code? Placingnes unifies both disciplines into a single high-velocity execution pod.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">

          {/* Left: Manifesto & Global Delivery Model (7 cols) */}
          <div className="lg:col-span-7 bg-[#121217] border-3 border-[#2A2A35] p-8 md:p-10 shadow-[6px_6px_0_#000] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-3 h-3 rounded-full bg-red-600" />
                <span className="font-tech text-xs tracking-widest text-gray-400 uppercase">
                  HEADQUARTERED IN MUMBAI · OPERATING GLOBALLY
                </span>
              </div>

              <h3 className="font-tech text-2xl sm:text-3xl text-white mb-4 leading-tight">
                BUILT FOR FOUNDERS &amp; ENTERPRISES WHO VALUE SPEED, CRAFT &amp; MEASURABLE ROI
              </h3>

              <p className="text-gray-300 font-medium text-sm md:text-base leading-relaxed mb-5">
                Placingnes is a full-service technology engineering and digital growth agency. We architect autonomous AI agents, multi-tenant SaaS products, mission-critical CRM/ERP integrations, and mobile applications — while concurrently running multi-million dollar performance marketing engines across Meta, Google, and global digital channels.
              </p>

              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Whether you are a Series A startup in Silicon Valley, a scale-up in London, or an established enterprise in Mumbai or Dubai, we integrate seamlessly with your leadership team as a high-velocity engineering and revenue-generation partner.
              </p>

              {/* Enterprise Guarantee checklist */}
              <div className="grid sm:grid-cols-2 gap-3 pt-6 border-t border-gray-800 text-xs font-bold text-gray-200">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-green-400" />
                  <span>100% Code &amp; IP Ownership</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-green-400" />
                  <span>Comprehensive Legal NDAs</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-green-400" />
                  <span>Synchronous US / UK / APAC Overlap</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-check text-green-400" />
                  <span>Fixed Milestones &amp; Predictable SLAs</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t-2 border-gray-800 flex flex-wrap gap-4">
              <a href="#contact" className="btn btn-red text-xs py-3 px-6">
                Schedule Architecture Consultation
              </a>
              <a href="#services" className="btn btn-yellow text-xs py-3 px-6">
                Explore Full Capabilities
              </a>
            </div>
          </div>

          {/* Right: 4 High-Authority Impact Metric Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="panel panel-red p-6 text-center flex flex-col justify-center">
              <p className="font-tech text-4xl sm:text-5xl text-white leading-none">
                $42M+
              </p>
              <p className="font-tech text-lg text-white mt-2">Client ARR</p>
              <p className="text-[11px] font-bold text-white/80 mt-1 uppercase">Generated for clients</p>
            </div>

            <div className="panel panel-yellow p-6 text-center flex flex-col justify-center">
              <p className="font-tech text-4xl sm:text-5xl text-black leading-none">
                95%
              </p>
              <p className="font-tech text-lg mt-2">Retention</p>
              <p className="text-[11px] font-bold text-black/80 mt-1 uppercase">Long-term partnerships</p>
            </div>

            <div className="panel bg-[#16161D] border-3 border-[#2A2A35] text-white p-6 text-center flex flex-col justify-center">
              <p className="font-tech text-4xl sm:text-5xl text-yellow-400 leading-none">
                4.2x
              </p>
              <p className="font-tech text-lg text-white mt-2">Avg ROAS</p>
              <p className="text-[11px] font-bold text-gray-400 mt-1 uppercase">Across paid media</p>
            </div>

            <div className="panel bg-white text-black p-6 text-center flex flex-col justify-center">
              <p className="font-tech text-4xl sm:text-5xl text-red-600 leading-none">
                24/7
              </p>
              <p className="font-tech text-lg mt-2">Global SLA</p>
              <p className="text-[11px] font-bold text-gray-600 mt-1 uppercase">US, UK, Middle East</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
