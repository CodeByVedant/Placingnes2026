import React from 'react';

export default function Pricing({ onSelectPlan }) {
  const handleSelect = (e, service, budget) => {
    if (!onSelectPlan) return;
    e.preventDefault();
    onSelectPlan({ service, budget });
  };
  return (
    <section id="pricing" className="relative py-24 bg-white border-t-3 border-b-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <div className="text-center mb-16">
          <span className="tag tag-red mb-3">
            Transparent Engagement Models
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            PREDICTABLE TIERS FOR <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black">SERIOUS SCALE</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Flexible monthly retainers and milestone-based sprint contracts with clear deliverables and zero hidden fees.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 lg:items-end">

          {/* Tier 1: Growth Pod */}
          <div className="panel bg-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-black uppercase tracking-wider bg-gray-100 px-2.5 py-1 border border-black">
                  ACCELERATOR
                </span>
                <span className="text-xs font-bold text-gray-500">For Startups</span>
              </div>

              <h3 className="font-tech text-3xl text-black">Growth &amp; AI Pod</h3>
              <p className="text-xs font-semibold text-gray-600 mt-2 mb-6">
                For ambitious brands looking to deploy AI automation and scale acquisition.
              </p>

              <div className="border-t-2 border-b-2 border-black py-4 mb-6">
                <p className="font-tech text-3xl text-red-600 leading-none">
                  Custom Sprint
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-500 mt-1">
                  Tailored to your roadmap &amp; KPIs
                </p>
              </div>

              <ul className="space-y-3.5 text-xs font-bold text-gray-800 mb-8">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-circle-check text-green-600 mt-0.5 text-sm" />
                  <span>Dedicated Full-Stack Developer + Media Buyer</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-circle-check text-green-600 mt-0.5 text-sm" />
                  <span>Custom AI Workflow &amp; CRM Pipeline Setup</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-circle-check text-green-600 mt-0.5 text-sm" />
                  <span>Meta &amp; Google Ads Campaign Management</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-circle-check text-green-600 mt-0.5 text-sm" />
                  <span>Weekly Sprint Standup &amp; Shared Slack Channel</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-circle-check text-green-600 mt-0.5 text-sm" />
                  <span>100% IP &amp; Code Ownership Guarantee</span>
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              onClick={(e) =>
                handleSelect(e, 'Full-Service Tech + Marketing Pod', '$3,000 - $7,500 / month')
              }
              className="btn btn-outline w-full text-center block text-xs py-3.5"
            >
              Discuss Growth Pod
            </a>
          </div>

          {/* Tier 2: Enterprise Engineering (⭐ MOST POPULAR) */}
          <div
            className="panel bg-black text-white p-8 md:p-9 z-10 relative shadow-[8px_8px_0_#E21818]"
          >
            <div
              className="tag tag-yellow absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-black"
            >
              ⭐ MOST POPULAR FOR ENTERPRISE SCALE
            </div>

            <div className="flex justify-between items-center mb-4 mt-2">
              <span className="text-xs font-black uppercase tracking-wider bg-red-600 text-white px-2.5 py-1">
                FULL-STACK SCALE
              </span>
              <span className="text-xs font-bold text-yellow-400">Series A - Enterprise</span>
            </div>

            <h3 className="font-tech text-3xl sm:text-4xl text-white">Engineering &amp; Growth Core</h3>
            <p className="text-xs font-medium text-gray-300 mt-2 mb-6">
              Complete dual-engine: enterprise software development paired with aggressive international growth.
            </p>

            <div className="border-t-2 border-b-2 border-gray-700 py-4 mb-6">
              <p className="font-tech text-3xl sm:text-4xl text-yellow-400 leading-none">
                Enterprise Retainer
              </p>
              <p className="text-[11px] font-bold uppercase text-gray-400 mt-1">
                Fixed monthly or milestone schedule
              </p>
            </div>

            <ul className="space-y-3.5 text-xs font-semibold text-gray-200 mb-8">
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Custom SaaS, ERP Architecture, or Mobile App (iOS/Android)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Autonomous AI Agents &amp; Enterprise RAG Vector Search</span>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Omnichannel Paid Media (Meta, Google, YouTube, LinkedIn)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Full Conversion Rate Optimization &amp; Funnel Redesign</span>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Dedicated Technical Lead &amp; Performance Director</span>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-bolt text-yellow-400 mt-0.5 text-sm" />
                <span>Synchronous Global Timezone Standups &amp; Priority SLA</span>
              </li>
            </ul>

            <a
              href="#contact"
              onClick={(e) =>
                handleSelect(e, 'Full-Service Tech + Marketing Pod', '$7,500 - $15,000 / month')
              }
              className="btn btn-red w-full text-center block text-sm py-4 shadow-[4px_4px_0_#FFF]"
            >
              Apply for Dedicated Pod
            </a>
          </div>

          {/* Tier 3: Global Category Dominance */}
          <div className="panel bg-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-black uppercase tracking-wider bg-gray-100 px-2.5 py-1 border border-black">
                  CATEGORY LEADER
                </span>
                <span className="text-xs font-bold text-gray-500">Global Conglomerates</span>
              </div>

              <h3 className="font-tech text-3xl text-black">Global Transformation</h3>
              <p className="text-xs font-semibold text-gray-600 mt-2 mb-6">
                White-glove technical &amp; growth architecture for multinational corporations.
              </p>

              <div className="border-t-2 border-b-2 border-black py-4 mb-6">
                <p className="font-tech text-3xl text-red-600 leading-none">
                  Bespoke Partnership
                </p>
                <p className="text-[11px] font-extrabold uppercase text-gray-500 mt-1">
                  Custom scope &amp; SLA commitments
                </p>
              </div>

              <ul className="space-y-3.5 text-xs font-bold text-gray-800 mb-8">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-star text-yellow-500 mt-0.5 text-sm" />
                  <span>Enterprise Cloud Kubernetes &amp; Microservices Architecture</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-star text-yellow-500 mt-0.5 text-sm" />
                  <span>Proprietary Fine-Tuned AI Models &amp; Offline RAG</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-star text-yellow-500 mt-0.5 text-sm" />
                  <span>A-List Celebrity Endorsements &amp; Global Influencer Fleet</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-star text-yellow-500 mt-0.5 text-sm" />
                  <span>Full Outsourced CTO + CMO Execution Capability</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-star text-yellow-500 mt-0.5 text-sm" />
                  <span>Custom Legal Compliance &amp; 99.99% Uptime Guarantee</span>
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              onClick={(e) =>
                handleSelect(e, 'Full-Service Tech + Marketing Pod', '$50,000+ Enterprise Contract')
              }
              className="btn btn-outline w-full text-center block text-xs py-3.5"
            >
              Contact Enterprise Desk
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
