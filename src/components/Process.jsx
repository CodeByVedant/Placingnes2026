import React from 'react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Deep-dive into your brand, audience, and competition to build a bulletproof strategy foundation.',
      rotate: 'transform -rotate-1'
    },
    {
      num: '02',
      title: 'Strategize',
      desc: 'Craft a custom game plan with clear KPIs, channel mix, and creative direction built to win.',
      rotate: 'transform rotate-2 sm:mt-8'
    },
    {
      num: '03',
      title: 'Execute',
      desc: 'Launch campaigns, build assets, and deploy technology with speed, precision, and style.',
      rotate: 'transform -rotate-2'
    },
    {
      num: '04',
      title: 'Optimize',
      desc: 'Track results, test relentlessly, and refine everything to compound your growth over time.',
      rotate: 'transform rotate-1 sm:mt-8'
    }
  ];

  return (
    <section
      id="process"
      className="relative py-20"
      style={{
        background: 'var(--red)',
        borderTop: '4px solid var(--black)',
        borderBottom: '4px solid var(--black)'
      }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <div className="text-center mb-14">
          <h2
            className="fc text-white"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              WebkitTextStroke: '2px var(--black)',
              textShadow: '4px 4px 0 var(--black)'
            }}
          >
            How We Work
          </h2>
          <p className="font-bold text-white/90 mt-3 text-lg">
            Our 4-step battle plan from zero to hero
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={idx} className={`panel bg-white p-6 ${step.rotate}`}>
              <p className="step-n">{step.num}</p>
              <h3 className="fc text-2xl mb-2 mt-1">{step.title}</h3>
              <p className="font-bold text-sm">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
