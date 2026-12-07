import React from 'react';

export default function TechStack() {
  const credentials = [
    { icon: 'fa-brands fa-aws', title: 'AWS Cloud Architecture', sub: 'Kubernetes & Docker Scale' },
    { icon: 'fa-solid fa-brain', title: 'OpenAI & Claude LLMs', sub: 'Custom RAG & Autonomous Agents' },
    { icon: 'fa-brands fa-meta', title: 'Meta Business Partner', sub: 'Performance Marketing' },
    { icon: 'fa-brands fa-google', title: 'Google Premier Ads', sub: 'PPC & Performance Max' },
    { icon: 'fa-brands fa-react', title: 'Next.js & React Native', sub: 'Full-Stack Web & Mobile Apps' },
    { icon: 'fa-solid fa-lock', title: 'Enterprise Security', sub: 'GDPR & SOC-2 Compliant' },
  ];

  return (
    <section className="bg-black text-white py-12 border-b-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-gray-800 pb-6">
          <div>
            <span className="text-yellow-400 font-tech text-xs tracking-widest uppercase">
              // ENTERPRISE CREDENTIALS &amp; TECHNOLOGY ECOSYSTEM
            </span>
            <h2 className="text-white font-tech text-2xl sm:text-3xl mt-1 tracking-tight">
              BUILT WITH BATTLE-TESTED MODERN INFRASTRUCTURE
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-bold text-gray-300">
            <span className="px-3 py-1 bg-zinc-900 border border-zinc-700">🇺🇸 North America</span>
            <span className="px-3 py-1 bg-zinc-900 border border-zinc-700">🇬🇧 United Kingdom</span>
            <span className="px-3 py-1 bg-zinc-900 border border-zinc-700">🇦🇪 UAE / Middle East</span>
            <span className="px-3 py-1 bg-zinc-900 border border-zinc-700">🇮🇳 India</span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {credentials.map((cred, idx) => (
            <div
              key={idx}
              className="bg-[#121217] border-2 border-[#252530] hover:border-yellow-400 p-4 transition-colors group"
            >
              <div className="text-2xl text-yellow-400 group-hover:text-red-500 transition-colors mb-2">
                <i className={cred.icon} />
              </div>
              <p className="font-extrabold text-white text-xs leading-snug">
                {cred.title}
              </p>
              <p className="text-[10px] text-gray-400 font-semibold mt-1">
                {cred.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
