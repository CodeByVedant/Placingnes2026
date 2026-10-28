import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Helper function to convert title to URL-friendly ID
const titleToId = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

export default function Services() {
  const [activeTab, setActiveTab] = useState('all');

  const techServices = [
    {
      vol: 'VOL.1',
      badge: 'AI CORE',
      icon: 'fa-solid fa-robot',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Autonomous AI Agents',
      desc: 'Multi-step autonomous AI agents integrating with your internal APIs, databases, and CRMs. Capable of qualifying enterprise leads, processing documentation, and automating complex workflows 24/7.',
      deliverables: ['Custom Tool-Calling Agents', 'LangChain / LlamaIndex Integration', 'Human-in-the-Loop Safeguards']
    },
    {
      vol: 'VOL.2',
      badge: 'ENTERPRISE AI',
      icon: 'fa-solid fa-brain',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Enterprise RAG Systems',
      desc: 'Retrieval-Augmented Generation (RAG) querying your proprietary company knowledge bases. Built with vector databases (Pinecone, Qdrant, pgvector) for sub-100ms answers with zero hallucinations.',
      deliverables: ['Hybrid Vector Search', 'Document Ingestion Pipelines', 'SOC-2 Data Security Controls']
    },
    {
      vol: 'VOL.3',
      badge: 'SALES ENGINE',
      icon: 'fa-solid fa-address-book',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Custom CRM Architectures',
      desc: 'End-to-end CRM solutions, custom automated pipelines, and integrations with Salesforce, HubSpot, and Zoho. Designed to track customer lifetime value and convert enterprise leads into closed-won contracts.',
      deliverables: ['Lead Routing Automations', 'Custom Dashboards & Analytics', 'Bi-Directional ERP Sync']
    },
    {
      vol: 'VOL.4',
      badge: 'OPS ARCHITECTURE',
      icon: 'fa-solid fa-network-wired',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Enterprise ERP Systems',
      desc: 'Mission-critical Enterprise Resource Planning platforms unifying finance, supply chain, inventory, HR, and operations into a real-time command dashboard tailored to your business rules.',
      deliverables: ['Real-Time Inventory & Finance Sync', 'Role-Based Access Control (RBAC)', 'Audit Logging & Compliance']
    },
    {
      vol: 'VOL.5',
      badge: 'SCALABLE CLOUD',
      icon: 'fa-solid fa-cloud',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Custom SaaS Platforms',
      desc: 'End-to-end multi-tenant SaaS development from initial architecture to scale. Includes automated Stripe/billing subscriptions, tenant isolation, microservices, and slick client portals.',
      deliverables: ['Multi-Tenant Database Design', 'Stripe Billing & Subscriptions', 'REST & GraphQL APIs']
    },
    {
      vol: 'VOL.6',
      badge: 'MOBILE DEV',
      icon: 'fa-solid fa-mobile-screen-button',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'iOS & Android Applications',
      desc: 'Silky-smooth native and cross-platform (Flutter & React Native) mobile applications engineered for fast performance, offline data sync, push notifications, and App Store dominance.',
      deliverables: ['Native iOS (Swift) & Android (Kotlin)', 'Cross-Platform React Native / Flutter', 'App Store / Play Store Approval']
    },
    {
      vol: 'VOL.7',
      badge: 'INFRASTRUCTURE',
      icon: 'fa-solid fa-server',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'DevOps & Cloud Architecture',
      desc: 'Production cloud architecture on AWS, Google Cloud, and Azure. Containerization with Docker & Kubernetes, zero-downtime CI/CD automation, and 99.99% high-availability guarantees.',
      deliverables: ['Kubernetes & Docker Clusters', 'Terraform Infrastructure as Code', 'Automated Disaster Recovery & Backups']
    },
    {
      vol: 'VOL.8',
      badge: 'WEB PLATFORMS',
      icon: 'fa-solid fa-code',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Full-Stack Web Engineering',
      desc: 'Lightning-fast web applications built on Next.js, React, Node.js, and TypeScript. Engineered for Core Web Vitals, enterprise scalability, and maximum user engagement.',
      deliverables: ['Next.js SSR & Server Components', 'Headless CMS Architecture', 'Enterprise SEO & Speed Optimization']
    }
  ];

  const growthServices = [
    {
      vol: 'VOL.9',
      badge: 'PERFORMANCE',
      icon: 'fa-solid fa-bullhorn',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Paid Media (Meta & Google Ads)',
      desc: 'Performance marketing across Meta, Google Search, YouTube, TikTok, and LinkedIn. A/B tested copy, creative, and bidding models that consistently generate 3x to 5x verified ROAS.',
      deliverables: ['Omnichannel Prospecting & Retargeting', 'Custom Conversions API Setup', 'Weekly Attribution Reports']
    },
    {
      vol: 'VOL.10',
      badge: 'SEO MASTERY',
      icon: 'fa-solid fa-magnifying-glass-chart',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Webspace Optimization & SEO',
      desc: 'Technical SEO audits, semantic search optimization, backlink strategies, and programmatic topic clusters designed to dominate global organic rankings on Google search.',
      deliverables: ['Schema & Semantic Topic Clusters', 'Technical Performance Tuning', 'International Multi-Region SEO']
    },
    {
      vol: 'VOL.11',
      badge: 'STAR POWER',
      icon: 'fa-solid fa-crown',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Celebrity & Influencer Alliances',
      desc: 'High-profile celebrity endorsements and vetted tier-1 creator alignments. We negotiate, contract, and execute activations that put your brand in front of millions of qualified buyers.',
      deliverables: ['Tier-1 Celebrity Endorsements', 'Creator Performance Contracts', 'Cross-Platform Amplification']
    },
    {
      vol: 'VOL.12',
      badge: 'CINEMATIC STUDIO',
      icon: 'fa-solid fa-film',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'High-Conversion Video & Ads',
      desc: 'Cinema-grade video commercials, 3D product animations, and short-form Reels crafted to stop the scroll and turn viewers into immediate buyers.',
      deliverables: ['Commercial Directing & Filming', '3D Motion Graphics & CGI', 'Direct-Response UGC Frameworks']
    },
    {
      vol: 'VOL.13',
      badge: 'BRAND ARCHITECTURE',
      icon: 'fa-solid fa-palette',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Brand Identity & Positioning',
      desc: 'Uncompromising corporate identity systems, typographic hierarchies, color science, and comprehensive design tokens that establish category leadership globally.',
      deliverables: ['Corporate Visual Identity Guidelines', 'Digital Design Tokens & Component Kits', 'Messaging & Brand Positioning Playbooks']
    },
    {
      vol: 'VOL.14',
      badge: 'VIRAL REACH',
      icon: 'fa-brands fa-instagram',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Social Media Dominance',
      desc: 'Native content distribution and community architecture across LinkedIn, Instagram, X (Twitter), and YouTube. Building real organic authority and loyal followers for your executive team.',
      deliverables: ['Daily Multichannel Publishing', 'Community Moderation & Engagement', 'Executive Personal Branding']
    },
    {
      vol: 'VOL.15',
      badge: 'EXPERIENTIAL',
      icon: 'fa-solid fa-calendar-check',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Global Event Management',
      desc: 'End-to-end corporate summit production, high-stakes product launches, and experiential VIP activations executed with military precision in Mumbai, Dubai, and worldwide.',
      deliverables: ['Corporate Product Launches', 'VIP Private Networking Summits', 'Hybrid Virtual & In-Person Systems']
    },
    {
      vol: 'VOL.16',
      badge: 'CONVERSION OPS',
      icon: 'fa-solid fa-chart-line',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Funnel Optimization & CRO',
      desc: 'Scientific A/B testing of checkout funnels, landing pages, and lead intake sequences to maximize conversion rates and reduce customer acquisition costs (CAC).',
      deliverables: ['Landing Page A/B Testing', 'Heatmap & Dropoff Telemetry', 'Frictionless Checkout Redesigns']
    }
  ];

  const displayedServices = 
    activeTab === 'tech' ? techServices :
    activeTab === 'growth' ? growthServices :
    [...techServices, ...growthServices];

  return (
    <section id="services" className="relative py-24 bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="tag tag-red mb-3">
            Full-Spectrum Enterprise Stack
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            CAPABILITIES THAT SCALE <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black">GLOBAL ENTERPRISES</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-3xl mx-auto">
            From autonomous AI agents and cloud infrastructure to multi-million dollar performance campaigns, we provide the complete dual-engine architecture high-growth international businesses need.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'all' ? 'bg-black text-white shadow-[4px_4px_0_#E21818]' : 'bg-white text-black'
              }`}
            >
              All Capabilities (16 Volumes)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tech')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'tech' ? 'bg-red-600 text-white shadow-[4px_4px_0_#080808]' : 'bg-white text-black'
              }`}
            >
              <i className="fa-solid fa-code mr-1.5" />
              Pillar 1: AI &amp; Software Engineering
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('growth')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'growth' ? 'bg-yellow-400 text-black shadow-[4px_4px_0_#080808]' : 'bg-white text-black'
              }`}
            >
              <i className="fa-solid fa-chart-line mr-1.5" />
              Pillar 2: Performance Marketing &amp; Growth
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
          {displayedServices.map((srv, idx) => (
            <Link
              key={idx}
              to={`/service/${titleToId(srv.title)}`}
              className="panel bg-white p-6 flex flex-col justify-between hover:translate-y-[-4px] transition-all cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="ibox w-11 h-11"
                    style={{ background: srv.iboxBg, color: srv.iboxColor }}
                  >
                    <i className={`${srv.icon} text-lg`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-800 px-2 py-0.5 border border-gray-400">
                      {srv.badge}
                    </span>
                    <span className="font-tech text-xs text-red-600">
                      {srv.vol}
                    </span>
                  </div>
                </div>

                <h3 className="font-tech text-xl text-black mb-2 leading-tight">
                  {srv.title}
                </h3>

                <p className="font-medium text-xs text-gray-700 leading-relaxed mb-4">
                  {srv.desc}
                </p>
              </div>

              {/* Key Deliverables Pill */}
              <div className="pt-3 border-t-2 border-dashed border-gray-200 mt-auto">
                <p className="text-[10px] font-extrabold uppercase text-gray-500 mb-1.5 tracking-wider">
                  Key Deliverables:
                </p>
                <ul className="space-y-1 text-[11px] font-bold text-black">
                  {srv.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-1.5">
                      <span className="text-red-600 text-[10px]">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* View Details Link */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                  View Details <i className="fa-solid fa-arrow-right text-[10px]"></i>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Callout Strip for Custom Tech Architecture */}
        <div className="mt-14 panel bg-black text-white p-8 border-3 border-black flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0_#FFD700]">
          <div>
            <span className="tag tag-yellow text-xs mb-2">CUSTOM ARCHITECTURE CALL</span>
            <h3 className="font-tech text-2xl sm:text-3xl text-white">
              NEED A PROPRIETARY AI SYSTEM, CUSTOM ERP OR CROSS-BORDER CAMPAIGN?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">
              Speak directly with our senior technology architects and performance strategists under a strict NDA.
            </p>
          </div>
          <a href="#contact" className="btn btn-red whitespace-nowrap text-xs py-3.5 px-6">
            Schedule Architecture Review →
          </a>
        </div>

      </div>
    </section>
  );
}
