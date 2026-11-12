import React from 'react';

export default function TrustBadges() {
  const badges = [
    {
      icon: 'fa-solid fa-lock',
      title: '256-bit SSL',
      subtitle: 'Encrypted'
    },
    {
      icon: 'fa-solid fa-shield-check',
      title: 'GDPR',
      subtitle: 'Compliant'
    },
    {
      icon: 'fa-solid fa-file-contract',
      title: '100% NDA',
      subtitle: 'Protected'
    },
    {
      icon: 'fa-solid fa-clock',
      title: '<2 Hour',
      subtitle: 'Response Time'
    },
    {
      icon: 'fa-solid fa-headset',
      title: '24/7',
      subtitle: 'Global Support'
    },
    {
      icon: 'fa-solid fa-medal',
      title: '4.9/5',
      subtitle: 'Client Rating'
    }
  ];

  return (
    <section className="py-4 bg-black text-white border-y-3 border-black sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {badges.map((badge, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 text-xs md:text-sm font-bold"
            >
              <i className={`${badge.icon} text-yellow-400`}></i>
              <div>
                <span className="text-white">{badge.title}</span>
                <span className="text-gray-400 ml-1">{badge.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
