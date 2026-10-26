import React from 'react';

export default function Ticker() {
  const items = [
    { icon: '⚡', label: 'AI AGENTS & WORKFLOWS' },
    { icon: '★', label: 'RAG SYSTEMS & LLMS' },
    { icon: '⚡', label: 'CRM & ERP ARCHITECTURE' },
    { icon: '★', label: 'IOS & ANDROID APP DEV' },
    { icon: '⚡', label: 'DEVOPS & CLOUD SERVICES' },
    { icon: '★', label: 'CUSTOM SAAS PLATFORMS' },
    { icon: '⚡', label: 'DIGITAL MARKETING' },
    { icon: '★', label: 'WEB DEVELOPMENT' },
    { icon: '⚡', label: 'PAID ADVERTISING' },
    { icon: '★', label: 'INFLUENCER OUTREACH' },
    { icon: '⚡', label: 'SEO MASTERY' },
    { icon: '★', label: 'CELEBRITY ENDORSEMENTS' },
  ];

  return (
    <div className="ticker-wrap py-3 select-none" role="marquee" aria-label="Services ticker">
      <div className="ticker-inner fc text-black" style={{ fontSize: '1.1rem', letterSpacing: '3px' }}>
        {/* Track 1 */}
        {items.map((item, idx) => (
          <span key={`t1-${idx}`} className="mx-8 flex items-center gap-2">
            <span>{item.icon}</span> {item.label}
          </span>
        ))}
        {/* Track 2 for seamless loop */}
        {items.map((item, idx) => (
          <span key={`t2-${idx}`} className="mx-8 flex items-center gap-2">
            <span>{item.icon}</span> {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
