import React from 'react';

export default function WhyUs() {
  const pillars = [
    {
      icon: 'fa-solid fa-code-branch',
      title: '100% IP & Code Ownership',
      desc: 'Complete intellectual property rights transferred upon delivery. Full source code access, clean GitHub repositories, Dockerized containers, and zero vendor lock-in.',
      tag: 'LEGAL GUARANTEE',
      bg: 'var(--yellow)'
    },
    {
      icon: 'fa-solid fa-clock',
      title: 'Global Timezone Overlap',
      desc: 'Synchronous daily overlap across US (EST/PST), UK (GMT), Middle East, and APAC. Live Slack/Teams collaboration, daily standups, and sprint demos.',
      tag: '24/7 SUPPORT',
      bg: 'var(--red)'
    },
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Bank-Grade Security & NDAs',
      desc: 'Strict non-disclosure agreements, encrypted data storage, least-privilege API access, and architecture aligned with SOC-2 and GDPR compliance standards.',
      tag: 'ENTERPRISE SECURITY',
      bg: 'var(--black)'
    },
    {
      icon: 'fa-solid fa-users-gear',
      title: 'Dedicated Senior Pods',
      desc: 'Direct access to senior AI architects, full-stack engineers, and vetted media buyers. No junior outsourcing, no communication telephone game.',
      tag: 'ELITE TALENT',
      bg: 'var(--yellow)'
    },
    {
      icon: 'fa-solid fa-chart-pie',
      title: 'Revenue & Metric Bound',
      desc: 'Every technical sprint and ad dollar is mapped directly to pipeline generated, CAC reduction, and verifiable ARR scale. We build to grow your bottom line.',
      tag: 'ROI DRIVEN',
      bg: 'var(--red)'
    },
    {
      icon: 'fa-solid fa-handshake-simple',
      title: 'Predictable Sprint SLAs',
      desc: 'Sprint-based milestone schedules with zero scope creep. Transparent Jira/Linear task boards, clear acceptance criteria, and on-time delivery guarantees.',
      tag: 'PRECISION',
      bg: 'var(--black)'
    }
  ];

  return (
    <section id="why-us" className="relative py-24 bg-[#FAFAFA] border-t-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <div className="text-center mb-16">
          <span className="tag tag-black mb-3">
            The Placingnes Advantage
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            WHY INTERNATIONAL TEAMS <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black">TRUST US</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            We operate as an extension of your executive team — combining enterprise engineering rigor with startup speed.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="panel bg-white p-7 flex flex-col justify-between hover:translate-y-[-3px] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="ibox w-12 h-12"
                    style={{
                      background: item.bg,
                      color: item.bg === 'var(--yellow)' ? 'black' : 'white'
                    }}
                  >
                    <i className={`${item.icon} text-lg`} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-800 px-2.5 py-1 border border-gray-400">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-tech text-xl text-black mb-2.5 leading-tight">
                  {item.title}
                </h3>

                <p className="text-xs font-medium text-gray-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-5 flex items-center gap-2 text-[11px] font-bold text-gray-900">
                <i className="fa-solid fa-circle-check text-green-600" />
                <span>Verified Contract SLA</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
