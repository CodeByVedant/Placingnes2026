import React from 'react';

export default function Portfolio() {
  const caseStudies = [
    {
      client: 'Global D2C E-Commerce · US & UK Markets',
      title: 'Scaled from $210K to $780K Monthly GMV in 6 Months',
      desc: 'Re-engineered the digital storefront using Next.js for sub-second speeds and deployed full-funnel Meta & Google Performance Max campaigns with server-side CAPI tracking, holding a 3.8x blended ROAS at scale.',
      metrics: [
        { label: 'Revenue Lift', val: '+271%' },
        { label: 'Blended ROAS', val: '3.8x' },
        { label: 'Core Web Vitals', val: '99/100' }
      ],
      tags: ['NEXT.JS / REACT', 'META ADS', 'GOOGLE PMAX', 'INTERNATIONAL CRO'],
      bgClass: 'panel-red text-white'
    },
    {
      client: 'Series A FinTech / SaaS Platform · San Francisco & London',
      title: 'Autonomous AI Agent & Enterprise RAG Pipeline',
      desc: 'Architected a private RAG platform querying financial compliance documentation with sub-100ms vector search, paired with targeted LinkedIn thought-leadership campaigns to generate 340+ qualified enterprise demos.',
      metrics: [
        { label: 'Triage Time Saved', val: '84%' },
        { label: 'Enterprise Leads', val: '340+' },
        { label: 'CPL Reduction', val: '-46%' }
      ],
      tags: ['AI AGENTS', 'RAG ARCHITECTURE', 'LINKEDIN ADS', 'SOC-2 COMPLIANCE'],
      bgClass: 'panel-saas text-white'
    },
    {
      client: 'Multi-Location Hospitality & Retail · 80+ Outlets',
      title: 'Unified ERP & Mobile App Ecosystem with Viral Social Scale',
      desc: 'Built an integrated Flutter iOS/Android app and backend inventory ERP connected to an omnichannel loyalty system. Amplified brand visibility with viral Reels that grew active users to over 450,000.',
      metrics: [
        { label: 'Active App Users', val: '450K+' },
        { label: 'Repeat Retention', val: '+32%' },
        { label: 'Reels Reach', val: '12.4M' }
      ],
      tags: ['FLUTTER / MOBILE', 'CUSTOM ERP', 'REELS STUDIO', 'INFLUENCER NETWORK'],
      bgClass: 'panel-insta text-white'
    },
    {
      client: 'Luxury Real Estate & Hospitality Developer',
      title: '$18.4M in High-Ticket Property Bookings in 8 Months',
      desc: 'Deployed high-intent Google Search, YouTube video ads, and a custom CRM lead-routing engine that automatically enriched leads and triggered WhatsApp follow-up sequences for instant private showings.',
      metrics: [
        { label: 'Booked Sales', val: '$18.4M' },
        { label: 'Site Visits', val: '310+' },
        { label: 'Qualified CPL', val: '-42%' }
      ],
      tags: ['GOOGLE PERFORMANCE', 'CRM AUTOMATION', 'VIDEO ADS', 'HIGH-TICKET FUNNELS'],
      bgClass: 'bg-white text-black'
    }
  ];

  return (
    <section id="portfolio" className="relative py-24 ht-dark text-white border-t-3 border-b-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6 relative">

        <div className="text-center mb-16">
          <span className="tag fc text-xs inline-block mb-3 bg-yellow-400 text-black">
            Verified Global Track Record
          </span>
          <h2 className="font-tech text-white text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none mt-2">
            PROVEN ENTERPRISE IMPACT &amp; <span className="text-red-500 underline decoration-white decoration-4">QUANTIFIED ROI</span>
          </h2>
          <p className="text-gray-400 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Real outcomes delivered for scale-ups and enterprises across North America, Europe, the Middle East, and APAC.
          </p>
        </div>

        {/* 4-Panel Grid */}
        <div className="comic-grid shadow-[8px_8px_0_#080808]">
          {caseStudies.map((cs, idx) => (
            <div key={idx} className={`${cs.bgClass} p-8 md:p-10 flex flex-col justify-between`}>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider bg-black/40 text-white px-2.5 py-1 border border-white/20 inline-block mb-4">
                  {cs.client}
                </span>

                <h3 className="font-tech text-2xl sm:text-3xl mt-1 mb-4 leading-tight">
                  {cs.title}
                </h3>

                <p className="text-sm font-medium leading-relaxed opacity-90 mb-6">
                  {cs.desc}
                </p>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-white/20 mb-6">
                  {cs.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="text-center">
                      <p className="font-tech text-2xl sm:text-3xl leading-none">{m.val}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider mt-1 opacity-80">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {cs.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-extrabold text-[10px] px-2.5 py-1 border border-current opacity-85 tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contact" className="btn btn-yellow text-sm py-4 px-8 shadow-[5px_5px_0_#E21818]">
            <span>Request Full Confidential Case Studies</span>
            <i className="fa-solid fa-arrow-right" />
          </a>
        </div>

      </div>
    </section>
  );
}
