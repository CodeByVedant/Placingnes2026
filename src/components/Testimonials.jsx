import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      stars: 5,
      quote: '"Placingnes solved what two previous agencies couldn\'t. They architected our autonomous AI compliance pipeline and completely restructured our paid acquisition funnels. We hit a 4.1x ROAS within 90 days. Exceptional technical discipline."',
      name: 'Marcus Vance',
      role: 'VP Growth & Tech, FinScale Global',
      location: 'San Francisco & London',
      initials: 'MV',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)'
    },
    {
      stars: 5,
      quote: '"The velocity and engineering craft are world-class. Their team built our Next.js web application, integrated complex custom APIs, and scaled our global Meta ad spend without a hitch. Truly an indispensable technical and growth partner."',
      name: 'Elena Rostova',
      role: 'Chief Marketing Officer, Lumina D2C',
      location: 'New York & Milan',
      initials: 'ER',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff'
    },
    {
      stars: 5,
      quote: '"From our custom ERP mobile ecosystem to our high-ticket property acquisition campaigns, Placingnes generated over $18M in attributable transaction value. Responsive across international time zones, uncompromising on security, and focused on pure ROI."',
      name: 'Vikramaditya Singhania',
      role: 'Founder & CEO, Apex Group',
      location: 'Dubai & Mumbai',
      initials: 'VS',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff'
    }
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <div className="text-center mb-16">
          <span className="tag tag-red mb-3">
            Verified Global Endorsements
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            TRUSTED BY <span className="text-red-600 underline decoration-black decoration-4">VENTURE-BACKED FOUNDERS</span> &amp; ENTERPRISE LEADERS
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Discover why founders, CTOs, and CMOs in North America, Europe, and the Middle East trust Placingnes with their mission-critical tech and marketing.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {reviews.map((rev, idx) => (
            <figure
              key={idx}
              className="panel bg-white p-8 flex flex-col justify-between shadow-[5px_5px_0_#080808]"
            >
              <div>
                {/* 5-Star Rating & Verified Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-yellow-400 text-lg">
                    {[...Array(rev.stars)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star drop-shadow-[1px_1px_0_#000]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-green-100 text-green-800 border border-green-500 px-2 py-0.5">
                    ✓ Verified Client
                  </span>
                </div>

                <blockquote className="font-semibold text-sm leading-relaxed text-gray-800 mb-6">
                  {rev.quote}
                </blockquote>
              </div>

              <figcaption className="flex items-center gap-4 border-t-2 border-black pt-5 mt-auto">
                <div
                  className="ibox font-tech text-lg"
                  style={{
                    background: rev.iboxBg,
                    color: rev.iboxColor,
                    width: '46px',
                    height: '46px'
                  }}
                >
                  {rev.initials}
                </div>
                <div>
                  <p className="font-tech text-lg text-black leading-none">{rev.name}</p>
                  <p className="font-bold text-xs text-red-600 mt-0.5">{rev.role}</p>
                  <p className="text-[11px] font-semibold text-gray-500">📍 {rev.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
