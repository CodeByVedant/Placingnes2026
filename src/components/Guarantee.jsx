import React from 'react';

export default function Guarantee() {
  const guarantees = [
    {
      icon: 'fa-solid fa-calendar-check',
      title: '30-Day Money-Back',
      description: 'If we don\'t deliver measurable results within 30 days, get a full refund'
    },
    {
      icon: 'fa-solid fa-file-shield',
      title: 'Cancel Anytime',
      description: 'No long-term contracts. Cancel with 7 days notice'
    },
    {
      icon: 'fa-solid fa-code',
      title: 'Keep All Work',
      description: 'All code and deliverables are yours, even if you cancel'
    },
    {
      icon: 'fa-solid fa-handshake',
      title: 'Milestone Payments',
      description: 'Pay as we deliver. No upfront lump sums required'
    }
  ];

  return (
    <section className="py-20 bg-yellow-300 border-y-3 border-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 border-3 border-black rotate-12"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 border-3 border-black -rotate-6"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-black text-white px-6 py-2 border-3 border-black shadow-[4px_4px_0_#080808] mb-4">
            <i className="fa-solid fa-shield-halved text-yellow-400 text-2xl"></i>
            <span className="font-tech text-xl">ZERO-RISK GUARANTEE</span>
          </div>
          
          <h2 className="font-tech text-4xl sm:text-5xl md:text-6xl text-black mb-6 leading-tight">
            WE'RE SO CONFIDENT,<br />
            <span className="bg-red-600 text-white px-3 py-1 inline-block -rotate-1 border-3 border-black">
              WE TAKE ALL THE RISK
            </span>
          </h2>
          
          <p className="text-lg md:text-xl font-bold text-gray-800 max-w-3xl mx-auto leading-relaxed">
            Most agencies demand payment upfront. We don't. We earn your trust through results, 
            not contracts. If we don't deliver, you don't pay.
          </p>
        </div>

        {/* Guarantee Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {guarantees.map((item, index) => (
            <div 
              key={index}
              className="panel bg-white p-6 border-3 border-black shadow-[4px_4px_0_#080808] hover:shadow-[6px_6px_0_#E21818] transition-all"
            >
              <div className="w-14 h-14 bg-red-600 border-3 border-black flex items-center justify-center text-2xl text-white mb-4 shadow-[3px_3px_0_#080808]">
                <i className={item.icon}></i>
              </div>
              <h3 className="font-tech text-lg text-black mb-2">
                {item.title}
              </h3>
              <p className="text-sm font-semibold text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a 
            href="#contact" 
            className="btn btn-black inline-flex items-center gap-3 text-base py-4 px-8 shadow-[5px_5px_0_#E21818]"
          >
            <i className="fa-solid fa-rocket"></i>
            <span>Start Your Risk-Free Project</span>
            <i className="fa-solid fa-arrow-right"></i>
          </a>
          <p className="text-xs font-bold text-gray-700 mt-4">
            ✓ No credit card required · ✓ Free consultation call · ✓ Response within 2 hours
          </p>
        </div>
      </div>
    </section>
  );
}
